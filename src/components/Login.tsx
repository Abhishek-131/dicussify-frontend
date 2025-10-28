import React, { useState } from 'react';
import { post } from '../services/api';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await post('/auth/login', { email, password });
      localStorage.setItem('discussify_token', res.token);
      setMessage('Logged in');
    } catch (err: any) {
      setMessage(err.error || 'Login failed');
    }
  };

  return (
    <div className="card p-3 mb-3">
      <h5>Login</h5>
      {message && <div className="alert alert-info">{message}</div>}
      <form onSubmit={submit}>
        <input className="form-control mb-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="form-control mb-2" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn btn-primary">Login</button>
      </form>
    </div>
  );
};

export default Login;