import { motion } from 'motion/react';
import { Mail, Linkedin, Send, Phone } from 'lucide-react';
import { type ReactNode } from 'react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-6xl md:text-7xl font-display font-bold leading-[0.9] mb-8"
          >
            Let's build <br />
            something <br />
            <span className="text-emerald-500">extraordinary</span>.
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-400 max-w-md leading-relaxed mb-12"
          >
            Currently seeking internship opportunities in AI/ML. Feel free to reach out for collaborations or just a friendly tech chat.
          </motion.p>

          <div className="space-y-4">
            <ContactInfo 
              title="Email Address"
              value="mutpurakhilreddy@gmail.com" 
              href="https://mail.google.com/mail/?view=cm&fs=1&to=Akhil%20Reddy%20%3Cmutpurakhilreddy%40gmail.com%3E" 
              icon={<Mail size={20} />}
            />
            <ContactInfo 
              title="LinkedIn Profile"
              value="linkedin.com/in/akhil-reddy-458a21292" 
              href="https://www.linkedin.com/in/akhil-reddy-458a21292/" 
              icon={<Linkedin size={20} />}
            />
            <ContactInfo 
              title="Phone Number"
              value="+91 9440740189" 
              href="tel:+919440740189" 
              icon={<Phone size={20} />}
            />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="p-10 rounded-[40px] bg-white/[0.02] border border-white/5 relative overflow-hidden"
        >
          <form className="space-y-6 relative z-10">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Name</label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-emerald-500/50 focus:outline-none transition-all text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Email</label>
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-emerald-500/50 focus:outline-none transition-all text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Message</label>
              <textarea
                rows={4}
                placeholder="How can I help you?"
                className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-emerald-500/50 focus:outline-none transition-all text-sm resize-none"
              />
            </div>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-5 rounded-2xl bg-emerald-500 text-black font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-emerald-400 transition-colors"
            >
              Send Message <Send size={18} />
            </motion.button>
          </form>

          {/* Background Glow */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-emerald-500/5 blur-[80px] rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}

function ContactInfo({ title, value, href, icon }: { title: string; value: string; href: string; icon: ReactNode }) {
  const isTel = href.startsWith('tel:');
  return (
    <motion.a 
      href={href} 
      target={isTel ? undefined : "_blank"} 
      rel={isTel ? undefined : "noopener noreferrer"}
      whileHover={{ x: 6 }}
      className="flex items-center gap-4 group p-4 rounded-2xl bg-white/[0.01] border border-white/5 hover:bg-white/[0.03] hover:border-emerald-500/20 transition-all duration-300 cursor-pointer max-w-md w-full"
    >
      <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500 group-hover:text-black transition-all duration-300 shrink-0">
        {icon}
      </div>
      <div className="flex flex-col min-w-0">
        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-0.5 group-hover:text-emerald-500 transition-colors duration-300">{title}</span>
        <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors duration-300 truncate">{value}</span>
      </div>
    </motion.a>
  );
}
