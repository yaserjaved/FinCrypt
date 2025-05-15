import { Routes, Route, BrowserRouter, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Legal from './pages/Legal';
import Terms from './pages/legal/Terms';
import Privacy from './pages/legal/Privacy';
import Compliance from './pages/legal/Compliance';
import Dashboard from './pages/Dashboard';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import SendReceive from './pages/SendReceive';
import Insights from './pages/Insights';
import Profile from './pages/Profile';
import Transactions from './pages/Transactions';
import TransactionDetails from './pages/TransactionDetails';
import Explorer from './pages/Explorer';
import CookieConsent from './components/CookieConsent';
import { useAuth } from './hooks/useAuth';

function App() {
  const { isAuthenticated, user, login, register, logout, loading } = useAuth();
  
  const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
    if (loading) {
      return <div className="flex justify-center items-center h-screen">Loading...</div>;
    }
    
    if (!isAuthenticated) {
      return <Navigate to="/login" replace />;
    }
    
    return children;
  };
  
  return (
    <BrowserRouter>
      <Layout isAuthenticated={isAuthenticated} onLogout={logout}>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="/legal/terms" element={<Terms />} />
          <Route path="/legal/privacy" element={<Privacy />} />
          <Route path="/legal/compliance" element={<Compliance />} />
          <Route path="/login" element={
            <Login isAuthenticated={isAuthenticated} login={login} />
          } />
          <Route path="/register" element={
            <Register isAuthenticated={isAuthenticated} register={register} />
          } />
          <Route path="/explorer/:hash" element={<Explorer />} />
          
          {/* Protected routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/send-receive" element={
            <ProtectedRoute>
              <SendReceive />
            </ProtectedRoute>
          } />
          <Route path="/insights" element={
            <ProtectedRoute>
              <Insights />
            </ProtectedRoute>
          } />
          <Route path="/transactions" element={
            <ProtectedRoute>
              <Transactions />
            </ProtectedRoute>
          } />
          <Route path="/transaction/:hash" element={
            <ProtectedRoute>
              <TransactionDetails />
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } />
          
          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <CookieConsent />
      </Layout>
    </BrowserRouter>
  );
}

export default App;