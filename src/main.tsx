import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createHashRouter, RouterProvider } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Roadmap } from './pages/Roadmap';
import { PhasePage } from './pages/PhasePage';
import { WeekPage } from './pages/WeekPage';
import { HowItWorks } from './pages/HowItWorks';
import { ProgressPage } from './pages/ProgressPage';
import { NotFound } from './pages/NotFound';
import './styles.css';

// Hash routing so deep links survive a refresh on GitHub Pages.
const router = createHashRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <Roadmap /> },
      { path: 'phase/:id', element: <PhasePage /> },
      { path: 'week/:n', element: <WeekPage /> },
      { path: 'how-it-works', element: <HowItWorks /> },
      { path: 'progress', element: <ProgressPage /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
