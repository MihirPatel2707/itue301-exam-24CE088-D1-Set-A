import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: [true, 'Customer is required'] },
  restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: [true, 'Restaurant is required'] },
  items: { type: [mongoose.Schema.Types.Mixed], required: [true, 'At least one item is required'], validate: { validator: items => items.length > 0, message: 'At least one item is required' } },
  totalAmount: { type: Number, required: [true, 'Total amount is required'], min: [0, 'Total amount cannot be negative'] },
  deliveryAddress: { type: String, trim: true },
  status: { type: String, enum: ['pending', 'preparing', 'out-for-delivery', 'delivered', 'cancelled'], default: 'pending' }
}, { timestamps: true });

export default mongoose.model('Order', orderSchema, 'Order');
