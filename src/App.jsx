import { AnimatePresence } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer.jsx';
import CursorGlow from './components/CursorGlow.jsx';
import ClickRipple from './components/ClickRipple.jsx';
import MouseHighlight from './components/MouseHighlight.jsx';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Jobs from './pages/Jobs.jsx';
import Companies from './pages/Companies.jsx';
import Candidates from './pages/Candidates.jsx';
import Services from './pages/Services.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import LoginRegister from './pages/LoginRegister.jsx';

export default function App() {
  const location = useLocation();

  return (
    <>
      <CursorGlow />
      <ClickRipple />
      <MouseHighlight />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/companies" element={<Companies />} />
          <Route path="/candidates" element={<Candidates />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login-register" element={<LoginRegister />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </>
  );
}
