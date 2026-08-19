import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function Hero({
  title,
  subtitle,
  bgImage,
  primaryBtnText,
  primaryBtnLink = "/",
  secondaryBtnText,
  secondaryBtnLink = "/",
  eyebrow = "",
  tall = true
}) {
  return (
    <section
      className={`relative flex items-center justify-center overflow-hidden bg-slate-900 ${
        tall ? "min-height-hero min-h-[80vh]" : "min-h-[50vh] py-16"
      }`}
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={bgImage}
          alt={title}
          className="w-full h-full object-cover object-center scale-105 transform transition-all duration-[6000ms] ease-out animate-pulse-slow"
        />
        {/* Modern dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/60 to-slate-950/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-slate-950/45" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-left w-full">
        <div className="max-w-3xl animate-fade-in">
          {eyebrow && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 mb-5 rounded-full bg-brand-gold/25 border border-brand-gold/30 text-brand-gold text-xs font-bold uppercase tracking-wider">
              {eyebrow}
            </span>
          )}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6">
            {title}
          </h1>
          <p className="text-lg sm:text-xl text-slate-200 leading-relaxed mb-8 max-w-2xl font-light">
            {subtitle}
          </p>
          
          <div className="flex flex-wrap gap-4">
            {primaryBtnText && (
              <Link
                to={primaryBtnLink}
                className="inline-flex items-center gap-2 bg-brand-rust hover:bg-brand-terracotta text-white font-extrabold px-7 py-4 rounded-xl shadow-lg transition-all hover:scale-105 active:scale-95"
              >
                <span>{primaryBtnText}</span>
                <ArrowRight size={18} />
              </Link>
            )}
            {secondaryBtnText && (
              <Link
                to={secondaryBtnLink}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white/40 font-extrabold px-7 py-4 rounded-xl backdrop-blur-md transition-all hover:scale-105 active:scale-95"
              >
                <span>{secondaryBtnText}</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
