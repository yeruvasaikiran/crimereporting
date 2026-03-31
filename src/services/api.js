import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL || '/api'

const http = axios.create({ baseURL: BASE_URL })

// Attach token to every request
http.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Global error handling
http.interceptors.response.use(
  res => res,
  err => {
    const token = localStorage.getItem('token')
    if (err.response?.status === 401 && token !== 'demo-token-civicshield') {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

// ── Auth ──────────────────────────────────────────────
export const authAPI = {
  login:    (data)  => http.post('/auth/login', data),
  register: (data)  => http.post('/auth/register', data),
  getMe:    (token) => http.get('/auth/me', { headers: { Authorization: `Bearer ${token}` } }),
}

// ── Complaints ────────────────────────────────────────
export const complaintAPI = {
  create:  (data)  => http.post('/complaints', data),
  getAll:  ()      => http.get('/complaints'),
  getById: (id)    => http.get(`/complaints/${id}`),
  getByUser: ()    => http.get('/complaints/mine'),
  update:  (id, d) => http.put(`/complaints/${id}`, d),
  delete:  (id)    => http.delete(`/complaints/${id}`),
  track:   (id)    => http.get(`/complaints/track/${id}`),
}

// ── Dashboard Stats ───────────────────────────────────
export const statsAPI = {
  getSummary: () => http.get('/stats/summary'),
  getRecent:  () => http.get('/stats/recent'),
}

export default http
