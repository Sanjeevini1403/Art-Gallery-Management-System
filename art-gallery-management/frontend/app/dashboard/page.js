'use client';
import { useState, useEffect } from 'react';


export default function Dashboard() {
  const [artworks, setArtworks] = useState([]);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({ total: 100, sales: 60, views: 200});
  const [loading, setLoading] = useState(true);
  const [deleteMode, setDeleteMode] = useState(false);
  const [noData, setNoData] = useState(false);


  useEffect(() => {
    fetchData();
  }, []);


  const fetchData = async () => {
    try {
      const [artRes, statsRes, ordersRes] = await Promise.all([
        fetch('http://localhost:5000/api/artworks'),
        fetch('http://localhost:5000/api/stats'),
        fetch('http://localhost:5000/api/orders')
      ]);


      const artworksData = await artRes.json();
      const statsData = await statsRes.json();
      const ordersData = await ordersRes.json();
     
      setArtworks(Array.isArray(artworksData) ? artworksData : []);
      setStats(statsData || { total: 100, sales: 60, views: 200 });
      setOrders(Array.isArray(ordersData) ? ordersData : []);
     
      if (artworksData.length === 0) setNoData(true);
    } catch (error) {
      console.log('Backend offline - empty dashboard');
      setNoData(true);
    }
    setLoading(false);
  };


  // 🔥 ORDER STATUS UPDATE
  const updateOrderStatus = async (orderId, status) => {
    try {
      await fetch(`http://localhost:5000/api/orders/${orderId}/update-status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      fetchData();
    } catch (error) {
      alert('Status update failed');
    }
  };


  const deleteArt = async (id) => {
    if (confirm('Delete this artwork?')) {
      try {
        await fetch(`http://localhost:5000/api/artworks/${id}`, {
          method: 'DELETE'
        });
        fetchData();
      } catch (error) {
        alert('Delete failed');
      }
    }
  };


  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50">
      <div className="text-xl animate-pulse">Loading dashboard...</div>
    </div>
  );


  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 p-8">
      {/* Top Nav with Stats */}
      <nav className="bg-white shadow-xl rounded-3xl p-6 mb-8 max-w-6xl mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
              <span className="text-xl">🖌️</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Artist Dashboard</h1>
              <p className="text-gray-600">artist@gmail.com</p>
            </div>
          </div>
          <div className="text-right space-y-1">
            <p className="text-3xl font-bold text-green-600">₹{stats.sales?.toLocaleString()}</p>
            <p className="text-sm text-gray-500">Total Sales</p>
          </div>
        </div>
      </nav>


      {/* Stats Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-3xl p-6 shadow-xl text-center">
          <span className="text-3xl">🎨</span>
          <h3 className="text-2xl font-bold mt-2">{stats.total}</h3>
          <p>Total Artworks</p>
        </div>
        <div className="bg-white rounded-3xl p-6 shadow-xl text-center">
          <span className="text-3xl">📦</span>
          <h3 className="text-2xl font-bold mt-2">{orders.length}</h3>
          <p>Total Orders</p>
        </div>
        <div className="bg-white rounded-3xl p-6 shadow-xl text-center">
          <span className="text-3xl">👁️</span>
          <h3 className="text-2xl font-bold mt-2">{stats.views?.toLocaleString()}</h3>
          <p>Total Views</p>
        </div>
      </div>


      {/* 🔥 RECENT ORDERS SECTION */}
      {orders.length > 0 && (
        <div className="max-w-6xl mx-auto mb-8">
          <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-3xl shadow-2xl p-8 border border-emerald-200">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center justify-between">
              <span className="flex items-center"><span className="mr-3">📦</span>Recent Orders ({orders.length})</span>
              <button onClick={fetchData} className="px-4 py-2 bg-purple-500 text-white rounded-xl hover:bg-purple-600">
                🔄 Refresh
              </button>
            </h2>
           
            <div className="grid gap-4 max-h-96 overflow-y-auto">
              {orders.slice(0, 8).map((order) => (
                <div key={order._id} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all border-l-4"
                     style={{ borderLeftColor: order.status === 'paid' ? '#10b981' : order.status === 'shipped' ? '#3b82f6' : '#f59e0b' }}>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="text-xl font-bold text-gray-800">Order #{order._id.slice(-6)}</h4>
                      <p className="text-gray-600">{order.customerName} | {order.customerPhone}</p>
                    </div>
                    <span className={`px-4 py-2 rounded-full text-sm font-bold ${
                      order.status === 'paid' ? 'bg-green-100 text-green-800' :
                      order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                      order.status === 'delivered' ? 'bg-emerald-100 text-emerald-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {order.status.toUpperCase()}
                    </span>
                  </div>


                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                    <div>
                      <span className="font-bold text-gray-700">Items:</span><br/>
                      {order.items.map(item => item.title).join(', ')}
                    </div>
                    <div>
                      <span className="font-bold text-gray-700">Total:</span><br/>
                      ₹{order.total?.toLocaleString()}
                    </div>
                    <div>
                      <span className="font-bold text-gray-700">Payment:</span><br/>
                      {order.paymentMethod?.toUpperCase()}
                    </div>
                    <div>
                      <span className="font-bold text-gray-700">Address:</span><br/>
                      {order.city}, {order.pincode}
                    </div>
                  </div>


                  <div className="flex gap-2">
                    <select
                      onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                      defaultValue={order.status}
                      className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                      <option value="pending">⏳ Pending</option>
                      <option value="paid">✅ Paid</option>
                      <option value="shipped">🚚 Shipped</option>
                      <option value="delivered">✓ Delivered</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}


      {/* Toggle Delete Mode */}
      <div className="max-w-6xl mx-auto mb-6 text-center">
        <button
          onClick={() => setDeleteMode(!deleteMode)}
          className={`px-6 py-3 rounded-2xl font-bold text-lg transition-all ${
            deleteMode
              ? 'bg-red-500 text-white hover:bg-red-600'
              : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-purple-500/50'
          }`}
        >
          {deleteMode ? '✅ Delete Mode OFF' : '⚡ Toggle Delete Mode'}
        </button>
      </div>


      {/* 🔥 FIXED ARTWORKS SECTION - Images Perfect Load! */}
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center justify-center">
            <span className="mr-3">🖼️</span>My Artworks
          </h2>
         
          {noData ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🎨</div>
              <h3 className="text-2xl font-bold text-gray-600 mb-2">No artworks yet!</h3>
              <p className="text-gray-500 mb-8">Upload your first artwork from <a href="/upload" className="text-purple-600 font-bold hover:underline">Upload page</a></p>
              <button
                onClick={fetchData}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-2xl font-bold hover:shadow-xl transition-all"
              >
                🔄 Refresh
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {artworks.map((art) => (
                <div key={art._id} className="group bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 relative overflow-hidden">
                  {/* 🔥 FIXED IMAGE - Full Backend URL! */}
                  <div className="w-full h-48 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl mb-4 flex items-center justify-center group-hover:scale-105 transition-transform overflow-hidden">
                    {art.image ? (
                      <img
                        src={`http://localhost:5000${art.image}`}
                        alt={art.title}
                        className="w-full h-full object-cover rounded-xl"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                    ) : null}
                    <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-xl px-4 text-center hidden group-hover:flex">
                      Image loading...
                    </div>
                  </div>
                 
                  <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">{art.title}</h3>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-2xl font-bold text-green-600">₹{art.price?.toLocaleString()}</span>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <span>👁️ {art.views || 188}</span>
                      <span>🛒 {art.sales || 70}</span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="flex-1 bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 transition-all">
                      ✏️ Edit
                    </button>
                    {deleteMode && (
                      <button
                        onClick={() => deleteArt(art._id)}
                        className="flex-1 bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition-all"
                      >
                        🗑️ Delete
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
} 