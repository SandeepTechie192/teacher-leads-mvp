import mongoose from 'mongoose';

const teacherSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true
    },
    whatsapp: {
      type: String,
      required: true,
      trim: true
    },
    subjects: {
      type: [String],
      default: []
    }
  },
  {
    timestamps: true
  }
);

export const Teacher = mongoose.model('Teacher', teacherSchema);