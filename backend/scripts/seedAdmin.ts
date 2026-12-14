import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from '../src/config/db';
import { Admin } from '../src/models/Admin';

const seedAdmin = async () => {
  const name = process.env.SEED_ADMIN_NAME || 'Super Admin';
  const email = (process.env.SEED_ADMIN_EMAIL || 'admin@allinternationaljobs.com')
    .trim()
    .toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD;

  if (!password || password.length < 8) {
    console.error(
      'ERROR: Please set SEED_ADMIN_PASSWORD (min 8 chars) in backend/.env before running seed:admin.'
    );
    process.exit(1);
  }

  await connectDB();

  const existing = await Admin.findOne({ email });
  if (existing) {
    console.log(`Admin already exists for ${email}. Skipping creation.`);
    await mongoose.disconnect();
    process.exit(0);
  }

  const salt = await bcrypt.genSalt(12);
  const passwordHash = await bcrypt.hash(password, salt);

  await Admin.create({
    name,
    email,
    passwordHash,
    role: 'super_admin',
    isActive: true,
  });

  console.log(`Initial Super Admin created successfully: ${email}`);
  await mongoose.disconnect();
  process.exit(0);
};

seedAdmin().catch((err) => {
  console.error('Failed to seed admin:', err);
  process.exit(1);
});

