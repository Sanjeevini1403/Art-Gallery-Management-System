const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const dotenv = require('dotenv');
const nodemailer = require('nodemailer');  // ✅ CORRECT
const fs = require('fs');


dotenv.config();
const app = express();


// ✅ FIXED CORS
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:4000', 'http://localhost:5001'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
}));


app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use('/uploads', express.static('uploads'));


// ✅ MongoDB Connect
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/artgallery')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ DB Error:', err));


// 🔥 SCHEMAS
const orderSchema = new mongoose.Schema({
  items: [{
    _id: String,
    title: String,
    price: Number,
    category: String,
    image: String,
    quantity: { type: Number, default: 1 }
  }],
  total: { type: Number, required: true },
  customerName: { type: String, required: true },
  customerPhone: { type: String, required: true },
  customerEmail: String,
  address: { type: String, required: true },
  city: String,
  pincode: String,
  paymentMethod: String,
  status: { type: String, default: 'pending', enum: ['pending', 'confirmed', 'shipped', 'delivered'] },
  createdAt: { type: Date, default: Date.now }
});
const Order = mongoose.model('Order', orderSchema);


const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  token: String,
  role: { type: String, default: 'customer', enum: ['customer', 'artist'] }
});
const User = mongoose.model('User', userSchema);


const artworkSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  category: { type: String, required: true },
  image: { type: String, required: true },
  artistId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  views: { type: Number, default: 0 },
  sales: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});
const Artwork = mongoose.model('Artwork', artworkSchema);


// ✅ Multer Storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname));
  }
});


const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files allowed!'));
    }
  }
});


// ✅ Create uploads folder
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads', { recursive: true });
  console.log('📁 uploads folder created!');
}


// 🔥 FIXED: CORRECT Nodemailer syntax
const transporter = nodemailer.createTransport({  // ✅ FIXED: createTransport (NOT createTransporter)
  service: 'gmail',
  auth: {
    user: 'dummy@dummy.com',
    pass: 'dummy'
  }
});


// 🔥 ROUTES


// 🔥 USER LOGIN ROUTE
app.post('/api/user-login', async (req, res) => {
  try {
    const { username, password } = req.body;
   
    const demoUsers = {
      'ram': { name: 'Ram Kumar', email: 'ram@example.com', role: 'customer' },
      'riya': { name: 'Riya Sharma', email: 'riya@example.com', role: 'customer' },
      'arun': { name: 'Arun Patel', email: 'arun@example.com', role: 'customer' }
    };


    if (demoUsers[username.toLowerCase()] && password === '123456') {
      console.log('✅ Customer login:', demoUsers[username.toLowerCase()].name);
      res.json({
        success: true,
        user: demoUsers[username.toLowerCase()],
        token: 'user-jwt-123'
      });
    } else {
      const user = await User.findOne({ username: username.toLowerCase(), password });
      if (user) {
        const token = `user_${user._id}_${Date.now()}`;
        user.token = token;
        await user.save();
        console.log('✅ User logged in:', user.username);
        res.json({
          success: true,
          user: { id: user._id, username: user.username, email: user.email, role: user.role },
          token
        });
      } else {
        res.status(401).json({ success: false, error: '❌ Invalid username or password' });
      }
    }
  } catch (err) {
    console.error('❌ User login error:', err);
    res.status(500).json({ success: false, error: 'Login failed' });
  }
});


// 🔥 ARTIST LOGIN ROUTE
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
   
    if (!email || !password) {
      return res.status(400).json({ success: false, message: '❌ Email and password required' });
    }
   
    const user = await User.findOne({ email });
    if (!user || user.password !== password) {
      return res.status(400).json({ success: false, message: '❌ Invalid credentials' });
    }
   
    const token = `artist_${user._id}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    user.token = token;
    await user.save();
   
    console.log('✅ Artist logged in:', user.username);
   
    res.json({
      success: true,
      message: '✅ Login successful!',
      token,
      user: { id: user._id, username: user.username, email: user.email, role: 'artist' }
    });
  } catch (err) {
    console.error('❌ Login error:', err);
    res.status(500).json({ success: false, error: 'Login failed' });
  }
});


// 🔥 CREATE TEST ARTIST
app.post('/api/create-test-artist', async (req, res) => {
  try {
    const existing = await User.findOne({ email: 'artist@gmail.com' });
    if (existing) {
      return res.json({ success: false, message: 'Test artist already exists!' });
    }
   
    const testUser = new User({
      username: 'Demo Artist',
      email: 'artist@gmail.com',
      password: '123456',
      role: 'artist'
    });
    await testUser.save();
   
    res.json({
      success: true,
      message: '✅ Test artist created!\nEmail: artist@gmail.com\nPassword: 123456'
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});


// 🔥 REGISTER
app.post('/api/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const user = new User({ username: username.toLowerCase(), email, password, role: 'customer' });
    await user.save();
    res.json({ success: true, message: 'User registered!' });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});


// 🔥 ARTWORKS ROUTES
app.post('/api/artworks', (req, res) => {
  upload.single('image')(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ success: false, error: err.message });
    }
   
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'No image uploaded!' });
    }
   
    try {
      const { title, description, price, category } = req.body;
     
      const artwork = new Artwork({
        title,
        description: description || 'New artwork',
        price: parseFloat(price),
        category,
        image: `/uploads/${req.file.filename}`,
        artistId: null
      });
      await artwork.save();
      res.json({ success: true, artwork });
    } catch (err) {
      console.error('❌ Upload Error:', err);
      res.status(500).json({ success: false, error: err.message });
    }
  });
});


app.get('/api/artworks', async (req, res) => {
  try {
    const artworks = await Artwork.find().populate('artistId', 'username').sort({ createdAt: -1 });
    res.json(artworks);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});


app.delete('/api/artworks/:id', async (req, res) => {
  try {
    await Artwork.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});


// 🔥 ORDERS ROUTES
app.post('/api/orders', async (req, res) => {
  try {
    const { items, total, customerName, customerPhone, customerEmail, address, city, pincode, paymentMethod } = req.body;
   
    if (!customerName || !customerPhone || !address || !total) {
      return res.status(400).json({ success: false, error: 'Missing required fields' });
    }


    const order = new Order({
      items: Array.isArray(items) ? items : [items],
      total: parseFloat(total),
      customerName,
      customerPhone,
      customerEmail: customerEmail || '',
      address,
      city,
      pincode,
      paymentMethod: paymentMethod || 'cod'
    });
    await order.save();


    console.log('✅ NEW ORDER SAVED:', order._id, 'Total: ₹' + total);
    res.json({
      success: true,
      orderId: order._id,
      message: 'Order placed successfully! FREE Tamilnadu delivery!'
    });
  } catch (error) {
    console.error('❌ Order Error:', error);
    res.status(500).json({ success: false, error: 'Order failed!' });
  }
});


app.get('/api/orders', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).limit(50);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});


app.get('/api/stats', async (req, res) => {
  try {
    const totalArtworks = await Artwork.countDocuments();
    const totalSales = await Order.aggregate([{ $group: { _id: null, total: { $sum: '$total' } } }]);
    res.json({
      total: totalArtworks,
      sales: totalSales[0]?.total || 0,
      views: 12500
    });
  } catch (err) {
    res.json({ total: 0, sales: 0, views: 0 });
  }
});


// 🔥 PORT + Graceful shutdown
const PORT = process.env.PORT || 5000;
let server;


const startServer = () => {
  server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Backend running on http://localhost:${PORT}`);
    console.log(`👤 User Login: POST /api/user-login (ram/123456)`);
    console.log(`👨‍🎨 Artist: POST /api/create-test-artist`);
    console.log(`🔧 Frontend: http://localhost:3001`);
  });
};


startServer();


process.on('SIGTERM', shutDown);
process.on('SIGINT', shutDown);


function shutDown() {
  console.log('\n🛑 Shutting down gracefully...');
  if (server) {
    server.close(() => {
      mongoose.connection.close(false, () => {
        console.log('✅ MongoDB disconnected');
        process.exit(0);
      });
    });
  }
}
