import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Search, Download, AlertTriangle, CheckCircle, Database } from 'lucide-react';
import SidebarLayout from '../components/SidebarLayout';

export default function GuestRecords() {
  const [guests, setGuests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchGuests = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('https://nighanetra-backend.onrender.com/api/hotel/guests', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setGuests(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchGuests();
  }, []);

  const filteredGuests = guests.filter(g => 
    g.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    g.id_number.includes(searchTerm) ||
    g.room_number.includes(searchTerm)
  );

  return (
    <SidebarLayout role="hotel">
      <div className="mb-8 border-b border-[var(--color-border-glow)] pb-4 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <Database className="text-[var(--color-primary)]" size={32} />
          <div>
            <h2 className="text-3xl font-serif text-[var(--color-secondary)]">Secure Guest Registry</h2>
            <p className="text-sm text-[var(--color-muted)]">Encrypted local intelligence database</p>
          </div>
        </div>
        <button className="flex items-center gap-2 btn-primary py-2 px-4 text-sm bg-transparent border border-[var(--color-primary)] hover:bg-[rgba(232,135,26,0.1)]">
          <Download size={16} /> Export CSV Report
        </button>
      </div>

      <div className="mb-6 relative">
        <input 
          type="text" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Filter by Name, ID, or Room..."
          className="w-full max-w-md bg-[rgba(0,0,0,0.5)] border border-[var(--color-border-glow)] rounded pl-10 pr-4 py-2 text-[var(--color-text-main)] focus:outline-none focus:border-[var(--color-primary)] transition-colors"
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted)]" size={18} />
      </div>

      <div className="glass-card overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-[var(--color-primary)]">Decrypting Records...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead>
                <tr className="bg-[rgba(255,255,255,0.02)] text-[var(--color-muted)] border-b border-[rgba(255,255,255,0.05)]">
                  <th className="p-4 font-medium uppercase tracking-wider">Guest Name</th>
                  <th className="p-4 font-medium uppercase tracking-wider">Contact</th>
                  <th className="p-4 font-medium uppercase tracking-wider">ID Details</th>
                  <th className="p-4 font-medium uppercase tracking-wider">Room</th>
                  <th className="p-4 font-medium uppercase tracking-wider">Duration</th>
                  <th className="p-4 font-medium uppercase tracking-wider">Status</th>
                  <th className="p-4 font-medium uppercase tracking-wider">Integrity Hash</th>
                </tr>
              </thead>
              <tbody>
                {filteredGuests.map((g, idx) => {
                  const isFlagged = g.id_number === 'DL9900112233' || g.id_number === 'XYZ123SUSPECT' || g.id_number === 'AB0099887766'; // Demo mock check
                  return (
                    <motion.tr 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      key={g.id} 
                      className={`border-b border-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.05)] transition-colors ${isFlagged ? 'bg-[rgba(239,68,68,0.1)]' : ''}`}
                    >
                      <td className="p-4">
                        <div className="font-bold flex items-center gap-2">
                          {g.full_name}
                          {isFlagged && <AlertTriangle size={14} className="text-[var(--color-danger)]" />}
                        </div>
                        <div className="text-[10px] text-[var(--color-muted)] mt-1">{g.address?.substring(0, 20)}...</div>
                      </td>
                      <td className="p-4">{g.phone_number}</td>
                      <td className="p-4">
                        <div className="text-[var(--color-secondary)]">{g.id_type}</div>
                        <div className="font-mono text-xs">{g.id_number}</div>
                      </td>
                      <td className="p-4 font-bold text-lg">{g.room_number}</td>
                      <td className="p-4 text-xs">
                        <div>In: {new Date(g.check_in_date).toLocaleDateString()}</div>
                        {g.check_out_date && <div className="text-[var(--color-muted)]">Out: {new Date(g.check_out_date).toLocaleDateString()}</div>}
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${g.status === 'checked-in' ? 'bg-[rgba(34,197,94,0.1)] text-[var(--color-success)]' : 'bg-[rgba(136,136,136,0.1)] text-[var(--color-muted)]'}`}>
                          {g.status}
                        </span>
                      </td>
                      <td className="p-4 font-mono text-[10px] text-[var(--color-muted)]">
                        {g.blockchain_hash ? (
                          <div className="flex items-center gap-1">
                            {g.blockchain_hash.substring(0, 16)}...
                            <CheckCircle size={10} className="text-[var(--color-success)]" />
                          </div>
                        ) : 'Pending'}
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </SidebarLayout>
  );
}
