import React, { useState } from 'react';
import { post } from '../services/api';

const SignUp: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await post('/auth/signup', { email, password });
      setMessage(res.message || 'Registered');
    } catch (err: any) {
      setMessage(err.error || 'Error');
    }
  };

  return (
    <div className="card p-3 mb-3">
      <h5>Sign Up</h5>
      {message && <div className="alert alert-info">{message}</div>}
      <form onSubmit={submit}>
        <input className="form-control mb-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="form-control mb-2" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn btn-primary">Sign Up</button>
      </form>
    </div>
  );
};

export default SignUp;