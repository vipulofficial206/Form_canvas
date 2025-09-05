import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from '../../services/api';
import { toast } from 'react-toastify';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

const ResponseViewer = () => {
  const { id } = useParams();
  const [form, setForm] = useState(null);
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('submissions');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        const [formRes, responseRes] = await Promise.all([
          axios.get(`/forms/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get(`/responses/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);
        setForm(formRes.data);
        setResponses(responseRes.data);
      } catch (err) {
        console.error('Error fetching data:', err);
        toast.error(
          err.response?.status === 401
            ? 'Unauthorized access. Please log in.'
            : 'Failed to load form or responses.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const getAnswerText = (response, questionIndex) => {
    const answers = response.answers?.[0]?.answers;
    return answers?.[questionIndex] ?? 'No answer provided';
  };

  const generateAnalysisData = () => {
    const analysis = [];

    form.questions.forEach((question, qIndex) => {
      const answerCounts = {};

      responses.forEach((response) => {
        const answer =
          response.answers?.[0]?.answers?.[qIndex] || 'No answer provided';
        answerCounts[answer] = (answerCounts[answer] || 0) + 1;
      });

      const chartData = Object.entries(answerCounts).map(([key, value]) => ({
        answer: key,
        count: value,
      }));

      analysis.push({ question: question.text, data: chartData });
    });

    return analysis;
  };

  if (loading) return <p className="p-8 text-center">Loading...</p>;
  if (!form) return <p className="p-8 text-center text-red-500">Form not found.</p>;

  const analysisData = generateAnalysisData();

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-2">{form.title}</h1>
      <p className="mb-4 text-gray-600">{form.description}</p>

      <div className="flex gap-4 mb-6">
        <button
          className={`px-4 py-2 rounded ${view === 'submissions' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
          onClick={() => setView('submissions')}
        >
          View Submissions
        </button>
        <button
          className={`px-4 py-2 rounded ${view === 'analysis' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
          onClick={() => setView('analysis')}
        >
          View Analysis
        </button>
      </div>

      {view === 'submissions' ? (
        responses.length === 0 ? (
          <p className="text-center text-gray-500">No responses submitted yet.</p>
        ) : (
          responses.map((response, i) => (
            <div key={response._id} className="mb-6 p-4 bg-white shadow rounded">
              <h2 className="font-semibold text-lg mb-4">Response #{i + 1}</h2>

              {form.type === 'quiz' && typeof response.score === 'number' && (
                <p className="mb-3 font-medium text-green-600">
                  Total Score: {response.score}
                </p>
              )}

              <div className="space-y-4 mb-4">
                {form.questions?.map((question, questionIndex) => {
                  const evaluated = response.evaluatedAnswers?.find(
                    e => e.questionId === question._id
                  );
                  return (
                    <div key={question._id} className="p-3 bg-gray-100 rounded">
                      <p className="font-medium">{question.text}</p>
                      <p className="text-gray-700">
                        Answer: {evaluated ? evaluated.givenAnswer : getAnswerText(response, questionIndex)}
                      </p>
                      {form.type === 'quiz' && evaluated && (
                        <>
                          <p className="text-sm text-gray-600">
                            Correct Answer: {evaluated.correctAnswer}
                          </p>
                          <p className={`text-sm ${evaluated.isCorrect ? 'text-green-600' : 'text-red-500'}`}>
                            {evaluated.isCorrect ? 'Correct' : 'Incorrect'} ({evaluated.marksAwarded} marks)
                          </p>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
              <p className="text-sm text-gray-500">
                Submitted: {new Date(response.submittedAt).toLocaleString()}
              </p>
            </div>
          ))
        )
      ) : (
        <div className="space-y-8">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
            Response Analysis for: <span className="text-blue-600">{form.title}</span>
          </h2>
          {analysisData.map((item, index) => {
            const totalResponses = item.data.reduce((sum, entry) => sum + entry.count, 0);
            const mostSelected = item.data.reduce((max, entry) => entry.count > max.count ? entry : max, { answer: '', count: 0 });

            return (
              <div key={index} className="bg-white p-6 rounded-xl shadow">
                <h3 className="font-bold text-xl mb-2 text-blue-700">{item.question}</h3>
                {totalResponses === 0 ? (
                  <p className="text-gray-500 italic">No data available for this question.</p>
                ) : (
                  <>
                    <p className="mb-4 text-sm text-gray-600">
                      Total Responses: <strong>{totalResponses}</strong> | Most Selected: <strong>{mostSelected.answer}</strong> ({mostSelected.count})
                    </p>
                    <ResponsiveContainer width="100%" height={320}>
                      <BarChart data={item.data}>
                        <XAxis dataKey="answer" tick={{ fontSize: 12 }} />
                        <YAxis allowDecimals={false} />
                        <Tooltip formatter={(value, name) => [`${value} (${((value / totalResponses) * 100).toFixed(1)}%)`, 'Responses']} />
                        <Legend />
                        <Bar dataKey="count" fill="#3B82F6" />
                      </BarChart>
                    </ResponsiveContainer>
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-10">
        <button
          onClick={() => navigate('/dashboard')}
          className="bg-gray-600 hover:bg-gray-700 text-white py-2 px-6 rounded"
        >
          ← Back
        </button>
      </div>
    </div>
  );
};

export default ResponseViewer;
