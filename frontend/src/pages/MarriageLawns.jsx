import React, { useRef } from "react";
import Hero from "../components/Hero";
import SectionTitle from "../components/SectionTitle";
import Gallery from "../components/Gallery";
import ContactForm from "../components/ContactForm";
import {
  Check,
  Sparkles,
  Users,
  Car,
  UtensilsCrossed,
  Music,
  Palmtree,
  SunDim,
} from "lucide-react";
import { useSEO } from "../hooks/useSEO";

const lawnImages = [
  {
    url: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
    caption: "Main Wedding Lawn Setup",
  },
  {
    url: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80",
    caption: "Premium Stage & Lighting",
  },
  {
    url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    caption: "Banquet Seating Arrangement",
  },
  {
    url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
    caption: "Grand Entrance Mandap",
  },
  {
    url: "https://images.unsplash.com/photo-1549417229-aa67d3263c09?auto=format&fit=crop&w=1200&q=80",
    caption: "Premium Buffet Area",
  },
  {
    url: "https://images.unsplash.com/photo-1478812954026-9c750f0e89fc?auto=format&fit=crop&w=1200&q=80",
    caption: "Floral Path & Canopy",
  },
  {
    url: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1200&q=80",
    caption: "Main Reception Stage decoration",
  },
  {
    url: "https://images.unsplash.com/photo-1507504038482-76210374c29e?auto=format&fit=crop&w=1200&q=80",
    caption: "Night View & Ambient Lights",
  },
];

const venueSpecs = [
  {
    icon: <Users size={22} className="text-brand-gold" />,
    label: "Seating Capacity",
    value: "1,000+ Guests comfortably, 1500+ Floating capacity.",
  },
  {
    icon: <Car size={22} className="text-brand-gold" />,
    label: "Private Parking",
    value: "Spacious parking lot on-site accommodating 150+ cars and bikes.",
  },
  {
    icon: <UtensilsCrossed size={22} className="text-brand-gold" />,
    label: "Catering Support",
    value:
      "Dedicated, hygienic kitchen area. We assist with custom catering teams.",
  },
  {
    icon: <Music size={22} className="text-brand-gold" />,
    label: "Lighting & Sound",
    value:
      "State-of-the-art stage spot lighting, overhead trussing, and DJ audio support.",
  },
  {
    icon: <Palmtree size={22} className="text-brand-gold" />,
    label: "Lush Greenery",
    value:
      "Perfectly manicured natural lawns that provide a gorgeous backdrop.",
  },
  {
    icon: <SunDim size={22} className="text-brand-gold" />,
    label: "Changing Rooms",
    value:
      "Two air-conditioned suite rooms with attached bathrooms for the hosts.",
  },
];

function MarriageLawns() {
  useSEO({
    title: "Marriage Lawns & Wedding Venue",
    description:
      "Celebrate your special moments at Shree droupadi Lawns in Pune. Our premium wedding venue offers capacity for 1,000+ guests, catering, stage setups, and changing rooms.",
  });

  const formRef = useRef(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="space-y-20 pb-20 fade-in">
      {/* Hero Banner */}
      <Hero
        title="Celebrate Your Special Moments With Us"
        subtitle="Spacious green lawns, customizable decor, and premium planning services designed for luxury celebrations."
        bgImage="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1800&q=80"
        primaryBtnText="Book / Enquire Now"
        primaryBtnLink="#enquire"
        secondaryBtnText="Explore Venue Gallery"
        secondaryBtnLink="#gallery"
        eyebrow="droupadi Lawns & Banquet Hall"
        tall={false}
      />

      {/* Overview & Key Specs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Columns: Story & Description */}
          <div className="lg:col-span-2 space-y-6">
            <span className="text-xs font-extrabold uppercase tracking-wider text-brand-gold bg-brand-gold/10 border border-brand-gold/25 px-3 py-1 rounded-full inline-block">
              Venue Overview
            </span>
            <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight">
              A Picturesque Backdrop for Your Dream Wedding
            </h2>
            <p className="text-slate-600 leading-relaxed text-base">
              Shree droupadi Lawns represents the perfect blend of natural
              elegance and modern event facilities. Located conveniently in
              Pune, Maharashtra, our venue provides couples and families with a
              sprawling lawn area, a covered dining canopy, and well-designed
              service areas that ensure smooth wedding operations.
            </p>
            <p className="text-slate-600 leading-relaxed text-base">
              From large traditional Indian weddings with over 1,500 guests to
              intimate engagements, pre-wedding rituals, receptions, and
              corporate gala events, our staff will cooperate to provide custom
              stage decor, floral decorations, generator back-ups, and luxury
              changing suites.
            </p>

            <div className="pt-4 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-1.5 text-slate-700 text-sm font-semibold bg-slate-150 border border-slate-200 px-4 py-2 rounded-xl">
                <Sparkles size={16} className="text-brand-gold" /> Custom Decor
                Support
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-700 text-sm font-semibold bg-slate-150 border border-slate-200 px-4 py-2 rounded-xl">
                ✓ 24/7 Electricity Backup
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-700 text-sm font-semibold bg-slate-150 border border-slate-200 px-4 py-2 rounded-xl">
                ✓ CCTV Surveillance Secure
              </span>
            </div>
          </div>

          {/* Right Column: Spec Cards */}
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6">
            <h3 className="text-xl font-bold text-brand-navy border-b border-slate-200 pb-4">
              Venue Features
            </h3>
            <div className="space-y-5">
              {venueSpecs.map((spec, index) => (
                <div key={index} className="flex gap-3">
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200 shadow-sm shrink-0 h-11 w-11 flex items-center justify-center">
                    {spec.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-brand-navy">
                      {spec.label}
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                      {spec.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8-Image Gallery Section */}
      <section
        id="gallery"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24"
      >
        <SectionTitle
          eyebrow="Visual Tour"
          title="Explore Our Photo Gallery"
          description="Have a look at previous wedding setups, reception stages, table decorations, and our grand event lawns lit up at night."
          centered
        />
        <Gallery images={lawnImages} />
      </section>

      {/* Enquiry Form Section */}
      <section
        id="enquire"
        ref={formRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 scroll-mt-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 bg-brand-navy rounded-3xl p-8 sm:p-12 md:p-16 shadow-xl relative overflow-hidden">
          {/* Decorative glows */}
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-brand-gold/10 blur-3xl pointer-events-none" />

          {/* Left Column: Details */}
          <div className="lg:col-span-2 space-y-6 text-white relative z-10 flex flex-col justify-center">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-gold bg-brand-gold/20 px-3.5 py-1 rounded-full border border-brand-gold/30 inline-block w-fit">
              Availability & Booking
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Enquire About Your Event Date
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed font-light">
              Wedding lawn bookings require prior alignment due to high demand
              during seasonal muhurtas. Submit the form, and our venue manager
              will contact you within 24 hours to clarify availability, rates,
              catering setup, and packages.
            </p>
            <div className="space-y-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-3">
                <Check size={16} className="text-brand-gold shrink-0" />
                <span>Zero service charge on date consultations</span>
              </div>
              <div className="flex items-center gap-3">
                <Check size={16} className="text-brand-gold shrink-0" />
                <span>Custom decorators and caterers allowed</span>
              </div>
              <div className="flex items-center gap-3">
                <Check size={16} className="text-brand-gold shrink-0" />
                <span>
                  Special discounted rates for booking adjoining guest rooms
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-3 relative z-10">
            <ContactForm formType="lawn" />
          </div>
        </div>
      </section>
    </div>
  );
}

export default MarriageLawns;
