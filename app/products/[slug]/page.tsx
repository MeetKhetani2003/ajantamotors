import Link from "next/link";
import { notFound } from "next/navigation";
import ProductInquiryButton from "../../../components/ProductInquiryButton";

// Mock data for products based on the HTML template
const productData = {
  "3-phase-motor": {
    category: "Industrial Motors",
    title: "3 Phase AC Squirrel Cage Induction Motor",
    description: "IE2, High-performance, energy-efficient motors designed for reliability and durability across diverse industrial and commercial applications.",
    image: "/3 PHASE AC SQUIRREL CAGE INDUCTION MOTOR.png",
    specs: {
      "Power": "0.25-10 HP",
      "Phase": "3",
      "Voltage": "415 V (± 6%)",
      "Frequency": "50 Hz (±3%)",
      "Speed": "960-2840 RPM",
      "Duty": "S1 Continuous",
      "Max Fluid Temp": "50°C",
      "Frame Size": "71 To 132",
      "Fan Type": "Virgin Plastic"
    },
    fullWidthSpec: {
      label: "Starting Method",
      value: "0.5-3.0HP:DOL | 3.0-10 HP SD"
    },
    recommendedUsage: ["Gear Box", "Power Fan", "Compressor", "Water Pump"]
  },
  "1-phase-motor": {
    category: "Industrial Motors",
    title: "1 Phase AC Squirrel Cage Induction Motor",
    description: "Reliable single-phase induction motor engineered for continuous operation and versatile commercial applications.",
    image: "/1 Phase AC Squirrel Cage Induction Motor.png",
    specs: {
      "Power": "0.25-3 HP",
      "Phase": "1",
      "Voltage": "230 V (± 6%)",
      "Frequency": "50 Hz (±3%)",
      "Speed": "1440-2880 RPM",
      "Duty": "S1 Continuous",
      "Max Fluid Temp": "50°C",
      "Frame Size": "71 To 112",
      "Fan Type": "Virgin Plastic"
    },
    fullWidthSpec: {
      label: "Starting Method",
      value: "CSCR / CSIR"
    },
    recommendedUsage: ["Domestic Pump", "Small Compressor", "Atta Chakki", "Blower"]
  },
  "self-priming-pump": {
    category: "Pumps",
    title: "Single Phase Self Priming Pump",
    description: "Robust and efficient pumps engineered to deliver exceptional fluid management solutions for industries, agriculture, and infrastructure.",
    image: "/Single Phase Self Priming Pump.png",
    specs: {
      "Power": "0.5-1.0 HP",
      "Phase": "1",
      "Voltage": "230 V",
      "Frequency": "50 Hz",
      "Speed": "2880 RPM",
      "Duty": "S1 Continuous",
      "Max Head": "30 Meters",
      "Max Flow": "3000 LPH",
      "Body Material": "Cast Iron"
    },
    fullWidthSpec: {
      label: "Application",
      value: "Domestic Water Supply, Small Gardening"
    },
    recommendedUsage: ["Residential Buildings", "Gardening", "Car Washing", "Water Transfer"]
  },
  "sharp-v-type-pump": {
    category: "Pumps",
    title: "Sharp Type & V-Type Selfpriming Pump",
    description: "High-capacity monoblock pump designed for robust performance and superior fluid dynamics in domestic and agricultural settings.",
    image: "/Single Phase Sharp Type And V-Type Selfpriming Pump.png",
    specs: {
      "Power": "0.5-2.0 HP",
      "Phase": "1",
      "Voltage": "230 V",
      "Frequency": "50 Hz",
      "Speed": "2880 RPM",
      "Duty": "S1 Continuous",
      "Max Head": "45 Meters",
      "Max Flow": "4500 LPH",
      "Impeller": "Brass/Cast Iron"
    },
    fullWidthSpec: {
      label: "Application",
      value: "Agriculture, High Rise Buildings, Industrial"
    },
    recommendedUsage: ["Agriculture", "High Rise Buildings", "Industrial Cooling", "Sprinklers"]
  }
};

type Params = {
  slug: string;
};

// Note: params needs to be handled properly in Next.js 15
export default async function ProductPage(props: { params: Promise<Params> }) {
  const params = await props.params;
  const product = productData[params.slug as keyof typeof productData];

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-corporate-light min-h-screen">
      <div className="max-w-[90%] lg:max-w-[80%] mx-auto px-4 pt-32 pb-12">
        <Link href="/products" className="inline-flex items-center gap-2 text-corporate-gray hover:text-corporate-red transition-colors text-sm font-bold mb-6">
          <i className="ph ph-arrow-left"></i> Back to Products
        </Link>
        
        <div className="bg-white rounded-xl shadow-card border border-corporate-border overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Image */}
            <div className="p-8 lg:p-12 bg-gray-50 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-corporate-border">
              <img src={product.image} alt={product.title} className="max-w-full h-auto rounded shadow-sm" />
            </div>
            
            {/* Details */}
            <div className="p-8 lg:p-12">
              <span className="text-corporate-red font-bold text-xs tracking-widest uppercase mb-2 block">{product.category}</span>
              <h1 className="text-3xl md:text-4xl font-bold text-corporate-dark mb-4">{product.title}</h1>
              <p className="text-corporate-gray leading-relaxed mb-8">
                {product.description}
              </p>
              
              <h3 className="text-xl font-bold text-corporate-dark mb-4 border-b border-corporate-border pb-2">Technical Specifications</h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="bg-corporate-light p-3 rounded border border-corporate-border">
                    <span className="block text-xs text-corporate-gray">{key}</span>
                    <strong className="block text-corporate-dark">{value}</strong>
                  </div>
                ))}
              </div>
              
              <div className="bg-corporate-light p-3 rounded border border-corporate-border mb-8">
                <span className="block text-xs text-corporate-gray">{product.fullWidthSpec.label}</span>
                <strong className="block text-corporate-dark">{product.fullWidthSpec.value}</strong>
              </div>

              <h3 className="text-lg font-bold text-corporate-dark mb-4">Recommended Usage</h3>
              <div className="flex flex-wrap gap-3 mb-8">
                {product.recommendedUsage.map((usage, index) => (
                  <span key={index} className="px-4 py-2 bg-white border border-corporate-border text-sm font-medium rounded-full text-corporate-gray shadow-sm">
                    {usage}
                  </span>
                ))}
              </div>

              <ProductInquiryButton productTitle={product.title} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
