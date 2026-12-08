import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Toaster, toast } from "sonner";
import { Upload } from "lucide-react";
import {
  CipaButton,
  CipaCampaignUploadModal,
  CipaMotionProvider,
  type CipaCampaignUploadModalProps,
} from "@/components/cipa";

const meta: Meta<CipaCampaignUploadModalProps> = {
  title: "CIPA/Campanhas/CampaignUploadModal",
  component: CipaCampaignUploadModal,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Modal em 2 etapas para cadastro de campanhas da **CIPA SMUL**: (1) Formulário com upload múltiplo por drag-and-drop e extração automática de texto acessível via **OCR (`tesseract.js`)** + resumo automático; (2) Pré-visualização obrigatória com alternância entre **Desktop (16:9)** e **Celular (9:16)**.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<CipaCampaignUploadModalProps>;

export const Interactive: Story = {
  render: () => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
      <CipaMotionProvider>
        <Toaster richColors position="bottom-right" />
        <div className="flex flex-col items-start gap-3">
          <CipaButton
            title="Nova Campanha / Cartaz do Mês"
            leftIcon={<Upload size={14} aria-hidden="true" />}
            onClick={() => setIsOpen(true)}
          />
          <p className="text-xs text-gray-500">
            Clique para abrir o fluxo completo de upload, extração OCR via
            Tesseract.js e pré-visualização Desktop/Mobile.
          </p>
        </div>

        <CipaCampaignUploadModal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          onSave={(data) => {
            setIsOpen(false);
            toast.success(`Campanha "${data.title}" publicada!`, {
              description: `${data.slides.length} cartaz(es) prontos para exibição na linha do tempo.`,
            });
          }}
        />
      </CipaMotionProvider>
    );
  },
};
