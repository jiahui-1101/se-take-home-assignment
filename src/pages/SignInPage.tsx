import { type SubmitEvent, useState } from 'react';
import { type Account, DEMO_ACCOUNTS, findAccount, type Role, ROLE_NAMES } from '../accounts';
import { Icon, type IconName } from '../components/Icon';
import { Logo } from '../components/Logo';
import { Mascot } from '../components/Mascot';

const ROLE_ICONS: Record<Role, IconName> = {
  CUSTOMER: 'user',
  VIP: 'crown',
  MANAGER: 'board',
};

export function SignInPage({ onSignIn }: { onSignIn: (account: Account) => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isTypingPassword, setIsTypingPassword] = useState(false);

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const account = findAccount(username, password);
    if (account) onSignIn(account);
    else setError('Username or password is incorrect.');
  }

  return (
    <div className="sign-in">
      <img className="sign-in__photo" src="/photos/sign-in.jpg" alt="" />

      <div className="sign-in__story">
        <Logo />
        <div>
          <p className="eyebrow">Burgers by robots</p>
          <h2>Hot food, cooked by bots.</h2>
          <p>Order from the menu, then watch it move from pending to complete.</p>
        </div>
      </div>

      <main className="sign-in__card">
        <Mascot mood={isTypingPassword ? 'hiding' : 'ready'} />
        <p className="eyebrow">Account access</p>
        <h1>Sign in</h1>
        <p>Enter your username and password to continue.</p>

        <form onSubmit={handleSubmit}>
          {error && (
            <p className="sign-in__error" role="alert">
              {error}
            </p>
          )}
          <label htmlFor="username">Username</label>
          <div className="field">
            <Icon name="user" />
            <input
              id="username"
              autoComplete="username"
              autoCapitalize="none"
              placeholder="Enter your username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              required
            />
          </div>
          <label htmlFor="password">Password</label>
          <div className="field">
            <Icon name="lock" />
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              onFocus={() => setIsTypingPassword(true)}
              onBlur={() => setIsTypingPassword(false)}
              required
            />
          </div>
          <button className="button button--primary" type="submit">
            Sign in
            <Icon name="arrow" size={18} />
          </button>
        </form>

        <div className="demo-accounts">
          <p>Just looking? Use a demo account.</p>
          {DEMO_ACCOUNTS.map((account) => (
            <button key={account.username} onClick={() => onSignIn(account)}>
              <Icon name={ROLE_ICONS[account.role]} />
              {ROLE_NAMES[account.role]}
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}
