import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <div className="page">
      <div className="eyebrow">404</div>
      <h1>Page not found</h1>
      <p className="lead"><Link to="/">Back to the overview</Link></p>
    </div>
  );
}
