"use client";
import React, { useState } from 'react';
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import {
    ChevronRight,
    Code,
    Smartphone,
    Cloud,
    Cpu,
    Globe,
    ShieldCheck,
    ArrowRight
} from "lucide-react";
import Link from "next/link";

// --- DATA ---
const SERVICES = [
    {
        id: "web-development",
        title: "Web Application Development",
        icon: <Code size={32} />,
        shortDesc: "Scalable, high-performance web applications built with modern frameworks.",
        features: ["Custom Web Apps", "E-Commerce Platforms", "Progressive Web Apps (PWAs)", "CMS Development"],
        color: "from-blue-500 to-cyan-400"
    },
    {
        id: "mobile-development",
        title: "Mobile App Development",
        icon: <Smartphone size={32} />,
        shortDesc: "Native and cross-platform mobile experiences that delight users.",
        features: ["iOS App Development", "Android App Development", "React Native & Flutter", "App UI/UX Design"],
        color: "from-purple-500 to-pink-500"
    },
    {
        id: "cloud-infrastructure",
        title: "Cloud & DevOps",
        icon: <Cloud size={32} />,
        shortDesc: "Secure, reliable, and scalable cloud infrastructure for your business.",
        features: ["Cloud Migration", "AWS / Azure / GCP", "CI/CD Pipelines", "Serverless Architecture"],
        color: "from-orange-500 to-yellow-400"
    },
    {
        id: "ai-ml",
        title: "Artificial Intelligence (AI)",
        icon: <Cpu size={32} />,
        shortDesc: "Smart solutions to automate processes and generate insights.",
        features: ["Machine Learning Models", "NLP & Chatbots", "Generative AI", "Predictive Analytics"],
        color: "from-green-500 to-emerald-400"
    },
    {
        id: "digital-marketing",
        title: "Digital Marketing",
        icon: <Globe size={32} />,
        shortDesc: "Data-driven marketing strategies to grow your online presence.",
        features: ["SEO & SEM", "Social Media Marketing", "Content Strategy", "Conversion Optimization"],
        color: "from-red-500 to-rose-400"
    },
    {
        id: "cybersecurity",
        title: "Cybersecurity Services",
        icon: <ShieldCheck size={32} />,
        shortDesc: "Protecting your digital assets with advanced security measures.",
        features: ["Vulnerability Assessment", "Penetration Testing", "Compliance Auditing", "Data Encryption"],
        color: "from-slate-600 to-gray-400"
    }
];

const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
};

export default function ServicesPage() {
    const [hoveredService, setHoveredService] = useState<string | null>(null);

    return (
        <div className="min-h-screen bg-[#f8fafc] overflow-hidden">
            <Navbar />

            {/* --- HERO SECTION --- */}
            <section className="relative h-[70vh] flex items-center bg-[#07090d] overflow-hidden pt-20">
                <div className="absolute inset-0 opacity-30">
                    <img
                        src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80"
                        alt="Services Background"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="absolute w-[600px] h-[600px] bg-blue-500/20 blur-[120px] rounded-full top-[-200px] left-[-200px]" />

                <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-white text-6xl md:text-7xl font-black mb-6"
                    >
                        Our <span className="text-[#facc15]">Services</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-gray-300 text-xl max-w-3xl mx-auto mb-10"
                    >
                        Comprehensive technology solutions designed to accelerate your digital transformation and drive measurable business growth.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <Link href="#all-services" className="inline-flex bg-[#1d4ed8] hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold items-center gap-2 transition-all shadow-lg hover:shadow-blue-500/25">
                            Explore What We Do <ChevronRight size={20} />
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* --- SERVICES GRID SECTION --- */}
            <section id="all-services" className="py-24 relative z-20 -mt-10">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {SERVICES.map((service, index) => (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                onMouseEnter={() => setHoveredService(service.id)}
                                onMouseLeave={() => setHoveredService(null)}
                                className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:border-blue-100 transition-all duration-300 relative overflow-hidden group cursor-pointer"
                            >
                                {/* Background Gradient on Hover */}
                                <div
                                    className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                                />

                                <div className="relative z-10">
                                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg bg-gradient-to-br ${service.color} transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                                        {service.icon}
                                    </div>

                                    <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-[#1d4ed8] transition-colors line-clamp-2">
                                        {service.title}
                                    </h3>

                                    <p className="text-gray-600 mb-8 min-h-[48px]">
                                        {service.shortDesc}
                                    </p>

                                    <div className="space-y-3 mb-8">
                                        {service.features.map((feature, i) => (
                                            <div key={i} className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                                                <div className="w-1.5 h-1.5 rounded-full bg-[#facc15]" />
                                                {feature}
                                            </div>
                                        ))}
                                    </div>

                                    <Link href={`/services/${service.id}`} className="inline-flex items-center gap-2 text-[#1d4ed8] font-bold group-hover:gap-4 transition-all pb-1 border-b-2 border-transparent group-hover:border-[#1d4ed8]">
                                        Learn More <ArrowRight size={18} />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- WHY CHOOSE US --- */}
            <section className="py-24 bg-white border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div {...fadeInUp}>
                        <h2 className="text-5xl font-black mb-6 leading-tight text-gray-900">
                            Why Partner With <span className="text-[#facc15]">Us?</span>
                        </h2>
                        <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                            We don't just write code; we solve business problems. Our holistic approach ensures that technology drives real value for your organization.
                        </p>

                        <div className="space-y-6">
                            {[
                                { title: "Expert Team", desc: "Top-tier developers, designers, and strategists at your disposal." },
                                { title: "Agile Methodology", desc: "Iterative delivery ensuring transparency and rapid feedback." },
                                { title: "Scalable Solutions", desc: "Architecture designed to grow seamlessly with your business." }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-[#1d4ed8] font-bold">
                                        {i + 1}
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h4>
                                        <p className="text-gray-600">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-[#facc15] rounded-3xl transform translate-x-4 translate-y-4" />
                        <img
                            src="https://images.unsplash.com/photo-1522071823991-b9671f30c46f?auto=format&fit=crop&q=80"
                            alt="Team Collaboration"
                            className="relative z-10 rounded-3xl shadow-2xl w-full object-cover h-[600px]"
                        />
                    </motion.div>
                </div>
            </section>

            {/* --- CTA SECTION --- */}
            <section className="py-24 bg-gradient-to-r from-blue-900 to-[#0a0c10] text-white">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <motion.h2 {...fadeInUp} className="text-4xl md:text-5xl font-black mb-8 leading-tight">
                        Ready to Translate Your Vision Into Reality?
                    </motion.h2>
                    <motion.p {...fadeInUp} className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                        Schedule a free consultation with our tech experts to discuss your next big project and discover how we can help.
                    </motion.p>
                    <motion.div {...fadeInUp}>
                        <Link href="/contact" className="inline-flex bg-[#facc15] hover:bg-yellow-400 text-black px-10 py-5 rounded-full font-bold text-lg items-center gap-3 transition-transform hover:scale-105 shadow-xl">
                            Start Your Project Today <ChevronRight size={22} />
                        </Link>
                    </motion.div>
                </div>
            </section>

        </div>
    );
}
