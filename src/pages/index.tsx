import Head from "next/head";
import { useState } from "react";
import {
  Badge,
  Button,
  CipaButton,
  Alert,
} from "@/components";
import {
  ShieldCheck,
  CheckCircle2,
  Users,
  BookOpen,
  Layers,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Building2,
  Blocks,
} from "lucide-react";

const ECOSYSTEM_MODULES = [
  {
    name: "Core",
    badge: "Core/Layout · UI · Form · Feedback",
    description:
      "Primitivas acessíveis compartilhadas entre todos os sistemas (Button, Input, Textarea, Alert, Badge, Modal, Tabs, Breadcrumb, Skeleton, Toast, Tooltip e AccessibilityBar).",
    accent: "indigo",
    icon: Blocks,
    components: ["AccessibilityBar", "Alert", "Badge", "Input", "Modal", "Tabs", "Toast", "Tooltip"],
  },
  {
    name: "CIPA SMUL",
    badge: "CIPA/Layout · UI · Campanhas",
    description:
      "Identidade verde (#1f7a3d), alto contraste completo, header/footer, cards institucionais, FAQ animado, vídeos com legendas e suíte de Campanhas com Lightbox e OCR via Tesseract.js.",
    accent: "emerald",
    icon: ShieldCheck,
    components: ["CipaHeader", "CipaAlertBanner", "CipaButton", "CipaCard", "CipaCampaignCard", "CipaCampaignUploadModal"],
  },
  {
    name: "Intranet SMUL",
    badge: "Intranet/Layout · UI · Feed",
    description:
      "Portal interno da secretaria com barra superior de busca/notificações/tema, sidebar retrátil, cards de aniversariantes/avisos, feed de posts e agenda de eventos.",
    accent: "teal",
    icon: Users,
    components: ["IntranetHeader", "IntranetSidebar", "IntranetCard", "IntranetPost", "IntranetEventCard"],
  },
  {
    name: "Sistema-CAF",
    badge: "Sistema-CAF/Layout · UI",
    description:
      "Módulos administrativos e operacionais com cabeçalho de navegação com badges, cartões de ação rápida e tabela paginada com filtros e notas de avaliação.",
    accent: "sky",
    icon: Building2,
    components: ["CafHeader", "CafCard", "CafTable", "CafScoreBadge"],
  },
] as const;

export default function Home() {
  const [clickedAction, setClickedAction] = useState<string | null>(null);

  const handleAction = (name: string) => {
    setClickedAction(name);
    setTimeout(() => setClickedAction(null), 2500);
  };

  return (
    <>
      <Head>
        <title>PMSP Design System</title>
        <meta
          name="description"
          content="Biblioteca de componentes Design System da SMUL / Prefeitura de São Paulo com Next.js, Tailwind CSS v4 e Storybook"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white">
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-gradient-to-tr from-indigo-600/20 via-sky-500/15 to-emerald-500/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          {/* Header */}
          <header className="border-b border-slate-800/80 pb-8 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              <span>PMSP Design System &bull; Tailwind CSS v4 &bull; Storybook 10</span>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl text-white">
              PMSP Component Library
            </h1>
            <p className="mt-2 text-base sm:text-lg text-slate-400 max-w-3xl">
              Biblioteca unificada de componentes para os ecossistemas{" "}
              <strong className="text-indigo-400">Core</strong>,{" "}
              <strong className="text-emerald-400">CIPA SMUL</strong>,{" "}
              <strong className="text-teal-400">Intranet</strong> e{" "}
              <strong className="text-sky-400">Sistema-CAF</strong> — construída com
              React 19, TypeScript, Tailwind CSS v4 e acessibilidade e-MAG / WCAG AA.
            </p>

            {clickedAction && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  Ação disparada: <strong>{clickedAction}</strong>
                </span>
              </div>
            )}
          </header>

          {/* Section 1: Quick Interactive Preview */}
          <section className="mt-12 space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
                <Layers className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">
                  Prévia Rápida de Componentes
                </h2>
                <p className="text-sm text-slate-400">
                  Exemplos interativos dos módulos Core e CIPA com tokens centralizados.
                </p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Core &amp; CIPA Buttons
                </h3>
                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    variant="primary"
                    onClick={() => handleAction("Core: Primary")}
                  >
                    Core Primary
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => handleAction("Core: Secondary")}
                  >
                    Core Secondary
                  </Button>
                  <CipaButton
                    title="CIPA Primary"
                    icon={<ArrowRight size={14} />}
                    onClick={() => handleAction("CIPA: Primary")}
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <Badge variant="info">Core</Badge>
                  <Badge variant="success">CIPA #1f7a3d</Badge>
                  <Badge variant="warning">WCAG AA</Badge>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Feedback Semântico (Core/Alert)
                </h3>
                <Alert variant="info" title="Design System Unificado">
                  Todos os módulos compartilham tokens em <code>@theme</code>, suporte a
                  tema escuro e modo de alto contraste (<code>.high-contrast</code>).
                </Alert>
              </div>
            </div>
          </section>

          {/* Section 2: 4 Ecosystem Modules */}
          <section className="mt-14 space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600/20 text-emerald-400 border border-emerald-500/30">
                <BookOpen className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">
                  Ecossistema Multi-Projeto no Storybook
                </h2>
                <p className="text-sm text-slate-400">
                  Estrutura padronizada por módulo e categoria em{" "}
                  <code className="text-slate-300">src/components/</code> e{" "}
                  <code className="text-slate-300">src/stories/</code>.
                </p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {ECOSYSTEM_MODULES.map((mod) => {
                const Icon = mod.icon;
                return (
                  <div
                    key={mod.name}
                    className="rounded-xl border border-slate-800 bg-slate-900/70 p-6 flex flex-col justify-between gap-4 hover:border-slate-700 transition-colors"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-md bg-slate-800 px-2.5 py-1 text-xs font-semibold text-slate-300 border border-slate-700">
                          {mod.badge}
                        </span>
                        <Icon className="h-5 w-5 text-emerald-400 shrink-0" />
                      </div>
                      <h3 className="text-lg font-bold text-white">{mod.name}</h3>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {mod.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/80">
                      {mod.components.map((comp) => (
                        <span
                          key={comp}
                          className="rounded-full bg-slate-800/90 px-2.5 py-0.5 text-[11px] font-mono text-slate-300"
                        >
                          {comp}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Section 3: Commands */}
          <section
            id="storybook"
            className="mt-14 rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8 backdrop-blur-sm"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <ExternalLink className="h-5 w-5 text-indigo-400" />
                  Como executar o Storybook
                </h3>
                <p className="text-sm text-slate-400 mt-1">
                  Execute no terminal para explorar a documentação interativa completa:
                </p>
              </div>
              <div className="rounded-lg bg-black/60 border border-slate-700/80 px-4 py-2 font-mono text-xs text-indigo-300">
                npm run storybook
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
