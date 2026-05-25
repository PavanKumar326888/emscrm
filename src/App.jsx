import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import IntakeForm from './components/IntakeForm';

export default function EnquiryManagementSystem() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleMenu = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <Router>
      <div className="flex flex-col h-screen bg-bg-app">
        <Header toggleMenu={toggleMenu} menuOpen={sidebarOpen} />
        <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
        <main className="flex-1 overflow-y-auto md:ml-64 transition-[margin-left] duration-300">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/intake" element={<IntakeForm />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
