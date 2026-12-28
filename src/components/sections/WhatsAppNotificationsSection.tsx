import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Info,
  MessageCircle,
  QrCode,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  UserCheck,
} from 'lucide-react';
import {
  WHATSAPP_PERSONAS,
  WHATSAPP_PILLARS,
  type WhatsAppPersonaId,
} from '../../data/nuvetContent';
import WhatsAppPhoneSimulator from './WhatsAppPhoneSimulator';

interface WhatsAppNotificationsSectionProps {
  onNavigateTarget: (route: '/' | '/destaques', hash?: string) => void;
  onScrollToPlans: () => void;
}

const PERSONA_ICONS = {
  tutor: UserCheck,
  veterinario: Stethoscope,
  recepcao: Building2,
} as const;

const PILLAR_ICONS = [Smartphone, CheckCircle2, QrCode, Activity] as const;

export default function WhatsAppNotificationsSection({
  onNavigateTarget,
  onScrollToPlans,
}: WhatsAppNotificationsSectionProps) {
  const [selectedPersona, setSelectedPersona] = useState<WhatsAppPersonaId>('tutor');

  return (
    <section
      id="whatsapp"
      aria-labelledby="whatsapp-section-title"
      className="border-t border-[#0f172a]/8 py-20 sm:py-28"
    >
      <div className="wrap">
        {/* Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="glass-chip mb-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#007f73] uppercase">
              <MessageCircle className="h-3.5 w-3.5 text-[#007f73]" />
              NOVO RECURSO · WHATSAPP OFICIAL DA META
            </p>
            <h2
              id="whatsapp-section-title"
              className="text-[clamp(2rem,3.6vw,3.35rem)] font-bold leading-[1.08] text-[#0f172a]"
            >
              Avisos automáticos no WhatsApp.
              <br />
              <em className="not-italic brand-text-gradient">
                No número que a clínica já usa.
              </em>
            </h2>
          </div>
          <p className="max-w-md text-[15.5px] leading-relaxed text-[#334155]">
            Veja na prática o que o tutor, o veterinário e a recepção recebem automaticamente pela
            Agenda e pelo controle de vacinas — sem perder o WhatsApp Business no celular.
          </p>
        </div>

        {/* Main 12-Column Interactive Grid */}
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          {/* Left: 3 Interactive Recipient Cards */}
          <div className="space-y-3 lg:col-span-5">
            <div role="tablist" aria-label="Destinatários das notificações" className="space-y-3">
              {WHATSAPP_PERSONAS.map((persona) => {
                const Icon = PERSONA_ICONS[persona.id];
                const isSelected = persona.id === selectedPersona;
                return (
                  <div
                    key={persona.id}
                    className={`rounded-3xl p-5 transition-all duration-200 ${
                      isSelected
                        ? 'glass-panel-elevated border-[#00bfa5]/45 shadow-[0_22px_48px_-18px_rgba(0,127,115,0.22)]'
                        : 'glass-panel glass-panel-interactive opacity-90 hover:opacity-100'
                    }`}
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedPersona(persona.id)}
                      className="flex w-full cursor-pointer items-start gap-4 text-left"
                    >
                      <span
                        className={`mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl transition ${
                          isSelected
                            ? 'bg-gradient-to-br from-[#007f73] to-[#087fc2] text-white shadow-sm'
                            : 'bg-[#e2f5f2] text-[#007f73]'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-[18px] font-bold leading-snug text-[#0f172a]">
                            {persona.cardTitle}
                          </h3>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${
                              isSelected
                                ? 'bg-[#e3f7f3] text-[#00695c]'
                                : 'bg-slate-100 text-[#55687a]'
                            }`}
                          >
                            {persona.countBadge}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[14px] leading-relaxed text-[#334155]">
                          {persona.summary}
                        </p>
                      </div>
                    </button>

                    {isSelected && (
                      <ul className="mt-3.5 space-y-1.5 border-t border-slate-200/60 pt-3 pl-14 text-[13px] font-medium text-[#0f172a]">
                        {persona.highlights.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#007f73]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Compact Coexistence + LGPD + Zero Markup Summary */}
            <div className="glass-panel rounded-3xl p-5">
              <div className="flex items-center gap-2 text-[12px] font-bold tracking-wider text-[#007f73] uppercase">
                <ShieldCheck className="h-4 w-4" />
                <span>Coexistência · LGPD · Sem taxa extra</span>
              </div>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#334155]">
                O número, a conta da Meta e os contatos continuam pertencendo à sua clínica. Os
                textos já vêm prontos em português para aprovação em 1 clique e vínculo automático.
              </p>
            </div>
          </div>

          {/* Right: Smartphone Simulation */}
          <div className="lg:col-span-7">
            <WhatsAppPhoneSimulator
              activePersonaId={selectedPersona}
              onPersonaChange={setSelectedPersona}
            />
          </div>
        </div>

        {/* 4 Pillar Cards */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHATSAPP_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx] ?? ShieldCheck;
            return (
              <article
                key={pillar.title}
                className="glass-panel glass-panel-interactive rounded-[24px] p-5"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#e2f5f2] text-[#007f73]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3.5 text-[16.5px] font-bold leading-snug text-[#0f172a]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#334155]">
                  {pillar.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Footer CTAs & Honest Meta Disclosure */}
        <div className="mt-10 flex flex-col items-center gap-5">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/destaques#whatsapp"
              onClick={() => onNavigateTarget('/destaques', 'whatsapp')}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-[#007f73] to-[#087fc2] px-7 text-[14px] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(0,127,115,0.45)] transition hover:brightness-105 active:scale-[0.98]"
            >
              Explorar funcionamento completo
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={onScrollToPlans}
              className="glass-panel inline-flex h-12 cursor-pointer items-center gap-2 rounded-full px-6 text-[14px] font-semibold text-[#0f172a] transition hover:bg-white"
            >
              Incluído em todos os planos
            </button>
          </div>

          <p className="glass-chip flex max-w-4xl items-start gap-2.5 rounded-2xl px-4 py-3 text-[12.5px] leading-relaxed text-[#334155]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#007f73]" />
            <span>
              <strong>Transparência sobre a API oficial da Meta:</strong> para ativar os avisos, a
              clínica precisa de CNPJ ativo (MEI serve), portfólio empresarial próprio verificado na
              Meta e cartão cadastrado para as mensagens. A Meta cobra as conversas iniciadas direto
              da clínica (a NUVET não cobra margem por mensagem), os prazos de verificação e
              aprovação dependem da Meta e o canal é dedicado a avisos de agenda e vacinas (sem
              disparos promocionais em massa nem caixa de chat dentro da NUVET).
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
