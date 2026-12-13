import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  const [status, setStatus] = React.useState('Checking backend…');
  React.useEffect(() => {
    const controller = new AbortController();
    fetch('/api/health', { signal: controller.signal })
      .then(r => { if (!r.ok) throw new Error('Backend unavailable'); return r.json(); })
      .then(data => setStatus(`Backend connected · API key ${data.api_key_configured ? 'configured' : 'not configured (optional for setup)'}`))
      .catch(error => { if (error.name !== 'AbortError') setStatus('Backend offline. Run npm run dev:api from the repo root.'); });
    return () => controller.abort();
  }, []);
  return <main><p className="label">Development environment</p><h1>Course Workspace</h1><p>A self-hosted workspace for turning your course materials into source-linked lessons and practice.</p><p role="status">{status}</p><hr/><h2>Foundation ready. Features come next.</h2><ul><li>Course uploads and source extraction</li><li>Reviewable outlines and resumable generation</li><li>Source-grounded AI chat</li><li>Rich-text notes with Markdown shortcuts</li></ul><p className="muted">This is a development scaffold, not the completed study app.</p></main>;
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
