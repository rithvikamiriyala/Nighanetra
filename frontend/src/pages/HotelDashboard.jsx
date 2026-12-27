import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Users, UserCheck, UserX, AlertTriangle, Building, Eye } from 'lucide-react';
import SidebarLayout from '../components/SidebarLayout';

export default function HotelDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('https://nighanetra-backend.onrender.com/api/hotel/dashboard', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setData(res.data);
      } catch (err) {
        setError('Failed to fetch intelligence data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return (
    <SidebarLayout role="hotel">
      <div className="flex justify-center items-center h-full">
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2 }} className="text-[var(--color-primary)]">
          <Eye size={48} />
        </motion.div>
      </div>
    </SidebarLayout>
  );

  if (error) return <SidebarLayout role="hotel"><div className="text-[var(--color-danger)]">{error}</div></SidebarLayout>;

  return (
    <SidebarLayout role="hotel">
      {/* Alert Banner */}
      {data.stats.alerts > 0 && (
        <motion.div 
          animate={{ opacity: [1, 0.5, 1] }} 
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="bg-[rgba(239,68,68,0.15)] border-2 border-[var(--color-danger)] p-4 mb-8 rounded flex items-center gap-4"
        >
          <AlertTriangle className="text-[var(--color-danger)]" size={32} />
          <div>
            <h3 className="text-xl font-bold text-[var(--color-danger)] uppercase tracking-wider">Watchlist Match Detected</h3>
            <p className="text-sm text-red-200">Police Notified. Maintain normal operations while authorities respond.</p>
          </div>
        </motion.div>
      )}

      {/* Hotel Info */}
      <div className="glass-card p-6 mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-serif text-[var(--color-secondary)] mb-1">{data.hotel.name}</h2>
          <p className="text-[var(--color-muted)] flex items-center gap-2">
            <Building size={16} /> {data.hotel.area} | {data.hotel.rooms} Rooms
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-[var(--color-muted)]">Owner</p>
          <p className="font-bold">{data.hotel.owner}</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Records" value={data.stats.total} icon={<Users />} color="var(--color-primary)" />
        <StatCard title="Checked In" value={data.stats.checkedIn} icon={<UserCheck />} color="var(--color-success)" />
        <StatCard title="Checked Out" value={data.stats.checkedOut} icon={<UserX />} color="var(--color-muted)" />
        <StatCard title="Alerts" value={data.stats.alerts} icon={<AlertTriangle />} color="var(--color-danger)" />
      </div>

      {/* Recent Activity */}
      <div className="glass-card p-6 overflow-hidden">
        <h3 className="text-xl font-serif mb-6 text-[var(--color-text-main)] border-b border-[var(--color-border-glow)] pb-2">Recent Intelligence Records</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead>
              <tr className="text-[var(--color-muted)] border-b border-[rgba(255,255,255,0.05)]">
                <th className="pb-3 font-medium">Guest Name</th>
                <th className="pb-3 font-medium">Room</th>
                <th className="pb-3 font-medium">ID Number</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Blockchain Hash</th>
              </tr>
            </thead>
            <tbody>
              {data.recent.map((guest, idx) => (
                <tr key={guest.id} className="border-b border-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.02)] transition-colors">
                  <td className="py-4 font-bold">{guest.full_name}</td>
                  <td className="py-4">{guest.room_number}</td>
                  <td className="py-4 font-mono text-xs">{guest.id_number}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${guest.status === 'checked-in' ? 'bg-[rgba(34,197,94,0.1)] text-[var(--color-success)]' : 'bg-[rgba(136,136,136,0.1)] text-[var(--color-muted)]'}`}>
                      {guest.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-4 font-mono text-[10px] text-[var(--color-muted)]">{guest.blockchain_hash}...</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </SidebarLayout>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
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
