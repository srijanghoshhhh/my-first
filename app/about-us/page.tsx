"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import {
  ChevronRight,
  Target,
  Clock,
  Zap,
  Heart,
  Store,
  ShoppingCart,
  Home,
  GraduationCap,
  Plane,
  Building2,
  Users2,
  Globe,
  Handshake,
  CheckCircle2,
} from "lucide-react";

/* scroll animation */
const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7 },
};

/* floating particle generator */
function Particles() {
  const [particleStyles, setParticleStyles] = React.useState([]);

  React.useEffect(() => {
    // Generate random styles only after mounting on the client
    const styles = [...Array(25)].map(() => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      animationDuration: `${4 + Math.random() * 5}s`,
    }));
    setParticleStyles(styles);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {particleStyles.map((style, i) => (
        <span
          key={i}
          className="absolute w-2 h-2 bg-yellow-400 rounded-full opacity-30 animate-pulse"
          style={style}
        />
      ))}
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="bg-white text-slate-900 overflow-x-hidden">
      <Navbar />

      {/* HERO - Updated for Screenshot Match */}
      <section className="relative h-[90vh] flex items-center justify-center bg-[#07090d] overflow-hidden pt-20">
        <Particles />

        {/* gradient blobs */}
        <div className="absolute w-[600px] h-[600px] bg-blue-500/10 blur-[160px] rounded-full top-[-200px] left-[-200px]" />
        <div className="absolute w-[500px] h-[500px] bg-cyan-400/10 blur-[160px] rounded-full bottom-[-200px] right-[-200px]" />

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center z-10 w-full">
          <motion.div {...fadeInUp}>
            <h1 className="text-white text-7xl font-black mb-6">
              About Us
            </h1>

            <p className="text-gray-300 text-xl mb-8">
              We plant ideas in code and harvest futures beyond imagination.
            </p>

            <button className="group relative overflow-hidden bg-[#1e40af] px-10 py-4 rounded-full text-white font-bold flex items-center gap-3">
              <span className="relative z-10 flex items-center gap-2">
                Get to Know Us <ChevronRight size={20} />
              </span>
              <div className="absolute inset-0 bg-blue-700 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="hidden lg:flex justify-end"
          >
            {/* The image used in the Infowaves Hero Section */}
            <img
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80"
              className="rounded-3xl shadow-2xl w-[550px] opacity-80"
              alt="AI and Digital Transformation"
            />
          </motion.div>
        </div>
      </section>

      {/* CHALLENGE */}
      <section className="py-24 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.h2 {...fadeInUp} className="text-5xl font-black leading-tight">
            WE TURN YOUR BIGGEST CHALLENGES INTO
            <span className="text-yellow-400"> YOUR BIGGEST ADVANTAGES</span>
          </motion.h2>

          <motion.p {...fadeInUp} className="text-gray-600 text-lg">
            We've helped 2000+ businesses not just survive, but thrive in the digital age. 
            Your biggest competitor isn't who you think it is. It's the startup using AI, 
            automation, and smart systems to do what you do—faster, cheaper, better.
          </motion.p>
        </div>
      </section>

      {/* WHY WE EXIST */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-4xl font-black mb-10">
              Why <span className="text-yellow-400">We Exist</span>
            </h2>
            <p className="text-gray-600 mb-6">
              Our mission began in 2012 with one goal — help businesses
              transform digitally with real innovation.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-10">
              {[
                { label: "Years Experience", val: "10+", icon: <Building2 /> },
                { label: "Projects", val: "800+", icon: <CheckCircle2 /> },
                { label: "Countries", val: "14+", icon: <Globe /> },
                { label: "Professionals", val: "200+", icon: <Users2 /> },
              ].map((s, i) => (
                <motion.div
                  key={i}
                  whileHover={{ rotateX: 10, rotateY: -10, scale: 1.05 }}
                  className="bg-white/70 backdrop-blur-xl border border-gray-200 shadow-xl rounded-2xl p-6 flex items-center gap-4"
                >
                  <div className="text-yellow-400">{s.icon}</div>
                  <div>
                    <p className="text-2xl font-black text-yellow-400">{s.val}</p>
                    <p className="text-xs font-bold text-gray-500 uppercase">{s.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="flex justify-center"
          >
            {/* Circular Team Image match */}
            <img
              src="https://images.unsplash.com/photo-1522071823991-b9671f30c46f"
              className="rounded-full w-[400px] h-[400px] object-cover border-[12px] border-yellow-400 shadow-2xl"
              alt="team"
            />
          </motion.div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h3 className="text-4xl font-bold">
              Industries We Have <span className="text-yellow-400">Worked With</span>
            </h3>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {[
              { name: "Healthcare", icon: <Heart /> },
              { name: "Retail", icon: <Store /> },
              { name: "Ecommerce", icon: <ShoppingCart /> },
              { name: "Real Estate", icon: <Home /> },
              { name: "Education", icon: <GraduationCap /> },
              { name: "Travel", icon: <Plane /> },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.08, rotateX: 8, rotateY: -8 }}
                className="bg-white/70 backdrop-blur-xl p-8 rounded-2xl shadow-xl border flex flex-col items-center gap-4 cursor-pointer"
              >
                <div className="text-yellow-400">{item.icon}</div>
                <p className="font-bold text-sm text-center">{item.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="py-24 bg-blue-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-center text-4xl font-black mb-16">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Disciplined Approach", icon: <Handshake /> },
              { title: "Exact Match Solutions", icon: <Target /> },
              { title: "Affordable Innovation", icon: <Zap /> },
              { title: "On-Time Delivery", icon: <Clock /> },
            ].map((v, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.06, rotateY: 8 }}
                className="bg-white p-8 rounded-2xl shadow-xl border"
              >
                <div className="text-yellow-400 mb-4">{v.icon}</div>
                <h4 className="font-bold text-lg">{v.title}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-blue-900 to-indigo-900 text-white">
        <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-12">
          <div>
            <h2 className="text-5xl font-black mb-6 leading-tight">
              Your Next Million-Dollar Idea Needs
              Million-Dollar Execution
            </h2>
            <button className="bg-yellow-400 text-black px-10 py-4 rounded-full font-bold flex items-center gap-2">
              Let's Discuss <ChevronRight />
            </button>
          </div>

          <img
            src="https://images.unsplash.com/photo-1556761175-b413da4baf72"
            className="rounded-3xl shadow-2xl w-[450px]"
            alt="discussion"
          />
        </div>
      </section>
    </div>
  );
} 