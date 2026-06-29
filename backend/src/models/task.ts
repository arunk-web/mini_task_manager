import mongoose, { Document, Schema } from 'mongoose';

export interface ITaskDocument extends Document {
  title: string;
  description?: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const taskSchema = new Schema<ITaskDocument>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [200, 'Max 200 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Max 1000 characters'],
      default: '',
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export default mongoose.model<ITaskDocument>('Task', taskSchema);