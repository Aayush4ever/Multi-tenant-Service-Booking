import { type FormEvent, useState } from 'react';
import { useAppDispatch } from './useRedux';
import { doSignup } from './authSlice';
import { useSelector } from 'react-redux';
import type { RootState } from '../../app/store';
import { Link, useNavigate } from 'react-router-dom';

export default function Signup() {
  const dispatch = useAppDispatch();
  const nav = useNavigate();
  const { status, error } = useSelector((s: RootState) => s.auth);
  const [name, setName] = useState('');
  const [email, setEmail] = useState(''); 
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'customer'|'provider'>('customer');

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const res = await dispatch(doSignup({ name, email, password, role }));
    if (res.type.endsWith('fulfilled')) nav('/dashboard');
  }

  return (
    <div className="p-6 max-w-sm mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Sign up</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="border p-2 w-full" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="border p-2 w-full" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="border p-2 w-full" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <select className="border p-2 w-full" value={role} onChange={e=>setRole(e.target.value as any)}>
          <option value="customer">Customer</option>
          <option value="provider">Provider</option>
        </select>
        <button className="border p-2 w-full" disabled={status==='loading'}>{status==='loading'?'...':'Create account'}</button>
        {error && <p className="text-red-600 text-sm">{error}</p>}
      </form>
      <p className="mt-3 text-sm">Have an account? <Link to="/login" className="underline">Log in</Link></p>
    </div>
  );
}