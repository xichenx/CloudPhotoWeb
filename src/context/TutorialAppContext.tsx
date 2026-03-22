import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { syncTutorialAppClientFromLocation } from '../lib/tutorialAppClient';

const TutorialAppContext = createContext(false);

export function TutorialAppProvider({ children }: { children: ReactNode }) {
  const { search } = useLocation();
  const [isAppClient, setIsAppClient] = useState(() => syncTutorialAppClientFromLocation());

  useLayoutEffect(() => {
    setIsAppClient(syncTutorialAppClientFromLocation());
  }, [search]);

  return <TutorialAppContext.Provider value={isAppClient}>{children}</TutorialAppContext.Provider>;
}

export function useTutorialAppClient() {
  return useContext(TutorialAppContext);
}
