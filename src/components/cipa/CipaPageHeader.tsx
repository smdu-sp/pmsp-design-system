import * as React from "react";
import { cn } from "@/utils/cn";
import { CipaPreviousPage } from "./CipaPreviousPage";

export interface CipaPageHeaderProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  badge?: string;
  actions?: React.ReactNode;
  showBorder?: boolean;
  backHref?: string;
  backLabel?: string;
  hideBackLink?: boolean;
  onBackClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function CipaPageHeader({
  title,
  description,
  badge,
  actions,
  showBorder = false,
  backHref = "/cipa",
  backLabel = "Voltar para o início",
  hideBackLink = false,
  onBackClick,
  className,
  ...props
}: CipaPageHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 pt-2 pb-6",
        showBorder ? "mb-6 border-b border-gray-200" : "mb-2",
        className,
      )}
      {...props}
    >
      {!hideBackLink && (
        <CipaPreviousPage
          href={backHref}
          label={backLabel}
          onClick={onBackClick}
        />
      )}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          {badge && (
            <span className="text-cipa text-xs uppercase font-bold tracking-widest">
              {badge}
            </span>
          )}
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            {title}
          </h1>
          {description && (
            <p className="text-sm text-gray-600 max-w-[68ch] leading-relaxed">
              {description}
            </p>
          )}
        </div>
        {actions && <div className="shrink-0">{actions}</div>}
      </div>
    </div>
  );
}
