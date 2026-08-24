import 'dotenv/config';
import mongoose from 'mongoose';
import Restaurant from './models/Restaurant.js';

const restaurants = [
  { name: 'The Green Fork', cuisine: 'Healthy bowls', rating: 4.8, isOpen: true },
  { name: 'Masala Street', cuisine: 'Indian comfort food', rating: 4.6, isOpen: true },
  { name: 'Pasta Theory', cuisine: 'Italian', rating: 4.4, isOpen: false }
];
try {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/quickbite');
  await Restaurant.deleteMany({});
  await Restaurant.insertMany(restaurants);
  console.log('Sample restaurants inserted');
} catch (error) {
  console.error(error.message);
} finally {
  await mongoose.disconnect();
}
