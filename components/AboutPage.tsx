"use client";
import React from "react";
import { motion } from "framer-motion";
import { 
  ChevronRight, Users, Globe, Briefcase, Target, 
  Clock, Zap, ShieldCheck, Heart, Store, 
  ShoppingCart, Home, GraduationCap, Plane 
} from "lucide-react";
import Navbar from "./Navbar"; 

// Animation Presets
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.7, ease: [0.215, 0.61, 0.355, 1] }
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.15 } }
};

export default function AboutPage() {
  return (
    <div className="bg-white font-sans text-slate-900 overflow-x-hidden">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen lg:min-h-[85vh] bg-[#0a0c10] flex items-center pt-24 overflow-hidden">
        {/* Animated Background Glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full -mr-64 -mt-32" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10 w-full">
          <motion.div {...fadeInUp} className="max-w-3xl">
            <h1 className="text-white text-5xl md:text-7xl font-bold mb-6 tracking-tight">
              About Us
            </h1>
            <p className="text-gray-400 text-lg md:text-2xl mb-10 leading-relaxed font-light">
              We plant ideas in code and harvest futures <br className="hidden md:block"/> beyond imagination.
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 transition-all shadow-lg shadow-blue-900/20"
            >
              Get to Know Us <ChevronRight size={20} />
            </motion.button>
          </motion.div>
        </div>

        {/* Hero Illustration (Visible on Desktop) */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 hidden lg:block opacity-30">
           <img 
             src="https://img.freepik.com/free-vector/human-internal-organ-with-heart-isolated_1308-59185.jpg" 
             alt="AI Graphics" 
             className="invert brightness-200 contrast-150 mix-blend-screen scale-125" 
           />
        </div>
      </section>

      {/* --- CHALLENGES SECTION --- */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <motion.h2 {...fadeInUp} className="text-4xl md:text-6xl font-black leading-tight text-[#0a0c10]">
            WE TURN YOUR BIGGEST CHALLENGES INTO <span className="text-[#facc15]">YOUR BIGGEST ADVANTAGES</span>
          </motion.h2>
          <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="space-y-6">
            <p className="text-gray-500 text-lg md:text-xl leading-relaxed">
              We’ve helped 2000+ businesses not just survive, but thrive in the digital age. 
            </p>
            <p className="text-gray-600 text-md md:text-lg border-l-4 border-[#facc15] pl-6 italic">
              "Your biggest competitor isn’t who you think it is. It’s the startup using AI, automation, and smart systems."
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- WHY WE EXIST (Stats & Image) --- */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-7">
            <motion.h3 {...fadeInUp} className="text-4xl font-bold mb-8 italic">Why <span className="text-[#facc15] not-italic">We Exist</span></motion.h3>
            <div className="space-y-6 text-gray-600 text-lg">
              <motion.p {...fadeInUp}>Every empire starts with a single step. Ours began in 2012 with a simple observation: businesses deserved better than mediocre digital solutions.</motion.p>
              <motion.p {...fadeInUp} transition={{delay: 0.1}}>Today, we’re the ISO 27001:2022 certified powerhouse that turns digital dreams into realities.</motion.p>
            </div>

            <motion.div 
              variants={staggerContainer} initial="initial" whileInView="whileInView" viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12"
            >
              {[
                { label: "Years of Experience", val: "10+", icon: <Briefcase /> },
                { label: "Completed Projects", val: "800+", icon: <Target /> },
                { label: "Active Countries", val: "14+", icon: <Globe /> },
                { label: "Qualified Professionals", val: "200+", icon: <Users /> }
              ].map((stat, i) => (
                <motion.div key={i} variants={fadeInUp} className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <div className="p-3 bg-yellow-50 text-[#facc15] rounded-xl">{stat.icon}</div>
                  <div>
                    <div className="text-3xl font-black text-gray-900">{stat.val}</div>
                    <div className="text-xs font-bold uppercase tracking-wider text-gray-400">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
          
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-[12px] border-[#facc15] overflow-hidden shadow-2xl">
                    <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" alt="Team" className="w-full h-full object-cover" />
                </div>
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute -bottom-4 -left-4 bg-white p-4 rounded-2xl shadow-xl border border-gray-100"
                >
                    <div className="bg-[#facc15] p-3 rounded-lg text-white font-bold text-xs">NFT TECH</div>
                </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- INDUSTRIES (With Hover Effects) --- */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h3 className="text-4xl font-bold">Industries We Have <span className="text-[#facc15]">Worked With</span></h3>
          </motion.div>
          <motion.div 
            variants={staggerContainer} initial="initial" whileInView="whileInView" viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6"
          >
            {[
              { name: "Healthcare", icon: <Heart /> },
              { name: "Retail", icon: <Store /> },
              { name: "Ecommerce", icon: <ShoppingCart /> },
              { name: "Real Estate", icon: <Home /> },
              { name: "Education", icon: <GraduationCap /> },
              { name: "Travel", icon: <Plane /> },
            ].map((ind, i) => (
              <motion.div 
                key={i} 
                variants={fadeInUp}
                whileHover={{ y: -10, backgroundColor: "#facc15", color: "#000" }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center gap-4 cursor-pointer transition-colors duration-300 group"
              >
                <div className="text-[#facc15] group-hover:text-black transition-colors">{ind.icon}</div>
                <span className="font-bold text-sm">{ind.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- CORE VALUES (Responsive Cards) --- */}
      <section className="py-24 bg-[#0a0c10] text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.h3 {...fadeInUp} className="text-3xl font-bold mb-12 text-center md:text-left">SCUBE Four Core values</motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div {...fadeInUp} className="bg-blue-600 p-8 rounded-3xl">
              <Clock className="mb-6" />
              <h5 className="font-bold text-xl mb-4">Disciplined Approach</h5>
              <p className="text-sm text-blue-100 leading-relaxed">Your project gets a clear roadmap from day one. You'll know exactly what's happening.</p>
            </motion.div>
            {[
              { title: "Exact Match", icon: <Target />, desc: "We study your business before proposing any solutions tailored for you." },
              { title: "Affordable", icon: <Zap />, desc: "Our flexible approach works with your financial reality and budget." },
              { title: "On-Time", icon: <ShieldCheck />, desc: "When we agree on a date, that's exactly when you get your project." }
            ].map((val, i) => (
              <motion.div key={i} {...fadeInUp} transition={{delay: i*0.1}} className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
                <div className="text-[#facc15] mb-6">{val.icon}</div>
                <h5 className="font-bold text-xl mb-4">{val.title}</h5>
                <p className="text-sm text-gray-400 leading-relaxed">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- GLANCE SECTION (Responsive Flex) --- */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
            <motion.div {...fadeInUp} className="flex flex-wrap border border-gray-100 rounded-[2rem] overflow-hidden shadow-xl shadow-gray-100">
                {[
                    { label: "Founded in 2012", icon: <Briefcase /> },
                    { label: "Headquarter in Kolkata", icon: <Globe /> },
                    { label: "Tech Pioneer", icon: <Zap /> },
                    { label: "ISO 9001:2015", icon: <ShieldCheck /> },
                    { label: "4 Continents", icon: <Globe /> }
                ].map((item, i) => (
                    <div key={i} className="flex-1 min-w-[200px] p-10 border-b md:border-b-0 md:border-r border-gray-100 last:border-0 flex flex-col items-center justify-center text-center font-bold text-gray-700 hover:bg-slate-50 transition-colors">
                        <div className="text-[#facc15] mb-4">{item.icon}</div>
                        {item.label}
                    </div>
                ))}
            </motion.div>
        </div>
      </section>

      {/* --- FOOTER CTA --- */}
      <section className="py-24 bg-gradient-to-br from-white to-blue-50">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col lg:flex-row items-center justify-between gap-16">
            <motion.div {...fadeInUp} className="max-w-xl text-center lg:text-left">
                <h2 className="text-4xl md:text-6xl font-black leading-tight mb-8">
                    Your Next Million-Dollar Idea Needs Million-Dollar Execution.
                </h2>
                <button className="bg-blue-700 text-white px-10 py-5 rounded-full font-extrabold flex items-center gap-2 hover:bg-blue-800 transition-all mx-auto lg:mx-0 shadow-2xl shadow-blue-200">
                    Let's Discuss Your Project <ChevronRight />
                </button>
            </motion.div>
            <motion.div {...fadeInUp} className="relative w-full max-w-lg">
                <div className="absolute inset-0 bg-blue-600 rounded-[3rem] rotate-3 -z-10" />
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" 
                  alt="Business Discussion" 
                  className="rounded-[3rem] shadow-2xl object-cover h-[400px] w-full" 
                />
            </motion.div>
        </div>
      </section>
    </div>
  );
}