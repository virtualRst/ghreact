import React, { createContext, useContext } from 'react';
import { useSiteContent } from './siteContent';

type SiteContentContextValue = ReturnType<typeof useSiteContent>;

const SiteContentContext = createContext<SiteContentContextValue | undefined>(undefined);

export const SiteContentProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const value = useSiteContent();
  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>;
};

export const useSiteContentContext = (): SiteContentContextValue => {
  const ctx = useContext(SiteContentContext);
  if (!ctx) throw new Error('useSiteContentContext must be used within SiteContentProvider');
  return ctx;
};
