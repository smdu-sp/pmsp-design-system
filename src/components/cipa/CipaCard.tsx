"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Info,
  UserRound,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { getInitials } from "@/utils/cipa/teamUtils";

export type CipaCardVariant =
  | "info"
  | "quick-access"
  | "contact"
  | "contact-highlight"
  | "topic"
  | "member";

export interface CipaCardProps {
  /** Variante visual do card CIPA */
  variant?: CipaCardVariant;
  /** Título principal do card */
  title: string;
  /** Descrição / subtítulo */
  description?: string;
  /** Lista de tópicos (variante `info`) */
  list?: string[];
  /** Ícone exibido no card (`quick-access`, `contact`, `contact-highlight`) */
  icon?: React.ReactNode;
  /** Link de destino (`quick-access`, `contact`, `contact-highlight`) */
  href?: string;
  /** Texto do link/botão de ação */
  actionLabel?: string;
  /** Valor copiável exibido como link mailto ou texto com botão de copiar (`contact`) */
  copyValue?: string;
  /** Estado selecionado para a variante `topic` */
  selected?: boolean;
  /** Callback de clique (`topic`, `quick-access`) */
  onClick?: () => void;
  /** Unidade/setor do integrante (`member`) */
  unit?: string;
  /** Cargo do integrante (`member`) */
  role?: string;
  /** URL da foto do integrante (`member`) */
  photoUrl?: string;
  /** Classes adicionais */
  className?: string;
}

export function CipaCard({
  variant = "info",
  title,
  description,
  list,
  icon,
  href,
  actionLabel,
  copyValue,
  selected = false,
  onClick,
  unit,
  role,
  photoUrl,
  className,
}: CipaCardProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    if (!copyValue) return;
    try {
      await navigator.clipboard.writeText(copyValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard indisponível
    }
  };

  if (variant === "info") {
    return (
      <div
        className={cn(
          "flex flex-col gap-2.5 bg-[#f5f5f7] p-5 rounded-xl border border-gray-200/80",
          className,
        )}
      >
        <h2 className="font-bold text-base sm:text-lg text-gray-900">
          {title}
        </h2>
        {description && (
          <p className="text-sm text-gray-700 leading-relaxed">{description}</p>
        )}
        {list && list.length > 0 && (
          <ul className="flex flex-col gap-1 list-disc pl-4 mt-1">
            {list.map((item, key) => (
              <li className="text-sm text-gray-700" key={key}>
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  if (variant === "quick-access") {
    const content = (
      <article
        className={cn(
          "w-full h-full flex flex-col justify-between p-5 gap-3 bg-white rounded-xl border border-gray-200 shadow-sm group-hover:border-cipa/60 group-hover:shadow-md transition-all",
          className,
        )}
      >
        <div className="flex flex-col items-start gap-2.5">
          {icon && (
            <span className="p-2.5 rounded-lg bg-cipa/10 text-cipa group-hover:bg-cipa/15 transition-colors">
              {icon}
            </span>
          )}
          <h3 className="font-bold text-sm text-gray-900 group-hover:text-cipa transition-colors">
            {title}
          </h3>
          {description && (
            <p className="text-xs text-gray-600 leading-relaxed">
              {description}
            </p>
          )}
        </div>

        <span className="inline-flex items-center gap-1 text-xs font-bold text-cipa pt-1 group-hover:translate-x-0.5 transition-transform">
          {actionLabel || "Acessar"}
          <ArrowRight size={13} aria-hidden="true" />
        </span>
      </article>
    );

    if (href) {
      return (
        <Link
          href={href}
          onClick={onClick}
          className="group w-full h-full flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cipa rounded-xl"
        >
          {content}
        </Link>
      );
    }

    return (
      <button
        type="button"
        onClick={onClick}
        className="group w-full h-full text-left flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cipa rounded-xl cursor-pointer"
      >
        {content}
      </button>
    );
  }

  if (variant === "contact" || variant === "contact-highlight") {
    const isHighlight = variant === "contact-highlight";
    const isMailLink = Boolean(href && !isHighlight);

    return (
      <article
        className={cn(
          "flex flex-1 flex-col justify-between gap-4 rounded-2xl p-6 border transition-all",
          isHighlight
            ? "bg-cipa text-white border-cipa shadow-md"
            : "bg-white text-gray-900 border-gray-200 shadow-sm",
          className,
        )}
      >
        <div className="flex flex-col gap-3">
          <h2 className="flex items-center gap-2.5 text-base font-bold">
            {icon}
            <span>{title}</span>
          </h2>

          {isMailLink && href ? (
            <a
              href={href}
              className="text-sm font-bold text-cipa underline hover:opacity-80 break-all mt-1"
            >
              {description}
            </a>
          ) : (
            description && (
              <p
                className={cn(
                  "text-sm leading-relaxed font-normal",
                  isHighlight ? "text-white/95" : "text-gray-600",
                )}
              >
                {description}
              </p>
            )
          )}
        </div>

        {copyValue && !isHighlight && (
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-cipa" />
                  <span>E-mail copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>{actionLabel || "Copiar e-mail"}</span>
                </>
              )}
            </button>
          </div>
        )}

        {isHighlight && href && (
          <div className="pt-2">
            <a
              href={href}
              className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-full bg-white text-cipa hover:bg-gray-100 transition-colors shadow-sm"
            >
              <span>{actionLabel || "Entrar em contato"}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        )}
      </article>
    );
  }

  if (variant === "topic") {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-expanded={selected}
        className={cn(
          "w-full h-full text-left flex flex-col justify-between gap-3 p-5 border-2 rounded-2xl transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cipa",
          selected
            ? "bg-cipa text-white border-cipa shadow-md"
            : "bg-white text-gray-900 border-cipa/70 hover:border-cipa hover:shadow-sm",
          className,
        )}
      >
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold">{title}</h2>
            <Info
              className={cn(
                "w-4 h-4 shrink-0",
                selected ? "text-white" : "text-cipa",
              )}
              aria-hidden="true"
            />
          </div>
          {description && (
            <p
              className={cn(
                "text-xs leading-relaxed",
                selected ? "text-white/90" : "text-gray-600",
              )}
            >
              {description}
            </p>
          )}
        </div>
        <span
          className={cn(
            "text-[11px] font-bold inline-flex items-center gap-1",
            selected ? "text-white underline" : "text-cipa",
          )}
        >
          {selected ? "Ocultar resumo" : actionLabel || "Saiba mais"}
          <ArrowRight className="w-3 h-3" aria-hidden="true" />
        </span>
      </button>
    );
  }

  // variant === "member"
  const hasRole = Boolean(role && role !== "—");
  return (
    <article
      className={cn(
        "flex flex-col items-center bg-white rounded-xl border border-gray-200 p-3 shadow-sm hover:border-cipa/50 transition-all",
        className,
      )}
    >
      <div className="w-full aspect-[3/4] max-h-40 flex flex-col text-center items-center justify-center rounded-lg gap-2 bg-[#f5f5f7] border border-dashed border-gray-300 p-3 overflow-hidden">
        {photoUrl ? (
          <img
            src={photoUrl}
            alt={title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover rounded-md"
          />
        ) : (
          <>
            <div className="w-11 h-11 rounded-full bg-cipa/10 text-cipa flex items-center justify-center font-bold text-xs">
              {getInitials(title)}
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] text-gray-500 font-normal">
              <UserRound className="w-3 h-3" aria-hidden="true" />
              Foto da equipe
            </span>
          </>
        )}
      </div>
      <div className="flex flex-col text-center gap-0.5 pt-2.5 px-1">
        <p className="font-bold text-xs text-gray-900 leading-snug">{title}</p>
        <p className="text-[11px] text-gray-500">
          {unit && unit !== "—" ? unit : "SMUL"}
        </p>
        {hasRole && (
          <span className="mt-1 inline-block text-[10px] font-bold text-cipa bg-cipa/10 px-2 py-0.5 rounded-full">
            {role}
          </span>
        )}
      </div>
    </article>
  );
}
