import { Link } from 'react-router-dom'
import styles from './ComplaintCard.module.css'

const STATUS_CONFIG = {
  pending:     { label: 'Pending',     color: 'amber'  },
  investigating:{ label: 'Under Investigation', color: 'cyan' },
  resolved:    { label: 'Resolved',    color: 'green'  },
  rejected:    { label: 'Rejected',    color: 'red'    },
  closed:      { label: 'Closed',      color: 'muted'  },
}

const SEVERITY_CONFIG = {
  low:      { label: 'LOW',      color: 'green' },
  medium:   { label: 'MEDIUM',   color: 'amber' },
  high:     { label: 'HIGH',     color: 'red'   },
  critical: { label: 'CRITICAL', color: 'red'   },
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric'
  })
}

export default function ComplaintCard({ complaint }) {
  const {
    _id, complaintId, title, category, status,
    severity, location, createdAt, description
  } = complaint

  const statusCfg   = STATUS_CONFIG[status]   || STATUS_CONFIG.pending
  const severityCfg = SEVERITY_CONFIG[severity] || SEVERITY_CONFIG.low

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.meta}>
          <span className={styles.id}>
            #{complaintId || _id?.slice(-6).toUpperCase()}
          </span>
          <span className={`${styles.severity} ${styles[`severity_${severityCfg.color}`]}`}>
            {severityCfg.label}
          </span>
        </div>
        <span className={`${styles.status} ${styles[`status_${statusCfg.color}`]}`}>
          <span className={styles.statusDot} />
          {statusCfg.label}
        </span>
      </div>

      <h3 className={styles.title}>{title}</h3>
      {description && (
        <p className={styles.description}>
          {description.length > 120 ? description.slice(0, 120) + '…' : description}
        </p>
      )}

      <div className={styles.details}>
        {category && (
          <span className={styles.tag}>
            <span className={styles.tagIcon}>◆</span>
            {category}
          </span>
        )}
        {location && (
          <span className={styles.tag}>
            <span className={styles.tagIcon}>◉</span>
            {location}
          </span>
        )}
      </div>

      <div className={styles.footer}>
        <span className={styles.date}>Filed: {formatDate(createdAt)}</span>
        <Link to={`/track?id=${complaintId || _id}`} className={styles.viewBtn}>
          View Details ›
        </Link>
      </div>
    </div>
  )
}
