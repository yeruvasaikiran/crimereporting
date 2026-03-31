import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { complaintAPI, statsAPI } from '../services/api'
import { useAuth } from '../hooks/useAuth'
import ComplaintCard from '../components/ComplaintCard'
import styles from './Dashboard.module.css'

const MOCK_COMPLAINTS = [
  { _id: '1', complaintId: 'CMP-001', title: 'Theft at Main Market', category: 'Theft', status: 'investigating', severity: 'high', location: 'Banjara Hills', createdAt: new Date().toISOString(), description: 'My motorcycle was stolen from the parking lot near the main market at approximately 3pm.' },
  { _id: '2', complaintId: 'CMP-002', title: 'Street Light Vandalism', category: 'Vandalism', status: 'pending', severity: 'low', location: 'Jubilee Hills', createdAt: new Date(Date.now() - 86400000).toISOString(), description: 'Several street lights near the park have been deliberately damaged.' },
  { _id: '3', complaintId: 'CMP-003', title: 'Assault Near Bus Stop', category: 'Assault', status: 'resolved', severity: 'critical', location: 'Secunderabad', createdAt: new Date(Date.now() - 172800000).toISOString(), description: 'A man was assaulted near the central bus stop and required medical attention.' },
]

const STAT_CARDS = [
  { key: 'total',        label: 'Total Filed',    icon: '◈', color: 'cyan'  },
  { key: 'pending',      label: 'Pending',        icon: '◎', color: 'amber' },
  { key: 'investigating',label: 'In Progress',    icon: '◉', color: 'cyan'  },
  { key: 'resolved',     label: 'Resolved',       icon: '◆', color: 'green' },
]

export default function Dashboard() {
  const { user }  = useAuth()
  const [complaints, setComplaints] = useState([])
  const [stats, setStats]           = useState({ total: 0, pending: 0, investigating: 0, resolved: 0 })
  const [loading, setLoading]       = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const res = await complaintAPI.getByUser()
        const data = res.data?.complaints || res.data || []
        setComplaints(data)
        setStats({
          total:         data.length,
          pending:       data.filter(c => c.status === 'pending').length,
          investigating: data.filter(c => c.status === 'investigating').length,
          resolved:      data.filter(c => c.status === 'resolved').length,
        })
      } catch {
        // Fallback to mock data during development
        setComplaints(MOCK_COMPLAINTS)
        setStats({ total: 3, pending: 1, investigating: 1, resolved: 1 })
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Dashboard</h1>
          <p className={styles.pageSubtitle}>
            Welcome back, <span>{user?.name || 'Citizen'}</span>
          </p>
        </div>
        <Link to="/report" className={styles.newBtn}>
          <span>+</span> File Report
        </Link>
      </div>

      {/* Stats Row */}
      <div className={styles.statsGrid}>
        {STAT_CARDS.map((card, i) => (
          <div key={card.key} className={`${styles.statCard} fade-in-delay-${i}`}>
            <div className={styles.statIcon} data-color={card.color}>{card.icon}</div>
            <div className={styles.statValue}>{stats[card.key]}</div>
            <div className={styles.statLabel}>{card.label}</div>
          </div>
        ))}
      </div>

      {/* Recent Complaints */}
      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Recent Complaints</h2>
          <span className={styles.sectionCount}>{complaints.length} records</span>
        </div>

        {loading ? (
          <div className={styles.loading}>
            <span className={styles.loader} />
            <span>Loading records…</span>
          </div>
        ) : complaints.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>◎</span>
            <p>No complaints filed yet.</p>
            <Link to="/report">File your first report →</Link>
          </div>
        ) : (
          <div className={styles.complaintsGrid}>
            {complaints.map(c => (
              <ComplaintCard key={c._id} complaint={c} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
