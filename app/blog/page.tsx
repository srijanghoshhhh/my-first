"use client";
import React from 'react';
import { Search, ChevronRight, Facebook, Linkedin, Youtube, Send } from 'lucide-react';
import Link from 'next/link';
import Navbar from "@/components/Navbar"; // Standard path, adjust if your folder is different

// --- DATA ---
const BLOG_POSTS = [
  {
    id: 1,
    date: "13 Feb 2026",
    category: "Artificial intelligence",
    title: "The Complete 2026 Guide to AI and ML Development Services for Startups",
    excerpt: "It's 2026, and the 'AI-first' honeymoon is over. Your investors don't care if you can prompt ChatGPT anymore. They want...",
    image: "/images/blog/ai-guide.jpg",
    isFeatured: true
  },
  {
    id: 2,
    date: "11 Feb 2026",
    category: "Artificial intelligence",
    title: "How Machine Learning Development Services Improve Mobile App Performance",
    excerpt: "You have an app. People download it. Some of them use it for a day or two. Then they stop...",
    image: "/images/blog/ml-performance.jpg"
  },
  {
    id: 3,
    date: "10 Feb 2026",
    category: "Artificial intelligence",
    title: "Is Machine Learning the Same as Artificial Intelligence?",
    excerpt: "If you work in tech or run a business, you've probably noticed something. People talk about AI and Machine...",
    image: "/images/blog/ai-vs-ml.jpg"
  },
  {
    id: 4,
    date: "04 Feb 2026",
    category: "Digital Transformation",
    title: "Why Businesses Need a Digital Transformation Company in 2026",
    excerpt: "It's a Tuesday morning in 2026. You sit down with your coffee, but instead of opening fifty browser tabs to...",
    image: "/images/blog/digital-trans.jpg"
  }
];

export default function BlogPage() {
  const featuredPost = BLOG_POSTS.find(p => p.isFeatured);
  const recentPosts = BLOG_POSTS.filter(p => !p.isFeatured);

  return (
    <>
      <Navbar />
      <div className="flex flex-col w-full bg-white">
        
        {/* --- HERO SECTION (Image 1) --- */}
        <section className="relative h-[65vh] flex items-center bg-[#0a0c10] overflow-hidden">
          <div className="absolute inset-0 opacity-50">
            <img 
              src="/images/blog-hero-bg.jpg" 
              alt="Tech Background" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-10 w-full">
            <h1 className="text-white text-7xl font-bold mb-6">Blog</h1>
            <p className="text-gray-300 text-xl max-w-2xl mb-10 leading-relaxed">
              Not just blogs—blueprints from the minds building your digital tomorrow.
            </p>
            <button className="bg-[#1d4ed8] hover:bg-blue-700 text-white px-8 py-3.5 rounded-full font-bold flex items-center gap-2 transition-all w-fit">
              Connect With Us <ChevronRight size={20} />
            </button>
          </div>
        </section>

        {/* --- MAIN BLOG FEED (Image 2 & 3) --- */}
        <section className="py-20 max-w-7xl mx-auto px-10 w-full">
          <h2 className="text-3xl font-bold mb-12 text-gray-900">Latest Blogs</h2>
          
          <div className="grid grid-cols-12 gap-12">
            
            {/* Featured Post (Left) */}
            <div className="col-span-12 lg:col-span-7">
              <div className="relative rounded-3xl overflow-hidden group">
                <img 
                  src={featuredPost?.image} 
                  alt={featuredPost?.title} 
                  className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-8 left-8 right-8 bg-white p-10 rounded-2xl shadow-2xl mr-12 transform -translate-y-4">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-gray-400 text-sm font-medium">{featuredPost?.date}</span>
                    <span className="bg-[#facc15] text-black text-[10px] font-black uppercase px-3 py-1 rounded">
                      {featuredPost?.category}
                    </span>
                  </div>
                  <h3 className="text-3xl font-black text-gray-900 mb-4 leading-tight">
                    {featuredPost?.title}
                  </h3>
                  <p className="text-gray-500 line-clamp-2 mb-2">
                    {featuredPost?.excerpt}
                  </p>
                </div>
              </div>
            </div>

            {/* Recent Posts Sidebar (Right) */}
            <div className="col-span-12 lg:col-span-5 space-y-10">
              {recentPosts.map((post) => (
                <div key={post.id} className="flex gap-6 items-start group cursor-pointer">
                  <div className="w-40 h-28 shrink-0 rounded-xl overflow-hidden shadow-sm">
                    <img src={post.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt="" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-gray-400 text-[11px]">{post.date}</span>
                      <span className="bg-[#facc15] text-black text-[9px] font-bold uppercase px-2 py-0.5 rounded">
                        {post.category}
                      </span>
                    </div>
                    <h4 className="font-bold text-gray-900 leading-snug group-hover:text-blue-600 transition-colors">
                      {post.title}
                    </h4>
                    <p className="text-gray-500 text-xs mt-2 line-clamp-2">{post.excerpt}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- CTA SECTION (Image 4 top) --- */}
        <section className="bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-10 py-20 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="max-w-xl">
              <h2 className="text-5xl font-bold text-gray-900 mb-8 leading-tight">
                Your Next Million-Dollar Idea Needs Million-Dollar Execution.
              </h2>
              <button className="bg-[#1d4ed8] text-white px-10 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-blue-700 transition-all shadow-xl shadow-blue-200">
                Let's Discuss Your Project <ChevronRight size={20} />
              </button>
            </div>
            <div className="w-full md:w-1/2">
              <img src="/images/cta-handshake.png" alt="Discussion" className="w-full h-auto object-contain" />
            </div>
          </div>
        </section>

        {/* --- FOOTER (Image 4 bottom) --- */}
        <footer className="bg-[#0a0c10] text-white pt-20 pb-10">
          <div className="max-w-7xl mx-auto px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            {/* Col 1 */}
            <div>
              <div className="flex items-center gap-2 mb-8">
                <div className="bg-[#facc15] text-black font-black p-1 rounded text-lg">SB</div>
                <span className="text-2xl font-bold">Infowaves</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-8">
                Since 2012, SB Infowaves has been the reliable technology partner businesses choose. We're an ISO 27001:2022 certified company.
              </p>
              <div className="flex gap-4">
                <Facebook className="text-white hover:text-[#facc15] cursor-pointer" size={20} />
                <Linkedin className="text-white hover:text-[#facc15] cursor-pointer" size={20} />
                <Youtube className="text-white hover:text-[#facc15] cursor-pointer" size={20} />
              </div>
            </div>

            {/* Col 2 */}
            <div>
              <h5 className="text-lg font-bold mb-8">Quick Links</h5>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li><Link href="/about-us" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="/career" className="hover:text-white transition-colors">Career</Link></li>
                <li><Link href="/portfolio" className="hover:text-white transition-colors">Portfolio</Link></li>
                <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              </ul>
            </div>

            {/* Col 3 */}
            <div>
              <h5 className="text-lg font-bold mb-8">Our Services</h5>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li><Link href="#" className="hover:text-white">Software Development</Link></li>
                <li><Link href="#" className="hover:text-white">Advanced Tech</Link></li>
                <li><Link href="#" className="hover:text-white">Advisory</Link></li>
                <li><Link href="#" className="hover:text-white">Maintenance & Support</Link></li>
                <li><Link href="#" className="hover:text-white">Infrastructure</Link></li>
              </ul>
            </div>

            {/* Col 4 */}
            <div>
              <h5 className="text-lg font-bold mb-8">Stay Connected with Us</h5>
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full bg-transparent border-b border-gray-700 py-3 outline-none text-sm focus:border-[#facc15] transition-colors"
                />
                <button className="mt-8 bg-[#1d4ed8] text-white px-8 py-3 rounded-full font-bold flex items-center justify-center gap-2 w-full hover:bg-blue-700 transition-all">
                  Subscribe Now <Send size={16} />
                </button>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-10 pt-10 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex gap-4 grayscale opacity-50">
                <img src="/images/nasscom.png" className="h-6" alt="Nasscom" />
                <img src="/images/bni.png" className="h-6" alt="BNI" />
                <img src="/images/iso.png" className="h-6" alt="ISO" />
            </div>
            <p className="text-gray-500 text-xs">© 2026 SB Infowaves. All Rights Reserved.</p>
          </div>
        </footer>
      </div>
    </>
  );
}