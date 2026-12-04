import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ClinicDashboardApp } from './components/dashboard/ClinicDashboardApp.tsx';
import './index.css';

function Root() {
  const [isAppRoute, setIsAppRoute] = useState(() =>
    window.location.hash.startsWith('#/app')
  );

  useEffect(() => {
    const handleHashChange = () => {
      setIsAppRoute(window.location.hash.startsWith('#/app'));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return isAppRoute ? <ClinicDashboardApp /> : <App />;
}

createRoot(document.getElementById('root')!).render(<Root />);
