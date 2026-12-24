import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [120, 'Name must be under 120 characters'],
    },
    contact: {
      type: String,
      required: [true, 'Email or WhatsApp is required'],
      trim: true,
      maxlength: [160, 'Contact must be under 160 characters'],
    },
    type: {
      type: String,
      default: 'SaaS MVP',
      trim: true,
      maxlength: [100, 'Project type must be under 100 characters'],
    },
    budget: {
      type: String,
      default: '',
      trim: true,
      maxlength: [80, 'Budget must be under 80 characters'],
    },
    timeline: {
      type: String,
      default: '',
      trim: true,
      maxlength: [100, 'Timeline must be under 100 characters'],
    },
    brief: {
      type: String,
      required: [true, 'Project brief is required'],
      trim: true,
      maxlength: [4000, 'Brief must be under 4000 characters'],
    },
    status: {
      type: String,
      enum: ['new', 'reviewed', 'replied', 'archived'],
      default: 'new',
    },
    source: {
      type: String,
      default: 'portfolio-web',
    },
  },
  { timestamps: true }
);

export default mongoose.model('Enquiry', enquirySchema);
