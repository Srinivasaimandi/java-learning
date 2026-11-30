import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useTheme } from '../lib/theme';
import { Sidebar } from './Sidebar';
import { BackupNudge } from './BackupNudge';

const HOME = 'https://srinivasaimandi.github.io/';
const REPO = 'https://github.com/Srinivasaimandi/java-learning';

export function Layout() {
  const { pathname } = useLocation();
  const { toggle } = useTheme();
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setNavOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle('nav-open', navOpen);
  }, [navOpen]);

  return (
    <>
      <header className="topbar">
        <button className="icon-btn menu-btn" aria-label="Toggle menu" aria-expanded={navOpen}
          onClick={() => setNavOpen((o) => !o)}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>

        <div className="crumbs">
          <a className="handle" href={HOME} title="Back to the home page" aria-label="~/srinivasaimandi, back to the home page">
            ~/<span className="handle-name">srinivasaimandi</span>
          </a>
          <span className="crumb-sep" aria-hidden="true">/</span>
          <Link className="brand" to="/">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" width="22" height="22"><rect width="32" height="32" rx="6" fill="currentColor" /><path d="M7 16h18" className="m-a" strokeWidth="3" strokeLinecap="round" /><path d="M16 16h9m-5-5 5 5-5 5" className="m-b" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
            <span className="brand-a">Java Basics</span>
            <span className="brand-arrow">→</span>
            <span className="brand-b">DSA</span>
          </Link>
        </div>

        <div className="topbar-right">
          <NavLink className="top-link" to="/how-it-works">How it works</NavLink>
          <NavLink className="top-link" to="/progress">Progress</NavLink>
          <button className="icon-btn theme-btn" onClick={toggle} aria-label="Toggle dark mode" title="Toggle dark mode">
            <svg className="i-moon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>
            <svg className="i-sun" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          </button>
        </div>
      </header>

      <div className="layout">
        <Sidebar />
        <div className="scrim" onClick={() => setNavOpen(false)} />
        <main>
          <BackupNudge />
          <Outlet />
          <footer className="site-foot">
            <span>Made by <a href={HOME}>~/srinivasaimandi</a></span>
            <span><a href={REPO}>Source on GitHub</a> · Progress is saved in this browser only.</span>
          </footer>
        </main>
      </div>
    </>
  );
}
