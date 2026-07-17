import { motion } from 'framer-motion';
import { Code, Server, Laptop, BarChart2 } from 'lucide-react';

interface Skill {
  name: string;
  level: number; // percentage
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
}

const skillsData: SkillCategory[] = [
  {
    title: 'Languages',
    icon: <Code size={20} className="text-accent-teal" />,
    skills: [
      { name: 'JavaScript', level: 55 },
      { name: 'Python', level: 60 },
      { name: 'C/C++', level: 50 },
      { name: 'SQL', level: 55 },
    ],
  },
  {
    title: 'Frontend',
    icon: <Laptop size={20} className="text-accent-teal" />,
    skills: [
      { name: 'JavaScript', level: 55 },
      { name: 'HTML', level: 60 },
      { name: 'CSS', level: 50 },
      { name: 'React.js', level: 55 },
    ],
  },
  {
    title: 'Backend',
    icon: <Server size={20} className="text-accent-blue" />,
    skills: [
      { name: 'Node.js', level: 55 },
      { name: 'Express.js', level: 60 },
      { name: 'MongoDB', level: 85 },
      { name: 'MySQL', level: 80 },
    ],
  },
  {
    title: 'Python Libraries',
    icon: <BarChart2 size={20} className="text-accent-teal" />,
    skills: [
      { name: 'NumPy', level: 35 },
      { name: 'Pandas', level: 40 },
      { name: 'Matplotlib', level: 30 },
    ],
  },
];

const toolsAndLibraries = ['Git', 'GitHub', 'VS Code', 'SSMS'];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' as const },
    },
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-bg-dark">
      {/* Background shape */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-accent-teal/5 rounded-full blur-3xl pointer-events-none" />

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
            Skills & Expertise
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 w-20 bg-gradient-to-r from-accent-teal to-accent-blue rounded-full"
          />
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-7xl mx-auto"
        >
          {skillsData.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              variants={cardVariants}
              className="bg-slate-900 border border-white/10 rounded-2xl p-6 relative hover:border-white/20 transition-all duration-300 group hover:shadow-xl hover:shadow-accent-teal/5 flex flex-col justify-between"
            >
              {/* Outer light glow */}
              <div className="absolute -inset-px bg-gradient-to-r from-accent-teal/0 to-accent-blue/0 group-hover:from-accent-teal/5 group-hover:to-accent-blue/5 rounded-2xl transition-all duration-500 pointer-events-none" />

              <div>
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-white/5 group-hover:scale-110 transition-transform duration-300">
                    {category.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white font-display">
                    {category.title}
                  </h3>
                </div>

                {/* Skills Progress List */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIdx) => (
                    <div key={skillIdx} className="space-y-1.5">
                      {/* Skill Info */}
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-gray-400 group-hover:text-white transition-colors duration-300">
                          {skill.name}
                        </span>
                        <span className="text-accent-teal font-mono">
                          {skill.level}%
                        </span>
                      </div>

                      {/* Progress Bar Track */}
                      <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden border border-white/5">
                        {/* Animated Progress Bar Fill */}
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut' as const, delay: 0.1 }}
                          className={`h-full rounded-full bg-gradient-to-r ${
                            catIdx % 2 === 0
                              ? 'from-accent-teal to-teal-400'
                              : 'from-accent-blue to-blue-400'
                          }`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Tools & Libraries Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 max-w-6xl mx-auto bg-slate-900 border border-white/10 rounded-2xl p-6 relative hover:border-white/20 transition-all duration-300 group hover:shadow-xl hover:shadow-accent-teal/5"
        >
          <div className="absolute -inset-px bg-gradient-to-r from-accent-teal/0 to-accent-blue/0 group-hover:from-accent-teal/5 group-hover:to-accent-blue/5 rounded-2xl transition-all duration-500 pointer-events-none" />
          <h4 className="text-sm font-semibold text-accent-teal uppercase tracking-widest text-center mb-6">
            Tools & Libraries
          </h4>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {toolsAndLibraries.map((tool, idx) => (
              <span
                key={idx}
                className="text-xs font-mono font-medium px-4 py-2.5 rounded-xl bg-slate-950/80 border border-white/10 text-gray-300 hover:text-white hover:border-accent-teal/40 hover:scale-105 transition-all duration-300 shadow-md cursor-default"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
