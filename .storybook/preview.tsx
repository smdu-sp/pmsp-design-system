import type { Preview } from "@storybook/react";
import { withThemeByClassName } from "@storybook/addon-themes";
import { INITIAL_VIEWPORTS } from "storybook/viewport";
import "../src/styles/globals.css";

const PMSP_CUSTOM_VIEWPORTS = {
  pmspMobileSm: {
    name: "Munícipe Mobile (360x640)",
    styles: { width: "360px", height: "640px" },
    type: "mobile" as const,
  },
  pmspMobileMd: {
    name: "Munícipe Mobile (390x844)",
    styles: { width: "390px", height: "844px" },
    type: "mobile" as const,
  },
  pmspTablet: {
    name: "Tablet Fiscalização (768x1024)",
    styles: { width: "768px", height: "1024px" },
    type: "tablet" as const,
  },
  pmspDesktopStandard: {
    name: "Desktop Repartição (1366x768)",
    styles: { width: "1366px", height: "768px" },
    type: "desktop" as const,
  },
  pmspDesktopFullHD: {
    name: "Desktop Full HD (1920x1080)",
    styles: { width: "1920px", height: "1080px" },
    type: "desktop" as const,
  },
};

const COMPONENT_IMPORT_MAP: Record<string, string> = {
  // Core
  Button: 'import { Button } from "@/components";',
  Card: 'import { Card } from "@/components";',
  Table: 'import { Table } from "@/components";',
  Dropdown: 'import { Dropdown } from "@/components";',
  Badge: 'import { Badge } from "@/components";',
  Alert: 'import { Alert } from "@/components";',
  Input: 'import { Input, FormField } from "@/components";',
  FormField: 'import { FormField, Input } from "@/components";',
  Textarea: 'import { Textarea } from "@/components";',
  Skeleton: 'import { Skeleton } from "@/components";',
  Modal: 'import { Modal } from "@/components";',
  Tabs: 'import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components";',
  Breadcrumb:
    'import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from "@/components";',
  Tooltip: 'import { Tooltip } from "@/components";',
  AccessibilityBar: 'import { AccessibilityBar } from "@/components";',
  ToastProvider: 'import { ToastProvider, useToast } from "@/components";',

  // Sistema-CAF
  CafCard: 'import { CafCard } from "@/components";',
  CafHeader: 'import { CafHeader } from "@/components";',
  CafTable: 'import { CafTable, CafScoreBadge } from "@/components";',

  // Intranet
  IntranetHeader: 'import { IntranetHeader } from "@/components";',
  IntranetSidebar: 'import { IntranetSidebar } from "@/components";',
  IntranetCard: 'import { IntranetCard } from "@/components";',
  IntranetEventCard: 'import { IntranetEventCard } from "@/components";',
  IntranetPost: 'import { IntranetPost } from "@/components";',

  // CIPA
  CipaAccessibilityBar: 'import { CipaAccessibilityBar } from "@/components";',
  CipaHeader: 'import { CipaHeader } from "@/components";',
  CipaAlertBanner: 'import { CipaAlertBanner } from "@/components";',
  CipaPageHeader: 'import { CipaPageHeader } from "@/components";',
  CipaBackLink: 'import { CipaBackLink } from "@/components";',
  CipaFooter: 'import { CipaFooter } from "@/components";',
  CipaButton: 'import { CipaButton } from "@/components";',
  CipaCard: 'import { CipaCard } from "@/components";',
  CipaAccordion: 'import { CipaAccordion } from "@/components";',
  CipaVideoCard: 'import { CipaVideoCard } from "@/components";',
  CipaCampaignArt: 'import { CipaCampaignArt } from "@/components";',
  CipaCampaignCard: 'import { CipaCampaignCard } from "@/components";',
  CipaCampaignLightbox: 'import { CipaCampaignLightbox } from "@/components";',
  CipaCampaignSlideItem: 'import { CipaCampaignSlideItem } from "@/components";',
  CipaCampaignPreview: 'import { CipaCampaignPreview } from "@/components";',
  CipaCampaignUploadModal: 'import { CipaCampaignUploadModal } from "@/components";',
};

function resolveImportStatement(storyContext: any, code?: string): string {
  const componentName =
    storyContext?.component?.displayName ||
    storyContext?.component?.name ||
    "";

  if (componentName === "Table" && code && (code.includes("<TableHeader") || code.includes("<TableRow"))) {
    return 'import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components";';
  }

  if (componentName && COMPONENT_IMPORT_MAP[componentName]) {
    return COMPONENT_IMPORT_MAP[componentName];
  }

  const title = (storyContext?.title || "").toLowerCase();

  if (title.includes("intranet") && title.includes("sidebar")) {
    return COMPONENT_IMPORT_MAP.IntranetSidebar;
  }
  if (title.includes("intranet") && title.includes("header")) {
    return COMPONENT_IMPORT_MAP.IntranetHeader;
  }
  if (title.includes("intranet") && title.includes("eventcard")) {
    return COMPONENT_IMPORT_MAP.IntranetEventCard;
  }
  if (title.includes("intranet") && title.includes("post")) {
    return COMPONENT_IMPORT_MAP.IntranetPost;
  }
  if (title.includes("intranet") && title.includes("card")) {
    return COMPONENT_IMPORT_MAP.IntranetCard;
  }
  if (title.includes("sistema-caf") && title.includes("header")) {
    return COMPONENT_IMPORT_MAP.CafHeader;
  }
  if (title.includes("sistema-caf") && title.includes("table")) {
    return COMPONENT_IMPORT_MAP.CafTable;
  }
  if (title.includes("sistema-caf") && title.includes("card")) {
    return COMPONENT_IMPORT_MAP.CafCard;
  }
  if (title.includes("table")) {
    if (code && (code.includes("<TableHeader") || code.includes("<TableRow"))) {
      return 'import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components";';
    }
    return COMPONENT_IMPORT_MAP.Table;
  }
  if (title.includes("dropdown")) {
    return COMPONENT_IMPORT_MAP.Dropdown;
  }

  return "";
}

const KNOWN_LUCIDE_ICONS = [
  "MessageCircle",
  "Mail",
  "Phone",
  "HelpCircle",
  "Info",
  "ShieldCheck",
  "ShieldAlert",
  "FileText",
  "AlertTriangle",
  "CheckCircle2",
  "Filter",
  "ReceiptText",
  "Users",
  "FileSpreadsheet",
  "Megaphone",
  "ArrowRight",
  "ArrowLeft",
  "ChevronRight",
  "ChevronLeft",
  "ChevronDown",
  "ChevronUp",
  "MoreVertical",
  "MoreHorizontal",
  "Settings",
  "User",
  "Edit",
  "Copy",
  "Check",
  "Plus",
  "Download",
  "Search",
  "Trash2",
  "ExternalLink",
  "Upload",
  "UploadCloud",
  "Building2",
  "Bell",
  "Layers",
  "CheckSquare",
  "LogOut",
  "Share2",
  "Play",
  "Pencil",
  "X",
  "Send",
  "ImageIcon",
  "Home",
  "CalendarDays",
  "Contact",
  "Newspaper",
  "LifeBuoy",
  "RotateCcw",
  "Eye",
];

function resolveIconImports(code: string): string {
  if (!code) return "";
  const detectedIcons: string[] = [];
  for (const icon of KNOWN_LUCIDE_ICONS) {
    const regex = new RegExp(`<${icon}\\b`);
    if (regex.test(code)) {
      detectedIcons.push(icon);
    }
  }
  if (detectedIcons.length > 0) {
    return `import { ${detectedIcons.join(", ")} } from "lucide-react";`;
  }
  return "";
}

const preview: Preview = {
  parameters: {
    options: {
      storySort: {
        order: [
          "Docs",
          [
            "Introdução",
            "Design Tokens & Cores",
            "Acessibilidade (e-MAG & WCAG)",
            "Iconografia",
            "Changelog",
          ],
          "Core",
          ["Layout", "UI", "Form", "Feedback"],
          "CIPA",
          ["Layout", "UI", "Campanhas", "Templates"],
          "Intranet",
          ["Layout", "UI", "Feed", "Templates"],
          "Sistema-CAF",
          ["Layout", "UI", "Templates"],
        ],
      },
    },
    viewport: {
      viewports: {
        ...PMSP_CUSTOM_VIEWPORTS,
        ...INITIAL_VIEWPORTS,
      },
    },
    a11y: {
      config: {
        rules: [
          { id: "color-contrast", enabled: true },
          { id: "label", enabled: true },
          { id: "button-name", enabled: true },
        ],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      source: {
        type: "dynamic",
        transform: (code: string, storyContext: any) => {
          if (!code) {
            return code;
          }

          let cleanCode = code.trim();

          const centerDivRegex =
            /^<div[^>]*className=["'][^"']*justify-center[^"']*["'][^>]*>\s*([\s\S]*?)\s*<\/div>$/;
          const match = cleanCode.match(centerDivRegex);
          if (match && match[1]) {
            cleanCode = match[1].trim();
          }

          if (cleanCode.includes("import ")) {
            return cleanCode;
          }

          const importLine = resolveImportStatement(storyContext, cleanCode);
          const iconImportLine = resolveIconImports(cleanCode);

          const imports = [importLine, iconImportLine]
            .filter(Boolean)
            .join("\n");
          if (imports) {
            return `${imports}\n\n${cleanCode}`;
          }
          return cleanCode;
        },
      },
    },
  },
  decorators: [
    withThemeByClassName({
      themes: {
        Claro: "",
        Escuro: "dark",
        "Alto Contraste": "high-contrast",
      },
      defaultTheme: "Claro",
      parentSelector: "html",
    }),
  ],
};

export default preview;
