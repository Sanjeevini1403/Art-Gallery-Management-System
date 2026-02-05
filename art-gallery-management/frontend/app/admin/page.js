'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      setIsAdminLoggedIn(true);
    }
  }, []);

  const handleAdminLogin = async (e) => {
    e.preventDefault();

    const res = await fetch('http://localhost:5000/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (data.success) {
      localStorage.setItem('adminToken', data.token);
      setIsAdminLoggedIn(true);
    } else {
      alert('❌ Invalid Admin Credentials');
    }
  };

  // 🔥 ADMIN DASHBOARD
  if (isAdminLoggedIn) {
    return (
      <div className="p-10">
        <h1 className="text-3xl font-bold">👨‍💼 Admin Dashboard</h1>
        <p className="mt-4">Manage users & artworks</p>

        <button
          className="mt-6 bg-red-500 text-white px-4 py-2 rounded"
          onClick={() => {
            localStorage.removeItem('adminToken');
            router.push('/');
          }}
        >
          Logout Admin
        </button>
      </div>
    );
  }

  // 🔥 ADMIN LOGIN PAGE
  return (
    <div className="flex min-h-screen justify-center items-center">
      <form
        onSubmit={handleAdminLogin}
        className="bg-white p-8 rounded shadow w-96"
      >
        <h1 className="text-2xl font-bold mb-6 text-center">
          👨‍💼 Admin Login
        </h1>

        <input
          type="email"
          placeholder="Admin Email"
          className="w-full border p-3 mb-4"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 mb-4"
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="w-full bg-black text-white py-3 rounded">
          Login as Admin
        </button>
      </form>
    </div>
  );
}
