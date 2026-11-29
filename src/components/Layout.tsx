import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

export function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      <header className="site-header">
        <div className="wrap header-inner">
          <NavLink to="/" className="brand">☕ Java: Basics to DSA</NavLink>
          <nav>
            <NavLink to="/" end>Roadmap</NavLink>
            <NavLink to="/how-it-works">How it works</NavLink>
            <NavLink to="/progress">Progress</NavLink>
          </nav>
        </div>
      </header>
      <main className="wrap"><Outlet /></main>
      <footer className="wrap site-footer">
        Based on <em>Java: The Complete Reference, 13th Ed.</em> Progress is saved in this browser only.
      </footer>
    </>
  );
}
