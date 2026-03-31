import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { complaintAPI } from '../services/api'
import styles from './TrackComplaint.module.css'

const TIMELINE_STEPS = [
  { status: 'pending',       label: 'Filed',          desc: 'Complaint received by authorities'       },
  { status: 'investigating', label: 'Investigating',  desc: 'Officers assigned, inquiry in progress'  },
  { status: 'resolved',      label: 'Resolved',       desc: 'Action taken, case resolved'             },
  { status: 'closed',        label: 'Closed',         desc: 'Case officially closed'                  },
]

const STATUS_ORDER = ['pending', 'investigating', 'resolved', 'closed']

const MOCK = {
  complaintId: 'CMP-001', title: 'Theft at Main Market', category: 'Theft',
  status: 'investigating', severity: 'high', location: 'Banjara Hills',
  createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  updatedAt: new Date(Date.now() - 3600000).toISOString(),
  description: 'Motorcycle was stolen from the parking lot near the main market.',
  assignedOfficer: 'SI Ravi Kumar',
  remarks: 'CCTV footage obtained. Suspect identified. Follow-up scheduled.',
}

function fmt(d) {
  return new Date(d).toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  })
}

export default function TrackComplaint() {
  const [searchParams] = useSearchParams()
  const [id,          setId]          = useState(searchParams.get('id') || '')
  const [complaint,   setComplaint]   = useState(null)
  const [loading,     setLoading]     = useState(false)
  const [error,       setError]       = useState('')
  const [searched,    setSearched]    = useState(false)

  useEffect(() => {
    if (searchParams.get('id')) handleSearch(searchParams.get('id'))
  }, [])

  const handleSearch = async (searchId) => {
    const qId = searchId || id
    if (!qId.trim()) { setError('Enter a complaint ID.'); return }
    setLoading(true); setError(''); setSearched(true)
    try {
      const res = await complaintAPI.track(qId.trim())
      setComplaint(res.data?.complaint || res.data)
    } catch {
      // Demo fallback
      if (qId.toUpperCase().includes('CMP-001') || qId.toUpperCase().includes('CMP001')) {
        setComplaint(MOCK)
      } else {
        setError('No complaint found with that ID. Please check and try again.')
        setComplaint(null)
      }
    } finally {
      setLoading(false)
    }
  }

  const currentStatusIdx = complaint
    ? STATUS_ORDER.indexOf(complaint.status)
    : -1

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Track Complaint</h1>
        <p className={styles.subtitle}>Enter your complaint ID to check status</p>
      </div>

      {/* Search */}
      <div className={`${styles.searchBox} fade-in`}>
        <div className={styles.searchField}>
          <span className={styles.searchIcon}>◎</span>
          <input
            className={styles.searchInput}
            value={id}
            onChange={e => setId(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
            placeholder="Enter Complaint ID  e.g. CMP-001"
          />
        </div>
        <button className={styles.searchBtn} onClick={() => handleSearch()} disabled={loading}>
          {loading ? <span className={styles.loader} /> : 'TRACK'}
        </button>
      </div>

      {error && (
        <div className={`${styles.errorBanner} fade-in`}>{error}</div>
      )}

      {/* Result */}
      {complaint && (
        <div className={`${styles.resultCard} fade-in`}>
          {/* Header */}
          <div className={styles.resultHeader}>
            <div>
              <div className={styles.resultId}>
                #{complaint.complaintId || complaint._id?.slice(-6).toUpperCase()}
              </div>
              <h2 className={styles.resultTitle}>{complaint.title}</h2>
            </div>
            <div className={`${styles.statusBadge} ${styles[`status_${complaint.status}`]}`}>
              <span className={styles.statusDot} />
              {complaint.status?.replace('-', ' ').toUpperCase()}
            </div>
          </div>

          {/* Timeline */}
          <div className={styles.timeline}>
            {TIMELINE_STEPS.map((step, i) => {
              const done    = i <= currentStatusIdx
              const current = i === currentStatusIdx
              return (
                <div key={step.status} className={`${styles.timelineStep} ${done ? styles.done : ''} ${current ? styles.current : ''}`}>
                  <div className={styles.timelineDot}>
                    {done && !current ? '✓' : current ? '◉' : '○'}
                  </div>
                  {i < TIMELINE_STEPS.length - 1 && (
                    <div className={`${styles.timelineLine} ${done && i < currentStatusIdx ? styles.timelineLineDone : ''}`} />
                  )}
                  <div className={styles.timelineContent}>
                    <span className={styles.timelineLabel}>{step.label}</span>
                    <span className={styles.timelineDesc}>{step.desc}</span>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Details grid */}
          <div className={styles.detailsGrid}>
            {[
              ['Category',  complaint.category],
              ['Severity',  complaint.severity?.toUpperCase()],
              ['Location',  complaint.location],
              ['Filed On',  fmt(complaint.createdAt)],
              ['Last Updated', fmt(complaint.updatedAt || complaint.createdAt)],
              ['Assigned Officer', complaint.assignedOfficer || '—'],
            ].map(([k, v]) => (
              <div key={k} className={styles.detailItem}>
                <span className={styles.detailKey}>{k}</span>
                <span className={styles.detailVal}>{v}</span>
              </div>
            ))}
          </div>

          {complaint.description && (
            <div className={styles.descBlock}>
              <span className={styles.detailKey}>Description</span>
              <p className={styles.descText}>{complaint.description}</p>
            </div>
          )}

          {complaint.remarks && (
            <div className={styles.remarksBlock}>
              <span className={styles.remarksLabel}>◈ Officer Remarks</span>
              <p className={styles.remarksText}>{complaint.remarks}</p>
            </div>
          )}
        </div>
      )}

      {searched && !complaint && !loading && !error && (
        <div className={styles.noResult}>
          <span>◎</span>
          <p>No record found.</p>
        </div>
      )}
    </div>
  )
}
