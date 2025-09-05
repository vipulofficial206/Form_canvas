// src/components/dashboard/Dashboard.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../../services/api';
import { toast } from 'react-toastify';

const Dashboard = () => {
  const navigate = useNavigate();
  const [forms, setForms] = useState([]);

  const fetchForms = async () => {
    try {
      const res = await axios.get('/forms', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      setForms(res.data);
    } catch (err) {
      toast.error('Failed to load forms');
    }
  };

  const toggleResponse = async (formId) => {
    try {
      await axios.patch(`/forms/${formId}/toggle`, {}, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      toast.success('Toggled response status');
      fetchForms();
    } catch (err) {
      toast.error('Toggle failed');
    }
  };

  useEffect(() => {
    fetchForms();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-blue-700">📋 My Forms</h1>
        <button
          onClick={() => navigate('/form/create')}
          className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 shadow"
        >
          + Create Form
        </button>
      </div>

      {forms.length === 0 ? (
        <p className="text-gray-600 text-center">No forms created yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {forms.map((form) => (
            <div
              key={form._id}
              className="bg-white rounded-xl shadow p-5 hover:shadow-md transition"
            >
              <div className="mb-2">
                <h2 className="text-xl font-semibold text-gray-800">{form.title}</h2>
                <p className="text-sm text-gray-500">{form.description}</p>
              </div>
              <p className="text-sm text-gray-400 mb-4 capitalize">Type: {form.formType}</p>

              <div className="flex flex-col gap-2 text-sm">
                <button
                  onClick={() => navigate(`/form/edit/${form._id}`)}
                  className="text-blue-600 hover:underline"
                >
                  ✏️ Edit Form
                </button>
                <button
                  onClick={() => navigate(`/form/fill/${form._id}`)}
                  className="text-green-600 hover:underline"
                >
                  👁️ View Form
                </button>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(`${window.location.origin}/form/fill/${form._id}`);
                    toast.info('Link copied to clipboard!');
                  }}
                  className="text-indigo-600 hover:underline"
                >
                  🔗 Copy Share Link
                </button>
                <button
                  onClick={() => navigate(`/form/response/${form._id}`)}
                  className="text-purple-600 hover:underline"
                >
                  📊 View Responses
                </button>
                <button
                  onClick={() => toggleResponse(form._id)}
                  className={`hover:underline ${
                    form.acceptingResponses ? 'text-red-600' : 'text-gray-500'
                  }`}
                >
                  {form.acceptingResponses ? '🚫 Disable Responses' : '✅ Enable Responses'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
