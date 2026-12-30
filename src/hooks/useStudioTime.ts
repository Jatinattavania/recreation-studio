import { useEffect, useState } from 'react';

const FORMAT = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' });

/** The studio's local time (India), ticking each minute. */
export function useStudioTime() {
  const [time, setTime] = useState(() => FORMAT.format(new Date()));
  useEffect(() => {
    const id = setInterval(() => setTime(FORMAT.format(new Date())), 15000);
    return () => clearInterval(id);
  }, []);
  return time;
}
