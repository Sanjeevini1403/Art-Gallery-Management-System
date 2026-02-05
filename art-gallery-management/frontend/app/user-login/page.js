'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function UserLogin() {
  const [username, setUsername] = useState('');
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!username.trim()) {
      alert('Username required da 😑');
      return;
    }

    // ✅ Save username + token
    localStorage.setItem('user', username);
    localStorage.setItem('token', 'user-demo-token');

    router.push('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-2xl shadow-xl w-96"
      >
        <h1 className="text-2xl font-bold mb-6 text-center">
          👤 User Login
        </h1>

        <input
          type="text"
          placeholder="Enter your name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-3 border rounded-xl mb-4"
        />

        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded-xl font-bold hover:bg-gray-800"
        >
          Login
        </button>
      </form>
    </div>
  );
}
