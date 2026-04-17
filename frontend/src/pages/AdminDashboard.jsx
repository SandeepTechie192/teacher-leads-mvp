import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    async function loadTeachers() {
      try {
        const response = await fetch('/api/teachers');
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Failed to load teachers');
        }

        setTeachers(data.teachers || []);
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setLoading(false);
      }
    }

    loadTeachers();
  }, []);

  function handleTeacherClick(teacherId) {
    navigate(`/teacher-leads/${teacherId}`);
  }

  return (
    <main className="shell admin-shell">
      <section className="panel admin-panel">
        <p className="eyebrow">Admin Dashboard</p>
        <h1>All Teachers</h1>
        <p className="muted">Click on a teacher to view their leads</p>

        {loading ? <p>Loading teachers...</p> : null}
        {error ? <p className="error-text">{error}</p> : null}

        {!loading && !error ? (
          teachers.length > 0 ? (
            <div className="teacher-grid">
              {teachers.map((teacher) => (
                <div
                  key={teacher._id}
                  className="teacher-card"
                >
                  <div className="card-header">
                    <h3>{teacher.name}</h3>
                  </div>
                  <div className="card-body">
                    <p><strong>Slug:</strong> {teacher.slug}</p>
                    {/* <p><strong>All Leads:</strong> /teacher-leads/{teacher._id}</p> */}
                    <p><strong>WhatsApp:</strong> {teacher.whatsapp}</p>
                    <div className="subject-links">
                      {(teacher.subjects || []).map((subject) => (
                        <a
                          key={subject}
                          className="subject-link"
                          href={`/t/${teacher.slug}/${subject}`}
                          onClick={(event) => event.stopPropagation()}
                        >
                          /t/{teacher.slug}/{subject}
                        </a>
                      ))}
                    </div>
                  </div>
                  <div className="card-footer">
                    <button className="btn-primary" onClick={() => handleTeacherClick(teacher._id)}>
                      View All Leads →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p>No teachers found.</p>
          )
        ) : null}
      </section>
    </main>
  );
}
