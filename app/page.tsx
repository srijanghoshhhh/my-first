import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatCard from "@/components/StatCard";
import ClientSlider from "@/components/ClientSlider";
import Footer from "@/components/Footer"; 
import { Briefcase, Trophy, Users, Star, Brain, Code, Cpu, Wrench, ShieldCheck, Server } from "lucide-react";

// --- New Component for the Flipping Service Cards ---
const ServiceFlipCard = ({ title, frontIcon, frontDesc, backText }: any) => {
  return (
    <div className="group h-[350px] w-full perspective cursor-pointer">
      <div className="relative h-full w-full transition-all duration-700 preserve-3d group-hover:rotate-y-180">
        
        {/* FRONT SIDE (White Outlook) */}
        <div className="absolute inset-0 h-full w-full bg-white rounded-xl shadow-sm border border-gray-100 p-8 backface-hidden flex flex-col items-start">
          <div className="mb-6">{frontIcon}</div>
          <h3 className="text-2xl font-bold mb-4">{title}</h3>
          <p className="text-gray-500 leading-relaxed">{frontDesc}</p>
        </div>

        {/* BACK SIDE (Blue Information) */}
        <div className="absolute inset-0 h-full w-full bg-blue-600 rounded-xl p-8 backface-hidden rotate-y-180 flex items-center justify-center text-white text-center shadow-xl bg-[radial-gradient(#ffffff22_1px,transparent_1px)] bg-[size:20px_20px]">
          <p className="text-lg font-medium leading-relaxed">
            {backText}
          </p>
        </div>
        
      </div>
    </div>
  );
};

export default function Home() {
  return (
    <main className="bg-slate-50 min-h-screen">
      <Navbar />
      <Hero />

      {/* Stats Section (Existing - Unchanged) */}
      <section className="py-24 px-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <StatCard 
            icon={<Briefcase />}
            number="10+" label="Years" 
            frontText="Deep-rooted experience in pioneering digital transformation journeys."
            backText="Over a decade of proven expertise delivering innovative digital solutions that drive measurable business growth and success."
          />
          <StatCard 
            icon={<Trophy />}
            number="5+" label="Awards" 
            frontText="Industry recognition for our commitment to excellence and innovation."
            backText="Multiple industry awards highlighting our breakthrough solutions, exceptional service standards, and commitment to client satisfaction."
          />
          <StatCard 
            icon={<Users />}
            number="5000+" label="Clients" 
            frontText="Extensive portfolio of successful partnerships across industries."
            backText="Thousands of satisfied businesses across diverse industries trust our expertise to deliver transformative digital solutions and results."
          />
          <StatCard 
            icon={<Star />}
            number="200+" label="Experts" 
            frontText="Brilliant minds obsessed with exceeding your expectations."
            backText="Highly skilled professionals with deep technical knowledge and industry experience dedicated to exceeding your expectations every time."
          />
        </div>
      </section>

      {/* Productivity Section (Existing - Unchanged) */}
      <section className="bg-white py-20 px-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <img src="/images/productivity-illus.png" alt="SB Infowaves Productivity" className="w-full" />
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-bold mb-6">
              We Build Software That Makes Your Team <span className="text-blue-600">10X More Productive</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              <span className="font-bold">SB Infowaves</span> doesn't just automate tasks—we amplify human potential. We're an ISO 27001:2022-certified company that develops custom applications, AI-driven solutions, and blockchain workflows.
            </p>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-blue-700 transition-all shadow-md shadow-blue-200">
              Get a Quote →
            </button>
          </div>
        </div>
      </section>

      {/* --- DIGITAL EMPIRE SECTION: Now with 6 Cards --- */}
      <section className="bg-white py-24 px-10">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
            Build Your Digital Empire with Next-Generation <span className="text-yellow-500">Technology Solutions</span>
          </h2>
          <p className="text-gray-500 max-w-4xl mx-auto text-lg leading-relaxed">
            While your competitors cling to outdated systems, you're about to leapfrog them entirely. We engineer cutting-edge applications that transform bold ideas into business empires.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ServiceFlipCard 
            title="Software Development"
            frontIcon={<Code size={40} className="text-blue-600" />}
            frontDesc="Custom software built for your business processes. Web apps, mobile solutions, and cloud platforms that solve real problems."
            backText="Your business deserves software as unique as your fingerprint. We build custom applications that handle your specific challenges with precision, elegance, and remarkable efficiency."
          />
          <ServiceFlipCard 
            title="Advisory"
            frontIcon={<Brain size={40} className="text-yellow-500" />}
            frontDesc="Get clear direction on technology decisions. Our consultants help you choose the right tools and strategies."
            backText="Digital transformation consulting, technology roadmaps, and business strategy guidance. We analyze your current setup and recommend practical solutions that deliver growth."
          />
          <ServiceFlipCard 
            title="Advanced Tech"
            frontIcon={<Cpu size={40} className="text-blue-600" />}
            frontDesc="Implement AI for task automation, use data analytics for better decisions, and integrate IoT devices."
            backText="Machine learning models, robotic process automation, IoT integration, blockchain solutions, and data engineering to solve specific business challenges."
          />
          {/* New Card 4: Maintenance & Support */}
          <ServiceFlipCard 
            title="Maintenance & Support"
            frontIcon={<Wrench size={40} className="text-yellow-500" />}
            frontDesc="Reliable post-launch support and regular updates to keep your systems running smoothly and securely."
            backText="We ensure your software stays current, fixing bugs promptly and optimizing performance so you can focus on your core business without technical interruptions."
          />
          {/* New Card 5: Security */}
          <ServiceFlipCard 
            title="Security"
            frontIcon={<ShieldCheck size={40} className="text-blue-600" />}
            frontDesc="Comprehensive security audits and implementation of robust protection protocols for your digital assets."
            backText="We protect your business from evolving cyber threats using industry-leading security frameworks, ensuring data integrity and compliance with global standards."
          />
          {/* New Card 6: Infrastructure */}
          <ServiceFlipCard 
            title="Infrastructure"
            frontIcon={<Server size={40} className="text-yellow-500" />}
            frontDesc="Scalable cloud architecture and on-premise infrastructure solutions designed for high availability."
            backText="From cloud migration to server management, we build and maintain the robust foundation your digital applications need to scale effortlessly."
          />
        </div>
      </section>

      {/* Client Transition Section (Existing - Unchanged) */}
      <section className="bg-slate-50 py-16 border-t border-gray-100 overflow-hidden">
        <div className="max-w-full">
          <h2 className="text-center text-4xl font-bold mb-12">
            <span className="text-yellow-500">Clients</span> We Have Worked With
          </h2>
          
          <div className="relative flex overflow-x-hidden">
            <div className="animate-infinite-scroll flex items-center gap-12 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all">
              <ClientSlider />
              <ClientSlider />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}