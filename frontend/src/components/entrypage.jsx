import { useNavigate } from 'react-router-dom';

export default function AuthChoice() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white text-center">
          <h1 className="text-4xl font-bold mb-2">Welcome to MEMDEV</h1>
          <p className="text-blue-100">Sign in or create an account to continue</p>
        </div>

        {/* Buttons */}
        <div className="p-8 space-y-4">
          <button
            onClick={() => navigate('/login')}
            className="w-full bg-blue-600 hover:bg-blue-700 transition-all text-white font-semibold py-4 px-6 rounded-2xl text-lg shadow-md"
          >
            Sign In
          </button>

          <button
            onClick={() => navigate('/signup')}
            className="w-full border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-all font-semibold py-4 px-6 rounded-2xl text-lg"
          >
            Create New Account
          </button>
        </div>

        <div className="px-8 pb-8 text-center">
          <p className="text-xs text-gray-500">
            By continuing, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
}