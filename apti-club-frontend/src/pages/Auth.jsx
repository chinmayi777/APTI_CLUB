import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowUpRight,
  Eye,
  EyeOff,
  LockKeyhole
} from 'lucide-react'
import { useApp } from '../context'

export default function Auth() {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [resetMessage, setResetMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const { login } = useApp()
  const nav = useNavigate()

  const submit = async e => {
    e.preventDefault()
    setError('')
    setResetMessage('')

    if (mode === 'forgot') {
      setResetMessage(`Password reset requests must be handled by an administrator. Contact the Apti Club admin with ${email.trim()} to reset your account password.`)
      return
    }

    setLoading(true)
    const err = await login(email, password)

    setLoading(false)

    if (err) {
      setError(err)
      return
    }

    nav('/')
  }

  return (
    <div className="auth-page">
      <div className="auth-art">
        <Link to="/" className="brand">
          <span className="brand-mark">✳</span> APTI<span>CLUB</span>
          <i>.</i>
        </Link>

        <div>
          <span className="eyebrow">YOUR NEXT CHAPTER</span>
          <h2>
            Make your
            <br />
            potential <em>impossible</em>
            <br />
            to ignore.
          </h2>
          <p>One login closer to your next big thing.</p>
        </div>

        <span className="auth-art-foot">
          LEARN LOUD. SHOW UP READY.
        </span>
      </div>

      <div className="auth-form-wrap">
        <Link to="/" className="back-link">
          <ArrowLeft size={15} /> Back to home
        </Link>

        <div className="auth-form">
          <span className="eyebrow">
            {mode === 'login' ? 'WELCOME BACK' : 'ACCOUNT RECOVERY'}
          </span>

          <h1>
            {mode === 'login'
              ? 'Good to see you.'
              : 'Reset your password.'}
          </h1>

          <p>
            {mode === 'login'
              ? 'Sign in with your email to continue.'
              : 'Enter your account email to see reset instructions.'}
          </p>

          <form onSubmit={submit}>
            <label>
              Email address
              <input
                required
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </label>

            {mode === 'login' && (
              <label>
                Password
                <div className="password-field">
                  <input
                    required
                    type={show ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Your password"
                  />

                  <button
                    type="button"
                    onClick={() => setShow(!show)}
                  >
                    {show
                      ? <EyeOff size={17} />
                      : <Eye size={17} />}
                  </button>
                </div>
              </label>
            )}

            {mode === 'login' && (
              <button
                type="button"
                className="forgot-password"
                onClick={() => {
                  setMode('forgot')
                  setPassword('')
                  setError('')
                  setResetMessage('')
                }}
              >
                Forgot password?
              </button>
            )}

            {error && (
              <div className="form-error">{error}</div>
            )}

            {resetMessage && (
              <div className="form-success">{resetMessage}</div>
            )}

            <button
              className="btn btn-acid auth-submit"
              type="submit"
              disabled={loading}
            >
              {loading
                ? 'Please wait...'
                : mode === 'forgot'
                  ? 'Request reset'
                  : 'Sign in'}

              {!loading && <ArrowUpRight size={17} />}
            </button>
          </form>

          {mode === 'forgot' && (
            <div className="auth-switch">
              <button
                type="button"
                onClick={() => {
                  setMode('login')
                  setError('')
                  setResetMessage('')
                }}
              >
                Back to sign in
              </button>
            </div>
          )}

          <div className="auth-note">
            <LockKeyhole size={14} />
            Your account is securely authenticated by Apti Club.
          </div>
        </div>
      </div>
    </div>
  )
}
