export function validateEmployee(values) {
  const errors = {};

  if (!values.employeeId.trim()) errors.employeeId = 'Employee ID is required';
  if (!values.name.trim()) errors.name = 'Name is required';
  if (!values.email.trim()) {
    errors.email = 'Email is required';
  } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
    errors.email = 'Enter a valid email address';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Phone is required';
  } else if (!/^[0-9+\-\s()]{7,20}$/.test(values.phone)) {
    errors.phone = 'Enter a valid phone number';
  }

  if (!values.department) errors.department = 'Department is required';
  if (!values.designation.trim()) errors.designation = 'Designation is required';

  if (!values.salary.toString().trim()) {
    errors.salary = 'Salary is required';
  } else if (Number.isNaN(Number(values.salary)) || Number(values.salary) < 0) {
    errors.salary = 'Salary must be a positive number';
  }

  if (!values.dateOfJoining) errors.dateOfJoining = 'Date of joining is required';
  if (!values.status) errors.status = 'Status is required';

  return errors;
}
