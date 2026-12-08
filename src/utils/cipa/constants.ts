import type { CipaNavItem } from "./types";

export const CIPA_OFFICIAL_EMAIL = "cipasmul@prefeitura.sp.gov.br";
export const CIPA_GESTAO_LABEL = "Gestão 2026–2028";

export const CIPA_DEFAULT_NAV_ITEMS: readonly CipaNavItem[] = [
  { label: "Início", href: "/cipa" },
  { label: "Fale conosco", href: "/cipa/fale-conosco" },
  { label: "Informações", href: "/cipa/informacoes" },
  { label: "Campanhas", href: "/cipa/campanhas" },
  { label: "Vídeos", href: "/cipa/videos" },
  { label: "Equipe", href: "/cipa/equipe" },
  { label: "Parcerias", href: "/cipa/parcerias" },
] as const;

export const CIPA_SUGGESTED_TAGS = [
  "Prevenção de Acidentes",
  "Segurança Elétrica",
  "Saúde e Ergonomia",
  "Combate ao Assédio",
  "SIPAT",
  "Campanha CIPA",
] as const;

export const CIPA_CAMPAIGN_MONTHS = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
] as const;

export const CIPA_CAMPAIGN_YEARS = ["2026", "2025"] as const;
