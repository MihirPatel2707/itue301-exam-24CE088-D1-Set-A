import { Router } from 'express';
import Restaurant from '../models/Restaurant.js';

const router = Router();
router.get('/', async (req, res, next) => {
  try { res.status(200).json({ success: true, data: await Restaurant.find().sort({ rating: -1 }) }); }
  catch (error) { next(error); }
});
export default router;
