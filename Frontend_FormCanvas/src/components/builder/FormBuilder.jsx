import React, { useState } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import { v4 as uuidv4 } from 'uuid';
import axios from 'axios';
import QuestionComponent from './QuestionComponent';
import { toast } from 'react-toastify';
import QRCodeGenerator from '../QRCodeGenerator';
import { useNavigate } from 'react-router-dom';

const QuestionTypes = [
  { type: 'text', label: 'Text' },
  { type: 'multiple-choice', label: 'Multiple Choice' },
  { type: 'checkbox', label: 'Checkbox' },
  { type: 'date', label: 'Date' },
  { type: 'file', label: 'File Upload' },
  { type: 'paragraph', label: 'Paragraph' },
  { type: 'dropdown', label: 'Dropdown' },
];

const DraggableQuestion = ({ type, label }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'QUESTION',
    item: { type },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      className={`p-2 px-4 mb-2 border rounded shadow-sm bg-white cursor-move ${
        isDragging ? 'opacity-50' : ''
      }`}
    >
      {label}
    </div>
  );
};

const FormBuilder = () => {
  const [formType, setFormType] = useState('feedback');
  const [formTitle, setFormTitle] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [questions, setQuestions] = useState([]);
  const [formId, setFormId] = useState(null);
  const navigate = useNavigate();
  
  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'QUESTION',
    drop: (item) => addQuestion(item.type),
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  const addQuestion = (type) => {
    const newQuestion = {
      id: uuidv4(),
      question: '',
      type,
      options:
        type === 'multiple-choice' || type === 'checkbox' || type === 'dropdown'
          ? ['Option 1', 'Option 2']
          : [],
      correctAnswer: null,
    };
    setQuestions((prev) => [...prev, newQuestion]);
  };

  const handleQuestionChange = (index, updatedQuestion) => {
    const updated = [...questions];
    updated[index] = updatedQuestion;
    setQuestions(updated);
  };

  const removeQuestion = (index) => {
    setQuestions((prev) => prev.filter((_, i) => i !== index));
  };

  const saveForm = async () => {
    const payload = {
      title: formTitle,
      description: formDescription,
      formType,
      questions,
    };
    const token = localStorage.getItem('token');
    try {
      const res = await axios.post('http://localhost:5000/api/forms', payload ,{
        headers: {
          Authorization: `Bearer ${token}`, // Add token here
        },
      });
      setFormId(res.data._id);
      toast.success('Form saved successfully!');
    } catch (err) {
      toast.error('Failed to save form.');
    }
  };

  return (
    <div className="p-4 sm:p-6 max-w-full min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-4 text-center">Form Builder</h1>

      <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
        {/* Sidebar */}
        <div className="w-full lg:w-1/4 max-h-[400px] lg:max-h-screen sticky lg:top-0 p-4 bg-white border rounded shadow overflow-y-auto">
          <h2 className="text-lg font-semibold mb-3">Question Types</h2>
          {QuestionTypes.map(({ type, label }) => (
            <DraggableQuestion key={type} type={type} label={label} />
          ))}
        </div>

        {/* Form Canvas */}
        <div className="w-full lg:w-3/4 mt-4 lg:mt-0">
          {/* Form Type Selector */}
          <div className="mb-4">
            <label className="font-medium mr-4">Form Type:</label>
            <select
              value={formType}
              onChange={(e) => setFormType(e.target.value)}
              className="p-2 border rounded"
            >
              <option value="quiz">Quiz</option>
              <option value="feedback">Feedback</option>
              <option value="survey">Survey</option>
            </select>
          </div>

          <input
            type="text"
            className="w-full p-2 mb-2 border rounded"
            placeholder="Form Title"
            value={formTitle}
            onChange={(e) => setFormTitle(e.target.value)}
          />
          <textarea
            className="w-full p-2 mb-4 border rounded"
            placeholder="Form Description"
            value={formDescription}
            onChange={(e) => setFormDescription(e.target.value)}
          />

          <div
            ref={drop}
            className={`p-4 border-2 border-dashed rounded bg-white shadow min-h-[300px] ${
              isOver ? 'bg-blue-50' : ''
            }`}
          >
            <h2 className="text-lg font-semibold mb-4">Your Form</h2>
            {questions.length === 0 && (
              <p className="text-gray-400">Drag and drop questions here.</p>
            )}
            {questions.map((question, index) => (
              <div key={question.id} className="mb-4 p-3 border rounded bg-gray-50">
                <QuestionComponent
                  question={question}
                  index={index}
                  onAnswerChange={handleQuestionChange}
                  formType={formType}
                />
                <button
                  onClick={() => removeQuestion(index)}
                  className="mt-2 text-red-500 text-sm hover:underline"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <div className='flex gap-4'>
          <button
            onClick={saveForm}
            className="mt-6 bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded"
          >
            Save Form
          </button>
          <button onClick={() => navigate('/dashboard')}
            className="mt-6 bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded">← Back </button>
            </div>
          {/* QR + Share Section */}
          {formId && (
            <div className="mt-6 p-4 border rounded bg-white shadow">
              <h3 className="text-lg font-semibold mb-2">Share Your Form</h3>
              <p className="mb-2">Response Link:</p>
              <input
                className="w-full mb-2 p-2 border rounded bg-gray-50"
                value={`${window.location.origin}/form/fill/${formId}`}
                readOnly
              />
              <QRCodeGenerator formId={formId} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FormBuilder;
