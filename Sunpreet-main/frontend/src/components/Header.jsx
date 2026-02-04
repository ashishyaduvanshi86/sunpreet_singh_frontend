import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';

const navLinks = [
  { label: "1:1 COACHING", href: "/coaching" },
  { label: "TRAINING APP", href: "/training-app" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT", href: "/contact" },
  { label: "BLOG", href: "/blog" }
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const renderNavLinks = () => {
    const items = [];
    for (let i = 0; i < navLinks.length; i++) {
      const isActive = location.pathname === navLinks[i].href;
      items.push(
        <Link
          key={navLinks[i].label}
          to={navLinks[i].href}
          className={`text-sm font-medium tracking-wide transition-colors duration-200 ${
            isActive ? 'text-[#bfa37c]' : 'text-white/90 hover:text-white'
          }`}
        >
          {navLinks[i].label}
        </Link>
      );
    }
    return items;
  };

  const renderMobileNavLinks = () => {
    const items = [];
    for (let i = 0; i < navLinks.length; i++) {
      const isActive = location.pathname === navLinks[i].href;
      items.push(
        <Link
          key={navLinks[i].label}
          to={navLinks[i].href}
          className={`px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-200 ${
            isActive ? 'text-[#bfa37c] bg-white/5' : 'text-white/90 hover:text-white hover:bg-white/5'
          }`}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          {navLinks[i].label}
        </Link>
      );
    }
    return items;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#0d2930]/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/">
            <Logo variant="header" />
          </Link>

          <nav className="hidden lg:flex items-center space-x-8">
            {renderNavLinks()}
          </nav>

          <div className="hidden lg:block">
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3 bg-[#bfa37c] text-[#0d2930] font-semibold text-sm tracking-wide rounded hover:bg-[#d4b88f] transition-all duration-300 transform hover:scale-105"
            >
              APPLY FOR COACHING
            </Link>
          </div>

          <button
            className="lg:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-20 left-0 right-0 bg-[#0d2930]/98 backdrop-blur-md border-t border-white/10">
            <nav className="flex flex-col py-4">
              {renderMobileNavLinks()}
              <div className="px-6 py-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center w-full px-6 py-3 bg-[#bfa37c] text-[#0d2930] font-semibold text-sm tracking-wide rounded hover:bg-[#d4b88f] transition-all duration-300"
                >
                  APPLY FOR COACHING
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
