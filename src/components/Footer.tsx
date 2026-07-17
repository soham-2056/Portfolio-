import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="bg-slate-950 border-t border-white/5 py-12 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Copyright */}
        <p className="text-gray-500 text-xs md:text-sm font-medium">
          &copy; {new Date().getFullYear()} Soham Gandhi. All rights reserved.
        </p>

        {/* Center: Social Links */}
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/soham-2056"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-accent-teal transition-colors duration-200"
            aria-label="GitHub"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/soham-gandhi-461a69326/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-accent-blue transition-colors duration-200"
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={18} />
          </a>
          <a
            href="mailto:gandhisoham73@gmail.com"
            className="text-gray-500 hover:text-accent-teal transition-colors duration-200"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
        </div>

        {/* Right: Back to top button */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-500 hover:text-white border border-white/10 hover:border-white/20 px-3.5 py-2 rounded-xl transition-all duration-300 group cursor-pointer focus:outline-none"
        >
          Back To Top{' '}
          <ArrowUp
            size={14}
            className="group-hover:-translate-y-0.5 transition-transform duration-300"
          />
        </button>
      </div>
    </footer>
  );
}
