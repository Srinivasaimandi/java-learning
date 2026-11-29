import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { phases } from '../lib/content';
import { exportProgress, importProgress, resetProgress } from '../lib/progress';
import { ProgressBar } from '../components/ProgressBar';
import { useStats } from '../lib/useStats';

export function ProgressPage() {
  const { overall, phaseWeeks } = useStats();
  const fileInput = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState('');

  const download = () => {
    const blob = new Blob([exportProgress()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `java-learning-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const upload = async (file: File) => {
    try {
      importProgress(await file.text());
      setMessage('Progress imported.');
    } catch (e) {
      setMessage(`Couldn't import that file: ${(e as Error).message}`);
    }
  };

  return (
    <div className="page">
      <div className="eyebrow">You</div>
      <h1>Progress</h1>
      <div className="stat-cards">
        <div className="stat-card"><span className="label">Weeks completed</span><ProgressBar {...overall.weeks} /></div>
        <div className="stat-card"><span className="label">Exercises & problems</span><ProgressBar {...overall.items} /></div>
        <div className="stat-card"><span className="label">Checkpoints</span><ProgressBar {...overall.checkpoints} /></div>
      </div>

      <h2>By phase</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Phase</th><th style={{ width: '45%' }}>Weeks completed</th></tr></thead>
          <tbody>
            {phases.map((p) => (
              <tr key={p.id}>
                <td><Link to={`/phase/${p.id}`}>{p.id}. {p.title}</Link></td>
                <td><ProgressBar {...phaseWeeks(p)} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Back up your progress</h2>
      <p className="section-sub">Progress is stored in this browser only. Export it to move it to another device or keep a backup.</p>
      <div className="btn-row">
        <button className="btn btn-primary" onClick={download}>Export JSON</button>
        <button className="btn" onClick={() => fileInput.current?.click()}>Import JSON</button>
        <input ref={fileInput} type="file" accept="application/json" hidden
          onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
        <button className="btn btn-danger" onClick={() => {
          if (confirm('Clear all progress in this browser? This cannot be undone.')) {
            resetProgress();
            setMessage('Progress cleared.');
          }
        }}>Reset</button>
      </div>
      {message && <p role="status" className="section-sub" style={{ marginTop: 12 }}>{message}</p>}
    </div>
  );
}
