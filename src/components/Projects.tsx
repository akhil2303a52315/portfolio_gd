import { motion } from 'motion/react';
import { Github, Cpu } from 'lucide-react';

const projects = [
  {
    title: '3D Endless Runner',
    date: 'Jan 2026',
    tags: ['UNITY', 'C#', 'GAME DESIGN', '3D'],
    description: 'Built a 3D endless runner game using the Unity Engine featuring smooth player controls, dynamic obstacle generation, and increasing difficulty for engaging gameplay. Implemented core mechanics like collision detection, score tracking, and responsive UI to deliver an immersive gaming experience.',
    link: 'https://github.com/Sanjuch-2313/GameDesign',
  },
  {
    title: 'Smart Grid Load Forecasting System',
    date: 'Dec 2025',
    tags: ['PYTHON', 'SCIKIT-LEARN', 'DEEP LEARNING'],
    description: 'Implemented ensemble learning (Random Forest, XGBoost) and LSTM models for electricity load forecasting using historical time-series data with feature engineering and hyperparameter tuning.',
    link: '#',
  },
  {
    title: 'AI Fitness Tracker',
    date: 'Nov 2025',
    tags: ['PYTHON', 'DEEP LEARNING', 'CNN', 'COMPUTER VISION'],
    description: 'Developed an AI-powered fitness tracking system that uses computer vision to monitor exercises, count repetitions, and analyze form in real-time.',
    link: '#',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl font-display font-bold mb-2">Featured Projects</h2>
          <p className="text-xs text-gray-500 uppercase tracking-[0.2em] font-bold">Technical Work</p>
          <div className="w-12 h-1 bg-emerald-500 mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-10 rounded-[32px] bg-white/[0.02] border border-white/5 hover:border-emerald-500/20 transition-all group relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                  <Cpu size={24} />
                </div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">{project.date}</div>
              </div>

              <h3 className="text-3xl font-display font-bold mb-4 group-hover:text-emerald-500 transition-colors">
                {project.title}
              </h3>

              <div className="flex flex-wrap gap-3 mb-6">
                {project.tags.map((tag, tagIndex) => (
                  <span key={tag} className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">
                    {tag} {tagIndex !== project.tags.length - 1 ? '•' : ''}
                  </span>
                ))}
              </div>

              <p className="text-gray-400 text-sm leading-relaxed mb-10">
                {project.description}
              </p>

              <a
                href={project.link}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white hover:text-emerald-500 transition-colors"
              >
                View Source <Github size={16} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
