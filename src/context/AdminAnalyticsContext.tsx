import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

type Ctx = {
  tokenVersion: number;
  bumpToken: () => void;
};

const AdminAnalyticsContext = createContext<Ctx | null>(null);

export function AdminAnalyticsProvider({ children }: { children: ReactNode }) {
  const [tokenVersion, setTokenVersion] = useState(0);
  const bumpToken = useCallback(() => setTokenVersion((v) => v + 1), []);
  const value = useMemo(() => ({ tokenVersion, bumpToken }), [tokenVersion, bumpToken]);
  return <AdminAnalyticsContext.Provider value={value}>{children}</AdminAnalyticsContext.Provider>;
}

export function useAdminAnalyticsContext(): Ctx {
  const c = useContext(AdminAnalyticsContext);
  if (!c) {
    throw new Error('useAdminAnalyticsContext must be used within AdminAnalyticsProvider');
  }
  return c;
}
