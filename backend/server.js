require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Product = require('./models/Product');

const app = express();

// Middleware
app.use(cors()); // Enable CORS 
app.use(express.json()); // Parse JSON 

// Kết nối MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Đã kết nối MongoDB!'))
  .catch(err => console.error('Lỗi kết nối DB:', err));

// ==========================================
// 1. API GET /products (ĐÃ GỘP CHUNG TÍNH NĂNG FILTER & SEARCH)
// ==========================================
app.get('/products', async (req, res) => {
  try {
    console.log("Query nhận được từ Frontend:", req.query); 

    let queryObj = {};

    // Xử lý Lọc theo Category
    if (req.query.category) {
      queryObj.category = req.query.category;
    }

    // Xử lý Tìm kiếm theo Tên
    if (req.query.search) {
      queryObj.name = { $regex: req.query.search, $options: 'i' }; 
    }

    const products = await Product.find(queryObj);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==========================================
// 2. API GET CHI TIẾT SẢN PHẨM
// ==========================================
app.get('/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Không tìm thấy sản phẩm' }); 
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==========================================
// 3. API POST - THÊM SẢN PHẨM
// ==========================================
app.post('/products', async (req, res) => {
  try {
    const { name, category, price, image, stock } = req.body;
    
    if (!name || !category || price === undefined || !image || stock === undefined) {
      return res.status(400).json({ message: 'Không được để trống các trường' });
    }
    if (price <= 0) return res.status(400).json({ message: 'Giá phải lớn hơn 0' }); 
    if (stock < 0) return res.status(400).json({ message: 'Stock phải >= 0' });

    const newProduct = new Product({ name, category, price, image, stock });
    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// ==========================================
// 4. API PUT - CẬP NHẬT SẢN PHẨM
// ==========================================
app.put('/products/:id', async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true } 
    );
    if (!updatedProduct) return res.status(404).json({ message: 'Không tìm thấy sản phẩm để cập nhật' }); 
    res.json(updatedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// ==========================================
// 5. API DELETE - XÓA SẢN PHẨM
// ==========================================
app.delete('/products/:id', async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) return res.status(404).json({ message: 'Không tìm thấy sản phẩm để xóa' });
    res.json({ message: 'Đã xóa sản phẩm thành công' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend đang chạy ở port ${PORT}`));