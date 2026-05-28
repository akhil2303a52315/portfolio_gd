import { motion } from 'motion/react';
import { Github, Cpu } from 'lucide-react';

const projects = [
  {
    title: 'SupplyChainGPT Council',
    date: 'Apr 2026',
    tags: ['LANGCHAIN', 'LANGGRAPH', 'RAG', 'MULTI-AGENT SYSTEMS'],
    description: [
      'Built a multi-agent LLM system with 6 AI agents (Risk, Logistics, Finance, Market, Supply, Brand) that debate and reach consensus on supply chain decisions using LangChain and LangGraph.',
      'Built a Retrieval-Augmented Generation (RAG) pipeline integrating live data sources through Firecrawl, Finnhub, and FRED APIs, enabling agents to make decisions based on real-time market and supply chain intelligence.'
    ],
    link: 'https://github.com/akhil2303a52315/SupplyChainGPTCouncil_project',
  },
  {
    title: 'Smart Grid Load Forecasting System',
    date: 'Dec 2025',
    tags: ['PYTHON', 'SCIKIT-LEARN', 'DEEP LEARNING'],
    description: 'Implemented ensemble learning (Random Forest, XGBoost) and LSTM models for electricity load forecasting using historical time-series data with feature engineering and hyperparameter tuning.',
    link: 'https://github.com/akhil2303a52315/SMART-GRID-PROJECT',
  },
  {
    title: 'AI-Based Mood-Aware Fitness Tracker',
    date: 'Nov 2025',
    tags: ['PYTHON', 'DEEP LEARNING', 'CNN', 'COMPUTER VISION'],
    description: 'Developed an AI-powered fitness tracking system that uses computer vision to monitor exercises, count repetitions, and analyze form in real-time.',
    link: 'https://github.com/akhil2303a52315/AI-Based-Mood-Aware-Fitness-Tracker',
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-10 rounded-[32px] bg-white/[0.02] border border-white/5 hover:border-emerald-500/20 transition-all group relative overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-8">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                    <Cpu size={24} />
                  </div>
                  <div className="text-xs font-bold text-gray-400">{project.date}</div>
                </div>

                <h3 className="text-2xl font-display font-bold mb-4 group-hover:text-emerald-500 transition-colors">
                  {project.title}
                </h3>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tag} className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest bg-emerald-500/5 px-2 py-0.5 rounded border border-emerald-500/10">
                      {tag}
                    </span>
                  ))}
                </div>

                {Array.isArray(project.description) ? (
                  <ul className="list-disc pl-5 text-gray-400 text-sm leading-relaxed mb-8 space-y-2">
                    {project.description.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-400 text-sm leading-relaxed mb-8">
                    {project.description}
                  </p>
                )}
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white hover:text-emerald-500 transition-colors mt-auto"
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

