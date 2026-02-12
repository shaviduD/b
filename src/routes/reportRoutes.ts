import { Router } from 'express';
import {
    getSalesSummary,
    getTopPerformers,
    getFinancialReport,
    getInventoryReport
} from '../controllers/reportController';

const router = Router();

router.get('/sales-summary', getSalesSummary);
router.get('/top-performers', getTopPerformers);
router.get('/financial', getFinancialReport);
router.get('/inventory', getInventoryReport);

export default router;
