// src/components/dashboard/FormCard.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import QRCodeGenerator from '../QRCodeGenerator';

const FormCard = ({ form, onToggleResponse }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white shadow-md rounded p-4 flex flex-col justify-between">
      <div>
        <h2 className="text-xl font-semibold mb-2">{form.title}</h2>
        <p className="text-gray-600 text-sm mb-3">{form.description}</p>
        <p className="text-sm text-gray-400 mb-2">
          Responses: {form.responsesEnabled ? 'Enabled' : 'Disabled'}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mt-4">
        <button
          onClick={() => navigate(`/form/edit/${form._id}`)}
          className="bg-blue-600 text-white px-3 py-1 rounded"
        >
          Edit
        </button>
        <button
          onClick={() => navigate(`/form/fill/${form._id}`)}
          className="bg-gray-700 text-white px-3 py-1 rounded"
        >
          Fill
        </button>
        <button
          onClick={() => onToggleResponse(form._id)}
          className="bg-yellow-600 text-white px-3 py-1 rounded"
        >
          Toggle Response
        </button>
      </div>

      <QRCodeGenerator formId={form._id} />
    </div>
  );
};

export default FormCard;
