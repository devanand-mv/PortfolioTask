import React, { useState } from 'react';
import Navbar from './components/Navbar';
import PortfolioMain from './pages/PortfolioMain';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  const [currentPage, setCurrentPage] = useState('portfolio'); // 'portfolio' or 'admin'

  return (
    <div className="app-root">
      {/* Dynamic Backgrounds */}
      <div className="glow-background"></div>
      <div className="grid-background"></div>

      {/* Global Navigation */}
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main Pages */}
      <main>
        {currentPage === 'portfolio' ? (
          <PortfolioMain />
        ) : (
          <AdminDashboard />
        )}
      </main>

      {/* Global Footer */}
      <footer>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Personal Portfolio. Crafted with React, Node, & Prisma.</p>
          <p style={{ fontSize: '0.75rem', marginTop: '6px', color: 'var(--text-muted)' }}>
            Admin Portal available by clicking the button in navigation.
          </p>
        </div>
      </footer>
    </div>
  );
}
