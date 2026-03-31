import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import styles from './Navbar.module.css'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <header className={styles.navbar}>
      <div className={styles.brand}>
        <span className={styles.shield}>⬡</span>
        <span className={styles.name}>CIVIC<span className={styles.accent}>SHIELD</span></span>
        <span className={styles.tagline}>Crime Reporting Portal</span>
      </div>

      <nav className={styles.nav}>
        {user ? (
          <>
            <Link to="/dashboard"    className={`${styles.link} ${pathname === '/dashboard'    ? styles.active : ''}`}>Dashboard</Link>
            <Link to="/report"       className={`${styles.link} ${pathname === '/report'       ? styles.active : ''}`}>Report Crime</Link>
            <Link to="/track"        className={`${styles.link} ${pathname === '/track'        ? styles.active : ''}`}>Track Complaint</Link>
          </>
        ) : null}
      </nav>

      <div className={styles.user}>
        {user ? (
          <>
            <span className={styles.userBadge}>
              <span className={styles.dot} />
              {user.name || user.email}
            </span>
            <button className={styles.logoutBtn} onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login"    className={styles.link}>Login</Link>
            <Link to="/register" className={styles.btnOutline}>Register</Link>
          </>
        )}
      </div>
    </header>
  )
}
