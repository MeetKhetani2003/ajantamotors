"use client";

import Link from "next/link";
import { useState } from "react";
import { submitInquiry } from "@/app/actions/contact";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);
    const result = await submitInquiry(formData);

    if (result.success) {
      setMessage({ type: "success", text: "Inquiry sent successfully! We will get back to you soon." });
      (e.target as HTMLFormElement).reset();
    } else {
      setMessage({ type: "error", text: result.error || "Something went wrong." });
    }
    setIsSubmitting(false);
  };

  return (
    <div className="page-transition-enter pb-24">
      {/* Hero Section */}
      <section className="relative pt-48 pb-24 mb-16 flex items-center justify-center overflow-hidden border-b border-gray-200 bg-corporate-light">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80" 
            alt="Office Contact Background" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px]"></div>
        </div>
        
        <div className="relative z-10 max-w-[90%] lg:max-w-[80%] mx-auto px-4 text-center flex flex-col items-center">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm font-bold text-corporate-gray mb-6">
            <Link href="/" className="hover:text-corporate-red transition-colors">Home</Link>
            <i className="ph-bold ph-caret-right text-xs"></i>
            <span className="text-corporate-red">Contact Us</span>
          </div>

          <span className="text-corporate-red font-bold text-sm tracking-widest uppercase mb-2 block">Contact Us</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-corporate-dark mb-6">Get In Touch</h1>
          <p className="text-corporate-gray text-lg max-w-2xl mx-auto font-medium">
            Have a question about our products or need technical support? We&apos;re here to help. Reach out to our team today.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-[90%] lg:max-w-[80%] mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Contact Info */}
        <div className="bg-corporate-light rounded-2xl p-10 md:p-12 border border-corporate-border">
          <h3 className="text-2xl font-bold text-corporate-dark mb-8">Contact Information</h3>
          
          <div className="flex flex-col gap-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-corporate-red shrink-0 shadow-sm border border-gray-100">
                <i className="ph-fill ph-map-pin text-xl"></i>
              </div>
              <div>
                <h4 className="font-bold text-corporate-dark mb-1">Our Location</h4>
                <p className="text-corporate-gray leading-relaxed text-sm md:text-base">
                  Ajanta Motor & Pumps<br />
                  Industrial Area,<br />
                  Gujarat, India
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-corporate-red shrink-0 shadow-sm border border-gray-100">
                <i className="ph-fill ph-phone text-xl"></i>
              </div>
              <div>
                <h4 className="font-bold text-corporate-dark mb-1">Phone Number</h4>
                <p className="text-corporate-gray leading-relaxed text-sm md:text-base">
                  +91 98765 43210<br />
                  +91 98765 43211
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-corporate-red shrink-0 shadow-sm border border-gray-100">
                <i className="ph-fill ph-envelope-simple text-xl"></i>
              </div>
              <div>
                <h4 className="font-bold text-corporate-dark mb-1">Email Address</h4>
                <p className="text-corporate-gray leading-relaxed text-sm md:text-base">
                  info@ajantamotor.com<br />
                  sales@ajantamotor.com
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-10 border-t border-gray-200">
            <h4 className="font-bold text-corporate-dark mb-4">Business Hours</h4>
            <div className="flex justify-between text-sm text-corporate-gray mb-2">
              <span>Monday - Saturday:</span>
              <span className="font-bold text-corporate-dark">9:00 AM - 6:00 PM</span>
            </div>
            <div className="flex justify-between text-sm text-corporate-gray">
              <span>Sunday:</span>
              <span className="font-bold text-corporate-red">Closed</span>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white rounded-2xl p-10 md:p-12 shadow-card border border-gray-100 relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-corporate-light rounded-bl-[100px] -z-10 opacity-50"></div>
          <h3 className="text-2xl font-bold text-corporate-dark mb-8">Send us a Message</h3>
          
          <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
            {message && (
              <div className={`p-4 rounded-lg text-sm font-bold ${message.type === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                {message.text}
              </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-corporate-dark">Name</label>
                <input type="text" name="name" required placeholder="John Doe" className="px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-corporate-red focus:ring-1 focus:ring-corporate-red transition-all bg-gray-50/50 focus:bg-white" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-corporate-dark">Email</label>
                <input type="email" name="email" required placeholder="john@example.com" className="px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-corporate-red focus:ring-1 focus:ring-corporate-red transition-all bg-gray-50/50 focus:bg-white" />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-corporate-dark">Phone Number</label>
                <input type="tel" name="phone" required placeholder="+91 12345 67890" className="px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-corporate-red focus:ring-1 focus:ring-corporate-red transition-all bg-gray-50/50 focus:bg-white" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-corporate-dark">Interested Product</label>
                <select name="product" className="px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-corporate-red focus:ring-1 focus:ring-corporate-red transition-all bg-gray-50/50 focus:bg-white cursor-pointer">
                  <option value="">Select a product...</option>
                  <option value="3-phase">3 Phase AC Motor</option>
                  <option value="1-phase">1 Phase AC Motor</option>
                  <option value="self-priming">Self Priming Pump</option>
                  <option value="sharp-v">Sharp & V-Type Pump</option>
                  <option value="general">General Inquiry</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-corporate-dark">Message</label>
              <textarea name="message" rows={5} placeholder="Write your message here..." className="px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-corporate-red focus:ring-1 focus:ring-corporate-red transition-all resize-none bg-gray-50/50 focus:bg-white"></textarea>
            </div>

            <button type="submit" disabled={isSubmitting} className="mt-4 px-8 py-4 bg-corporate-red text-white font-bold rounded-lg hover:bg-red-700 hover:shadow-[0_4px_15px_rgba(220,38,38,0.3)] transition-all w-full flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
              {isSubmitting ? "Sending..." : "Send Message"} <i className="ph-bold ph-paper-plane-right"></i>
            </button>
          </form>
        </div>
        
      </section>
    </div>
  );
}
