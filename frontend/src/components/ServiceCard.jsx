import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";

function ServiceCard({ service }) {
  const { id, title, tagline, image, description, buttonText, link, features } = service;

  // Set card color theme based on business category
  const themeColors = {
    "marriage-lawns": {
      bg: "hover:border-brand-gold/50",
      icon: "text-brand-gold",
      tag: "bg-brand-gold/10 text-brand-gold border-brand-gold/25",
      btn: "text-brand-gold hover:text-brand-beige"
    },
    "rooms": {
      bg: "hover:border-brand-accent/50",
      icon: "text-brand-accent",
      tag: "bg-brand-accent/10 text-brand-accent border-brand-accent/25",
      btn: "text-brand-accent hover:text-brand-accent/80"
    },
    "brick-supply": {
      bg: "hover:border-brand-rust/50",
      icon: "text-brand-rust",
      tag: "bg-brand-rust/10 text-brand-rust border-brand-rust/25",
      btn: "text-brand-rust hover:text-brand-terracotta"
    }
  };

  const colors = themeColors[id] || themeColors["rooms"];

  return (
    <article className={`group flex flex-col h-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 ${colors.bg}`}>
      
      {/* Card Image with Hover Zoom */}
      <div className="relative h-60 overflow-hidden shrink-0">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded-md border backdrop-blur-sm ${colors.tag}`}>
            {title.split(" ")[0]}
          </span>
        </div>
      </div>

      {/* Card Details */}
      <div className="flex flex-col flex-grow p-6 sm:p-8">
        <h3 className="text-xl sm:text-2xl font-extrabold text-brand-navy mb-2 tracking-tight">
          {title}
        </h3>
        
        <p className="text-sm font-semibold text-slate-400 mb-4">{tagline}</p>
        
        <p className="text-slate-600 mb-6 text-sm sm:text-base leading-relaxed">
          {description}
        </p>

        {/* Feature List */}
        <ul className="space-y-2.5 mb-8 flex-grow">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2.5 text-sm text-slate-700">
              <CheckCircle2 size={16} className={`shrink-0 mt-0.5 ${colors.icon}`} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* Action Button */}
        <Link
          to={link}
          className={`inline-flex items-center gap-2 text-sm font-extrabold transition-colors pt-2 group-hover:translate-x-1 duration-200 ${colors.btn}`}
        >
          <span>{buttonText}</span>
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}

export default ServiceCard;
