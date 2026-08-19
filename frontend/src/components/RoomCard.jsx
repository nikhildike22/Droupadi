import React from "react";
import { Users, Bed, Wind, Bath, ChevronRight } from "lucide-react";

function RoomCard({ room, onEnquireClick }) {
  const { name, image, guests, bedType, acType, bathroom, pricePlaceholder, amenities } = room;

  return (
    <article className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full hover:border-brand-accent/40">
      {/* Room Image with Zoom */}
      <div className="relative h-56 overflow-hidden shrink-0">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        <div className="absolute top-4 right-4 bg-brand-navy/80 text-white px-3 py-1 rounded-md text-xs font-semibold backdrop-blur-sm">
          {acType.includes("AC") && !acType.includes("Non-AC") ? "AC Room" : "Comfort Stay"}
        </div>
      </div>

      {/* Room Details */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-brand-navy mb-4 tracking-tight group-hover:text-brand-accent transition-colors">
          {name}
        </h3>

        {/* Room Specifications Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <Users size={16} className="text-brand-accent shrink-0" />
            <span>{guests}</span>
          </div>
          <div className="flex items-center gap-2">
            <Bed size={16} className="text-brand-accent shrink-0" />
            <span className="truncate">{bedType}</span>
          </div>
          <div className="flex items-center gap-2">
            <Wind size={16} className="text-brand-accent shrink-0" />
            <span className="truncate text-xs">{acType}</span>
          </div>
          <div className="flex items-center gap-2">
            <Bath size={16} className="text-brand-accent shrink-0" />
            <span className="truncate text-xs">{bathroom.split(" ")[0]} Bath</span>
          </div>
        </div>

        {/* Short amenities summary tags */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {amenities.slice(0, 4).map((amenity) => (
            <span
              key={amenity}
              className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[11px] font-medium"
            >
              {amenity}
            </span>
          ))}
          {amenities.length > 4 && (
            <span className="bg-slate-100 text-slate-500 px-2 py-0.5 rounded text-[11px] font-medium">
              +{amenities.length - 4} More
            </span>
          )}
        </div>

        <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block uppercase font-bold tracking-wider">Price</span>
            <span className="text-sm font-bold text-slate-700">{pricePlaceholder}</span>
          </div>
          <button
            onClick={() => onEnquireClick(name)}
            className="inline-flex items-center gap-1.5 bg-brand-accent hover:bg-emerald-800 text-white font-extrabold text-xs px-4 py-2.5 rounded-lg shadow transition-all hover:scale-105"
          >
            <span>Book / Enquire</span>
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default RoomCard;
