import { BrowserRouter, useRoutes, useLocation } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { useAuth } from './hooks/useAuth'
import Navbar  from './components/Navbar'
import Sidebar from './components/Sidebar'
import { routes } from './routes'

const AUTH_ROUTES = ['/login', '/register']

function AppShell() {
  const { user }   = useAuth()
  const { pathname } = useLocation()
  const element    = useRoutes(routes)

  const isAuth = AUTH_ROUTES.includes(pathname)

  if (isAuth) {
    return element
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <Navbar />
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {user && <Sidebar />}
        <main style={{ flex: 1, overflowY: 'auto' }}>
          {element}
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </BrowserRouter>
  )
}
