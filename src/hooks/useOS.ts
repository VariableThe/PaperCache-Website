import { useState } from 'react';

export type OS = 'mac' | 'windows' | 'linux' | 'unknown';

export function useOS(): OS {
  const [os] = useState<OS>(() => {
    if (typeof navigator === 'undefined') return 'unknown';
    const ua = navigator.userAgent;
    // Phones and tablets cannot run the desktop builds. iPadOS Safari sends a
    // Mac user agent by default, so tell it apart by its touch support.
    if (/iPhone|iPad|iPod|Android/i.test(ua)) return 'unknown';
    if (/Mac/i.test(ua)) return navigator.maxTouchPoints > 1 ? 'unknown' : 'mac';
    if (/Win/i.test(ua)) return 'windows';
    if (/Linux/i.test(ua)) return 'linux';
    return 'unknown';
  });

  return os;
}
