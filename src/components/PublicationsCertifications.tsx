import { motion } from 'motion/react';
import { Bookmark, ExternalLink, Award } from 'lucide-react';

const certifications = [
  { title: 'Oracle Certified AI Foundations Professional', date: 'Sep 2025' },
  { title: 'Oracle Certified Gen AI Professional', date: 'Aug 2025' },
  { title: 'IBM Machine Learning', date: 'Feb 2025' },
  { title: 'Accenture Certified Artificial Intelligence', date: 'Feb 2025' },
];

export default function PublicationsCertifications() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Publications Column */}
        <div>
          <div className="mb-12">
            <h2 className="text-5xl font-display font-bold mb-2">Publications</h2>
            <p className="text-xs text-gray-500 uppercase tracking-[0.2em] font-bold">Patents</p>
            <div className="w-12 h-1 bg-emerald-500 mt-4" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-emerald-500/20 transition-all"
          >
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0">
                <Bookmark size={24} />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold mb-3 flex items-center gap-2">
                  AI-based Smart Farming System <ExternalLink size={16} className="text-gray-500" />
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  Patent (India — App No. 202541133643 A) for crop yield prediction and profit-optimized rotation.
                </p>
                <div className="text-[10px] font-bold text-emerald-500 uppercase tracking-[0.2em]">Patent Published</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Certifications Column */}
        <div>
          <div className="mb-12">
            <h2 className="text-5xl font-display font-bold mb-2">Certifications</h2>
            <p className="text-xs text-gray-500 uppercase tracking-[0.2em] font-bold">Verified Skills</p>
            <div className="w-12 h-1 bg-emerald-500 mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-emerald-500/20 transition-all group"
              >
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-sm font-bold leading-tight max-w-[150px] group-hover:text-emerald-500 transition-colors">
                    {cert.title}
                  </h4>
                  <Award size={16} className="text-emerald-500/50 group-hover:text-emerald-500 transition-colors" />
                </div>
                <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{cert.date}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
