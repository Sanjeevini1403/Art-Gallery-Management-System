'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';


export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();


  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');


    try {
      // 🔥 FIXED: Send BOTH email + password
      const res = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          password: password.trim()  // ← ADDED PASSWORD!
        })
      });
     
      const data = await res.json();
     
      if (data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        alert('✅ Artist Login Success! 🎨 Delete mode enabled');
        router.push('/');
      } else {
        setError(data.message || '❌ Invalid credentials');
      }
    } catch (error) {
      setError('⚠️ Backend not running on port 5000');
    }
   
    setLoading(false);
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center p-4">
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 sm:p-12 shadow-2xl max-w-md w-full border border-white/50">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            👨‍🎨 Artist Login
          </h1>
          <p className="text-gray-600">Manage your artworks</p>
        </div>
       
        {/* 🔥 ERROR MESSAGE */}
        {error && (
          <div className="p-4 bg-red-100 border border-red-400 text-red-800 rounded-2xl mb-6 font-bold">
            {error}
          </div>
        )}


        <form onSubmit={handleLogin} className="space-y-6">
          {/* 🔥 EMAIL FIELD */}
          <div>
            <input
              type="email"
              placeholder="artist@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-purple-200 focus:border-purple-500 text-lg transition-all"
              required
            />
          </div>
         
          {/* 🔥 PASSWORD FIELD - NEW! */}
          <div>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-purple-200 focus:border-purple-500 text-lg transition-all"
              required
            />
          </div>
         
          {/* 🔥 LOGIN BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300 disabled:opacity-50"
          >
            {loading ? '🔄 Logging in...' : '🚀 Login to Dashboard'}
          </button>
        </form>


        {/* 🔥 TEST CREDENTIALS */}
        <div className="mt-8 p-6 bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl border-2 border-emerald-200">
          <h3 className="font-bold text-emerald-800 mb-3 text-center">🧪 Test Credentials:</h3>
          <div className="text-sm space-y-1 text-emerald-700">
            <p><span className="font-bold">Email:</span> artist@gmail.com</p>
            <p><span className="font-bold">Password:</span> 123456</p>
          </div>
          <p className="text-xs text-emerald-600 mt-2 text-center">First create test user: POST /api/create-test-artist</p>
        </div>


        {/* 🔥 QUICK DEMO BUTTON */}
        <button
          type="button"
          onClick={() => {
            localStorage.setItem('token', 'demo-artist-token-123');
            alert('⚡ Demo mode activated!');
            router.push('/');
          }}
          className="w-full mt-4 bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-bold hover:shadow-orange-500/50 transition-all duration-300"
        >
          🎨 Quick Demo Mode
        </button>
      </div>
    </div>
  );
} 