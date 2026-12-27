import { AuditLog } from '../models/admin.js';

// Records every successful change made by an admin
export function audit(req, res, next) {
  res.on('finish', () => {
    if (req.user?.role !== 'admin' || req.method === 'GET' || res.statusCode >= 400) return;
    AuditLog.create({ actor: req.user._id, action: `${req.method} ${req.originalUrl.split('?')[0]}` }).catch(console.error);
  });
  next();
}
