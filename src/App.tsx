/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  ABOUT_NARRATIVE,
  ANALYTICAL_STRENGTHS,
  CERTIFICATIONS,
  CORE_COMPETENCIES,
  EDUCATION,
  HERO_METRICS,
  INTERESTS,
  KL_EXPERIENCE,
  LANGUAGES,
  NAV_SECTIONS,
  PROFILE,
  STEPUP_EXPERIENCE,
  TECHNICAL_SKILLS,
} from './data/portfolioData';
import { ResumeModal } from './components/ResumeModal';
import { Sidebar } from './components/Sidebar';

type SkillFilter = 'All' | 'Data & BI' | 'Development' | 'Tools & CAD';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [skillFilter, setSkillFilter] = useState<SkillFilter>('All');
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [heroAvatarError, setHeroAvatarError] = useState(false);

  useEffect(() => {
    const sectionIds = NAV_SECTIONS.map((s) => s.id);
    const observers: IntersectionObserver[] = [];

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      }
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-25% 0px -60% 0px',
      threshold: 0.05,
    });

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    observers.push(observer);

    return () => {
      for (const obs of observers) obs.disconnect();
    };
  }, []);

  const filteredSkills = useMemo(() => {
    if (skillFilter === 'All') return TECHNICAL_SKILLS;
    return TECHNICAL_SKILLS.filter((s) => s.category === skillFilter);
  }, [skillFilter]);

  const featuredCert = useMemo(
    () => CERTIFICATIONS.find((c) => c.featured) ?? CERTIFICATIONS[0],
    []
  );
  const otherCerts = useMemo(
    () => CERTIFICATIONS.filter((c) => !c.featured),
    []
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback if clipboard permission is unavailable
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col lg:flex-row">
      <Sidebar
        activeSection={activeSection}
        onOpenResume={() => setResumeModalOpen(true)}
      />

      <main className="flex-1 min-w-0 bg-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14 space-y-16">
          {/* 1. HERO / PROFILE HEADER */}
          <section id="overview" className="scroll-mt-20 lg:scroll-mt-10">
            <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-8">
              <div className="flex-1 min-w-0">
                <p className="text-xs sm:text-sm font-medium text-[#2D6A6E]">
                  {PROFILE.location} · {PROFILE.cgpa} · {PROFILE.honors}
                </p>

                <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1] max-w-2xl [text-wrap:balance]">
                  {PROFILE.name}
                </h1>

                <p className="mt-3 text-lg sm:text-xl font-medium text-slate-700">
                  {PROFILE.role}
                </p>

                <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-2xl">
                  {PROFILE.tagline}
                </p>

                {/* Primary CTAs & Direct Links */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#experience"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2D6A6E] text-white text-sm font-semibold hover:bg-[#235458] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Explore My Work</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Get in Touch</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setResumeModalOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-[#F8FAFC] text-slate-700 text-sm font-medium hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-[#2D6A6E]" />
                    <span>Download Resume</span>
                  </button>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#2D6A6E] transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-[#2D6A6E]" />
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#2D6A6E] transition-colors"
                  >
                    <Github className="w-4 h-4 text-[#2D6A6E]" />
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#2D6A6E] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#2D6A6E]" />
                    <span>{PROFILE.email}</span>
                  </a>
                </div>
              </div>

              {/* Profile Photo Card */}
              <div className="shrink-0 self-start md:self-center">
                <div className="w-44 sm:w-52 md:w-56 aspect-square rounded-2xl overflow-hidden border border-slate-200 bg-[#F8FAFC] shadow-xs">
                  {!heroAvatarError ? (
                    <img
                      src={PROFILE.avatarUrl}
                      alt={`${PROFILE.name} — Data Analyst`}
                      referrerPolicy="no-referrer"
                      onError={() => setHeroAvatarError(true)}
                      className="w-full h-full object-cover object-[50%_16%]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-[#F0F7F7] text-[#2D6A6E] p-4 text-center">
                      <span className="font-display text-3xl font-bold">SD</span>
                      <span className="mt-1 text-xs font-medium">{PROFILE.name}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 3-Metric Quantitative Strip Below Hero */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-slate-200">
              {HERO_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-5 py-4"
                >
                  <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {metric.label}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">{metric.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 2. ABOUT & CORE COMPETENCIES */}
          <section
            id="about"
            className="scroll-mt-20 lg:scroll-mt-10 pt-10 border-t border-slate-200"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                About &amp; Core Competencies
              </h2>
              <span className="text-xs font-medium text-slate-500">
                Leadership · Analytical Execution · Campus Impact
              </span>
            </div>

            {/* Bio Narrative */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {ABOUT_NARRATIVE.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-6"
                >
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Core Competencies 3-Column Grid */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {CORE_COMPETENCIES.map((comp) => (
                <div
                  key={comp.title}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5"
                >
                  <h3 className="font-display text-sm font-semibold text-[#2D6A6E]">
                    {comp.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {comp.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Interests */}
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
              <span className="font-semibold text-slate-900">Personal Interests:</span>
              <span>{INTERESTS.join(' · ')}</span>
            </div>
          </section>

          {/* 3. EXPERIENCE */}
          <section
            id="experience"
            className="scroll-mt-20 lg:scroll-mt-10 pt-10 border-t border-slate-200"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Experience
              </h2>
              <span className="text-xs font-medium text-slate-500">
                Data Analytics Internship &amp; University Leadership
              </span>
            </div>

            <div className="mt-6 space-y-8">
              {/* Featured Role: StepUp Data Analyst Intern */}
              <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#2D6A6E]">
                      {STEPUP_EXPERIENCE.featuredLabel}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-slate-900">
                      {STEPUP_EXPERIENCE.role} — {STEPUP_EXPERIENCE.company}
                    </h3>
                  </div>
                  <p className="text-xs font-mono text-slate-600 tabular-nums">
                    {STEPUP_EXPERIENCE.metrics.join(' · ')}
                  </p>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm text-slate-600 leading-relaxed list-disc pl-5">
                  {STEPUP_EXPERIENCE.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>

              {/* Second Role: Student Leader & Event Coordinator */}
              <article className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Campus Leadership &amp; Mentorship
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-slate-900">
                    {KL_EXPERIENCE.role} — {KL_EXPERIENCE.organization}
                  </h3>
                </div>

                <ul className="mt-4 space-y-2.5 text-sm text-slate-600 leading-relaxed list-disc pl-5">
                  {KL_EXPERIENCE.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            </div>
          </section>

          {/* 4. SKILLS & LANGUAGES */}
          <section
            id="skills"
            className="scroll-mt-20 lg:scroll-mt-10 pt-10 border-t border-slate-200"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                  Skills &amp; Languages
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Technical stack, analytical strengths, and spoken language proficiency
                </p>
              </div>

              {/* Functional Category Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter technical skills by category"
                className="inline-flex items-center gap-1 p-1 bg-[#F8FAFC] border border-slate-200 rounded-lg self-start"
              >
                {(['All', 'Data & BI', 'Development', 'Tools & CAD'] as const).map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={skillFilter === cat}
                      onClick={() => setSkillFilter(cat)}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        skillFilter === cat
                          ? 'bg-[#2D6A6E] text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Programming & Software Stack */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-3.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-sm font-semibold text-slate-900">
                      {skill.name}
                    </h3>
                    <span className="text-[11px] font-medium text-[#2D6A6E]">
                      {skill.category}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                    {skill.context}
                  </p>
                </div>
              ))}
            </div>

            {/* Professional Strengths & Languages Split */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Analytical & Professional Strengths */}
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
                <h3 className="font-display text-base font-semibold text-slate-900">
                  Professional &amp; Analytical Strengths
                </h3>
                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-slate-700">
                  {ANALYTICAL_STRENGTHS.map((strength, idx) => (
                    <li key={strength} className="flex items-baseline gap-2">
                      <span className="font-mono text-xs text-[#2D6A6E] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Languages Proficiency */}
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h3 className="font-display text-base font-semibold text-slate-900">
                  Languages
                </h3>
                <div className="mt-4 space-y-3.5">
                  {LANGUAGES.map((lang) => (
                    <div key={lang.name}>
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-semibold text-slate-900">{lang.name}</span>
                        <span className="text-xs text-slate-600 font-mono tabular-nums">
                          {lang.levelLabel} ({lang.score}/{lang.maxScore})
                        </span>
                      </div>
                      <div
                        className="mt-1.5 grid grid-cols-5 gap-1.5"
                        aria-label={`${lang.name} proficiency ${lang.score} out of ${lang.maxScore}`}
                      >
                        {Array.from({ length: lang.maxScore }).map((_, i) => (
                          <div
                            key={i}
                            className={`h-1.5 rounded-full ${
                              i < lang.score ? 'bg-[#2D6A6E]' : 'bg-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 5. EDUCATION */}
          <section
            id="education"
            className="scroll-mt-20 lg:scroll-mt-10 pt-10 border-t border-slate-200"
          >
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Education
            </h2>

            <div className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-lg bg-white border border-slate-200 text-[#2D6A6E] shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                      {EDUCATION.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-700">
                      {EDUCATION.institution}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">{EDUCATION.timeline}</p>
                  </div>
                </div>

                <div className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 sm:text-right shrink-0">
                  <p className="text-[11px] font-medium text-slate-500">
                    Academic Performance
                  </p>
                  <p className="font-mono text-lg font-bold text-[#2D6A6E] tabular-nums">
                    {EDUCATION.cgpa}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap items-center gap-x-2 text-sm text-slate-700">
                <span className="font-semibold text-slate-900">Extracurriculars:</span>
                <span>{EDUCATION.extracurricular}</span>
              </div>
            </div>
          </section>

          {/* 6. CERTIFICATIONS & ACCOMPLISHMENTS */}
          <section
            id="certifications"
            className="scroll-mt-20 lg:scroll-mt-10 pt-10 border-t border-slate-200"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Certifications &amp; Accomplishments
              </h2>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                10 Verified Credentials
              </span>
            </div>

            {/* Highlighted Certification */}
            <div className="mt-6 rounded-xl border border-[#2D6A6E]/30 bg-[#F0F7F7] p-6">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-[#2D6A6E] text-white shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#2D6A6E]">
                    Highlighted Certification · {featuredCert.issuer}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
                    {featuredCert.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{featuredCert.focus}</p>
                </div>
              </div>
            </div>

            {/* Remaining 9 Certifications Grid */}
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
              {otherCerts.map((cert) => (
                <div
                  key={cert.id}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-3.5 flex items-start gap-3"
                >
                  <span className="font-mono text-xs font-semibold text-[#2D6A6E] tabular-nums pt-0.5">
                    {String(cert.id).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-slate-900 leading-snug">
                      {cert.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {cert.issuer} · {cert.focus}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 7. CONTACT & FOOTER */}
          <section
            id="contact"
            className="scroll-mt-20 lg:scroll-mt-10 pt-10 border-t border-slate-200 space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                  Get in Touch
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-xl">
                  Open to Data Analyst internships, analytics projects, and collaborative
                  engineering opportunities.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#2D6A6E]">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:underline"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>{PROFILE.linkedinLabel}</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:underline"
                >
                  <Github className="w-4 h-4" />
                  <span>{PROFILE.githubLabel}</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-3.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2.5 text-slate-800 hover:text-[#2D6A6E] font-medium min-w-0"
                >
                  <Mail className="w-4 h-4 text-[#2D6A6E] shrink-0" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#2D6A6E]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-3.5 text-slate-800 hover:text-[#2D6A6E] font-medium font-mono tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#2D6A6E] shrink-0" />
                <span>{PROFILE.phone}</span>
              </a>

              <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-3.5 text-slate-700">
                <MapPin className="w-4 h-4 text-[#2D6A6E] shrink-0" />
                <span>{PROFILE.fullAddress}</span>
              </div>
            </div>
          </section>

          {/* FOOTER */}
          <footer className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500">
            <p>© 2026 Sriram Supreeth Divi. Built with React &amp; Tailwind CSS.</p>
            <p>{PROFILE.location}</p>
          </footer>
        </div>
      </main>

      <ResumeModal open={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </div>
  );
}
