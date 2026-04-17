import { Router } from 'express';
import mongoose from 'mongoose';
import { Teacher } from '../models/Teacher.js';

const router = Router();

router.get('/teachers', async (_request, response, next) => {
  try {
    const teachers = await Teacher.find().lean();
    response.json({ teachers });
  } catch (error) {
    next(error);
  }
});

router.get('/teacher/:slug', async (request, response, next) => {
  try {
    const teacher = await Teacher.findOne({ slug: request.params.slug }).lean();

    if (!teacher) {
      return response.status(404).json({ message: 'Teacher not found' });
    }

    response.json({ teacher });
  } catch (error) {
    next(error);
  }
});

router.get('/teacher-by-id/:id', async (request, response, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(request.params.id)) {
      return response.status(400).json({ message: 'Invalid teacher ID' });
    }

    const teacher = await Teacher.findById(request.params.id).lean();

    if (!teacher) {
      return response.status(404).json({ message: 'Teacher not found' });
    }

    response.json({ teacher });
  } catch (error) {
    next(error);
  }
});

export default router;