import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';

/**
 * Navbar — sticky top navigation bar.
 * Becomes opaque with blur on scroll. Contains logo, nav links,
 * search icon, and profile avatar.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Listen for scroll to toggle background opacity
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Helper to check active link
  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__left">
        {/* Logo */}
        <Link to="/home" className="navbar__logo">
          NETFLIX
        </Link>

        {/* Desktop links */}
        <ul className="navbar__links">
          <li>
            <Link to="/home" className={isActive('/home') ? 'active' : ''}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/browse" className={isActive('/browse') ? 'active' : ''}>
              Browse
            </Link>
          </li>
          <li>
            <Link to="/search" className={isActive('/search') ? 'active' : ''}>
              Search
            </Link>
          </li>
        </ul>
      </div>

      <div className="navbar__right">
        {/* Search button */}
        <button
          className="navbar__icon-btn"
          onClick={() => navigate('/search')}
          aria-label="Search"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </button>

        {/* Profile avatar */}
        <button
          className="navbar__profile"
          onClick={() => navigate('/')}
          aria-label="Switch Profile"
        >
          <div className="navbar__avatar">👤</div>
        </button>

        {/* Mobile hamburger */}
        <button
          className="navbar__hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span className={`hamburger-line ${menuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${menuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${menuOpen ? 'open' : ''}`}></span>
        </button>
      </div>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div className="navbar__mobile-menu" onClick={() => setMenuOpen(false)}>
          <Link to="/home" className={isActive('/home') ? 'active' : ''}>Home</Link>
          <Link to="/browse" className={isActive('/browse') ? 'active' : ''}>Browse</Link>
          <Link to="/search" className={isActive('/search') ? 'active' : ''}>Search</Link>
          <Link to="/">Switch Profile</Link>
        </div>
      )}
    </nav>
  );
}
