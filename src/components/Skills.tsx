import { motion } from 'motion/react';
import { Code2, BrainCircuit, Terminal, Database } from 'lucide-react';

const skillCategories = [
  {
    title: 'Languages',
    icon: <Code2 className="text-emerald-500" size={24} />,
    skills: ['C++', 'Python', 'SQL'],
  },
  {
    title: 'Specialized',
    icon: <BrainCircuit className="text-emerald-500" size={24} />,
    skills: ['Machine Learning', 'Deep Learning', 'Computer Vision'],
  },
  {
    title: 'Platforms',
    icon: <Terminal className="text-emerald-500" size={24} />,
    skills: ['Jupyter Notebook', 'VS Code', 'Scikit-learn', 'TensorFlow', 'Unity'],
  },
  {
    title: 'Coursework',
    icon: <Database className="text-emerald-500" size={24} />,
    skills: ['DSA', 'OOPs', 'Operating Systems'],
  },
];

export default function Skills() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-emerald-500/20 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {category.icon}
              </div>
              <h3 className="text-2xl font-display font-bold mb-6">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-gray-400"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
