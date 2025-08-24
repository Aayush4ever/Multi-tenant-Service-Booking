import { type FormEvent, useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from './useRedux';
import { doLogin } from './authSlice';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { status, error, user } = useAppSelector((state) => state.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Redirect after login based on role
  useEffect(() => {
    if (user) {
      if (user.role === 'provider') navigate('/provider/dashboard');
      else navigate('/dashboard'); // customer
    }
  }, [user, navigate]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    await dispatch(doLogin({ email, password }));
  }

  return (
    <div className="p-6 max-w-sm mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Log in</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <input
          className="border p-2 w-full"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          className="border p-2 w-full"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button
          className="border p-2 w-full"
          disabled={status === 'loading'}
        >
          {status === 'loading' ? '...' : 'Log in'}
        </button>
        {error && <p className="text-red-600 text-sm">{error}</p>}
      </form>
      <p className="mt-3 text-sm">
        Don't have an account?{' '}
        <Link to="/signup" className="underline">Sign up</Link>
      </p>
    </div>
  );
}
