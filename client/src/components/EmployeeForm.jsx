import { useEffect, useState } from 'react';
import { Save, X } from 'lucide-react';
import { departments, statuses } from '../data/options.js';
import { toDateInputValue } from '../utils/formatters.js';
import { validateEmployee } from '../utils/validation.js';

const emptyForm = {
  employeeId: '',
  name: '',
  email: '',
  phone: '',
  department: '',
  designation: '',
  salary: '',
  dateOfJoining: '',
  status: 'Active'
};

function EmployeeForm({ employee, onClose, onSubmit, isSaving }) {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (employee) {
      setValues({
        employeeId: employee.employeeId || '',
        name: employee.name || '',
        email: employee.email || '',
        phone: employee.phone || '',
        department: employee.department || '',
        designation: employee.designation || '',
        salary: employee.salary || '',
        dateOfJoining: toDateInputValue(employee.dateOfJoining),
        status: employee.status || 'Active'
      });
    } else {
      setValues(emptyForm);
    }
    setErrors({});
  }, [employee]);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateEmployee(values);

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    onSubmit({
      ...values,
      employeeId: values.employeeId.trim().toUpperCase(),
      salary: Number(values.salary)
    });
  }

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="modal-panel" aria-modal="true" role="dialog">
        <div className="modal-header">
          <div>
            <p className="eyebrow">{employee ? 'Update Employee' : 'Add Employee'}</p>
            <h2>{employee ? employee.name : 'Create employee record'}</h2>
          </div>
          <button className="icon-button" onClick={onClose} title="Close" type="button">
            <X size={20} />
          </button>
        </div>

        <form className="employee-form" onSubmit={handleSubmit}>
          <label>
            Employee ID
            <input name="employeeId" value={values.employeeId} onChange={handleChange} />
            {errors.employeeId && <span>{errors.employeeId}</span>}
          </label>

          <label>
            Name
            <input name="name" value={values.name} onChange={handleChange} />
            {errors.name && <span>{errors.name}</span>}
          </label>

          <label>
            Email
            <input name="email" value={values.email} onChange={handleChange} />
            {errors.email && <span>{errors.email}</span>}
          </label>

          <label>
            Phone
            <input name="phone" value={values.phone} onChange={handleChange} />
            {errors.phone && <span>{errors.phone}</span>}
          </label>

          <label>
            Department
            <select name="department" value={values.department} onChange={handleChange}>
              <option value="">Select department</option>
              {departments.map((department) => (
                <option key={department}>{department}</option>
              ))}
            </select>
            {errors.department && <span>{errors.department}</span>}
          </label>

          <label>
            Designation
            <input name="designation" value={values.designation} onChange={handleChange} />
            {errors.designation && <span>{errors.designation}</span>}
          </label>

          <label>
            Salary
            <input name="salary" type="number" value={values.salary} onChange={handleChange} />
            {errors.salary && <span>{errors.salary}</span>}
          </label>

          <label>
            Date of Joining
            <input
              name="dateOfJoining"
              type="date"
              value={values.dateOfJoining}
              onChange={handleChange}
            />
            {errors.dateOfJoining && <span>{errors.dateOfJoining}</span>}
          </label>

          <label>
            Status
            <select name="status" value={values.status} onChange={handleChange}>
              {statuses.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
            {errors.status && <span>{errors.status}</span>}
          </label>

          <div className="form-actions">
            <button className="secondary-action" onClick={onClose} type="button">
              Cancel
            </button>
            <button className="primary-action" disabled={isSaving} type="submit">
              <Save size={18} />
              {isSaving ? 'Saving...' : 'Save Employee'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default EmployeeForm;
