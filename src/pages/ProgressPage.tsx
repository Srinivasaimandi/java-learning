import { useRef, useState } from 'react';
import { exportProgress, importProgress, resetProgress } from '../lib/progress';
import { ProgressBar } from '../components/ProgressBar';
import { useStats } from '../lib/useStats';

export function ProgressPage() {
  const { overall } = useStats();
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
    <>
      <h1>Progress</h1>
      <div className="stat-grid">
        <div className="stat"><span className="label">Weeks completed</span><ProgressBar {...overall.weeks} /></div>
        <div className="stat"><span className="label">Exercises and problems</span><ProgressBar {...overall.items} /></div>
        <div className="stat"><span className="label">Checkpoints</span><ProgressBar {...overall.checkpoints} /></div>
      </div>

      <section>
        <h2>Back up your progress</h2>
        <p>Progress is stored in this browser only. Export it to move it to another device or keep a backup.</p>
        <div className="button-row">
          <button className="button" onClick={download}>Export JSON</button>
          <button className="button secondary" onClick={() => fileInput.current?.click()}>Import JSON</button>
          <input ref={fileInput} type="file" accept="application/json" hidden
            onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
          <button className="button danger" onClick={() => {
            if (confirm('Clear all progress in this browser? This cannot be undone.')) {
              resetProgress();
              setMessage('Progress cleared.');
            }
          }}>Reset</button>
        </div>
        {message && <p role="status">{message}</p>}
      </section>
    </>
  );
}
