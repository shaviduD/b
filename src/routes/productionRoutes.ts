import { Router } from 'express';
import {
    getAllProductsFull,
    createProduct,
    updateProduct,
    deleteProduct,
    createProductionOrder,
    getProductionOrders
} from '../controllers/productionController';

const router = Router();

router.get('/products', getAllProductsFull);
router.post('/products', createProduct);
router.put('/products/:id', updateProduct);
router.delete('/products/:id', deleteProduct);

router.get('/planning', getProductionOrders);
router.post('/planning', createProductionOrder);

export default router;
