import { Router } from 'express';
import { Farmer, Pathology, Notification, Emergency, Setting, AuditLog } from '../models/admin.js';
import { User } from '../models/User.js';
import { RefreshToken } from '../models/RefreshToken.js';
import { DoctorProfile } from '../models/DoctorProfile.js';
import { Appointment } from '../models/Appointment.js';
import { Question } from '../models/community.js';
import { requireAuth, requireRole } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import * as v from '../validators/admin.js';
import { ApiError } from '../utils/ApiError.js';

const router = Router();
router.use(requireAuth, requireRole('admin'));
const found = (doc) => {
  if (!doc) throw new ApiError(404, 'Not found');
  return doc;
};
const newest = (Model) => Model.find().sort({ createdAt: -1 }).limit(500);
const code = (prefix) => `${prefix}-${Date.now().toString(36).toUpperCase()}`;
const update = async (Model, req) => found(await Model.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after' }));

router.get('/stats', async (req, res) => {
  const [farmers, pendingDoctors, activeAppointments, questions, openEmergencies] = await Promise.all([
    User.countDocuments({ role: 'farmer' }),
    DoctorProfile.countDocuments({ status: 'pending' }),
    Appointment.countDocuments({ status: { $in: ['pending', 'confirmed'] } }),
    Question.countDocuments({ hidden: false }),
    Emergency.countDocuments({ status: 'open' }),
  ]);
  res.json({ farmers, pendingDoctors, activeAppointments, questions, openEmergencies });
});

// Registry = records added by admin + self-registered farmers
async function registry() {
  const [records, users] = await Promise.all([newest(Farmer).lean(), User.find({ role: 'farmer' }).limit(500)]);
  return [
    ...records.map(({ _id, __v, ...r }) => ({ id: _id, ...r })),
    ...users.map((u) => ({
      id: u.id, name: u.fullName, district: u.district, upazila: u.upazila,
      phone: u.mobileNumber ? `+880 ${u.mobileNumber}` : '', verifiedDls: u.verified, selfRegistered: true,
    })),
  ];
}
router.get('/farmers', async (req, res) => res.json({ farmers: await registry() }));
router.get('/farmers/export.csv', async (req, res) => {
  const columns = ['farmerCode', 'name', 'district', 'upazila', 'farmType', 'herdOrAcreage', 'phone', 'verifiedDls'];
  // A leading quote stops spreadsheet programs from running a value as a formula
  const cell = (x) => `"${String(x ?? '').replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
  const rows = (await registry()).map((f) => columns.map((c) => cell(f[c])).join(','));
  res.attachment('farmers.csv').send([columns.join(','), ...rows].join('\n'));
});
router.post('/farmers', validate(v.farmerSchema), async (req, res) => {
  res.status(201).json({ farmer: await Farmer.create({ ...req.body, farmerCode: code('BD') }) });
});
router.patch('/farmers/:id', validate(v.farmerSchema.partial()), async (req, res) => {
  res.json({ farmer: await update(Farmer, req) });
});
router.delete('/farmers/:id', async (req, res) => {
  found(await Farmer.findByIdAndDelete(req.params.id));
  res.status(204).end();
});

router.get('/pathology', async (req, res) => res.json({ records: await newest(Pathology) }));
router.post('/pathology', validate(v.pathologySchema), async (req, res) => {
  res.status(201).json({ record: await Pathology.create({ ...req.body, scanCode: code('PAT-BD') }) });
});
router.patch('/pathology/:id', validate(v.labSchema), async (req, res) => res.json({ record: await update(Pathology, req) }));

router.get('/broadcasts', async (req, res) => res.json({ broadcasts: await newest(Notification).select('-readBy') }));
router.post('/broadcasts', validate(v.broadcastSchema), async (req, res) => {
  res.status(201).json({ broadcast: await Notification.create({ ...req.body, sentBy: req.user._id }) });
});

router.get('/emergencies', async (req, res) => res.json({ emergencies: await newest(Emergency) }));
router.patch('/emergencies/:id', validate(v.emergencyStatusSchema), async (req, res) => {
  res.json({ emergency: await update(Emergency, req) });
});

const settings = (change = {}) =>
  Setting.findOneAndUpdate({}, change, { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true });
router.get('/settings', async (req, res) => res.json({ settings: await settings() }));
router.patch('/settings', validate(v.settingSchema), async (req, res) => res.json({ settings: await settings(req.body) }));

// All registered accounts: total, count per role and a paged list
router.get('/users', async (req, res) => {
  const { role, q, page } = req.query;
  const filter = {};
  if (role) filter.role = String(role);
  if (q) {
    const rx = new RegExp(String(q).slice(0, 60).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ fullName: rx }, { mobileNumber: rx }, { district: rx }, { email: rx }];
  }
  const current = Math.max(parseInt(page) || 1, 1);
  const [users, matched, total, groups] = await Promise.all([
    User.find(filter).sort({ createdAt: -1, _id: -1 }).skip((current - 1) * 20).limit(20),
    User.countDocuments(filter),
    User.countDocuments(),
    User.aggregate([{ $group: { _id: '$role', count: { $sum: 1 } } }]),
  ]);
  res.json({
    total,
    byRole: Object.fromEntries(groups.map((g) => [g._id, g.count])),
    matched,
    page: current,
    totalPages: Math.ceil(matched / 20) || 1,
    users: users.map((u) => u.toPublic()),
  });
});

router.patch('/users/:id/active', validate(v.activeSchema), async (req, res) => {
  if (req.params.id === req.user.id) throw new ApiError(400, 'You cannot change your own account');
  const user = found(await User.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after' }));
  if (!user.active) await RefreshToken.deleteMany({ user: user._id });
  res.json({ user: user.toPublic() });
});

// Includes hidden questions, so an admin can review them
router.get('/questions', async (req, res) => {
  res.json({ questions: await newest(Question).populate('author', 'fullName district') });
});

router.get('/audit-logs', async (req, res) => {
  res.json({ logs: await newest(AuditLog).populate('actor', 'fullName') });
});

export default router;
