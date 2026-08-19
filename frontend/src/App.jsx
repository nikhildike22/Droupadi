import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import WhatsAppButton from "./components/WhatsAppButton";

// Pages
import Home from "./pages/Home";
import MarriageLawns from "./pages/MarriageLawns";
import Rooms from "./pages/Rooms";
import BrickSupply from "./pages/BrickSupply";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-[#FDFBF7]">
        {/* Reset window scroll position on page transition */}
        <ScrollToTop />

        {/* Global sticky navbar header */}
        <Navbar />

        {/* Dynamic page content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/lawn" element={<MarriageLawns />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/bricks" element={<BrickSupply />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Floating WhatsApp chat button */}
        <WhatsAppButton message="Hi droupadi Group, I would like to enquire about your services (Wedding venue / Rooms / Brick supply)." />

        {/* Global footer with quick links and info */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
