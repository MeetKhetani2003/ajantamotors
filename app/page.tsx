"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
  const testimonialsData = [
    { text: "Excellent quality motors and prompt service. We have been using Ajanta products for our industrial needs and they perform flawlessly.", name: "Rahul Patel", role: "Industrial Client", initial: "R", color: "bg-corporate-blue" },
    { text: "The single phase pumps we ordered are extremely durable and energy efficient. Highly recommend Ajanta Motor & Pumps.", name: "Amit Sharma", role: "Agriculture Sector", initial: "A", color: "bg-corporate-red" },
    { text: "Reliable electrical solutions with competitive pricing. Their technical support team is also very knowledgeable.", name: "Sanjay Desai", role: "Construction", initial: "S", color: "bg-corporate-dark" },
    { text: "Ajanta's products have never let us down. We highly appreciate their timely delivery and excellent customer support.", name: "Vikram Singh", role: "Commercial Developer", initial: "V", color: "bg-emerald-600" }
  ];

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
    // Initial check
    revealOnScroll();
    return () => window.removeEventListener("scroll", revealOnScroll);
  }, []);

  return (
    <div className="page-transition-enter">
      {/* Hero Section */}
      <section className="relative bg-corporate-light overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80"
            alt="Industrial Manufacturing"
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="max-w-[90%] lg:max-w-[80%] mx-auto px-4 py-32 md:py-48 min-h-[85vh] relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-corporate-border rounded-full text-xs font-bold text-corporate-gray uppercase tracking-widest mb-6 shadow-sm reveal">
              <span className="w-2 h-2 rounded-full bg-corporate-red"></span> ISO 9001:2015 Certified
            </div>
            <h1
              className="text-4xl md:text-6xl font-extrabold text-corporate-dark leading-[1.1] mb-6 reveal"
              style={{ transitionDelay: "100ms" }}
            >
              Empowering a Dynamic World with <span className="text-corporate-red">Reliable Electrical Solutions.</span>
            </h1>
            <p
              className="text-lg text-corporate-gray mb-10 max-w-lg leading-relaxed reveal"
              style={{ transitionDelay: "200ms" }}
            >
              Engineered for excellence, AJANTA delivers high-performance motors and pumps trusted by industries worldwide for decades.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 reveal" style={{ transitionDelay: "300ms" }}>
              <Link
                href="/products"
                className="px-8 py-4 bg-corporate-dark text-white font-bold rounded hover:bg-corporate-blue transition-colors flex items-center justify-center gap-2 shadow-lg"
              >
                Explore Products <i className="ph ph-arrow-right"></i>
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 bg-white border border-corporate-border text-corporate-dark font-bold rounded hover:border-corporate-dark transition-colors flex items-center justify-center shadow-sm"
              >
                Request a Quote
              </Link>
            </div>
          </div>
          {/* Hero Imagery */}
          <div className="hidden lg:block relative reveal" style={{ transitionDelay: "400ms" }}>
            <div className="absolute inset-0 bg-corporate-red rounded-lg transform translate-x-4 translate-y-4 opacity-10"></div>
            <img
              src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80"
              alt="AJANTA Motors Engineering"
              className="rounded-lg shadow-2xl relative z-10 w-full h-[600px] object-cover"
            />
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-lg shadow-corporate z-20 flex items-center gap-4">
              <div className="w-12 h-12 bg-corporate-light rounded-full flex items-center justify-center">
                <i className="ph ph-medal text-2xl text-corporate-red"></i>
              </div>
              <div>
                <p className="text-sm font-bold text-corporate-dark">ISI Certified</p>
                <p className="text-xs text-corporate-gray">IS:996 | IS:12615 | IS:8472</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 bg-white border-b border-corporate-border">
        <div className="max-w-[90%] lg:max-w-[80%] mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="reveal">
            <span className="text-corporate-red font-bold text-sm tracking-widest uppercase mb-2 block">About Us</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-corporate-dark leading-[1.2] mb-6">
              Empowered By <span className="text-corporate-red">TRUST</span>,<br />
              Engineered For <span className="text-corporate-red">EXCELLENCE</span>
            </h2>
            <p className="text-lg text-corporate-gray leading-relaxed mb-6">
              Established in 2024, we &ldquo;Ajanta Motor & Pumps&rdquo; are engaged in Manufacturing a wide range of products, including Induction Motors, Bench Grinders, Cast Iron AC Motors, and much more. We offer these products at competitive rates and ensure timely delivery within the promised time frame.
            </p>
            <p className="text-corporate-gray leading-relaxed mb-8">
              Under the valuable guidance of our mentor, Mr. Bonny Hadvani (CEO), we have been growing at a remarkable pace in the market. With his extensive industry experience spanning many years, he has enabled us to develop a deep understanding of our clients&rsquo; diverse requirements, allowing us to deliver products with precision, quality, and excellence.
            </p>
            <Link href="/about" className="inline-flex items-center gap-2 text-corporate-dark font-bold hover:text-corporate-red transition-colors">
              Read Our Full Story <i className="ph ph-arrow-right"></i>
            </Link>
          </div>
          <div className="reveal relative">
            <div className="absolute inset-0 bg-corporate-blue rounded-lg transform translate-x-4 translate-y-4 opacity-10"></div>
            <img
              src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80"
              alt="Precision Electrical Engineering"
              className="rounded-lg shadow-xl relative z-10 w-full h-[400px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Product Categories Preview (Moved before Why Choose Us) */}
      <section className="py-24 bg-corporate-light">
        <div className="max-w-[90%] lg:max-w-[80%] mx-auto px-4">
          <div className="text-center mb-16 reveal">
            <span className="text-corporate-red font-bold text-sm tracking-widest uppercase mb-2 block">Our Portfolio</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-corporate-dark">Engineered For Excellence</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card 1 */}
            <Link href="/products/3-phase-motor" className="group bg-white rounded-lg border border-corporate-border overflow-hidden shadow-sm hover:shadow-corporate transition-all duration-300 flex flex-col sm:flex-row reveal">
              <div className="w-full sm:w-2/5 h-48 sm:h-auto bg-gray-100 overflow-hidden relative flex items-center justify-center p-4">
                <img src="/3 PHASE AC SQUIRREL CAGE INDUCTION MOTOR.png" alt="3 Phase Motor" className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6 w-full sm:w-3/5 flex flex-col justify-center">
                <span className="text-xs font-bold text-corporate-gray uppercase tracking-widest mb-1 block">Motors</span>
                <h3 className="text-xl font-bold text-corporate-dark mb-3 group-hover:text-corporate-red transition-colors">3 Phase AC Squirrel Cage Induction Motor</h3>
                <p className="text-sm text-corporate-gray mb-4">IE2, High-performance, energy-efficient motors for diverse industrial applications.</p>
                <span className="text-corporate-red text-sm font-bold flex items-center gap-1 mt-auto">View Details <i className="ph ph-arrow-right"></i></span>
              </div>
            </Link>
            
            {/* Card 2 */}
            <Link href="/products/1-phase-motor" className="group bg-white rounded-lg border border-corporate-border overflow-hidden shadow-sm hover:shadow-corporate transition-all duration-300 flex flex-col sm:flex-row reveal" style={{ transitionDelay: "100ms" }}>
              <div className="w-full sm:w-2/5 h-48 sm:h-auto bg-gray-100 overflow-hidden relative flex items-center justify-center p-4">
                <img src="/1 Phase AC Squirrel Cage Induction Motor.png" alt="1 Phase Motor" className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6 w-full sm:w-3/5 flex flex-col justify-center">
                <span className="text-xs font-bold text-corporate-gray uppercase tracking-widest mb-1 block">Motors</span>
                <h3 className="text-xl font-bold text-corporate-dark mb-3 group-hover:text-corporate-red transition-colors">1 Phase AC Squirrel Cage Induction Motor</h3>
                <p className="text-sm text-corporate-gray mb-4">Reliable single-phase induction motor engineered for continuous operation.</p>
                <span className="text-corporate-red text-sm font-bold flex items-center gap-1 mt-auto">View Details <i className="ph ph-arrow-right"></i></span>
              </div>
            </Link>

            {/* Card 3 */}
            <Link href="/products/self-priming-pump" className="group bg-white rounded-lg border border-corporate-border overflow-hidden shadow-sm hover:shadow-corporate transition-all duration-300 flex flex-col sm:flex-row reveal">
              <div className="w-full sm:w-2/5 h-48 sm:h-auto bg-gray-100 overflow-hidden relative flex items-center justify-center p-4">
                <img src="/Single Phase Self Priming Pump.png" alt="Self Priming Pump" className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6 w-full sm:w-3/5 flex flex-col justify-center">
                <span className="text-xs font-bold text-corporate-gray uppercase tracking-widest mb-1 block">Pumps</span>
                <h3 className="text-xl font-bold text-corporate-dark mb-3 group-hover:text-corporate-red transition-colors">Single Phase Self Priming Pump</h3>
                <p className="text-sm text-corporate-gray mb-4">Robust and efficient pump engineered to deliver exceptional fluid management.</p>
                <span className="text-corporate-red text-sm font-bold flex items-center gap-1 mt-auto">View Details <i className="ph ph-arrow-right"></i></span>
              </div>
            </Link>

            {/* Card 4 */}
            <Link href="/products/sharp-v-type-pump" className="group bg-white rounded-lg border border-corporate-border overflow-hidden shadow-sm hover:shadow-corporate transition-all duration-300 flex flex-col sm:flex-row reveal" style={{ transitionDelay: "100ms" }}>
              <div className="w-full sm:w-2/5 h-48 sm:h-auto bg-gray-100 overflow-hidden relative flex items-center justify-center p-4">
                <img src="/Single Phase Sharp Type And V-Type Selfpriming Pump.png" alt="Sharp Pump" className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6 w-full sm:w-3/5 flex flex-col justify-center">
                <span className="text-xs font-bold text-corporate-gray uppercase tracking-widest mb-1 block">Pumps</span>
                <h3 className="text-xl font-bold text-corporate-dark mb-3 group-hover:text-corporate-red transition-colors">Sharp Type & V-Type Selfpriming Pump</h3>
                <p className="text-sm text-corporate-gray mb-4">High-capacity monoblock pump designed for robust performance.</p>
                <span className="text-corporate-red text-sm font-bold flex items-center gap-1 mt-auto">View Details <i className="ph ph-arrow-right"></i></span>
              </div>
            </Link>
          </div>
          
          <div className="text-center mt-12 reveal">
            <Link href="/products" className="inline-flex items-center gap-2 px-8 py-3 bg-white border border-corporate-border text-corporate-dark font-bold rounded hover:bg-corporate-light transition-colors shadow-sm">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us / Trust Banner (Moved after Products) */}
      <section className="border-b border-corporate-border bg-white py-20">
        <div className="max-w-[90%] lg:max-w-[80%] mx-auto px-4">
          <div className="text-center mb-16 reveal">
            <span className="text-corporate-red font-bold text-sm tracking-widest uppercase mb-2 block">Why Choose Us</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-corporate-dark mb-4">Why Choose AJANTA?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-corporate-border mb-12">
            <div className="reveal p-4">
              <i className="ph ph-shield-check text-5xl text-corporate-red mb-6 mx-auto"></i>
              <h3 className="text-2xl font-bold text-corporate-dark mb-3">Unparalleled Quality</h3>
              <p className="text-corporate-gray text-base leading-relaxed">Every product is a testament to our commitment to excellence, undergoing rigorous quality checks to ensure durability, safety, and top-notch performance.</p>
            </div>
            <div className="reveal p-4" style={{ transitionDelay: "100ms" }}>
              <i className="ph ph-lightbulb text-5xl text-corporate-red mb-6 mx-auto"></i>
              <h3 className="text-2xl font-bold text-corporate-dark mb-3">Innovative Solutions</h3>
              <p className="text-corporate-gray text-base leading-relaxed">We embrace cutting-edge technology and stay ahead of trends to deliver modern, efficient, and future-ready products.</p>
            </div>
            <div className="reveal p-4" style={{ transitionDelay: "200ms" }}>
              <i className="ph ph-users text-5xl text-corporate-red mb-6 mx-auto"></i>
              <h3 className="text-2xl font-bold text-corporate-dark mb-3">Customer-Centric Approach</h3>
              <p className="text-corporate-gray text-base leading-relaxed">From technical assistance to after-sales support, we prioritize your satisfaction at every step.</p>
            </div>
          </div>
          
          <div className="reveal bg-corporate-light rounded-2xl p-8 border border-corporate-border text-center max-w-4xl mx-auto shadow-sm" style={{ transitionDelay: "300ms" }}>
            <div className="flex justify-center gap-4 mb-4 text-corporate-dark">
              <i className="ph ph-certificate text-3xl"></i>
              <i className="ph ph-globe-hemisphere-west text-3xl"></i>
              <i className="ph ph-medal text-3xl"></i>
            </div>
            <p className="text-lg text-corporate-dark font-medium leading-relaxed">
              Backed by CE certification, ISO accreditation, and three ISI licenses for Single Phase Induction Motors, Three Phase Induction Motors, and Self-Priming Pumps, we ensure our offerings meet and exceed globally recognized standards of quality and reliability.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white border-b border-corporate-border overflow-hidden">
        <div className="max-w-[90%] lg:max-w-[80%] mx-auto px-4 relative grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          
          {/* Left Column: Heading and Controls */}
          <div className="reveal">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-corporate-dark leading-[1.15] mb-6">
              Trusted by<br /><span className="text-corporate-red">Industry Leaders.</span>
            </h2>
            <p className="text-lg text-corporate-gray mb-12 max-w-md leading-relaxed">
              Over 500+ institutions rely on Ajanta Motor & Pumps for their critical industrial and pumping operations.
            </p>
            
            {/* Navigation Arrows */}
            <div className="flex gap-4">
              <button 
                onClick={() => setCurrentTestimonial(prev => prev === 0 ? testimonialsData.length - 1 : prev - 1)}
                className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-corporate-dark hover:bg-gray-50 transition-colors"
              >
                <i className="ph ph-caret-left text-lg"></i>
              </button>
              <button 
                onClick={() => setCurrentTestimonial(prev => prev === testimonialsData.length - 1 ? 0 : prev + 1)}
                className="w-12 h-12 rounded-full bg-corporate-dark flex items-center justify-center text-white hover:bg-corporate-red transition-colors shadow-md"
              >
                <i className="ph ph-caret-right text-lg"></i>
              </button>
            </div>
          </div>
          
          {/* Right Column: Testimonial Card */}
          <div className="reveal relative">
            <div className="bg-white p-8 md:p-12 rounded-2xl border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] mb-6 transition-all duration-300 min-h-[320px] flex flex-col justify-between">
              <div>
                <div className="flex gap-1 mb-8">
                  {[...Array(5)].map((_, i) => <i key={i} className="ph-fill ph-star text-yellow-400 text-xl"></i>)}
                </div>
                <p className="text-corporate-dark text-xl md:text-2xl italic leading-relaxed font-medium mb-10">
                  &quot;{testimonialsData[currentTestimonial].text}&quot;
                </p>
              </div>
              
              <div>
                <h4 className="font-bold text-corporate-dark text-lg">{testimonialsData[currentTestimonial].name}</h4>
                <p className="text-sm text-corporate-gray">{testimonialsData[currentTestimonial].role}</p>
              </div>
            </div>
            
            {/* Google Reviews Badge Outside Card */}
            <div className="flex items-center gap-3 px-2">
              <i className="ph-fill ph-google-logo text-[#4285F4] text-3xl"></i>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <span className="font-bold text-corporate-dark text-[15px] leading-tight">Google Reviews</span>
                  <i className="ph-fill ph-check-circle text-blue-500 text-[16px]"></i>
                </div>
                <span className="text-[10px] text-corporate-gray font-bold tracking-widest uppercase">VERIFIED CLIENT</span>
              </div>
            </div>
          </div>
          
        </div>
      </section>

      {/* Applications Preview Section */}
      <section className="py-20 bg-white border-b border-corporate-border">
        <div className="max-w-[90%] lg:max-w-[80%] mx-auto px-4">
          <div className="text-center mb-16 reveal">
            <span className="text-corporate-red font-bold text-sm tracking-widest uppercase mb-2 block">Industries Served</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-corporate-dark mb-4">Versatile Solutions for Every Sector</h2>
            <p className="text-corporate-gray max-w-2xl mx-auto text-lg">Our highly reliable motors and pumps power critical operations across a wide spectrum of industrial and domestic environments.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 reveal">
            <div className="block text-center p-6 bg-corporate-light rounded-lg border border-corporate-border transition-all">
              <i className="ph ph-buildings text-4xl text-corporate-red mb-4 inline-block"></i>
              <h4 className="font-bold text-corporate-dark">Construction</h4>
            </div>
            <div className="block text-center p-6 bg-corporate-light rounded-lg border border-corporate-border transition-all">
              <i className="ph ph-plant text-4xl text-corporate-red mb-4 inline-block"></i>
              <h4 className="font-bold text-corporate-dark">Agriculture</h4>
            </div>
            <div className="block text-center p-6 bg-corporate-light rounded-lg border border-corporate-border transition-all">
              <i className="ph ph-drop text-4xl text-corporate-red mb-4 inline-block"></i>
              <h4 className="font-bold text-corporate-dark">Water Supply</h4>
            </div>
            <div className="block text-center p-6 bg-corporate-light rounded-lg border border-corporate-border transition-all">
              <i className="ph ph-factory text-4xl text-corporate-red mb-4 inline-block"></i>
              <h4 className="font-bold text-corporate-dark">Industrial</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Quality & Certifications Preview */}
      <section className="py-16 bg-corporate-dark text-white">
        <div className="max-w-[90%] lg:max-w-[80%] mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-center text-center divide-y lg:divide-y-0 lg:divide-x divide-white/20">
          <div className="reveal p-4">
            <h4 className="text-4xl font-extrabold text-corporate-red mb-2">IE2</h4>
            <p className="text-sm text-gray-300 font-medium tracking-wide">HIGH EFFICIENCY MOTOR</p>
          </div>
          <div className="reveal p-4" style={{ transitionDelay: "100ms" }}>
            <h4 className="text-3xl font-extrabold mb-2 text-white">IS:996</h4>
            <p className="text-sm text-gray-300 font-medium tracking-wide">ISI CERTIFIED QUALITY</p>
          </div>
          <div className="reveal p-4" style={{ transitionDelay: "200ms" }}>
            <h4 className="text-3xl font-extrabold mb-2 text-white">IS:12615</h4>
            <p className="text-sm text-gray-300 font-medium tracking-wide">ISI CERTIFIED QUALITY</p>
          </div>
          <div className="reveal p-4" style={{ transitionDelay: "300ms" }}>
            <h4 className="text-3xl font-extrabold mb-2 text-white">IS:8472</h4>
            <p className="text-sm text-gray-300 font-medium tracking-wide">ISI CERTIFIED QUALITY</p>
          </div>
        </div>
      </section>
    </div>
  );
}
