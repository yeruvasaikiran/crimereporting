import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import styles from './Auth.module.css'

export default function Register() {
  const { register } = useAuth()
  const navigate     = useNavigate()

  const [form, setForm] = useState({
    name: '', email: '', phone: '', password: '', confirmPassword: ''
  })
  const [error,   setError]   = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = e =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.'); return
    }
    setLoading(true)
    try {
      const { confirmPassword, ...payload } = form
      await register(payload)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.')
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
            <h1 className={styles.title}>Create Account</h1>
            <p className={styles.subtitle}>Citizen Registration</p>
          </div>

          {error && <div className={styles.errorBanner}>{error}</div>}

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.field}>
              <label className={styles.label}>FULL NAME</label>
              <input type="text" name="name" value={form.name}
                onChange={handleChange} className={styles.input}
                placeholder="John Doe" required />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>EMAIL ADDRESS</label>
              <input type="email" name="email" value={form.email}
                onChange={handleChange} className={styles.input}
                placeholder="john@example.com" required />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>PHONE NUMBER</label>
              <input type="tel" name="phone" value={form.phone}
                onChange={handleChange} className={styles.input}
                placeholder="+91 98765 43210" />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>PASSWORD</label>
              <input type="password" name="password" value={form.password}
                onChange={handleChange} className={styles.input}
                placeholder="Min. 8 characters" required minLength={8} />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>CONFIRM PASSWORD</label>
              <input type="password" name="confirmPassword" value={form.confirmPassword}
                onChange={handleChange} className={styles.input}
                placeholder="Repeat password" required />
            </div>

            <button type="submit" className={styles.btn} disabled={loading}>
              {loading ? <span className={styles.loader} /> : 'REGISTER'}
            </button>
          </form>

          <p className={styles.switchText}>
            Already registered?{' '}
            <Link to="/login">Sign In</Link>
          </p>
        </div>

        <p className={styles.disclaimer}>
          By registering you agree to submit only truthful and accurate information.
        </p>
      </div>
    </div>
  )
}
