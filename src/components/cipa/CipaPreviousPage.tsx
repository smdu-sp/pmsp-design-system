import * as React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/utils/cn";

export interface CipaPreviousPageProps {
  href?: string;
  label?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}

export function CipaPreviousPage({
  href = "/cipa",
  label = "Voltar para o início",
  onClick,
  className,
}: CipaPreviousPageProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 w-fit h-8 px-2 -ml-2 rounded-lg text-cipa hover:bg-cipa/10 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cipa transition-colors cursor-pointer",
        className,
      )}
    >
      <ArrowLeft size={14} aria-hidden="true" />
      <span className="text-xs font-bold">{label}</span>
    </Link>
  );
}
