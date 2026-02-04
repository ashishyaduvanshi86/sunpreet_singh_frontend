import React from 'react';
import { Instagram, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

const footerLinks = [
  { label: "1:1 COACHING", href: "/coaching" },
  { label: "TRAINING APP", href: "/training-app" },
  { label: "ABOUT", href: "/about" },
  { label: "BLOG", href: "/blog" },
  { label: "CONTACT", href: "/contact" }
];

const Footer = () => {
  const renderLinks = () => {
    const items = [];
    for (let i = 0; i < footerLinks.length; i++) {
      items.push(
        <li key={i}>
          <Link
            to={footerLinks[i].href}
            className="text-white/60 hover:text-[#bfa37c] transition-colors duration-300 text-sm tracking-wide"
          >
            {footerLinks[i].label}
          </Link>
        </li>
      );
    }
    return items;
  };

  return (
    <footer className="bg-[#0a1f25] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <Logo variant="text" />
            </Link>
            <p className="text-white/60 mb-6 max-w-md">
              Strength, mobility, and skill coaching for people who want to move well for decades, not just days.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#bfa37c] hover:text-[#0d2930] transition-all duration-300"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#bfa37c] hover:text-[#0d2930] transition-all duration-300"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide">NAVIGATION</h4>
            <ul className="space-y-3">
              {renderLinks()}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide">GET STARTED</h4>
            <div className="space-y-4">
              <Link
                to="/contact"
                className="block w-full text-center px-6 py-3 bg-[#bfa37c] text-[#0d2930] font-semibold text-sm tracking-wide rounded hover:bg-[#d4b88f] transition-all duration-300"
              >
                APPLY FOR COACHING
              </Link>
              <a
                href="https://apps.apple.com/app/trybe-training/id1447749298"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center px-6 py-3 border border-white/20 text-white font-semibold text-sm tracking-wide rounded hover:bg-white/10 transition-all duration-300"
              >
                GET THE APP
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">
              © 2025 Sunpreet Singh Coaching. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#privacy" className="text-white/40 hover:text-white/70 text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#terms" className="text-white/40 hover:text-white/70 text-sm transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
