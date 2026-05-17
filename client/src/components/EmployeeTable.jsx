import { ArrowDownUp, Edit3, Trash2 } from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/formatters.js';

const columns = [
  ['employeeId', 'Employee ID'],
  ['name', 'Name'],
  ['department', 'Department'],
  ['designation', 'Designation'],
  ['salary', 'Salary'],
  ['dateOfJoining', 'Joined'],
  ['status', 'Status']
];

function EmployeeTable({ employees, sortBy, sortOrder, onSort, onEdit, onDelete }) {
  return (
    <div className="table-shell">
      <table>
        <thead>
          <tr>
            {columns.map(([key, label]) => (
              <th key={key}>
                <button onClick={() => onSort(key)} type="button">
                  {label}
                  <ArrowDownUp size={14} className={sortBy === key ? sortOrder : ''} />
                </button>
              </th>
            ))}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee._id}>
              <td>{employee.employeeId}</td>
              <td>
                <strong>{employee.name}</strong>
                <small>{employee.email}</small>
              </td>
              <td>{employee.department}</td>
              <td>{employee.designation}</td>
              <td>{formatCurrency(employee.salary)}</td>
              <td>{formatDate(employee.dateOfJoining)}</td>
              <td>
                <span className={`status-pill ${employee.status.replace(/\s/g, '-').toLowerCase()}`}>
                  {employee.status}
                </span>
              </td>
              <td>
                <div className="row-actions">
                  <button onClick={() => onEdit(employee)} title="Edit" type="button">
                    <Edit3 size={16} />
                  </button>
                  <button onClick={() => onDelete(employee)} title="Delete" type="button">
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeTable;
