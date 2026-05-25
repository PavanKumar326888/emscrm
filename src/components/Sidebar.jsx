import { Link } from 'react-router-dom';

const navLinkClass =
  'flex items-center gap-3 py-3 px-4 rounded-lg text-white no-underline cursor-pointer text-base font-medium w-full hover:bg-[rgba(53,49,57,0.99)] hover:translate-x-1 transition-all';

const navButtonClass =
  'flex items-center gap-3 py-3 px-4 rounded-lg text-white bg-transparent border-none cursor-pointer text-base font-medium w-full text-left hover:bg-[rgba(53,49,57,0.99)] hover:translate-x-1 transition-all font-[inherit]';

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed top-20 inset-x-0 bottom-0 bg-black/50 z-[39] md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`w-64 bg-sidebar/95 text-white py-5 h-[calc(100vh-80px)] fixed top-20 z-40 overflow-y-auto transition-[left] duration-300 ${isOpen ? 'left-0' : '-left-64'} md:left-0`}
      >
        {/* Close Button (Mobile Only) */}
        <button
          className="absolute top-4 right-4 text-2xl bg-transparent border-none text-white cursor-pointer p-1 rounded hover:bg-white/10 transition-colors block md:hidden"
          onClick={onClose}
          aria-label="Close menu"
        >
          ✕
        </button>

        {/* Navigation */}
        <nav className="flex flex-col gap-2 p-4">
          <Link to="/" className={navLinkClass} onClick={onClose}>
            <span className="text-xl">📊</span>
            <span className="flex-1">Dashboard</span>
          </Link>

          <Link to="/intake" className={navLinkClass} onClick={onClose}>
            <span className="text-xl">📝</span>
            <span className="flex-1">New Enquiry</span>
          </Link>

          <hr className="my-2.5 border-t border-t-[rgba(104,12,12,0.2)]" />

          <button className={navButtonClass}>
            <span className="text-xl">⚙️</span>
            <span className="flex-1">Settings</span>
          </button>

          <button className={navButtonClass}>
            <span className="text-xl">📚</span>
            <span className="flex-1">Help & Support</span>
          </button>
        </nav>
      </aside>
    </>
  );
}
