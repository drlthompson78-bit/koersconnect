import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Settings = {
  theme: 'system' | 'light' | 'dark';
  textSize: 'normal' | 'large';
  reduceMotion: boolean;
  compassFollow: boolean;
  startScreen: 'vandaag' | 'rooster';
  quietOutsideShifts: boolean;
  badge: boolean;
  h24: boolean;
  weekStart: 'maandag' | 'zondag';
  showBirthday: boolean;
  showPhoto: boolean;
  showPhone: boolean;
  saveData: boolean;
  photo: string | null;
  notify: { rooster: boolean; besluit: boolean; nieuws: boolean; verjaardagen: boolean };
};

export const DEFAULT_SETTINGS: Settings = {
  theme: 'system', textSize: 'normal', reduceMotion: false, compassFollow: true, startScreen: 'vandaag',
  quietOutsideShifts: true, badge: true, h24: true, weekStart: 'maandag',
  showBirthday: true, showPhoto: true, showPhone: false, saveData: false, photo: null,
  notify: { rooster: true, besluit: true, nieuws: false, verjaardagen: true },
};

const KEY = 'koersconnect.settings';
const Ctx = createContext<{ s: Settings; set: (p: Partial<Settings>) => void; reset: () => void } | null>(null);

function load(): Settings {
  try { return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return DEFAULT_SETTINGS; }
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<Settings>(load);
  const [sysDark, setSysDark] = useState(() => window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    const on = () => setSysDark(mq.matches);
    mq?.addEventListener('change', on);
    return () => mq?.removeEventListener('change', on);
  }, []);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* opslag niet beschikbaar */ }
    const root = document.documentElement;
    const dark = s.theme === 'dark' || (s.theme === 'system' && sysDark);
    root.dataset.theme = dark ? 'dark' : 'light';
    root.dataset.text = s.textSize;
    root.dataset.motion = s.reduceMotion ? 'reduce' : 'full';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0B1424' : '#003B8D');
  }, [s, sysDark]);

  return (
    <Ctx.Provider value={{ s, set: (p) => setS((o) => ({ ...o, ...p })), reset: () => setS((o) => ({ ...DEFAULT_SETTINGS, photo: o.photo })) }}>
      {children}
    </Ctx.Provider>
  );
}

export function useSettings() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useSettings buiten SettingsProvider');
  return c;
}
