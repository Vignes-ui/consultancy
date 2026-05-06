import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { navItems } from '../data/content.js';
import { useTheme } from './ThemeProvider.jsx';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <Link className="brand" to="/" onClick={() => setOpen(false)}>
        <span className="logo-mark">N</span>
        <span>Nexora<small>Talent OS</small></span>
      </Link>
      <nav className={`nav-menu ${open ? 'open' : ''}`}>
        {navItems.map((item) => (
          <NavLink key={item.path} to={item.path} onClick={() => setOpen(false)}>
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="nav-actions">
        <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
          <span className={theme === 'dark' ? 'active' : ''}><Moon size={15} />Dark</span>
          <span className={theme === 'light' ? 'active' : ''}><Sun size={15} />Light</span>
        </button>
        <NavLink className="login-link" to="/login-register">Login</NavLink>
        <NavLink className="glow-cta" to="/contact">Book Consultation</NavLink>
        <button className="menu-button" type="button" onClick={() => setOpen((value) => !value)} aria-label="Toggle navigation">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
