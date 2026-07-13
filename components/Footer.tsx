import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-corporate-dark text-white pt-16 pb-8 border-t border-corporate-blue">
      <div className="max-w-[90%] lg:max-w-[80%] mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* About */}
        <div>
          <div className="mb-6">
            <Image 
              src="/logo.png" 
              alt="Ajanta Motor & Pumps" 
              width={200} 
              height={60} 
              className="h-12 w-auto object-contain brightness-0 invert" 
            />
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Empowering a dynamic world with reliable electrical solutions. Premium industrial motors and pumps engineered for excellence.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-corporate-blue flex items-center justify-center text-gray-400 hover:bg-corporate-red hover:text-white transition-colors">
              <i className="ph ph-facebook-logo text-xl"></i>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-corporate-blue flex items-center justify-center text-gray-400 hover:bg-corporate-red hover:text-white transition-colors">
              <i className="ph ph-twitter-logo text-xl"></i>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-corporate-blue flex items-center justify-center text-gray-400 hover:bg-corporate-red hover:text-white transition-colors">
              <i className="ph ph-linkedin-logo text-xl"></i>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-bold mb-6 text-white">Quick Links</h4>
          <ul className="flex flex-col gap-3">
            <li>
              <Link href="/about" className="text-gray-400 hover:text-corporate-red transition-colors text-sm flex items-center gap-2">
                <i className="ph ph-caret-right text-xs"></i> About Us
              </Link>
            </li>
            <li>
              <Link href="/products" className="text-gray-400 hover:text-corporate-red transition-colors text-sm flex items-center gap-2">
                <i className="ph ph-caret-right text-xs"></i> Our Products
              </Link>
            </li>


            <li>
              <Link href="/contact" className="text-gray-400 hover:text-corporate-red transition-colors text-sm flex items-center gap-2">
                <i className="ph ph-caret-right text-xs"></i> Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Products */}
        <div>
          <h4 className="text-lg font-bold mb-6 text-white">Our Products</h4>
          <ul className="flex flex-col gap-3">
            <li>
              <Link href="/products/3-phase-motor" className="text-gray-400 hover:text-corporate-red transition-colors text-sm flex items-center gap-2">
                <i className="ph ph-caret-right text-xs"></i> 3 Phase AC Motor
              </Link>
            </li>
            <li>
              <Link href="/products/1-phase-motor" className="text-gray-400 hover:text-corporate-red transition-colors text-sm flex items-center gap-2">
                <i className="ph ph-caret-right text-xs"></i> 1 Phase AC Motor
              </Link>
            </li>
            <li>
              <Link href="/products/self-priming-pump" className="text-gray-400 hover:text-corporate-red transition-colors text-sm flex items-center gap-2">
                <i className="ph ph-caret-right text-xs"></i> Self Priming Pump
              </Link>
            </li>
            <li>
              <Link href="/products/sharp-v-type-pump" className="text-gray-400 hover:text-corporate-red transition-colors text-sm flex items-center gap-2">
                <i className="ph ph-caret-right text-xs"></i> Sharp & V-Type Pump
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-bold mb-6 text-white">Contact Us</h4>
          <ul className="flex flex-col gap-4">
            <li className="flex items-start gap-3 text-gray-400 text-sm">
              <i className="ph ph-map-pin text-corporate-red text-xl mt-0.5"></i>
              <span>AJANTA Motor & Pumps, Industrial Estate, Phase II, Gujarat, India</span>
            </li>
            <li className="flex items-center gap-3 text-gray-400 text-sm">
              <i className="ph ph-phone text-corporate-red text-xl"></i>
              <span>+91 98256 61623</span>
            </li>
            <li className="flex items-center gap-3 text-gray-400 text-sm">
              <i className="ph ph-envelope-simple text-corporate-red text-xl"></i>
              <span>ajantamotorandpumps@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-[90%] lg:max-w-[80%] mx-auto px-4 pt-8 border-t border-corporate-blue flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <p>&copy; {new Date().getFullYear()} AJANTA Motor & Pumps. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-corporate-red transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-corporate-red transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
