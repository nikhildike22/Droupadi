import React from "react";
import {
  ShieldCheck,
  CircleDollarSign,
  Smile,
  Award,
  ArrowRight,
  Bed,
  BrickWall,
  CalendarDays,
  Users,
  ShieldAlert,
} from "lucide-react";
import Hero from "../components/Hero";
import SectionTitle from "../components/SectionTitle";
import ServiceCard from "../components/ServiceCard";
import CTASection from "../components/CTASection";
import { services, whyChooseUs } from "../data/services";
import { useSEO } from "../hooks/useSEO";

function Home() {
  useSEO({
    title: "Wedding Lawns, Rooms & Brick Supply",
    description:
      "Welcome to droupadi Group. Explore our premium Shree droupadi wedding venue lawns, comfortable lodging rooms, and direct-from-kiln high strength brick supply in Pune.",
  });

  const iconMap = {
    quality: <ShieldCheck size={28} className="text-brand-accent" />,
    pricing: <CircleDollarSign size={28} className="text-brand-accent" />,
    satisfaction: <Smile size={28} className="text-brand-accent" />,
    trusted: <Award size={28} className="text-brand-accent" />,
  };

  return (
    <div className="space-y-20 pb-20 fade-in">
      {/* 1. Hero Section */}
      <Hero
        title="Everything You Need, Under One Roof"
        subtitle="Beautiful wedding venues, comfortable rooms, and reliable brick supplies for your next project."
        bgImage="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1800&q=80"
        primaryBtnText="Explore Our Services"
        primaryBtnLink="#services-section"
        secondaryBtnText="Contact Us"
        secondaryBtnLink="/contact"
        eyebrow="Welcome to droupadi Group"
      />

      {/* Quick Numbers / Info Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-28 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl border border-brand-beige/20 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100 overflow-hidden">
          <div className="p-8 flex items-center gap-4 hover:bg-slate-50 transition-colors">
            <div className="bg-amber-100 text-brand-gold p-3.5 rounded-xl shrink-0">
              <CalendarDays size={26} />
            </div>
            <div>
              <span className="block text-xs uppercase font-extrabold tracking-wider text-slate-400">
                Wedding lawns
              </span>
              <strong className="text-lg text-brand-navy font-black">
                Shree droupadi Lawns
              </strong>
            </div>
          </div>

          <div className="p-8 flex items-center gap-4 hover:bg-slate-50 transition-colors">
            <div className="bg-emerald-100 text-brand-accent p-3.5 rounded-xl shrink-0">
              <Bed size={26} />
            </div>
            <div>
              <span className="block text-xs uppercase font-extrabold tracking-wider text-slate-400">
                Accommodations
              </span>
              <strong className="text-lg text-brand-navy font-black">
                Deluxe & Family Stays
              </strong>
            </div>
          </div>

          <div className="p-8 flex items-center gap-4 hover:bg-slate-50 transition-colors">
            <div className="bg-orange-100 text-brand-rust p-3.5 rounded-xl shrink-0">
              <BrickWall size={26} />
            </div>
            <div>
              <span className="block text-xs uppercase font-extrabold tracking-wider text-slate-400">
                Kiln Production
              </span>
              <strong className="text-lg text-brand-navy font-black">
                Quality Bricks Supply
              </strong>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Business Categories Section */}
      <section
        id="services-section"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24"
      >
        <SectionTitle
          eyebrow="Our Services"
          title="Explore Our Core Businesses"
          description="We provide top-notch hospitality, memorable celebration venues, comfortable rooms, and premium construction brick materials in Pune, Maharashtra."
          centered
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      {/* 3. Why Choose Us Section */}
      <section className="bg-slate-50 border-y border-slate-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Why Choose Us"
            title="A Legacy of Trust and Quality"
            description="Whether hosting an event, staying overnight, or building a home, we guarantee customer-focused service."
            centered
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((feature) => (
              <div
                key={feature.id}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col items-start"
              >
                <div className="bg-emerald-50 p-3 rounded-xl mb-4 shrink-0">
                  {iconMap[feature.id] || (
                    <ShieldCheck size={28} className="text-brand-accent" />
                  )}
                </div>
                <h3 className="text-lg font-bold text-brand-navy mb-2 tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Wedding Venue Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FFFDF9] rounded-3xl border border-brand-gold/25 p-8 sm:p-12 shadow-md hover:shadow-lg transition-shadow">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Left side: Premium Image */}
            <div className="relative h-[320px] sm:h-[420px] rounded-2xl overflow-hidden shadow-md group">
              <img
                src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80"
                alt="Shree droupadi Lawns venue decoration"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 bg-brand-navy/90 text-brand-gold px-3.5 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider">
                Featured Wedding Venue
              </div>
            </div>

            {/* Right side: Elegant details */}
            <div className="space-y-6">
              <span className="text-xs font-extrabold uppercase tracking-wider text-brand-gold bg-brand-gold/10 border border-brand-gold/25 px-3 py-1 rounded-full">
                Marriage Lawns
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight leading-tight">
                Shree droupadi Lawns & Banquet Hall
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Our flagship event lawn offers a grand setting designed for
                luxury Indian weddings. Enjoy massive green spaces, elegant
                stage setups, and standard planning services that turn your
                special day into an unforgettable celebration.
              </p>

              <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-6">
                <div>
                  <span className="block text-xs uppercase font-extrabold text-slate-400 tracking-wider">
                    Capacity
                  </span>
                  <span className="text-slate-700 font-extrabold text-sm sm:text-base">
                    1,000+ Guests Seated
                  </span>
                </div>
                <div>
                  <span className="block text-xs uppercase font-extrabold text-slate-400 tracking-wider">
                    Parking Space
                  </span>
                  <span className="text-slate-700 font-extrabold text-sm sm:text-base">
                    150+ Cars Securely
                  </span>
                </div>
                <div>
                  <span className="block text-xs uppercase font-extrabold text-slate-400 tracking-wider">
                    Catering Options
                  </span>
                  <span className="text-slate-700 font-extrabold text-sm sm:text-base">
                    In-House Veg / Non-Veg
                  </span>
                </div>
                <div>
                  <span className="block text-xs uppercase font-extrabold text-slate-400 tracking-wider">
                    Decoration
                  </span>
                  <span className="text-slate-700 font-extrabold text-sm sm:text-base">
                    Elegant Floral & Custom Lighting
                  </span>
                </div>
              </div>

              <div className="pt-4">
                <a
                  href="/lawn"
                  className="inline-flex items-center gap-1.5 text-brand-gold hover:text-amber-600 font-extrabold transition-colors group"
                >
                  <span>Explore Marriage Lawns</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Rooms and Brick CTA Snippets */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Guest Rooms Snippet */}
          <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 border border-slate-800 flex flex-col justify-between h-full relative overflow-hidden group shadow-lg">
            <div className="absolute right-0 bottom-0 opacity-10 w-64 h-64 rounded-full bg-emerald-500 blur-2xl pointer-events-none" />
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full text-xs font-bold uppercase tracking-wider">
                Rooms & Suites
              </span>
              <h3 className="text-2xl font-bold tracking-tight">
                Comfortable Accommodations
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed max-w-sm font-light">
                Secure comfortable, hygienic guest rooms perfect for wedding
                attendees, family gatherings, or regional travelers visiting
                Pune.
              </p>
              <ul className="space-y-2 text-xs text-slate-400 pt-2 font-semibold">
                <li className="flex items-center gap-2">
                  ✓ Air Conditioned Suites
                </li>
                <li className="flex items-center gap-2">
                  ✓ Attached Premium Bathrooms
                </li>
                <li className="flex items-center gap-2">
                  ✓ 24/7 Room Service & Wi-Fi
                </li>
              </ul>
            </div>
            <div className="pt-8">
              <a
                href="/rooms"
                className="inline-flex items-center gap-2 bg-brand-accent hover:bg-emerald-800 text-white font-extrabold text-sm px-5 py-3 rounded-xl transition-all"
              >
                <span>View Available Rooms</span>
                <ArrowRight size={14} />
              </a>
            </div>
          </div>

          {/* Brick kiln supply snippet */}
          <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-10 border border-slate-800 flex flex-col justify-between h-full relative overflow-hidden group shadow-lg">
            <div className="absolute right-0 bottom-0 opacity-10 w-64 h-64 rounded-full bg-orange-600 blur-2xl pointer-events-none" />
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 bg-orange-500/10 border border-orange-500/20 text-orange-400 rounded-full text-xs font-bold uppercase tracking-wider">
                Construction Materials
              </span>
              <h3 className="text-2xl font-bold tracking-tight">
                Reliable Brick Supply
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed max-w-sm font-light">
                Direct-from-kiln high strength red bricks, fly ash blocks, and
                aggregators for builders, commercial developers, and local
                houses.
              </p>
              <ul className="space-y-2 text-xs text-slate-400 pt-2 font-semibold">
                <li className="flex items-center gap-2">
                  ✓ Compressive strength &gt; 7.5 N/mm²
                </li>
                <li className="flex items-center gap-2">
                  ✓ High density & thermal insulation
                </li>
                <li className="flex items-center gap-2">
                  ✓ Prompt heavy-vehicle site delivery
                </li>
              </ul>
            </div>
            <div className="pt-8">
              <a
                href="/bricks"
                className="inline-flex items-center gap-2 bg-brand-rust hover:bg-brand-terracotta text-white font-extrabold text-sm px-5 py-3 rounded-xl transition-all"
              >
                <span>Check Brick catalog</span>
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Bottom Banner CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CTASection
          title="Looking for quality bricks or event venues for your next project?"
          subtitle="Get in touch with the droupadi Group today. We will help you book the perfect wedding lawns, book cozy lodgings, or arrange bulk construction material deliveries."
          btnText="Request a Quote"
          btnLink="/bricks?quote=true"
          theme="bricks"
        />
      </section>
    </div>
  );
}

export default Home;
