import mongoose from 'mongoose';

const responseSchema = new mongoose.Schema({
  form: { type: mongoose.Schema.Types.ObjectId, ref: 'Form' },
  answers: { type: Array, required: true },
  submittedAt: { type: Date, default: Date.now },
  score: { type: Number }, // Total score for quiz
  evaluatedAnswers: { type: Array } // Optional: show which were correct/incorrect
});

export default mongoose.model('Response', responseSchema);
