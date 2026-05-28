import { motion } from 'motion/react';
import { Bookmark, ExternalLink, BadgeCheck } from 'lucide-react';

const certifications = [
  {
    title: 'Oracle Certified AI Foundations Professional',
    date: 'Sep 2025',
    link: 'https://www.linkedin.com/posts/akhil-reddy-458a21292_oracle-genai-ai-activity-7420004286568325120-h49n/',
  },
  {
    title: 'Oracle Certified Gen AI Professional',
    date: 'Aug 2025',
    link: 'https://www.linkedin.com/posts/akhil-reddy-458a21292_generativeai-oracle-certification-activity-7369592707758895104-IcBO/',
  },
  {
    title: 'IBM Machine Learning',
    date: 'Feb 2025',
    link: 'https://courses.cognitiveclass.ai/certificates/45d9071a1393472ca3d362e551a542c0',
  },
  {
    title: 'Accenture Certified Artificial Intelligence',
    date: 'Feb 2025',
    link: 'https://www.linkedin.com/posts/akhil-reddy-458a21292_artificialintelligence-accenture-ai-activity-7420007297340477441-EdhV/',
  },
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

          <motion.a
            href="https://www.linkedin.com/posts/akhil-reddy-458a21292_patentpublication-agtech-artificialintelligence-activity-7419741863127162880-NB7d?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEb8g0QBjlw6PSKSA_j4VmcMT2cxQdeyRlM"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-emerald-500/20 transition-all block cursor-pointer group"
          >
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0 group-hover:bg-emerald-500 group-hover:text-black transition-all">
                <Bookmark size={24} />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold mb-3 flex items-center gap-2 group-hover:text-emerald-500 transition-colors text-white">
                  AI-based Smart Farming System <ExternalLink size={16} className="text-gray-500 group-hover:text-emerald-500 transition-colors" />
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 group-hover:text-gray-300 transition-colors">
                  Patent (India — App No. 202541133643 A) for crop yield prediction and profit-optimized rotation.
                </p>
                <div className="text-[10px] font-bold text-emerald-500 uppercase tracking-[0.2em]">Patent Published</div>
              </div>
            </div>
          </motion.a>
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
              <motion.a
                key={cert.title}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-emerald-500/20 transition-all group block cursor-pointer"
              >
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-sm font-bold leading-tight max-w-[150px] group-hover:text-emerald-500 transition-colors text-white">
                    {cert.title}
                  </h4>
                  <BadgeCheck size={16} className="text-emerald-500/50 group-hover:text-emerald-500 transition-colors shrink-0 m-0.5" />
                </div>
                <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{cert.date}</div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
