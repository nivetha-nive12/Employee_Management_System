import { useCallback, useEffect, useMemo, useState } from 'react';
import { Banknote, BriefcaseBusiness, Clock3, UsersRound } from 'lucide-react';
import {
  createEmployee,
  deleteEmployee,
  fetchEmployees,
  fetchEmployeeStats,
  updateEmployee
} from './api/employeeApi.js';
import ConfirmDialog from './components/ConfirmDialog.jsx';
import EmployeeCards from './components/EmployeeCards.jsx';
import EmployeeForm from './components/EmployeeForm.jsx';
import EmployeeTable from './components/EmployeeTable.jsx';
import StatCard from './components/StatCard.jsx';
import Toolbar from './components/Toolbar.jsx';
import { departments as defaultDepartments } from './data/options.js';
import { formatCurrency } from './utils/formatters.js';

function App() {
  const [employees, setEmployees] = useState([]);
  const [stats, setStats] = useState({
    totalEmployees: 0,
    activeEmployees: 0,
    onLeaveEmployees: 0,
    totalPayroll: 0,
    departments: []
  });
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All');
  const [status, setStatus] = useState('All');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [viewMode, setViewMode] = useState('table');
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadEmployees = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const [employeeData, statData] = await Promise.all([
        fetchEmployees({ search, department, status, sortBy, sortOrder }),
        fetchEmployeeStats()
      ]);
      setEmployees(employeeData);
      setStats(statData);
    } catch (apiError) {
      setError(apiError.response?.data?.message || 'Unable to load employees');
    } finally {
      setIsLoading(false);
    }
  }, [department, search, sortBy, sortOrder, status]);

  useEffect(() => {
    const timeoutId = window.setTimeout(loadEmployees, 250);
    return () => window.clearTimeout(timeoutId);
  }, [loadEmployees]);

  const departmentOptions = useMemo(() => {
    const combined = new Set([...defaultDepartments, ...(stats.departments || [])]);
    return [...combined].sort();
  }, [stats.departments]);

  function handleSort(field) {
    if (sortBy === field) {
      setSortOrder((current) => (current === 'asc' ? 'desc' : 'asc'));
      return;
    }

    setSortBy(field);
    setSortOrder('asc');
  }

  function openAddForm() {
    setEditingEmployee(null);
    setIsFormOpen(true);
  }

  function openEditForm(employee) {
    setEditingEmployee(employee);
    setIsFormOpen(true);
  }

  async function handleSubmit(payload) {
    setIsSaving(true);
    setError('');
    setMessage('');

    try {
      if (editingEmployee) {
        await updateEmployee(editingEmployee._id, payload);
        setMessage('Employee updated successfully');
      } else {
        await createEmployee(payload);
        setMessage('Employee added successfully');
      }

      setIsFormOpen(false);
      setEditingEmployee(null);
      await loadEmployees();
    } catch (apiError) {
      setError(apiError.response?.data?.message || 'Unable to save employee');
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;

    setIsDeleting(true);
    setError('');
    setMessage('');

    try {
      await deleteEmployee(deleteTarget._id);
      setEmployees((current) => current.filter((employee) => employee._id !== deleteTarget._id));
      setMessage('Employee deleted successfully');
      setDeleteTarget(null);
      await loadEmployees();
    } catch (apiError) {
      setError(apiError.response?.data?.message || 'Unable to delete employee');
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">Employee Management System</p>
          <h1>Manage people, payroll, and records from one workspace.</h1>
        </div>
      </section>

      <section className="stats-grid">
        <StatCard icon={UsersRound} label="Total Employees" value={stats.totalEmployees} tone="teal" />
        <StatCard icon={BriefcaseBusiness} label="Active Staff" value={stats.activeEmployees} tone="indigo" />
        <StatCard icon={Clock3} label="On Leave" value={stats.onLeaveEmployees} tone="amber" />
        <StatCard icon={Banknote} label="Total Payroll" value={formatCurrency(stats.totalPayroll)} tone="rose" />
      </section>

      {(message || error) && (
        <div className={error ? 'alert error' : 'alert success'}>{error || message}</div>
      )}

      <Toolbar
        search={search}
        department={department}
        status={status}
        departments={departmentOptions}
        viewMode={viewMode}
        onSearch={setSearch}
        onDepartment={setDepartment}
        onStatus={setStatus}
        onViewMode={setViewMode}
        onAdd={openAddForm}
      />

      <section className="content-panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Directory</p>
            <h2>Employee Records</h2>
          </div>
          <span>{employees.length} results</span>
        </div>

        {isLoading ? (
          <div className="empty-state">Loading employee records...</div>
        ) : employees.length === 0 ? (
          <div className="empty-state">No employee records found.</div>
        ) : viewMode === 'table' ? (
          <EmployeeTable
            employees={employees}
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSort={handleSort}
            onEdit={openEditForm}
            onDelete={setDeleteTarget}
          />
        ) : (
          <EmployeeCards employees={employees} onEdit={openEditForm} onDelete={setDeleteTarget} />
        )}
      </section>

      {isFormOpen && (
        <EmployeeForm
          employee={editingEmployee}
          isSaving={isSaving}
          onClose={() => setIsFormOpen(false)}
          onSubmit={handleSubmit}
        />
      )}

      <ConfirmDialog
        employee={deleteTarget}
        isDeleting={isDeleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </main>
  );
}

export default App;
