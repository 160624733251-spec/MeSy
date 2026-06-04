'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type AppMode = 'student' | 'resident';

interface ModeContextValue {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
}

const ModeContext = createContext<ModeContextValue>({
  mode: 'student',
  setMode: () => {},
});

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<AppMode>('student');

  useEffect(() => {
    const saved = localStorage.getItem('mesy_mode') as AppMode | null;
    if (saved === 'student' || saved === 'resident') {
      setModeState(saved);
    }
  }, []);

  const setMode = (newMode: AppMode) => {
    setModeState(newMode);
    localStorage.setItem('mesy_mode', newMode);
  };

  return (
    <ModeContext.Provider value={{ mode, setMode }}>
      {children}
    </ModeContext.Provider>
  );
}

export function useMode() {
  return useContext(ModeContext);
}
