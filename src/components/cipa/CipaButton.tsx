"use client";

import * as React from "react";
import { cn } from "@/utils/cn";

export type CipaButtonVariant = "primary" | "secondary" | "inverse" | "outline";

export interface CipaButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
  /** Texto exibido no botão (compatível com a API original do módulo CIPA) */
  title?: string;
  /** Variante visual do botão CIPA */
  variant?: CipaButtonVariant;
  /** Ícone opcional exibido à direita do texto */
  icon?: React.ReactNode;
  /** Ícone opcional exibido à esquerda do texto */
  leftIcon?: React.ReactNode;
  /** Conteúdo alternativo caso não seja passada a prop `title` */
  children?: React.ReactNode;
}

const VARIANT_CLASSES: Record<CipaButtonVariant, string> = {
  primary: "bg-cipa hover:bg-cipa-hover text-white font-bold px-4 py-2 shadow-sm",
  secondary: "bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold px-4 py-2",
  inverse: "bg-white hover:bg-gray-100 text-cipa font-bold px-3.5 py-1.5 shadow-sm",
  outline:
    "bg-white hover:bg-cipa/10 text-cipa border border-cipa font-bold px-4 py-2",
};

export const CipaButton = React.forwardRef<HTMLButtonElement, CipaButtonProps>(
  (
    {
      title,
      children,
      onClick,
      icon,
      leftIcon,
      variant = "primary",
      className,
      type = "button",
      disabled = false,
      ...props
    },
    ref,
  ) => {
    const label = title ?? children;

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        onClick={onClick}
        className={cn(
          "rounded-full cursor-pointer inline-flex justify-center items-center text-center gap-2 text-xs transition-all ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cipa disabled:opacity-50 disabled:cursor-not-allowed",
          VARIANT_CLASSES[variant],
          className,
        )}
        {...props}
      >
        {leftIcon}
        {label && <span>{label}</span>}
        {icon}
      </button>
    );
  },
);

CipaButton.displayName = "CipaButton";
