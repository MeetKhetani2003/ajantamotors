"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function About() {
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
    <div className="page-transition-enter bg-white">
      {/* Hero Section */}
      <section className="relative pt-48 pb-24 flex items-center justify-center overflow-hidden border-b border-gray-200 bg-corporate-light">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80" 
            alt="Engineering Factory Background" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px]"></div>
        </div>
        
        <div className="relative z-10 max-w-[90%] lg:max-w-[80%] mx-auto px-4 text-center flex flex-col items-center">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm font-bold text-corporate-gray mb-6">
            <Link href="/" className="hover:text-corporate-red transition-colors">Home</Link>
            <i className="ph-bold ph-caret-right text-xs"></i>
            <span className="text-corporate-red">About Us</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold text-corporate-dark mb-4">About AJANTA</h1>
          <p className="text-corporate-gray text-lg max-w-2xl mx-auto font-medium">
            A trusted name in the electrical manufacturing industry, renowned for innovation, precision engineering, and unwavering quality.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-[90%] lg:max-w-[80%] mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="reveal">
            <h2 className="text-3xl md:text-4xl font-extrabold text-corporate-dark mb-6">Empowered By Trust, Engineered For Excellence</h2>
            <p className="text-corporate-gray leading-relaxed mb-6">
              Established in 2024, we &ldquo;Ajanta Motor & Pumps&rdquo; are engaged in Manufacturing a wide range of products, including Induction Motors, Bench Grinders, Cast Iron AC Motors, and much more. We offer these products at competitive rates and ensure timely delivery within the promised time frame.
            </p>
            <p className="text-corporate-gray leading-relaxed mb-8">
              Under the valuable guidance of our mentor, Mr. Bonny Hadvani (CEO), we have been growing at a remarkable pace in the market. With his extensive industry experience spanning many years, he has enabled us to develop a deep understanding of our clients&rsquo; diverse requirements, allowing us to deliver products with precision, quality, and excellence.
            </p>
            
            <div className="flex items-center gap-6 p-6 bg-corporate-light rounded-lg border border-corporate-border">
              <i className="ph ph-medal text-5xl text-corporate-red"></i>
              <div>
                <h4 className="font-bold text-corporate-dark text-lg">Decades of Excellence</h4>
                <p className="text-sm text-corporate-gray">A proven track record of industrial reliability.</p>
              </div>
            </div>
          </div>
          <div className="reveal">
            <img 
              src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80" 
              alt="Precision Engineering" 
              className="rounded-xl shadow-card w-full object-cover h-[500px]" 
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-corporate-dark text-white">
        <div className="max-w-[90%] lg:max-w-[80%] mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-corporate-blue p-10 rounded-xl reveal border border-white/10">
            <i className="ph ph-target text-5xl text-corporate-red mb-6"></i>
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="text-gray-300 leading-relaxed">
              At AJANTA, our mission is to engineer innovative, reliable, and sustainable electrical solutions that empower industries and communities worldwide. We are committed to delivering unparalleled quality, leveraging cutting-edge technology.
            </p>
          </div>
          <div className="bg-corporate-blue p-10 rounded-xl reveal border border-white/10" style={{ transitionDelay: "100ms" }}>
            <i className="ph ph-eye text-5xl text-corporate-red mb-6"></i>
            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
            <p className="text-gray-300 leading-relaxed">
              Our vision is to be a global leader in the motor electrical manufacturing industry, recognized for our unwavering commitment to innovation, precision, and excellence. We aspire to set new benchmarks in performance, sustainability, and customer satisfaction.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
