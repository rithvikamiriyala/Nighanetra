import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { UserPlus, AlertTriangle, CheckCircle, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import SidebarLayout from '../components/SidebarLayout';

export default function AddGuest() {
  const [formData, setFormData] = useState({
    full_name: '',
    phone_number: '',
    id_type: 'Aadhaar',
    id_number: '',
    address: '',
    room_number: '',
    guests_count: 1,
    vehicle_number: '',
    check_in_date: new Date().toISOString().split('T')[0]
  });
  
  const [status, setStatus] = useState(null); // null, 'loading', 'success', 'flagged'
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('https://nighanetra-backend.onrender.com/api/hotel/guests', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (res.data.flagged) {
        setStatus('flagged');
      } else {
        setStatus('success');
        setTimeout(() => navigate('/hotel/guests'), 2000);
      }
    } catch (err) {
      console.error(err);
      setStatus(null);
      alert('Error saving record.');
    }
  };

  return (
    <SidebarLayout role="hotel">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8 border-b border-[var(--color-border-glow)] pb-4 flex items-center gap-3">
          <UserPlus className="text-[var(--color-primary)]" size={32} />
          <div>
            <h2 className="text-3xl font-serif text-[var(--color-secondary)]">Register New Guest</h2>
            <p className="text-sm text-[var(--color-muted)]">Secure intelligence entry to digital registry</p>
          </div>
        </div>

        {status === 'success' && (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-[rgba(34,197,94,0.15)] border-2 border-[var(--color-success)] p-4 mb-8 rounded flex items-center gap-4">
            <CheckCircle className="text-[var(--color-success)]" size={32} />
            <div>
              <h3 className="font-bold text-[var(--color-success)] uppercase">Record Secured</h3>
              <p className="text-sm">Guest registered. Blockchain hash generated. Redirecting...</p>
            </div>
          </motion.div>
        )}

        {status === 'flagged' && (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }} 
            animate={{ scale: [1, 1.02, 1], opacity: 1 }} 
            transition={{ repeat: Infinity, duration: 1 }}
            className="bg-[rgba(239,68,68,0.15)] border-2 border-[var(--color-danger)] p-6 mb-8 rounded"
          >
            <div className="flex items-center gap-4 mb-4">
              <AlertTriangle className="text-[var(--color-danger)]" size={48} />
              <div>
                <h3 className="text-2xl font-bold text-[var(--color-danger)] uppercase">WATCHLIST MATCH DETECTED</h3>
                <p className="font-bold text-red-200">Local authorities have been notified via automated SMS.</p>
              </div>
            </div>
            <p className="text-sm text-[var(--color-text-main)] mb-4">
              <strong>Instructions:</strong> Proceed with normal check-in. Do not alert the guest. Maintain typical hospitality operations until law enforcement arrives.
            </p>
            <button onClick={() => navigate('/hotel/guests')} className="px-4 py-2 bg-[var(--color-danger)] text-white rounded font-bold">
              Acknowledge & Continue
            </button>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="glass-card p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs uppercase text-[var(--color-muted)] mb-2 font-bold">Full Name</label>
              <input type="text" name="full_name" value={formData.full_name} onChange={handleChange} required
                className="w-full bg-[rgba(0,0,0,0.5)] border border-[var(--color-border-glow)] rounded px-4 py-3 text-[var(--color-text-main)] focus:border-[var(--color-primary)] outline-none transition-colors" />
            </div>
            <div>
              <label className="block text-xs uppercase text-[var(--color-muted)] mb-2 font-bold">Phone Number</label>
              <input type="tel" name="phone_number" value={formData.phone_number} onChange={handleChange} required
                className="w-full bg-[rgba(0,0,0,0.5)] border border-[var(--color-border-glow)] rounded px-4 py-3 text-[var(--color-text-main)] focus:border-[var(--color-primary)] outline-none transition-colors" />
            </div>
            
            <div>
              <label className="block text-xs uppercase text-[var(--color-muted)] mb-2 font-bold">ID Document Type</label>
              <select name="id_type" value={formData.id_type} onChange={handleChange}
                className="w-full bg-[rgba(0,0,0,0.5)] border border-[var(--color-border-glow)] rounded px-4 py-3 text-[var(--color-text-main)] focus:border-[var(--color-primary)] outline-none transition-colors appearance-none">
                <option>Aadhaar</option>
                <option>Passport</option>
                <option>Voter ID</option>
                <option>Driving License</option>
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase text-[var(--color-muted)] mb-2 font-bold">ID Number</label>
              <input type="text" name="id_number" value={formData.id_number} onChange={handleChange} required
                className="w-full bg-[rgba(0,0,0,0.5)] border border-[var(--color-border-glow)] rounded px-4 py-3 text-[var(--color-text-main)] focus:border-[var(--color-primary)] outline-none transition-colors font-mono" />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs uppercase text-[var(--color-muted)] mb-2 font-bold">Permanent Address</label>
              <textarea name="address" value={formData.address} onChange={handleChange} required rows="2"
                className="w-full bg-[rgba(0,0,0,0.5)] border border-[var(--color-border-glow)] rounded px-4 py-3 text-[var(--color-text-main)] focus:border-[var(--color-primary)] outline-none transition-colors" />
            </div>

            <div>
              <label className="block text-xs uppercase text-[var(--color-muted)] mb-2 font-bold">Room Number</label>
              <input type="text" name="room_number" value={formData.room_number} onChange={handleChange} required
                className="w-full bg-[rgba(0,0,0,0.5)] border border-[var(--color-border-glow)] rounded px-4 py-3 text-[var(--color-text-main)] focus:border-[var(--color-primary)] outline-none transition-colors" />
            </div>
            <div>
              <label className="block text-xs uppercase text-[var(--color-muted)] mb-2 font-bold">Number of Guests</label>
              <input type="number" name="guests_count" min="1" value={formData.guests_count} onChange={handleChange} required
                className="w-full bg-[rgba(0,0,0,0.5)] border border-[var(--color-border-glow)] rounded px-4 py-3 text-[var(--color-text-main)] focus:border-[var(--color-primary)] outline-none transition-colors" />
            </div>

            <div>
              <label className="block text-xs uppercase text-[var(--color-muted)] mb-2 font-bold">Vehicle Number (Optional)</label>
              <input type="text" name="vehicle_number" value={formData.vehicle_number} onChange={handleChange}
                className="w-full bg-[rgba(0,0,0,0.5)] border border-[var(--color-border-glow)] rounded px-4 py-3 text-[var(--color-text-main)] focus:border-[var(--color-primary)] outline-none transition-colors" />
            </div>
            <div>
              <label className="block text-xs uppercase text-[var(--color-muted)] mb-2 font-bold">Check-in Date</label>
              <input type="date" name="check_in_date" value={formData.check_in_date} onChange={handleChange} required
                className="w-full bg-[rgba(0,0,0,0.5)] border border-[var(--color-border-glow)] rounded px-4 py-3 text-[var(--color-text-main)] focus:border-[var(--color-primary)] outline-none transition-colors" />
            </div>
          </div>

          <div className="mt-8 border-t border-[rgba(255,255,255,0.05)] pt-6 flex items-center justify-between">
            <div className="flex items-center gap-2 text-[var(--color-muted)] text-xs">
              <Shield size={16} className="text-[var(--color-primary)]" />
              <span>Data encrypted & hashed to Polygon Network</span>
            </div>
            <button type="submit" disabled={status === 'loading' || status === 'flagged'} className="btn-primary text-lg">
              {status === 'loading' ? 'Encrypting...' : 'Secure & Register Guest'}
            </button>
          </div>
        </form>
      </div>
    </SidebarLayout>
  );
}
