"use client";
import React, { useState } from 'react';
import { ChevronRight, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import Navbar from "@/components/Navbar"; // Based on your structure
import Footer from "@/components/Footer"; // Based on your structure

// --- DATA ---
const CATEGORIES = ["All", "Go High Level", "Python", "AI & Data Science", "React & Node", "React Native", "WooCommerce", "WordPress", "Shopify", "Laravel"];

const PROJECTS = [
  {
    id: 1,
    title: "JD USA Pools Spas",
    category: "React & Node",
    link: "https://jdpools.com/",
    image: "/images/portfolio/project1.jpg", 
  },
  {
    id: 2,
    title: "Lonestar Janitorial Solutions",
    category: "WordPress",
    link: "https://lonestarjanitorial.com/",
    image: "/images/portfolio/project2.jpg",
  },
  {
    id: 3,
    title: "52 Racing Team",
    category: "Laravel",
    link: "https://52racing.it/",
    image: "/images/portfolio/project3.jpg",
  }
];

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredProjects = PROJECTS.filter(p => 
    activeTab === "All" || p.category === activeTab
  );

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* --- HERO SECTION --- */}
      <section className="relative h-[65vh] flex items-center bg-[#0a0c10] overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img src="/images/portfolio-hero.jpg" alt="Background" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <h1 className="text-white text-6xl font-bold mb-4">Portfolio</h1>
          <p className="text-gray-300 text-xl max-w-2xl mb-8">
            We build what others imagine—proof lives in every pixel and project.
          </p>
          <button className="bg-[#1d4ed8] hover:bg-blue-700 text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 transition-all w-fit">
            Connect With Us <ChevronRight size={20} />
          </button>
        </div>
      </section>

      {/* --- MAIN CONTENT --- */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12">
            <h2 className="text-4xl font-bold text-gray-900">
                A Showcase of <span className="text-[#facc15]">What We Do Best</span>
            </h2>
            <p className="text-gray-500 max-w-xl">
                Explore our portfolio of successful projects across various technologies and industries. 
                Browse through our work organized by technology to see examples of our expertise.
            </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-4 mb-12 border-b border-gray-100 pb-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`text-sm font-bold transition-all px-2 py-1 ${
                activeTab === cat ? "text-[#facc15] border-b-2 border-[#facc15]" : "text-gray-400 hover:text-gray-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="group">
              <div className="relative rounded-2xl overflow-hidden bg-gray-100 mb-4 aspect-[4/5]">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-xl font-bold text-gray-900">{project.title}</h3>
                    <Link href={project.link} className="text-[#facc15] text-sm flex items-center gap-1 hover:underline">
                        {project.link.replace('https://', '')} <ExternalLink size={14} />
                    </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-16">
            <button className="bg-[#1d4ed8] text-white px-8 py-3 rounded-full font-bold flex items-center gap-2">
                Load More <ChevronRight size={20} className="rotate-90" />
            </button>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="bg-white py-20 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="md:w-1/2">
            <h2 className="text-5xl font-bold text-gray-900 mb-8 leading-tight">
              Your Next Million-Dollar Idea Needs Million-Dollar Execution.
            </h2>
            <button className="bg-[#1d4ed8] text-white px-10 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-blue-700 transition-all">
              Let's Discuss Your Project <ChevronRight size={20} />
            </button>
          </div>
          <div className="md:w-1/2">
            <img src="/images/cta-discussion.png" alt="Team Discussion" className="w-full h-auto" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}