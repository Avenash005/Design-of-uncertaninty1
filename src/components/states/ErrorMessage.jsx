import React from 'react';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="flex flex-col items-center p-12 text-center max-w-md mx-auto">
      <span className="text-6xl mb-6">😵</span>
      <h3 className="text-xl font-bold text-gray-800 mb-4">Something went wrong</h3>
      <p className="text-gray-500 mb-8 leading-relaxed">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-sm"
        >
          Try again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;

