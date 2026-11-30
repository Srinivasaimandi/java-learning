import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { phases } from '../lib/content';
import { importProgress, resetProgress } from '../lib/progress';
import { downloadBackup, useBackupStatus, usePersistentStorage } from '../lib/backup';
import { ago } from '../components/BackupNudge';
import { ProgressBar } from '../components/ProgressBar';
import { useStats } from '../lib/useStats';
import { useNotes } from '../lib/notes';

export function ProgressPage() {
  const { overall, phaseWeeks } = useStats();
  const notes = useNotes();
  const fileInput = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState('');

  const backup = useBackupStatus();
  const persistence = usePersistentStorage(backup.items > 0);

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
        <div className="stat-card"><span className="label">Concepts read</span><ProgressBar {...overall.read} /></div>
        <div className="stat-card"><span className="label">Quiz questions right</span><ProgressBar {...overall.quiz} /></div>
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
      <p className="section-sub">Progress and notes are stored in this browser only. Export them to move to another device or keep a backup. You have {notes.count} {notes.count === 1 ? 'note' : 'notes'} saved; the export includes them.</p>
      <div className="btn-row">
        <button className="btn btn-primary" onClick={() => downloadBackup()}>Export JSON</button>
        <button className="btn" onClick={() => fileInput.current?.click()}>Import JSON</button>
        <input ref={fileInput} type="file" accept="application/json" hidden
          onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
        <button className="btn btn-danger" onClick={() => {
          if (confirm('Clear all progress in this browser? Your notes are kept. This cannot be undone.')) {
            resetProgress();
            setMessage('Progress cleared. Your notes are still here.');
          }
        }}>Reset</button>
      </div>
      <ul className="backup-facts">
        <li>Last export: <b>{backup.lastExport ? ago(backup.lastExport) : 'never'}</b></li>
        <li>Browser storage: <b>{persistence === 'persistent' ? 'persistent' : persistence === 'unsupported' ? 'not reported by this browser' : 'best effort'}</b>
          {persistence === 'best-effort' && ' (the browser may clear it when disk space runs low, so export regularly)'}
          {persistence === 'persistent' && ' (the browser won\'t clear it on its own, but clearing site data still would)'}</li>
      </ul>
      {message && <p role="status" className="section-sub" style={{ marginTop: 12 }}>{message}</p>}
    </div>
  );
}
