import mongoose from 'mongoose';

const JobSchema = new mongoose.Schema({
  userId:      { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  frame1Path:  { type: String, required: true },
  frame2Path:  { type: String, required: true },
  outputPath:  { type: String },
  times:       { type: Number, default: 6 },
  fps:         { type: Number, default: 30 },
  frameCount:  { type: Number },
  status:      { type: String, enum: ['pending', 'processing', 'done', 'error'], default: 'pending' },
  errorMsg:    { type: String },
  createdAt:   { type: Date, default: Date.now },
  completedAt: { type: Date },
});

export default mongoose.model('Job', JobSchema);
