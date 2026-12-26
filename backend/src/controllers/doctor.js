import { DoctorProfile } from '../models/DoctorProfile.js';
import { User } from '../models/User.js';
import { uploadPrivate, signedUrl } from '../services/upload.js';
import { ApiError } from '../utils/ApiError.js';

const csv = (v) => (typeof v === 'string' && v ? v.split(',') : null);
const found = (doc) => {
  if (!doc) throw new ApiError(404, 'Doctor not found');
  return doc;
};

export async function search(req, res) {
  const { q, division, specializations, cadres, availability, dialect, sort, page, limit } = req.query;
  const filter = { status: 'approved' };
  if (division && division !== 'all') filter.division = String(division);
  if (csv(specializations)) filter.specializations = { $in: csv(specializations) };
  if (csv(cadres)) filter.cadre = { $in: csv(cadres) };
  if (availability && availability !== 'all') filter.availability = String(availability);
  if (dialect && dialect !== 'all') filter.dialects = String(dialect);
  if (q) {
    const rx = new RegExp(String(q).slice(0, 60).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = ['name', 'bnName', 'degree', 'hospital', 'districtLabel', 'tags'].map((f) => ({ [f]: rx }));
  }
  const order = { fee: { fee: 1 }, experience: { experienceYears: -1 } }[sort] || { rating: -1 };
  const size = Math.min(Math.max(parseInt(limit) || 6, 1), 50);
  const current = Math.max(parseInt(page) || 1, 1);
  const [doctors, total, online] = await Promise.all([
    DoctorProfile.find(filter).sort({ ...order, _id: 1 }).skip((current - 1) * size).limit(size),
    DoctorProfile.countDocuments(filter),
    DoctorProfile.countDocuments({ status: 'approved', onlineNow: true }),
  ]);
  res.json({ doctors, total, page: current, totalPages: Math.max(1, Math.ceil(total / size)), onlineCount: online });
}

export async function getOne(req, res) {
  res.json({ doctor: found(await DoctorProfile.findOne({ _id: req.params.id, status: 'approved' })) });
}

export async function myProfile(req, res) {
  res.json({ doctor: found(await DoctorProfile.findOne({ user: req.user._id })) });
}

export async function updateMyProfile(req, res) {
  const doctor = await DoctorProfile.findOneAndUpdate({ user: req.user._id }, req.body, { returnDocument: 'after' });
  res.json({ doctor: found(doctor) });
}

export async function uploadCertificate(req, res) {
  if (!req.file) throw new ApiError(400, 'Certificate file is required');
  const doctor = found(await DoctorProfile.findOne({ user: req.user._id }));
  doctor.certificate = await uploadPrivate(req.file, 'certificates');
  doctor.certificateName = req.file.originalname.slice(0, 150);
  doctor.status = 'pending'; // a new certificate needs a new review
  await doctor.save();
  await User.updateOne({ _id: req.user._id }, { verified: false });
  res.json({ doctor });
}

export async function adminList(req, res) {
  const filter = req.query.status ? { status: String(req.query.status) } : {};
  res.json({ doctors: await DoctorProfile.find(filter).sort({ createdAt: -1 }) });
}

export async function adminCreate(req, res) {
  res.status(201).json({ doctor: await DoctorProfile.create(req.body) });
}

export async function setStatus(req, res) {
  const doctor = found(await DoctorProfile.findByIdAndUpdate(req.params.id, { status: req.body.status }, { returnDocument: 'after' }));
  if (doctor.user) await User.updateOne({ _id: doctor.user }, { verified: doctor.status === 'approved' });
  res.json({ doctor });
}

export async function certificateLink(req, res) {
  const doctor = found(await DoctorProfile.findById(req.params.id).select('+certificate'));
  if (!doctor.certificate?.publicId) throw new ApiError(404, 'No certificate uploaded');
  res.json({ url: signedUrl(doctor.certificate) });
}
