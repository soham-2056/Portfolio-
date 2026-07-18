import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Calendar, Users, Building2, ZoomIn, X, ChevronRight } from 'lucide-react';

interface Achievement {
  id: string;
  title: string;
  subtitle: string;
  organization: string;
  date: string;
  team: string;
  image: string;
  tags: string[];
  description: string;
  details: string[];
}

const achievementsData: Achievement[] = [
  {
    id: 'sih-2025',
    title: 'Internal Smart India Hackathon 2025',
    subtitle: 'Certificate of Participation',
    organization: 'MIT-ADT University, Pune in association with MoE\'s Innovation Cell & AICTE',
    date: 'September 15th & 16th, 2025',
    team: 'Vehomatrix',
    image: '/certs/sih.png',
    tags: ['Hackathon', 'Team Collaboration', 'Rapid Prototyping', 'Problem Solving'],
    description: 'Participated in the Internal rounds of Smart India Hackathon (SIH) 2025, one of India\'s largest national level hackathons. Teamed up as "Vehomatrix" to design and pitch software solutions addressing critical real-world problem statements.',
    details: [
      'Represented team Vehomatrix at MIT-ADT University, Pune.',
      'Designed and presented an innovative solution under the guidelines of MoE\'s Innovation Cell.',
      'Collaborated in a fast-paced environment to build a working software prototype within 36 hours.',
      'Acquired experience in system architecture, database planning, and client pitch preparation.'
    ]
  }
];

export default function Achievements() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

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

  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-bg-dark">
      {/* Decorative Glow Blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent-teal/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl pointer-events-none" />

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
            Awards & Achievements
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 w-20 bg-gradient-to-r from-accent-teal to-accent-blue rounded-full"
          />
        </div>

        {/* Achievements List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-12 max-w-6xl mx-auto"
        >
          {achievementsData.map((achievement) => (
            <motion.div
              key={achievement.id}
              variants={itemVariants}
              className="bg-slate-900/40 backdrop-blur-sm border border-white/5 hover:border-white/10 transition-colors duration-300 rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden group"
            >
              {/* Corner accent glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-accent-teal/10 to-transparent blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                
                {/* Left: Certificate Preview Card */}
                <div className="lg:col-span-5 flex justify-center">
                  <div 
                    onClick={() => setSelectedImage(achievement.image)}
                    className="relative cursor-zoom-in rounded-2xl overflow-hidden border border-white/10 bg-slate-950 group-hover:border-accent-teal/40 transition-colors duration-300 shadow-xl max-w-md w-full aspect-[4/3] flex items-center justify-center group/img"
                  >
                    <img 
                      src={achievement.image} 
                      alt={achievement.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-102"
                    />
                    {/* Hover Zoom overlay */}
                    <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2">
                      <div className="p-3 rounded-full bg-accent-teal/20 text-accent-teal border border-accent-teal/30 scale-90 group-hover/img:scale-100 transition-transform duration-300">
                        <ZoomIn size={24} />
                      </div>
                      <span className="text-xs font-semibold text-white tracking-wider uppercase">View Full Certificate</span>
                    </div>
                  </div>
                </div>

                {/* Right: Achievement Information */}
                <div className="lg:col-span-7 flex flex-col space-y-5">
                  <div>
                    {/* Badge */}
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-accent-teal/10 text-accent-teal border border-accent-teal/20 mb-3">
                      <Trophy size={12} /> Hackathon Success
                    </span>
                    
                    <h3 className="text-xl md:text-2xl font-bold text-white font-display tracking-tight leading-tight">
                      {achievement.title}
                    </h3>
                    <p className="text-sm md:text-base font-semibold text-gray-400 mt-1">
                      {achievement.subtitle}
                    </p>
                  </div>

                  {/* Metadata Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 border-y border-white/5 py-4 my-2">
                    <div className="flex items-center gap-3 text-gray-300">
                      <Building2 size={16} className="text-accent-teal shrink-0" />
                      <span className="text-xs md:text-sm font-medium line-clamp-1">{achievement.organization}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-300">
                      <Calendar size={16} className="text-accent-blue shrink-0" />
                      <span className="text-xs md:text-sm font-medium">{achievement.date}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-300">
                      <Users size={16} className="text-accent-teal shrink-0" />
                      <span className="text-xs md:text-sm font-medium">Team: <strong className="text-white font-semibold">{achievement.team}</strong></span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-400 text-sm md:text-[15px] leading-relaxed">
                    {achievement.description}
                  </p>

                  {/* Key Contributions / Learnings */}
                  <div className="space-y-2">
                    <h4 className="text-xs md:text-sm font-bold text-white uppercase tracking-wider">Key Takeaways</h4>
                    <ul className="space-y-1.5">
                      {achievement.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs md:text-sm text-gray-400">
                          <ChevronRight size={14} className="text-accent-teal shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {achievement.tags.map((tag, idx) => (
                      <span 
                        key={idx} 
                        className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-white/5 text-gray-400 border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md cursor-zoom-out"
          >
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/10 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative max-w-5xl w-full max-h-[85vh] rounded-2xl overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImage} 
                alt="Enlarged achievement certificate" 
                className="w-full h-full object-contain max-h-[85vh]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
