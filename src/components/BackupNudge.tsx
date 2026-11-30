import { downloadBackup, snoozeReminder, useBackupStatus, usePersistentStorage } from '../lib/backup';

const DAY = 24 * 60 * 60 * 1000;

export function ago(then: number, now = Date.now()) {
  const days = Math.floor((now - then) / DAY);
  return days <= 0 ? 'today' : days === 1 ? 'yesterday' : `${days} days ago`;
}

/** Site-wide reminder to export, shown only when there's real progress at risk. */
export function BackupNudge() {
  const { remind, items, lastExport } = useBackupStatus();
  // Ask for persistent storage once there's something worth keeping.
  usePersistentStorage(items > 0);
  if (!remind) return null;
  return (
    <div className="page">
      <div className="callout warn nudge" role="status">
        <span className="callout-icon">!</span>
        <span className="callout-title">Back up your progress</span>
        <div className="callout-body">
          <p>
            You have {items} ticks and notes saved, and they live only in this browser. Clearing site data or switching
            devices would lose them. {lastExport ? `Your last backup was ${ago(lastExport)}.` : "You haven't exported a backup yet."}
          </p>
          <div className="btn-row">
            <button className="btn btn-primary" onClick={() => downloadBackup()}>Export now</button>
            <button className="btn" onClick={() => snoozeReminder()}>Remind me in a week</button>
          </div>
        </div>
      </div>
    </div>
  );
}
