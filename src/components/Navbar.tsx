// No external link component needed for Vite React
import { useState } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-sm border-b border-[#E5E5E5] z-50">
      <nav className="max-w-7xl mx-auto flex items-center justify-between p-4 md:p-6">
        <div className="text-2xl font-bold text-[#FF3B00]">APEX X</div>
        {/* Desktop menu */}
        <ul className="hidden md:flex space-x-6 text-[#111111]">
            <li><a href="#spec-showcase" className="hover:text-[#FF3B00]">Specs</a></li>
            <li><a href="#engineering-deep-dive" className="hover:text-[#FF3B00]">Engineering</a></li>
            <li><a href="#reserve-section" className="hover:text-[#FF3B00]">Reserve</a></li>
        </ul>
        {/* Mobile toggle */}
        <button
          className="md:hidden text-[#111111]"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </nav>
      {mobileOpen && (
        <ul className="md:hidden flex flex-col space-y-4 bg-white p-4 border-t border-[#E5E5E5]">
            <li><a href="#spec-showcase" className="block hover:text-[#FF3B00]">Specs</a></li>
            <li><a href="#engineering-deep-dive" className="block hover:text-[#FF3B00]">Engineering</a></li>
            <li><a href="#reserve-section" className="block hover:text-[#FF3B00]">Reserve</a></li>
        </ul>
      )}
    </header>
  );
}
