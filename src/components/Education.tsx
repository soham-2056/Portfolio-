import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

interface EducationItem {
  id: number;
  institution: string;
  degree: string;
  duration: string;
  location: string;
  grade?: string;
  details: string[];
}

const educationData: EducationItem[] = [
  {
    id: 1,
    institution: 'MIT Art Design and Technology University',
    degree: 'Bachelor of Technology in Computer Science',
    duration: 'Aug. 2024 – Present',
    location: 'Pune, Maharashtra',
    grade: 'CGPA: 8.99',
    details: [
      'Specializing in Data Analytics & Machine Learning.',
      'Active Management Team Member at Google Gemini Student Club.',
      'Focused coursework: Advanced Data Structures, Databases (SQL & MongoDB), ML algorithms, and Python programming.',
    ],
  },
  {
    id: 2,
    institution: 'Bhulka Vihar School',
    degree: 'Higher Secondary Education',
    duration: 'Aug. 2022 – May 2024',
    location: 'Surat, Gujarat',
    grade: '12th: 81%',
    details: [
      'Focused on Physics, Chemistry, and Mathematics.',
      'Strong foundational academic record in computer programming and math.',
    ],
  },
  {
    id: 3,
    institution: 'L P Savani Vidhyabhavan',
    degree: 'Primary Education',
    duration: '2010 – 2022',
    location: 'Surat, Gujarat',
    grade: 'SSC Board: 88%',
    details: [
      'Students appreciate the modern, tech-enabled classrooms and vast sporting facilities.',
      'Amenities like swimming pools, robotics labs, and dance/music studios give students diverse outlets to explore their talents beyond standard textbook learning.',
    ],
  },
];

export default function Education() {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-bg-dark/50">
      {/* Background blur blob */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent-blue/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center mb-20 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-5xl font-bold font-display text-white mb-4"
          >
            Education
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 w-20 bg-gradient-to-r from-accent-teal to-accent-blue rounded-full"
          />
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical timeline line SVG */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 pointer-events-none hidden md:block">
            <svg className="w-full h-full" overflow="visible">
              <motion.line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="url(#timeline-grad)"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 1.5, ease: 'easeInOut' as const }}
              />
              <defs>
                <linearGradient id="timeline-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#14b8a6" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Fallback Left Timeline Line for Mobile */}
          <div className="absolute left-4 md:hidden top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-teal to-accent-blue pointer-events-none" />

          {/* Education Entries */}
          <div className="space-y-16">
            {educationData.map((item, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={item.id}
                  className="flex flex-col md:flex-row relative items-start md:items-center"
                >
                  {/* Timeline Node / Icon */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                    className="absolute left-4 md:left-1/2 top-1.5 md:top-auto -translate-x-1/2 z-20 flex items-center justify-center w-9 h-9 rounded-full bg-slate-900 border-2 border-accent-teal text-accent-teal shadow-lg shadow-accent-teal/10 hover:border-accent-blue hover:text-accent-blue transition-colors duration-300"
                  >
                    <GraduationCap size={16} />
                  </motion.div>

                  {/* Left Spacer / Card Column */}
                  <div
                    className={`w-full md:w-1/2 pl-12 md:pl-0 md:pr-12 flex justify-start md:justify-end ${
                      isEven ? 'md:order-1' : 'md:order-2 md:pl-12 md:pr-0'
                    }`}
                  >
                    {/* Education Card */}
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 0.6, ease: 'easeOut' as const }}
                      className="w-full bg-slate-900 border border-white/10 rounded-2xl p-6 md:p-8 relative hover:border-white/20 transition-all duration-300 group hover:shadow-xl hover:shadow-accent-teal/5"
                    >
                      {/* Interactive hover glow */}
                      <div className="absolute -inset-px bg-gradient-to-r from-accent-teal/0 to-accent-blue/0 group-hover:from-accent-teal/10 group-hover:to-accent-blue/10 rounded-2xl transition-all duration-500 pointer-events-none" />

                      {/* Grade Badge */}
                      {item.grade && (
                        <div className="absolute top-6 right-6 inline-flex items-center gap-1 bg-accent-teal/10 text-accent-teal text-xs font-semibold px-2.5 py-1 rounded-full border border-accent-teal/20">
                          <Award size={12} />
                          {item.grade}
                        </div>
                      )}

                      {/* Degree Title */}
                      <h3 className="text-xl font-bold text-white font-display mb-2 pr-24 group-hover:text-accent-teal transition-colors">
                        {item.degree}
                      </h3>

                      {/* Institution */}
                      <h4 className="text-sm font-semibold text-accent-blue font-display mb-4">
                        {item.institution}
                      </h4>

                      {/* Meta Info */}
                      <div className="flex flex-wrap gap-y-2 gap-x-4 text-xs text-gray-500 mb-4 border-b border-white/5 pb-4">
                        <span className="flex items-center gap-1">
                          <Calendar size={13} />
                          {item.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin size={13} />
                          {item.location}
                        </span>
                      </div>

                      {/* Details Bullet Points */}
                      <ul className="space-y-2">
                        {item.details.map((detail, dIdx) => (
                          <li key={dIdx} className="text-gray-400 text-sm leading-relaxed flex items-start gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent-teal mt-2 shrink-0" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>

                  {/* Empty Right Column Spacer to balance layout on desktop */}
                  <div className={`hidden md:block w-1/2 ${isEven ? 'order-2' : 'order-1'}`} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
