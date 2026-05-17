import Employee from '../models/Employee.js';

const asyncHandler = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);

function buildEmployeeQuery(query) {
  const filters = {};

  if (query.department && query.department !== 'All') {
    filters.department = query.department;
  }

  if (query.status && query.status !== 'All') {
    filters.status = query.status;
  }

  if (query.search) {
    const searchRegex = new RegExp(query.search.trim(), 'i');
    filters.$or = [
      { employeeId: searchRegex },
      { name: searchRegex },
      { email: searchRegex },
      { department: searchRegex },
      { designation: searchRegex }
    ];
  }

  return filters;
}

export const getEmployees = asyncHandler(async (req, res) => {
  const filters = buildEmployeeQuery(req.query);
  const sortBy = req.query.sortBy || 'createdAt';
  const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;

  const employees = await Employee.find(filters).sort({ [sortBy]: sortOrder });
  res.json(employees);
});

export const getEmployeeById = asyncHandler(async (req, res) => {
  const employee = await Employee.findById(req.params.id);

  if (!employee) {
    res.status(404);
    throw new Error('Employee not found');
  }

  res.json(employee);
});

export const createEmployee = asyncHandler(async (req, res) => {
  const employee = await Employee.create(req.body);
  res.status(201).json(employee);
});

export const updateEmployee = asyncHandler(async (req, res) => {
  const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  if (!employee) {
    res.status(404);
    throw new Error('Employee not found');
  }

  res.json(employee);
});

export const deleteEmployee = asyncHandler(async (req, res) => {
  const employee = await Employee.findByIdAndDelete(req.params.id);

  if (!employee) {
    res.status(404);
    throw new Error('Employee not found');
  }

  res.json({ message: 'Employee deleted successfully', id: req.params.id });
});

export const getEmployeeStats = asyncHandler(async (_req, res) => {
  const [totalEmployees, activeEmployees, onLeaveEmployees, payrollResult, departments] =
    await Promise.all([
      Employee.countDocuments(),
      Employee.countDocuments({ status: 'Active' }),
      Employee.countDocuments({ status: 'On Leave' }),
      Employee.aggregate([{ $group: { _id: null, totalPayroll: { $sum: '$salary' } } }]),
      Employee.distinct('department')
    ]);

  res.json({
    totalEmployees,
    activeEmployees,
    onLeaveEmployees,
    totalPayroll: payrollResult[0]?.totalPayroll || 0,
    departments
  });
});
