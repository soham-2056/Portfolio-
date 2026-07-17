import { motion } from 'framer-motion';
import { ExternalLink, Code2 } from 'lucide-react';
import { GithubIcon } from './BrandIcons';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tech: string[];
  github: string;
  live: string;
}

const projectsData: Project[] = [
  {
    id: 1,
    title: 'Migrant Worker Support System',
    description: 'A dedicated platform assisting migrant workers with localized resource mapping, document storage, and multi-lingual help desk integrations.',
    image: '/projects/migrant_worker.png',
    tech: ['React', 'Firebase', 'OpenStreetMap API', 'Python'],
    github: 'https://github.com/soham-2056',
    live: 'https://migrant-worker-health-portal-protot.vercel.app/',
  },
  {
    id: 3,
    title: 'CareerHub Career Platform',
    description: 'A comprehensive career management platform providing job application workflows, resume uploads, and interview trackers with notification schedulers.',
    image: '/projects/career_hub.png',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB Atlas', 'JWT'],
    github: 'https://github.com/soham-2056',
    live: 'https://career-hub-neon-alpha.vercel.app/',
  },
];


export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const },
    },
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-bg-dark/50">
      {/* Decorative Blur Blob */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-accent-teal/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl pointer-events-none" />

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
            Featured Projects
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 w-20 bg-gradient-to-r from-accent-teal to-accent-blue rounded-full"
          />
        </div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-6xl mx-auto"
        >
          {projectsData.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="bg-slate-900 border border-white/10 rounded-2xl overflow-hidden group flex flex-col justify-between hover:border-white/20 transition-all duration-300 shadow-xl"
            >
              {/* Project Image Panel */}
              <div className="relative aspect-video overflow-hidden bg-slate-950">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Overlay with links */}
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-slate-900/90 text-white hover:text-accent-teal border border-white/10 hover:scale-110 transition-all shadow-lg"
                    title="View Source Code"
                  >
                    <GithubIcon size={20} />
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-slate-900/90 text-white hover:text-accent-blue hover:scale-110 transition-all shadow-lg"
                    title="View Live Site"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              {/* Project Info Panel */}
              <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                <div>
                  {/* Title & Icon */}
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-accent-teal transition-colors font-display">
                      {project.title}
                    </h3>
                    <Code2 size={20} className="text-gray-600 shrink-0 mt-1" />
                  </div>

                  {/* Description */}
                  <p className="text-gray-400 text-sm md:text-[15px] leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                {/* Tech Tags */}
                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((techItem, index) => (
                      <span
                        key={index}
                        className="text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full bg-white/5 text-gray-300 border border-white/5"
                      >
                        {techItem}
                      </span>
                    ))}
                  </div>

                  {/* Action links footer inside card */}
                  <div className="flex items-center justify-between border-t border-white/5 pt-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-accent-teal hover:text-white flex items-center gap-1.5 transition-colors duration-300"
                    >
                      <GithubIcon size={14} /> Repository
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-accent-blue hover:text-white flex items-center gap-1.5 transition-colors duration-300"
                    >
                      Live Demo <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
