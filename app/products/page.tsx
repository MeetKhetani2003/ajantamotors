"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Products() {
  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");
    const revealOnScroll = () => {
      const windowHeight = window.innerHeight;
      const elementVisible = 150;
      reveals.forEach((reveal) => {
        const elementTop = reveal.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
          reveal.classList.add("active");
        }
      });
    };
    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();
    return () => window.removeEventListener("scroll", revealOnScroll);
  }, []);

  return (
    <div className="page-transition-enter">
      {/* Hero Section */}
      <section className="relative pt-48 pb-24 flex items-center justify-center overflow-hidden border-b border-gray-200 bg-corporate-light">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80" 
            alt="Industrial Manufacturing Background" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px]"></div>
        </div>
        
        <div className="relative z-10 max-w-[90%] lg:max-w-[80%] mx-auto px-4 text-center flex flex-col items-center">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm font-bold text-corporate-gray mb-6">
            <Link href="/" className="hover:text-corporate-red transition-colors">Home</Link>
            <i className="ph-bold ph-caret-right text-xs"></i>
            <span className="text-corporate-red">Products</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold text-corporate-dark mb-4">Our Products</h1>
          <p className="text-corporate-gray text-lg max-w-2xl mx-auto font-medium">
            Browse our comprehensive range of high-performance industrial motors and reliable fluid management pumps.
          </p>
        </div>
      </section>
      
      <section className="py-16 bg-white">
        <div className="max-w-[90%] lg:max-w-[80%] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card 1 */}
            <Link href="/products/3-phase-motor" className="group bg-white rounded-lg border border-corporate-border overflow-hidden shadow-sm hover:shadow-corporate transition-all duration-300 reveal flex flex-col">
              <div className="w-full h-64 bg-gray-100 overflow-hidden relative p-4 flex items-center justify-center">
                <img src="/3 PHASE AC SQUIRREL CAGE INDUCTION MOTOR.png" alt="3 Phase Motor" className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <span className="text-xs font-bold text-corporate-gray uppercase tracking-widest mb-2 block">Industrial Motors</span>
                <h3 className="text-2xl font-bold text-corporate-dark mb-3 group-hover:text-corporate-red transition-colors">3 Phase AC Squirrel Cage Induction Motor</h3>
                <p className="text-corporate-gray mb-6 flex-grow">IE2, High-performance, energy-efficient motors designed for reliability and durability across diverse industrial and commercial applications.</p>
                <span className="text-corporate-red text-sm font-bold flex items-center gap-1">Technical Specifications <i className="ph ph-arrow-right"></i></span>
              </div>
            </Link>
            
            {/* Card 2 */}
            <Link href="/products/1-phase-motor" className="group bg-white rounded-lg border border-corporate-border overflow-hidden shadow-sm hover:shadow-corporate transition-all duration-300 reveal flex flex-col">
              <div className="w-full h-64 bg-gray-100 overflow-hidden relative p-4 flex items-center justify-center">
                <img src="/1 Phase AC Squirrel Cage Induction Motor.png" alt="1 Phase Motor" className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <span className="text-xs font-bold text-corporate-gray uppercase tracking-widest mb-2 block">Industrial Motors</span>
                <h3 className="text-2xl font-bold text-corporate-dark mb-3 group-hover:text-corporate-red transition-colors">1 Phase AC Squirrel Cage Induction Motor</h3>
                <p className="text-corporate-gray mb-6 flex-grow">Reliable single-phase induction motor engineered for continuous operation and versatile commercial applications.</p>
                <span className="text-corporate-red text-sm font-bold flex items-center gap-1">Technical Specifications <i className="ph ph-arrow-right"></i></span>
              </div>
            </Link>

            {/* Card 3 */}
            <Link href="/products/self-priming-pump" className="group bg-white rounded-lg border border-corporate-border overflow-hidden shadow-sm hover:shadow-corporate transition-all duration-300 reveal flex flex-col">
              <div className="w-full h-64 bg-gray-100 overflow-hidden relative p-4 flex items-center justify-center">
                <img src="/Single Phase Self Priming Pump.png" alt="SP Pump" className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <span className="text-xs font-bold text-corporate-gray uppercase tracking-widest mb-2 block">Pumps</span>
                <h3 className="text-2xl font-bold text-corporate-dark mb-3 group-hover:text-corporate-red transition-colors">Single Phase Self Priming Pump</h3>
                <p className="text-corporate-gray mb-6 flex-grow">Robust and efficient pumps engineered to deliver exceptional fluid management solutions for industries, agriculture, and infrastructure.</p>
                <span className="text-corporate-red text-sm font-bold flex items-center gap-1">Technical Specifications <i className="ph ph-arrow-right"></i></span>
              </div>
            </Link>

            {/* Card 4 */}
            <Link href="/products/sharp-v-type-pump" className="group bg-white rounded-lg border border-corporate-border overflow-hidden shadow-sm hover:shadow-corporate transition-all duration-300 reveal flex flex-col">
              <div className="w-full h-64 bg-gray-100 overflow-hidden relative p-4 flex items-center justify-center">
                <img src="/Single Phase Sharp Type And V-Type Selfpriming Pump.png" alt="Sharp Pump" className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <span className="text-xs font-bold text-corporate-gray uppercase tracking-widest mb-2 block">Pumps</span>
                <h3 className="text-2xl font-bold text-corporate-dark mb-3 group-hover:text-corporate-red transition-colors">Single Phase Sharp Type & V-Type Selfpriming Pump</h3>
                <p className="text-corporate-gray mb-6 flex-grow">High-capacity monoblock pump designed for robust performance and superior fluid dynamics in domestic and agricultural settings.</p>
                <span className="text-corporate-red text-sm font-bold flex items-center gap-1">Technical Specifications <i className="ph ph-arrow-right"></i></span>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
