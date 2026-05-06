import { Link } from 'react-router-dom';
import { navItems } from '../data/content.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div>
          <Link className="brand" to="/">
            <span className="logo-mark">N</span>
            <span>Nexora<small>Talent OS</small></span>
          </Link>
          <p>Recruitment-tech consultancy for companies that need verified shortlists, smarter screening, and a cleaner hiring pipeline.</p>
        </div>
        <div>
          <h3>Navigate</h3>
          {navItems.map((item) => <Link key={item.path} to={item.path}>{item.label}</Link>)}
        </div>
        <div>
          <h3>Contact</h3>
          <a href="mailto:hello@nexoratalent.co">hello@nexoratalent.co</a>
          <a href="tel:+919876543210">+91 98765 43210</a>
          <span>Bengaluru, India</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>Copyright 2026 Nexora Talent. All rights reserved.</span>
        <span>Human recruitment judgment, enhanced by workflow intelligence.</span>
      </div>
    </footer>
  );
}
