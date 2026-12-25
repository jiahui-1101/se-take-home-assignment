import { type ReactNode, useEffect } from 'react';
import { type Account, ROLE_NAMES } from '../accounts';
import { type Page, PAGES } from '../navigation';
import { Icon, type IconName } from './Icon';
import { Logo } from './Logo';

const LINKS: Record<Page, { label: string; icon: IconName }> = {
  menu: { label: 'Menu', icon: 'menu' },
  orders: { label: 'My orders', icon: 'receipt' },
  kitchen: { label: 'Kitchen', icon: 'board' },
  pickup: { label: 'Pickup', icon: 'screen' },
};

interface Props {
  account: Account;
  page: Page;
  onNavigate: (page: Page) => void;
  onSignOut: () => void;
  children: ReactNode;
}

/** The side menu around every page once someone is signed in. */
export function Layout({ account, page, onNavigate, onSignOut, children }: Props) {
  // A new page opens at its top, however far down the last one was scrolled.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  return (
    <div className="layout">
      <aside className="sidebar">
        <Logo />
        <nav aria-label="Main">
          {PAGES[account.role].map((name) => (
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
        <div className="sidebar__account">
          <div>
            <strong>{account.name}</strong>
            <span>{ROLE_NAMES[account.role]}</span>
          </div>
          <button className="icon-button" aria-label="Sign out" onClick={onSignOut}>
            <Icon name="signOut" size={18} />
          </button>
        </div>
      </aside>
      <main>{children}</main>
    </div>
  );
}
