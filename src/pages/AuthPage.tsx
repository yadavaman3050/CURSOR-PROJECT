import { useState } from 'react';
import type { FormEvent } from 'react';

type Role = 'admin' | 'user';

export const AuthPage = () => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [role, setRole] = useState<Role>('admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.includes('@')) return setError('Please provide a valid email.');
    if (password.length < 6) return setError('Password must be at least 6 characters.');
    setError('');
    setSuccess(`${mode === 'login' ? 'Logged in' : 'Signed up'} as ${role}.`);
  };

  return (
    <div className="auth-wrap">
      <form className="card auth-card stack" onSubmit={submit}>
        <h2>{mode === 'login' ? 'Login' : 'Sign Up'} (Mock)</h2>
        <div className="row">
          <button className="btn btn-ghost" type="button" onClick={() => setMode('login')}>
            Login
          </button>
          <button className="btn btn-ghost" type="button" onClick={() => setMode('signup')}>
            Sign Up
          </button>
        </div>
        <label>
          Role
          <select value={role} onChange={(e) => setRole(e.target.value as Role)}>
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </select>
        </label>
        <label>
          Email
          <input value={email} type="email" onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" />
        </label>
        <label>
          Password
          <input
            value={password}
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter secure password"
          />
        </label>
        {error ? <p className="error">{error}</p> : null}
        {success ? <p className="success">{success}</p> : null}
        <button className="btn btn-primary" type="submit">
          Continue
        </button>
      </form>
    </div>
  );
};
