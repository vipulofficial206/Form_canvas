import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
  id: String,
  question: String,
  type: String,
  options: [String],
  correctAnswer: mongoose.Schema.Types.Mixed,
});

const formSchema = new mongoose.Schema({
  title: String,
  description: String,
  formType: { type: String, enum: ['quiz', 'feedback', 'survey'], default: 'feedback' },
  questions: [questionSchema],
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  acceptingResponses: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.model('Form', formSchema);
