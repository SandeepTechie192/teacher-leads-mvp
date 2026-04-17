import express from 'express';
import cors from 'cors';
import teacherRoutes from './routes/teacherRoutes.js';
import leadRoutes from './routes/leadRoutes.js';

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use('/api', teacherRoutes);
  app.use('/api', leadRoutes);

  app.use((error, _request, response, _next) => {
    const status = error.status || 500;
    response.status(status).json({ message: error.message || 'Server error' });
  });

  return app;
}