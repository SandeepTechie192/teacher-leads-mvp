import dotenv from 'dotenv';
import { pathToFileURL } from 'url';
import { connectDB } from '../config/db.js';
import { Teacher } from '../models/Teacher.js';

dotenv.config();

const defaultTeachers = [
  {
    name: 'Khan sir',
    whatsapp: '919140277159',
    subjects: ['maths', 'physics']
  },
  {
    name: 'Ashutosh sir',
    whatsapp: '919140277159',
    subjects: ['chemistry', 'biology']
  }
];

function toSlug(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export async function seedTeachersIfNeeded() {
  for (const teacher of defaultTeachers) {
    const teacherData = {
      ...teacher,
      slug: toSlug(teacher.name)
    };

    await Teacher.updateOne(
      { name: teacher.name },
      { $set: teacherData },
      { upsert: true }
    );
  }

  console.log('Synced default teachers');
}

async function run() {
  await connectDB();
  await seedTeachersIfNeeded();
  process.exit(0);
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isDirectRun) {
  run().catch((error) => {
    console.error('Failed to seed teachers:', error);
    process.exit(1);
  });
}