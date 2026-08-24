import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Name is required'], trim: true },
  email: { type: String, required: [true, 'Email is required'], unique: true, trim: true, lowercase: true },
  phone: { type: String, required: [true, 'Phone is required'], trim: true },
  address: { type: String, required: [true, 'Address is required'], trim: true }
}, { timestamps: true });

export default mongoose.model('Customer', customerSchema, 'Customer');
