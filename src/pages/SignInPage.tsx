import { type SubmitEvent, useState } from 'react';
import { type Account, DEMO_ACCOUNTS, findAccount, type Role } from '../accounts';
import { Icon, type IconName } from '../components/Icon';
import { LanguageSwitch } from '../components/LanguageSwitch';
import { Logo } from '../components/Logo';
import { Mascot } from '../components/Mascot';
import { useLanguage } from '../language';

const ROLE_ICONS: Record<Role, IconName> = {
  CUSTOMER: 'user',
  VIP: 'crown',
  MANAGER: 'board',
};

export function SignInPage({ onSignIn }: { onSignIn: (account: Account) => void }) {
  const { text } = useLanguage();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isWrong, setIsWrong] = useState(false);
  const [isTypingPassword, setIsTypingPassword] = useState(false);

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const account = findAccount(username, password);
    if (account) onSignIn(account);
    else setIsWrong(true);
  }

  return (
    <div className="sign-in">
      <img className="sign-in__photo" src="/photos/sign-in.jpg" alt="" />

      <div className="sign-in__story">
        <Logo />
        <div>
          <p className="eyebrow">{text.signIn.slogan}</p>
          <h2>{text.signIn.promise}</h2>
          <p>{text.signIn.story}</p>
        </div>
      </div>

      <main className="sign-in__card">
        <Mascot mood={isTypingPassword ? 'hiding' : 'ready'} />
        <LanguageSwitch />
        <p className="eyebrow">{text.signIn.eyebrow}</p>
        <h1>{text.signIn.title}</h1>
        <p>{text.signIn.intro}</p>

        <form onSubmit={handleSubmit}>
          {isWrong && (
            <p className="sign-in__error" role="alert">
              {text.signIn.error}
            </p>
          )}
          <label htmlFor="username">{text.signIn.username}</label>
          <div className="field">
            <Icon name="user" />
            <input
              id="username"
              autoComplete="username"
              autoCapitalize="none"
              placeholder={text.signIn.usernameHint}
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              required
            />
          </div>
          <label htmlFor="password">{text.signIn.password}</label>
          <div className="field">
            <Icon name="lock" />
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder={text.signIn.passwordHint}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              onFocus={() => setIsTypingPassword(true)}
              onBlur={() => setIsTypingPassword(false)}
              required
            />
          </div>
          <button className="button button--primary" type="submit">
            {text.signIn.title}
            <Icon name="arrow" size={18} />
          </button>
        </form>

        <div className="demo-accounts">
          <p>{text.signIn.demo}</p>
          {DEMO_ACCOUNTS.map((account) => (
            <button key={account.username} onClick={() => onSignIn(account)}>
              <Icon name={ROLE_ICONS[account.role]} />
              {text.roles[account.role]}
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}
