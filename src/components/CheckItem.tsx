import { useProgress } from '../lib/progress';
import { Inline } from './Inline';

export function CheckItem({ id, title, tag }: { id: string; title: string; tag?: string }) {
  const { isDone, toggle } = useProgress();
  const done = isDone(id);
  return (
    <li className={`check ${done ? 'is-done' : ''}`}>
      <label>
        <input type="checkbox" checked={done} onChange={() => toggle(id)} />
        <span><Inline text={title} /></span>
        {tag && <span className="tag">{tag}</span>}
      </label>
    </li>
  );
}
