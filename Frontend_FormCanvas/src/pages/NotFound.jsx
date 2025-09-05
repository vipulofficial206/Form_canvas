// src/pages/NotFound.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-blue-600">404</h1>
        <p className="text-xl mt-4 mb-6 text-gray-700">Page Not Found</p>
        <Link to="/" className="bg-blue-600 text-white px-4 py-2 rounded">
          Go to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
