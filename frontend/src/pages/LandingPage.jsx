import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const initialForm = {
  name: '',
  phone: ''
};

export default function LandingPage() {
  const { slug, subject } = useParams();
  const navigate = useNavigate();
  const [teacher, setTeacher] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [showWhatsAppChoice, setShowWhatsAppChoice] = useState(false);
  const [whatsappPhone, setWhatsappPhone] = useState('');
  const normalizedSubject = String(subject || '').trim().toLowerCase();

  useEffect(() => {
    async function loadTeacher() {
      try {
        const response = await fetch(`/api/teacher/${slug}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Teacher not found');
        }

        const teacherData = data.teacher;
        const teacherSubjects = (teacherData.subjects || []).map((item) => item.toLowerCase());

        if (!normalizedSubject) {
          const defaultSubject = teacherSubjects[0];

          if (!defaultSubject) {
            throw new Error('This teacher has no subjects configured');
          }

          navigate(`/t/${slug}/${defaultSubject}`, { replace: true });
          return;
        }

        if (!teacherSubjects.includes(normalizedSubject)) {
          throw new Error('This subject link is not configured for this teacher');
        }

        setTeacher(teacherData);
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setLoading(false);
      }
    }

    loadTeacher();
  }, [slug, normalizedSubject, navigate]);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          teacherId: teacher._id,
          subject: normalizedSubject
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to save lead');
      }

      const whatsappMessage = encodeURIComponent(
        `Hi I just filled the ${normalizedSubject} form for ${teacher.name}`
      );
      const cleanPhone = String(teacher.whatsapp || '').replace(/\D/g, '');

      if (!cleanPhone) {
        throw new Error('Teacher WhatsApp number is missing');
      }

      setWhatsappPhone(`phone=${cleanPhone}&text=${whatsappMessage}`);
      setShowWhatsAppChoice(true);
      setSubmitting(false);
    } catch (submitError) {
      setError(submitError.message);
      setSubmitting(false);
    }
  }

  function openWhatsAppApp() {
    window.location.href = `whatsapp://send?${whatsappPhone}`;
  }

  function openWhatsAppBrowser() {
    window.open(`https://web.whatsapp.com/send?${whatsappPhone}`, '_blank', 'noopener,noreferrer');
  }

  if (loading) {
    return (
      <main className="shell centered">
        <div className="panel">Loading teacher...</div>
      </main>
    );
  }

  if (error && !teacher) {
    return (
      <main className="shell centered">
        <div className="panel">
          <h1>Teacher not found</h1>
          <p className="muted">{error}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="shell landing-shell">
      <section className="panel landing-panel">
        <p className="eyebrow">{teacher.name}</p>
        <h1>{normalizedSubject.toUpperCase()} enquiry form</h1>
        <p className="muted">Fill the form and you will be redirected to WhatsApp after your lead is saved.</p>
        <p className="subject-pill">Subject: {normalizedSubject}</p>

        <form className="form" onSubmit={handleSubmit}>
          <label>
            Name
            <input
              type="text"
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              placeholder="Rahul"
              required
            />
          </label>

          <label>
            Phone
            <input
              type="tel"
              value={form.phone}
              onChange={(event) => setForm({ ...form, phone: event.target.value })}
              placeholder="98XXXXXX"
              required
            />
          </label>

          {error ? <p className="error-text">{error}</p> : null}

          <button type="submit" disabled={submitting}>
            {submitting ? 'Saving...' : 'Submit and Continue'}
          </button>
        </form>

        {showWhatsAppChoice ? (
          <div className="choice-backdrop">
            <div className="choice-modal">
              <h2>Open WhatsApp with</h2>
              <p className="muted">Choose the app if you want the installed WhatsApp app, or browser if you want WhatsApp Web.</p>
              <div className="choice-actions">
                <button type="button" className="btn-primary" onClick={openWhatsAppApp}>
                  Open App
                </button>
                <button type="button" className="btn-back" onClick={openWhatsAppBrowser}>
                  Open Browser
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </section>
    </main>
  );
}