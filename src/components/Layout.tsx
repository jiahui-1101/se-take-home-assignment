import type { ReactNode } from 'react';
import { type Page, PAGES } from '../navigation';
import { Icon, type IconName } from './Icon';
import { Logo } from './Logo';

const LINKS: Record<Page, { label: string; icon: IconName }> = {
  menu: { label: 'Menu', icon: 'menu' },
  kitchen: { label: 'Kitchen', icon: 'board' },
};

interface Props {
  page: Page;
  onNavigate: (page: Page) => void;
  children: ReactNode;
}

/** The side menu around every page. */
export function Layout({ page, onNavigate, children }: Props) {
  return (
    <div className="layout">
      <aside className="sidebar">
        <Logo />
        <nav aria-label="Main">
          {PAGES.map((name) => (
            <button
              key={name}
              className="nav-link"
              aria-current={name === page ? 'page' : undefined}
              onClick={() => onNavigate(name)}
            >
              <Icon name={LINKS[name].icon} size={18} />
              {LINKS[name].label}
            </button>
          ))}
        </nav>
      </aside>
      <main>{children}</main>
    </div>
  );
}
