import 'dotenv/config';

const required = (name) => {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
};

export const env = {
  // Set OTP_REQUIRED=false to allow registration without an SMS code
  otpRequired: process.env.OTP_REQUIRED !== 'false',
  isProd: process.env.NODE_ENV === 'production',
  port: Number(process.env.PORT) || 5000,
  mongoUri: required('MONGODB_URI'),
  jwtSecret: required('JWT_SECRET'),
  clientUrl: process.env.CLIENT_URL || 'http://localhost:3000',
};

if (env.jwtSecret.length < 32) throw new Error('JWT_SECRET must be at least 32 characters');
