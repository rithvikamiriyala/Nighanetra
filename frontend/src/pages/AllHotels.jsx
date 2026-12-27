import { useState, useEffect } from 'react';
import axios from 'axios';
import { Building, Search, Activity } from 'lucide-react';
import SidebarLayout from '../components/SidebarLayout';

export default function AllHotels() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('https://nighanetra-backend.onrender.com/api/admin/hotels', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setHotels(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchHotels();
  }, []);

  const filteredHotels = hotels.filter(h => 
    h.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    h.area.toLowerCase().includes(searchTerm.toLowerCase()) ||
    h.owner.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <SidebarLayout role={localStorage.getItem('role') || 'admin'}>
      <div className="mb-8 border-b border-[var(--color-border-glow)] pb-4 flex items-center gap-3">
        <Building className="text-[var(--color-primary)]" size={32} />
        <div>
          <h2 className="text-3xl font-serif text-[var(--color-secondary)]">Network Nodes</h2>
          <p className="text-sm text-[var(--color-muted)]">Active hotels connected to digital registry</p>
        </div>
      </div>

      <div className="mb-6 relative">
        <input 
          type="text" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Filter by Hotel Name, Area, or Owner..."
          className="w-full max-w-md bg-[rgba(0,0,0,0.5)] border border-[var(--color-border-glow)] rounded pl-10 pr-4 py-3 text-[var(--color-text-main)] focus:outline-none focus:border-[var(--color-primary)] transition-colors"
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted)]" size={18} />
      </div>

      <div className="glass-card overflow-hidden">
        {loading ? (
          <div className="p-12 flex justify-center text-[var(--color-primary)]"><Activity className="animate-spin" size={32} /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead>
                <tr className="bg-[rgba(255,255,255,0.02)] text-[var(--color-muted)] border-b border-[rgba(255,255,255,0.05)]">
                  <th className="p-4 font-medium uppercase tracking-wider">Node ID</th>
                  <th className="p-4 font-medium uppercase tracking-wider">Hotel Name & Location</th>
                  <th className="p-4 font-medium uppercase tracking-wider">Owner Contact</th>
                  <th className="p-4 font-medium uppercase tracking-wider">Capacity</th>
                  <th className="p-4 font-medium uppercase tracking-wider text-right">Intel Records</th>
                  <th className="p-4 font-medium uppercase tracking-wider text-right">Active Targets</th>
                </tr>
              </thead>
              <tbody>
                {filteredHotels.map((h) => (
                  <tr 
                    key={h.id} 
                    className="border-b border-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.05)] transition-colors"
                  >
                    <td className="p-4 font-mono text-[var(--color-muted)]">N-{h.id.toString().padStart(4, '0')}</td>
                    <td className="p-4">
                      <div className="font-bold text-[var(--color-text-main)] text-lg">{h.name}</div>
                      <div className="text-[var(--color-secondary)] text-xs">{h.area}</div>
                    </td>
                    <td className="p-4">
                      <div className="font-bold">{h.owner}</div>
                      <div className="text-[var(--color-muted)] text-xs">{h.phone}</div>
                    </td>
                    <td className="p-4 text-center">
                      <span className="px-2 py-1 bg-[rgba(255,255,255,0.05)] rounded text-xs">{h.rooms} Rooms</span>
                    </td>
                    <td className="p-4 text-right font-bold text-[var(--color-primary)] text-lg">
                      {h.total_records}
                    </td>
                    <td className="p-4 text-right font-bold text-[var(--color-success)] text-lg">
                      {h.active_guests}
                    </td>
                  </tr>
                ))}
                {filteredHotels.length === 0 && (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-[var(--color-muted)]">No active nodes match criteria.</td>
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
