'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import './globals.css';

export default function RootLayout({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');

    if (token && user) {
      setIsLoggedIn(true);
      setUsername(user);
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setUsername('');
    router.push('/user-login');
  };

  return (
    <html lang="en">
      <body className="bg-gray-50">
        {/* 🔥 BLACK NAVBAR WITH YELLOW-ORANGE ANIMATION */}
        <nav className="fixed top-0 w-full z-50 bg-black/95 backdrop-blur-xl shadow-2xl border-b border-gray-800">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            
            {/* 🎨 LOGO – YELLOW-ORANGE HOVER */}
            <a
              href="/"
              className="
                text-3xl font-extrabold
                bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-500
                bg-clip-text text-transparent
                hover:from-yellow-400 hover:via-orange-400 hover:to-pink-500
                hover:scale-105 hover:rotate-1
                transition-all duration-300 ease-out
                animate-pulse
              "
            >
              🎨 ArtGallery
            </a>

            {/* 🔥 NAV LINKS – ALL YELLOW-ORANGE HOVER */}
            <div className="flex space-x-8 items-center font-semibold">
              {[
                { name: 'Home', link: '/' },
                { name: 'Upload', link: '/upload' },
                { name: 'Dashboard', link: '/dashboard' },
                { name: 'Wishlist', link: '/wishlist' },
                { name: 'User Login', link: '/user-login' },
              ].map((item) => (
                <a
                  key={item.name}
                  href={item.link}
                  className="
                    relative group
                    bg-gradient-to-r from-pink-400 to-purple-400
                    bg-clip-text text-transparent text-lg
                    hover:from-yellow-300 hover:via-orange-400 hover:to-pink-500
                    hover:text-lg hover:font-black
                    transition-all duration-400 ease-out
                    hover:scale-110
                    before:absolute before:inset-0 before:bg-gradient-to-r before:from-yellow-300 before:via-orange-400 before:to-pink-500 before:bg-clip-text before:text-transparent before:opacity-0 group-hover:before:opacity-100 before:transition-all before:duration-400
                  "
                >
                  {item.name}
                  {/* 🔥 GLOW EFFECT */}
                  <span className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 blur opacity-0 group-hover:opacity-100 group-hover:blur-xl transition-all duration-500 -z-10 rounded-full scale-110"></span>
                </a>
              ))}

              {/* 👋 USERNAME – YELLOW-ORANGE HOVER */}
              {isLoggedIn && (
                <span className="relative group font-bold text-lg cursor-pointer">
                  <span className="
                    bg-gradient-to-r from-pink-400 to-purple-400
                    bg-clip-text text-transparent
                    hover:from-yellow-300 hover:via-orange-400 hover:to-pink-500
                    hover:scale-110 transition-all duration-300
                  ">
                    👋 Hi, {username}
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 blur opacity-0 group-hover:opacity-75 group-hover:blur-xl transition-all duration-500 -z-10 rounded-full"></span>
                </span>
              )}
              
              {/* 🔥 LOGOUT BUTTON – YELLOW-ORANGE HOVER */}
              {isLoggedIn && (
                <button
                  onClick={handleLogout}
                  className="
                    relative group bg-gradient-to-r from-red-600 to-red-700 px-6 py-3 rounded-2xl
                    text-white font-black text-lg shadow-2xl border border-red-500/50
                    hover:from-yellow-400 hover:via-orange-400 hover:to-pink-500
                    hover:text-gray-900 hover:shadow-yellow-400/25 hover:shadow-2xl
                    hover:scale-105 hover:rotate-2
                    transition-all duration-400 ease-out
                    before:absolute before:inset-0 before:bg-gradient-to-r before:from-yellow-400 before:via-orange-400 before:to-pink-500 before:rounded-2xl before:opacity-0 group-hover:before:opacity-20 before:blur-sm before:transition-all before:duration-400
                  "
                >
                  Logout
                </button>
              )}
            </div>
          </div>
        </nav>

        {/* PAGE CONTENT */}
        <main className="pt-24 px-4">
          {children}
        </main>
      </body>
    </html>
  );
}
