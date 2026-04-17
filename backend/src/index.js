import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import { createApp } from './app.js';
import { seedTeachersIfNeeded } from './seed/seedTeachers.js';

dotenv.config();

const port = process.env.PORT || 4000;

async function start() {
  await connectDB();
  await seedTeachersIfNeeded();

  const app = createApp();
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

start().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});