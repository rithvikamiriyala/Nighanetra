import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Menu, X, LogOut, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SidebarLayout({ children, role }) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/login');
  };

  const menuItems = {
    hotel: [
      { name: 'Dashboard', path: '/hotel' },
      { name: 'Add Guest', path: '/hotel/add-guest' },
      { name: 'Guest Records', path: '/hotel/guests' },
    ],
    police: [
      { name: 'Search Guests', path: '/police' },
      { name: 'Watchlist Alerts', path: '/police/alerts' },
      { name: 'All Hotels', path: '/admin/hotels' },
    ],
    admin: [
      { name: 'Dashboard', path: '/admin' },
      { name: 'Manage Hotels', path: '/admin/hotels' },
    ]
  };

  const links = menuItems[role] || [];

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text-main)] flex">
      {/* Mobile Menu Toggle */}
      <button 
        className="md:hidden fixed top-4 right-4 z-50 p-2 bg-[var(--color-card)] border border-[var(--color-border-glow)] rounded text-[var(--color-primary)]"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X /> : <Menu />}
      </button>

      {/* Sidebar */}
      <AnimatePresence>
        {(isOpen || window.innerWidth >= 768) && (
          <motion.div 
            initial={{ x: -250 }}
            animate={{ x: 0 }}
            exit={{ x: -250 }}
            className="fixed md:static inset-y-0 left-0 w-64 bg-[var(--color-sidebar)] border-r border-[var(--color-border-glow)] z-40 flex flex-col shadow-[0_0_20px_rgba(232,135,26,0.1)]"
          >
            <div className="p-6 flex items-center gap-3 border-b border-[rgba(255,255,255,0.05)]">
              <Eye className="text-[var(--color-primary)]" size={30} />
              <h1 className="font-serif text-2xl tracking-widest text-[var(--color-secondary)]">NIGHA</h1>
            </div>

            <nav className="flex-1 p-4 space-y-2 mt-4">
              {links.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link 
                    key={link.name} 
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={"block px-4 py-3 rounded transition-all duration-300 " + (isActive ? "bg-[rgba(232,135,26,0.1)] text-[var(--color-primary)] border-l-4 border-[var(--color-primary)] font-bold" : "text-[var(--color-muted)] hover:bg-[rgba(255,255,255,0.05)] hover:text-white")}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 border-t border-[rgba(255,255,255,0.05)]">
              <button 
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 text-[var(--color-danger)] hover:bg-[rgba(239,68,68,0.1)] rounded transition-colors"
              >
                <LogOut size={18} />
                <span className="font-bold">Secure Logout</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 md:ml-0 overflow-y-auto h-screen relative">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDQwIEwgNDAgNDAgNDAgMCBMIDAgMCBaIiBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoMjMyLCAxMzUsIDI2LCAwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50 pointer-events-none" />
        
        <div className="p-4 md:p-8 relative z-10">
          {children}
        </div>
      </main>
    </div>
  );
}
