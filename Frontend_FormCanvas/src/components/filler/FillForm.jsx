// src/components/filler/FillForm.jsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from '../../services/api.js';
import { toast } from 'react-toastify';

const FillForm = () => {
  const { id } = useParams();
  const [form, setForm] = useState(null);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchForm = async () => {
      try {
        const res = await axios.get(`/forms/${id}`);
        if (!res.data.acceptingResponses) {
          toast.warning('This form is not accepting responses currently.');
        }
        setForm(res.data);
        setLoading(false);
      } catch {
        toast.error('Error loading form');
        setLoading(false);
      }
    };
    fetchForm();
  }, [id]);

  const handleChange = (index, value) => {
    setAnswers((prev) => ({ ...prev, [index]: value }));
  };

  const handleSubmit = async () => {
    if (!form.acceptingResponses) {
      toast.warning('This form is closed for responses.');
      return;
    }

    try {
      await axios.post(`/responses/${id}`, { answers });
      toast.success('Response submitted successfully!');
    } catch {
      toast.error('Failed to submit response');
    }
  };

  const renderQuestion = (q, index) => {
    const inputClasses = 'w-full p-2 border rounded bg-white';

    switch (q.type) {
      case 'text':
      case 'date':
      case 'file':
        return (
          <input
            type={q.type}
            className={inputClasses}
            onChange={(e) => handleChange(index, e.target.value)}
            placeholder="Your answer"
          />
        );

      case 'paragraph':
        return (
          <textarea
            rows="4"
            className={inputClasses}
            placeholder="Type your response..."
            onChange={(e) => handleChange(index, e.target.value)}
          />
        );

      case 'multiple-choice':
        return (
          <div className="space-y-1">
            {q.options.map((opt, idx) => (
              <label key={idx} className="block">
                <input
                  type="radio"
                  name={`question-${index}`}
                  value={opt}
                  onChange={(e) => handleChange(index, e.target.value)}
                  className="mr-2"
                />
                {opt}
              </label>
            ))}
          </div>
        );

      case 'checkbox':
        return (
          <div className="space-y-1">
            {q.options.map((opt, idx) => (
              <label key={idx} className="block">
                <input
                  type="checkbox"
                  value={opt}
                  onChange={(e) => {
                    const selected = answers[index] || [];
                    if (e.target.checked) {
                      handleChange(index, [...selected, opt]);
                    } else {
                      handleChange(index, selected.filter((item) => item !== opt));
                    }
                  }}
                  className="mr-2"
                />
                {opt}
              </label>
            ))}
          </div>
        );

      case 'dropdown':
        return (
          <select
            className={inputClasses}
            onChange={(e) => handleChange(index, e.target.value)}
            defaultValue=""
          >
            <option disabled value="">Select an option</option>
            {q.options.map((opt, idx) => (
              <option key={idx} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        );

      default:
        return <p className="text-red-500">Unsupported question type</p>;
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading form...</div>;
  }

  if (!form) {
    return <div className="p-8 text-center text-red-500">Form not found.</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-8 bg-gray-100 min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-blue-700">{form.title}</h1>
        <p className="text-gray-600">{form.description}</p>
        {!form.acceptingResponses && (
          <p className="mt-2 text-sm text-red-600 font-semibold">
            ⚠️ This form is not accepting responses.
          </p>
        )}
      </div>

      {form.questions.map((q, index) => (
        <div key={q.id} className="mb-6">
          <label className="block mb-2 font-medium text-gray-800">
            {index + 1}. {q.question}
          </label>
          {renderQuestion(q, index)}
        </div>
      ))}

      <button
        onClick={handleSubmit}
        className={`mt-4 px-6 py-2 rounded text-white ${
          form.acceptingResponses ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-400 cursor-not-allowed'
        }`}
        disabled={!form.acceptingResponses}
      >
        Submit Response
      </button>
    </div>
  );
};

export default FillForm;
