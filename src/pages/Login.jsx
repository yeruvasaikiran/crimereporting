import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import styles from './Auth.module.css'

export default function Login() {
  const { login } = useAuth()
  const navigate  = useNavigate()

  const [form,   setForm]   = useState({ email: '', password: '' })
  const [error,  setError]  = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = e =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setError(''); setLoading(true)
    try {
      await login(form)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.grid} />
      <div className={styles.container}>
        <div className={styles.brandMark}>
          <span className={styles.brandIcon}>⬡</span>
          <span className={styles.brandName}>CIVIC<span>SHIELD</span></span>
        </div>

        <div className={`${styles.card} fade-in`}>
          <div className={styles.cardHeader}>
            <h1 className={styles.title}>Access Portal</h1>
            <p className={styles.subtitle}>Authenticate to continue</p>
          </div>

          {error && <div className={styles.errorBanner}>{error}</div>}

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.field}>
              <label className={styles.label}>EMAIL ADDRESS</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className={styles.input}
                placeholder="officer@example.com"
                required
                autoComplete="email"
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>PASSWORD</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className={styles.input}
                placeholder="••••••••"
                required
                autoComplete="current-password"
              />
            </div>

            <button type="submit" className={styles.btn} disabled={loading}>
              {loading ? (
                <span className={styles.loader} />
              ) : (
                'AUTHENTICATE'
              )}
            </button>
          </form>

          <p className={styles.switchText}>
            New citizen?{' '}
            <Link to="/register">Create Account</Link>
          </p>
        </div>

        <p className={styles.disclaimer}>
          All reports are confidential and protected under data privacy laws.
        </p>
      </div>
    </div>
  )
}
