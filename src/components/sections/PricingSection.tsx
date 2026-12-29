import { useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Barcode,
  Check,
  Cloud,
  CreditCard,
  Landmark,
  MessageCircle,
  QrCode,
  ShieldCheck,
  Sparkles,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { AUDIENCE_PROFILES, LINKS, PRICING_PLANS } from '../../data/nuvetContent';

interface PricingSectionProps {
  onScrollToPlan?: (planId: string) => void;
}

const CATEGORY_BADGE_CLASSES = {
  Single: 'bg-[#e6f5f3] text-[#17686b] border-[#bce3de]',
  Team: 'bg-[#e9f2fc] text-[#1f5c99] border-[#c8def5]',
  Premium: 'bg-[#fbf4e3] text-[#7a6021] border-[#ecdab0]',
  Black: 'bg-white/15 text-[#b8f5ea] border-white/25',
} as const;

export default function PricingSection({ onScrollToPlan }: PricingSectionProps) {
  const [highlightedPlan, setHighlightedPlan] = useState<string | null>(null);

  const handleJumpToPlan = (planId: string) => {
    setHighlightedPlan(planId);
    if (onScrollToPlan) {
      onScrollToPlan(planId);
    } else {
      document.getElementById(planId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    window.setTimeout(() => {
      setHighlightedPlan((curr) => (curr === planId ? null : curr));
    }, 1800);
  };

  return (
    <section id="planos" className="py-20 sm:py-28">
      <div className="wrap">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#007f73] uppercase glass-chip">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00bfa5]" />
            GESTÃO VETERINÁRIA ACESSÍVEL · PLANOS TRANSPARENTES
          </p>
          <h2 className="mt-4 text-[clamp(2rem,3.6vw,3.3rem)] font-bold leading-[1.09] text-[#0f172a]">
            Planos de Gestão Veterinária para o seu tamanho.
            <br />
            <em className="not-italic brand-text-gradient">Cresça no seu ritmo.</em>
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-[#334155]">
            Compare usuários e armazenamento para escolher o plano ideal. Contratação anual,
            cartão em até 12 parcelas ou Pix anual à vista com 3% de desconto.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <span className="glass-chip inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold text-[#0f172a]">
              <ShieldCheck className="h-4 w-4 text-[#007f73]" />
              Contratação anual
            </span>
            <span className="glass-chip inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold text-[#0f172a]">
              <Zap className="h-4 w-4 text-[#087fc2]" />
              Cartão em até 12 parcelas
            </span>
            <span className="glass-chip inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold text-[#0f172a]">
              <MessageCircle className="h-4 w-4 text-[#007f73]" />
              Suporte humanizado via WhatsApp
            </span>
          </div>
        </div>

        {/* 3 Audience Profiles */}
        <div
          className="mt-12 grid gap-5 md:grid-cols-3"
          aria-label="Encontre a solução para o seu perfil"
        >
          {AUDIENCE_PROFILES.map((profile) => (
            <article
              key={profile.id}
              id={profile.id}
              className="glass-panel glass-panel-interactive flex flex-col justify-between rounded-[24px] p-6"
            >
              <div>
                <span className="font-mono text-[11px] font-bold tracking-wider text-[#007f73]">
                  {profile.eyebrow}
                </span>
                <h3 className="mt-2 text-[20px] font-bold text-[#0f172a]">{profile.title}</h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#334155]">
                  {profile.description}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                {profile.planLinks.map((lnk) => (
                  <button
                    key={lnk.targetPlanId}
                    type="button"
                    onClick={() => handleJumpToPlan(lnk.targetPlanId)}
                    className="inline-flex cursor-pointer items-center gap-1 text-[13.5px] font-bold text-[#007f73] transition hover:text-[#087fc2]"
                  >
                    {lnk.label}
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* 4 Official Pricing Plans */}
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PRICING_PLANS.map((plan) => {
            const isBlack = Boolean(plan.featured);
            const isHighlighted = highlightedPlan === plan.id;
            return (
              <article
                key={plan.id}
                id={plan.id}
                aria-labelledby={`nome-${plan.id}`}
                className={`flex flex-col rounded-[28px] p-6 transition-all duration-300 ${
                  isBlack
                    ? 'border border-[#1c4b4e] bg-gradient-to-b from-[#081a24]/95 to-[#06131c]/95 text-white shadow-[0_26px_64px_-18px_rgba(3,10,13,0.45)] backdrop-blur-2xl'
                    : 'glass-panel-elevated text-[#0f172a]'
                } ${isHighlighted ? 'ring-2 ring-[#00bfa5] ring-offset-4 ring-offset-[#f3f8f9]' : ''}`}
              >
                {/* Header */}
                <div
                  className={`border-b pb-5 ${
                    isBlack ? 'border-white/12' : 'border-[#0f172a]/10'
                  }`}
                >
                  <span
                    className={`block text-[12px] font-medium ${
                      isBlack ? 'text-[#9eece0]' : 'text-[#55687a]'
                    }`}
                  >
                    {plan.audience}
                  </span>
                  <h3
                    id={`nome-${plan.id}`}
                    className={`mt-1.5 min-h-[54px] text-[22px] font-extrabold leading-tight ${
                      isBlack ? 'text-white' : 'text-[#0f172a]'
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <span
                    className={`mt-2 inline-flex h-7 items-center rounded-full border px-3 text-[11px] font-extrabold tracking-wider uppercase ${
                      CATEGORY_BADGE_CLASSES[plan.category]
                    }`}
                  >
                    {plan.category}
                  </span>

                  <ul
                    aria-label="Usuários e armazenamento"
                    className="mt-4 space-y-2 text-[13.5px] font-semibold tabular-nums"
                  >
                    <li className="flex items-center gap-2.5">
                      <Users
                        className={`h-4 w-4 shrink-0 ${
                          isBlack ? 'text-[#00e5be]' : 'text-[#007f73]'
                        }`}
                      />
                      <span>{plan.usersLimit}</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Cloud
                        className={`h-4 w-4 shrink-0 ${
                          isBlack ? 'text-[#00e5be]' : 'text-[#007f73]'
                        }`}
                      />
                      <span>{plan.storageLimit}</span>
                    </li>
                  </ul>
                </div>

                {/* Price Block */}
                <div className="py-5">
                  <div className="flex items-baseline gap-1 tabular-nums">
                    <span
                      className={`text-[13px] font-semibold ${
                        isBlack ? 'text-white/75' : 'text-[#55687a]'
                      }`}
                    >
                      12× de
                    </span>
                    <span
                      className={`text-[15px] font-bold ${
                        isBlack ? 'text-[#9eece0]' : 'text-[#007f73]'
                      }`}
                    >
                      R$
                    </span>
                    <span className="font-[Manrope] text-[42px] font-extrabold leading-none tracking-[-0.04em]">
                      {plan.installmentWhole}
                    </span>
                    <span className="text-[16px] font-bold">{plan.installmentCents}</span>
                  </div>

                  <p
                    className={`mt-2 text-[13px] font-medium tabular-nums ${
                      isBlack ? 'text-white/75' : 'text-[#55687a]'
                    }`}
                  >
                    {plan.annualTotal}
                  </p>

                  <p
                    className={`mt-2.5 rounded-xl px-3 py-2 text-[12.5px] tabular-nums ${
                      isBlack
                        ? 'border border-[#00bfa5]/25 bg-[#00bfa5]/12 text-[#d4faf2]'
                        : 'bg-[#e7f7f4] text-[#0b5e55]'
                    }`}
                  >
                    Pix à vista: <strong>{plan.pixValue}</strong> · 3% de desconto
                  </p>

                  <p
                    className={`mt-2 text-[11.5px] ${
                      isBlack ? 'text-white/60' : 'text-[#55687a]'
                    }`}
                  >
                    Contratação anual. Cartão em até 12 parcelas.
                  </p>

                  <a
                    href={LINKS.createAccount}
                    data-track-plan={plan.id ?? plan.name}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-4 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-2xl text-[13.5px] font-bold transition active:scale-[0.98] ${
                      isBlack
                        ? 'bg-gradient-to-r from-[#00bfa5] to-[#087fc2] text-white shadow-[0_10px_28px_rgba(0,191,165,0.3)] hover:brightness-110'
                        : 'bg-[#0f172a] text-white hover:bg-[#007f73]'
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                {/* 13 Features */}
                <ul
                  aria-label="Recursos do plano"
                  className={`mt-auto space-y-2.5 border-t pt-5 text-[12.5px] leading-snug ${
                    isBlack ? 'border-white/12' : 'border-[#0f172a]/10'
                  }`}
                >
                  {plan.features.map((feat) => (
                    <li
                      key={feat.key}
                      className={`flex items-start gap-2.5 ${
                        !feat.available
                          ? isBlack
                            ? 'text-white/45'
                            : 'text-slate-400'
                          : isBlack
                            ? 'text-white/90'
                            : 'text-[#334155]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${
                          !feat.available
                            ? isBlack
                              ? 'bg-white/8 text-white/40'
                              : 'bg-slate-100 text-slate-400'
                            : isBlack
                              ? 'bg-[#00bfa5]/20 text-[#59eed6]'
                              : 'bg-[#dff6f2] text-[#007f73]'
                        }`}
                      >
                        {feat.available ? (
                          feat.key === 'ai' ? (
                            <Sparkles className="h-3.5 w-3.5" />
                          ) : feat.key === 'whatsapp' ? (
                            <MessageCircle className="h-3.5 w-3.5" />
                          ) : (
                            <Check className="h-3.5 w-3.5" />
                          )
                        ) : (
                          <X className="h-3.5 w-3.5" />
                        )}
                      </span>
                      <span>{feat.label}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Payment Methods Strip (Asaas) */}
        <div
          role="region"
          aria-labelledby="pagamentos-title"
          className="glass-panel mt-8 rounded-[24px] px-6 py-6"
        >
          <div className="flex flex-col items-center gap-5 text-center">
            <div>
              <h3
                id="pagamentos-title"
                className="flex items-center justify-center gap-2 text-[16px] font-bold text-[#0f172a]"
              >
                <Landmark className="h-5 w-5 text-[#007f73]" aria-hidden="true" />
                Formas de pagamento
              </h3>
              <p className="mt-1 text-[13.5px] text-[#55687a]">
                Pagamentos processados pela Asaas, instituição de pagamento autorizada pelo
                Banco Central.
              </p>
            </div>

            <ul
              aria-label="Meios de pagamento aceitos"
              className="flex flex-wrap items-center justify-center gap-2.5"
            >
              <li className="glass-chip inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold text-[#0f172a]">
                <QrCode className="h-4 w-4 text-[#007f73]" aria-hidden="true" />
                Pix
              </li>
              <li className="glass-chip inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold text-[#0f172a]">
                <Barcode className="h-4 w-4 text-[#087fc2]" aria-hidden="true" />
                Boleto
              </li>
              <li className="glass-chip inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold text-[#0f172a]">
                <CreditCard className="h-4 w-4 text-[#007f73]" aria-hidden="true" />
                Cartão de crédito
              </li>
            </ul>

            <ul
              aria-label="Bandeiras de cartão aceitas"
              className="flex flex-wrap items-center justify-center gap-1.5"
            >
              {[
                'Mastercard',
                'Visa',
                'Elo',
                'Amex',
                'Diners',
                'Hipercard',
                'Discover',
              ].map((brand) => (
                <li
                  key={brand}
                  className="rounded-md border border-[#0f172a]/10 bg-white/70 px-2.5 py-1 text-[11px] font-bold tracking-wide text-[#334155] uppercase"
                >
                  {brand}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Shared Routine Strip */}
        <div className="glass-panel mt-8 rounded-[24px] px-6 py-5 text-center">
          <h3 className="text-[16px] font-bold text-[#0f172a]">
            Recursos para sua rotina, em todos os planos
          </h3>
          <p className="mt-1 text-[14px] text-[#334155]">
            Agenda, cadastro de pacientes, prontuário veterinário com apoio de IA, avisos
            automáticos no WhatsApp oficial, acesso pelo celular e suporte via WhatsApp.
          </p>
        </div>

        {/* Customer Support Banner (#atendimento) */}
        <div
          id="atendimento"
          role="region"
          aria-labelledby="support-title"
          className="glass-panel-elevated mt-8 flex flex-col items-start justify-between gap-6 rounded-[28px] p-7 sm:flex-row sm:items-center sm:p-9"
        >
          <div className="flex items-start gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#007f73] to-[#087fc2] text-white shadow-md">
              <MessageCircle className="h-6 w-6" />
            </span>
            <div>
              <h3 id="support-title" className="text-[21px] font-bold text-[#0f172a]">
                Atendimento ao cliente
              </h3>
              <p className="mt-1 max-w-xl text-[14.5px] leading-relaxed text-[#334155]">
                Converse com a equipe para tirar dúvidas, escolher seu plano ou agendar uma
                apresentação da plataforma.
              </p>
              <a
                href={LINKS.whatsappSupport}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-[13.5px] font-bold text-[#007f73] transition hover:text-[#087fc2]"
              >
                Falar com o atendimento
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <a
            href={LINKS.whatsappPresentation}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#007f73] to-[#087fc2] px-6 text-[13.5px] font-bold tracking-wide text-white uppercase shadow-[0_14px_30px_-10px_rgba(0,127,115,0.45)] transition hover:brightness-105 active:scale-[0.98]"
          >
            Agendar apresentação
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
