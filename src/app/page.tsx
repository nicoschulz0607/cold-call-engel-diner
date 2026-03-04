"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, Beer, PlayCircle, PhoneCall } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar Minimal */}
      <header className="flex h-20 w-full items-center px-6 md:px-12 backdrop-blur-md bg-black/60 fixed top-0 z-50 border-b border-white/5">
        <div className="text-xl font-extrabold flex items-center gap-2">
          {/* Logo Placeholder */}
          <span className="text-2xl">🍔</span>
          <span className="tracking-tighter uppercase text-white">Gasthof <span className="text-diner-red">Engel</span></span>
        </div>
        <nav className="ml-auto hidden md:flex items-center gap-8">
          <a href="#events" className="text-sm font-bold tracking-widest uppercase hover:text-diner-gold text-gray-400 transition-colors">Live Events</a>
          <a href="#speisekarte" className="text-sm font-bold tracking-widest uppercase hover:text-diner-gold text-gray-400 transition-colors">Diner & Food</a>
        </nav>
        <button className="ml-8 px-6 py-2.5 rounded-full bg-diner-red hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest transition-colors">
          Tisch reservieren
        </button>
      </header>

      {/* Hero Section */}
      <main className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        {/* Cinematic Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/60 to-black/30 z-10"></div>

        {/* Background Image / Video Mock */}
        <div className="absolute inset-0 bg-neutral-900 border-none overflow-hidden">
          {/* We emulate an epic burger/diner background using a dark abstract glowing red orb for now, in a real page this would be an unsplash image */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-600/20 via-[#09090b]/80 to-[#09090b]"></div>
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1550966871-3ed3cdb12078?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center" />
        </div>

        <div className="relative z-20 text-center px-6 max-w-4xl mx-auto pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <span className="px-4 py-1.5 rounded-full border border-diner-gold/30 bg-diner-gold/10 text-diner-gold text-xs font-bold tracking-[0.2em] uppercase mb-6 backdrop-blur-md">
              Music & American Diner
            </span>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase mb-6 leading-none">
              The real Taste <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-amber-500">of Live Music.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto mb-10 font-light">
              Erstklassige Burger, eiskalte Drinks und die besten Live-Bands der Stadt.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-diner-red text-white font-bold uppercase tracking-widest hover:bg-red-700 transition-colors flex items-center justify-center gap-2 group">
                Reservierung anfragen
              </button>
              <button className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/20 text-white font-bold uppercase tracking-widest hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                <PlayCircle className="w-5 h-5 text-diner-gold" />
                Showreel ansehen
              </button>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Events Section (Based on their bad website texts) */}
      <section id="events" className="py-32 px-6 md:px-12 max-w-7xl mx-auto w-full relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black tracking-tight uppercase mb-4">Upcoming <span className="text-diner-red">Events</span></h2>
          <p className="text-gray-400">Runter von der Couch und auf in den Engel!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Event 1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative bg-[#0e0e11] border border-white/5 rounded-3xl overflow-hidden hover:border-diner-red/30 transition-colors"
          >
            <div className="h-48 bg-neutral-800 relative overflow-hidden">
              {/* Fallback image */}
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-60 group-hover:scale-105 transition-transform duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e11] to-transparent"></div>
            </div>
            <div className="p-8">
              <div className="flex items-center gap-4 text-diner-gold text-sm font-bold tracking-widest mb-3">
                <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> 28. FEB 2026</span>
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> 20:00 UHR</span>
              </div>
              <h3 className="text-2xl font-black uppercase mb-3 text-white">Sofaband</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Acoustic-Live-Musik aus den 80ern bis hin zu aktuellen Hits. Wenn die Riedlinger "Sofaband" auftaucht, kommt Schwung in die Bude. Eintritt ist frei – Spende in den Hut tut gut!
              </p>
              <button className="text-white font-bold uppercase tracking-widest text-xs border-b border-diner-red pb-1 hover:text-diner-red transition-colors">
                Jetzt Tisch sichern
              </button>
            </div>
          </motion.div>

          {/* Event 2 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="group relative bg-[#0e0e11] border border-white/5 rounded-3xl overflow-hidden hover:border-diner-red/30 transition-colors"
          >
            <div className="h-48 bg-neutral-800 relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-60 group-hover:scale-105 transition-transform duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e11] to-transparent"></div>
            </div>
            <div className="p-8">
              <div className="flex items-center gap-4 text-diner-gold text-sm font-bold tracking-widest mb-3">
                <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> 13. MÄRZ 2026</span>
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> 20:30 UHR</span>
              </div>
              <h3 className="text-2xl font-black uppercase mb-3 text-white">James Torto & Friends</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Ganz nah dran Tour! Absolutes Highlight mit einem bunten Repertoire – von den besten Klassikern bis zu Disco-Hits. Wir sorgen für einen lautstarken "Zugabe!"-Ruf.
              </p>
              <button className="text-white font-bold uppercase tracking-widest text-xs border-b border-diner-red pb-1 hover:text-diner-red transition-colors">
                Jetzt Tisch sichern
              </button>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Search Space at Bottom */}
      <div className="h-32 w-full"></div>
    </div>
  );
}
