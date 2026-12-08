import * as React from "react";
import Link from "next/link";
import { cn } from "@/utils/cn";
import { CIPA_OFFICIAL_EMAIL } from "@/utils/cipa/constants";

export interface CipaFooterProps extends React.HTMLAttributes<HTMLElement> {
  institutionLabel?: string;
  email?: string;
  contactHref?: string;
  contactLabel?: string;
}

export function CipaFooter({
  institutionLabel = "Secretaria Municipal de Urbanismo e Licenciamento — SMUL · Comissão Interna de Prevenção de Acidentes e Assédio (CIPA)",
  email = CIPA_OFFICIAL_EMAIL,
  contactHref = "/cipa/fale-conosco",
  contactLabel = "Canais de Atendimento e Acolhimento",
  className,
  ...props
}: CipaFooterProps) {
  return (
    <footer
      className={cn(
        "flex flex-col justify-center items-center text-center gap-1.5 bg-gray-100 border-t border-gray-200 py-8 px-6 mt-auto",
        className,
      )}
      {...props}
    >
      <p className="text-[13px] font-medium text-gray-800">
        {institutionLabel}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-gray-500">
        <a
          className="hover:text-cipa hover:underline transition-colors cursor-pointer"
          href={`mailto:${email}`}
        >
          {email}
        </a>
        <span aria-hidden="true">·</span>
        <Link
          href={contactHref}
          className="hover:text-cipa hover:underline transition-colors"
        >
          {contactLabel}
        </Link>
      </div>
    </footer>
  );
}
