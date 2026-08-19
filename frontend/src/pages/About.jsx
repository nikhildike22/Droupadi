import React from "react";
import Hero from "../components/Hero";
import SectionTitle from "../components/SectionTitle";
import { CheckCircle2, HeartHandshake, Eye, Award, Users } from "lucide-react";
import { useSEO } from "../hooks/useSEO";

function About() {
  useSEO({
    title: "About Us - Multi-Industry Business",
    description:
      "Learn about the legacy of droupadi Group in Pune, Maharashtra. We operate across events hospitality, comfortable stays lodging, and kiln brick manufacturing while maintaining quality and customer trust.",
  });

  const values = [
    {
      icon: <Award size={28} className="text-brand-rust" />,
      title: "Quality",
      desc: "We do not compromise. Whether it is our lawn decorations, room sanitation, or brick compressive strength, we maintain strict premium standards.",
    },
    {
      icon: <HeartHandshake size={28} className="text-brand-rust" />,
      title: "Trust & Transparency",
      desc: "Honest dealings form our foundation. We guarantee no hidden venue surcharges, clear room rates, and precise weighments for construction materials.",
    },
    {
      icon: <Users size={28} className="text-brand-rust" />,
      title: "Warm Hospitality",
      desc: "Our lodge and venue teams treat guests like family, ensuring a comfortable, welcoming stay and supportive event coordination.",
    },
    {
      icon: <CheckCircle2 size={28} className="text-brand-rust" />,
      title: "Reliability",
      desc: "Timing is everything. We ensure event schedules run seamlessly and construction bricks are delivered on site without delaying your contractor.",
    },
  ];

  return (
    <div className="space-y-20 pb-20 fade-in">
      {/* About Us Hero */}
      <Hero
        title="Everything You Need, Under One Trusted Name"
        subtitle="droupadi Group combines hospitality, premium celebration venues, comfortable stays, and reliable brick manufacturing under one roof."
        bgImage="https://images.unsplash.com/photo-1542435503-956c469947f6?auto=format&fit=crop&w=1800&q=80"
        primaryBtnText="Get in Touch"
        primaryBtnLink="/contact"
        secondaryBtnText="Explore Services"
        secondaryBtnLink="/"
        eyebrow="About droupadi Group"
        tall={false}
      />

      {/* Who We Are & Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text content */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-extrabold uppercase tracking-wider text-brand-rust bg-brand-rust/10 border border-brand-rust/25 px-3 py-1 rounded-full inline-block">
              Who We Are
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight leading-tight">
              An Established Multi-Industry Local Business
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Founded with a vision to serve both the community's celebration
              needs and infrastructure growth, <strong>droupadi Group</strong>{" "}
              has grown to become a household name in Pune, Maharashtra. We
              operate across three diverse sectors: Event Hospitality, Cozy
              Stays, and Construction Materials.
            </p>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Our business divisions work together seamlessly. Whether you are
              hosting a massive destination wedding and need comfortable lodging
              for 150 guests, or you are constructing a new home to start a
              family, our entities provide the services and products to build
              your future.
            </p>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-100">
              <div>
                <span className="block text-2xl sm:text-3xl font-extrabold text-brand-rust">
                  10+
                </span>
                <span className="text-slate-500 text-xs sm:text-sm font-semibold mt-1 block">
                  Years of Legacy
                </span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-extrabold text-brand-rust">
                  500+
                </span>
                <span className="text-slate-500 text-xs sm:text-sm font-semibold mt-1 block">
                  Events Hosted
                </span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-extrabold text-brand-rust">
                  10M+
                </span>
                <span className="text-slate-500 text-xs sm:text-sm font-semibold mt-1 block">
                  Bricks Supplied
                </span>
              </div>
            </div>
          </div>

          {/* Right Image layout */}
          <div className="lg:col-span-5 relative">
            <div className="relative h-[320px] sm:h-[400px] rounded-3xl overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80"
                alt="droupadi Group guest room property"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
            </div>
            {/* Overlay badge */}
            <div className="absolute -bottom-6 -left-6 bg-white border border-slate-150 rounded-2xl p-4 shadow-xl hidden sm:flex items-center gap-3 max-w-[240px]">
              <div className="bg-brand-rust text-white p-2.5 rounded-xl">
                <HeartHandshake size={20} />
              </div>
              <div>
                <strong className="block text-sm text-brand-navy font-bold">
                  100% Trust
                </strong>
                <span className="text-slate-500 text-xs mt-0.5 block leading-tight">
                  Locally Owned & Managed
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission Statement */}
      <section className="bg-brand-navy text-white py-16 sm:py-20 relative overflow-hidden">
        {/* Glow bubble */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-brand-rust/10 blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <Eye size={36} className="text-brand-gold mx-auto animate-pulse" />
          <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-brand-gold">
            Our Mission
          </h2>
          <blockquote className="text-lg sm:text-2xl font-medium italic leading-relaxed text-slate-200">
            "To provide quality services, comfortable accommodation, memorable
            event experiences, and reliable construction materials while
            maintaining customer trust."
          </blockquote>
          <div className="w-16 h-1 bg-brand-gold mx-auto rounded-full" />
        </div>
      </section>

      {/* Our Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Our Ethics"
          title="Values That Guide Us"
          description="Every booking we manage and every truck of bricks we ship follows our standard corporate ethics."
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((val, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200 shadow-sm p-6 sm:p-8 rounded-3xl hover:shadow-md transition-shadow flex flex-col sm:flex-row gap-5"
            >
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-150 shrink-0 h-14 w-14 flex items-center justify-center">
                {val.icon}
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-brand-navy tracking-tight">
                  {val.title}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {val.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;
