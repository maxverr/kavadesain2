"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Cinematic Reel",
    category: "Video Editing",
    image:
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Gaming Montage",
    category: "Motion Graphic",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Thumbnail Design",
    category: "Design",
    image:
      "https://images.unsplash.com/photo-1522199755839-a2bacb67c546?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-500 via-sky-400 to-cyan-300 text-white overflow-hidden">
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-white/10 border-b border-white/20">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-black tracking-[0.2em]">
            KAVADESAIN
          </h1>

          <div className="hidden md:flex gap-8 text-sm">
            <a href="#about">About</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <section className="relative min-h-screen flex items-center justify-center px-6">
        <div className="absolute inset-0 bg-black/20" />

        <motion.div
          initial={{ opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center max-w-5xl"
        >
          <p className="uppercase tracking-[0.5em] text-sm mb-6">
            Cinematic Creative Portfolio
          </p>

          <h1 className="text-6xl md:text-8xl font-black leading-none mb-8">
            KAVA
            <span className="text-blue-950">DESAIN</span>
          </h1>

          <p className="text-lg md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
            Premium editing portfolio by Aldi Nour Fiqri Ramadan.
          </p>
        </motion.div>
      </section>

      <section id="portfolio" className="max-w-7xl mx-auto px-6 py-28">
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="rounded-3xl overflow-hidden bg-white/10 border border-white/20 backdrop-blur-xl"
            >
              <img
                src={project.image}
                className="h-[320px] w-full object-cover"
              />

              <div className="p-6">
                <p className="text-sm text-blue-950 mb-2">
                  {project.category}
                </p>

                <h3 className="text-2xl font-bold">
                  {project.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="py-10 text-center text-white/80 border-t border-white/20">
        © 2026 KAVADESAIN — Aldi Nour Fiqri Ramadan
      </footer>
    </main>
  );
}
