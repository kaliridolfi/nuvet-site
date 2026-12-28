# NUVET — Landing Page (v4)

Landing page institucional da **NUVET** (Gestão Veterinária Inteligente com IA), construída em **React 19 + TypeScript + Vite + Tailwind CSS v4 + Three.js + Lenis + React Bits GooeyNav**.

## Recursos Principais

- **Hero 3D integrado ao scroll**: notebook em Three.js com abertura progressiva sincronizada ao scroll, exibindo o Painel de Controle real da NUVET e wordmark `nuvet` com oclusão 3D.
- **Navegação líquida (`GooeyNav`)**: barra flutuante com shader WebGL2 SDF da React Bits sincronizada com as seções e transição automática entre o palco escuro e as seções em light glassmorphism.
- **Rota `/destaques` dedicada**: detalhamento interativo de Agenda (Dia/Semana/Mês), Internação, Veterinários Volantes, Áudio e IA (SOAP), Plataforma, Agentes Pet e Portal do Tutor.
- **Pré-atendimento NUVET**: assistente de dúvidas frequentes sobre planos, recursos e encaminhamento direto ao WhatsApp.

## Scripts

```bash
npm install
npm run dev      # Servidor de desenvolvimento local
npm run build    # Type-check e build de produção em dist/
npm run preview  # Preview local do build de produção
```

<!-- deploy trigger -->
