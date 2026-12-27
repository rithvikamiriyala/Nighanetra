import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Search, Shield, AlertTriangle, CheckCircle, ExternalLink } from 'lucide-react';
import SidebarLayout from '../components/SidebarLayout';

export default function PoliceDashboard() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e?.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`https://nighanetra-backend.onrender.com/api/police/search?query=${query}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setResults(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Initial load
    handleSearch();
  }, []);

  return (
    <SidebarLayout role="police">
      <div className="mb-8 border-b border-[var(--color-border-glow)] pb-4 flex items-center gap-3">
        <Shield className="text-[var(--color-primary)]" size={32} />
        <div>
          <h2 className="text-3xl font-serif text-[var(--color-secondary)]">District Intelligence Search</h2>
          <p className="text-sm text-[var(--color-muted)]">Real-time live search across all network nodes</p>
        </div>
      </div>

      <form onSubmit={handleSearch} className="mb-8">
        <div className="relative">
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by Name, Aadhaar, Phone, Hotel..."
            className="w-full bg-[rgba(0,0,0,0.5)] border-2 border-[var(--color-border-glow)] rounded-lg pl-12 pr-4 py-4 text-lg text-[var(--color-text-main)] focus:outline-none focus:border-[var(--color-primary)] transition-colors shadow-[0_0_15px_rgba(232,135,26,0.1)] focus:shadow-[0_0_25px_rgba(232,135,26,0.3)]"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-primary)]" size={24} />
          <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 btn-primary py-2 px-6">
            Execute
          </button>
        </div>
      </form>

      <div className="glass-card overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-[var(--color-primary)]">Scanning Network...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead>
                <tr className="bg-[rgba(255,255,255,0.02)] text-[var(--color-muted)] border-b border-[rgba(255,255,255,0.05)]">
                  <th className="p-4 font-medium uppercase tracking-wider">Target Name</th>
                  <th className="p-4 font-medium uppercase tracking-wider">Location (Hotel)</th>
                  <th className="p-4 font-medium uppercase tracking-wider">Room</th>
                  <th className="p-4 font-medium uppercase tracking-wider">Status</th>
                  <th className="p-4 font-medium uppercase tracking-wider">Hash Integrity</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r, idx) => (
                  <motion.tr 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={r.id} 
                    className={`border-b border-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.05)] transition-colors ${r.isFlagged ? 'bg-[rgba(239,68,68,0.1)]' : ''}`}
                  >
                    <td className="p-4 flex items-center gap-2">
                      <span className="font-bold">{r.full_name}</span>
                      {r.isFlagged && <AlertTriangle size={14} className="text-[var(--color-danger)]" />}
                    </td>
                    <td className="p-4">
                      <div className="font-bold text-[var(--color-secondary)]">{r.hotel_name}</div>
                      <div className="text-xs text-[var(--color-muted)]">{r.hotel_area}</div>
                    </td>
                    <td className="p-4 font-mono">{r.room_number}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${r.status === 'checked-in' ? 'bg-[rgba(34,197,94,0.1)] text-[var(--color-success)]' : 'bg-[rgba(136,136,136,0.1)] text-[var(--color-muted)]'}`}>
                        {r.status}
                      </span>
                    </td>
                    <td className="p-4 font-mono text-[10px] text-[var(--color-muted)]">
                      <div className="flex items-center gap-2">
                        {r.blockchain_hash}...
                        <CheckCircle size={12} className="text-[var(--color-success)]" />
                      </div>
                    </td>
                  </motion.tr>
                ))}
                {results.length === 0 && (
                  <tr>
                    <td colSpan="5" className="p-8 text-center text-[var(--color-muted)]">No records found matching criteria.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </SidebarLayout>
  );
}
