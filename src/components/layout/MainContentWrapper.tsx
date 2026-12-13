'use client';

import React from 'react';
import { usePathname } from 'next/navigation';

export const MainContentWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const isFullScreenApp = pathname?.startsWith('/admin') || pathname?.startsWith('/learn/');

  return (
    <main
      id="main-content"
      className={`flex-1 min-h-screen ${isFullScreenApp ? '' : 'pt-20'}`}
    >
      {children}
    </main>
  );
};
