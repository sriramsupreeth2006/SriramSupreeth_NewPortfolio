import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  ABOUT_NARRATIVE,
  ANALYTICAL_STRENGTHS,
  CERTIFICATIONS,
  EDUCATION,
  KL_EXPERIENCE,
  LANGUAGES,
  PROFILE,
  STEPUP_EXPERIENCE,
  TECHNICAL_SKILLS,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadTxt = () => {
    const lines = [
      `${PROFILE.name.toUpperCase()}`,
      `${PROFILE.role}`,
      `${PROFILE.fullAddress} | ${PROFILE.phone} | ${PROFILE.email}`,
      `LinkedIn: ${PROFILE.linkedin} | GitHub: ${PROFILE.github}`,
      '',
      'SUMMARY',
      ...ABOUT_NARRATIVE.map((n) => `- ${n.title}: ${n.body}`),
      '',
      'EDUCATION',
      `${EDUCATION.degree} — ${EDUCATION.institution}`,
      `${EDUCATION.timeline} | ${EDUCATION.cgpa}`,
      `Extracurricular: ${EDUCATION.extracurricular}`,
      '',
      'EXPERIENCE',
      `${STEPUP_EXPERIENCE.role} — ${STEPUP_EXPERIENCE.company}`,
      ...STEPUP_EXPERIENCE.bullets.map((b) => `* ${b}`),
      '',
      `${KL_EXPERIENCE.role} — ${KL_EXPERIENCE.organization}`,
      ...KL_EXPERIENCE.bullets.map((b) => `* ${b}`),
      '',
      'TECHNICAL SKILLS & STRENGTHS',
      `Stack: ${TECHNICAL_SKILLS.map((s) => s.name).join(', ')}`,
      `Strengths: ${ANALYTICAL_STRENGTHS.join(', ')}`,
      `Languages: ${LANGUAGES.map((l) => `${l.name} (${l.levelLabel} ${l.score}/5)`).join(', ')}`,
      '',
      'CERTIFICATIONS & ACCOMPLISHMENTS',
      ...CERTIFICATIONS.map((c) => `${c.id}. ${c.title} — ${c.issuer}`),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Sriram_Supreeth_Divi_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <h3 id="resume-modal-title" className="font-display text-lg font-bold text-slate-900">
              Resume — {PROFILE.name}
            </h3>
            <p className="text-xs text-slate-500">
              {PROFILE.cgpa} · {PROFILE.honors} · {PROFILE.location}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDownloadTxt}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2D6A6E] text-white text-xs font-semibold hover:bg-[#235458] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download (.txt)</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs font-medium hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6 text-sm text-slate-700">
          <div className="border-b border-slate-200 pb-4">
            <h4 className="font-display text-xl font-bold text-slate-900">{PROFILE.name}</h4>
            <p className="text-slate-600 font-medium mt-0.5">{PROFILE.role}</p>
            <p className="text-xs text-slate-500 mt-1.5">
              {PROFILE.fullAddress} · {PROFILE.phone} · {PROFILE.email}
            </p>
          </div>

          <div>
            <h5 className="text-xs font-semibold text-[#2D6A6E] mb-2">Education</h5>
            <p className="font-semibold text-slate-900">{EDUCATION.degree}</p>
            <p className="text-xs text-slate-600 mt-0.5">
              {EDUCATION.institution} · {EDUCATION.timeline} · {EDUCATION.cgpa}
            </p>
            <p className="text-xs text-slate-500 mt-1">{EDUCATION.extracurricular}</p>
          </div>

          <div>
            <h5 className="text-xs font-semibold text-[#2D6A6E] mb-2">Experience</h5>
            <div className="space-y-4">
              <div>
                <p className="font-semibold text-slate-900">
                  {STEPUP_EXPERIENCE.role} — {STEPUP_EXPERIENCE.company}
                </p>
                <ul className="mt-1.5 list-disc pl-5 space-y-1 text-xs text-slate-600">
                  {STEPUP_EXPERIENCE.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-semibold text-slate-900">
                  {KL_EXPERIENCE.role} — {KL_EXPERIENCE.organization}
                </p>
                <ul className="mt-1.5 list-disc pl-5 space-y-1 text-xs text-slate-600">
                  {KL_EXPERIENCE.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
            <div>
              <h5 className="text-xs font-semibold text-[#2D6A6E] mb-1.5">Technical Stack</h5>
              <p className="text-xs text-slate-600 leading-relaxed">
                {TECHNICAL_SKILLS.map((s) => s.name).join(' · ')}
              </p>
            </div>
            <div>
              <h5 className="text-xs font-semibold text-[#2D6A6E] mb-1.5">Languages</h5>
              <p className="text-xs text-slate-600 leading-relaxed">
                {LANGUAGES.map((l) => `${l.name} (${l.score}/5)`).join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
