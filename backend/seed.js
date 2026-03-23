require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product'); 
const fs = require('fs');


const rawData = fs.readFileSync('./products.json', 'utf-8');
const productsData = JSON.parse(rawData);


const seedDatabase = async () => {
  try {
   
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Đã kết nối MongoDB để đổ dữ liệu...');

  
    await Product.deleteMany({});
    console.log('Đã xóa dữ liệu cũ.');

   
    const formattedData = productsData.map(item => {
      const { id, ...rest } = item;
      return rest;
    });

    await Product.insertMany(formattedData);
    console.log('Đổ dữ liệu thành công! Bạn có thể tắt lệnh này.');

 
    mongoose.connection.close();
    process.exit();
  } catch (error) {
    console.error('Lỗi khi đổ dữ liệu:', error);
    process.exit(1);
  }
};


seedDatabase();