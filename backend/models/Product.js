const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  price: { 
    type: Number, 
    required: true,
    min: [0.01, 'Giá phải lớn hơn 0'] // price > 0 [cite: 1021]
  },
  image: { type: String, required: true },
  stock: { 
    type: Number, 
    required: true,
    min: [0, 'Số lượng không được âm'] // stock >= 0 [cite: 1022]
  }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);