'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Checkout() {
  const [item, setItem] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [address, setAddress] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    pincode: ''
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const getImageUrl = (imagePath) => {
    if (!imagePath) return '/placeholder.jpg';
    if (imagePath.startsWith('http')) return imagePath;
    const fixedPath = imagePath.replace(/\.htm$/, '.jpg').replace(/\.html$/, '.jpg');
    return `http://localhost:5000${fixedPath}`;
  };

  useEffect(() => {
    const checkoutItem = localStorage.getItem('checkoutItem');
    if (checkoutItem) {
      setItem(JSON.parse(checkoutItem));
    } else {
      router.push('/');
    }
  }, [router]);

  // 🔥 FIXED - NOW CALLS /api/orders (not send-order-email)
  const handleOrder = async () => {
    if (!address.name || !address.phone || !address.address || !address.city || !address.pincode || !address.email) {
      alert('❌ Fill the All fields!');
      return;
    }

    setLoading(true);

    try {
      const orderData = {
        items: item,
        total: item.price,
        customerName: address.name,
        customerPhone: address.phone,
        customerEmail: address.email,
        address: address.address,
        city: address.city,
        pincode: address.pincode,
        paymentMethod: paymentMethod
      };

      const response = await fetch('http://localhost:5000/api/orders', {  // ✅ FIXED ENDPOINT
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json' 
        },
        body: JSON.stringify(orderData)
      });

      if (response.ok) {
        alert(`✅ Order placed successfully! 📧 Check your email!`);
        localStorage.removeItem('checkoutItem');
        router.push('/order-success');
      } else {
        const errorData = await response.json();
        alert(`❌ Order failed: ${errorData.error}`);
      }
    } catch (error) {
      alert('⚠️ Server error - Backend start ! (npm run dev backend)');
      console.error('Order error:', error);
    }

    setLoading(false);
  };

  if (!item) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-green-50 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-emerald-200">
        {/* HEADER */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent mb-2">
            💳 Checkout
          </h1>
          <p className="text-gray-600 font-semibold">Secure & Fast Delivery</p>
        </div>

        {/* ORDER SUMMARY */}
        <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-6 mb-8 border border-emerald-200">
          <h3 className="font-bold text-xl mb-4">🖼️ Order Summary</h3>
          <div className="flex items-center gap-4">
            <div className="relative w-24 h-24 bg-gray-200 rounded-xl overflow-hidden flex-shrink-0">
              <img 
                src={getImageUrl(item.image)} 
                alt={item.title} 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center hidden">
                <span className="text-xl">🖼️</span>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-lg">{item.title}</h4>
              <p className="text-2xl font-black text-emerald-600">₹{item.price}</p>
              <p className="text-sm text-gray-600">⭐ 4.9 rating • Fast delivery</p>
            </div>
          </div>
        </div>

        {/* ADDRESS FORM */}
        <div className="space-y-4 mb-8">
          <h3 className="font-bold text-xl mb-4">📍 Delivery Address</h3>
          
          <input 
            type="email" 
            placeholder="📧 Email (for order confirmation)" 
            className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-emerald-500" 
            value={address.email}
            onChange={(e) => setAddress({...address, email: e.target.value})}
            required 
          />
          
          <input type="text" placeholder="👤 Full Name" className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-emerald-500" 
            value={address.name}
            onChange={(e) => setAddress({...address, name: e.target.value})} required />
            
          <input type="tel" placeholder="📞 Phone (10 digits)" className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-emerald-500" 
            value={address.phone}
            onChange={(e) => setAddress({...address, phone: e.target.value})} required />
            
          <textarea placeholder="🏠 Full Address" rows="3" className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-emerald-500" 
            value={address.address}
            onChange={(e) => setAddress({...address, address: e.target.value})} required />
            
          <div className="grid grid-cols-2 gap-4">
            <input placeholder="🌆 City" className="p-4 border rounded-xl focus:ring-2 focus:ring-emerald-500" 
              value={address.city}
              onChange={(e) => setAddress({...address, city: e.target.value})} required />
            <input placeholder="📮 Pincode" className="p-4 border rounded-xl focus:ring-2 focus:ring-emerald-500" 
              value={address.pincode}
              onChange={(e) => setAddress({...address, pincode: e.target.value})} required />
          </div>
        </div>

        {/* PAYMENT METHODS */}
        <div className="mb-8">
          <h3 className="font-bold text-xl mb-4">💳 Payment Method</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className={`flex items-center p-4 border-2 rounded-2xl cursor-pointer hover:shadow-md transition-all ${
              paymentMethod === 'gpay' ? 'border-emerald-500 bg-emerald-50 shadow-md' : 'border-gray-200 hover:border-emerald-400'
            }`}>
              <input type="radio" name="payment" value="gpay" checked={paymentMethod === 'gpay'} 
                onChange={(e) => setPaymentMethod(e.target.value)} className="mr-3 w-5 h-5" />
              <div>
                <div className="font-bold text-lg">💳 GPay / UPI</div>
                <div className="text-sm text-green-600">Instant • 100% Safe</div>
              </div>
            </label>
            <label className={`flex items-center p-4 border-2 rounded-2xl cursor-pointer hover:shadow-md transition-all ${
              paymentMethod === 'cod' ? 'border-orange-500 bg-orange-50 shadow-md' : 'border-gray-200 hover:border-orange-400'
            }`}>
              <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} 
                onChange={(e) => setPaymentMethod(e.target.value)} className="mr-3 w-5 h-5" />
              <div>
                <div className="font-bold text-lg">💰 Cash on Delivery</div>
                <div className="text-sm text-orange-600">Pay when delivered</div>
              </div>
            </label>
          </div>
        </div>

        {/* TRUST BADGES */}
        <div className="flex flex-wrap gap-4 mb-8 text-xs text-gray-600 justify-center">
          <div className="flex items-center gap-1 bg-emerald-100 px-3 py-2 rounded-full">
            <span>🔒</span> <span>SSL Secured</span>
          </div>
          <div className="flex items-center gap-1 bg-green-100 px-3 py-2 rounded-full">
            <span>✅</span> <span>7 Day Return</span>
          </div>
          <div className="flex items-center gap-1 bg-blue-100 px-3 py-2 rounded-full">
            <span>📧</span> <span>Email Confirmation</span>
          </div>
        </div>

        {/* PLACE ORDER BUTTON */}
        <button
          onClick={handleOrder}
          disabled={loading}
          className="w-full bg-gradient-to-r from-emerald-600 to-green-600 text-white py-5 rounded-2xl font-black text-xl shadow-2xl hover:shadow-emerald-500/50 hover:scale-105 transition-all duration-300 disabled:opacity-50"
        >
          {loading ? '⏳ Processing Order...' : `🚀 Place Order - ₹${item.price}`}
        </button>

        <div className="text-center mt-6 text-sm text-gray-500">
          <p>🛡️ 100% Safe • Money Back Guarantee • Instant Email Confirmation</p>
        </div>
      </div>
    </div>
  );
}
