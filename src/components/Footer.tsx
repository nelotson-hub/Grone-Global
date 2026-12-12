import React from 'react';
import { MapPin, Phone, Mail, Send, Instagram, Facebook } from 'lucide-react';
import { NavView, SubdivisionMode, BRAND_LOGO_URL, PAINTS_SECTION_LINKS } from '../data/groneData';
import { COMPANY_ADDRESS, COMPANY_EMAIL, COMPANY_PHONE_DISPLAY, COMPANY_PHONE_TEL, SOCIAL_LINKS } from '../config/contactConfig';

interface FooterProps {
  onNavigate: (view: NavView) => void;
  onSwitchSubdivision: (mode: SubdivisionMode) => void;
  onOpenContact: (subject?: string) => void;
  onOpenLegal: (type: 'terms' | 'privacy') => void;
  onOpenInstallment: () => void;
  onGoToPaintsSection: (id: string) => void;
}

// lucide has no TikTok icon; this is the TikTok note mark at the same 24px grid.
const TikTokIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
  </svg>
);
const SOCIAL_ICONS: Record<string, React.FC<{ className?: string }>> = { Instagram, Facebook, TikTok: TikTokIcon };

const linkClass = 'text-slate-400 hover:text-white transition-colors cursor-pointer text-left';

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onSwitchSubdivision,
  onOpenContact,
  onOpenLegal,
  onOpenInstallment,
  onGoToPaintsSection,
}) => {
  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 sm:gap-10 pb-10 border-b border-slate-800">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0">
                <img src={BRAND_LOGO_URL} alt="Grone Global Ltd Official Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <p className="text-lg font-extrabold tracking-tight text-white">Grone Global Ltd</p>
                <p className="text-[11px] font-semibold tracking-wider uppercase text-[#D97706]">Building A Greater Tomorrow</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Parent company of <strong className="text-white">Grone Global Paints</strong> and{' '}
              <strong className="text-white">General Contracting &amp; International Procurement</strong>.
            </p>
            {SOCIAL_LINKS.length > 0 && (
              <ul className="flex flex-wrap gap-2.5" aria-label="Grone Global on social media">
                {SOCIAL_LINKS.map(({ label, url }) => {
                  const Icon = SOCIAL_ICONS[label];
                  return (
                    <li key={label}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Grone Global on ${label} (opens in a new tab)`}
                        className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg border border-slate-700 text-xs font-semibold text-slate-200 hover:text-white hover:border-[#D97706] hover:bg-white/5 transition-colors"
                      >
                        {Icon && <Icon className="w-4 h-4" />}
                        {label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Grone Global Paints */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-bold text-white tracking-wider uppercase">Grone Global Paints</h3>
            <ul className="space-y-2 text-sm">
              {PAINTS_SECTION_LINKS.map((link) => (
                <li key={link.id}>
                  <button type="button" onClick={() => onGoToPaintsSection(link.id)} className={linkClass}>
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <a href="/order-paint/" onClick={(e) => { e.preventDefault(); onNavigate('order'); }} className={linkClass}>
                  Order Online
                </a>
              </li>
            </ul>
          </div>

          {/* Grone Global Ltd corporate */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-bold text-white tracking-wider uppercase">Grone Global Ltd</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/about/" onClick={(e) => { e.preventDefault(); onNavigate('about'); }} className={linkClass}>
                  About Us
                </a>
              </li>
              <li>
                <a href="/services/" onClick={(e) => { e.preventDefault(); onNavigate('services'); }} className={linkClass}>
                  All Services
                </a>
              </li>
              <li>
                <button type="button" onClick={onOpenInstallment} className={linkClass}>
                  Installment Payment Plan
                </button>
              </li>
              <li>
                <a href="/contracting/" onClick={(e) => { e.preventDefault(); onSwitchSubdivision('contracting'); }}
                  className="text-[#5EEAD4] hover:text-white font-semibold transition-colors cursor-pointer text-left"
                >
                  General Contracting &amp; International Procurement →
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-4 space-y-3.5">
            <h3 className="text-xs font-bold text-white tracking-wider uppercase">Head Office</h3>
            <div className="flex items-start gap-3 text-sm">
              <MapPin className="w-4 h-4 text-[#D97706] shrink-0 mt-1" />
              <span>{COMPANY_ADDRESS}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-[#D97706] shrink-0" />
              <a href={`tel:${COMPANY_PHONE_TEL}`} className="font-mono text-white hover:text-[#D97706] transition-colors">
                {COMPANY_PHONE_DISPLAY}
              </a>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-[#D97706] shrink-0" />
              <a href={`mailto:${COMPANY_EMAIL}`} className="font-mono hover:text-white transition-colors">
                {COMPANY_EMAIL}
              </a>
            </div>
            <button
              type="button"
              onClick={() => onOpenContact('Footer Inquiry — Grone Global Ltd')}
              className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-[#D97706] hover:bg-[#B45309] rounded-lg transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              Contact Us
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} Grone Global Ltd. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => onOpenLegal('terms')} className="hover:text-white underline underline-offset-4 cursor-pointer">
              Terms &amp; Conditions
            </button>
            <span aria-hidden="true">·</span>
            <button type="button" onClick={() => onOpenLegal('privacy')} className="hover:text-white underline underline-offset-4 cursor-pointer">
              Privacy Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
