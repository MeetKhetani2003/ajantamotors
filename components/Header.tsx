"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Global Header - Premium Pill Type */}
      <header
        id="main-header"
        className={`fixed left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl transition-all duration-300 ${
          isScrolled 
            ? "top-4 bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-100 rounded-full" 
            : "top-6 bg-white shadow-xl border border-gray-100 rounded-full"
        }`}
      >
        <div className="px-6 md:px-8 py-2 flex justify-between items-center">
          {/* Logo - Native img tag prevents Next.js blur/compression */}
          <Link href="/" className="flex items-center shrink-0">
            <img 
              src="/logo.png" 
              alt="Ajanta Motor & Pumps" 
              className="h-14 md:h-[75px] -my-3 w-auto object-contain transition-transform hover:scale-105 duration-300"
            />
          </Link>

          {/* Desktop Links */}
          <nav id="desktop-nav" className="hidden lg:flex items-center gap-2 font-bold text-[15px] text-corporate-dark">
            <Link href="/" className="px-4 py-2.5 rounded-full hover:bg-gray-50 hover:text-corporate-red transition-colors">
              Home
            </Link>
            <Link href="/about" className="px-4 py-2.5 rounded-full hover:bg-gray-50 hover:text-corporate-red transition-colors">
              About Us
            </Link>

            {/* Dropdown */}
            <div className="relative group px-1 py-2.5">
              <Link
                href="/products"
                className="px-4 py-2.5 rounded-full flex items-center gap-1.5 hover:bg-gray-50 hover:text-corporate-red transition-colors cursor-pointer"
              >
                Our Products <i className="ph-bold ph-caret-down text-xs"></i>
              </Link>
              <div className="absolute top-[110%] left-0 w-64 bg-white border border-gray-100 shadow-[0_10px_40px_rgb(0,0,0,0.08)] rounded-2xl py-3 z-50 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 opacity-0 invisible translate-y-3">
                <Link
                  href="/products/3-phase-motor"
                  className="block px-6 py-3 hover:bg-gray-50 hover:text-corporate-red hover:pl-7 transition-all font-semibold text-[14px]"
                >
                  3 Phase AC Motor
                </Link>
                <Link
                  href="/products/1-phase-motor"
                  className="block px-6 py-3 hover:bg-gray-50 hover:text-corporate-red hover:pl-7 transition-all font-semibold text-[14px]"
                >
                  1 Phase AC Motor
                </Link>
                <Link
                  href="/products/self-priming-pump"
                  className="block px-6 py-3 hover:bg-gray-50 hover:text-corporate-red hover:pl-7 transition-all font-semibold text-[14px]"
                >
                  Self Priming Pump
                </Link>
                <Link
                  href="/products/sharp-v-type-pump"
                  className="block px-6 py-3 hover:bg-gray-50 hover:text-corporate-red hover:pl-7 transition-all font-semibold text-[14px]"
                >
                  Sharp & V-Type Pump
                </Link>
              </div>
            </div>



          </nav>

          {/* CTA / Contact */}
          <div className="hidden lg:flex items-center">
            <Link
              href="/contact"
              className="px-7 py-3 bg-corporate-red text-white text-[15px] font-bold rounded-full hover:bg-red-700 hover:shadow-[0_4px_15px_rgba(220,38,38,0.3)] transition-all transform hover:-translate-y-0.5 border-2 border-transparent"
            >
              Inquire Now
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-btn"
            className="lg:hidden text-corporate-dark p-2 hover:bg-gray-100 rounded-full transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <i className={`ph-bold ${isMobileMenuOpen ? "ph-x" : "ph-list"} text-2xl`}></i>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 bg-white/98 backdrop-blur-xl z-40 transform transition-transform duration-300 pt-32 px-8 overflow-y-auto ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="flex flex-col gap-6 text-2xl font-bold text-corporate-dark pb-12">
          <Link href="/" className="mobile-link hover:text-corporate-red transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
            Home
          </Link>
          <Link href="/about" className="mobile-link hover:text-corporate-red transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
            About Us
          </Link>
          <div className="flex flex-col gap-4">
            <Link href="/products" className="mobile-link hover:text-corporate-red transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
              Our Products
            </Link>
            <div className="pl-6 flex flex-col gap-4 text-lg font-medium text-gray-500 border-l-[3px] border-gray-200 ml-2">
              <Link href="/products/3-phase-motor" className="hover:text-corporate-red transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                3 Phase AC Motor
              </Link>
              <Link href="/products/1-phase-motor" className="hover:text-corporate-red transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                1 Phase AC Motor
              </Link>
              <Link href="/products/self-priming-pump" className="hover:text-corporate-red transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                Self Priming Pump
              </Link>
              <Link href="/products/sharp-v-type-pump" className="hover:text-corporate-red transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                Sharp & V-Type Pump
              </Link>
            </div>
          </div>


          <Link href="/contact" className="mobile-link text-[#0056b3] mt-4" onClick={() => setIsMobileMenuOpen(false)}>
            Contact Us <i className="ph-bold ph-arrow-right inline-block translate-y-1"></i>
          </Link>
        </nav>
      </div>
    </>
  );
}
