import { useState } from 'react';
import {
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import { NAV_SECTIONS, PROFILE } from '../data/portfolioData';

interface SidebarProps {
  activeSection: string;
  onOpenResume: () => void;
}

export function Sidebar({ activeSection, onOpenResume }: SidebarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Mobile Compact Header (<= 15% mobile viewport height) */}
      <header className="lg:hidden sticky top-0 z-40 h-14 bg-[#2D6A6E] text-white border-b border-white/15 px-4 flex items-center justify-between gap-4">
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('overview');
          }}
          className="inline-flex items-center gap-2.5 font-display text-base font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          {!avatarError ? (
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              referrerPolicy="no-referrer"
              onError={() => setAvatarError(true)}
              className="w-8 h-8 rounded-full object-cover object-[50%_18%] border border-white/35 shrink-0"
            />
          ) : (
            <span className="w-8 h-8 rounded-full bg-white/15 border border-white/35 flex items-center justify-center text-xs font-semibold text-white shrink-0">
              SD
            </span>
          )}
          <span>{PROFILE.shortName}</span>
        </a>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="px-3 py-1.5 rounded-md bg-white text-[#1E4A4D] text-xs font-semibold hover:bg-[#E6F4F4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Resume
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="p-2 rounded-md text-white hover:bg-white/15 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-14 z-30 bg-[#2D6A6E] text-white border-b border-white/20 shadow-lg px-4 py-4">
          <nav aria-label="Mobile section navigation" className="flex flex-col gap-1">
            {NAV_SECTIONS.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(section.id);
                  }}
                  className={`px-3 py-2.5 rounded-lg text-sm transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-white text-[#1E4A4D] font-semibold'
                      : 'text-[#F0FAFA] hover:bg-white/15 font-medium'
                  }`}
                >
                  {section.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-4 pt-4 border-t border-white/20 flex items-center gap-4 text-sm text-[#F0FAFA]">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Email</span>
            </a>
          </div>
        </div>
      )}

      {/* Desktop Fixed Left Sidebar (#2D6A6E) */}
      <aside className="hidden lg:flex lg:flex-col lg:justify-between lg:w-[276px] lg:shrink-0 lg:sticky lg:top-0 lg:h-screen bg-[#2D6A6E] text-white px-6 py-8 border-r border-[#24565A]">
        <div>
          {/* Identity Block */}
          <div className="pb-6 border-b border-white/20">
            <div className="mb-4">
              {!avatarError ? (
                <img
                  src={PROFILE.avatarUrl}
                  alt={`${PROFILE.name} profile photo`}
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarError(true)}
                  className="w-16 h-16 rounded-full object-cover object-[50%_18%] border-2 border-white/40 shadow-sm"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-white/15 border-2 border-white/40 flex items-center justify-center font-display text-lg font-bold text-white">
                  SD
                </div>
              )}
            </div>
            <a
              href="#overview"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('overview');
              }}
              className="block font-display text-xl font-bold tracking-tight text-white leading-snug"
            >
              {PROFILE.name}
            </a>
            <p className="mt-1.5 text-sm font-medium text-[#E4F3F3] leading-snug">
              {PROFILE.sidebarRole}
            </p>
            <p className="mt-2.5 text-xs text-[#D0E8E9] leading-relaxed">
              {PROFILE.location} · {PROFILE.cgpa}
            </p>
          </div>

          {/* Section Navigation Links */}
          <nav aria-label="Primary section navigation" className="mt-6 flex flex-col gap-1">
            {NAV_SECTIONS.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(section.id);
                  }}
                  className={`px-3.5 py-2.5 rounded-lg text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    isActive
                      ? 'bg-white text-[#1B4649] font-semibold shadow-xs'
                      : 'text-[#F2FAFA] hover:bg-white/14 hover:text-white font-medium'
                  }`}
                >
                  {section.label}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Bottom Action & Direct Links */}
        <div className="pt-6 border-t border-white/20 space-y-4">
          <button
            type="button"
            onClick={onOpenResume}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white text-[#1B4649] text-sm font-semibold hover:bg-[#E7F5F5] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>Download Resume</span>
          </button>

          <div className="flex items-center justify-between text-xs font-medium text-[#E6F4F4]">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors py-1"
            >
              <Linkedin className="w-4 h-4 shrink-0" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors py-1"
            >
              <Github className="w-4 h-4 shrink-0" />
              <span>GitHub</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send email"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors py-1"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
