import { NavLink } from 'react-router-dom'
import styles from './Sidebar.module.css'

const navItems = [
  { to: '/dashboard', icon: '◈', label: 'Dashboard'      },
  { to: '/report',    icon: '◉', label: 'Report Crime'   },
  { to: '/track',     icon: '◎', label: 'Track Complaint'},
]

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.section}>
        <span className={styles.sectionLabel}>Navigation</span>
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `${styles.item} ${isActive ? styles.active : ''}`
            }
          >
            <span className={styles.icon}>{item.icon}</span>
            <span className={styles.label}>{item.label}</span>
            <span className={styles.arrow}>›</span>
          </NavLink>
        ))}
      </div>

      <div className={styles.footer}>
        <div className={styles.status}>
          <span className={styles.statusDot} />
          <span>System Online</span>
        </div>
        <p className={styles.version}>v1.0.0</p>
      </div>
    </aside>
  )
}
