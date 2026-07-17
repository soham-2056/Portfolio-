import { motion } from 'framer-motion';
import { BarChart3, Database, Code2, Award } from 'lucide-react';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const },
    },
  };

  const codeString = `const developer = {
  name: "Soham Gandhi",
  role: "Data Analytics & Full-Stack",
  university: "MIT ADT University",
  skills: ["Python", "Machine Learning", "Node.js", "SQL"],
  passionate: true,
  learningMode: "active"
};`;

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-bg-dark">
      {/* Decorative background shape */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 bg-accent-teal/5 rounded-full blur-3xl pointer-events-none" />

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
            About Me
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 w-20 bg-gradient-to-r from-accent-teal to-accent-blue rounded-full"
          />
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Premium Code Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: 'easeOut' as const }}
            className="lg:col-span-5 w-full"
          >
            <div className="relative group">
              {/* Outer Glow */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-accent-teal to-accent-blue rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-500" />
              
              {/* Card Container */}
              <div className="relative bg-slate-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                {/* Window Header */}
                <div className="bg-slate-950/80 px-4 py-3 border-b border-white/5 flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-[11px] font-mono text-gray-500 ml-2">soham.ts</span>
                </div>
                {/* Code Window */}
                <div className="p-6 font-mono text-sm text-gray-300 leading-relaxed overflow-x-auto">
                  <pre>
                    <code>
                      {codeString.split('\n').map((line, index) => (
                        <div key={index} className="table-row">
                          <span className="table-cell text-gray-600 pr-4 select-none text-right w-6">{index + 1}</span>
                          <span className="table-cell">
                            {line.includes('const') && (
                              <>
                                <span className="text-pink-500">const</span>{' '}
                                <span className="text-blue-400">developer</span>{' '}
                                <span className="text-pink-500">=</span>{' '}
                              </>
                            )}
                            {!line.includes('const') && line.includes(':') && (
                              <>
                                <span className="text-gray-400">{line.split(':')[0]}</span>:
                                <span className="text-yellow-300">{line.split(':')[1]}</span>
                              </>
                            )}
                            {!line.includes('const') && !line.includes(':') && line}
                          </span>
                        </div>
                      ))}
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio Details */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="lg:col-span-7 flex flex-col justify-center space-y-6"
          >
            <motion.h3
              variants={itemVariants}
              className="text-2xl md:text-3xl font-semibold text-white font-display"
            >
              Blending Data Insights with Backend Systems
            </motion.h3>

            <motion.p
              variants={itemVariants}
              className="text-gray-400 text-base md:text-lg leading-relaxed"
            >
              I am an aspiring Data Analytics professional and Full-Stack Developer currently in my third year of Computer Science studies. I specialize in extracting value from complex datasets and designing robust backend architectures.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-gray-400 text-base md:text-lg leading-relaxed"
            >
              With strong hands-on skills in Python, Data Analysis, and Machine Learning, paired with backend engineering capabilities in Node.js and Express.js, I bridge the gap between analytical insights and production-grade applications.
            </motion.p>

            {/* Micro-Features grid */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 gap-4 pt-4"
            >
              <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-accent-teal/20 transition-all duration-300">
                <div className="p-2 rounded-lg bg-accent-teal/10 text-accent-teal mt-0.5">
                  <BarChart3 size={18} />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">Data Analysis</h4>
                  <p className="text-xs text-gray-500">Python, NumPy, Pandas</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-accent-blue/20 transition-all duration-300">
                <div className="p-2 rounded-lg bg-accent-blue/10 text-accent-blue mt-0.5">
                  <Code2 size={18} />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">Backend Development</h4>
                  <p className="text-xs text-gray-500">Node.js, Express, REST APIs</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-accent-blue/20 transition-all duration-300">
                <div className="p-2 rounded-lg bg-accent-blue/10 text-accent-blue mt-0.5">
                  <Database size={18} />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">Databases</h4>
                  <p className="text-xs text-gray-500">MongoDB, SQL</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-accent-teal/20 transition-all duration-300">
                <div className="p-2 rounded-lg bg-accent-teal/10 text-accent-teal mt-0.5">
                  <Award size={18} />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">Academics</h4>
                  <p className="text-xs text-gray-500">8.99 CGPA B.Tech CS</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
