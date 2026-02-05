'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
export default function Home() {
  const [artworks, setArtworks] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [priceRange, setPriceRange] = useState([0, 15000]);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [showDelete, setShowDelete] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showQuickView, setShowQuickView] = useState(false);
  const [selectedArt, setSelectedArt] = useState(null);
  // ❤️ WISHLIST STATES
  const [wishlist, setWishlist] = useState([]);

  // 🔥 CHECKOUT STATES + GPAY QR
  const [showCheckout, setShowCheckout] = useState(false);
  const [showGPayQR, setShowGPayQR] = useState(false);
  const [checkoutData, setCheckoutData] = useState({
    items: [],
    total: 0,
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    address: '',
    city: '',
    pincode: '',
    paymentMethod: 'cod'
  });
 
  const router = useRouter();
  const API_BASE = 'http://localhost:5000';
 
  const getImageUrl = (imagePath) => {
    if (!imagePath) return '/placeholder.jpg';
    if (imagePath.startsWith('http')) return imagePath;
    return `${API_BASE}${imagePath}`;
  };

  // Fetch artworks
  useEffect(() => {
    fetch(`${API_BASE}/api/artworks`)
      .then(res => res.json())
      .then(data => {
        setArtworks(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [API_BASE]);

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) setCart(JSON.parse(savedCart));
    setIsLoggedIn(!!localStorage.getItem('token'));
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const savedWishlist = localStorage.getItem('wishlist');
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
  }, []);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // 🔥 GPAY QR GENERATE FUNCTION
  const generateGPayQR = (orderData) => {
    const upiData = `upi://pay?pa=artspace@okhdfc&pn=ArtSpace Gallery&am=${orderData.total}&cu=INR&tn=${encodeURIComponent(orderData.items.map(item => item.title).join(', '))}`;
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(upiData)}`;
    return qrUrl;
  };

  const placeOrder = async () => {
    if (!checkoutData.customerName || !checkoutData.customerPhone || !checkoutData.address || 
        !checkoutData.city || !checkoutData.pincode) {
      alert('Please fill all required fields! ⭐');
      return;
    }

    if (checkoutData.paymentMethod === 'gpay') {
      // 🔥 GPAY SELECTED - SHOW QR SCANNER
      setShowGPayQR(true);
      return;
    }

    // CASH ON DELIVERY
    try {
      const orderData = {
        items: checkoutData.items,
        total: checkoutData.total,
        customerName: checkoutData.customerName,
        customerPhone: checkoutData.customerPhone,
        customerEmail: checkoutData.customerEmail,
        address: checkoutData.address,
        city: checkoutData.city,
        pincode: checkoutData.pincode,
        paymentMethod: checkoutData.paymentMethod
      };

      const response = await fetch(`${API_BASE}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });

      if (response.ok) {
        setShowCheckout(false);
        if (checkoutData.items.length === cart.length) {
          setCart([]);
          localStorage.removeItem('cart');
        }
        alert(`🎉 Order placed successfully! FREE Tamilnadu delivery!`);
      } else {
        alert('❌ Order failed!');
      }
    } catch (error) {
      alert('❌ Server error!');
    }
  };

  const addToCart = (art) => {
    const existing = cart.find(item => item._id === art._id);
    if (existing) {
      setCart(cart.map(item => 
        item._id === art._id ? {...item, quantity: item.quantity + 1} : item
      ));
    } else {
      setCart([...cart, {...art, quantity: 1}]);
    }
    alert(`✅ ${art.title} added to cart! 🛒`);
  };

  const buyNow = (art) => {
    setCheckoutData({
      items: [art],
      total: parseFloat(art.price),
      customerName: '',
      customerPhone: '',
      customerEmail: '',
      address: '',
      city: '',
      pincode: '',
      paymentMethod: 'cod'
    });
    setShowCheckout(true);
  };

  const checkoutCart = () => {
    const cartTotal = cart.reduce((total, item) => total + (parseFloat(item.price) * item.quantity), 0);
    setCheckoutData({
      items: cart,
      total: cartTotal,
      customerName: '',
      customerPhone: '',
      customerEmail: '',
      address: '',
      city: '',
      pincode: '',
      paymentMethod: 'cod'
    });
    setShowCheckout(true);
  };

  const getTotal = () => cart.reduce((total, item) => total + (parseFloat(item.price) * item.quantity), 0);

  const deleteArt = async (artId) => {
    if (confirm('🗑️ Delete this artwork?')) {
      try {
        await fetch(`${API_BASE}/api/artworks/${artId}`, { method: 'DELETE' });
        setArtworks(artworks.filter(art => art._id !== artId));
        alert('✅ Deleted!');
      } catch (err) {
        alert('❌ Delete failed');
      }
    }
  };

  const toggleWishlist = (art) => {
    const exists = wishlist.find(item => item._id === art._id);
    if (exists) {
      setWishlist(wishlist.filter(item => item._id !== art._id));
    } else {
      setWishlist([...wishlist, art]);
    }
  };

  const filteredAndSortedArtworks = artworks
    .filter(art => 
      art.title.toLowerCase().includes(search.toLowerCase()) &&
      parseFloat(art.price) >= priceRange[0] &&
      parseFloat(art.price) <= priceRange[1] &&
      (categoryFilter === 'All' || art.category === categoryFilter)
    )
    .sort((a, b) => {
      if (sortBy === 'price-low') return parseFloat(a.price) - parseFloat(b.price);
      if (sortBy === 'price-high') return parseFloat(b.price) - parseFloat(a.price);
      if (sortBy === 'newest') return new Date(b.createdAt || b._id) - new Date(a.createdAt || a._id);
      return 0;
    });

  if (loading) return <div className="h-screen flex items-center justify-center text-xl">Loading artworks...</div>;

  // 🔥 GPAY QR MODAL
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* 🛒 CART BUTTON */}
        {cart.length > 0 && (
          <button onClick={() => setShowCart(!showCart)} 
            className="fixed top-24 right-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white p-4 rounded-2xl shadow-2xl z-50 font-bold">
            🛒 {cart.length} | ₹{getTotal().toLocaleString()}
          </button>
        )}

        {/* 🎨 HERO SECTION */}
        <div className="backdrop-blur-xl bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-indigo-500/10 border border-white/20 rounded-3xl p-12 text-center mb-16 max-w-5xl mx-auto shadow-2xl">
          <h1 className="text-6xl lg:text-7xl font-black mb-6 bg-gradient-to-r from-purple-900 via-pink-900 to-indigo-900 bg-clip-text text-transparent">
            🎨 ArtSpace
          </h1>
          <p className="text-2xl md:text-3xl lg:text-4xl font-light mb-12 bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 bg-clip-text text-transparent">
            Discover&nbsp;<span className="font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">stunning</span>&nbsp;artworks
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/login" className="group bg-gradient-to-r from-purple-600 to-pink-600 text-white px-10 py-4 rounded-2xl font-bold hover:shadow-purple-500/50">
              👨‍🎨 Artist Login
            </a>
            <a href="/about" className="group bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-10 py-4 rounded-2xl font-bold hover:shadow-indigo-500/50">
              ✨ About Us
            </a>
          </div>
        </div>

        {/* DELETE MODE */}
        {isLoggedIn && (
          <div className="text-center mb-8">
            <button onClick={() => setShowDelete(!showDelete)} 
              className={`px-8 py-3 rounded-2xl font-bold shadow-xl ${
                showDelete ? 'bg-red-500 text-white' : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
              }`}>
              {showDelete ? '👁️ Hide Delete' : '🗑️ Enable Delete Mode'}
            </button>
          </div>
        )}

        {/* 🔍 FILTERS & SEARCH */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12 max-w-6xl mx-auto">
          <input type="text" placeholder="🔍 Search artworks..." value={search} 
            onChange={(e) => setSearch(e.target.value)} 
            className="p-4 border rounded-2xl focus:ring-2 focus:ring-purple-500 col-span-2 md:col-span-1" />
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}
            className="p-4 border rounded-2xl focus:ring-2 focus:ring-pink-500">
            <option>All Categories</option>
            <option>Painting</option>
            <option>Sculpture</option>
            <option>Digital Art</option>
          </select>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
            className="p-4 border rounded-2xl focus:ring-2 focus:ring-emerald-500">
            <option value="newest">Newest First</option>
            <option value="price-low">Price: Low → High</option>
            <option value="price-high">Price: High → Low</option>
          </select>
          <div className="p-4 bg-yellow-50 border rounded-2xl">
            <label className="text-xs font-bold text-yellow-800 block mb-1">💰 Price Range</label>
            <input type="range" min="0" max="15000" value={priceRange[1]}
              onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
              className="w-full accent-yellow-500" />
            <div className="text-xs text-yellow-800 text-center">
              ₹0 - ₹{priceRange[1]}
            </div>
          </div>
        </div>

        {/* 📊 RESULTS */}
        <div className="text-center mb-8">
          <span className="text-2xl font-bold text-gray-700 bg-gradient-to-r from-purple-100 to-pink-100 px-6 py-3 rounded-2xl">
            🖼️ {filteredAndSortedArtworks.length} artworks found
          </span>
        </div>

        {/* 🖼️ ART GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAndSortedArtworks.map((art) => (
            <div key={art._id} className="group bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl hover:shadow-3xl hover:-translate-y-4 transition-all p-6 relative">
              {showDelete && isLoggedIn && (
                <button onClick={() => deleteArt(art._id)} 
                  className="absolute top-4 right-4 bg-red-500 text-white p-3 rounded-2xl hover:bg-red-600 z-20">
                  🗑️
                </button>
              )}
              
              <div className="absolute top-4 left-4 flex gap-1 z-10">
                <div className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-bold">⭐ 4.9</div>
                <div className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full text-xs font-bold">FREE TN</div>
              </div>

              <div className="mt-12 w-full h-48 sm:h-64 bg-gray-200 rounded-2xl mb-6 overflow-hidden shadow-2xl cursor-pointer" onClick={() => { setSelectedArt(art); setShowQuickView(true); }}>
                <img src={getImageUrl(art.image)} alt={art.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => e.target.src = '/placeholder.jpg'} />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-800">{art.title}</h3>
                  <button
                    onClick={() => toggleWishlist(art)}
                    aria-label={wishlist.find(item => item._id === art._id) ? 'Remove from wishlist' : 'Add to wishlist'}
                    className={`ml-3 p-2 rounded-full transition-shadow duration-200 flex items-center justify-center ${
                      wishlist.find(item => item._id === art._id) ? 'text-red-500 bg-white/90 shadow-md' : 'text-gray-400 bg-white/50'
                    }`}
                  >
                    {wishlist.find(item => item._id === art._id) ? '❤️' : '🤍'}
                  </button>
                </div>
                <p className="text-gray-600 text-sm">{art.category}</p>
                <div className="flex gap-3 pt-4 border-t">
                  <button onClick={() => buyNow(art)} 
                    className="flex-1 bg-gradient-to-r from-emerald-500 to-green-600 text-white py-3 rounded-xl font-bold shadow-xl">
                    🛒 Buy Now ₹{parseFloat(art.price).toLocaleString()}
                  </button>
                  <button onClick={() => addToCart(art)} 
                    className="bg-blue-500 text-white p-3 rounded-xl font-bold shadow-lg hover:scale-110">
                    ➕
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredAndSortedArtworks.length === 0 && (
          <div className="text-center py-24">
            <span className="text-4xl mb-4">🔍</span>
            <h2 className="text-2xl font-bold text-gray-600 mb-2">No artworks found</h2>
            <p>Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {/* 🔥 FULL CHECKOUT MODAL */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
                💳 Complete Order
              </h2>
              <button onClick={() => setShowCheckout(false)} className="text-2xl hover:text-red-500">✕</button>
            </div>

            {/* Order Summary */}
            <div className="bg-emerald-50 p-6 rounded-2xl mb-8">
              <h3 className="font-bold text-lg mb-4">📋 Order Summary</h3>
              {Array.isArray(checkoutData.items) && checkoutData.items.map((item, index) => (
                <div key={index} className="flex items-center gap-4 p-3 bg-white rounded-xl mb-2">
                  <img src={getImageUrl(item.image)} className="w-16 h-16 object-cover rounded-xl" />
                  <div className="flex-1">
                    <h4 className="font-bold text-sm">{item.title}</h4>
                    <p className="text-xs text-gray-600">₹{item.price} x{item.quantity || 1}</p>
                  </div>
                  <div className="font-bold text-lg">₹{(item.price * (item.quantity || 1)).toLocaleString()}</div>
                </div>
              ))}
              <div className="border-t pt-4 mt-4">
                <div className="text-2xl font-black text-emerald-700 text-right">
                  TOTAL: ₹{checkoutData.total?.toLocaleString()}
                </div>
                <p className="text-sm text-emerald-600 text-right mt-1">🚚 FREE Tamilnadu Delivery</p>
              </div>
            </div>

            {/* Customer Details Form */}
            <div className="space-y-4 mb-8">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">👤 Full Name *</label>
                <input type="text" placeholder="Ex: Nithya"
                  value={checkoutData.customerName}
                  onChange={(e) => setCheckoutData({...checkoutData, customerName: e.target.value})}
                  className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-emerald-200 focus:border-emerald-500"
                  required />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">📱 Phone Number *</label>
                <input type="tel" placeholder="Ex: 9876543210"
                  value={checkoutData.customerPhone}
                  onChange={(e) => setCheckoutData({...checkoutData, customerPhone: e.target.value})}
                  className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-emerald-200 focus:border-emerald-500"
                  required />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">📍 Full Address *</label>
                <textarea rows="2" placeholder="House/Flat No, Street, Area, Landmark"
                  value={checkoutData.address}
                  onChange={(e) => setCheckoutData({...checkoutData, address: e.target.value})}
                  className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-emerald-200 focus:border-emerald-500 resize-none"
                  required />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">🏙️ City *</label>
                  <input type="text" placeholder="Ex: Thanjavur"
                    value={checkoutData.city}
                    onChange={(e) => setCheckoutData({...checkoutData, city: e.target.value})}
                    className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-emerald-200 focus:border-emerald-500"
                    required />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">📮 PIN Code *</label>
                  <input type="text" placeholder="Ex: 600001"
                    value={checkoutData.pincode}
                    onChange={(e) => setCheckoutData({...checkoutData, pincode: e.target.value})}
                    className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-emerald-200 focus:border-emerald-500"
                    required />
                </div>
              </div>

              {/* 🔥 GPAY / CASH PAYMENT OPTIONS */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-4">💳 Payment Method</label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex items-center p-4 border-2 rounded-2xl cursor-pointer hover:shadow-md">
                    <input type="radio" name="payment" value="cod" 
                      checked={checkoutData.paymentMethod === 'cod'}
                      onChange={(e) => setCheckoutData({...checkoutData, paymentMethod: e.target.value})}
                      className="mr-3 text-lg" />
                    <div>
                      <div className="font-bold text-lg">💰 Cash on Delivery</div>
                      <div className="text-sm text-gray-600">Pay when delivered</div>
                    </div>
                  </label>
                  <label className="flex items-center p-4 border-2 rounded-2xl cursor-pointer hover:shadow-md">
                    <input type="radio" name="payment" value="gpay"
                      checked={checkoutData.paymentMethod === 'gpay'}
                      onChange={(e) => setCheckoutData({...checkoutData, paymentMethod: e.target.value})}
                      className="mr-3 text-lg" />
                    <div>
                      <div className="font-bold text-lg">📱 GPay/UPI</div>
                      <div className="text-sm text-gray-600">Instant payment</div>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            <button onClick={placeOrder}
              disabled={!checkoutData.customerName || !checkoutData.customerPhone || !checkoutData.address || 
                       !checkoutData.city || !checkoutData.pincode}
              className="w-full bg-gradient-to-r from-emerald-600 to-green-600 text-white py-5 rounded-3xl font-black text-xl shadow-2xl hover:shadow-emerald-500/50 disabled:opacity-50">
              {checkoutData.paymentMethod === 'gpay' ? '🚀 Generate GPay QR' : '✅ Place Order'} - ₹{checkoutData.total?.toLocaleString()}
            </button>
          </div>
        </div>
      )}

      {/* 🔥 GPAY QR SCANNER MODAL */}
      {showGPayQR && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-white/95 rounded-3xl p-8 max-w-md w-full shadow-2xl border border-gray-200">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                📱 Scan & Pay
              </h2>
              <button onClick={() => setShowGPayQR(false)} className="text-2xl hover:text-red-500">✕</button>
            </div>

            <div className="text-center mb-6">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Pay ₹{checkoutData.total?.toLocaleString()}</h3>
              <p className="text-gray-600">Open GPay/any UPI app & scan QR code</p>
            </div>

            {/* 🔥 GPAY QR CODE */}
            <div className="bg-gray-100 p-6 rounded-2xl mb-6 flex justify-center">
              <img 
                src={generateGPayQR(checkoutData)} 
                alt="GPay QR Code" 
                className="w-64 h-64 object-contain shadow-2xl"
              />
            </div>

            {/* 🔥 PAYMENT BUTTONS */}
            <div className="flex gap-3 pt-3">
              <button 
                onClick={async () => {
                  // Order confirmed after GPay scan
                  try {
                    const orderData = {
                      items: checkoutData.items,
                      total: checkoutData.total,
                      customerName: checkoutData.customerName,
                      customerPhone: checkoutData.customerPhone,
                      customerEmail: checkoutData.customerEmail,
                      address: checkoutData.address,
                      city: checkoutData.city,
                      pincode: checkoutData.pincode,
                      paymentMethod: checkoutData.paymentMethod
                    };

                    const response = await fetch(`${API_BASE}/api/orders`, {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify(orderData)
                    });

                    if (response.ok) {
                      setShowGPayQR(false);
                      setShowCheckout(false);
                      if (checkoutData.items.length === cart.length) {
                        setCart([]);
                        localStorage.removeItem('cart');
                      }
                      alert(`🎉 Payment confirmed! Order placed successfully! FREE Tamilnadu delivery!`);
                    } else {
                      alert('❌ Order failed!');
                    }
                  } catch (error) {
                    alert('❌ Server error!');
                  }
                }}
                className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-3 rounded-xl font-bold shadow-xl hover:shadow-green-500/50 hover:scale-105 transition-all duration-300"
              >
                ✅ Payment Done
              </button>
              <button 
                onClick={() => setShowGPayQR(false)}
                className="bg-gray-200 px-4 py-3 rounded-xl font-bold shadow-md hover:shadow-lg transition-all duration-300"
              >
                🔄 Regenerate QR
              </button>
            </div>

            <div className="mt-6 p-4 bg-emerald-50 rounded-xl">
              <p className="text-sm text-emerald-800 text-center">
                📲 UPI ID: <strong>artspace@okhdfc</strong>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 🛒 CART SIDEBAR */}
      {showCart && (
        <div className="fixed top-32 right-6 bg-white/95 backdrop-blur-xl rounded-3xl p-6 shadow-2xl z-50 w-96 max-h-96 overflow-auto border border-gray-200">
          <h3 className="font-bold text-xl mb-4 flex justify-between">
            🛒 Shopping Cart ({cart.length})
            <button onClick={() => setShowCart(false)} className="text-gray-500 hover:text-gray-700">✕</button>
          </h3>
          
          {cart.map(item => (
            <div key={item._id} className="flex items-center justify-between py-3 border-b mb-2">
              <div className="flex items-center gap-3 flex-1">
                <img src={getImageUrl(item.image)} className="w-12 h-12 object-cover rounded-lg" />
                <div>
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-sm text-gray-600">₹{item.price} × {item.quantity}</p>
                </div>
              </div>
              <div className="font-bold text-lg">₹{(parseFloat(item.price) * item.quantity).toLocaleString()}</div>
            </div>
          ))}
          
          
          {cart.length > 0 && (
            <button onClick={checkoutCart}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-2xl font-bold mt-4">
              💳 Checkout ₹{getTotal().toLocaleString()}
            </button>
          )}
        </div>
      )}
      {/* 🔥 QUICK VIEW MODAL */}
      {showQuickView && selectedArt && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm 
                  flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl p-6 max-w-3xl w-full relative">

      <button
        onClick={() => setShowQuickView(false)}
        className="absolute top-4 right-4 text-2xl hover:text-red-500"
      >
        ✕
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <img
          src={getImageUrl(selectedArt.image)}
          alt={selectedArt.title}
          className="w-full h-96 object-cover rounded-2xl"
        />

        <div className="space-y-4">
          <h2 className="text-3xl font-black">{selectedArt.title}</h2>

          <p className="text-gray-600">
            👨‍🎨 Artist: {selectedArt.artist || 'Unknown Artist'}
          </p>

          <p className="text-2xl font-bold text-emerald-600">
            ₹{parseFloat(selectedArt.price).toLocaleString()}
          </p>

          <p className="text-gray-700 leading-relaxed">
            {selectedArt.description || 'No description available.'}
          </p>

          <div className="flex items-center gap-2 mt-4">
            <button onClick={() => toggleWishlist(selectedArt)} className="text-2xl">
              {wishlist.find(item => item._id === selectedArt._id) ? '❤️' : '🤍'}
            </button>
            <span className="text-gray-600">Add to Wishlist</span>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={() => {
                buyNow(selectedArt);
                setShowQuickView(false);
              }}
              className="flex-1 bg-gradient-to-r from-emerald-500 to-green-600
                         text-white py-3 rounded-xl font-bold shadow-xl"
            >
              🛒 Buy Now
            </button>

            <button
              onClick={() => addToCart(selectedArt)}
              className="bg-blue-600 text-white px-5 py-3 
                         rounded-xl font-bold shadow-lg"
            >
              ➕ Cart
            </button>
          </div>

        </div>
      </div>

    </div>
  </div>
)}

    </div>
  );
}