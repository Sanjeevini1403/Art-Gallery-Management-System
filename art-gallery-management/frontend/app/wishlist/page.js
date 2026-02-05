// app/wishlist/page.js
'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('wishlist');
    if (saved) setWishlist(JSON.parse(saved));
  }, []);

  const removeFromWishlist = (id) => {
    const updated = wishlist.filter((item) => item._id !== id);
    setWishlist(updated);
    localStorage.setItem('wishlist', JSON.stringify(updated));
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return '/placeholder.jpg';
    if (imagePath.startsWith('http')) return imagePath;
    return `http://localhost:5000${imagePath}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">❤️ Your Wishlist</h1>

        {wishlist.length === 0 ? (
          <div className="text-center py-24">
            <span className="text-4xl mb-4">❤️</span>
            <h2 className="text-2xl font-bold text-gray-600 mb-2">Wishlist is empty</h2>
            <p>Go back and add some artworks!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlist.map((art) => (
              <div
                key={art._id}
                className="group bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl hover:shadow-3xl hover:-translate-y-4 transition-all p-6"
              >
                <img
                  src={getImageUrl(art.image)}
                  alt={art.title}
                  className="w-full h-48 object-cover rounded-2xl mb-4"
                />
                <h3 className="text-lg font-bold">{art.title}</h3>
                <p className="text-gray-600">{art.category}</p>
                <p className="text-emerald-600 font-bold">
                  ₹{parseFloat(art.price).toLocaleString()}
                </p>
                <button
                  onClick={() => removeFromWishlist(art._id)}
                  className="mt-3 text-red-500 hover:text-red-700 font-bold"
                >
                  Remove from Wishlist
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
