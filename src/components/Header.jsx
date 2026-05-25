import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function Header({ toggleMenu, menuOpen }) {
  const [showProfile, setShowProfile] = useState(false);

  const handleLogout = () => {
    alert('Logout functionality - implement as needed');
    setShowProfile(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-header text-white shadow-md">
      <div className="flex items-center justify-between h-20 px-6">
        {/* Left Section */}
        <div className="flex items-center gap-4 flex-1">
          <button
            className="block md:hidden bg-transparent border-none text-white text-2xl cursor-pointer p-1 rounded-lg hover:bg-secondary transition-colors"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span>☰</span>
          </button>
          <Link to="/" className="flex items-center gap-2 no-underline text-white font-bold text-xl hover:opacity-90 transition-opacity">
            <span className="text-[28px]">📋</span>
            <span className="hidden sm:inline tracking-wider">EnquiryMS</span>
          </Link>
        </div>

        {/* Center Title */}
        <h1 className="hidden md:block m-0 text-2xl flex-[2] text-center font-semibold">
          Enquiry Management System
        </h1>

        {/* Right Section - User Profile */}
        <div className="relative flex-1 flex justify-end">
          <button
            className="bg-transparent border-2 border-white text-white w-10 h-10 rounded-full cursor-pointer text-xl flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all"
            onClick={() => setShowProfile(!showProfile)}
            title="User Profile"
          >
            <span>👤</span>
          </button>

          {showProfile && (
            <div className="absolute top-full right-0 bg-white text-primary rounded-lg shadow-[0_8px_16px_rgba(0,0,0,0.2)] min-w-[200px] mt-2.5 overflow-hidden animate-slide-down">
              {/* Profile Info */}
              <div className="p-4 border-b border-border-light">
                <p className="m-0 font-bold text-sm">Admin User</p>
                <p className="mt-1 text-xs text-text-muted">admin@example.com</p>
              </div>

              {/* Menu Items */}
              <div className="flex flex-col py-2">
                <button className="w-full bg-transparent border-none py-3 px-4 text-left cursor-pointer text-sm text-primary flex items-center gap-2.5 hover:bg-border-light transition-colors font-[inherit]">
                  <span>⚙️</span>
                  Settings
                </button>
                <button
                  className="w-full bg-transparent border-none py-3 px-4 text-left cursor-pointer text-sm text-danger flex items-center gap-2.5 hover:bg-danger/10 transition-colors font-[inherit]"
                  onClick={handleLogout}
                >
                  <span>🚪</span>
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
