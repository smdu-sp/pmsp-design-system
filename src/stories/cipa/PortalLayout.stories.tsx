import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Toaster, toast } from "sonner";
import {
  Clapperboard,
  Folder,
  Megaphone,
  MessageCircle,
  UsersRound,
} from "lucide-react";
import {
  CipaAccessibilityBar,
  CipaAlertBanner,
  CipaCard,
  CipaFooter,
  CipaHeader,
  CipaMotionProvider,
  CipaPageHeader,
} from "@/components/cipa";

const meta: Meta = {
  title: "CIPA/Templates/PortalLayout",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Template completo do portal **CIPA SMUL** combinando `CipaAccessibilityBar`, `CipaHeader`, `CipaAlertBanner`, `CipaPageHeader`, cards institucionais e `CipaFooter`. Ideal para testar responsividade (360px–1920px) e o modo **Alto Contraste** em tela cheia.",
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => {
    const [activeHref, setActiveHref] = React.useState("/cipa");

    return (
      <CipaMotionProvider>
        <Toaster richColors position="bottom-right" />
        <div className="min-h-screen flex flex-col bg-[#fbfbfd] text-gray-900">
          <CipaAccessibilityBar persistStorage={false} />
          <CipaHeader activeHref={activeHref} onNavigate={setActiveHref} />
          <CipaAlertBanner
            onButtonClick={() =>
              toast.info("Abrindo canal de denúncia e acolhimento da CIPA.")
            }
          />

          <main className="max-w-[1180px] w-full mx-auto px-6 py-6 flex-1 space-y-8">
            <CipaPageHeader
              hideBackLink
              badge="Comissão Interna de Prevenção de Acidentes e Assédio"
              title="CIPA SMUL — Gestão 2026–2028"
              description="Aqui na SMUL tem CIPA. Conheça quem somos, o que fazemos e como falar com a gente."
              showBorder
            />

            <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <CipaCard
                variant="info"
                title="O que é a CIPA?"
                description="Comissão criada para promover ações voltadas à segurança, à saúde e à prevenção ao assédio no ambiente de trabalho."
              />
              <CipaCard
                variant="info"
                title="Qual é o objetivo?"
                description="Desenvolver atividades permanentes para:"
                list={[
                  "Prevenção de acidentes de trabalho",
                  "Prevenção de doenças ocupacionais",
                  "Melhoria das condições e do clima de trabalho",
                ]}
              />
              <CipaCard
                variant="info"
                title="Para quem atua?"
                description="Em benefício de todas as servidoras e servidores da SMUL, promovendo um ambiente seguro e acolhedor."
              />
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-gray-900">Acesso Rápido</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <CipaCard
                  variant="quick-access"
                  title="Quer falar com a gente?"
                  description="E-mails, caixas de recado e canal de acolhimento"
                  icon={<MessageCircle size={18} />}
                  onClick={() => setActiveHref("/cipa/fale-conosco")}
                />
                <CipaCard
                  variant="quick-access"
                  title="Informações e Acervo"
                  description="Cartazes, legislação, mapa de risco, CAT e mais"
                  icon={<Folder size={18} />}
                  onClick={() => setActiveHref("/cipa/informacoes")}
                />
                <CipaCard
                  variant="quick-access"
                  title="Campanhas da CIPA"
                  description="Linha do tempo com os cartazes publicados por mês"
                  icon={<Megaphone size={18} />}
                  onClick={() => setActiveHref("/cipa/campanhas")}
                />
                <CipaCard
                  variant="quick-access"
                  title="Vídeos Educativos"
                  description="Conteúdos audiovisuais com legendas (CC)"
                  icon={<Clapperboard size={18} />}
                  onClick={() => setActiveHref("/cipa/videos")}
                />
                <CipaCard
                  variant="quick-access"
                  title="Equipe e Ramais"
                  description="Gestão atual, GTs e telefones por coordenadoria"
                  icon={<UsersRound size={18} />}
                  onClick={() => setActiveHref("/cipa/equipe")}
                />
              </div>
            </section>
          </main>

          <CipaFooter />
        </div>
      </CipaMotionProvider>
    );
  },
};
