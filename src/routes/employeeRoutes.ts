import { Router } from 'express';
import {
    getAllEmployees,
    createEmployee,
    updateEmployee,
    deleteEmployee,
    clockIn,
    clockOut,
    getEmployeePerformance
} from '../controllers/employeeController';

const router = Router();

router.get('/', getAllEmployees);
router.post('/', createEmployee);
router.put('/:id', updateEmployee);
router.delete('/:id', deleteEmployee);
router.post('/clock-in', clockIn);
router.post('/clock-out', clockOut);
router.get('/:id/performance', getEmployeePerformance);

export default router;
