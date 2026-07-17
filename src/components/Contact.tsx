import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export default function Contact() {
  const contactMethods = [
    {
      icon: <Mail size={22} />,
      label: 'Email Me',
      value: 'gandhisoham73@gmail.com',
      href: 'mailto:gandhisoham73@gmail.com',
      color: 'text-accent-teal hover:text-accent-blue',
    },
    {
      icon: <Phone size={22} />,
      label: 'Call / WhatsApp',
      value: '+91 9316767595',
      href: 'tel:+919316767595',
      color: 'text-accent-blue hover:text-accent-teal',
    },
    {
      icon: <MapPin size={22} />,
      label: 'Location',
      value: 'Gujarat / Pune, India',
      href: '#',
      color: 'text-accent-teal hover:text-accent-blue',
    },
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-bg-dark">
      {/* Background shape */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent-teal/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-5xl font-bold font-display text-white mb-4"
          >
            Get In Touch
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 w-20 bg-gradient-to-r from-accent-teal to-accent-blue rounded-full"
          />
        </div>

        {/* Centered Contact Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white font-display mb-4">
            Let's discuss a project or collaboration
          </h3>
          <p className="text-gray-400 leading-relaxed mb-12 max-w-2xl mx-auto text-sm md:text-base">
            I am actively seeking internship opportunities and entry-level positions in Backend Engineering, Data Analysis, or ML development. Drop me a line, and let's build something spectacular.
          </p>

          {/* Contact Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {contactMethods.map((method, idx) => (
              <a
                key={idx}
                href={method.href}
                onClick={(e) => {
                  if (method.href === '#') e.preventDefault();
                }}
                className="flex flex-col items-center text-center p-6 rounded-xl bg-slate-900 border border-white/10 hover:border-white/20 hover:scale-[1.02] transition-all duration-300 group"
              >
                {/* Bouncing hover icon */}
                <motion.div
                  whileHover={{ y: -4, transition: { repeat: Infinity, repeatType: 'reverse', duration: 0.3 } }}
                  className={`p-3 rounded-lg bg-slate-950 border border-white/5 ${method.color} transition-colors mb-4`}
                >
                  {method.icon}
                </motion.div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    {method.label}
                  </p>
                  <p className="text-sm font-bold text-white group-hover:text-accent-teal transition-colors mt-2">
                    {method.value}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Quick social links */}
          <div className="pt-8 border-t border-white/5 flex flex-col items-center gap-4">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Follow me online
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/soham-2056"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-lg bg-slate-900 border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all duration-300 text-sm font-semibold hover:scale-105"
              >
                <GithubIcon size={18} /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/soham-gandhi-461a69326/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-lg bg-slate-900 border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all duration-300 text-sm font-semibold hover:scale-105"
              >
                <LinkedinIcon size={18} /> LinkedIn
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
