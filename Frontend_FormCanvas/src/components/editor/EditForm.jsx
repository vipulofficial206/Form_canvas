import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from '../../services/api';
import { toast } from 'react-toastify';

const EditForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', description: '', questions: [] });
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchForm = async () => {
      try {
        const res = await axios.get(`/forms/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setForm(res.data);
      } catch (err) {
        toast.error('Failed to load form');
      }
    };

    fetchForm();
  }, [id, token]);

  const handleUpdate = async () => {
    try {
      await axios.put(`http://localhost:5000/api/forms/${id}`, form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success('Form updated successfully!');
      navigate('/dashboard');
    } catch (err) {
      toast.error('Update failed. Please try again.');
    }
  };

  const handleLabelChange = (index, newLabel) => {
    const updatedQuestions = form.questions.map((q, i) =>
      i === index ? { ...q, question: newLabel } : q
    );
    setForm(prevForm => ({ ...prevForm, questions: updatedQuestions }));
  };

  const handleOptionChange = (questionIndex, optionIndex, newOption) => {
    const updatedQuestions = form.questions.map((q, i) => {
      if (i === questionIndex) {
        const updatedOptions = q.options.map((opt, j) =>
          j === optionIndex ? newOption : opt
        );
        return { ...q, options: updatedOptions };
      }
      return q;
    });
    setForm(prevForm => ({ ...prevForm, questions: updatedQuestions }));
  };

  const handleQuestionTypeChange = (index, newType) => {
    const updatedQuestions = form.questions.map((q, i) => {
      if (i === index) {
        const updatedOptions = newType === 'text' ? [] : q.options;
        return { ...q, type: newType, options: updatedOptions };
      }
      return q;
    });
    setForm(prevForm => ({ ...prevForm, questions: updatedQuestions }));
  };

  const addNewQuestion = () => {
    const newQuestion = {
      id: Date.now().toString(),
      question: '',
      type: 'multiple-choice',
      options: [''],
      correctAnswer: null,
    };
    setForm(prevForm => ({ ...prevForm, questions: [...prevForm.questions, newQuestion] }));
  };

  const addNewOption = (questionIndex) => {
    const updatedQuestions = form.questions.map((q, i) => {
      if (i === questionIndex) {
        return { ...q, options: [...q.options, ''] };
      }
      return q;
    });
    setForm(prevForm => ({ ...prevForm, questions: updatedQuestions }));
  };

  const deleteQuestion = (index) => {
    const updatedQuestions = form.questions.filter((_, i) => i !== index);
    setForm(prevForm => ({ ...prevForm, questions: updatedQuestions }));
  };

  const deleteOption = (questionIndex, optionIndex) => {
    const updatedQuestions = form.questions.map((q, i) => {
      if (i === questionIndex) {
        const updatedOptions = q.options.filter((_, j) => j !== optionIndex);
        return { ...q, options: updatedOptions };
      }
      return q;
    });
    setForm(prevForm => ({ ...prevForm, questions: updatedQuestions }));
  };

  const handleDescriptionChange = (e) => {
    setForm(prevForm => ({ ...prevForm, description: e.target.value }));
  };

  const handleTitleChange = (e) => {
    setForm(prevForm => ({ ...prevForm, title: e.target.value }));
  };

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-6">
        <h1 className="text-2xl font-semibold mb-4">Edit Form</h1>

        <input
          type="text"
          value={form.title}
          onChange={handleTitleChange}
          placeholder="Form Title"
          className="w-full p-3 mb-4 border border-gray-300 rounded-md"
        />

        <textarea
          value={form.description}
          onChange={handleDescriptionChange}
          placeholder="Description"
          className="w-full p-3 mb-4 border border-gray-300 rounded-md"
          rows={4}
        />

        {form.questions.map((q, questionIndex) => (
          <div key={q.id} className="mb-6 p-4 border rounded-md bg-gray-50">
            <input
              type="text"
              value={q.question}
              onChange={(e) => handleLabelChange(questionIndex, e.target.value)}
              placeholder={`Question ${questionIndex + 1}`}
              className="w-full p-3 mb-3 border border-gray-300 rounded-md"
            />

            <select
              value={q.type}
              onChange={(e) => handleQuestionTypeChange(questionIndex, e.target.value)}
              className="w-full p-2 mb-4 border border-gray-300 rounded-md"
            >
              <option value="multiple-choice">Multiple Choice</option>
              <option value="checkbox">Checkbox</option>
              <option value="text">Text Input</option>
              <option value="dropdown">Dropdown</option>
            </select>

            {(q.type === 'multiple-choice' || q.type === 'checkbox' || q.type === 'dropdown') && (
              <div className="mb-4">
                {q.options.map((option, optionIndex) => (
                  <div key={optionIndex} className="flex items-center mb-2">
                    <input
                      type="text"
                      value={option}
                      onChange={(e) => handleOptionChange(questionIndex, optionIndex, e.target.value)}
                      placeholder={`Option ${optionIndex + 1}`}
                      className="w-full p-2 border border-gray-300 rounded-md mr-2"
                    />
                    <button
                      onClick={() => deleteOption(questionIndex, optionIndex)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      ✕
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => addNewOption(questionIndex)}
                  className="bg-green-500 text-white px-4 py-2 mt-2 rounded-md hover:bg-green-600"
                >
                  Add Option
                </button>
              </div>
            )}

            <button
              onClick={() => deleteQuestion(questionIndex)}
              className="bg-red-600 text-white px-4 py-2 mt-2 rounded hover:bg-red-700"
            >
              Delete Question
            </button>
          </div>
        ))}

        <div className="flex flex-wrap gap-4 mt-6">
          <button
            onClick={addNewQuestion}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
          >
            Add New Question
          </button>

          <button
            onClick={handleUpdate}
            className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700"
          >
            Save Changes
          </button>

          <button
            onClick={() => navigate('/dashboard')}
            className="bg-gray-600 hover:bg-gray-700 text-white py-2 px-6 rounded"
          >
            ← Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditForm;
