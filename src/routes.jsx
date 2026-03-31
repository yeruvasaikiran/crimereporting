import { Navigate } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'

import Login          from './pages/Login'
import Register       from './pages/Register'
import Dashboard      from './pages/Dashboard'
import ReportCrime    from './pages/ReportCrime'
import TrackComplaint from './pages/TrackComplaint'

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:'100vh' }}>
      <span style={{ color:'var(--cyan)', fontFamily:'var(--font-mono)', fontSize:'0.75rem', letterSpacing:'0.1em' }}>
        LOADING...
      </span>
    </div>
  )
  return user ? children : <Navigate to="/login" replace />
}

function PublicRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return null
  return !user ? children : <Navigate to="/dashboard" replace />
}

export const routes = [
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />,
  },
  {
    path: '/login',
    element: <PublicRoute><Login /></PublicRoute>,
  },
  {
    path: '/register',
    element: <PublicRoute><Register /></PublicRoute>,
  },
  {
    path: '/dashboard',
    element: <ProtectedRoute><Dashboard /></ProtectedRoute>,
  },
  {
    path: '/report',
    element: <ProtectedRoute><ReportCrime /></ProtectedRoute>,
  },
  {
    path: '/track',
    element: <ProtectedRoute><TrackComplaint /></ProtectedRoute>,
  },
]
