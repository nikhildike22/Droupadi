import React, { useRef, useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/Hero";
import SectionTitle from "../components/SectionTitle";
import ProductCard from "../components/ProductCard";
import ContactForm from "../components/ContactForm";
import { products } from "../data/products";
import { Truck, Award, Hammer, CalendarCheck, ShieldCheck } from "lucide-react";
import { useSEO } from "../hooks/useSEO";

function BrickSupply() {
  useSEO({
    title: "Quality Bricks & Construction Materials",
    description:
      "Request a commercial quote for high quality Red Clay bricks, Fly Ash bricks, and lightweight AAC blocks direct from droupadi Group kilns. Prompt truck site delivery across Pune.",
  });

  const formRef = useRef(null);
  const location = useLocation();
  const [selectedProduct, setSelectedProduct] = useState("red-bricks");

  useEffect(() => {
    // If navigated with "?quote=true", scroll directly to form
    const query = new URLSearchParams(location.search);
    if (query.get("quote") === "true") {
      setTimeout(() => {
        formRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  }, [location]);

  const handleEnquireProduct = (productName) => {
    const match = products.find((p) => p.name === productName);
    if (match) {
      setSelectedProduct(match.id);
    }

    // Scroll smoothly to form
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const logisticsFeatures = [
    {
      icon: <Truck size={24} className="text-white" />,
      title: "Direct Site Delivery",
      desc: "We operate our own tippers and trucks. We deliver bulk aggregates and bricks directly to your plot or construction site in Pune district.",
    },
    {
      icon: <Award size={24} className="text-white" />,
      title: "Strict Quality Control",
      desc: "All bricks undergo random compression tests and water-absorption tests to verify structural integrity before delivery.",
    },
    {
      icon: <Hammer size={24} className="text-white" />,
      title: "Bulk Capacity Rates",
      desc: "Whether building a single home or a multi-story commercial complex, we offer discounted wholesale rates for large orders.",
    },
  ];

  return (
    <div className="space-y-20 pb-20 fade-in">
      {/* Hero Section */}
      <Hero
        title="Reliable Brick Supply for Every Project"
        subtitle="Direct-from-kiln red clay bricks, uniform fly ash bricks, and lightweight AAC blocks. Quick truck delivery directly to your site."
        bgImage="https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=1800&q=80"
        primaryBtnText="Request a Quote"
        primaryBtnLink="#quote-form-section"
        secondaryBtnText="View Materials"
        secondaryBtnLink="#products"
        eyebrow="droupadi Brick Kiln & Supplies"
        tall={false}
      />

      {/* Product Catalog Grid */}
      <section
        id="products"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24"
      >
        <SectionTitle
          eyebrow="Material Catalog"
          title="High-Strength Building Blocks"
          description="Browse our range of bricks and aggregates. We maintain large stockpiles to guarantee continuous supply for your project without delay."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuoteClick={handleEnquireProduct}
            />
          ))}
        </div>
      </section>

      {/* Logistics & Delivery Details */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Logistics & Standards"
            title="Reliable Deliveries, Verified Materials"
            description="We understand that construction delays cost money. That's why we emphasize timely shipping and high quality control."
            dark
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {logisticsFeatures.map((feat, idx) => (
              <div
                key={idx}
                className="bg-slate-800/50 border border-slate-700/50 p-8 rounded-2xl space-y-4"
              >
                <div className="bg-brand-rust w-12 h-12 flex items-center justify-center rounded-xl shadow-md">
                  {feat.icon}
                </div>
                <h3 className="text-xl font-bold tracking-tight">
                  {feat.title}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed font-light">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote / Enquire Section */}
      <section
        id="quote-form-section"
        ref={formRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 scroll-mt-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 bg-brand-navy rounded-3xl p-8 sm:p-12 md:p-16 shadow-xl relative overflow-hidden">
          {/* Decorative glows */}
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-brand-rust/15 blur-3xl pointer-events-none" />

          {/* Details */}
          <div className="lg:col-span-2 space-y-6 text-white relative z-10 flex flex-col justify-center">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-rust bg-brand-rust/20 px-3.5 py-1 rounded-full border border-brand-rust/30 inline-block w-fit">
              Quotation Request
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Request a Commercial Quote
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed font-light">
              Submit your project details, aggregate or brick requirements, and
              delivery address. Our logistics coordinator will calculate the
              final wholesale rate (including loading, truck delivery, and
              unloading fees) and send over a formal quotation.
            </p>
            <div className="pt-6 border-t border-white/10 text-xs sm:text-sm text-slate-300 space-y-4 font-semibold">
              <div className="flex items-center gap-3">
                <ShieldCheck size={18} className="text-brand-rust shrink-0" />
                <span>Uniform dimensions with low breakage rates</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck size={18} className="text-brand-rust shrink-0" />
                <span>Tractor / Truck delivery to Pune sites</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck size={18} className="text-brand-rust shrink-0" />
                <span>GST billing & official weight-receipts provided</span>
              </div>
            </div>
          </div>

          {/* Dynamic Quote Request Form */}
          <div className="lg:col-span-3 relative z-10">
            <ContactForm
              formType="bricks"
              initialProductOrRoom={selectedProduct}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default BrickSupply;
