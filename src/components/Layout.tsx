import type { ReactNode } from 'react';
import { Logo } from './Logo';

/** The side menu around every page. */
export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="layout">
      <aside className="sidebar">
        <Logo />
      </aside>
      <main>{children}</main>
    </div>
  );
}
