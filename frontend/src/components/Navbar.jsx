import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Building2, Phone, MessageCircle } from "lucide-react";
import { PHONE_NUMBER, WHATSAPP_NUMBER, COMPANY_NAME } from "../config";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Marriage Lawns", path: "/lawn" },
  { label: "Rooms", path: "/rooms" },
  { label: "Brick Supply", path: "/bricks" },
  { label: "About Us", path: "/about" },
  { label: "Contact", path: "/contact" }
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const activeStyle = ({ isActive }) =>
    `transition-colors duration-200 py-2 border-b-2 ${
      isActive
        ? "border-brand-rust text-brand-rust font-bold"
        : "border-transparent text-slate-700 hover:text-brand-rust"
    }`;

  const mobileActiveStyle = ({ isActive }) =>
    `block px-4 py-3 text-lg rounded-lg font-semibold transition-all ${
      isActive
        ? "bg-brand-rust/10 text-brand-rust pl-6"
        : "text-slate-800 hover:bg-slate-50 pl-4"
    }`;

  return (
    <header className="sticky top-0 z-40 bg-brand-cream/90 backdrop-blur-md border-b border-brand-beige/30 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo / Brand */}
          <Link to="/" className="flex items-center gap-2" onClick={closeMenu}>
            <div className="bg-brand-rust text-white p-2 rounded-lg shadow-sm">
              <Building2 size={24} />
            </div>
            <span className="text-xl font-extrabold text-brand-navy tracking-tight">
              {COMPANY_NAME}
            </span>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex space-x-8 text-sm font-semibold">
            {navLinks.map((link) => (
              <NavLink key={link.path} to={link.path} className={activeStyle}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Call/Enquire CTAs */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={`tel:${PHONE_NUMBER.replace(/\s+/g, "")}`}
              className="flex items-center gap-2 text-slate-700 hover:text-brand-rust font-semibold transition-colors"
            >
              <Phone size={18} className="text-brand-accent" />
              <span>Call Now</span>
            </a>
            <Link
              to="/contact?enquiry=general"
              className="bg-brand-rust hover:bg-brand-terracotta text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Enquire Now
            </Link>
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={`tel:${PHONE_NUMBER.replace(/\s+/g, "")}`}
              className="p-2 text-slate-700 hover:text-brand-rust transition-colors"
              aria-label="Call Business"
            >
              <Phone size={22} />
            </a>
            <button
              onClick={toggleMenu}
              type="button"
              className="p-2 rounded-md text-slate-700 hover:text-brand-rust hover:bg-slate-100 focus:outline-none"
              aria-expanded={isOpen}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 top-20 z-30 bg-slate-900/40 backdrop-blur-sm" onClick={closeMenu}>
          <div
            className="bg-brand-cream border-b border-brand-beige/40 shadow-xl p-6 transition-all duration-300 transform scale-y-100 origin-top"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="space-y-2 mb-6">
              {navLinks.map((link) => (
                <NavLink key={link.path} to={link.path} className={mobileActiveStyle} onClick={closeMenu}>
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <div className="grid grid-cols-2 gap-4">
              <a
                href={`tel:${PHONE_NUMBER.replace(/\s+/g, "")}`}
                className="flex items-center justify-center gap-2 border border-brand-beige text-slate-800 py-3 rounded-lg font-bold text-center hover:bg-slate-50 transition-all"
              >
                <Phone size={18} />
                Call Now
              </a>
              <Link
                to="/contact?enquiry=general"
                className="flex items-center justify-center gap-2 bg-brand-rust text-white py-3 rounded-lg font-bold text-center shadow-md hover:bg-brand-terracotta transition-all"
                onClick={closeMenu}
              >
                Enquire Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
