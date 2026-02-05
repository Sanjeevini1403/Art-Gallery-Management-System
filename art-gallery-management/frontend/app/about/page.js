'use client';


export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-12 px-4 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse animate-ping"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
        <div className="absolute -bottom-8 left-40 w-72 h-72 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full mix-blend-multiply filter blur-xl animate-bounce"></div>
      </div>


      <div className="max-w-6xl mx-auto relative z-10">
       
        {/* HERO SECTION - NO FREE TN TEXT */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-purple-900 via-indigo-900 to-pink-900 bg-clip-text text-transparent mb-6 drop-shadow-2xl">
            About ArtSpace
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Connecting emerging artists with art lovers across India 🌟
          </p>
        </div>


        {/* STATS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 text-center">
          <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl hover:scale-105 transition-all duration-300 hover:shadow-purple-500/25">
            <div className="text-4xl font-black text-purple-600 mb-2">5000+</div>
            <div className="text-gray-700 font-bold">Happy Customers</div>
          </div>
          <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl hover:scale-105 transition-all duration-300 hover:shadow-pink-500/25">
            <div className="text-4xl font-black text-pink-600 mb-2">50+</div>
            <div className="text-gray-700 font-bold">Artists</div>
          </div>
          <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl hover:scale-105 transition-all duration-300 hover:shadow-emerald-500/25">
            <div className="text-4xl font-black text-emerald-600 mb-2">200+</div>
            <div className="text-gray-700 font-bold">Artworks</div>
          </div>
          <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl hover:scale-105 transition-all duration-300 hover:shadow-blue-500/25">
            <div className="text-4xl font-black text-blue-600 mb-2">1L+</div>
            <div className="text-gray-700 font-bold">Views</div>
          </div>
        </div>


        {/* 🔥 STORY SECTION WITH LOGO ON RIGHT SIDE */}
        <div className="grid md:grid-cols-2 gap-16 mb-20 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-black text-gray-800 mb-6">Our Story</h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-6">
              ArtSpace was born from a simple dream - to make beautiful Indian art accessible to everyone.
              No more expensive galleries, no middlemen. Just pure art from talented artists to your home.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-emerald-50 to-green-50 border-l-4 border-emerald-500 rounded-2xl shadow-lg hover:shadow-emerald-500/25 transition-all">
                <span className="text-3xl mt-1">🎨</span>
                <div>
                  <h4 className="font-bold text-xl text-emerald-700">Direct from Artists</h4>
                  <p className="text-gray-700 font-semibold">Best prices, no gallery commission</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-white/50 rounded-2xl shadow-lg hover:shadow-purple-500/25 transition-all">
                <span className="text-2xl mt-1">🚚</span>
                <div>
                  <h4 className="font-bold text-lg">Pan India Delivery</h4>
                  <p className="text-gray-600">Other states ₹500 only, 6-7 days</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-white/50 rounded-2xl shadow-lg hover:shadow-orange-500/25 transition-all">
                <span className="text-2xl mt-1">💰</span>
                <div>
                  <h4 className="font-bold text-lg">COD Available</h4>
                  <p className="text-gray-600">Pay when delivered, 100% safe</p>
                </div>
              </div>
            </div>
          </div>
         
          {/* 🔥 COMPANY LOGO - Our Story pakathula! */}
          <div className="relative">
            <div className="mx-auto max-w-md p-6 bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 hover:shadow-emerald-500/25 transition-all">
              <img
                src="http://localhost:5000/uploads/WhatsApp Image 2026-01-19 at 8.48.52 PM.jpeg"
                alt="ArtSpace Gallery Logo"
                className="w-full h-64 md:h-80 object-contain rounded-2xl shadow-xl mx-auto"
                onError={(e) => {
                  e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjZmN2Y4Ii8+PHRleHQgeD0iNTAlIiB5PSI5MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+TG9nbyBMb2FkaW5nLi4uPC90ZXh0Pjwvc3ZnPg==';
                }}
              />
              <div className="text-center mt-4">
                <h3 className="text-xl font-black text-gray-800">ArtSpace Gallery</h3>
               
              </div>
            </div>
          </div>
        </div>


        {/* 🔥 TAMILNADU SPECIAL BANNER - Logo illama simple! */}
        <div className="bg-gradient-to-r from-emerald-500 to-green-600 text-white text-center py-16 rounded-3xl mb-12 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-white/10 animate-pulse"></div>
          <div className="relative z-10">
            <h2 className="text-5xl font-black mb-6 drop-shadow-2xl">🎉 Tamilnadu Special</h2>
            <p className="text-2xl mb-8 drop-shadow-lg">FREE Delivery • No hidden charges</p>
            <div className="flex flex-wrap justify-center gap-6 text-3xl font-bold mb-10 drop-shadow-lg">
              <span>Thanjavur ✓</span>
              <span>Coimbatore ✓</span>
              <span>Chennai ✓</span>
              <span>Trichy ✓</span>
              <span>Madurai ✓</span>
            </div>
            <a href="/" className="inline-block bg-white text-emerald-700 px-16 py-6 rounded-3xl font-black text-2xl shadow-2xl hover:shadow-white hover:scale-105 transition-all duration-300 drop-shadow-2xl">
              🛒 Shop Now
            </a>
          </div>
        </div>


        {/* TRUST SECTION */}
        <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-xl rounded-3xl p-12 text-center mb-20">
          <h2 className="text-4xl font-black text-gray-800 mb-8">Why Choose ArtSpace?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="p-8 bg-white/70 rounded-2xl shadow-xl hover:scale-105 transition-all duration-300 hover:shadow-purple-500/50">
              <div className="text-5xl mb-6 animate-bounce">🔒</div>
              <h3 className="text-2xl font-bold mb-4">100% Secure</h3>
              <p className="text-gray-700 text-lg">SSL encryption + verified artists</p>
            </div>
            <div className="p-8 bg-white/70 rounded-2xl shadow-xl hover:scale-105 transition-all duration-300 hover:shadow-emerald-500/50">
              <div className="text-5xl mb-6 animate-ping">↩️</div>
              <h3 className="text-2xl font-bold mb-4">7 Day Returns</h3>
              <p className="text-gray-700 text-lg">Hassle-free returns</p>
            </div>
            <div className="p-8 bg-white/70 rounded-2xl shadow-xl hover:scale-105 transition-all duration-300 hover:shadow-orange-500/50">
              <div className="text-5xl mb-6 animate-pulse">⭐</div>
              <h3 className="text-2xl font-bold mb-4">4.9/5 Rating</h3>
              <p className="text-gray-700 text-lg">5000+ happy customers</p>
            </div>
          </div>
        </div>


        {/* CTA */}
        <div className="text-center py-20">
          <h2 className="text-5xl font-black text-gray-800 mb-8 drop-shadow-xl">Ready to discover art?</h2>
          <a href="/" className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 text-white px-16 py-6 rounded-3xl font-black text-2xl shadow-2xl hover:shadow-purple-500/50 hover:scale-105 transition-all duration-500 animate-pulse">
            🖼️ Explore Collection
          </a>
        </div>
      </div>
    </div>
  );
} 