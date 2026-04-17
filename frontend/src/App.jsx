import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import AdminDashboard from './pages/AdminDashboard';

function Home() {
  return (
    <main className="shell centered">
      <div className="panel hero-panel">
        <p className="eyebrow">Teacher Leads </p>
        <h1>Teacher Lead Collection System</h1>
        <a href="/admin" style={{ marginTop: '20px', display: 'inline-block' }}>
          <button style={{ padding: '12px 24px', fontSize: '1rem', border: 'none', borderRadius: '12px', background: 'linear-gradient(135deg, #174d4a, #103836)', color: 'white', fontWeight: '600', cursor: 'pointer' }}>
            → Go to Admin Dashboard
          </button>
        </a>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/t/:slug" element={<LandingPage />} />
      <Route path="/t/:slug/:subject" element={<LandingPage />} />
      <Route path="/teacher-leads/:teacherId" element={<DashboardPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}