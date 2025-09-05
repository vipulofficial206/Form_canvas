import React from 'react';

const QuestionComponent = ({ question, index, onAnswerChange, formType }) => {
  const handleQuestionTextChange = (e) => {
    onAnswerChange(index, { ...question, question: e.target.value });
  };

  const handleCorrectAnswerChange = (e) => {
    onAnswerChange(index, { ...question, correctAnswer: e.target.value });
  };

  const handleOptionChange = (optIndex, value) => {
    const updatedOptions = [...question.options];
    updatedOptions[optIndex] = value;
    onAnswerChange(index, { ...question, options: updatedOptions });
  };

  const addOption = () => {
    onAnswerChange(index, {
      ...question,
      options: [...question.options, `Option ${question.options.length + 1}`],
    });
  };

  const removeOption = (optIndex) => {
    const updatedOptions = question.options.filter((_, i) => i !== optIndex);
    onAnswerChange(index, {
      ...question,
      options: updatedOptions,
      correctAnswer:
        question.type === 'checkbox'
          ? (question.correctAnswer || []).filter((_, i) => i !== optIndex)
          : question.correctAnswer,
    });
  };

  const handleCorrectOptionSelect = (value) => {
    onAnswerChange(index, { ...question, correctAnswer: value });
  };

  const handleMultipleCorrectOptions = (value) => {
    const current = question.correctAnswer || [];
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    onAnswerChange(index, { ...question, correctAnswer: updated });
  };

  const renderAnswerPreview = () => {
    switch (question.type) {
      case 'text':
      case 'paragraph':
        return (
          <>
            <input
              type={question.type === 'text' ? 'text' : 'textarea'}
              disabled
              placeholder="Answer here..."
              className="mt-2 p-2 border rounded w-full"
            />
            {formType === 'quiz' && (
              <input
                type="text"
                placeholder="Correct Answer"
                value={question.correctAnswer || ''}
                onChange={handleCorrectAnswerChange}
                className="mt-2 p-2 border border-green-400 rounded w-full"
              />
            )}
          </>
        );

      case 'multiple-choice':
      case 'dropdown':
        return (
          <>
            {question.options.map((opt, i) => (
              <div key={i} className="flex items-center gap-2 mt-1">
                <input type="radio" disabled />
                <input
                  type="text"
                  value={opt}
                  onChange={(e) => handleOptionChange(i, e.target.value)}
                  placeholder={`Option ${i + 1}`}
                  className="p-1 border-b border-gray-300 focus:outline-none focus:border-blue-500"
                />
                <button
                  onClick={() => removeOption(i)}
                  className="text-red-500 text-sm"
                >
                  ✕
                </button>
                {formType === 'quiz' && (
                  <input
                    type="radio"
                    name={`correct-${question.id}`}
                    checked={question.correctAnswer === opt}
                    onChange={() => handleCorrectOptionSelect(opt)}
                  />
                )}
              </div>
            ))}
            <button onClick={addOption} className="text-blue-600 mt-1 text-sm hover:underline">
              + Add option
            </button>
          </>
        );

      case 'checkbox':
        return (
          <>
            {question.options.map((opt, i) => (
              <div key={i} className="flex items-center gap-2 mt-1">
                <input type="checkbox" disabled />
                <input
                  type="text"
                  value={opt}
                  onChange={(e) => handleOptionChange(i, e.target.value)}
                  placeholder={`Option ${i + 1}`}
                  className="p-1 border-b border-gray-300 focus:outline-none focus:border-blue-500"
                />
                <button
                  onClick={() => removeOption(i)}
                  className="text-red-500 text-sm"
                >
                  ✕
                </button>
                {formType === 'quiz' && (
                  <input
                    type="checkbox"
                    checked={question.correctAnswer?.includes(opt)}
                    onChange={() => handleMultipleCorrectOptions(opt)}
                  />
                )}
              </div>
            ))}
            <button onClick={addOption} className="text-blue-600 mt-1 text-sm hover:underline">
              + Add option
            </button>
          </>
        );

      case 'date':
        return (
          <>
            <input type="date" disabled className="mt-2 p-2 border rounded w-full" />
            {formType === 'quiz' && (
              <input
                type="text"
                placeholder="Correct Date (YYYY-MM-DD)"
                value={question.correctAnswer || ''}
                onChange={handleCorrectAnswerChange}
                className="mt-2 p-2 border border-green-400 rounded w-full"
              />
            )}
          </>
        );

      default:
        return (
          <input
            type="text"
            disabled
            className="mt-2 p-2 border rounded w-full"
          />
        );
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter your question"
        value={question.question}
        onChange={handleQuestionTextChange}
        className="w-full p-2 border-b border-gray-300 focus:outline-none focus:border-blue-500"
      />
      {renderAnswerPreview()}
    </div>
  );
};

export default QuestionComponent;
