import { useState, useEffect } from "react";
import { MotorcycleScroll } from "@/components/MotorcycleScroll";
import HeadphoneScroll from "@/components/HeadphoneScroll";
import Navbar from "@/components/Navbar";
import ZigZagTitles from "@/components/ZigZagTitles";
import { 
  Zap, 
  Cpu, 
  Activity, 
  ShieldCheck, 
  ChevronRight, 
  ArrowRight,
  Globe,
  Sliders
} from "lucide-react";

export function App() {
  const [activeTab, setActiveTab] = useState<"specs" | "dimensions" | "battery">("specs");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-[#111111] antialiased">
      
      {/* 1. CINEMATIC SCROLL HERO */}
      <HeadphoneScroll />

      {/* 2. CORE SCROLLYTELLING INTERACTION */}
      <main>
        <MotorcycleScroll />

        {/* 3. TECHNICAL SPECIFICATIONS GRID (Premium Card Showcase) */}
        <section className="py-24 bg-[#FAFAFA] border-t border-[#E5E5E5]" id="spec-showcase">
          <div className="mx-auto max-w-7xl px-6 md:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#FF3B00]">MECHANICAL APEX</span>
                <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#111111] mt-2">
                  Technical Architecture
                </h2>
              </div>
              <p className="max-w-md text-sm md:text-base text-[#666666] font-medium leading-relaxed">
                Form follows function, pushed to the absolute extreme. Constructed with components originally engineered for aerospace applications.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Feature 1 */}
              <div className="bg-white border border-[#E5E5E5] rounded-3xl p-8 hover:shadow-xl hover:border-[#FF3B00]/40 transition-all duration-500 group">
                <div className="h-12 w-12 rounded-2xl bg-[#FAFAFA] flex items-center justify-center border border-[#E5E5E5] text-[#FF3B00] mb-8 group-hover:bg-[#FF3B00] group-hover:text-white transition-colors duration-300">
                  <Zap className="h-5 w-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF3B00] block mb-2">Power unit</span>
                <h3 className="text-xl font-bold uppercase tracking-tight text-[#111111] mb-3">APEX CORE Drive</h3>
                <p className="text-xs leading-relaxed text-[#666666] font-medium mb-6">
                  Liquid-cooled high-flux electric motor generating 220 horsepower. Delivers immediate, seamless torque from 0 to 14,000 RPM.
                </p>
                <div className="h-[1px] w-full bg-[#E5E5E5] mb-6" />
                <div className="flex items-center justify-between text-xs font-bold text-[#111111]">
                  <span>0–60 MPH</span>
                  <span className="text-[#FF3B00]">1.8 Seconds</span>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="bg-white border border-[#E5E5E5] rounded-3xl p-8 hover:shadow-xl hover:border-[#FF3B00]/40 transition-all duration-500 group">
                <div className="h-12 w-12 rounded-2xl bg-[#FAFAFA] flex items-center justify-center border border-[#E5E5E5] text-[#FF3B00] mb-8 group-hover:bg-[#FF3B00] group-hover:text-white transition-colors duration-300">
                  <Cpu className="h-5 w-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF3B00] block mb-2">Chassis loop</span>
                <h3 className="text-xl font-bold uppercase tracking-tight text-[#111111] mb-3">Titanium Exoskeleton</h3>
                <p className="text-xs leading-relaxed text-[#666666] font-medium mb-6">
                  Ultra-light Grade 5 titanium structure milled using advanced CNC tolerances. Rigidity and weight optimized for maximum feedback.
                </p>
                <div className="h-[1px] w-full bg-[#E5E5E5] mb-6" />
                <div className="flex items-center justify-between text-xs font-bold text-[#111111]">
                  <span>NET WEIGHT</span>
                  <span className="text-[#FF3B00]">138 kg</span>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="bg-white border border-[#E5E5E5] rounded-3xl p-8 hover:shadow-xl hover:border-[#FF3B00]/40 transition-all duration-500 group">
                <div className="h-12 w-12 rounded-2xl bg-[#FAFAFA] flex items-center justify-center border border-[#E5E5E5] text-[#FF3B00] mb-8 group-hover:bg-[#FF3B00] group-hover:text-white transition-colors duration-300">
                  <Activity className="h-5 w-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF3B00] block mb-2">Aerodynamics</span>
                <h3 className="text-xl font-bold uppercase tracking-tight text-[#111111] mb-3">Active Winglet Array</h3>
                <p className="text-xs leading-relaxed text-[#666666] font-medium mb-6">
                  Dynamic carbon fiber winglets automatically adjust angle based on pitch, roll, and speed to optimize downforce.
                </p>
                <div className="h-[1px] w-full bg-[#E5E5E5] mb-6" />
                <div className="flex items-center justify-between text-xs font-bold text-[#111111]">
                  <span>MAX DOWNFORCE</span>
                  <span className="text-[#FF3B00]">80 kg</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 4. INTERACTIVE TAB DEEP DIVE (Low-End Optimized & Clean) */}
        <section className="py-24 bg-white border-t border-[#E5E5E5]" id="engineering-deep-dive">
          <div className="mx-auto max-w-7xl px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Tab Content Side */}
              <div className="lg:col-span-5 space-y-8">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#FF3B00]">MATERIAL ANALYSIS</span>
                  <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#111111] mt-2">
                    Advanced Engineering
                  </h2>
                </div>

                {/* Tab buttons */}
                <div className="flex flex-col gap-2">
                  <button 
                    onClick={() => setActiveTab("specs")}
                    className={`flex items-center justify-between p-5 rounded-2xl border text-left transition-all ${
                      activeTab === "specs" 
                        ? "border-[#FF3B00] bg-[#FF3B00]/5 text-[#111111]" 
                        : "border-[#E5E5E5] hover:border-[#FF3B00] hover:bg-[#FAFAFA] text-[#666666]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Sliders className={`h-4 w-4 ${activeTab === "specs" ? "text-[#FF3B00]" : "text-[#666666]"}`} />
                      <span className="text-xs font-bold uppercase tracking-widest">Motor & Drive Systems</span>
                    </div>
                    <ChevronRight className="h-4 w-4" />
                  </button>

                  <button 
                    onClick={() => setActiveTab("dimensions")}
                    className={`flex items-center justify-between p-5 rounded-2xl border text-left transition-all ${
                      activeTab === "dimensions" 
                        ? "border-[#FF3B00] bg-[#FF3B00]/5 text-[#111111]" 
                        : "border-[#E5E5E5] hover:border-[#FF3B00] hover:bg-[#FAFAFA] text-[#666666]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Globe className={`h-4 w-4 ${activeTab === "dimensions" ? "text-[#FF3B00]" : "text-[#666666]"}`} />
                      <span className="text-xs font-bold uppercase tracking-widest">Global Telemetry</span>
                    </div>
                    <ChevronRight className="h-4 w-4" />
                  </button>

                  <button 
                    onClick={() => setActiveTab("battery")}
                    className={`flex items-center justify-between p-5 rounded-2xl border text-left transition-all ${
                      activeTab === "battery" 
                        ? "border-[#FF3B00] bg-[#FF3B00]/5 text-[#111111]" 
                        : "border-[#E5E5E5] hover:border-[#FF3B00] hover:bg-[#FAFAFA] text-[#666666]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <ShieldCheck className={`h-4 w-4 ${activeTab === "battery" ? "text-[#FF3B00]" : "text-[#666666]"}`} />
                      <span className="text-xs font-bold uppercase tracking-widest">Battery & Cooling</span>
                    </div>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Tab Display Side */}
              <div className="lg:col-span-7 bg-[#FAFAFA] border border-[#E5E5E5] rounded-3xl p-8 sm:p-12 relative overflow-hidden min-h-[350px] flex flex-col justify-between">
                
                {/* Tab content transitions */}
                {activeTab === "specs" && (
                  <div className="space-y-6 animate-fadeIn">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#FF3B00]">SYSTEM SPECIFICATION</span>
                    <h3 className="text-2xl font-black uppercase tracking-tight text-[#111111]">
                      Direct-Drive Brushless System
                    </h3>
                    <p className="text-xs leading-relaxed text-[#666666] font-medium">
                      Built without gears to eliminate drive loss, the motor connects directly to the lightweight carbon fiber swingarm. Utilizing next-generation silicon-carbide inverters for a total electrical efficiency rate of 98.4%.
                    </p>
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <div className="bg-white border border-[#E5E5E5] rounded-2xl p-4">
                        <span className="text-[9px] uppercase tracking-widest text-[#666666] font-semibold">Torque Output</span>
                        <p className="text-xl font-bold text-[#111111] mt-1">290 Nm</p>
                      </div>
                      <div className="bg-white border border-[#E5E5E5] rounded-2xl p-4">
                        <span className="text-[9px] uppercase tracking-widest text-[#666666] font-semibold">Max RPM</span>
                        <p className="text-xl font-bold text-[#111111] mt-1">16,000 RPM</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "dimensions" && (
                  <div className="space-y-6 animate-fadeIn">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#FF3B00]">DATA PIPELINE</span>
                    <h3 className="text-2xl font-black uppercase tracking-tight text-[#111111]">
                      Continuous Real-Time Telemetry
                    </h3>
                    <p className="text-xs leading-relaxed text-[#666666] font-medium">
                      Equipped with 48 embedded diagnostic sensors uploading load profiles, battery thermals, and coordinate vectors 50 times per second. Access and adjust rider presets anywhere globally via satellite uplink.
                    </p>
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <div className="bg-white border border-[#E5E5E5] rounded-2xl p-4">
                        <span className="text-[9px] uppercase tracking-widest text-[#666666] font-semibold">Uplink System</span>
                        <p className="text-xl font-bold text-[#111111] mt-1">L-Band Satellite</p>
                      </div>
                      <div className="bg-white border border-[#E5E5E5] rounded-2xl p-4">
                        <span className="text-[9px] uppercase tracking-widest text-[#666666] font-semibold">Processor Rate</span>
                        <p className="text-xl font-bold text-[#111111] mt-1">2.4 GHz Octa</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "battery" && (
                  <div className="space-y-6 animate-fadeIn">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#FF3B00]">ENERGY CELL</span>
                    <h3 className="text-2xl font-black uppercase tracking-tight text-[#111111]">
                      Solid-State Nanotube Storage
                    </h3>
                    <p className="text-xs leading-relaxed text-[#666666] font-medium">
                      Moving beyond lithium-ion, our solid-state chemistry triples the energy density while maintaining perfect thermal stability. Complete active cooling loops inside the titanium casing prevent hot spots.
                    </p>
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <div className="bg-white border border-[#E5E5E5] rounded-2xl p-4">
                        <span className="text-[9px] uppercase tracking-widest text-[#666666] font-semibold">Capacity</span>
                        <p className="text-xl font-bold text-[#111111] mt-1">24.8 kWh</p>
                      </div>
                      <div className="bg-white border border-[#E5E5E5] rounded-2xl p-4">
                        <span className="text-[9px] uppercase tracking-widest text-[#666666] font-semibold">Supercharge</span>
                        <p className="text-xl font-bold text-[#111111] mt-1">80% / 9 Mins</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-8 flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-[#666666]">
                  <span>APEX SYSTEMS LABS © 2026</span>
                  <a href="#reserve-section" className="text-[#FF3B00] hover:text-[#111111] flex items-center gap-1 transition-colors">
                    Technical Specifications <ArrowRight className="h-3 w-3" />
                  </a>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 5. RESERVE & CALL TO ACTION SECTION */}
        <section className="py-32 bg-[#FAFAFA] border-t border-[#E5E5E5]" id="reserve-section">
          <div className="mx-auto max-w-4xl px-6 text-center space-y-12">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#FF3B00]">LIMITED PRODUCTION RUN</span>
              <h2 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-[#111111] leading-none">
                Redefine What Is <br className="hidden sm:inline" />
                <span className="text-[#FF3B00]">Possible</span>
              </h2>
              <p className="max-w-md mx-auto text-xs sm:text-sm text-[#666666] font-medium leading-relaxed">
                APEX X is limited to 150 commissioned units globally. First delivery window starts Q4 2026. Custom specifications configured by appointment only.
              </p>
            </div>

            {/* Premium pricing and reservation card */}
            <div className="bg-white border border-[#E5E5E5] rounded-3xl p-8 sm:p-12 shadow-xl shadow-black/[0.02] max-w-2xl mx-auto space-y-8">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="text-left w-full sm:w-auto">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#666666]">COMMISSION VALUE</span>
                  <p className="text-3xl font-black text-[#111111] mt-1">$64,000</p>
                </div>
                <div className="text-left w-full sm:w-auto">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#666666]">DEPOSIT VALUE</span>
                  <p className="text-3xl font-black text-[#FF3B00] mt-1">$2,500</p>
                </div>
              </div>

              <div className="h-[1px] w-full bg-[#E5E5E5]" />

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => alert("Reservation system opened. Redirecting to build-consultation pipeline...")}
                  className="flex-1 rounded-full bg-[#FF3B00] px-8 py-4 text-xs font-black uppercase tracking-widest text-[#FFFFFF] shadow-lg shadow-[#FF3B00]/20 transition-all duration-300 hover:bg-[#111111] hover:scale-[1.02] hover:shadow-[#111111]/25"
                >
                  Initiate Commission
                </button>
                <a 
                  href="mailto:design@apexx.com"
                  className="rounded-full border border-[#E5E5E5] px-8 py-4 text-xs font-black uppercase tracking-widest text-[#111111] transition-all duration-300 hover:border-[#111111] hover:bg-[#FAFAFA] flex items-center justify-center gap-2"
                >
                  Contact Design Office
                </a>
              </div>

              <p className="text-[10px] text-[#999999] leading-relaxed font-medium">
                Payments secured via fully-audited cryptographic escrows. Custom chassis engravings, custom tire compound specifications, and telemetry channels will be locked in post-consultation.
              </p>
            </div>
          </div>
        </section>

      </main>

      {/* 6. MINIMALIST LUXURY FOOTER */}
      <footer className="bg-white border-t border-[#E5E5E5] py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-[#111111] block mb-4">SPECIFICATIONS</span>
              <ul className="space-y-2 text-xs font-medium text-[#666666]">
                <li><a href="#" className="hover:text-[#FF3B00]">Powercell Node</a></li>
                <li><a href="#" className="hover:text-[#FF3B00]">Exoskeleton Frame</a></li>
                <li><a href="#" className="hover:text-[#FF3B00]">Active Aerodynamics</a></li>
                <li><a href="#" className="hover:text-[#FF3B00]">Global Telemetry</a></li>
              </ul>
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-[#111111] block mb-4">COMPANY</span>
              <ul className="space-y-2 text-xs font-medium text-[#666666]">
                <li><a href="#" className="hover:text-[#FF3B00]">Apex Group</a></li>
                <li><a href="#" className="hover:text-[#FF3B00]">Mechanical Lab</a></li>
                <li><a href="#" className="hover:text-[#FF3B00]">Intellectual Patent</a></li>
                <li><a href="#" className="hover:text-[#FF3B00]">Careers</a></li>
              </ul>
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-[#111111] block mb-4">PRESS & MEDIA</span>
              <ul className="space-y-2 text-xs font-medium text-[#666666]">
                <li><a href="#" className="hover:text-[#FF3B00]">Visual Assets</a></li>
                <li><a href="#" className="hover:text-[#FF3B00]">Press Contacts</a></li>
                <li><a href="#" className="hover:text-[#FF3B00]">Technical Briefing</a></li>
              </ul>
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-[#111111] block mb-4">LEGAL</span>
              <ul className="space-y-2 text-xs font-medium text-[#666666]">
                <li><a href="#" className="hover:text-[#FF3B00]">Escrow Terms</a></li>
                <li><a href="#" className="hover:text-[#FF3B00]">Privacy Protocol</a></li>
                <li><a href="#" className="hover:text-[#FF3B00]">Warranty Exclusions</a></li>
              </ul>
            </div>
          </div>

          <div className="h-[1px] w-full bg-[#E5E5E5] mb-8" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-bold text-[#999999] uppercase tracking-widest">
            <span>© 2026 APEX MOTORCYCLE GROUP LLC. ALL RIGHTS RESERVED.</span>
            <span>DEVELOPED FOR HIGH-PERFORMANCE WEB RENDERING.</span>
          </div>

        </div>
      </footer>

    </div>
  );
}

export default App;
