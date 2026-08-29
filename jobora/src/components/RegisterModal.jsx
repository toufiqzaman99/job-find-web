import { useState } from 'react';
import { Briefcase, Loader2, User } from 'lucide-react';
import { useApp } from '../lib/store';
import Modal from './Modal';
import FormField from './FormField';
import GoogleG from './GoogleG';

export default function RegisterModal() {
  const { registerOpen, closeRegister, openLogin, register, toast } = useApp();
  const preset = registerOpen === 'employer' ? 'Employer' : 'Job Seeker';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [accountType, setAccountType] = useState(preset);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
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
      register({
        name: name.trim(),
        email,
        type: accountType === 'Employer' ? 'employer' : 'seeker',
        remember: true,
      });
      toast(
        accountType === 'Employer'
          ? 'Employer account created — welcome to JOBORA'
          : 'Account created — welcome to JOBORA',
      );
      closeRegister();
    }, 700);
  };

  const continueWithGoogle = () => {
    setLoading(true);
    setTimeout(() => {
      register({
        name: 'Alex Tan',
        email: 'alex.tan@gmail.com',
        type: accountType === 'Employer' ? 'employer' : 'seeker',
      });
      toast('Account created with Google');
      closeRegister();
    }, 700);
  };

  return (
    <Modal onClose={closeRegister} label="Create your account">
      <div className="p-6 md:p-8">
        <h2 className="text-2xl font-medium tracking-tight">Create your account</h2>
        <p className="mt-1.5 text-sm text-muted">
          Join JOBORA and start your next chapter.
        </p>

        <form onSubmit={submit} className="mt-7 flex flex-col gap-4" noValidate>
          <FormField
            label="Full name"
            value={name}
            onChange={setName}
            placeholder="Alex Tan"
            autoComplete="name"
          />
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
            placeholder="At least 6 characters"
            autoComplete="new-password"
          />

          <div>
            <span className="mb-1.5 block text-[13px] font-medium text-muted">
              Account type
            </span>
            <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Account type">
              {['Job Seeker', 'Employer'].map((type) => {
                const Icon = type === 'Job Seeker' ? User : Briefcase;
                const selected = accountType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setAccountType(type)}
                    className={`flex h-12 items-center justify-center gap-2 rounded-xl border text-sm font-medium transition-colors ${
                      selected
                        ? 'border-white bg-white text-black'
                        : 'border-white/10 bg-surface-2 text-muted hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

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
                Creating account…
              </>
            ) : (
              'Create Account'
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
          Already have an account?{' '}
          <button
            type="button"
            onClick={() => {
              closeRegister();
              openLogin();
            }}
            className="text-white underline-offset-4 hover:underline"
          >
            Log in
          </button>
        </p>
      </div>
    </Modal>
  );
}
