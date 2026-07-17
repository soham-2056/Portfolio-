import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, Users, ArrowUpRight } from 'lucide-react';

interface ExperienceItem {
  id: number;
  role: string;
  organization: string;
  duration: string;
  type: 'internship' | 'leadership';
  icon: ReactNode;
  highlights: string[];
}

const experiences: ExperienceItem[] = [
  {
    id: 1,
    role: 'Backend Developer Intern',
    organization: 'Triveni Global Software Service LLP',
    duration: 'June 2026 – July 2026',
    type: 'internship',
    icon: <Briefcase size={20} />,
    highlights: [
      'Developed and maintained backend functionalities using Node.js and Express.js for web applications.',
      'Designed and managed databases using MongoDB / MySQL, ensuring efficient data handling and storage.',
      'Built and tested RESTful APIs for user authentication, data processing, and application features.',
      'Implemented secure authentication using JWT and password encryption.',
      'Collaborated with team members to improve backend performance and application scalability.',
      'Gained hands-on experience in real-world development practices, debugging, and deployment.',
    ],
  },
  {
    id: 2,
    role: 'Management Team Member',
    organization: 'Google Gemini Student Club (GGSC), MIT ADT — Loni Kalbhor, Pune',
    duration: 'June 2025 – Present',
    type: 'leadership',
    icon: <Users size={20} />,
    highlights: [
      'Coordinated and managed technical and non-technical events, ensuring smooth execution and high participant engagement.',
      'Led event planning, logistics, and team collaboration for workshops and seminars focused on emerging technologies.',
      'Handled promotions and outreach activities, increasing student participation and community visibility.',
      'Collaborated with cross-functional teams to streamline operations and improve overall event efficiency.',
    ],
  },
];

export default function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const },
    },
  };

  const listVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-bg-dark">
      {/* Decorative background shape */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl pointer-events-none" />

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
            Experience
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 w-20 bg-gradient-to-r from-accent-teal to-accent-blue rounded-full"
          />
        </div>

        {/* Experience List Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto items-stretch"
        >
          {experiences.map((exp) => (
            <motion.div
              key={exp.id}
              variants={cardVariants}
              className="bg-slate-900 border border-white/10 rounded-2xl p-6 md:p-8 relative hover:border-white/20 transition-all duration-300 group hover:shadow-2xl hover:shadow-accent-blue/5 flex flex-col justify-between h-full"
            >
              {/* Glow backdrop indicator */}
              <div className="absolute -inset-px bg-gradient-to-r from-accent-teal/0 to-accent-blue/0 group-hover:from-accent-teal/5 group-hover:to-accent-blue/5 rounded-2xl transition-all duration-500 pointer-events-none" />

              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-slate-950 border border-white/5 text-accent-blue group-hover:text-accent-teal transition-colors duration-300">
                      {exp.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white font-display group-hover:text-accent-teal transition-colors">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-semibold text-gray-400 mt-0.5">
                        {exp.organization}
                      </p>
                    </div>
                  </div>
                  {/* Badge */}
                  <span className={`text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full border ${
                    exp.type === 'internship'
                      ? 'bg-accent-teal/10 text-accent-teal border-accent-teal/20'
                      : 'bg-accent-blue/10 text-accent-blue border-accent-blue/20'
                  }`}>
                    {exp.type}
                  </span>
                </div>

                {/* Duration */}
                <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-6 font-medium">
                  <Calendar size={13} />
                  <span>{exp.duration}</span>
                </div>

                {/* Staggered Highlights */}
                <motion.ul
                  variants={listVariants}
                  className="space-y-3.5"
                >
                  {exp.highlights.map((highlight, index) => (
                    <motion.li
                      key={index}
                      variants={itemVariants}
                      className="text-gray-400 text-sm md:text-[15px] leading-relaxed flex items-start gap-3"
                    >
                      <span className="h-2 w-2 rounded-full bg-accent-teal shrink-0 mt-2 group-hover:bg-accent-blue transition-colors duration-300" />
                      <span>{highlight}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>

              {/* Decorative action bottom right */}
              <div className="flex justify-end mt-8 border-t border-white/5 pt-4 text-xs font-semibold text-gray-500 group-hover:text-white transition-colors duration-300 items-center gap-1">
                Details & Scope <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
