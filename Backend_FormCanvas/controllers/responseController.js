import Response from '../models/Responsea.js';
import Form from '../models/Forma.js';

// Submit a response to a form (public)
export const submitResponse = async (req, res) => {
  try {
    const { formId } = req.params;
    const answers = req.body;

    const form = await Form.findById(formId);
    if (!form || !form.acceptingResponses) {
      return res.status(403).json({ message: 'Form not accepting responses' });
    }

    let score = 0;
    let evaluatedAnswers = [];

    if (form.type === 'quiz') {
      // answers assumed to be array with objects like { questionId, answer }
      for (let i = 0; i < answers.length; i++) {
        const userAnswer = answers[i];
        const question = form.questions.find(q => q._id.toString() === userAnswer.questionId);

        if (question) {
          const isCorrect = question.correctAnswer === userAnswer.answer;
          const awardedMarks = isCorrect ? (question.marks || 1) : 0;
          score += awardedMarks;

          evaluatedAnswers.push({
            questionId: userAnswer.questionId,
            givenAnswer: userAnswer.answer,
            correctAnswer: question.correctAnswer,
            isCorrect,
            marksAwarded: awardedMarks,
          });
        } else {
          evaluatedAnswers.push({
            questionId: userAnswer.questionId,
            givenAnswer: userAnswer.answer,
            correctAnswer: null,
            isCorrect: false,
            marksAwarded: 0,
          });
        }
      }
    }

    const responseDoc = await Response.create({
      form: formId,
      answers,
      ...(form.type === 'quiz' && { score, evaluatedAnswers })
    });

    res.status(201).json(responseDoc);
  } catch (err) {
    console.error('Error submitting response:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all responses for a specific form (only accessible to owner)
export const getResponsesForForm = async (req, res) => {
  try {
    const { formId } = req.params;
    const responses = await Response.find({ form: formId });
    res.json(responses);
  } catch (err) {
    console.error('Error fetching responses:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
