import React from 'react';

const ErrorPage = () => {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-6 font-sans">
      <div className="max-w-md w-full text-center">
        {/* Visual Element */}
        <div className="relative mb-3">
          <h1 className="text-[12rem] font-black text-slate-200 select-none">
            404
          </h1>
        </div>

        {/* Content */}
        <h2 className="text-slate-600 mb-6">
          The page you are looking for might have been removed,
          had its name changed, or is temporarily unavailable.
        </h2>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/"
            className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200"
          >
            Back to Home
          </a>
        </div>

      </div>
    </div>
  );
};

export default ErrorPage;