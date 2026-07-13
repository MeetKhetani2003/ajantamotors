"use client";

import { useState } from "react";
import { submitInquiry } from "@/app/actions/contact";

export default function ProductInquiryButton({ productTitle }: { productTitle: string }) {
  const [isOpen, setIsOpen] = useState(false);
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
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="inline-block px-8 py-3 bg-corporate-red text-white font-bold rounded hover:bg-red-700 transition-colors shadow-md"
      >
        Inquire Now
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          ></div>
          
          {/* Modal Content */}
          <div className="relative bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in duration-200">
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-corporate-light">
              <h3 className="text-2xl font-bold text-corporate-dark">Inquire About Product</h3>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white hover:bg-gray-100 text-corporate-dark transition-colors border border-gray-200 shadow-sm"
              >
                <i className="ph-bold ph-x text-lg"></i>
              </button>
            </div>
            
            {/* Form */}
            <div className="p-6 md:p-8 overflow-y-auto custom-scrollbar">
              <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                {message && (
                  <div className={`p-4 rounded-lg text-sm font-bold ${message.type === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                    {message.text}
                  </div>
                )}
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-bold text-corporate-dark">Name</label>
                    <input type="text" name="name" required placeholder="John Doe" className="px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-corporate-red focus:ring-1 focus:ring-corporate-red transition-all bg-gray-50/50 focus:bg-white" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-bold text-corporate-dark">Email</label>
                    <input type="email" name="email" required placeholder="john@example.com" className="px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-corporate-red focus:ring-1 focus:ring-corporate-red transition-all bg-gray-50/50 focus:bg-white" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-bold text-corporate-dark">Phone Number</label>
                    <input type="tel" name="phone" required placeholder="+91 12345 67890" className="px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-corporate-red focus:ring-1 focus:ring-corporate-red transition-all bg-gray-50/50 focus:bg-white" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-bold text-corporate-dark">Selected Product</label>
                    <input type="text" name="product" value={productTitle} readOnly className="px-4 py-3 rounded-lg border border-gray-200 bg-gray-100 text-corporate-gray font-medium focus:outline-none cursor-not-allowed" />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-bold text-corporate-dark">Message</label>
                  <textarea name="message" rows={4} placeholder="Write your specific requirements..." className="px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-corporate-red focus:ring-1 focus:ring-corporate-red transition-all resize-none bg-gray-50/50 focus:bg-white"></textarea>
                </div>

                <button type="submit" disabled={isSubmitting} className="mt-2 px-8 py-3.5 bg-corporate-red text-white font-bold rounded-lg hover:bg-red-700 hover:shadow-lg transition-all w-full flex justify-center items-center gap-2 text-lg disabled:opacity-70 disabled:cursor-not-allowed">
                  {isSubmitting ? "Submitting..." : "Submit Inquiry"} <i className="ph-bold ph-paper-plane-right"></i>
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
