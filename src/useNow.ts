import { useEffect, useState } from 'react';

/** The current time, refreshed ten times a second so that countdowns move. */
export function useNow(): number {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 100);
    return () => clearInterval(interval);
  }, []);

  return now;
}
