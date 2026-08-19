import React, { useRef, useState } from "react";
import Hero from "../components/Hero";
import SectionTitle from "../components/SectionTitle";
import RoomCard from "../components/RoomCard";
import ContactForm from "../components/ContactForm";
import { rooms } from "../data/rooms";
import {
  Wifi,
  ShieldAlert,
  Sparkles,
  ParkingCircle,
  Tv,
  Coffee,
} from "lucide-react";
import { useSEO } from "../hooks/useSEO";

function Rooms() {
  useSEO({
    title: "Comfortable Rooms & Accommodation",
    description:
      "Book hygienic, secure rooms and family suites at droupadi Lodge in Pune. Enjoy standard amenities like AC, Wi-Fi, TV, room service, and secure parking.",
  });

  const formRef = useRef(null);
  const [selectedRoom, setSelectedRoom] = useState("deluxe-room");

  const handleEnquireRoom = (roomName) => {
    // Map room human readable name to value
    const match = rooms.find((r) => r.name === roomName);
    if (match) {
      setSelectedRoom(match.id);
    }

    // Scroll smoothly to form
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const amenitiesList = [
    {
      icon: <Wifi size={24} className="text-brand-accent" />,
      name: "High-Speed Wi-Fi",
      desc: "Complimentary internet access in all rooms.",
    },
    {
      icon: <Sparkles size={24} className="text-brand-accent" />,
      name: "Hygienic Cleanliness",
      desc: "Daily housekeeping and freshly laundered linens.",
    },
    {
      icon: <ParkingCircle size={24} className="text-brand-accent" />,
      name: "Secure Parking",
      desc: "Monitored parking space for guest vehicles.",
    },
    {
      icon: <Tv size={24} className="text-brand-accent" />,
      name: "Flat-screen Smart TVs",
      desc: "Cable television and streaming options available.",
    },
    {
      icon: <Coffee size={24} className="text-brand-accent" />,
      name: "24/7 Room Service",
      desc: "Delicious meals and beverages served directly.",
    },
    {
      icon: <ShieldAlert size={24} className="text-brand-accent" />,
      name: "Hot & Cold Water",
      desc: "Dedicated solar heating and backup geysers.",
    },
  ];

  return (
    <div className="space-y-20 pb-20 fade-in">
      {/* Rooms Hero */}
      <Hero
        title="Comfortable Rooms for a Relaxing Stay"
        subtitle="Hygienic lodging, modern amenities, and secure parking. Ideal for wedding guests, families, and travelers."
        bgImage="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=80"
        primaryBtnText="Book Rooms Now"
        primaryBtnLink="#booking-form-section"
        secondaryBtnText="Explore Amenities"
        secondaryBtnLink="#amenities"
        eyebrow="droupadi Accommodation & Lodge"
        tall={false}
      />

      {/* Room Listing Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Our Accommodations"
          title="Designed for Peaceful Resting"
          description="We offer clean, well-furnished rooms of varying sizes. Perfect for individual travelers, couples, or large family groups attending local functions."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              onEnquireClick={handleEnquireRoom}
            />
          ))}
        </div>
      </section>

      {/* Lodging Amenities */}
      <section
        id="amenities"
        className="bg-slate-50 border-y border-slate-100 py-20 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Included Services"
            title="Premium Conveniences for a Premium Stay"
            description="Our rooms come loaded with all the essentials to ensure you feel right at home."
            centered
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {amenitiesList.map((amenity, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex gap-4 items-start hover:shadow-md transition-shadow"
              >
                <div className="bg-emerald-50 p-3 rounded-xl shrink-0">
                  {amenity.icon}
                </div>
                <div>
                  <h3 className="font-bold text-brand-navy text-base">
                    {amenity.name}
                  </h3>
                  <p className="text-slate-500 text-sm mt-1 leading-relaxed">
                    {amenity.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form Wrapper */}
      <section
        id="booking-form-section"
        ref={formRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 scroll-mt-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 bg-brand-navy rounded-3xl p-8 sm:p-12 md:p-16 shadow-xl relative overflow-hidden">
          {/* Decorative glows */}
          <div className="absolute top-0 left-0 w-80 h-80 rounded-full bg-brand-accent/15 blur-3xl pointer-events-none" />

          {/* Details */}
          <div className="lg:col-span-2 space-y-6 text-white relative z-10 flex flex-col justify-center">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-accent bg-brand-accent/20 px-3.5 py-1 rounded-full border border-brand-accent/30 inline-block w-fit">
              Room Reservation
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Request Room Booking
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed font-light">
              Hosting wedding guests or visiting Pune for business? Let us know
              your check-in dates and guest count. Our lodge manager will call
              you back to confirm availability and discuss corporate or
              bulk-booking discounts.
            </p>
            <div className="pt-6 border-t border-white/10 text-xs sm:text-sm text-slate-300 space-y-3 font-semibold">
              <p>✓ Flexible Check-In & Check-Out times</p>
              <p>✓ Attached parking included at no extra cost</p>
              <p>✓ Complementary Wi-Fi in all suites</p>
            </div>
          </div>

          {/* Dynamic Room Booking Form */}
          <div className="lg:col-span-3 relative z-10">
            <ContactForm formType="rooms" initialProductOrRoom={selectedRoom} />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Rooms;
