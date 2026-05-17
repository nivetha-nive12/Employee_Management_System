import { Grid2X2, List, Plus, Search } from 'lucide-react';

function Toolbar({
  search,
  department,
  status,
  departments,
  viewMode,
  onSearch,
  onDepartment,
  onStatus,
  onViewMode,
  onAdd
}) {
  return (
    <section className="toolbar">
      <div className="search-box">
        <Search size={18} />
        <input
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          placeholder="Search employees..."
        />
      </div>

      <select value={department} onChange={(event) => onDepartment(event.target.value)}>
        <option>All</option>
        {departments.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>

      <select value={status} onChange={(event) => onStatus(event.target.value)}>
        <option>All</option>
        <option>Active</option>
        <option>On Leave</option>
        <option>Inactive</option>
      </select>

      <div className="view-toggle">
        <button
          className={viewMode === 'table' ? 'active' : ''}
          onClick={() => onViewMode('table')}
          title="Table view"
          type="button"
        >
          <List size={18} />
        </button>
        <button
          className={viewMode === 'cards' ? 'active' : ''}
          onClick={() => onViewMode('cards')}
          title="Card view"
          type="button"
        >
          <Grid2X2 size={18} />
        </button>
      </div>

      <button className="primary-action" onClick={onAdd} type="button">
        <Plus size={18} />
        Add Employee
      </button>
    </section>
  );
}

export default Toolbar;
