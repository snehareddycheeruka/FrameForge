import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../context/ToastContext';

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function AuthPanel() {
  const { user, login } = useAuth();
  const { addToast } = useToast();

  const [tab, setTab] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  if (user) return null;

  function validate() {
    const errs = {};

    if (!email.trim()) {
      errs.email = 'Email is required';
    } else if (!isValidEmail(email)) {
      errs.email = 'Invalid email format';
    }

    if (!password) {
      errs.password = 'Password is required';
    }

    if (tab === 'signup') {
      if (!confirmPassword) {
        errs.confirmPassword = 'Please confirm your password';
      } else if (password !== confirmPassword) {
        errs.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    const endpoint =
      tab === 'login' ? '/auth/login' : '/auth/signup';

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        addToast(data.error || 'Authentication failed', 'error');
        return;
      }

      login(data.user);

      addToast(
        tab === 'login' ? 'Welcome back!' : 'Account created!',
        'success'
      );

      setEmail('');
      setPassword('');
      setConfirmPassword('');
      setErrors({});
    } catch {
      addToast('Network error', 'error');
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    'mt-1 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-neutral-600 dark:bg-neutral-800 dark:text-white dark:placeholder:text-neutral-400';

  return (
    <section id="auth" className="px-4 py-20">
      <div className="mx-auto max-w-md">
        <div className="rounded-lg border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
          <h2 className="text-center text-2xl font-bold text-neutral-900 dark:text-white">
            {tab === 'login' ? 'Welcome back' : 'Create an account'}
          </h2>

          <div className="mt-6 flex rounded-md bg-neutral-100 p-1 dark:bg-neutral-800">
            <button
              type="button"
              onClick={() => {
                setTab('login');
                setErrors({});
              }}
              className={`flex-1 rounded-md py-2 text-sm font-medium transition ${
                tab === 'login'
                  ? 'bg-white text-neutral-900 shadow dark:bg-neutral-700 dark:text-white'
                  : 'text-neutral-600 dark:text-neutral-400'
              }`}
            >
              Login
            </button>

            <button
              type="button"
              onClick={() => {
                setTab('signup');
                setErrors({});
              }}
              className={`flex-1 rounded-md py-2 text-sm font-medium transition ${
                tab === 'signup'
                  ? 'bg-white text-neutral-900 shadow dark:bg-neutral-700 dark:text-white'
                  : 'text-neutral-600 dark:text-neutral-400'
              }`}
            >
              Sign up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-neutral-700 dark:text-neutral-300"
              >
                Email
              </label>

              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />

              {errors.email && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-neutral-700 dark:text-neutral-300"
              >
                Password
              </label>

              <input
                id="password"
                name="password"
                type="password"
                autoComplete={
                  tab === 'login' ? 'current-password' : 'new-password'
                }
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputClass}
              />

              {errors.password && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.password}
                </p>
              )}
            </div>

            {tab === 'signup' && (
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                >
                  Confirm password
                </label>

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={inputClass}
                />

                {errors.confirmPassword && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>
            )}

            {tab === 'login' && (
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="text-xs text-accent hover:underline dark:text-accent-dark"
              >
                Forgot password?
              </a>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-md bg-accent py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
            >
              {loading
                ? 'Please wait…'
                : tab === 'login'
                  ? 'Login'
                  : 'Create account'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}