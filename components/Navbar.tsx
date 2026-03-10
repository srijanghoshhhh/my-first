"use client";
import { useState, useEffect } from "react";
import { Search, ChevronDown, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const categories = [
    { title: "Software Development", links: ["Custom Software Development", "Web Application Development", "Mobile Application Development", "Cloud Application Development"] },
    { title: "Advanced Tech", links: ["Artificial Intelligence (AI)", "Robotic Process Automation (RPA)", "Internet of Things (IoT)", "Blockchain"] },
    { title: "Infrastructure", links: ["Cloud Infrastructure", "Hybrid Infrastructure", "DevOps", "Integration"] },
    { title: "Advisory", links: ["Digital Transformation", "Roadmap Consulting", "Business Tech Consulting"] },
    { title: "Maintenance", links: ["Infrastructure Support", "Custom Support"] }
  ];

  const industries = ["Financial Services", "Manufacturing", "Health Care", "Logistics", "Marketing Automation"];
  const pocs = ["Anomaly Detection", "Water Treatment", "Healthcare"];

  const companyLinks = [
    { name: "About Us", href: "/about-us" },
    { name: "Career", href: "/career" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Blog", href: "/blog" }
  ];

  const closeMenu = () => setActiveMenu(null);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-black/90 py-3 shadow-xl" : "bg-transparent py-5"}`}>
      <div className="max-w-7xl mx-auto px-10 flex items-center justify-between">

        {/* Brand - Updated: Removed 'SCUBE' text */}
        <Link href="/" className="flex items-center cursor-pointer group">
          <img
            src="/images/logo.png"
            alt="Infowaves Logo"
            className="h-12 w-auto object-contain group-hover:scale-105 transition-transform"
          />
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-white font-medium text-sm">

          <div
            className={`flex items-center gap-1 cursor-pointer py-4 transition-colors ${activeMenu === 'services' ? 'text-blue-400' : 'hover:text-blue-400'}`}
            onMouseEnter={() => setActiveMenu('services')}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <Link href="/services">Services</Link> <ChevronDown size={14} className={activeMenu === 'services' ? "rotate-180 transition-transform" : "transition-transform"} />
          </div>

          <div
            className={`flex items-center gap-1 cursor-pointer py-4 transition-colors ${activeMenu === 'industries' ? 'text-[#facc15]' : 'hover:text-[#facc15]'}`}
            onMouseEnter={() => setActiveMenu('industries')}
            onMouseLeave={() => setActiveMenu(null)}
          >
            Industries <ChevronDown size={14} className={activeMenu === 'industries' ? "rotate-180 transition-transform" : "transition-transform"} />
          </div>

          <div
            className={`flex items-center gap-1 cursor-pointer py-4 transition-colors ${activeMenu === 'poc' ? 'text-[#facc15]' : 'hover:text-[#facc15]'}`}
            onMouseEnter={() => setActiveMenu('poc')}
            onMouseLeave={() => setActiveMenu(null)}
          >
            POC <ChevronDown size={14} className={activeMenu === 'poc' ? "rotate-180 transition-transform" : "transition-transform"} />
          </div>

          <div
            className={`flex items-center gap-1 cursor-pointer py-4 transition-colors ${activeMenu === 'company' ? 'text-blue-400' : 'hover:text-blue-400'}`}
            onMouseEnter={() => setActiveMenu('company')}
            onMouseLeave={() => setActiveMenu(null)}
          >
            Company <ChevronDown size={14} className={activeMenu === 'company' ? "rotate-180 transition-transform" : "transition-transform"} />
          </div>

          <Link href="/contact" className="cursor-pointer text-[#facc15] font-bold hover:brightness-110">
            Contact Us
          </Link>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-4">
          <Search className="text-white cursor-pointer hover:text-blue-400" size={20} />
          <Link href="/contact">
            <button className="bg-[#facc15] hover:bg-yellow-400 text-black px-6 py-2.5 rounded-full font-bold flex items-center gap-2 transition-all shadow-lg active:scale-95">
              Get a Quote <ChevronRight size={18} />
            </button>
          </Link>
        </div>
      </div>

      <AnimatePresence>
        {/* DROPDOWNS (Kept same as your original logic) */}
        {activeMenu === 'services' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
            onMouseEnter={() => setActiveMenu('services')} onMouseLeave={() => setActiveMenu(null)}
            className="absolute top-full left-0 w-full bg-white shadow-2xl border-t border-gray-100"
          >
            <div className="max-w-7xl mx-auto grid grid-cols-12">
              <div className="col-span-9 p-12 grid grid-cols-3 gap-10">
                {categories.map((cat) => (
                  <div key={cat.title}>
                    <h5 className="font-bold text-black mb-4 text-base">{cat.title}</h5>
                    <ul className="space-y-2 text-sm text-gray-500">
                      {cat.links.map((l) => (
                        <li key={l} onClick={closeMenu} className="hover:text-blue-600 cursor-pointer transition-colors font-medium">
                          {l}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="col-span-3 bg-[#facc15] flex flex-col">
                <div className="bg-[#0a0c10] p-6 text-white text-center font-bold text-sm">Get a Free Analysis</div>
                <div className="flex-grow flex flex-col items-center justify-center p-8 gap-6">
                  <div className="text-center text-black">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-50">Call Us Now</p>
                    <p className="text-xl font-black">+1-7543-335-140</p>
                  </div>
                  <Link href="/contact" onClick={closeMenu} className="bg-[#0a0c10] text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-gray-800 transition-all text-sm">
                    Get a Quote <ChevronRight size={16} className="text-[#facc15]" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* INDUSTRIES DROPDOWN */}
        {activeMenu === 'industries' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
            onMouseEnter={() => setActiveMenu('industries')} onMouseLeave={() => setActiveMenu(null)}
            className="absolute top-full left-[35%] bg-white shadow-2xl rounded-2xl p-6 min-w-[240px] border border-gray-100"
          >
            <ul className="space-y-4">
              {industries.map((item) => (
                <li key={item} onClick={closeMenu} className="text-gray-600 hover:text-blue-600 cursor-pointer font-medium transition-colors">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* POC DROPDOWN */}
        {activeMenu === 'poc' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
            onMouseEnter={() => setActiveMenu('poc')} onMouseLeave={() => setActiveMenu(null)}
            className="absolute top-full left-[45%] bg-white shadow-2xl rounded-2xl p-6 min-w-[240px] border border-gray-100"
          >
            <ul className="space-y-4">
              {pocs.map((item) => (
                <li key={item} onClick={closeMenu} className="text-gray-600 hover:text-blue-600 cursor-pointer font-medium transition-colors">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* COMPANY DROPDOWN */}
        {activeMenu === 'company' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
            onMouseEnter={() => setActiveMenu('company')} onMouseLeave={() => setActiveMenu(null)}
            className="absolute top-full left-[52%] bg-white shadow-2xl rounded-2xl p-6 min-w-[220px] border border-gray-100"
          >
            <ul className="space-y-4">
              {companyLinks.map((item) => (
                <li key={item.name} className="text-gray-600 hover:text-blue-600 cursor-pointer font-medium transition-colors">
                  <Link href={item.href} className="block w-full" onClick={closeMenu}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}