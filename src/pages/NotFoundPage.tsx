import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center max-w-lg mx-auto">
      <div className="w-20 h-20 rounded-3xl bg-slate-900 border border-slate-800 flex items-center justify-center text-indigo-500 font-black text-3xl shadow-2xl mb-6">
        404
      </div>
      <h1 className="text-3xl font-extrabold text-white tracking-tight mb-2">Page Not Found</h1>
      <p className="text-slate-400 text-sm mb-8 leading-relaxed">
        The route you are trying to access does not exist or has been moved.
      </p>
      <Button variant="primary" size="lg" onClick={() => navigate('/')}>
        Back to Dashboard
      </Button>
    </div>
  );
};

export default NotFoundPage;
