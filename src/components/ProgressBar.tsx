export function ProgressBar({ done, total, label }: { done: number; total: number; label?: string }) {
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  return (
    <div className="bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}
      aria-label={label ?? 'Progress'}>
      <div className="bar-track"><i style={{ width: `${pct}%` }} /></div>
      <span className="bar-text">{done}/{total}</span>
    </div>
  );
}
