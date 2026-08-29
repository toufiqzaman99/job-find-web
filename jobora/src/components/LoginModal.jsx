import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useApp } from '../lib/store';
import Modal from './Modal';
import FormField from './FormField';
import GoogleG from './GoogleG';

export default function LoginModal() {
  const { closeLogin, openRegister, login, toast } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      const name = email
        .split('@')[0]
        .replace(/[._-]+/g, ' ')
        .trim()
        .split(' ')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
      login({ name: name || 'Job Seeker', email, type: 'seeker', remember });
      toast(`Welcome back, ${name || 'friend'}`);
      closeLogin();
    }, 700);
  };

  const continueWithGoogle = () => {
    setLoading(true);
    setTimeout(() => {
      login({ name: 'Alex Tan', email: 'alex.tan@gmail.com', type: 'seeker' });
      toast('Signed in with Google');
      closeLogin();
    }, 700);
  };

  return (
    <Modal onClose={closeLogin} label="Log in">
      <div className="p-6 md:p-8">
        <h2 className="text-2xl font-medium tracking-tight">Welcome back</h2>
        <p className="mt-1.5 text-sm text-muted">Log in to continue your search.</p>

        <form onSubmit={submit} className="mt-7 flex flex-col gap-4" noValidate>
          <FormField
            label="Email"
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="you@example.com"
            autoComplete="email"
          />
          <FormField
            label="Password"
            type="password"
            value={password}
            onChange={setPassword}
            placeholder="••••••••"
            autoComplete="current-password"
          />
          <label className="flex items-center gap-2.5 text-sm text-muted">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="h-4 w-4 accent-white"
            />
            Remember me
          </label>
          {error && (
            <p role="alert" className="text-sm text-red-400">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white text-[15px] font-semibold text-black transition-colors hover:bg-neutral-200 disabled:opacity-70"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Signing in…
              </>
            ) : (
              'Log In'
            )}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3 text-[11px] uppercase tracking-widest text-subtle">
          <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
          or
          <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
        </div>

        <button
          type="button"
          onClick={continueWithGoogle}
          disabled={loading}
          className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full border border-white/15 text-[15px] font-medium text-white transition-colors hover:border-white/35 hover:bg-white/5 disabled:opacity-70"
        >
          <GoogleG />
          Continue with Google
        </button>

        <p className="mt-6 text-center text-sm text-muted">
          New to JOBORA?{' '}
          <button
            type="button"
            onClick={() => {
              closeLogin();
              openRegister('seeker');
            }}
            className="text-white underline-offset-4 hover:underline"
          >
            Create an account
          </button>
        </p>
      </div>
    </Modal>
  );
}
