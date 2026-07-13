import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AJANTA MOTOR & PUMPS | Corporate Official Website",
  description: "AJANTA Motor & Pumps: Empowering a dynamic world with reliable electrical solutions. Premium industrial motors and pumps.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <Script src="https://unpkg.com/@phosphor-icons/web" strategy="beforeInteractive" />
      </head>
      <body className={`${inter.className} min-h-full flex flex-col font-sans selection:bg-corporate-red selection:text-white`}>
        <Header />
        <main id="app-root" className="flex-grow">
          {children}
        </main>
        <Footer />
        
        {/* Floating WhatsApp Button */}
        <a 
          href="https://wa.me/919825661623" 
          target="_blank" 
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-[0_4px_15px_rgba(37,211,102,0.4)] hover:bg-[#128C7E] hover:scale-110 hover:shadow-[0_6px_20px_rgba(37,211,102,0.6)] transition-all duration-300 group"
          aria-label="Chat with us on WhatsApp"
        >
          <i className="ph-fill ph-whatsapp-logo text-3xl animate-pulse"></i>
          
          {/* Tooltip */}
          <span className="absolute right-16 bg-white text-corporate-dark px-3 py-1.5 rounded-lg text-sm font-bold shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap border border-gray-100">
            Chat with us
          </span>
        </a>
      </body>
    </html>
  );
}
