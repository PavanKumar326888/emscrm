import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  getEnquiries,
  deleteEnquiry,
  exportEnquiries,
  importEnquiries,
  getEnquiriesSummary,
} from '../utils/enquiryStorage';

export default function Dashboard() {
  const [enquiries, setEnquiries] = useState([]);
  const [filteredEnquiries, setFilteredEnquiries] = useState([]);
  const [summary, setSummary] = useState({ total: 0, today: 0, thisMonth: 0 });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDate, setFilterDate] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    loadEnquiries();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [enquiries, searchTerm, filterDate, sortBy]);

  const loadEnquiries = () => {
    const data = getEnquiries();
    setEnquiries(data);
    setSummary(getEnquiriesSummary());
  };

  const applyFilters = () => {
    let filtered = [...enquiries];

    if (searchTerm) {
      filtered = filtered.filter(
        (e) =>
          e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          e.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterDate) {
      filtered = filtered.filter((e) => e.date === filterDate);
    }

    if (sortBy === 'newest') {
      filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortBy === 'oldest') {
      filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortBy === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    setFilteredEnquiries(filtered);
  };

  const handleDelete = (id) => {
    if (
      window.confirm(
        'Are you sure you want to delete this enquiry? This action cannot be undone.'
      )
    ) {
      deleteEnquiry(id);
      loadEnquiries();
    }
  };

  const handleExport = () => {
    exportEnquiries();
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (file) {
      importEnquiries(file)
        .then(() => {
          alert('Enquiries imported successfully!');
          loadEnquiries();
        })
        .catch((error) => {
          alert('Error importing enquiries: ' + error.message);
        });
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const inputClass =
    'py-2.5 px-3 border border-input-border rounded text-sm font-[inherit] transition-colors focus:outline-none focus:border-accent focus:ring-[3px] focus:ring-accent/10';

  return (
    <div className="min-h-screen bg-bg-app py-8 px-5">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-6">
          <div className="bg-white rounded-lg p-5 shadow-md flex items-center gap-5 hover:shadow-lg hover:-translate-y-0.5 transition-all">
            <div className="text-[40px] min-w-[60px] text-center">📊</div>
            <div className="flex-1">
              <p className="m-0 text-text-muted text-xs font-semibold uppercase tracking-wider">Total Enquiries</p>
              <p className="mt-2 text-primary text-[32px] font-bold">{summary.total}</p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-5 shadow-md flex items-center gap-5 hover:shadow-lg hover:-translate-y-0.5 transition-all">
            <div className="text-[40px] min-w-[60px] text-center">📅</div>
            <div className="flex-1">
              <p className="m-0 text-text-muted text-xs font-semibold uppercase tracking-wider">Today</p>
              <p className="mt-2 text-primary text-[32px] font-bold">{summary.today}</p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-5 shadow-md flex items-center gap-5 hover:shadow-lg hover:-translate-y-0.5 transition-all">
            <div className="text-[40px] min-w-[60px] text-center">📈</div>
            <div className="flex-1">
              <p className="m-0 text-text-muted text-xs font-semibold uppercase tracking-wider">This Month</p>
              <p className="mt-2 text-primary text-[32px] font-bold">{summary.thisMonth}</p>
            </div>
          </div>
        </div>

        {/* Controls Section */}
        <div className="bg-white rounded-lg p-5 shadow-md grid grid-cols-1 md:grid-cols-2 min-[1201px]:grid-cols-[1fr_1fr_1fr_auto] gap-5 items-end">
          <div className="flex flex-col gap-2">
            <label className="font-semibold text-primary text-sm">Search</label>
            <input
              type="text"
              placeholder="Search by name or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-semibold text-primary text-sm">Filter by Date</label>
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-semibold text-primary text-sm">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={inputClass}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="name">By Name (A-Z)</option>
            </select>
          </div>

          {filterDate && (
            <button
              onClick={() => setFilterDate('')}
              className="py-2 px-3 bg-border-light border border-input-border rounded cursor-pointer text-xs hover:bg-input-border hover:text-white transition-all"
            >
              Clear Filters
            </button>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2.5 flex-wrap">
          <Link
            to="/intake"
            className="py-2.5 px-4 bg-accent text-white border-none rounded cursor-pointer font-semibold text-sm no-underline inline-flex items-center gap-1.5 hover:bg-[#2980b9] hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(52,152,219,0.3)] transition-all"
          >
            + New Enquiry
          </Link>
          <button
            onClick={handleExport}
            className="py-2.5 px-4 bg-success text-white border-none rounded cursor-pointer font-semibold text-sm inline-flex items-center gap-1.5 hover:bg-[#229954] transition-all"
          >
            📥 Export
          </button>
          <label className="py-2.5 px-4 bg-success text-white border-none rounded cursor-pointer font-semibold text-sm inline-flex items-center gap-1.5 hover:bg-[#229954] transition-all">
            📤 Import
            <input
              type="file"
              accept=".json"
              onChange={handleImport}
            />
          </label>
        </div>

        {/* Enquiries List/Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {filteredEnquiries.length === 0 ? (
            <div className="py-16 px-5 text-center">
              <p className="text-[60px] mb-5 block">📭</p>
              <p className="text-text-muted text-base mb-5">
                {enquiries.length === 0
                  ? 'No enquiries yet. Create your first enquiry!'
                  : 'No enquiries match your filters.'}
              </p>
              {enquiries.length === 0 && (
                <Link
                  to="/intake"
                  className="inline-block py-2.5 px-5 bg-accent text-white no-underline rounded font-semibold hover:bg-[#2980b9] hover:-translate-y-0.5 transition-all"
                >
                  Create New Enquiry
                </Link>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-bg-app border-b-2 border-border-light">
                    <th className="p-4 text-left font-semibold text-primary text-[13px] uppercase tracking-wider">Name</th>
                    <th className="p-4 text-left font-semibold text-primary text-[13px] uppercase tracking-wider hidden md:table-cell">Description</th>
                    <th className="p-4 text-left font-semibold text-primary text-[13px] uppercase tracking-wider">Date</th>
                    <th className="p-4 text-left font-semibold text-primary text-[13px] uppercase tracking-wider hidden md:table-cell">Notes</th>
                    <th className="p-4 text-left font-semibold text-primary text-[13px] uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEnquiries.map((enquiry) => (
                    <tr key={enquiry.id} className="hover:bg-gray-50">
                      <td className="p-4 border-b border-border-light text-sm font-semibold text-primary">
                        {enquiry.name}
                      </td>
                      <td className="p-4 border-b border-border-light text-sm text-text-muted max-w-[200px] overflow-hidden text-ellipsis whitespace-nowrap hidden md:table-cell">
                        {enquiry.description.substring(0, 50)}
                        {enquiry.description.length > 50 ? '...' : ''}
                      </td>
                      <td className="p-4 border-b border-border-light text-sm text-secondary">
                        {formatDate(enquiry.date)}
                      </td>
                      <td className="p-4 border-b border-border-light text-sm text-text-muted max-w-[200px] overflow-hidden text-ellipsis whitespace-nowrap hidden md:table-cell">
                        {enquiry.notes
                          ? enquiry.notes.substring(0, 30) + '...'
                          : '-'}
                      </td>
                      <td className="p-4 border-b border-border-light text-sm">
                        <div className="flex gap-2 justify-center">
                          <button
                            className="bg-transparent border-none text-lg cursor-pointer py-1 px-2 rounded hover:bg-border-light hover:scale-120 transition-all"
                            title="View Details"
                            onClick={() => alert(enquiry.description)}
                          >
                            👁️
                          </button>
                          <button
                            className="bg-transparent border-none text-lg cursor-pointer py-1 px-2 rounded hover:bg-danger/10 hover:scale-120 hover:text-danger transition-all"
                            title="Delete"
                            onClick={() => handleDelete(enquiry.id)}
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Results Count */}
        {filteredEnquiries.length > 0 && (
          <div className="py-4 px-5 bg-bg-app text-[13px] text-text-muted text-right rounded-b-lg">
            Showing {filteredEnquiries.length} of {enquiries.length} enquiries
          </div>
        )}
      </div>
    </div>
  );
}
