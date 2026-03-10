import { Facebook, Linkedin, Youtube, MoveRight } from "lucide-react";

export default function Footer() {
  const links = ["About Us", "Career", "Portfolio", "Blog", "Contact Us", "Privacy Policy", "Terms of use"];
  const services = ["Software Development", "Advanced Tech", "Advisory", "Maintenance", "Infrastructure"];

  return (
    <footer className="bg-[#0a0c10] py-20 px-10 relative overflow-hidden">
      {/* Background World Map */}
      <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/world-map.png')] bg-center bg-no-repeat pointer-events-none" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 relative z-10">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <img src="/images/logo.png" alt="Logo" className="h-10 object-contain" />
            <span className="text-white text-2xl font-bold">Scube <span className="text-blue-500">Tech</span></span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">Since 2012, Scube Tech has been the reliable technology partner businesses choose. ISO 27001:2022 certified.</p>
          <div className="flex gap-3">
             <div className="bg-white/10 px-3 py-1 rounded text-[10px] text-white font-bold border border-white/10">NASSCOM</div>
             <div className="bg-white/10 px-3 py-1 rounded text-[10px] text-white font-bold border border-white/10">ISO 27001</div>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-8">Quick Links</h4>
          <ul className="space-y-4 text-sm font-bold text-white">
            {links.map(l => <li key={l} className="hover:text-blue-300 active:text-blue-400 cursor-pointer transition-colors">{l}</li>)}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-8">Our Services</h4>
          <ul className="space-y-4 text-sm font-bold text-white">
            {services.map(s => <li key={s} className="hover:text-blue-300 active:text-blue-400 cursor-pointer transition-colors">{s}</li>)}
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-white font-bold mb-2">Stay Connected</h4>
          <input type="email" placeholder="Enter your email" className="w-full bg-transparent border-b border-gray-700 py-2 focus:border-blue-500 outline-none text-white transition-all" />
          <button className="bg-blue-600 hover:bg-blue-500 active:bg-blue-400 text-white px-6 py-4 rounded-full font-bold flex items-center justify-between w-full group transition-all">
            Subscribe Now <MoveRight className="group-hover:translate-x-1 transition-transform" />
          </button>
          <div className="flex gap-6 text-white pt-4">
            <Facebook className="hover:text-blue-300 active:text-blue-400 cursor-pointer transition-colors" />
            <Linkedin className="hover:text-blue-300 active:text-blue-400 cursor-pointer transition-colors" />
            <Youtube className="hover:text-blue-300 active:text-blue-400 cursor-pointer transition-colors" />
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800 mt-20 pt-8 text-center text-xs text-gray-500">© Copyright 2026 Scube Tech. All Rights Reserved</div>
    </footer>
  );
}