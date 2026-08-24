import { Router } from 'express';
import Order from '../models/Order.js';

const router = Router();
router.post('/', async (req, res, next) => {
  try {
    const order = await Order.create({ ...req.body, customerId: req.user.customerId });
    res.status(201).json({ success: true, data: order });
  } catch (error) { next(error); }
});
router.get('/', async (req, res, next) => {
  try {
    const orders = await Order.find({ customerId: req.user.customerId }).populate('customerId', 'name email').populate('restaurantId', 'name cuisine').sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: orders });
  } catch (error) { next(error); }
});
router.patch('/:id/status', async (req, res, next) => {
  try {
    const order = await Order.findOneAndUpdate({ _id: req.params.id, customerId: req.user.customerId }, { status: req.body.status }, { new: true, runValidators: true });
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    res.status(200).json({ success: true, data: order });
  } catch (error) { next(error); }
});
export default router;
