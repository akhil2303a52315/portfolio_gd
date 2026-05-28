import { motion } from 'motion/react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { type ReactNode } from 'react';

export default function Hero() {
  return (
    <section id="about" className="relative pt-40 pb-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-bold uppercase tracking-widest mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Available for Internships
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold leading-tight mb-8 whitespace-nowrap"
        >
          Mutpur Akhil Reddy
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-400 max-w-2xl leading-relaxed mb-12"
        >
          AI/ML Engineer specializing in machine learning, data analysis, and building intelligent systems. 
          Currently pursuing B.Tech in CSE (AI & ML) with a passion for transforming complex data into impactful real-world solutions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center gap-6"
        >
          <div className="flex items-center gap-4">
            <SocialLink href="https://github.com" icon={<Github size={20} />} />
            <SocialLink href="https://www.linkedin.com/in/akhil-reddy-458a21292/" icon={<Linkedin size={20} />} />
            <SocialLink href="https://mail.google.com/mail/?view=cm&fs=1&to=Akhil%20Reddy%20%3Cmutpurakhilreddy%40gmail.com%3E" icon={<Mail size={20} />} />
          </div>
        </motion.div>
      </div>

      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 blur-[120px] rounded-full -z-10" />
    </section>
  );
}

function SocialLink({ href, icon }: { href: string; icon: ReactNode }) {
  const isGmailLink = href.includes('mail.google.com');
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -2, scale: 1.1 }}
      className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 transition-all"
    >
      {icon}
    </motion.a>
  );
}
