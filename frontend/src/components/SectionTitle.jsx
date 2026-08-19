import React from "react";

function SectionTitle({ eyebrow, title, description, centered = false, dark = false }) {
  return (
    <div className={`mb-10 max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <span className={`inline-block mb-3 px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full ${
          dark ? "bg-brand-gold/20 text-brand-gold" : "bg-brand-beige/20 text-brand-terracotta"
        }`}>
          {eyebrow}
        </span>
      )}
      <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight mb-4 ${
        dark ? "text-white" : "text-brand-navy"
      }`}>
        {title}
      </h2>
      {description && (
        <p className={`text-base md:text-lg leading-relaxed ${
          dark ? "text-slate-300" : "text-slate-600"
        }`}>
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;
