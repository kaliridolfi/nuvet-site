import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/nuvetContent';

interface FaqSectionProps {
  onInternalLinkClick?: (to: string) => void;
}

export default function FaqSection({ onInternalLinkClick }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="duvidas" className="pb-24 pt-6 sm:pb-32">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Sticky Left Column */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <p className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#007f73] uppercase glass-chip">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00bfa5]" />
            PODE PERGUNTAR
          </p>
          <h2 className="mt-4 text-[clamp(2rem,3.4vw,3.15rem)] font-bold leading-[1.09] text-[#0f172a]">
            O que você
            <br />
            <em className="not-italic brand-text-gradient">precisa saber.</em>
          </h2>
          <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-[#334155]">
            Respostas sobre planos, agenda e atendimento em clínicas ou em visitas.
          </p>
        </div>

        {/* Glassmorphism Accordion List */}
        <div className="space-y-3 lg:col-span-7">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`rounded-2xl transition-all duration-200 ${
                  isOpen ? 'glass-panel-elevated border-[#00bfa5]/35' : 'glass-panel'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  data-track-event="faq_click"
                  data-track-item={item.question}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-[15.5px] font-bold leading-snug text-[#0f172a]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#007f73] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-200/60 px-5 pt-3 pb-4 text-[14.5px] leading-relaxed text-[#334155]">
                    <p>{item.answer}</p>
                    {item.link && (
                      <p className="mt-2">
                        <Link
                          to={item.link.to}
                          onClick={() => onInternalLinkClick?.(item.link!.to)}
                          className="font-semibold text-[#007f73] underline decoration-[#00bfa5]/50 underline-offset-4 transition hover:text-[#087fc2]"
                        >
                          {item.link.label}
                        </Link>
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
