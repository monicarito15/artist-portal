import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Auth from './pages/Auth'
import Admin from './pages/Admin'
import { useAuth } from './hooks/useAuth'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { user, loading } = useAuth()

    if (loading) return <div className="loading">Laster...</div>
    if (!user) return <Navigate to="/logg-inn" replace />

    return <>{children}</>
}

function App() {
    return (
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path="/logg-inn" element={<Auth />} />
                <Route path="/registrer" element={<Auth defaultTab="register" />} />
                <Route path="/" element={
                    <ProtectedRoute>
                        <Home />
                    </ProtectedRoute>
                } />
                <Route path="/admin" element={
                    <ProtectedRoute>
                        <Admin />
                    </ProtectedRoute>
                } />
            </Routes>
        </BrowserRouter>
    )
}

export default App
