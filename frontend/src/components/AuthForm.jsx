import { useState } from 'react';

function AuthForm({ onSubmit, error }) {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(form, isRegister);
  }

  return (
    <div className="auth-panel">
      <h2>{isRegister ? 'Create an account' : 'Sign in'}</h2>
      <form onSubmit={handleSubmit}>
        {isRegister && (
          <label>
            Name
            <input name="name" value={form.name} onChange={handleChange} required />
          </label>
        )}
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>
          Password
          <input name="password" type="password" value={form.password} onChange={handleChange} required />
        </label>
        {error && <p className="form-error">{error}</p>}
        <button type="submit">{isRegister ? 'Register' : 'Login'}</button>
      </form>
      <button className="link-button" type="button" onClick={() => setIsRegister((value) => !value)}>
        {isRegister ? 'Already have an account?' : 'Create an account'}
      </button>
      <div className="demo-note">
        <p>Use demo login: demo@taskapp.local / demo123</p>
      </div>
    </div>
  );
}

export default AuthForm;
