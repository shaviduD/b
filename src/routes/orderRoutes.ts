import { Router } from 'express';
import { createOrder, getAllOrders } from '../controllers/orderController';

const router = Router();

router.get('/', getAllOrders);
router.post('/', createOrder);

export default router;
