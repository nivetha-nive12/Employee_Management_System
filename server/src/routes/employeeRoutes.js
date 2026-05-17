import express from 'express';
import {
  createEmployee,
  deleteEmployee,
  getEmployeeById,
  getEmployeeStats,
  getEmployees,
  updateEmployee
} from '../controllers/employeeController.js';

const router = express.Router();

router.route('/').get(getEmployees).post(createEmployee);
router.get('/stats', getEmployeeStats);
router.route('/:id').get(getEmployeeById).put(updateEmployee).delete(deleteEmployee);

export default router;
