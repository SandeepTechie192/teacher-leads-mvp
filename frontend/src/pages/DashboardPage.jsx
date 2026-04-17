import { useEffect, useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';

export default function DashboardPage() {
  const { teacherId } = useParams();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeSubject = searchParams.get('subject') || '';
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [teacher, setTeacher] = useState(null);

  useEffect(() => {
    async function loadLeads() {
      try {
        const query = activeSubject ? `?subject=${encodeURIComponent(activeSubject)}` : '';
        const response = await fetch(`/api/leads/${teacherId}${query}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Failed to load leads');
        }

        setLeads(data.leads || []);
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setLoading(false);
      }
    }

    async function fetchTeacher() {
      try {
        const response = await fetch(`/api/teacher-by-id/${teacherId}`);
        const data = await response.json();
        if (response.ok) {
          setTeacher(data.teacher);
        }
      } catch {
        // Silent fail, not critical
      }
    }

    loadLeads();
    fetchTeacher();
  }, [teacherId, activeSubject]);

  const currentTitle = activeSubject ? `${activeSubject.toUpperCase()} leads` : 'All leads';

  function downloadCSV() {
    if (leads.length === 0) {
      alert('No leads to export');
      return;
    }

    const headers = ['Name', 'Phone', 'Subject', 'Time'];
    const rows = leads.map((lead) => [
      lead.name,
      lead.phone,
      lead.subject,
      new Date(lead.createdAt).toLocaleString()
    ]);

    let csv = headers.join(',') + '\n';
    rows.forEach((row) => {
      csv += row.map((cell) => `"${cell}"`).join(',') + '\n';
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `leads-${teacher?.name || teacherId}-${activeSubject || 'all'}-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);
  }

  function showAllLeads() {
    setSearchParams({});
  }

  return (
    <main className="shell dashboard-shell">
      <section className="panel">
        <p className="eyebrow">Teacher Dashboard</p>
        <h1>Leads for {teacher?.name || 'Teacher'}</h1>
        <p className="muted">{currentTitle} • {leads.length} leads collected</p>

        {teacher?.subjects?.length > 0 ? (
          <div className="subject-filter-row">
            <button className={`subject-filter ${!activeSubject ? 'active' : ''}`} onClick={showAllLeads}>
              All
            </button>
            {teacher.subjects.map((subject) => (
              <button
                key={subject}
                className={`subject-filter ${activeSubject === subject ? 'active' : ''}`}
                onClick={() => setSearchParams({ subject })}
              >
                {subject}
              </button>
            ))}
          </div>
        ) : null}

        {loading ? <p>Loading leads...</p> : null}
        {error ? <p className="error-text">{error}</p> : null}

        {!loading && !error ? (
          leads.length > 0 ? (
            <>
              <div className="export-section">
                <button className="btn-export" onClick={downloadCSV}>
                  ↓ Export to CSV
                </button>
                <button className="btn-back" onClick={() => navigate('/admin')}>
                  ← Back to Teachers
                </button>
              </div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Phone</th>
                      <th>Subject</th>
                      <th>Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead) => (
                      <tr key={lead._id}>
                        <td>{lead.name}</td>
                        <td>{lead.phone}</td>
                        <td>{lead.subject}</td>
                        <td>{new Date(lead.createdAt).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <>
              <p>No leads yet.</p>
              <button className="btn-back" onClick={() => navigate('/admin')}>
                ← Back to Teachers
              </button>
            </>
          )
        ) : null}
      </section>
    </main>
  );
}