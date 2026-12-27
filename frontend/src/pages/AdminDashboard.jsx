import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Users, Building, ShieldAlert, CheckCircle, Database } from 'lucide-react';
import SidebarLayout from '../components/SidebarLayout';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('https://nighanetra-backend.onrender.com/api/admin/stats', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setStats(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <SidebarLayout role="admin">
      <div className="mb-8 border-b border-[var(--color-border-glow)] pb-4 flex items-center gap-3">
        <Database className="text-[var(--color-primary)]" size={32} />
        <div>
          <h2 className="text-3xl font-serif text-[var(--color-secondary)]">Master Command Center</h2>
          <p className="text-sm text-[var(--color-muted)]">Full system access and analytics</p>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center p-12 text-[var(--color-primary)] animate-pulse">Establishing Secure Connection...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Network Nodes" value={stats.hotels} icon={<Building />} color="var(--color-primary)" />
          <StatCard title="Global Intelligence Records" value={stats.records} icon={<Users />} color="var(--color-secondary)" />
          <StatCard title="Active Targets Found" value={stats.checkedIn} icon={<CheckCircle />} color="var(--color-success)" />
          <StatCard title="Watchlist Alerts" value={stats.alerts} icon={<ShieldAlert />} color="var(--color-danger)" />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card p-8 text-center flex flex-col justify-center items-center h-64 border-t-2 border-t-[var(--color-primary)]">
          <Building size={48} className="text-[var(--color-primary)] mb-4" />
          <h3 className="text-xl font-bold text-[var(--color-text-main)] mb-2">Network Node Registration</h3>
          <p className="text-sm text-[var(--color-muted)] mb-4">Authorize a new hotel to connect to the Nighanetra network.</p>
          <button className="btn-primary w-full max-w-xs">Initialize New Node</button>
        </div>
        
        <div className="glass-card p-8 text-center flex flex-col justify-center items-center h-64 border-t-2 border-t-[var(--color-danger)]">
          <ShieldAlert size={48} className="text-[var(--color-danger)] mb-4" />
          <h3 className="text-xl font-bold text-[var(--color-text-main)] mb-2">Law Enforcement Dispatch</h3>
          <p className="text-sm text-[var(--color-muted)] mb-4">Grant access to new police personnel for system monitoring.</p>
          <button className="w-full max-w-xs py-2 rounded bg-transparent border border-[var(--color-danger)] text-[var(--color-danger)] font-bold hover:bg-[rgba(239,68,68,0.1)] transition-colors">
            Generate Police Credentials
          </button>
        </div>
      </div>
    </SidebarLayout>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className="glass-card p-6 relative overflow-hidden"
    >
      <div className="absolute -right-4 -bottom-4 opacity-10 text-[var(--color-text-main)]" style={{ color }}>
        {icon}
      </div>
      <div className="text-[var(--color-muted)] text-sm mb-2">{title}</div>
      <div className="text-4xl font-bold font-serif" style={{ color }}>{value}</div>
    </motion.div>
  );
}
