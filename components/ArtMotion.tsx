'use client';

import { useEffect } from 'react';

/** Runs each app illustration's looping motion only while it is on screen, so off-screen art costs no frames. */
export default function ArtMotion() {
  useEffect(() => {
    const arts = document.querySelectorAll<SVGElement>('.app-art');
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.toggleAttribute('data-active', e.isIntersecting);
      },
      { rootMargin: '80px' },
    );
    arts.forEach((a) => io.observe(a));
    return () => io.disconnect();
  }, []);
  return null;
}
