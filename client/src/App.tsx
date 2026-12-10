import { useEffect, useState } from 'react';
import type { HealthResponse } from '@app/shared';

// Backbone placeholder: proves the client, the server and the database are connected.
// C replaces this with the real routes and screens in feature/ui-shell.
export function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/health')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then(setHealth)
      .catch((e: Error) => setError(e.message));
  }, []);

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: 24 }}>
      <h1>How to Use AI?</h1>
      {health && <p>Server is up. Users in the database: {health.users}</p>}
      {error && <p>Server not reachable: {error}</p>}
      {!health && !error && <p>Checking the server…</p>}
    </main>
  );
}
