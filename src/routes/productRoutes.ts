import { Router } from 'express';
import { getAllProducts, getProductByBarcode, createProduct, updateProduct, deleteProduct, updateStock } from '../controllers/productController';

const router = Router();

router.get('/', getAllProducts);
router.get('/barcode/:barcode', getProductByBarcode);
router.post('/', createProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);
router.patch('/:id/stock', updateStock);

export default router;
