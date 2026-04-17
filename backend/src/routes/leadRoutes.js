import { Router } from 'express';
import mongoose from 'mongoose';
import { Teacher } from '../models/Teacher.js';
import { Lead } from '../models/Lead.js';

const router = Router();

router.post('/lead', async (request, response, next) => {
  try {
    const { name, phone, teacherId, subject } = request.body;

    if (!name || !phone || !teacherId || !subject) {
      return response.status(400).json({ message: 'name, phone, teacherId, and subject are required' });
    }

    if (!mongoose.Types.ObjectId.isValid(teacherId)) {
      return response.status(400).json({ message: 'teacherId is invalid' });
    }

    const teacher = await Teacher.findById(teacherId).lean();

    if (!teacher) {
      return response.status(404).json({ message: 'Teacher not found' });
    }

    const normalizedSubject = String(subject).trim().toLowerCase();

    if (!teacher.subjects?.map((item) => item.toLowerCase()).includes(normalizedSubject)) {
      return response.status(400).json({ message: 'Subject is invalid for this teacher' });
    }

    const lead = await Lead.create({ name, phone, teacherId, subject: normalizedSubject });

    response.status(201).json({ lead });
  } catch (error) {
    next(error);
  }
});

router.get('/leads/:teacherId', async (request, response, next) => {
  try {
    const { teacherId } = request.params;
    const { subject } = request.query;

    if (!mongoose.Types.ObjectId.isValid(teacherId)) {
      return response.status(400).json({ message: 'teacherId is invalid' });
    }

    const teacher = await Teacher.findById(teacherId).lean();

    if (!teacher) {
      return response.status(404).json({ message: 'Teacher not found' });
    }

    const query = { teacherId };

    if (subject) {
      query.subject = String(subject).trim().toLowerCase();
    }

    const leads = await Lead.find(query).sort({ createdAt: -1 }).lean();

    response.json({ leads });
  } catch (error) {
    next(error);
  }
});

export default router;