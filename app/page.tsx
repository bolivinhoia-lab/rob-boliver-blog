"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Youtube, Instagram, Twitter } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-white/20">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#050505]/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-bold text-lg tracking-tight"
          >
            ROB BOLIVER
          </motion.div>
          <div className="flex items-center gap-6 text-sm text-gray-400">
            <Link href="#work" className="hover:text-white transition-colors">Work</Link>
            <Link href="#about" className="hover:text-white transition-colors">About</Link>
            <Link href="#blog" className="hover:text-white transition-colors">Blog</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-6">
              Turning creativity <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                into scalable products.
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl leading-relaxed mb-8">
              I build creative systems using AI, turning ideas into workflows and tools. 
              Canva Verified Expert & Product Builder based in Ireland 🇮🇪.
            </p>
            
            <div className="flex gap-4">
              <Link 
                href="#work"
                className="px-6 py-3 bg-white text-black font-medium rounded-full hover:bg-gray-200 transition-colors flex items-center gap-2"
              >
                View Projects <ArrowRight size={18} />
              </Link>
              <div className="flex items-center gap-4 px-6">
                <a href="https://github.com/robbolivercreates" target="_blank" className="text-gray-400 hover:text-white transition-colors">
                  <Github size={20} />
                </a>
                <a href="https://youtube.com/@robboliver" target="_blank" className="text-gray-400 hover:text-white transition-colors">
                  <Youtube size={20} />
                </a>
                <a href="https://instagram.com/robboliver" target="_blank" className="text-gray-400 hover:text-white transition-colors">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid (Bento) */}
      <section id="work" className="py-20 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-12">Selected Work</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* RobShot */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="group relative bg-[#0A0A0A] border border-white/10 rounded-2xl overflow-hidden aspect-[4/3]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="p-8 flex flex-col h-full justify-between relative z-10">
                <div>
                  <h3 className="text-2xl font-bold mb-2">RobShot</h3>
                  <p className="text-gray-400">Premium screenshot tool for macOS creators.</p>
                </div>
                <div className="w-full h-1/2 bg-white/5 rounded-lg border border-white/5 backdrop-blur-sm" />
              </div>
            </motion.div>

            {/* ViralScript */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="group relative bg-[#0A0A0A] border border-white/10 rounded-2xl overflow-hidden aspect-[4/3]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="p-8 flex flex-col h-full justify-between relative z-10">
                <div>
                  <h3 className="text-2xl font-bold mb-2">ViralScript AI</h3>
                  <p className="text-gray-400">YouTube virality analysis powered by Claude Opus.</p>
                </div>
                <div className="w-full h-1/2 bg-white/5 rounded-lg border border-white/5 backdrop-blur-sm" />
              </div>
            </motion.div>

            {/* Pic Elevate */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="group relative bg-[#0A0A0A] border border-white/10 rounded-2xl overflow-hidden aspect-[2/1] md:col-span-2"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="p-8 flex flex-col h-full justify-between relative z-10">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Pic Elevate</h3>
                  <p className="text-gray-400">AI visual transformation tool. Coming soon.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
