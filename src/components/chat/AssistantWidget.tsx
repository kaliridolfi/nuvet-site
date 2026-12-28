import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Send, X } from 'lucide-react';
import {
  ATTENDANCE_TOPICS,
  LINKS,
  PLAN_SUMMARY_CATALOG,
} from '../../data/nuvetContent';

interface ChatMessage {
  id: number;
  sender: 'user' | 'bot';
  text: string;
  contact?: boolean;
  showPlans?: boolean;
  detail?: string;
  plansList?: typeof PLAN_SUMMARY_CATALOG;
}

interface AssistantWidgetProps {
  onNavigateTarget: (route: '/' | '/destaques', hash?: string) => void;
}

function normalizeQuestion(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export default function AssistantWidget({ onNavigateTarget }: AssistantWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [hasInteracted, setHasInteracted] = useState(false);
  const [topicsOpen, setTopicsOpen] = useState(true);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: 'bot',
      text: 'Olá! Este pré-atendimento usa respostas definidas sobre planos, armazenamento, recursos e acesso à NUVET.\n\nEscolha um assunto sugerido acima ou digite sua dúvida abaixo.',
    },
  ]);

  const logRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(2);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const answerQuestion = (question: string, topicId?: string) => {
    setHasInteracted(true);
    setTopicsOpen(false);

    const normalized = normalizeQuestion(question);
    let directTopic = topicId;
    if (
      !directTopic &&
      /\b(agendar|marcar)\s+(uma\s+)?(apresentacao|demonstracao|demo)\b/.test(normalized)
    ) {
      directTopic = 'apresentacao';
    }
    if (
      !directTopic &&
      /\bwhatsapp\b/.test(normalized) &&
      /\b(suporte|atendimento|contato|falar|equipe|humano|problema|erro)\b/.test(normalized)
    ) {
      directTopic = 'suporte';
    } else if (
      !directTopic &&
      /\b(whatsapp|notificac|aviso|avisos|lembrete|lembretes|coexistencia|aceito avisos)\b/.test(
        normalized
      )
    ) {
      directTopic = 'whatsapp-avisos';
    }
    if (
      !directTopic &&
      /\b(precos?|valores?|quanto custa|mensalidade|custos?|armazenamento|franquias?|quotas?)\b/.test(
        normalized
      ) &&
      !/\b(internacao|internar|leitos?)\b/.test(normalized)
    ) {
      directTopic = 'planos';
    }

    const topic = directTopic
      ? ATTENDANCE_TOPICS.find((item) => item.id === directTopic)
      : ATTENDANCE_TOPICS.find((item) =>
          item.terms.some((term) =>
            term.includes(' ')
              ? normalized.includes(term)
              : new RegExp(
                  `(?:^|[^a-z0-9])${term}${term.length <= 2 ? '(?:$|[^a-z0-9])' : '[a-z]*'}`
                ).test(normalized)
          )
        );

    const userMsg: ChatMessage = {
      id: nextIdRef.current++,
      sender: 'user',
      text: question,
    };

    const botMsg: ChatMessage = topic
      ? {
          id: nextIdRef.current++,
          sender: 'bot',
          text: topic.answer,
          contact: Boolean(topic.contact),
          showPlans: ['planos', 'pagamento', 'volantes', 'internacao'].includes(topic.id),
          detail: topic.detail,
          plansList: topic.plansList,
        }
      : {
          id: nextIdRef.current++,
          sender: 'bot',
          text: 'Este pré-atendimento responde dúvidas definidas sobre planos, armazenamento, recursos e acesso à NUVET.\n\nNão encontrei uma resposta pronta para essa pergunta. Você pode abrir os assuntos sugeridos acima ou falar diretamente com nossa equipe pelo WhatsApp.',
          contact: true,
        };

    setMessages((prev) => [...prev.slice(-36), userMsg, botMsg]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    answerQuestion(trimmed);
    setInput('');
  };

  const suggestedTopics = [
    { id: 'planos', label: 'Planos e valores' },
    { id: 'agenda', label: 'Como funciona a Agenda?' },
    { id: 'whatsapp-avisos', label: 'Avisos no WhatsApp' },
    { id: 'internacao', label: 'Quais planos incluem Internação?' },
    { id: 'volantes', label: 'Recursos para Volantes' },
    { id: 'ia', label: 'Áudio e SOAP' },
    { id: 'apresentacao', label: 'Agendar apresentação' },
  ];

  return (
    <>
      {isOpen && (
        <section
          id="assistant-chat"
          role="dialog"
          aria-labelledby="assistant-chat-title"
          aria-describedby="assistant-chat-subtitle"
          className="fixed right-4 bottom-24 z-50 flex max-h-[min(580px,calc(100dvh-120px))] w-[min(390px,calc(100vw-32px))] flex-col overflow-hidden rounded-[26px] border border-white/85 bg-white/92 text-[#0f172a] shadow-[0_28px_72px_-16px_rgba(3,10,13,0.38)] backdrop-blur-2xl sm:right-6"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-200/80 bg-gradient-to-r from-[#071527] to-[#0a2d36] px-4 py-3.5 text-white">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-white/12 p-1">
                <img
                  src="/assets/pets/cachorro.png"
                  alt=""
                  width={40}
                  height={40}
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <h2 id="assistant-chat-title" className="text-[14.5px] font-bold text-white">
                  Pré-atendimento NUVET
                </h2>
                <p id="assistant-chat-subtitle" className="text-[11.5px] text-[#9eece0]">
                  Respostas rápidas sobre a NUVET
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Fechar chat"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Topics */}
          <div className="border-b border-slate-200/70 bg-slate-50/80 px-3.5 py-2.5">
            {hasInteracted ? (
              <button
                type="button"
                aria-expanded={topicsOpen}
                onClick={() => setTopicsOpen((prev) => !prev)}
                className="flex w-full cursor-pointer items-center justify-between text-[12px] font-bold text-[#007f73]"
              >
                <span>Assuntos sugeridos</span>
                <span>{topicsOpen ? 'Ocultar' : 'Mostrar'}</span>
              </button>
            ) : (
              <span className="block text-[11px] font-bold tracking-wider text-[#007f73] uppercase">
                Assuntos sugeridos
              </span>
            )}

            {topicsOpen && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {suggestedTopics.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => answerQuestion(topic.label, topic.id)}
                    className="cursor-pointer rounded-full border border-[#007f73]/20 bg-white px-3 py-1 text-[11.5px] font-semibold text-[#0f172a] transition hover:border-[#007f73] hover:text-[#007f73]"
                  >
                    {topic.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Chat Log */}
          <div
            ref={logRef}
            role="log"
            aria-label="Conversa de pré-atendimento"
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-[13px]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`rounded-2xl p-3.5 ${
                  msg.sender === 'user'
                    ? 'ml-8 bg-[#0f172a] text-white'
                    : 'mr-4 border border-slate-200/80 bg-white text-[#334155] shadow-xs'
                }`}
              >
                <span
                  className={`mb-1 block text-[10.5px] font-bold uppercase ${
                    msg.sender === 'user' ? 'text-[#9eece0]' : 'text-[#007f73]'
                  }`}
                >
                  {msg.sender === 'user' ? 'Você' : 'Pré-atendimento NUVET'}
                </span>
                {msg.text.split(/\n\n+/).map((p, idx) => (
                  <p key={idx} className={idx > 0 ? 'mt-2 leading-relaxed' : 'leading-relaxed'}>
                    {p}
                  </p>
                ))}

                {msg.plansList && (
                  <ul className="mt-2.5 space-y-2 border-t border-slate-100 pt-2.5 text-[12px]">
                    {msg.plansList.map((plan) => (
                      <li key={plan.name} className="rounded-xl bg-[#f3f8f9] p-2">
                        <strong className="block text-[#0f172a]">{plan.name}</strong>
                        <span className="block text-[#55687a]">{plan.details}</span>
                        <span className="mt-0.5 block font-semibold text-[#007f73]">
                          {plan.price}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {msg.sender === 'bot' && msg.id > 1 && (
                  <div className="mt-3 flex flex-col gap-1.5 border-t border-slate-100 pt-2.5 text-[12px] font-semibold">
                    {msg.detail && (
                      <button
                        type="button"
                        onClick={() => {
                          setIsOpen(false);
                          onNavigateTarget('/destaques', msg.detail);
                        }}
                        className="cursor-pointer text-left text-[#007f73] hover:underline"
                      >
                        Ver detalhes do recurso →
                      </button>
                    )}
                    {msg.showPlans && (
                      <button
                        type="button"
                        onClick={() => {
                          setIsOpen(false);
                          onNavigateTarget('/', 'planos');
                        }}
                        className="cursor-pointer text-left text-[#087fc2] hover:underline"
                      >
                        Ver planos e valores →
                      </button>
                    )}
                    <a
                      href={msg.contact ? LINKS.whatsappSupport : LINKS.whatsappPresentation}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#0f172a] hover:text-[#007f73]"
                    >
                      {msg.contact
                        ? 'Falar com a equipe no WhatsApp'
                        : 'Agendar apresentação no WhatsApp'}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="border-t border-slate-200/80 bg-white p-3">
            <label htmlFor="assistant-message" className="sr-only">
              Sua dúvida
            </label>
            <div className="flex items-center gap-2">
              <input
                id="assistant-message"
                type="text"
                maxLength={500}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Digite sua dúvida"
                autoComplete="off"
                className="h-10 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 text-[13px] text-[#0f172a] outline-none focus:border-[#007f73]"
              />
              <button
                type="submit"
                aria-label="Enviar mensagem"
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#007f73] to-[#087fc2] px-3.5 text-[12.5px] font-bold text-white transition hover:brightness-105"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Enviar</span>
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Launcher Button */}
      <button
        type="button"
        aria-label={isOpen ? 'Fechar chat de atendimento NUVET' : 'Abrir chat de atendimento NUVET'}
        aria-controls="assistant-chat"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="fixed right-4 bottom-4 z-50 flex cursor-pointer items-center gap-2.5 rounded-full border border-white/80 bg-white/85 p-1.5 text-left shadow-[0_18px_42px_-12px_rgba(3,10,13,0.38)] backdrop-blur-xl transition hover:-translate-y-0.5 sm:right-6 sm:bottom-6 sm:pl-4"
      >
        <span className="hidden text-[12px] font-bold leading-tight text-[#0f172a] sm:inline">
          Vamos organizar
          <br />
          sua gestão?
        </span>
        <span className="inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#00bfa5]/20 to-[#087fc2]/20 p-1">
          <img
            src="/assets/pets/cachorro.png"
            alt=""
            width={44}
            height={44}
            className="h-full w-full object-contain"
          />
        </span>
      </button>
    </>
  );
}
