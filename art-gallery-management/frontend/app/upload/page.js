'use client';
import { useState, useEffect } from 'react';

export default function UploadPage() {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [artworks, setArtworks] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchArtworks();
  }, []);

  const fetchArtworks = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/artworks');
      const data = await res.json();
      setArtworks(Array.isArray(data) ? data : []);
    } catch (err) {
      setError('Backend not running! Start backend first.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      alert('Image select pannu da!');
      return;
    }

    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', 'New artwork');
    formData.append('price', price);
    formData.append('category', category);
    formData.append('image', file);

    try {
      const res = await fetch('http://localhost:5000/api/artworks', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      
      if (data.success) {
        alert('✅ Artwork added!');
        setTitle(''); 
        setPrice('');
        setCategory('');
        setFile(null);
        fetchArtworks(); 
      } else {
        setError(data.error || 'Upload failed');
      }
    } catch (err) {
      setError('Backend error - Check server logs');
    }
    setLoading(false);
  };

  // 🔥 FIXED IMAGE DISPLAY FUNCTION
  const getImageUrl = (imagePath) => {
    // Fix broken paths like "/uploads/1768283729529.htm"
    if (!imagePath) return '/placeholder.jpg';
    
    // Check if path already has full URL
    if (imagePath.startsWith('http')) return imagePath;
    
    // Fix .htm extension bug
    const fixedPath = imagePath.replace(/\.htm$/, '.jpg').replace(/\.html$/, '.jpg');
    
    return `http://localhost:5000${fixedPath}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-8">
      <div className="max-w-6xl mx-auto">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            ❌ {error}
          </div>
        )}

        <h1 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          ➕ Upload New Artwork
        </h1>
        
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-2xl p-8 space-y-6 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Price (₹)</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select Category</option>
                <option value="Painting">Painting</option>
                <option value="Sculpture">Sculpture</option>
                <option value="Digital Art">Digital Art</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">Upload Image</label>
              <input
                type="file"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50"
                accept="image/*"
                required
              />
              {file && (
                <div className="mt-2 p-4 border-2 border-dashed border-blue-300 rounded-lg bg-blue-50">
                  <p className="text-sm text-blue-700">✅ {file.name} selected!</p>
                </div>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !file}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300 disabled:opacity-50"
          >
            {loading ? '⏳ Uploading...' : '🚀 Add Artwork'}
          </button>
        </form>

        {/* 🔥 FIXED GALLERY - No More Console Errors */}
        <div>
          <h2 className="text-3xl font-bold mb-8 text-gray-800">🖼️ Gallery ({artworks.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {artworks.length === 0 ? (
              <p className="col-span-full text-center text-gray-500 py-12">No artworks yet. Upload first!</p>
            ) : (
              artworks.map((artwork) => (
                <div key={artwork._id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
                  <div className="relative w-full h-64 bg-gray-200 flex items-center justify-center">
                    <img 
                      src={getImageUrl(artwork.image)} 
                      alt={artwork.title}
                      className="w-full h-full object-cover rounded-t-xl"
                      onError={(e) => {
                        // ✅ SILENT FALLBACK - NO CONSOLE ERROR
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-400 to-gray-500 flex items-center justify-center rounded-t-xl hidden">
                      <div className="text-2xl text-white text-center p-4">
                        <span className="text-4xl block mb-2">🖼️</span>
                        <span>Image not found</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-xl mb-2">{artwork.title}</h3>
                    <p className="text-2xl font-bold text-purple-600 mb-2">₹{artwork.price}</p>
                    <p className="text-gray-600">{artwork.category}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
