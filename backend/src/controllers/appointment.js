import crypto from 'node:crypto';
import { Appointment } from '../models/Appointment.js';
import { DoctorProfile } from '../models/DoctorProfile.js';
import { uploadPrivate, signedUrl } from '../services/upload.js';
import { ApiError } from '../utils/ApiError.js';

// Each role sees only its own appointments; admin sees all
async function scope(user) {
  if (user.role === 'admin') return {};
  if (user.role === 'veterinarian') {
    const profile = await DoctorProfile.findOne({ user: user._id, status: 'approved' });
    if (!profile) throw new ApiError(403, 'Doctor account is not approved');
    return { doctor: profile._id };
  }
  return { farmer: user._id };
}

async function findOwn(req) {
  const item = await Appointment.findOne({ _id: req.params.id, ...(await scope(req.user)) });
  if (!item) throw new ApiError(404, 'Appointment not found');
  return item;
}

const view = (a) => {
  const { _id, __v, attachment, doctor, farmer, ...rest } = a.toObject();
  return {
    ...rest,
    id: String(_id),
    doctorId: String(doctor?._id || doctor),
    doctorName: doctor?.name,
    farmerName: farmer?.fullName,
    attachmentUrl: attachment?.publicId ? signedUrl(attachment) : null,
  };
};
const names = [{ path: 'doctor', select: 'name' }, { path: 'farmer', select: 'fullName' }];
const send = async (res, item, status = 200) => res.status(status).json({ appointment: view(await item.populate(names)) });

export async function book(req, res) {
  const { doctorId, ...data } = req.body;
  if (!(await DoctorProfile.exists({ _id: doctorId, status: 'approved' }))) throw new ApiError(404, 'Doctor not available');
  const number = crypto.randomInt(100000, 1000000);
  const item = await Appointment.create({
    ...data,
    code: `NC-BD-${number}-${crypto.randomBytes(2).toString('hex')}`,
    farmer: req.user._id,
    doctor: doctorId,
    jitsiLink: `https://meet.jit.si/NatureCare-Consult-${crypto.randomBytes(12).toString('hex')}`,
    attachment: req.file ? await uploadPrivate(req.file, 'appointments') : undefined,
  });
  await send(res, item, 201);
}

export async function list(req, res) {
  const items = await Appointment.find(await scope(req.user)).populate(names).sort({ createdAt: -1 }).limit(200);
  res.json({ appointments: items.map(view) });
}

export async function setStatus(req, res) {
  const item = await findOwn(req);
  const { status } = req.body;
  if (['completed', 'cancelled'].includes(item.status)) throw new ApiError(409, 'Appointment is already closed');
  if (req.user.role !== 'veterinarian' && req.user.role !== 'admin' && status !== 'cancelled') {
    throw new ApiError(403, 'You can only cancel');
  }
  item.status = status;
  await item.save();
  await send(res, item);
}

export async function reassign(req, res) {
  const item = await findOwn(req);
  if (!(await DoctorProfile.exists({ _id: req.body.doctorId, status: 'approved' }))) throw new ApiError(404, 'Doctor not available');
  item.doctor = req.body.doctorId;
  await item.save();
  await send(res, item);
}

export async function prescribe(req, res) {
  const item = await findOwn(req);
  if (item.status === 'cancelled') throw new ApiError(409, 'Appointment is cancelled');
  item.prescription = { ...req.body, issuedAt: new Date() };
  item.status = 'completed';
  await item.save();
  await send(res, item);
}
