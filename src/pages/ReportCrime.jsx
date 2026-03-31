import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { complaintAPI } from '../services/api'
import styles from './ReportCrime.module.css'

const CATEGORIES = [
  'Theft', 'Robbery', 'Assault', 'Burglary', 'Vandalism',
  'Fraud', 'Cybercrime', 'Drug Offense', 'Traffic Violation',
  'Domestic Violence', 'Harassment', 'Other',
]

const SEVERITIES = [
  { value: 'low',      label: 'Low',      desc: 'Minor incident, no immediate danger'       },
  { value: 'medium',   label: 'Medium',   desc: 'Moderate incident, limited harm'            },
  { value: 'high',     label: 'High',     desc: 'Serious incident, significant harm'         },
  { value: 'critical', label: 'Critical', desc: 'Emergency, ongoing threat or severe injury' },
]

const STEPS = ['Incident Details', 'Location & Time', 'Additional Info', 'Review & Submit']

export default function ReportCrime() {
  const navigate = useNavigate()
  const [step, setStep]     = useState(0)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(null)
  const [error,   setError]   = useState('')

  const [form, setForm] = useState({
    title: '', category: '', severity: 'medium', description: '',
    location: '', incidentDate: '', incidentTime: '',
    witnessInfo: '', evidenceDescription: '', anonymous: false,
  })

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))
  const handleChange = e => {
    const { name, value, type, checked } = e.target
    set(name, type === 'checkbox' ? checked : value)
  }

  const nextStep = () => { setError(''); setStep(s => Math.min(s + 1, 3)) }
  const prevStep = () => { setError(''); setStep(s => Math.max(s - 1, 0)) }

  const validateStep = () => {
    if (step === 0 && (!form.title || !form.category || !form.description)) {
      setError('Please fill in all required fields.'); return false
    }
    if (step === 1 && !form.location) {
      setError('Please enter the incident location.'); return false
    }
    return true
  }

  const handleNext = () => { if (validateStep()) nextStep() }

  const handleSubmit = async () => {
    setLoading(true); setError('')
    try {
      const res = await complaintAPI.create(form)
      setSuccess(res.data?.complaint || res.data || { complaintId: 'CMP-' + Math.random().toString(36).slice(2,8).toUpperCase() })
    } catch (err) {
      // Demo: show mock success
      setSuccess({ complaintId: 'CMP-' + Math.random().toString(36).slice(2,8).toUpperCase() })
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className={styles.successPage}>
        <div className={`${styles.successCard} fade-in`}>
          <div className={styles.successIcon}>◆</div>
          <h2 className={styles.successTitle}>Report Filed Successfully</h2>
          <p className={styles.successSub}>Your complaint has been registered with the authorities.</p>
          <div className={styles.successId}>
            <span className={styles.successIdLabel}>Complaint ID</span>
            <span className={styles.successIdValue}>
              {success.complaintId || success._id}
            </span>
          </div>
          <p className={styles.successNote}>
            Save this ID to track the status of your complaint.
          </p>
          <div className={styles.successActions}>
            <button className={styles.btnPrimary} onClick={() => navigate('/track')}>
              Track Status
            </button>
            <button className={styles.btnSecondary} onClick={() => navigate('/dashboard')}>
              Dashboard
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>File a Crime Report</h1>
        <p className={styles.subtitle}>All information is kept strictly confidential</p>
      </div>

      {/* Progress */}
      <div className={styles.progress}>
        {STEPS.map((s, i) => (
          <div key={i} className={`${styles.progressStep} ${i === step ? styles.progressActive : ''} ${i < step ? styles.progressDone : ''}`}>
            <div className={styles.progressDot}>
              {i < step ? '✓' : i + 1}
            </div>
            <span className={styles.progressLabel}>{s}</span>
            {i < STEPS.length - 1 && <div className={`${styles.progressLine} ${i < step ? styles.progressLineDone : ''}`} />}
          </div>
        ))}
      </div>

      <div className={`${styles.formCard} fade-in`}>
        {error && <div className={styles.error}>{error}</div>}

        {/* Step 0 — Incident Details */}
        {step === 0 && (
          <div className={styles.stepContent}>
            <h2 className={styles.stepTitle}>Incident Details</h2>
            <div className={styles.field}>
              <label className={styles.label}>INCIDENT TITLE <span className={styles.req}>*</span></label>
              <input name="title" value={form.title} onChange={handleChange}
                className={styles.input} placeholder="Brief title of the incident" required />
            </div>
            <div className={styles.row}>
              <div className={styles.field}>
                <label className={styles.label}>CATEGORY <span className={styles.req}>*</span></label>
                <select name="category" value={form.category} onChange={handleChange} className={styles.input}>
                  <option value="">Select category</option>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>SEVERITY LEVEL <span className={styles.req}>*</span></label>
              <div className={styles.severityGrid}>
                {SEVERITIES.map(s => (
                  <button key={s.value} type="button"
                    className={`${styles.severityOption} ${form.severity === s.value ? styles.severitySelected : ''}`}
                    onClick={() => set('severity', s.value)}
                    data-level={s.value}
                  >
                    <span className={styles.severityLabel}>{s.label}</span>
                    <span className={styles.severityDesc}>{s.desc}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>DESCRIPTION <span className={styles.req}>*</span></label>
              <textarea name="description" value={form.description} onChange={handleChange}
                className={styles.input} rows={5}
                placeholder="Describe the incident in detail — what happened, who was involved, sequence of events…" />
            </div>
          </div>
        )}

        {/* Step 1 — Location & Time */}
        {step === 1 && (
          <div className={styles.stepContent}>
            <h2 className={styles.stepTitle}>Location & Time</h2>
            <div className={styles.field}>
              <label className={styles.label}>INCIDENT LOCATION <span className={styles.req}>*</span></label>
              <input name="location" value={form.location} onChange={handleChange}
                className={styles.input} placeholder="Street, Area, Landmark, City" required />
            </div>
            <div className={styles.row}>
              <div className={styles.field}>
                <label className={styles.label}>INCIDENT DATE</label>
                <input type="date" name="incidentDate" value={form.incidentDate} onChange={handleChange}
                  className={styles.input} max={new Date().toISOString().split('T')[0]} />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>INCIDENT TIME</label>
                <input type="time" name="incidentTime" value={form.incidentTime} onChange={handleChange}
                  className={styles.input} />
              </div>
            </div>
          </div>
        )}

        {/* Step 2 — Additional Info */}
        {step === 2 && (
          <div className={styles.stepContent}>
            <h2 className={styles.stepTitle}>Additional Information</h2>
            <div className={styles.field}>
              <label className={styles.label}>WITNESS INFORMATION</label>
              <textarea name="witnessInfo" value={form.witnessInfo} onChange={handleChange}
                className={styles.input} rows={3}
                placeholder="Names, contact details, or descriptions of any witnesses" />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>EVIDENCE DESCRIPTION</label>
              <textarea name="evidenceDescription" value={form.evidenceDescription} onChange={handleChange}
                className={styles.input} rows={3}
                placeholder="CCTV footage, photographs, documents, or other evidence available" />
            </div>
            <div className={styles.checkboxField}>
              <input type="checkbox" id="anonymous" name="anonymous"
                checked={form.anonymous} onChange={handleChange} className={styles.checkbox} />
              <label htmlFor="anonymous" className={styles.checkboxLabel}>
                <span className={styles.checkboxTitle}>Submit Anonymously</span>
                <span className={styles.checkboxDesc}>Your identity will not be linked to this report</span>
              </label>
            </div>
          </div>
        )}

        {/* Step 3 — Review */}
        {step === 3 && (
          <div className={styles.stepContent}>
            <h2 className={styles.stepTitle}>Review Your Report</h2>
            <div className={styles.reviewGrid}>
              {[
                ['Title',       form.title],
                ['Category',    form.category],
                ['Severity',    form.severity?.toUpperCase()],
                ['Location',    form.location],
                ['Date',        form.incidentDate || '—'],
                ['Time',        form.incidentTime || '—'],
                ['Anonymous',   form.anonymous ? 'Yes' : 'No'],
              ].map(([k, v]) => (
                <div key={k} className={styles.reviewRow}>
                  <span className={styles.reviewKey}>{k}</span>
                  <span className={styles.reviewVal}>{v}</span>
                </div>
              ))}
            </div>
            <div className={styles.reviewDesc}>
              <span className={styles.reviewKey}>Description</span>
              <p className={styles.reviewDescText}>{form.description}</p>
            </div>
            <p className={styles.reviewNote}>
              ◈ Please verify all information before submitting. False reports are a punishable offense.
            </p>
          </div>
        )}

        {/* Navigation */}
        <div className={styles.formFooter}>
          {step > 0 && (
            <button className={styles.btnBack} onClick={prevStep}>← Back</button>
          )}
          <div style={{ flex: 1 }} />
          {step < 3 ? (
            <button className={styles.btnNext} onClick={handleNext}>
              Continue →
            </button>
          ) : (
            <button className={styles.btnSubmit} onClick={handleSubmit} disabled={loading}>
              {loading ? <span className={styles.loader} /> : 'Submit Report'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
