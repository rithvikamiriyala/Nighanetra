import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Eye, Shield, Search, Database, X, CheckCircle2, Info } from 'lucide-react';

const hotels = [
  { name: 'Hotel Sitara Grand', area: 'LB Nagar', rooms: 45 },
  { name: 'Minerva Grand', area: 'Kondapur', rooms: 60 },
  { name: 'Sri Sai International', area: 'Miyapur', rooms: 30 },
  { name: 'Swagath Grand', area: 'Attapur', rooms: 55 },
  { name: 'Koti Residency', area: 'Koti', rooms: 40 },
  { name: 'Srinivasa Lodge', area: 'Dilsukhnagar', rooms: 25 },
  { name: 'Vijaya Residency', area: 'Kukatpally', rooms: 50 },
  { name: 'Sudha International', area: 'Secunderabad', rooms: 35 },
  { name: 'Kakatiya Lodge', area: 'Ameerpet', rooms: 20 },
  { name: 'Manasa Residency', area: 'Madhapur', rooms: 45 },
  { name: 'Sri Venkateswara', area: 'Banjara Hills', rooms: 65 },
  { name: 'Haritha Palace', area: 'Jubilee Hills', rooms: 70 },
  { name: 'Surya Grand', area: 'Gachibowli', rooms: 80 },
  { name: 'Anand Bhavan', area: 'Nampally', rooms: 25 },
  { name: 'Saibaba Residency', area: 'Chaderghat', rooms: 30 },
  { name: 'Green Fields', area: 'Shamshabad', rooms: 50 },
  { name: 'Royal Residency', area: 'Tarnaka', rooms: 40 },
  { name: 'Sriram Residency', area: 'Uppal', rooms: 35 },
  { name: 'Deccan Residency', area: 'Tolichowki', rooms: 60 },
  { name: 'Sri Lakshmi Grand', area: 'Mehdipatnam', rooms: 45 }
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [showLearnMore, setShowLearnMore] = useState(false);

  return (
    <div className="min-h-screen text-gray-100 font-sans">
      <header className="py-6 border-b border-[var(--color-border-glow)] glass-card rounded-none text-center sticky top-0 z-50">
        <h2 className="text-xl md:text-2xl font-serif text-[var(--color-secondary)] uppercase tracking-widest">
          Government of Telangana
        </h2>
        <h3 className="text-sm md:text-lg text-[var(--color-muted)] mt-1">Rangareddy District Collectorate</h3>
        <p className="text-xs md:text-sm text-[var(--color-primary)] mt-1 font-bold tracking-wide">
          Telangana Police Digital Monitoring Portal
        </p>
      </header>

      <main className="container mx-auto px-4 py-16">
        <section className="text-center mb-24">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="flex justify-center mb-8"
          >
            <div className="relative">
              <Eye size={120} className="text-[var(--color-primary)] opacity-80" />
              <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute inset-0 bg-[var(--color-primary)] rounded-full blur-[50px] -z-10"
              />
            </div>
          </motion.div>

          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-6xl md:text-8xl font-serif mb-4 tracking-wider gold-glow inline-block px-8 py-2 rounded-lg bg-[rgba(26,26,26,0.5)] border border-[var(--color-border-glow)]"
          >
            NIGHANETRA
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="text-2xl md:text-3xl italic text-[var(--color-secondary)] font-serif mb-12"
          >
            “The Eye That Never Closes”
          </motion.p>

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="flex flex-col md:flex-row justify-center items-center gap-6"
          >
            <button 
              onClick={() => navigate('/login')}
              className="btn-primary text-xl px-12 py-4 w-full md:w-auto"
            >
              Secure Login
            </button>
            <button 
              onClick={() => setShowLearnMore(true)}
              className="glass-card text-[var(--color-text-main)] hover:text-[var(--color-primary)] transition-colors text-lg px-10 py-4 w-full md:w-auto border border-[var(--color-border-glow)]"
            >
              Learn More
            </button>
          </motion.div>
        </section>

        <section className="mb-24 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-card p-8 flex items-start gap-4">
              <Shield className="text-[var(--color-primary)] mt-1" size={32} />
              <div>
                <h3 className="text-xl font-bold mb-2">Tamper-Proof Records</h3>
                <p className="text-[var(--color-muted)]">Digital hotel guest intelligence and verification platform for Rangareddy District secured by Polygon blockchain.</p>
              </div>
            </div>
            <div className="glass-card p-8 flex items-start gap-4">
              <Search className="text-[var(--color-primary)] mt-1" size={32} />
              <div>
                <h3 className="text-xl font-bold mb-2">Watchlist Detection</h3>
                <p className="text-[var(--color-muted)]">Real-time monitoring and instant alerts triggered when suspected individuals attempt to check-in.</p>
              </div>
            </div>
            <div className="glass-card p-8 flex items-start gap-4 md:col-span-2">
              <Database className="text-[var(--color-primary)] mt-1" size={32} />
              <div>
                <h3 className="text-xl font-bold mb-2">Instant Police Intelligence Access</h3>
                <p className="text-[var(--color-muted)]">District-wide searchable registry eliminating old paper guest registers with a secure digital platform.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-center mb-12 text-[var(--color-secondary)]">Registered Hotels in Network</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {hotels.map((hotel, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-card p-6 text-center border-t-2 border-t-[var(--color-primary)]"
              >
                <h4 className="font-bold text-lg mb-2 text-gray-200">{hotel.name}</h4>
                <p className="text-[var(--color-muted)] text-sm mb-3">{hotel.area}</p>
                <span className="inline-block px-3 py-1 bg-[rgba(232,135,26,0.1)] text-[var(--color-primary)] rounded-full text-xs font-semibold">
                  {hotel.rooms} Rooms
                </span>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      {/* Learn More Modal */}
      <AnimatePresence>
        {showLearnMore && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass-card w-full max-w-3xl max-h-[90vh] overflow-y-auto relative p-8 md:p-12 border-t-4 border-t-[var(--color-primary)]"
            >
              <button 
                onClick={() => setShowLearnMore(false)}
                className="absolute top-6 right-6 text-gray-400 hover:text-[var(--color-primary)] transition-colors"
              >
                <X size={32} />
              </button>

              <div className="flex items-center gap-4 mb-8">
                <Info size={40} className="text-[var(--color-primary)]" />
                <h2 className="text-4xl font-serif text-[var(--color-secondary)]">About Nighanetra</h2>
              </div>

              <div className="space-y-8 text-lg text-gray-300 leading-relaxed">
                <section>
                  <h3 className="text-2xl font-serif text-white mb-3">What is Nighanetra?</h3>
                  <p>
                    <span className="text-[var(--color-primary)] font-bold">Nighanetra</span> (meaning "The Watchful Eye") is a next-generation Digital Guest Registry and Intelligence Portal developed for the <span className="text-white">Rangareddy District Police</span>. 
                    It transforms the archaic manual guest logging system into a sophisticated, unified digital network that connects every hotel, lodge, and guest house directly with law enforcement.
                  </p>
                </section>

                <section>
                  <h3 className="text-2xl font-serif text-white mb-4">How It Helps Us?</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex gap-3 items-start">
                      <CheckCircle2 className="text-[var(--color-primary)] shrink-0 mt-1" size={20} />
                      <p><span className="text-white font-bold">Instant Verification:</span> Real-time cross-referencing of guest identities against police watchlists.</p>
                    </div>
                    <div className="flex gap-3 items-start">
                      <CheckCircle2 className="text-[var(--color-primary)] shrink-0 mt-1" size={20} />
                      <p><span className="text-white font-bold">Tamper-Proof Data:</span> Every entry is digitally signed and secured, preventing retroactive data manipulation.</p>
                    </div>
                    <div className="flex gap-3 items-start">
                      <CheckCircle2 className="text-[var(--color-primary)] shrink-0 mt-1" size={20} />
                      <p><span className="text-white font-bold">Rapid Response:</span> Automated alerts to local stations if a flagged individual attempts to check in anywhere in the district.</p>
                    </div>
                    <div className="flex gap-3 items-start">
                      <CheckCircle2 className="text-[var(--color-primary)] shrink-0 mt-1" size={20} />
                      <p><span className="text-white font-bold">Centralized Intelligence:</span> Eliminates the need for physical inspections, providing a district-wide birds-eye view of all visitors.</p>
                    </div>
                  </div>
                </section>

                <section>
                  <h3 className="text-2xl font-serif text-white mb-3">Technical Infrastructure</h3>
                  <div className="space-y-4">
                    <p>
                      Built on a high-availability cloud architecture, Nighanetra utilizes <span className="text-[var(--color-secondary)]">256-bit AES encryption</span> for all data at rest and in transit. The system architecture is designed to handle thousands of concurrent registrations without latency, ensuring that the police response time remains under seconds.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                      <div className="p-4 bg-white/5 rounded-lg border border-white/10 text-center">
                        <div className="text-[var(--color-primary)] font-bold text-xl mb-1">99.9%</div>
                        <div className="text-xs uppercase tracking-widest text-gray-400">Uptime</div>
                      </div>
                      <div className="p-4 bg-white/5 rounded-lg border border-white/10 text-center">
                        <div className="text-[var(--color-primary)] font-bold text-xl mb-1">Encrypted</div>
                        <div className="text-xs uppercase tracking-widest text-gray-400">End-to-End</div>
                      </div>
                      <div className="p-4 bg-white/5 rounded-lg border border-white/10 text-center">
                        <div className="text-[var(--color-primary)] font-bold text-xl mb-1">Blockchain</div>
                        <div className="text-xs uppercase tracking-widest text-gray-400">Audit Trail</div>
                      </div>
                    </div>
                  </div>
                </section>

                <section className="bg-[rgba(232,135,26,0.05)] p-6 rounded-lg border border-[var(--color-border-glow)]">
                  <h3 className="text-xl font-serif text-white mb-2">Our Vision</h3>
                  <p className="italic">
                    "To leverage digital innovation in ensuring that the Rangareddy District remains a safe and secure environment for all residents and visitors through transparent and efficient monitoring."
                  </p>
                </section>
              </div>

              <div className="mt-12 flex justify-center">
                <button 
                  onClick={() => setShowLearnMore(false)}
                  className="btn-primary px-8 py-3"
                >
                  Understood
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="border-t border-[var(--color-border-glow)] glass-card rounded-none py-8 mt-12 text-center text-sm text-[var(--color-muted)]">
        <p className="font-bold text-[var(--color-text-main)] mb-1">Nighanetra v1.0</p>
        <p>Rangareddy District | Telangana Police</p>
        <p className="mt-2 text-xs">Powered by Telangana Digital Intelligence Network</p>
      </footer>
    </div>
  );
}
