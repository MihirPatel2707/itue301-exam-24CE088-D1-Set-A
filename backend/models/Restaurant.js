import mongoose from 'mongoose';

const restaurantSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Restaurant name is required'], trim: true },
  cuisine: { type: String, required: [true, 'Cuisine is required'], trim: true },
  rating: { type: Number, required: [true, 'Rating is required'], min: [0, 'Rating cannot be negative'], max: [5, 'Rating cannot exceed 5'] },
  isOpen: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('Restaurant', restaurantSchema, 'Restaurant');
