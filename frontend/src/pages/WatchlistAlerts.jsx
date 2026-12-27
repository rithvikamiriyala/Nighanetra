import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Eye, Server, Database, CheckCircle, Activity } from 'lucide-react';
import SidebarLayout from '../components/SidebarLayout';

export default function WatchlistAlerts() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [dispatchingId, setDispatchingId] = useState(null);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('https://nighanetra-backend.onrender.com/api/police/alerts', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setAlerts(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAlerts();
  }, []);

  const handleDispatch = (id) => {
    setDispatchingId(id);
    setTimeout(() => {
      setDispatchingId(null);
      alert('Unit Dispatched. Response team is en route to the location.');
    }, 2000);
  };

  return (
    <SidebarLayout role="police">
      <div className="mb-8 border-b border-[var(--color-border-glow)] pb-4 flex items-center gap-3">
        <ShieldAlert className="text-[var(--color-danger)]" size={32} />
        <div>
          <h2 className="text-3xl font-serif text-[var(--color-danger)]">Watchlist Intelligence Alerts</h2>
          <p className="text-sm text-[var(--color-muted)]">Real-time flagged individual matches across Rangareddy</p>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center p-12"><Activity className="text-[var(--color-primary)] animate-spin" size={32} /></div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {alerts.map((alert, idx) => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              key={alert.id}
              className="bg-[rgba(239,68,68,0.05)] border border-[var(--color-danger)] p-6 rounded relative overflow-hidden"
            >
              <div className="absolute -right-4 -top-4 opacity-10">
                <ShieldAlert size={100} className="text-[var(--color-danger)]" />
              </div>
              
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="inline-block px-2 py-1 bg-[var(--color-danger)] text-white text-[10px] font-bold uppercase tracking-widest rounded mb-2">
                    {alert.status === 'new' ? 'Priority Level 1 - Unresolved' : 'Investigating'}
                  </div>
                  <h3 className="text-2xl font-bold">{alert.full_name}</h3>
                  <p className="text-[var(--color-secondary)] font-mono">{alert.id_number}</p>
                </div>
                <div className="text-right text-xs text-[var(--color-muted)]">
                  <div>Detected On:</div>
                  <div className="font-bold">{new Date(alert.created_at).toLocaleString()}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                <div className="glass-card p-3 !bg-[rgba(0,0,0,0.4)]">
                  <span className="block text-xs text-[var(--color-muted)] mb-1">Current Location</span>
                  <div className="font-bold text-[var(--color-primary)]">{alert.hotel_name}</div>
                  <div className="text-xs">{alert.hotel_area}</div>
                </div>
                <div className="glass-card p-3 !bg-[rgba(0,0,0,0.4)]">
                  <span className="block text-xs text-[var(--color-muted)] mb-1">Room Assignment</span>
                  <div className="font-bold text-xl">{alert.room_number}</div>
                  <div className="text-xs">Checked in: {new Date(alert.check_in_date).toLocaleDateString()}</div>
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => handleDispatch(alert.id)}
                  disabled={dispatchingId === alert.id}
                  className="flex-1 bg-[var(--color-danger)] text-white py-2 rounded font-bold hover:bg-red-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {dispatchingId === alert.id ? (
                    <>
                      <Activity className="animate-spin" size={16} />
                      Dispatching...
                    </>
                  ) : 'Dispatch Unit'}
                </button>
                <button 
                  onClick={() => setSelectedAlert(alert)}
                  className="flex-1 bg-transparent border border-[var(--color-border-glow)] py-2 rounded font-bold hover:bg-[rgba(255,255,255,0.05)] transition-colors"
                >
                  View Full Profile
                </button>
              </div>
            </motion.div>
          ))}
          {alerts.length === 0 && (
            <div className="col-span-2 text-center p-12 text-[var(--color-muted)] glass-card">
              <CheckCircle className="mx-auto text-[var(--color-success)] mb-4" size={48} />
              <p>No active watchlist alerts. Network is secure.</p>
            </div>
          )}
        </div>
      )}

      {/* Profile Detail Modal */}
      <AnimatePresence>
        {selectedAlert && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setSelectedAlert(null)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-[var(--color-card)] border border-[var(--color-border-glow)] rounded-xl overflow-hidden shadow-2xl"
            >
              <div className="bg-[var(--color-danger)] p-6 text-white flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <ShieldAlert size={28} />
                  <h3 className="text-xl font-serif tracking-widest font-bold uppercase">Criminal Intelligence Profile</h3>
                </div>
                <button onClick={() => setSelectedAlert(null)} className="hover:bg-white/20 p-1 rounded-full transition-colors">
                  <Server size={24} className="rotate-45" />
                </button>
              </div>
              
              <div className="p-8">
                <div className="flex flex-col md:flex-row gap-8 mb-8 border-b border-[var(--color-border-glow)] pb-8">
                  <div className="w-32 h-32 bg-[rgba(255,255,255,0.05)] border border-[var(--color-border-glow)] rounded flex items-center justify-center">
                    <Database size={64} className="text-[var(--color-muted)]" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-4xl font-bold mb-1">{selectedAlert.full_name}</h2>
                    <p className="text-[var(--color-danger)] font-mono text-lg mb-4">Warrant #NETRA-{selectedAlert.id_number.slice(-6)}</p>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="block text-[var(--color-muted)] text-xs uppercase font-bold tracking-wider mb-1">ID Document</span>
                        <span className="font-mono">{selectedAlert.id_type}: {selectedAlert.id_number}</span>
                      </div>
                      <div>
                        <span className="block text-[var(--color-muted)] text-xs uppercase font-bold tracking-wider mb-1">Contact Number</span>
                        <span className="font-mono">{selectedAlert.phone_number}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <span className="block text-[var(--color-muted)] text-xs uppercase font-bold tracking-wider mb-2">Registered Home Address</span>
                    <p className="p-4 bg-[rgba(0,0,0,0.3)] rounded border border-[var(--color-border-glow)] font-mono text-sm">
                      {selectedAlert.address}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <span className="block text-[var(--color-muted)] text-xs uppercase font-bold tracking-wider mb-2">Network Origin</span>
                      <div className="p-3 bg-[rgba(232,135,26,0.05)] border border-[var(--color-primary)]/30 rounded">
                        <div className="font-bold text-[var(--color-primary)]">{selectedAlert.hotel_name}</div>
                        <div className="text-xs">{selectedAlert.hotel_area}</div>
                      </div>
                    </div>
                    <div>
                      <span className="block text-[var(--color-muted)] text-xs uppercase font-bold tracking-wider mb-2">Access Point</span>
                      <div className="p-3 bg-[rgba(232,135,26,0.05)] border border-[var(--color-primary)]/30 rounded">
                        <div className="font-bold">Room {selectedAlert.room_number}</div>
                        <div className="text-xs">Detected: {new Date(selectedAlert.created_at).toLocaleTimeString()}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex justify-end gap-4">
                  <button 
                    onClick={() => setSelectedAlert(null)}
                    className="px-6 py-2 rounded font-bold border border-[var(--color-border-glow)] hover:bg-[rgba(255,255,255,0.05)]"
                  >
                    Close Intel
                  </button>
                  <button 
                    onClick={() => {
                      handleDispatch(selectedAlert.id);
                      setSelectedAlert(null);
                    }}
                    className="px-6 py-2 rounded font-bold bg-[var(--color-danger)] text-white hover:bg-red-700"
                  >
                    Authorize Immediate Dispatch
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </SidebarLayout>
  );
}
