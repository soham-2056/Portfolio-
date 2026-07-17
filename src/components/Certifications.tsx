import { motion } from 'framer-motion';
import { Award, Network, Cpu, Globe, FileBarChart, Database, Code2, ExternalLink } from 'lucide-react';

interface Certification {
  id: number;
  title: string;
  issuer: string;
  year: number;
  icon: React.ReactNode;
  color: string;
  description: string;
  verifyUrl: string | null;
  pdf?: string;
  note?: string;
}

const certificationsData: Certification[] = [
  {
    id: 1,
    title: 'Machine Learning with Python',
    issuer: 'IBM',
    year: 2025,
    icon: <Cpu size={20} />,
    color: 'from-blue-500/10 to-indigo-500/10 text-blue-400 border-blue-500/20 hover:border-blue-500/40',
    description: 'Mastered regression, classification, clustering algorithms, and scikit-learn pipeline deployments.',
    verifyUrl: 'https://coursera.org/verify/VP6LA8MJ7ATM',
    pdf: '/certs/ml-with-python.png',
  },
  {
    id: 2,
    title: 'Crash Course on Python',
    issuer: 'Google',
    year: 2025,
    icon: <Code2 size={20} />,
    color: 'from-green-500/10 to-emerald-500/10 text-emerald-400 border-green-500/20 hover:border-green-500/40',
    description: 'Acquired fundamental Python skills, learning programming structures, object-oriented concepts, and basic data structures.',
    verifyUrl: 'https://coursera.org/verify/552PZ8DBI8H8',
    pdf: '/certs/crash-course-python.png',
  },
  {
    id: 3,
    title: 'The Bits and Bytes of Computer Networking',
    issuer: 'Google',
    year: 2025,
    icon: <Globe size={20} />,
    color: 'from-accent-teal/10 to-sky-500/10 text-accent-teal border-accent-teal/20 hover:border-accent-teal/40',
    description: 'Acquired foundational knowledge on DNS systems, routing tables, and diagnostic internet tools.',
    verifyUrl: 'https://coursera.org/verify/M2CCR4U0TEE6',
    pdf: '/certs/bits-and-bytes.png',
  },
  {
    id: 4,
    title: 'Networking Basics',
    issuer: 'Cisco',
    year: 2024,
    icon: <Network size={20} />,
    color: 'from-accent-blue/10 to-cyan-500/10 text-accent-blue border-accent-blue/20 hover:border-accent-blue/40',
    description: 'Studied core routing protocols, IPv4/IPv6 addressing schemes, and standard TCP/IP network layers.',
    verifyUrl: null,
    pdf: '/certs/networking-basics.png',
  },
  {
    id: 5,
    title: 'Operating System Basics',
    issuer: 'Cisco',
    year: 2024,
    icon: <Cpu size={20} />,
    color: 'from-purple-500/10 to-pink-500/10 text-purple-400 border-purple-500/20 hover:border-purple-500/40',
    description: 'Learned process structures, thread coordination, virtual memory architectures, and file systems.',
    verifyUrl: null,
    pdf: '/certs/os-basics.png',
  },
  {
    id: 7,
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte (Forage)',
    year: 2026,
    icon: <FileBarChart size={20} />,
    color: 'from-accent-teal/10 to-emerald-500/10 text-accent-teal border-accent-teal/20 hover:border-accent-teal/40',
    description: 'Completed simulated project setups covering data cleaning, visual BI dashboards, and ML scoping.',
    verifyUrl: null,
    note: 'Verify Code: 695ded57c7c98e1044587daf',
    pdf: '/certs/deloitte-data-analytics.png',
  },
  {
    id: 8,
    title: 'Database Foundations',
    issuer: 'Oracle Academy',
    year: 2025,
    icon: <Database size={20} />,
    color: 'from-blue-500/10 to-sky-500/10 text-blue-400 border-blue-500/20 hover:border-blue-500/40',
    description: 'Studied relational database design, SQL syntax, schema creation, data normalizations, and transaction management.',
    verifyUrl: null,
    pdf: '/certs/database-foundations.png',
  },
];

export default function Certifications() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 15 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut' as const },
    },
  };

  return (
    <section id="certifications" className="py-24 relative overflow-hidden bg-bg-dark/50">
      {/* Glow Blur Circle */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 bg-accent-blue/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-5xl font-bold font-display text-white mb-4"
          >
            Certifications
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 w-20 bg-gradient-to-r from-accent-teal to-accent-blue rounded-full"
          />
        </div>

        {/* Badges Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 max-w-6xl mx-auto"
        >
          {certificationsData.map((cert) => (
            <motion.div
              key={cert.id}
              variants={cardVariants}
              whileHover={{ scale: 1.02 }}
              className={`bg-slate-900 border rounded-2xl p-4 md:p-5 flex flex-col justify-between transition-all duration-300 relative group bg-gradient-to-br ${cert.color}`}
            >
              <div>
                {/* Header Icon + Date */}
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2 rounded-xl bg-slate-950/80 border border-white/5 group-hover:scale-110 transition-transform duration-300">
                    {cert.icon}
                  </div>
                  <span className="text-[10px] font-mono font-bold tracking-widest bg-white/5 border border-white/10 px-2 py-0.5 rounded text-gray-400">
                    {cert.year}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-sm md:text-base font-bold text-white mb-1 group-hover:text-white transition-colors font-display">
                  {cert.title}
                </h3>

                {/* Issuer */}
                <p className="text-[10px] md:text-[11px] font-semibold text-gray-500 mb-2 uppercase tracking-wider">
                  Issued by {cert.issuer}
                </p>

                {/* Description */}
                <p className="text-gray-400 text-xs leading-relaxed mb-4">
                  {cert.description}
                </p>
              </div>

              {/* Note (if exists) */}
              {cert.note && (
                <div className="text-[10px] md:text-[11px] font-mono text-gray-400/80 bg-slate-950/60 px-2.5 py-1 rounded border border-white/5 inline-block mb-3 self-start">
                  {cert.note}
                </div>
              )}

              {/* Verify Link */}
              <div className="border-t border-white/5 pt-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  {cert.pdf && (
                    <a
                      href={cert.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-white/60 hover:text-white flex items-center gap-1 transition-colors duration-200 cursor-pointer"
                    >
                      <Award size={13} className="text-accent-teal" />
                      View Certificate
                    </a>
                  )}
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-white/60 hover:text-white flex items-center gap-1 transition-colors duration-200 cursor-pointer"
                    >
                      <Award size={13} className="text-accent-blue" />
                      Verify Online
                    </a>
                  )}
                </div>
                <ExternalLink size={13} className="text-gray-600 group-hover:text-white transition-colors" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
