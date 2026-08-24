import { Router } from 'express';
import jwt from 'jsonwebtoken';
import Customer from '../models/Customer.js';

const router = Router();
router.post('/login', async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ success: false, message: 'Email is required' });
    let customer = await Customer.findOne({ email });
    if (!customer) customer = await Customer.create({ name: 'QuickBite Customer', email, phone: '0000000000', address: 'Update your delivery address' });
    const token = jwt.sign({ customerId: customer._id, email: customer.email }, process.env.JWT_SECRET || 'quickbite-development-secret', { expiresIn: '2h' });
    res.status(200).json({ success: true, data: { customer, token } });
  } catch (error) { next(error); }
});
export default router;
