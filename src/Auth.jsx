import { useEffect, useState } from 'react';
import { AuthError, signIn, signUp } from './auth.js';

// 로그인/회원가입 창. mode: 'login' | 'signup'
export default function Auth({ mode, onMode, onClose, onDone, t }) {
  const A = t.auth;
  const isSignup = mode === 'signup';
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (isSignup && form.password !== form.confirm) return setError(A.err.mismatch);
    setBusy(true);
    try {
      const user = isSignup ? await signUp(form) : await signIn(form);
      onDone(user, isSignup);
    } catch (err) {
      setError(err instanceof AuthError ? A.err[err.code] ?? A.err.login : A.err.login);
      setBusy(false);
    }
  };

  const switchMode = () => {
    setError('');
    onMode(isSignup ? 'login' : 'signup');
  };

  return (
    <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="auth-title">
        <div className="modal-head">
          <h2 id="auth-title">{isSignup ? A.signupTitle : A.loginTitle}</h2>
          <button className="icon" type="button" aria-label={A.close} onClick={onClose}>✕</button>
        </div>

        <form className="auth-form" onSubmit={submit} noValidate>
          {isSignup && (
            <label className="field">
              {A.name}
              <input autoFocus autoComplete="name" maxLength={20} value={form.name} onChange={set('name')} />
            </label>
          )}
          <label className="field">
            {A.email}
            <input autoFocus={!isSignup} type="email" autoComplete="email" value={form.email} onChange={set('email')} />
          </label>
          <label className="field">
            {A.password}
            <input
              type="password"
              autoComplete={isSignup ? 'new-password' : 'current-password'}
              value={form.password}
              onChange={set('password')}
            />
          </label>
          {isSignup && <p className="hint">{A.passwordHint}</p>}
          {isSignup && (
            <label className="field">
              {A.confirm}
              <input type="password" autoComplete="new-password" value={form.confirm} onChange={set('confirm')} />
            </label>
          )}

          {error && <p className="err" role="alert">{error}</p>}

          <button className="btn" type="submit" disabled={busy}>
            {busy ? A.busy : isSignup ? A.submitSignup : A.submitLogin}
          </button>
        </form>

        <button className="link-btn switch" type="button" onClick={switchMode}>
          {isSignup ? A.toLogin : A.toSignup}
        </button>
        <p className="hint note-small">{A.note}</p>
      </div>
    </div>
  );
}
