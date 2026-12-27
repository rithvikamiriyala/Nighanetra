import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const res = await axios.post('https://nighanetra-backend.onrender.com/api/login', { email, password });
      const { token, role } = res.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('role', role);
      
      if (role === 'hotel') navigate('/hotel');
      else if (role === 'police') navigate('/police');
      else if (role === 'admin') navigate('/admin');
      
    } catch (err) {
      setError(err.response?.data?.error || 'Authentication failed. Secure connection dropped.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-primary)] rounded-full blur-[150px] opacity-10 -z-10" />
      
      <motion.div 
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="glass-card w-full max-w-md p-8 relative"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[var(--color-background)] p-3 rounded-full border border-[var(--color-border-glow)]">
          <ShieldAlert className="text-[var(--color-primary)]" size={32} />
        </div>

        <h2 className="text-3xl font-serif text-center mt-6 mb-2 text-[var(--color-text-main)]">Restricted Access</h2>
        <p className="text-center text-sm text-[var(--color-muted)] mb-8">
          Telangana Digital Intelligence Network
        </p>

        {error && (
          <div className="bg-[rgba(239,68,68,0.1)] border border-[var(--color-danger)] text-[var(--color-danger)] px-4 py-3 rounded mb-6 text-sm flex items-center gap-2">
            <ShieldAlert size={16} />
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs uppercase tracking-wider text-[var(--color-muted)] mb-2 font-bold">Official Email ID</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[rgba(0,0,0,0.5)] border border-[var(--color-border-glow)] rounded px-4 py-3 text-[var(--color-text-main)] focus:outline-none focus:border-[var(--color-primary)] transition-colors"
              placeholder="operator@nighanetra.in"
              required
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-[var(--color-muted)] mb-2 font-bold">Secure Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[rgba(0,0,0,0.5)] border border-[var(--color-border-glow)] rounded px-4 py-3 text-[var(--color-text-main)] focus:outline-none focus:border-[var(--color-primary)] transition-colors"
              placeholder="••••••••"
              required
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full btn-primary text-lg mt-4 disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Establish Secure Connection'}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-[rgba(255,255,255,0.05)] pt-6">
          <p className="text-xs text-[var(--color-muted)]">
            Warning: Unauthorized access to this government portal is strictly prohibited and punishable by law. IP logged.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
