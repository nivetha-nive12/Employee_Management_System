import { AlertTriangle } from 'lucide-react';

function ConfirmDialog({ employee, onCancel, onConfirm, isDeleting }) {
  if (!employee) return null;

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="confirm-panel" aria-modal="true" role="dialog">
        <div className="danger-icon">
          <AlertTriangle size={24} />
        </div>
        <h2>Delete employee?</h2>
        <p>
          This will permanently remove <strong>{employee.name}</strong> from the system.
        </p>
        <div className="form-actions">
          <button className="secondary-action" onClick={onCancel} type="button">
            Cancel
          </button>
          <button className="danger-action" disabled={isDeleting} onClick={onConfirm} type="button">
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </section>
    </div>
  );
}

export default ConfirmDialog;
