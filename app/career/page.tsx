 "use client";
import React, { useState, useMemo } from 'react';
import { Search, ChevronRight, MapPin, Briefcase, Clock, X } from 'lucide-react';
import Link from 'next/link';
import Navbar from "@/components/Navbar"; // Standard import path

// --- DATA ---
const categories = [
  { name: "Design & Creative", icon: "💡" },
  { name: "IT & Development", icon: "💻" },
  { name: "Digital Marketing", icon: "📢" },
  { name: "Sales & Business", icon: "📈" },
  { name: "HR Management", icon: "👤" },
  { name: "SME Jobs", icon: "🏢" },
  { name: "Accounting Jobs", icon: "🧮" },
];

const JOBS_DATA = [
  {
    id: 1,
    title: "Business Development Manager",
    category: "Sales & Business",
    type: "Full Time",
    location: "Kolkata - 700091",
    department: "Presales",
    experience: "4 - 6 years",
    urgent: true,
    description: "We are looking for BDMs who can help us create a strong lead funnel by building meaningful connections that drive growth in both domestic and international markets."
  },
  {
    id: 2,
    title: "Senior React Developer",
    category: "IT & Development",
    type: "Full Time",
    location: "Remote / Kolkata",
    department: "Engineering",
    experience: "3 - 5 years",
    urgent: false,
    description: "Join our core product team to build scalable web applications using Next.js and Tailwind CSS."
  },
  {
    id: 3,
    title: "UI/UX Designer",
    category: "Design & Creative",
    type: "Contract",
    location: "Kolkata",
    department: "Creative",
    experience: "2 - 4 years",
    urgent: false,
    description: "Create stunning visual interfaces and ensure a seamless user journey across our digital platforms."
  }
];

export default function CareerPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDept, setSelectedDept] = useState("All");

  // --- FILTER LOGIC ---
  const filteredJobs = useMemo(() => {
    return JOBS_DATA.filter((job) => {
      const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "All" || job.category === selectedCategory;
      const matchesDept = selectedDept === "All" || job.department === selectedDept;
      return matchesSearch && matchesCategory && matchesDept;
    });
  }, [searchQuery, selectedCategory, selectedDept]);

  const departments = ["All", ...new Set(JOBS_DATA.map(j => j.department))];

  return (
    <>
      <Navbar />
      <div className="flex flex-col w-full">
        {/* --- HERO SECTION --- */}
        <section className="relative h-[60vh] flex items-center bg-[#0a0c10] overflow-hidden">
          <div className="absolute inset-0 opacity-40">
            <img 
              src="/images/career-hero-bg.jpg" 
              alt="Career Background" 
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-10 w-full">
            <h1 className="text-white text-6xl font-bold mb-6">Career</h1>
            <p className="text-gray-300 text-xl max-w-2xl mb-8">
              Build futures, not just careers—where your ideas fuel global innovation.
            </p>
            <Link href="#openings" className="inline-flex bg-[#2563eb] hover:bg-blue-700 text-white px-8 py-3 rounded-full font-bold items-center gap-2 transition-all">
              View Openings <ChevronRight size={20} />
            </Link>
          </div>
        </section>

        {/* --- CATEGORIES SECTION --- */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-10">
            <div className="mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Explore Opportunities at <span className="text-[#facc15]">SB Infowaves</span>
              </h2>
              <div className="flex justify-between items-center">
                  <p className="text-gray-600 max-w-2xl">Filter jobs by clicking a category below.</p>
                  {selectedCategory !== "All" && (
                      <button 
                          onClick={() => setSelectedCategory("All")}
                          className="text-blue-600 flex items-center gap-1 font-semibold hover:underline"
                      >
                          <X size={16}/> Clear Filter
                      </button>
                  )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((cat) => (
                <div 
                  key={cat.name} 
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`flex items-center gap-4 p-6 border rounded-xl transition-all cursor-pointer group ${
                    selectedCategory === cat.name 
                    ? "border-[#2563eb] bg-blue-50 ring-2 ring-blue-100" 
                    : "border-gray-100 bg-white hover:shadow-md"
                  }`}
                >
                  <div className="w-12 h-12 flex items-center justify-center bg-gray-50 rounded-lg text-2xl group-hover:scale-110 transition-transform">
                    {cat.icon}
                  </div>
                  <span className={`font-bold ${selectedCategory === cat.name ? "text-blue-700" : "text-gray-800"}`}>
                    {cat.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- JOB LISTINGS SECTION --- */}
        <section id="openings" className="py-20 bg-[#f8fafc]">
          <div className="max-w-7xl mx-auto px-10">
            <h2 className="text-4xl font-bold mb-10">Current Openings ({filteredJobs.length})</h2>
            
            {/* Search & Filter Bar */}
            <div className="bg-white p-4 rounded-2xl shadow-sm flex flex-wrap gap-4 items-center mb-10 border border-gray-100">
              <div className="flex-grow flex items-center gap-2 px-4 md:border-r border-gray-200">
                <Search className="text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Search Job Title..." 
                  className="w-full outline-none py-2"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <select 
                className="bg-transparent outline-none px-4 py-2 border-r border-gray-200 min-w-[200px] cursor-pointer"
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
              >
                {departments.map(dept => <option key={dept} value={dept}>{dept === "All" ? "All Departments" : dept}</option>)}
              </select>
              <button 
                  onClick={() => {setSearchQuery(""); setSelectedCategory("All"); setSelectedDept("All");}}
                  className="text-gray-500 hover:text-black px-4"
              >
                  Reset
              </button>
            </div>

            {/* Dynamic Job Cards */}
            <div className="space-y-6">
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job) => (
                  <div key={job.id} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden hover:border-blue-200 transition-colors">
                    <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                          <h3 className="text-2xl font-bold text-gray-900">{job.title}</h3>
                          {job.urgent && (
                            <span className="bg-[#facc15] text-[10px] font-black uppercase px-3 py-1 rounded-full">Urgent Hiring</span>
                          )}
                          <span className="text-xs bg-gray-100 px-3 py-1 rounded-full text-gray-500">{job.category}</span>
                        </div>
                        <p className="text-gray-500 max-w-4xl leading-relaxed">
                          {job.description}
                        </p>
                      </div>
                      <Link href={`/apply/${job.id}`} className="whitespace-nowrap bg-[#1d4ed8] text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-blue-800 transition-all">
                        Apply Now <ChevronRight size={18} />
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-gray-50 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin size={16} className="text-[#facc15]" /> <span>{job.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Briefcase size={16} className="text-[#facc15]" /> <span>{job.department}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock size={16} className="text-[#facc15]" /> <span>{job.experience}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <div className="w-4 h-4 rounded-full border-2 border-[#facc15]" /> <span>{job.type}</span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                  <p className="text-gray-500 text-xl">No jobs found matching your criteria.</p>
                  <button 
                      onClick={() => {setSearchQuery(""); setSelectedCategory("All"); setSelectedDept("All");}}
                      className="mt-4 text-blue-600 font-bold"
                  >
                      Clear all filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* --- CULTURE SECTION --- */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-10 mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
            <h2 className="text-4xl font-bold">Our <span className="text-[#facc15]">People</span> & Culture</h2>
            <p className="max-w-xl text-gray-600">
              We believe that the best work happens when brilliant people feel free to be themselves. Here, every voice matters, every idea counts.
            </p>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 px-10 h-80 no-scrollbar">
             <div className="min-w-[300px] flex-1 bg-gray-200 rounded-lg overflow-hidden shrink-0"><img src="/images/culture1.jpg" className="w-full h-full object-cover" alt="Culture 1" /></div>
             <div className="min-w-[300px] flex-1 bg-gray-200 rounded-lg overflow-hidden shrink-0"><img src="/images/culture2.jpg" className="w-full h-full object-cover" alt="Culture 2" /></div>
             <div className="min-w-[300px] flex-1 bg-gray-200 rounded-lg overflow-hidden shrink-0"><img src="/images/culture3.jpg" className="w-full h-full object-cover" alt="Culture 3" /></div>
             <div className="min-w-[300px] flex-1 bg-gray-200 rounded-lg overflow-hidden shrink-0"><img src="/images/culture4.jpg" className="w-full h-full object-cover" alt="Culture 4" /></div>
          </div>
        </section>
      </div>
    </>
  );
}