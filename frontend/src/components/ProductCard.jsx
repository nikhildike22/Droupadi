import React from "react";
import { Award, Layers, Zap } from "lucide-react";

function ProductCard({ product, onQuoteClick }) {
  const { name, image, description, qualityIndicator, specifications } = product;

  return (
    <article className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full hover:border-brand-rust/40">
      {/* Image with zoom */}
      <div className="relative h-52 overflow-hidden shrink-0 bg-slate-100">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        {/* Quality indicator badge */}
        <div className="absolute top-4 left-4 flex items-center gap-1 bg-brand-rust text-white px-3 py-1 rounded-md text-xs font-bold shadow-md">
          <Award size={14} />
          <span>{qualityIndicator}</span>
        </div>
      </div>

      {/* Details */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-lg sm:text-xl font-bold text-brand-navy mb-3 tracking-tight group-hover:text-brand-rust transition-colors">
          {name}
        </h3>

        <p className="text-slate-600 text-sm leading-relaxed mb-5 flex-grow">
          {description}
        </p>

        {/* Specifications summary */}
        <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 mb-6 text-xs text-slate-700 space-y-2">
          {specifications.strength && (
            <div className="flex justify-between">
              <span className="font-semibold text-slate-500">Compressive Strength</span>
              <span className="font-bold text-slate-800">{specifications.strength}</span>
            </div>
          )}
          {specifications.waterAbsorption && (
            <div className="flex justify-between">
              <span className="font-semibold text-slate-500">Water Absorption</span>
              <span className="font-bold text-slate-800">{specifications.waterAbsorption}</span>
            </div>
          )}
          {specifications.size && (
            <div className="flex justify-between">
              <span className="font-semibold text-slate-500">Dimension</span>
              <span className="font-bold text-slate-800">{specifications.size}</span>
            </div>
          )}
          {specifications.density && (
            <div className="flex justify-between">
              <span className="font-semibold text-slate-500">Dry Density</span>
              <span className="font-bold text-slate-800">{specifications.density}</span>
            </div>
          )}
          {specifications.fireResistance && (
            <div className="flex justify-between">
              <span className="font-semibold text-slate-500">Fire Resistance</span>
              <span className="font-bold text-slate-800">{specifications.fireResistance}</span>
            </div>
          )}
          {specifications.sandQuality && (
            <div className="flex justify-between">
              <span className="font-semibold text-slate-500">Sand Quality</span>
              <span className="font-bold text-slate-800">{specifications.sandQuality}</span>
            </div>
          )}
        </div>

        <button
          onClick={() => onQuoteClick(name)}
          className="w-full bg-brand-rust hover:bg-brand-terracotta text-white font-extrabold text-sm py-3 rounded-lg shadow transition-all hover:scale-[1.02] active:scale-[0.98] text-center"
        >
          Enquire / Get Quote
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
