"use client";
import { useEffect, useState } from 'react';

export default function Loader() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHide(true), 450);
    const fallback = setTimeout(() => setHide(true), 2500);
    return () => { clearTimeout(timer); clearTimeout(fallback); };
  }, []);

  return (
    <div id="loader" className={hide ? 'hide' : ''}>
      <div className="loader-ring"><span></span><span></span><span></span><span></span></div>
      <div className="loader-word">FAROTY</div>
    </div>
  );
}
