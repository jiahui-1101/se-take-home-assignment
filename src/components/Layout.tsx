import { type ReactNode, useEffect } from 'react';
import type { Account } from '../accounts';
import { useLanguage } from '../language';
import { type Page, PAGES } from '../navigation';
import { Icon, type IconName } from './Icon';
import { LanguageSwitch } from './LanguageSwitch';
import { Logo } from './Logo';

const PAGE_ICONS: Record<Page, IconName> = {
  menu: 'menu',
  orders: 'receipt',
  kitchen: 'board',
  pickup: 'screen',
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
  const { text } = useLanguage();

  // A new page opens at its top, however far down the last one was scrolled.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  return (
    <div className="layout">
      <aside className="sidebar">
        <Logo />
        <nav aria-label={text.mainMenu}>
          {PAGES[account.role].map((name) => (
            <button
              key={name}
              className="nav-link"
              aria-current={name === page ? 'page' : undefined}
              onClick={() => onNavigate(name)}
            >
              <Icon name={PAGE_ICONS[name]} size={18} />
              {text.pages[name]}
            </button>
          ))}
        </nav>
        <LanguageSwitch />
        <div className="sidebar__account">
          <div>
            <strong>{account.name}</strong>
            <span>{text.roles[account.role]}</span>
          </div>
          <button className="icon-button" aria-label={text.signOut} onClick={onSignOut}>
            <Icon name="signOut" size={18} />
          </button>
        </div>
      </aside>
      <main>{children}</main>
    </div>
  );
}
