import { Briefcase, CalendarDays, Edit3, Mail, Phone, Trash2 } from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/formatters.js';

function EmployeeCards({ employees, onEdit, onDelete }) {
  return (
    <div className="employee-grid">
      {employees.map((employee) => (
        <article className="employee-card" key={employee._id}>
          <div className="card-topline">
            <div className="avatar">{employee.name.charAt(0).toUpperCase()}</div>
            <span className={`status-pill ${employee.status.replace(/\s/g, '-').toLowerCase()}`}>
              {employee.status}
            </span>
          </div>

          <h3>{employee.name}</h3>
          <p className="employee-id">{employee.employeeId}</p>
          <strong>{employee.designation}</strong>

          <div className="card-details">
            <span>
              <Briefcase size={16} />
              {employee.department}
            </span>
            <span>
              <Mail size={16} />
              {employee.email}
            </span>
            <span>
              <Phone size={16} />
              {employee.phone}
            </span>
            <span>
              <CalendarDays size={16} />
              {formatDate(employee.dateOfJoining)}
            </span>
          </div>

          <div className="card-footer">
            <b>{formatCurrency(employee.salary)}</b>
            <div className="row-actions">
              <button onClick={() => onEdit(employee)} title="Edit" type="button">
                <Edit3 size={16} />
              </button>
              <button onClick={() => onDelete(employee)} title="Delete" type="button">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default EmployeeCards;
