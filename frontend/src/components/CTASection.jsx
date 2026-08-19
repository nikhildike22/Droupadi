import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function CTASection({ title, subtitle, btnText, btnLink, theme = "general" }) {
  const styles = {
    lawn: {
      bg: "bg-gradient-to-r from-amber-700 via-slate-900 to-amber-950",
      btn: "bg-brand-gold hover:bg-amber-600 text-white",
      badge: "border-brand-gold/30 text-brand-gold bg-brand-gold/10"
    },
    rooms: {
      bg: "bg-gradient-to-r from-emerald-800 via-slate-900 to-emerald-950",
      btn: "bg-brand-accent hover:bg-emerald-800 text-white",
      badge: "border-brand-accent/30 text-brand-accent bg-brand-accent/10"
    },
    bricks: {
      bg: "bg-gradient-to-r from-brand-rust via-slate-900 to-brand-terracotta",
      btn: "bg-white hover:bg-slate-100 text-brand-rust",
      badge: "border-white/20 text-white bg-white/10"
    },
    general: {
      bg: "bg-slate-900 border border-slate-800",
      btn: "bg-brand-rust hover:bg-brand-terracotta text-white",
      badge: "border-brand-beige/30 text-brand-beige bg-brand-beige/10"
    }
  };

  const activeStyle = styles[theme] || styles.general;

  return (
    <section className={`rounded-3xl p-8 sm:p-12 md:p-16 text-left relative overflow-hidden shadow-xl ${activeStyle.bg}`}>
      {/* Decorative patterns */}
      <div className="absolute right-0 bottom-0 opacity-10 w-96 h-96 rounded-full bg-white blur-3xl pointer-events-none" />
      <div className="absolute left-1/4 top-0 opacity-5 w-64 h-64 rounded-full bg-white blur-2xl pointer-events-none" />

      <div className="max-w-4xl relative z-10">
        <span className={`inline-block px-3 py-1 mb-4 rounded-full text-xs font-bold uppercase tracking-wider border ${activeStyle.badge}`}>
          Get Started Today
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-slate-300 text-sm sm:text-base md:text-lg mb-8 leading-relaxed max-w-2xl font-light">
            {subtitle}
          </p>
        )}
        <Link
          to={btnLink}
          className={`inline-flex items-center gap-2 font-extrabold text-sm sm:text-base px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl transition-all shadow-md hover:shadow-xl hover:scale-105 active:scale-95 ${activeStyle.btn}`}
        >
          <span>{btnText}</span>
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}

export default CTASection;
