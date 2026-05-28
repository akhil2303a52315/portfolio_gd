import { motion } from 'motion/react';
import { ExternalLink, GraduationCap } from 'lucide-react';

export default function ExperienceEducation() {
  return (
    <section id="experience" className="py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Experience Column */}
        <div>
          <div className="mb-12">
            <h2 className="text-5xl font-display font-bold mb-2">Experience</h2>
            <p className="text-xs text-gray-500 uppercase tracking-[0.2em] font-bold">Professional Journey</p>
            <div className="w-12 h-1 bg-emerald-500 mt-4" />
          </div>

          <div className="space-y-12 relative before:absolute before:left-0 before:top-2 before:bottom-2 before:w-px before:bg-white/10 ml-1 pl-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -left-[37px] top-2 w-4 h-4 rounded-full bg-emerald-500 border-4 border-[#050505]" />
              <div className="text-xs font-bold text-emerald-500 uppercase tracking-widest mb-2">Jul 2024 — Sep 2024</div>
              <h3 className="text-2xl font-display font-bold mb-1">AI/ML Intern</h3>
              <a 
                href="https://www.linkedin.com/posts/akhil-reddy-458a21292_aicteinternship-aicteneat-aicte-activity-7236251198348009473-YDxK/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors text-sm mb-4"
              >
                AICTE <ExternalLink size={14} />
              </a>
              <ul className="space-y-3">
                <li className="flex gap-3 text-gray-400 text-sm leading-relaxed">
                  <span className="text-emerald-500 mt-1">›</span>
                  Analyzed data and developed ML models during a 10-week internship.
                </li>
                <li className="flex gap-3 text-gray-400 text-sm leading-relaxed">
                  <span className="text-emerald-500 mt-1">›</span>
                  Expertise in data preprocessing, feature engineering, and neural networks using TensorFlow.
                </li>
                <li className="flex gap-3 text-gray-400 text-sm leading-relaxed">
                  <span className="text-emerald-500 mt-1">›</span>
                  Delivered 3+ production-ready models and automated data pipelines.
                </li>
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Education Column */}
        <div>
          <div className="mb-12">
            <h2 className="text-5xl font-display font-bold mb-2">Education</h2>
            <p className="text-xs text-gray-500 uppercase tracking-[0.2em] font-bold">Academic Background</p>
            <div className="w-12 h-1 bg-emerald-500 mt-4" />
          </div>

          <div className="space-y-12 relative before:absolute before:left-0 before:top-2 before:bottom-2 before:w-px before:bg-white/10 ml-1 pl-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -left-[37px] top-2 w-4 h-4 rounded-full bg-emerald-500 border-4 border-[#050505]" />
              <div className="text-xs font-bold text-emerald-500 uppercase tracking-widest mb-2">2023 — 2027</div>
              <h3 className="text-2xl font-display font-bold mb-1">B.Tech in Computer Science</h3>
              <div className="text-gray-400 text-sm mb-2">SR University, Warangal</div>
              <div className="text-gray-500 text-sm mb-6">Specialization in AI & ML</div>
              
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-white/5 border border-white/10">
                <GraduationCap className="text-emerald-500" size={18} />
                <span className="text-sm font-bold">CGPA: 9.3 / 10</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
