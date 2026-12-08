"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { CIPA_DEFAULT_NAV_ITEMS } from "@/utils/cipa/constants";
import type { CipaNavItem } from "@/utils/cipa/types";

export interface CipaHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Itens de navegação exibidos no header desktop e no menu mobile */
  items?: readonly CipaNavItem[];
  /** Caminho ativo atual para destacar o item selecionado (ex.: "/cipa/campanhas") */
  activeHref?: string;
  /** Título principal da marca */
  brandTitle?: string;
  /** Subtítulo institucional abaixo da marca */
  brandSubtitle?: string;
  /** Caminho do logotipo (padrão: "/cipa/logo-cipa.svg") */
  logoSrc?: string;
  /** Elemento de logo customizado (substitui `logoSrc`) */
  logo?: React.ReactNode;
  /** URL do link da marca */
  homeHref?: string;
  /** Callback acionado ao clicar em um item de navegação (previne navegação real se fornecido) */
  onNavigate?: (href: string, item?: CipaNavItem) => void;
}

function isNavItemActive(pathname: string | undefined, href: string): boolean {
  if (!pathname) return false;
  return (
    pathname === href ||
    pathname === `${href}/` ||
    (href !== "/cipa" && pathname.startsWith(href))
  );
}

function NavLinkItem({
  item,
  isActive,
  variant,
  onClick,
}: {
  item: CipaNavItem;
  isActive: boolean;
  variant: "desktop" | "mobile";
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const baseClass =
    variant === "desktop"
      ? "text-sm font-bold px-2.5 py-1.5 lg:px-3.5 rounded-full whitespace-nowrap transition-all duration-200 block"
      : "text-sm font-bold px-4 py-2.5 rounded-lg transition-all duration-200 block";

  const stateClass = isActive
    ? "bg-cipa text-white shadow-sm"
    : "text-gray-900 hover:text-green-700 hover:bg-gray-100";

  return (
    <li>
      <Link
        href={item.href}
        aria-current={isActive ? "page" : undefined}
        onClick={onClick}
        className={`${baseClass} ${stateClass}`}
      >
        {item.label}
      </Link>
    </li>
  );
}

export function CipaHeader({
  items = CIPA_DEFAULT_NAV_ITEMS,
  activeHref = "/cipa",
  brandTitle = "CIPA SMUL",
  brandSubtitle = "Prevenção de acidentes e assédio",
  logoSrc = "/cipa/logo-cipa.svg",
  logo,
  homeHref = "/cipa",
  onNavigate,
  className,
  ...props
}: CipaHeaderProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const headerRef = React.useRef<HTMLDivElement>(null);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  React.useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleItemClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    item?: CipaNavItem,
  ) => {
    setIsOpen(false);
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href, item);
    }
  };

  return (
    <div
      ref={headerRef}
      className={cn("sticky top-0 z-50 bg-white shadow-sm relative", className)}
      {...props}
    >
      <header className="max-w-[1180px] mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <Link
          href={homeHref}
          onClick={(e) => handleItemClick(e, homeHref)}
          className="flex items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cipa"
        >
          {logo ?? (
            <img
              src={logoSrc}
              alt={`Logo ${brandTitle}`}
              width={30}
              height={30}
              className="w-[30px] h-[30px] object-contain"
            />
          )}
          <div className="flex flex-col">
            <span className="text-base font-bold leading-tight text-gray-900">
              {brandTitle}
            </span>
            <span className="text-[0.55rem] text-gray-600">{brandSubtitle}</span>
          </div>
        </Link>

        {/* Menu Desktop */}
        <nav aria-label="Navegação principal" className="hidden md:block">
          <ul className="flex items-center gap-1.5 lg:gap-3 transition-all duration-300">
            {items.map((item) => (
              <NavLinkItem
                key={item.href}
                item={item}
                isActive={isNavItemActive(activeHref, item.href)}
                variant="desktop"
                onClick={(e) => handleItemClick(e, item.href, item)}
              />
            ))}
          </ul>
        </nav>

        {/* Botão Hamburguer Mobile */}
        <button
          type="button"
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-controls="cipa-mobile-menu"
          className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-cipa transition-colors cursor-pointer"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Dropdown Menu Mobile */}
      <div
        id="cipa-mobile-menu"
        className={`absolute top-full left-0 w-full md:hidden grid transition-all duration-300 ease-in-out bg-white border-gray-100 shadow-xl z-50 ${
          isOpen
            ? "grid-rows-[1fr] opacity-100 border-t py-4 pointer-events-auto"
            : "grid-rows-[0fr] opacity-0 border-t-0 py-0 pointer-events-none"
        }`}
      >
        <div className="overflow-hidden px-6">
          <ul className="flex flex-col gap-2">
            {items.map((item) => (
              <NavLinkItem
                key={item.href}
                item={item}
                isActive={isNavItemActive(activeHref, item.href)}
                variant="mobile"
                onClick={(e) => handleItemClick(e, item.href, item)}
              />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
