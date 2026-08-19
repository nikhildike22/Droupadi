import React from "react";
import { Link } from "react-router-dom";
import { Building2, Phone, Mail, MapPin, Instagram, Facebook, MessageCircle } from "lucide-react";
import { PHONE_NUMBER, EMAIL_ADDRESS, BUSINESS_ADDRESS, COMPANY_NAME, WHATSAPP_NUMBER } from "../config";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-slate-300 border-t border-slate-800">
      {/* Top Footer Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Column 1: Company Profile */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-brand-rust text-white p-2 rounded-lg">
                <Building2 size={22} />
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                {COMPANY_NAME}
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Serving our community with premium wedding celebrations, comfortable accommodations, and reliable, high-strength construction materials.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-slate-800 hover:bg-brand-rust text-slate-300 hover:text-white transition-all"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-slate-800 hover:bg-brand-rust text-slate-300 hover:text-white transition-all"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-slate-800 hover:bg-green-600 text-slate-300 hover:text-white transition-all"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white text-base font-bold tracking-wider uppercase mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm font-semibold">
              <li>
                <Link to="/" className="hover:text-white hover:underline transition-all">Home</Link>
              </li>
              <li>
                <Link to="/lawn" className="hover:text-white hover:underline transition-all">Marriage Lawns</Link>
              </li>
              <li>
                <Link to="/rooms" className="hover:text-white hover:underline transition-all">Rooms & Lodging</Link>
              </li>
              <li>
                <Link to="/bricks" className="hover:text-white hover:underline transition-all">Brick Supply</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white hover:underline transition-all">About Us</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white hover:underline transition-all">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="text-white text-base font-bold tracking-wider uppercase mb-4">Our Businesses</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/lawn" className="hover:text-white transition-all">
                  Wedding Venue & lawns
                </Link>
              </li>
              <li>
                <Link to="/rooms" className="hover:text-white transition-all">
                  Deluxe Room Accommodation
                </Link>
              </li>
              <li>
                <Link to="/bricks" className="hover:text-white transition-all">
                  Clay & Fly Ash Bricks Kiln
                </Link>
              </li>
              <li>
                <Link to="/bricks" className="hover:text-white transition-all">
                  AAC Blocks Supply
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact details */}
          <div className="space-y-3.5">
            <h3 className="text-white text-base font-bold tracking-wider uppercase mb-4">Get In Touch</h3>
            <div className="flex items-start gap-3 text-sm">
              <MapPin size={18} className="text-brand-rust shrink-0 mt-0.5" />
              <span className="leading-relaxed">{BUSINESS_ADDRESS}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone size={18} className="text-brand-rust shrink-0" />
              <a href={`tel:${PHONE_NUMBER.replace(/\s+/g, "")}`} className="hover:text-white transition-all font-semibold">
                {PHONE_NUMBER}
              </a>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Mail size={18} className="text-brand-rust shrink-0" />
              <a href={`mailto:${EMAIL_ADDRESS}`} className="hover:text-white transition-all">
                {EMAIL_ADDRESS}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar Section */}
      <div className="bg-slate-950 py-6 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <p>&copy; {currentYear} {COMPANY_NAME}. All Rights Reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-slate-400">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
