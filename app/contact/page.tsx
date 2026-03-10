import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";

export default function ContactPage() {
  const offices = [
    {
      country: "USA", city: "Seattle",
      email: "ratnesh.singh@sbinfowaves.com",
      phone: "+1-7543-335-140",
      address: "2515 4th Avenue, Centennial Tower Seattle 98121 USA",
      bg: "https://images.unsplash.com/photo-1502175353174-a7a70e73b362?auto=format&fit=crop&q=80"
    },
    {
      country: "Australia", city: "Sydney",
      email: "info@sbinfowaves.com",
      phone: "+6-1480-023-313",
      address: "Rubix Alliance Pty Ltd Suite 305/30 Kingsway, Cronulla NSW 2230",
      bg: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&q=80"
    },
    {
      country: "India", city: "Kolkata",
      email: "dibyendu.mondal@sbinfowaves.com",
      phone: "+91-8240-823-048",
      address: "Adventz Infinity, Office No - 1509 BN - 5, Street Number -18 Bidhan nagar, Kolkata - 700091 West Bengal",
      // Using a high-quality landmark image for Kolkata
      bg: "https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&q=80"
    },
    {
      country: "India", city: "Bengaluru",
      email: "pradipta@sbinfowaves.com",
      phone: "+91-9804-360-617",
      address: "KEONICS, #29/A (E), 27th Main, 7th Cross Rd, 1st Sector, HSR Layout, Bengaluru, Karnataka 560102",
      // Using a high-quality office/tech image for Bengaluru
      bg: "https://images.unsplash.com/photo-1596761234488-40b3ee197db3?auto=format&fit=crop&q=80"
    }
  ];

  return (
    <main className="bg-white min-h-screen">
      <Navbar />

      {/* Section 1: Hero Banner */}
      <section className="relative h-[60vh] flex items-center px-10 pt-20 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-40">
           <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80" className="w-full h-full object-cover" alt="Banner" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <h1 className="text-6xl font-bold text-white mb-4">Contact Us</h1>
          <p className="text-xl text-blue-200 max-w-xl leading-relaxed">
            Let's skip the fluff — talk to a team that actually listens.
          </p>
          <button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-bold transition-all flex items-center gap-2">
            Start the Conversation <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* NEW SECTION: Department Contacts */}
      <section className="py-16 px-10 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {/* HR General Card */}
          <div className="bg-[#f8faff] p-10 rounded-3xl border border-blue-50/50 flex flex-col gap-6 shadow-sm">
            <h3 className="text-2xl font-semibold text-slate-800">HR General</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="bg-white p-3 rounded-full shadow-sm border border-gray-100"><Mail className="text-slate-600" size={24}/></div>
                <div>
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Email Us Anytime</p>
                  <p className="text-lg font-bold text-slate-800">hrd@sbinfowaves.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-white p-3 rounded-full shadow-sm border border-gray-100"><Phone className="text-slate-600" size={24}/></div>
                <div>
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Call Us For Query</p>
                  <p className="text-lg font-bold text-slate-800">033-4849-2712</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sales Department Card */}
          <div className="bg-[#f8faff] p-10 rounded-3xl border border-blue-50/50 flex flex-col gap-6 shadow-sm">
            <h3 className="text-2xl font-semibold text-slate-800">Sales Department</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="bg-white p-3 rounded-full shadow-sm border border-gray-100"><Mail className="text-slate-600" size={24}/></div>
                <div>
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Email Us Anytime</p>
                  <p className="text-lg font-bold text-slate-800">pradipta@sbinfowaves.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-white p-3 rounded-full shadow-sm border border-gray-100"><Phone className="text-slate-600" size={24}/></div>
                <div>
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Call Us For Query</p>
                  <p className="text-lg font-bold text-slate-800">+91-9804-360-617</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Form & Initial Contact */}
      <section className="py-24 px-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20">
          <div className="flex flex-col justify-center">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">Have questions?</h2>
            <h2 className="text-5xl font-bold text-yellow-500 mb-10">Get in touch!</h2>
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80" className="rounded-2xl shadow-2xl" alt="Team" />
          </div>
          <div className="bg-slate-50 p-12 rounded-3xl border border-gray-100">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Section 3: Our Offices */}
      <section className="bg-gray-50 py-24 px-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Our Offices</h2>
          <div className="grid md:grid-cols-2 gap-0 overflow-hidden rounded-3xl shadow-2xl">
            {offices.map((office, i) => (
              <div key={i} className="relative group min-h-[400px] p-10 flex flex-col justify-end text-white border border-white/10">
                <img 
                  src={office.bg} 
                  className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                  alt={office.city} 
                />
                <div className="absolute inset-0 bg-black/70 group-hover:bg-black/50 transition-colors"></div>
                <div className="relative z-10">
                  <h3 className="text-4xl font-bold mb-1">{office.country}</h3>
                  <p className="text-yellow-400 font-bold mb-6 tracking-widest uppercase">{office.city}</p>
                  <div className="space-y-4 text-sm leading-relaxed">
                    <p className="flex items-center gap-3">
                      <Mail size={18} className="text-yellow-400 shrink-0"/> 
                      {office.email}
                    </p>
                    <p className="flex items-center gap-3">
                      <Phone size={18} className="text-yellow-400 shrink-0"/> 
                      {office.phone}
                    </p>
                    <p className="flex items-start gap-3">
                      <MapPin size={18} className="text-yellow-400 shrink-0 mt-1"/> 
                      <span className="max-w-[300px]">{office.address}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Million Dollar CTA */}
      <section className="py-24 px-10 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 bg-slate-50 rounded-[40px] p-16">
          <div className="lg:w-2/3">
            <h2 className="text-5xl font-bold leading-tight">
              Your Next Million-Dollar Idea Needs <span className="text-blue-600">Million-Dollar Execution.</span>
            </h2>
          </div>
          <button className="bg-blue-700 hover:bg-blue-800 text-white px-10 py-5 rounded-full font-bold flex items-center gap-3 shadow-xl transition-all hover:scale-105 whitespace-nowrap">
            Let's Discuss Your Project <ArrowRight />
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}