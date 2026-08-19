import React from "react";
import { Phone, Mail, MapPin, Clock, CalendarDays } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import ContactForm from "../components/ContactForm";
import {
  PHONE_NUMBER,
  EMAIL_ADDRESS,
  BUSINESS_ADDRESS,
  BUSINESS_HOURS,
  MAP_EMBED_LINK,
  COMPANY_NAME,
} from "../config";
import { useSEO } from "../hooks/useSEO";

function Contact() {
  useSEO({
    title: "Contact Us & Business Hours",
    description:
      "Get in touch with droupadi Group in Pune, Maharashtra. Call us, send an email, view our office location on Google Maps, and check our business hours.",
  });

  const contactCards = [
    {
      icon: <Phone size={24} className="text-brand-rust" />,
      title: "Call Us",
      value: PHONE_NUMBER,
      link: `tel:${PHONE_NUMBER.replace(/\s+/g, "")}`,
      subText: "Call for immediate venue bookings or material quotes.",
    },
    {
      icon: <Mail size={24} className="text-brand-rust" />,
      title: "Email Us",
      value: EMAIL_ADDRESS,
      link: `mailto:${EMAIL_ADDRESS}`,
      subText: "We respond to custom commercial enquiries within 24 hours.",
    },
    {
      icon: <MapPin size={24} className="text-brand-rust" />,
      title: "Our Address",
      value: BUSINESS_ADDRESS,
      link: "https://maps.google.com",
      subText: "Visit our main administrative office or venue location.",
    },
    {
      icon: <Clock size={24} className="text-brand-rust" />,
      title: "Business Hours",
      value: BUSINESS_HOURS,
      link: null,
      subText: "Our team is available every day of the week.",
    },
  ];

  return (
    <div className="space-y-16 pb-20 fade-in py-12">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Contact Us"
          title="We're Here to Help You"
          description="Have questions about wedding lawn availability, room bookings, or aggregate delivery schedules? Get in touch with our team."
          centered
        />
      </section>

      {/* Info Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactCards.map((card, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200 shadow-sm p-6 rounded-2xl flex flex-col justify-between hover:shadow-md transition-shadow h-full"
            >
              <div className="space-y-4">
                <div className="bg-orange-50 border border-brand-rust/10 p-3 w-12 h-12 flex items-center justify-center rounded-xl shrink-0">
                  {card.icon}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {card.subText}
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 mt-6">
                {card.link ? (
                  <a
                    href={card.link}
                    target={card.link.startsWith("http") ? "_blank" : "_self"}
                    rel="noopener noreferrer"
                    className="text-brand-rust hover:text-brand-terracotta font-extrabold text-sm sm:text-base break-words hover:underline"
                  >
                    {card.value}
                  </a>
                ) : (
                  <span className="text-brand-navy font-extrabold text-sm sm:text-base">
                    {card.value}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Form and Google Maps Split Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact form column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8">
              <h3 className="text-xl font-bold text-brand-navy mb-2 tracking-tight">
                Send Us a Direct Message
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm mb-6 leading-relaxed">
                Fill out our contact form and our operations coordinator will
                sort your request and forward it to the appropriate division
                (lawns, accommodations, or brick kiln production).
              </p>
              <ContactForm formType="general" />
            </div>
          </div>

          {/* Map and details column */}
          <div className="lg:col-span-5 space-y-6">
            {/* Google Map Box */}
            <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm p-4 space-y-4">
              <h3 className="text-lg font-bold text-brand-navy px-2 tracking-tight">
                Location on Google Maps
              </h3>
              <div className="h-[300px] w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                <iframe
                  title="droupadi Group location map"
                  src={MAP_EMBED_LINK}
                  className="w-full h-full border-0"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p className="text-xs text-slate-500 px-2 leading-relaxed">
                Our venues and yards are easily accessible by heavy transport
                vehicles and guests cars via Pune's main city highways. Safe
                parking is available.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
