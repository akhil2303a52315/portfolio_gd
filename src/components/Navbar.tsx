import { motion } from 'motion/react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center font-bold text-black">
            M
          </div>
          <span className="font-display font-bold text-xl tracking-tight hidden sm:block">Akhil Reddy</span>
        </div>
        
        <div className="flex items-center gap-8">
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm font-medium text-gray-400 hover:text-white transition-colors uppercase tracking-widest">About</a>
            <a href="#experience" className="text-sm font-medium text-gray-400 hover:text-white transition-colors uppercase tracking-widest">Experience</a>
            <a href="#projects" className="text-sm font-medium text-gray-400 hover:text-white transition-colors uppercase tracking-widest">Projects</a>
          </div>
          
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 rounded-full border border-emerald-500/50 text-emerald-500 text-sm font-bold uppercase tracking-widest hover:bg-emerald-500 hover:text-black transition-all"
          >
            Contact
          </motion.a>
        </div>
      </div>
    </nav>
  );
}
