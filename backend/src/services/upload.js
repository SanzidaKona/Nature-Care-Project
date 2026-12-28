import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import { ApiError } from '../utils/ApiError.js';

const { CLOUDINARY_CLOUD_NAME: cloud_name, CLOUDINARY_API_KEY: api_key, CLOUDINARY_API_SECRET: api_secret } = process.env;
cloudinary.config({ cloud_name, api_key, api_secret, secure: true });

export const uploader = (types, files = 1, maxMb = 10) =>
  multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: maxMb * 1024 * 1024, files },
    fileFilter: (req, file, done) =>
      types.includes(file.mimetype) ? done(null, true) : done(new ApiError(400, 'File type not allowed')),
  });

// "authenticated" files can only be opened through a signed link
export async function uploadPrivate(file, folder) {
  if (!cloud_name || !api_key || !api_secret) throw new ApiError(503, 'File upload is not configured');
  const result = await new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream({ folder: `naturecare/${folder}`, resource_type: 'auto', type: 'authenticated' }, (err, res) =>
        err ? reject(new ApiError(502, 'Upload failed')) : resolve(res),
      )
      .end(file.buffer);
  });
  return { publicId: result.public_id, resourceType: result.resource_type, format: result.format };
}

export const signedUrl = (f) =>
  cloudinary.utils.private_download_url(f.publicId, f.format, {
    resource_type: f.resourceType,
    type: 'authenticated',
    expires_at: Math.floor(Date.now() / 1000) + 300,
  });

// Community photos are public; returns the https URL
export async function uploadPublic(file, folder) {
  if (!cloud_name || !api_key || !api_secret) throw new ApiError(503, 'File upload is not configured');
  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream({ folder: `naturecare/${folder}`, resource_type: 'image' }, (err, res) =>
        err ? reject(new ApiError(502, 'Upload failed')) : resolve(res.secure_url),
      )
      .end(file.buffer);
  });
}
