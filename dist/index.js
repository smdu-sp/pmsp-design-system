'use strict';

var React10 = require('react');
var reactSlot = require('@radix-ui/react-slot');
var lucideReact = require('lucide-react');
var clsx = require('clsx');
var tailwindMerge = require('tailwind-merge');
var classVarianceAuthority = require('class-variance-authority');
var Link2 = require('next/link');
var reactDom = require('react-dom');
var framerMotion = require('framer-motion');
var sonner = require('sonner');

function _interopDefault (e) { return e && e.__esModule ? e : { default: e }; }

function _interopNamespace(e) {
  if (e && e.__esModule) return e;
  var n = Object.create(null);
  if (e) {
    Object.keys(e).forEach(function (k) {
      if (k !== 'default') {
        var d = Object.getOwnPropertyDescriptor(e, k);
        Object.defineProperty(n, k, d.get ? d : {
          enumerable: true,
          get: function () { return e[k]; }
        });
      }
    });
  }
  n.default = e;
  return Object.freeze(n);
}

var React10__namespace = /*#__PURE__*/_interopNamespace(React10);
var Link2__default = /*#__PURE__*/_interopDefault(Link2);

// src/components/core/Button.tsx
function cn(...inputs) {
  return tailwindMerge.twMerge(clsx.clsx(inputs));
}
var buttonVariants = classVarianceAuthority.cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none cursor-pointer",
  {
    variants: {
      variant: {
        primary: "bg-slate-900 text-white shadow-sm hover:bg-slate-800 active:scale-[0.98] focus-visible:ring-slate-950 dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-100",
        secondary: "bg-slate-100 text-slate-900 border border-slate-200 hover:bg-slate-200 active:scale-[0.98] focus-visible:ring-slate-400 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700 dark:hover:bg-slate-700",
        "intranet-primary": "bg-[#0b3299] text-white shadow-xs hover:bg-[#082878] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#0b3299] focus-visible:ring-offset-2",
        "intranet-secondary": "bg-white text-[#0b3299] border border-slate-200 hover:bg-slate-50 hover:border-slate-300 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#0b3299] focus-visible:ring-offset-2 shadow-xs"
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4 py-2 text-sm",
        lg: "h-12 px-6 text-base"
      },
      rounded: {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        full: "rounded-full"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      rounded: "md"
    }
  }
);
function normalizeButtonRounded(rounded) {
  if (typeof rounded === "boolean") {
    return rounded ? "full" : "none";
  }
  return rounded ?? "md";
}
function resolveCssVariableOrValue(value, defaultUnit = "px") {
  if (value === void 0 || value === null) return void 0;
  if (typeof value === "number") return `${value}${defaultUnit}`;
  const trimmed = String(value).trim();
  if (!trimmed) return void 0;
  if (trimmed.startsWith("--")) return `var(${trimmed})`;
  return trimmed;
}
function resolveButtonStyles({
  backgroundColor,
  textColor,
  borderRadius,
  style,
  rawProps
}) {
  const rawBg = backgroundColor ?? rawProps?.["background-color"];
  const resolvedBg = resolveCssVariableOrValue(rawBg);
  const rawTextColor = textColor ?? rawProps?.["text-color"];
  const resolvedTextColor = resolveCssVariableOrValue(rawTextColor);
  const rawBr = borderRadius ?? rawProps?.["border-radius"];
  const resolvedBr = resolveCssVariableOrValue(rawBr);
  const dynamicStyles = {
    ...resolvedBg ? { backgroundColor: resolvedBg } : {},
    ...resolvedTextColor ? { color: resolvedTextColor } : {},
    ...resolvedBr ? { borderRadius: resolvedBr } : {},
    ...style
  };
  return Object.keys(dynamicStyles).length > 0 ? dynamicStyles : void 0;
}
function resolveButtonIconFlags({
  iconLeft = false,
  iconRight = false,
  rawProps
}) {
  const showIconLeft = Boolean(iconLeft || rawProps?.["icon-left"]);
  const showIconRight = Boolean(iconRight || rawProps?.["icon-right"]);
  return { showIconLeft, showIconRight };
}
function resolveButtonVariant(variant, theme) {
  if (variant === "intranet-primary" || variant === "intranet-secondary") {
    return variant;
  }
  if (theme === "intranet") {
    return variant === "secondary" ? "intranet-secondary" : "intranet-primary";
  }
  return variant ?? void 0;
}

// src/components/core/Button.tsx
var Button = React10__namespace.forwardRef(
  ({
    className,
    variant,
    theme,
    size,
    rounded = "md",
    asChild = false,
    backgroundColor,
    textColor,
    borderRadius,
    iconLeft = false,
    iconRight = false,
    leftIcon,
    rightIcon,
    isLoading = false,
    loadingText = "Carregando...",
    disabled,
    style,
    children,
    onClick,
    ...props
  }, ref) => {
    const Comp = asChild ? reactSlot.Slot : "button";
    const normalizedRounded = normalizeButtonRounded(rounded);
    const resolvedVariant = resolveButtonVariant(variant, theme);
    const dynamicStyles = resolveButtonStyles({
      backgroundColor,
      textColor,
      borderRadius,
      style,
      rawProps: props
    });
    const { showIconLeft, showIconRight } = resolveButtonIconFlags({
      iconLeft,
      iconRight,
      rawProps: props
    });
    const isEffectivelyDisabled = Boolean(disabled || isLoading);
    const handleClick = (e) => {
      if (isEffectivelyDisabled) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      onClick?.(e);
    };
    if (asChild) {
      return /* @__PURE__ */ React10__namespace.createElement(
        Comp,
        {
          className: cn(buttonVariants({ variant: resolvedVariant, size, rounded: normalizedRounded, className })),
          style: dynamicStyles,
          ref,
          "aria-busy": isLoading ? "true" : void 0,
          "aria-disabled": isEffectivelyDisabled ? "true" : void 0,
          onClick: handleClick,
          ...props
        },
        children
      );
    }
    return /* @__PURE__ */ React10__namespace.createElement(
      Comp,
      {
        className: cn(buttonVariants({ variant: resolvedVariant, size, rounded: normalizedRounded, className })),
        style: dynamicStyles,
        ref,
        disabled: isEffectivelyDisabled,
        "aria-busy": isLoading ? "true" : void 0,
        "aria-disabled": isEffectivelyDisabled ? "true" : void 0,
        onClick: handleClick,
        ...props
      },
      isLoading && /* @__PURE__ */ React10__namespace.createElement("span", { className: "inline-flex shrink-0 animate-spin", "aria-hidden": "true" }, /* @__PURE__ */ React10__namespace.createElement(lucideReact.Loader2, { className: "w-4 h-4" })),
      isLoading && loadingText && /* @__PURE__ */ React10__namespace.createElement("span", { className: "sr-only" }, loadingText),
      !isLoading && showIconLeft && leftIcon && /* @__PURE__ */ React10__namespace.createElement("span", { className: "inline-flex shrink-0", "aria-hidden": "true" }, leftIcon),
      children,
      !isLoading && showIconRight && rightIcon && /* @__PURE__ */ React10__namespace.createElement("span", { className: "inline-flex shrink-0", "aria-hidden": "true" }, rightIcon)
    );
  }
);
Button.displayName = "Button";
var cardVariants = classVarianceAuthority.cva(
  "rounded-2xl border border-slate-200/80 bg-slate-50/80 text-slate-900 transition-all p-5 sm:p-6 md:p-7 shadow-xs w-full max-w-full sm:max-w-md",
  {
    variants: {
      variant: {
        text: "flex flex-col justify-center text-left",
        file: "flex flex-col items-center justify-center",
        "quick-access": "group flex flex-col justify-start text-left hover:border-slate-300 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 no-underline",
        media: "group flex flex-col justify-start text-left p-4 sm:p-5 transition-all duration-200 hover:border-slate-300 hover:shadow-md",
        caf: "group flex items-center gap-4 sm:gap-5 bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-xs hover:border-slate-300 hover:shadow-sm hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 text-left cursor-pointer no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2",
        "intranet-birthday": "bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-2xs hover:border-slate-300 hover:shadow-xs transition-all text-left flex flex-col justify-between w-full max-w-sm",
        "intranet-action": "bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-2xs hover:border-slate-300 hover:shadow-xs transition-all text-left flex flex-col justify-between w-full max-w-sm",
        "intranet-text": "bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-2xs hover:border-slate-300 hover:shadow-xs transition-all text-left flex flex-col w-full max-w-sm"
      }
    },
    defaultVariants: {
      variant: "text"
    }
  }
);
function resolveCardStyles({
  backgroundColor,
  textColor,
  borderRadius,
  style
}) {
  const resolvedBg = backgroundColor ? backgroundColor.startsWith("--") ? `var(${backgroundColor})` : backgroundColor : void 0;
  const resolvedTextColor = textColor ? textColor.startsWith("--") ? `var(${textColor})` : textColor : void 0;
  const resolvedBr = typeof borderRadius === "number" ? `${borderRadius}px` : borderRadius ? borderRadius.startsWith("--") ? `var(${borderRadius})` : borderRadius : void 0;
  const dynamicStyles = {
    ...resolvedBg ? { backgroundColor: resolvedBg } : {},
    ...resolvedTextColor ? { color: resolvedTextColor } : {},
    ...resolvedBr ? { borderRadius: resolvedBr } : {},
    ...style
  };
  return Object.keys(dynamicStyles).length > 0 ? dynamicStyles : void 0;
}
function resolveCardLink({
  variant,
  href,
  route,
  rel,
  target
}) {
  const isLink = variant === "quick-access" || Boolean(href) && variant !== "file" || variant === "caf" && Boolean(href || route && route !== "/");
  const linkHref = href || route || "/";
  const resolvedRel = rel ?? (target === "_blank" ? "noopener noreferrer" : void 0);
  return { isLink, linkHref, resolvedRel };
}
function resolveCardAriaIds(id, title, subtitle) {
  return {
    titleId: title ? `card-title-${id}` : void 0,
    subtitleId: subtitle ? `card-subtitle-${id}` : void 0,
    fileInputId: `card-file-input-${id}`,
    uploadStatusId: `card-upload-status-${id}`
  };
}
function useCardUpload({
  uploadText = "Arraste aqui o cartaz do m\xEAs",
  onUploadTextChange,
  controlledFile,
  onFileSelect
}) {
  const fileInputRef = React10__namespace.useRef(null);
  const textInputRef = React10__namespace.useRef(null);
  const [internalFile, setInternalFile] = React10__namespace.useState(null);
  const [previewUrl, setPreviewUrl] = React10__namespace.useState(null);
  const [isDragging, setIsDragging] = React10__namespace.useState(false);
  const [currentUploadText, setCurrentUploadText] = React10__namespace.useState(uploadText);
  const [isEditingUploadText, setIsEditingUploadText] = React10__namespace.useState(false);
  const [tempUploadText, setTempUploadText] = React10__namespace.useState(uploadText);
  React10__namespace.useEffect(() => {
    setCurrentUploadText(uploadText);
    if (!isEditingUploadText) {
      setTempUploadText(uploadText);
    }
  }, [uploadText, isEditingUploadText]);
  React10__namespace.useEffect(() => {
    if (isEditingUploadText) {
      textInputRef.current?.focus();
      textInputRef.current?.select();
    }
  }, [isEditingUploadText]);
  const handleSaveUploadText = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setIsEditingUploadText(false);
    setCurrentUploadText(tempUploadText);
    onUploadTextChange?.(tempUploadText);
  };
  const handleCancelUploadText = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setIsEditingUploadText(false);
    setTempUploadText(currentUploadText);
  };
  const activeFile = controlledFile !== void 0 ? controlledFile : internalFile;
  const fileName = typeof activeFile === "string" ? "Imagem carregada" : activeFile?.name;
  React10__namespace.useEffect(() => {
    if (!activeFile) {
      setPreviewUrl(null);
      return;
    }
    if (typeof activeFile === "string") {
      setPreviewUrl(activeFile);
      return;
    }
    if (activeFile.type.startsWith("image/")) {
      const objectUrl = URL.createObjectURL(activeFile);
      setPreviewUrl(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    } else {
      setPreviewUrl(null);
    }
  }, [activeFile]);
  const handleFileChosen = (selectedFile) => {
    if (controlledFile === void 0) {
      setInternalFile(selectedFile);
    }
    onFileSelect?.(selectedFile);
  };
  const handleInputChange = (e) => {
    const selected = e.target.files?.[0] || null;
    handleFileChosen(selected);
  };
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFile = e.dataTransfer.files[0];
      handleFileChosen(droppedFile);
    }
  };
  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };
  const handleDropzoneKeyDown = (e) => {
    if (isEditingUploadText) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerFileInput();
    }
  };
  const removeFile = (e) => {
    e.stopPropagation();
    handleFileChosen(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };
  return {
    fileInputRef,
    textInputRef,
    activeFile,
    fileName,
    previewUrl,
    isDragging,
    currentUploadText,
    isEditingUploadText,
    setIsEditingUploadText,
    tempUploadText,
    setTempUploadText,
    handleSaveUploadText,
    handleCancelUploadText,
    handleInputChange,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    triggerFileInput,
    handleDropzoneKeyDown,
    removeFile
  };
}

// src/utils/intranetCard.ts
var INTRANET_AVATAR_COLORS = {
  yellow: "#b57a18",
  pink: "#db2777",
  purple: "#7c3aed",
  blue: "#0b3299",
  teal: "#0d9488"};
var INTRANET_CARD_SAMPLE_NOTICES = [
  {
    id: "aviso-cadastro",
    title: "J\xE1 conferiu se o seu cadastro est\xE1 atualizado?",
    date: "05 jul"
  },
  {
    id: "aviso-horario",
    title: "Novo hor\xE1rio de atendimento presencial",
    date: "01 jul"
  }
];
function getIntranetInitials(name) {
  if (!name) return "US";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "US";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
function getIntranetAvatarColor(key) {
  if (!key) return INTRANET_AVATAR_COLORS.blue;
  const colors = [
    INTRANET_AVATAR_COLORS.yellow,
    INTRANET_AVATAR_COLORS.pink,
    INTRANET_AVATAR_COLORS.purple,
    INTRANET_AVATAR_COLORS.teal,
    INTRANET_AVATAR_COLORS.blue
  ];
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = key.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % colors.length;
  return colors[index];
}
var PT_MONTHS_MAP = {
  janeiro: 0,
  jan: 0,
  fevereiro: 1,
  fev: 1,
  marco: 2,
  mar\u00E7o: 2,
  mar: 2,
  abril: 3,
  abr: 3,
  maio: 4,
  mai: 4,
  junho: 5,
  jun: 5,
  julho: 6,
  jul: 6,
  agosto: 7,
  ago: 7,
  setembro: 8,
  set: 8,
  outubro: 9,
  out: 9,
  novembro: 10,
  nov: 10,
  dezembro: 11,
  dez: 11
};
function resolveReferenceDate(ref) {
  if (!ref) return /* @__PURE__ */ new Date();
  if (ref instanceof Date) return ref;
  const parsed = new Date(ref);
  return isNaN(parsed.getTime()) ? /* @__PURE__ */ new Date() : parsed;
}
function parseBirthdayDayMonth(birthdayDate) {
  if (!birthdayDate) return null;
  if (birthdayDate instanceof Date) {
    if (isNaN(birthdayDate.getTime())) return null;
    return { day: birthdayDate.getDate(), month: birthdayDate.getMonth() };
  }
  const clean = String(birthdayDate).trim().toLowerCase();
  const ptMatch = clean.match(/^(\d{1,2})\s*(?:de|\/|-)?\s*([a-záéíóúç]+)/i);
  if (ptMatch) {
    const day = parseInt(ptMatch[1], 10);
    const monthStr = ptMatch[2].normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (monthStr in PT_MONTHS_MAP) {
      const month = PT_MONTHS_MAP[monthStr];
      if (day >= 1 && day <= 31) {
        return { day, month };
      }
    }
  }
  const numMatch = clean.match(/^(\d{1,2})[\/\-](\d{1,2})(?:[\/\-](\d{2,4}))?$/);
  if (numMatch) {
    const day = parseInt(numMatch[1], 10);
    const month = parseInt(numMatch[2], 10) - 1;
    if (day >= 1 && day <= 31 && month >= 0 && month <= 11) {
      return { day, month };
    }
  }
  const isoMatch = clean.match(/^(\d{4})[\-](\d{1,2})[\-](\d{1,2})/);
  if (isoMatch) {
    const month = parseInt(isoMatch[2], 10) - 1;
    const day = parseInt(isoMatch[3], 10);
    if (day >= 1 && day <= 31 && month >= 0 && month <= 11) {
      return { day, month };
    }
  }
  const fallbackDate = new Date(clean);
  if (!isNaN(fallbackDate.getTime())) {
    return { day: fallbackDate.getDate(), month: fallbackDate.getMonth() };
  }
  return null;
}
function isBirthdayToday(birthdayDate, referenceDate = /* @__PURE__ */ new Date()) {
  if (!birthdayDate) return false;
  const parsed = parseBirthdayDayMonth(birthdayDate);
  if (!parsed) return false;
  const targetDay = referenceDate.getDate();
  const targetMonth = referenceDate.getMonth();
  return parsed.day === targetDay && parsed.month === targetMonth;
}
function formatTodayAsBirthdayDate(date = /* @__PURE__ */ new Date()) {
  const day = date.getDate();
  const months = [
    "Janeiro",
    "Fevereiro",
    "Mar\xE7o",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro"
  ];
  return `${day} de ${months[date.getMonth()]}`;
}
function getIntranetCardContainerClass(variant = "birthday", className) {
  return cn(
    "bg-white rounded-2xl border border-slate-200/90 shadow-2xs transition-all duration-200",
    "hover:border-slate-300 hover:shadow-xs",
    variant === "birthday" ? "p-5 sm:p-6 flex flex-col justify-between w-full max-w-sm min-h-[300px]" : "p-5 sm:p-6 flex flex-col w-full max-w-sm",
    className
  );
}
function resolveIntranetCardProps({
  title,
  name,
  subtitle,
  department,
  avatar,
  avatarInitials,
  avatarSrc,
  avatarColor,
  badge,
  date,
  referenceDate,
  felicitations,
  status,
  items,
  emptyText,
  description,
  children,
  backgroundColor,
  borderRadius,
  style
}) {
  const effectiveName = name || title || "Servidor";
  const effectiveDept = department || subtitle;
  const effectiveStatus = felicitations || status;
  const effectiveTextTitle = title || (name && name !== "Servidor" ? name : "Comunicados recentes");
  const effectiveItems = items && items.length > 0 ? items : !emptyText && !description && !children ? INTRANET_CARD_SAMPLE_NOTICES : items;
  const resolvedInitials = avatarInitials || avatar?.initials || getIntranetInitials(effectiveName);
  const resolvedAvatarSrc = avatarSrc || avatar?.src;
  const resolvedAvatarColor = avatarColor || avatar?.color || getIntranetAvatarColor(effectiveName);
  const isToday = isBirthdayToday(date, resolveReferenceDate(referenceDate));
  const hasBadge = badge === false ? false : typeof badge === "string" && badge.toLowerCase() !== "hoje" ? true : isToday;
  const badgeText = typeof badge === "string" && badge.toLowerCase() !== "hoje" ? badge : "hoje";
  const displayDate = date instanceof Date ? formatTodayAsBirthdayDate(date) : date;
  const inlineStyles = {
    ...backgroundColor ? { backgroundColor } : {},
    ...borderRadius !== void 0 ? {
      borderRadius: typeof borderRadius === "number" ? `${borderRadius}px` : borderRadius
    } : {},
    ...style
  };
  return {
    effectiveName,
    effectiveDept,
    effectiveStatus,
    effectiveTextTitle,
    effectiveItems,
    resolvedInitials,
    resolvedAvatarSrc,
    resolvedAvatarColor,
    isToday,
    hasBadge,
    badgeText,
    displayDate,
    inlineStyles: Object.keys(inlineStyles).length > 0 ? inlineStyles : void 0
  };
}

// src/components/intranet/IntranetCard.tsx
var IntranetCard = React10__namespace.forwardRef(
  ({
    className,
    variant = "birthday",
    title,
    name,
    subtitle,
    department,
    avatar,
    avatarInitials,
    avatarSrc,
    avatarColor,
    badge,
    date,
    referenceDate,
    felicitations,
    status,
    buttonText = "Parabenizar",
    buttonIcon,
    buttonVariant = "intranet-primary",
    buttonDisabled = false,
    onButtonClick,
    items,
    emptyText,
    description,
    borderRadius,
    backgroundColor,
    style,
    children,
    ...props
  }, ref) => {
    const isBirthdayVariant = variant === "birthday";
    const {
      effectiveName,
      effectiveDept,
      effectiveStatus,
      effectiveTextTitle,
      effectiveItems,
      resolvedInitials,
      resolvedAvatarSrc,
      resolvedAvatarColor,
      hasBadge,
      badgeText,
      displayDate,
      inlineStyles
    } = resolveIntranetCardProps({
      title,
      name,
      subtitle,
      department,
      avatar,
      avatarInitials,
      avatarSrc,
      avatarColor,
      badge,
      date,
      referenceDate,
      felicitations,
      status,
      items,
      emptyText,
      description,
      children,
      backgroundColor,
      borderRadius,
      style
    });
    return /* @__PURE__ */ React10__namespace.createElement("article", { ref, className: getIntranetCardContainerClass(variant, className), style: inlineStyles, ...props }, isBirthdayVariant ? /* @__PURE__ */ React10__namespace.createElement(React10__namespace.Fragment, null, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-start gap-3.5" }, /* @__PURE__ */ React10__namespace.createElement(
      "div",
      {
        className: "shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-white font-bold text-sm select-none shadow-2xs overflow-hidden",
        style: {
          backgroundColor: resolvedAvatarSrc ? "transparent" : resolvedAvatarColor
        },
        "aria-hidden": "true"
      },
      resolvedAvatarSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        /* @__PURE__ */ React10__namespace.createElement("img", { src: resolvedAvatarSrc, alt: avatar?.alt || effectiveName, className: "w-full h-full object-cover" })
      ) : /* @__PURE__ */ React10__namespace.createElement("span", null, resolvedInitials)
    ), /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React10__namespace.createElement("h3", { className: "text-sm sm:text-base font-bold text-slate-900 tracking-tight leading-snug truncate", title: effectiveName }, effectiveName), hasBadge && /* @__PURE__ */ React10__namespace.createElement("div", { className: "mt-1" }, /* @__PURE__ */ React10__namespace.createElement("span", { className: "inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#0d9488] text-white leading-tight shadow-2xs" }, /* @__PURE__ */ React10__namespace.createElement("span", { className: "sr-only" }, "Aniversariante de "), badgeText)), effectiveDept && /* @__PURE__ */ React10__namespace.createElement("p", { className: cn("text-xs text-slate-500 font-normal leading-relaxed wrap-break-word", hasBadge ? "mt-1.5" : "mt-1") }, effectiveDept))), children, /* @__PURE__ */ React10__namespace.createElement("div", { className: "mt-6 pt-2" }, (displayDate || effectiveStatus) && /* @__PURE__ */ React10__namespace.createElement("div", { className: "mb-3.5" }, displayDate && /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-sm font-bold text-slate-900 leading-tight" }, displayDate), effectiveStatus && /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-xs text-slate-500 font-normal mt-0.5 leading-tight" }, effectiveStatus)), /* @__PURE__ */ React10__namespace.createElement(
      Button,
      {
        theme: "intranet",
        variant: buttonVariant,
        disabled: buttonDisabled,
        onClick: onButtonClick,
        "aria-label": `${buttonText}: ${effectiveName}`,
        className: "w-full text-sm font-semibold py-2.5 rounded-lg shadow-2xs transition-transform active:scale-[0.99]"
      },
      buttonIcon && /* @__PURE__ */ React10__namespace.createElement("span", { className: "mr-1.5 shrink-0", "aria-hidden": "true" }, buttonIcon),
      buttonText
    ))) : (
      /* Variante com Apenas Textos (Comunicados Recentes / Avisos / Feed) */
      /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col w-full h-full justify-between" }, /* @__PURE__ */ React10__namespace.createElement("div", null, effectiveTextTitle && /* @__PURE__ */ React10__namespace.createElement("h3", { className: "text-base sm:text-lg font-bold text-slate-900 tracking-tight leading-snug mb-3.5" }, effectiveTextTitle), description && /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-xs sm:text-sm text-slate-600 mb-3 leading-relaxed" }, description), effectiveItems && effectiveItems.length > 0 ? /* @__PURE__ */ React10__namespace.createElement("ul", { className: "space-y-4" }, effectiveItems.map((item, index) => {
        const itemId = item.id || `item-${index}`;
        const isClickable = Boolean(item.href || item.onClick);
        const content = /* @__PURE__ */ React10__namespace.createElement("div", null, /* @__PURE__ */ React10__namespace.createElement("p", { className: cn("text-sm font-bold text-slate-900 leading-snug transition-colors", isClickable && "hover:text-[#0b3299] group-hover:text-[#0b3299]") }, item.title), item.date && /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-xs text-slate-500 font-normal leading-none pt-1.5" }, item.date), item.subtitle && /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-xs text-slate-600 leading-relaxed pt-1" }, item.subtitle));
        return /* @__PURE__ */ React10__namespace.createElement("li", { key: itemId, className: "group" }, item.href ? /* @__PURE__ */ React10__namespace.createElement("a", { href: item.href, className: "block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299] rounded-md transition-colors" }, content) : item.onClick ? /* @__PURE__ */ React10__namespace.createElement(
          "button",
          {
            type: "button",
            onClick: item.onClick,
            className: "w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299] rounded-md transition-colors cursor-pointer"
          },
          content
        ) : content);
      })) : emptyText ? /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-sm text-slate-500 font-normal py-1" }, emptyText) : null, children))
    ));
  }
);
IntranetCard.displayName = "IntranetCard";

// src/components/core/Card.tsx
var Card = React10__namespace.forwardRef(
  ({
    className,
    variant = "text",
    asChild = false,
    route = "/",
    href,
    icon,
    selectedIcon,
    target,
    rel,
    title,
    subtitle,
    description,
    items,
    listType = "ul",
    uploadText = "Arraste aqui o cartaz do m\xEAs",
    editableUploadText = false,
    onUploadTextChange,
    fileIcon,
    accept = "image/*",
    file: controlledFile,
    onFileSelect,
    image,
    imageAlt,
    thumbnail,
    thumbnailText = "Miniatura do v\xEDdeo",
    thumbnailIcon,
    status,
    backgroundColor,
    textColor,
    borderRadius,
    name,
    department,
    avatar,
    avatarInitials,
    avatarSrc,
    avatarColor,
    badge,
    date,
    referenceDate,
    felicitations,
    buttonText = "Parabenizar",
    buttonIcon,
    onButtonClick,
    cardItems,
    emptyText,
    style,
    children,
    ...props
  }, ref) => {
    if (variant === "intranet-birthday" || variant === "intranet-action" || variant === "intranet-text") {
      return /* @__PURE__ */ React10__namespace.createElement(
        IntranetCard,
        {
          ref,
          variant: variant === "intranet-text" ? "text" : "birthday",
          title,
          name,
          subtitle,
          department,
          avatar,
          avatarInitials,
          avatarSrc,
          avatarColor,
          badge,
          date,
          referenceDate,
          felicitations,
          buttonText,
          buttonIcon,
          onButtonClick,
          items: cardItems,
          emptyText,
          description,
          className,
          backgroundColor,
          borderRadius,
          style,
          ...props
        },
        children
      );
    }
    const generatedId = React10__namespace.useId();
    const effectiveSubtitle = subtitle || description;
    const { titleId, subtitleId, fileInputId, uploadStatusId } = resolveCardAriaIds(generatedId, title, effectiveSubtitle);
    const { isLink, linkHref, resolvedRel } = resolveCardLink({
      variant,
      href,
      route,
      rel,
      target
    });
    const {
      fileInputRef,
      textInputRef,
      activeFile,
      fileName,
      previewUrl,
      isDragging,
      currentUploadText,
      isEditingUploadText,
      setIsEditingUploadText,
      tempUploadText,
      setTempUploadText,
      handleSaveUploadText,
      handleCancelUploadText,
      handleInputChange,
      handleDragOver,
      handleDragLeave,
      handleDrop,
      triggerFileInput,
      handleDropzoneKeyDown,
      removeFile
    } = useCardUpload({
      uploadText,
      onUploadTextChange,
      controlledFile,
      onFileSelect
    });
    const commonStyles = resolveCardStyles({
      backgroundColor,
      textColor,
      borderRadius,
      style
    });
    const content = /* @__PURE__ */ React10__namespace.createElement(React10__namespace.Fragment, null, variant === "media" ? /* @__PURE__ */ React10__namespace.createElement("div", { className: "w-full flex flex-col items-start" }, image || thumbnail ? typeof (image || thumbnail) === "string" ? /* @__PURE__ */ React10__namespace.createElement("div", { className: "relative w-full h-36 sm:h-40 rounded-xl overflow-hidden border border-slate-200 shadow-xs bg-slate-100" }, /* @__PURE__ */ React10__namespace.createElement(
      "img",
      {
        src: image || thumbnail,
        alt: imageAlt || title || "Miniatura do v\xEDdeo",
        className: "w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      }
    ), /* @__PURE__ */ React10__namespace.createElement("div", { className: "absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "w-10 h-10 rounded-full bg-white/95 text-slate-800 flex items-center justify-center shadow-md transition-transform duration-200 group-hover:scale-110" }, /* @__PURE__ */ React10__namespace.createElement(lucideReact.Play, { className: "w-4 h-4 ml-0.5 fill-current text-slate-800", "aria-hidden": "true" })))) : React10__namespace.isValidElement(image || thumbnail) ? /* @__PURE__ */ React10__namespace.createElement("div", { className: "relative w-full h-36 sm:h-40 rounded-xl overflow-hidden border border-slate-200 shadow-xs bg-slate-100" }, image || thumbnail) : null : /* @__PURE__ */ React10__namespace.createElement("div", { className: "relative w-full h-36 sm:h-40 rounded-xl border border-dashed border-slate-300/90 bg-slate-50/50 overflow-hidden flex flex-col items-center justify-center gap-2 text-slate-400 group-hover:border-slate-400 group-hover:bg-slate-100/60 transition-all select-none" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "text-slate-400 group-hover:text-slate-500 transition-colors", "aria-hidden": "true" }, thumbnailIcon ?? /* @__PURE__ */ React10__namespace.createElement(lucideReact.Image, { className: "w-7 h-7 stroke-[1.25]" })), /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-xs sm:text-sm text-slate-500 font-normal" }, thumbnailText)), /* @__PURE__ */ React10__namespace.createElement("div", { className: "mt-4 sm:mt-5 w-full" }, title && /* @__PURE__ */ React10__namespace.createElement("h3", { id: titleId, className: "text-base sm:text-lg font-bold text-slate-900 tracking-tight leading-snug wrap-break-word group-hover:text-blue-600 transition-colors" }, title), (subtitle || status) && /* @__PURE__ */ React10__namespace.createElement("p", { id: subtitleId, className: "mt-1.5 text-xs sm:text-sm italic text-slate-500 leading-relaxed wrap-break-word" }, subtitle ?? status), children)) : variant === "quick-access" ? /* @__PURE__ */ React10__namespace.createElement("div", { className: "w-full flex flex-col items-start" }, icon !== null && /* @__PURE__ */ React10__namespace.createElement("div", { className: "mb-3 text-slate-700 transition-transform duration-200 group-hover:scale-110", "aria-hidden": "true" }, icon ?? /* @__PURE__ */ React10__namespace.createElement(lucideReact.MessageCircle, { className: "w-6 h-6 stroke-[1.75]" })), title && /* @__PURE__ */ React10__namespace.createElement("h3", { id: titleId, className: "text-base sm:text-lg font-bold text-slate-900 tracking-tight leading-snug wrap-break-word group-hover:text-blue-600 transition-colors" }, title), subtitle && /* @__PURE__ */ React10__namespace.createElement("p", { id: subtitleId, className: "mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed wrap-break-word" }, subtitle), children) : variant === "caf" ? /* @__PURE__ */ React10__namespace.createElement("div", { className: "w-full flex items-center gap-4 sm:gap-5" }, /* @__PURE__ */ React10__namespace.createElement(
      "div",
      {
        className: "shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-slate-200/90 bg-white flex items-center justify-center text-slate-800 shadow-2xs group-hover:border-slate-300 group-hover:bg-slate-50 group-hover:scale-105 transition-all duration-200",
        "aria-hidden": "true"
      },
      icon ?? /* @__PURE__ */ React10__namespace.createElement(lucideReact.Plus, { className: "w-5 h-5 stroke-2 text-slate-800" })
    ), /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col justify-center min-w-0" }, title && /* @__PURE__ */ React10__namespace.createElement("h3", { id: titleId, className: "text-base sm:text-lg font-bold text-slate-900 tracking-tight leading-snug group-hover:text-[#0b3299] transition-colors" }, title), effectiveSubtitle && /* @__PURE__ */ React10__namespace.createElement("p", { id: subtitleId, className: "mt-1 text-xs sm:text-sm text-slate-500 leading-normal sm:leading-relaxed" }, effectiveSubtitle), children)) : variant === "file" ? /* @__PURE__ */ React10__namespace.createElement("div", { className: "w-full" }, /* @__PURE__ */ React10__namespace.createElement(
      "input",
      {
        id: fileInputId,
        ref: fileInputRef,
        type: "file",
        accept,
        onChange: handleInputChange,
        className: "sr-only",
        tabIndex: -1,
        "aria-label": currentUploadText || "Selecionar arquivo para upload"
      }
    ), /* @__PURE__ */ React10__namespace.createElement("span", { id: uploadStatusId, className: "sr-only", "aria-live": "polite", "aria-atomic": "true" }, activeFile ? `Arquivo ${fileName} carregado com sucesso.` : "Nenhum arquivo selecionado. Pressione Enter para selecionar um arquivo ou arraste um arquivo para esta \xE1rea."), /* @__PURE__ */ React10__namespace.createElement(
      "div",
      {
        tabIndex: isEditingUploadText || activeFile ? void 0 : 0,
        role: isEditingUploadText || activeFile ? "region" : "button",
        "aria-label": activeFile ? `Gerenciador de arquivo: ${fileName}` : `${currentUploadText}. Clique ou pressione Enter para selecionar um arquivo.`,
        "aria-describedby": uploadStatusId,
        onClick: isEditingUploadText || activeFile ? void 0 : triggerFileInput,
        onKeyDown: isEditingUploadText || activeFile ? void 0 : handleDropzoneKeyDown,
        onDragOver: handleDragOver,
        onDragLeave: handleDragLeave,
        onDrop: handleDrop,
        className: cn(
          "group relative w-full border-2 border-dashed rounded-xl p-5 sm:p-7 md:p-8 flex flex-col items-center justify-center gap-3 transition-all text-center select-none",
          !activeFile && !isEditingUploadText && "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2",
          isDragging ? "border-blue-500 bg-blue-50/80 scale-[0.99]" : "border-slate-300 hover:border-slate-400 bg-white/60 hover:bg-white"
        )
      },
      activeFile ? /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col items-center gap-3 w-full" }, /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: triggerFileInput,
          "aria-label": `Substituir arquivo ${fileName}. Clique para selecionar outro arquivo.`,
          className: "flex flex-col items-center gap-2 cursor-pointer rounded-lg p-2 hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1"
        },
        previewUrl ? /* @__PURE__ */ React10__namespace.createElement("div", { className: "relative group/preview w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-lg overflow-hidden border border-slate-200 shadow-xs" }, /* @__PURE__ */ React10__namespace.createElement("img", { src: previewUrl, alt: `Pr\xE9-visualiza\xE7\xE3o do arquivo ${fileName}`, className: "w-full h-full object-cover" })) : /* @__PURE__ */ React10__namespace.createElement("div", { className: "w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500", "aria-hidden": "true" }, /* @__PURE__ */ React10__namespace.createElement(lucideReact.FileText, { className: "w-6 h-6" })),
        /* @__PURE__ */ React10__namespace.createElement("div", { className: "text-center px-2 max-w-full" }, /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-xs sm:text-sm font-semibold text-slate-800 truncate max-w-55 sm:max-w-55" }, fileName), /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-[11px] sm:text-xs text-blue-600 font-medium mt-0.5" }, "Clique ou arraste para substituir"))
      ), /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: removeFile,
          "aria-label": `Remover arquivo ${fileName}`,
          className: "mt-1 inline-flex items-center justify-center gap-1.5 min-h-9 sm:min-h-10 px-3 py-1.5 text-xs sm:text-sm text-rose-600 hover:text-rose-700 font-medium rounded-lg hover:bg-rose-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-1 cursor-pointer"
        },
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.X, { className: "w-4 h-4", "aria-hidden": "true" }),
        /* @__PURE__ */ React10__namespace.createElement("span", null, "Remover")
      )) : /* @__PURE__ */ React10__namespace.createElement(React10__namespace.Fragment, null, /* @__PURE__ */ React10__namespace.createElement("div", { className: "text-slate-400 group-hover:text-slate-500 transition-colors", "aria-hidden": "true" }, fileIcon ?? /* @__PURE__ */ React10__namespace.createElement(lucideReact.Image, { className: "w-9 h-9 sm:w-10 sm:h-10 stroke-[1.5]" })), isEditingUploadText ? /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center gap-2 w-full max-w-xs z-10", onClick: (e) => e.stopPropagation(), onKeyDown: (e) => e.stopPropagation() }, /* @__PURE__ */ React10__namespace.createElement(
        "input",
        {
          ref: textInputRef,
          type: "text",
          value: tempUploadText,
          onChange: (e) => setTempUploadText(e.target.value),
          onKeyDown: (e) => {
            if (e.key === "Enter") handleSaveUploadText(e);
            if (e.key === "Escape") handleCancelUploadText(e);
          },
          "aria-label": "Editar texto de orienta\xE7\xE3o para upload",
          className: "w-full text-xs sm:text-sm px-3 py-1.5 rounded-lg border border-blue-400 bg-white shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 text-slate-800 text-center",
          placeholder: "Digite o texto de upload..."
        }
      ), /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: handleSaveUploadText,
          "aria-label": "Confirmar altera\xE7\xE3o de texto",
          className: "min-w-9 min-h-9 flex items-center justify-center rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1"
        },
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.Check, { className: "w-4 h-4", "aria-hidden": "true" })
      ), /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: handleCancelUploadText,
          "aria-label": "Cancelar altera\xE7\xE3o de texto",
          className: "min-w-9 min-h-9 flex items-center justify-center rounded-lg bg-slate-200 text-slate-700 hover:bg-slate-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-1"
        },
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.X, { className: "w-4 h-4", "aria-hidden": "true" })
      )) : /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center justify-center gap-1.5 group/uploadtext max-w-full" }, /* @__PURE__ */ React10__namespace.createElement(
        "p",
        {
          className: cn("text-xs sm:text-sm font-medium text-slate-700 leading-snug wrap-break-word px-1", editableUploadText && "hover:text-blue-600 cursor-text"),
          title: editableUploadText ? "Duplo clique para editar o texto" : void 0,
          onDoubleClick: (e) => {
            if (editableUploadText) {
              e.stopPropagation();
              setIsEditingUploadText(true);
            }
          }
        },
        currentUploadText
      ), editableUploadText && /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: (e) => {
            e.stopPropagation();
            setIsEditingUploadText(true);
          },
          "aria-label": `Editar texto: ${currentUploadText}`,
          className: "min-w-8 min-h-8 flex items-center justify-center opacity-70 hover:opacity-100 text-slate-500 hover:text-blue-600 transition-all rounded-md hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        },
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.Pencil, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      )))
    ), children) : /* @__PURE__ */ React10__namespace.createElement("div", { className: "w-full" }, title && /* @__PURE__ */ React10__namespace.createElement("h3", { id: titleId, className: "text-base sm:text-lg md:text-xl font-bold text-slate-900 tracking-tight leading-snug wrap-break-word" }, title), subtitle && /* @__PURE__ */ React10__namespace.createElement("p", { id: subtitleId, className: "mt-2 text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed wrap-break-word" }, subtitle), items && items.length > 0 && (listType === "ol" ? /* @__PURE__ */ React10__namespace.createElement("ol", { className: "mt-4 list-decimal pl-5 space-y-1.5 text-xs sm:text-sm md:text-base text-slate-600" }, items.map((item, index) => /* @__PURE__ */ React10__namespace.createElement("li", { key: `${item}-${index}`, className: "leading-relaxed wrap-break-word" }, /* @__PURE__ */ React10__namespace.createElement("span", null, item)))) : /* @__PURE__ */ React10__namespace.createElement("ul", { className: "mt-4 list-disc pl-5 space-y-1.5 text-xs sm:text-sm md:text-base text-slate-600" }, items.map((item, index) => /* @__PURE__ */ React10__namespace.createElement("li", { key: `${item}-${index}`, className: "leading-relaxed wrap-break-word" }, /* @__PURE__ */ React10__namespace.createElement("span", null, item))))), children));
    const commonClasses = cn(cardVariants({ variant, className }));
    if (asChild) {
      return /* @__PURE__ */ React10__namespace.createElement(reactSlot.Slot, { ref, className: commonClasses, style: commonStyles, ...props }, content);
    }
    if (isLink) {
      return /* @__PURE__ */ React10__namespace.createElement(
        Link2__default.default,
        {
          href: linkHref,
          target,
          rel: resolvedRel,
          ref,
          className: commonClasses,
          style: commonStyles,
          "aria-labelledby": titleId,
          "aria-describedby": subtitleId,
          ...props
        },
        content
      );
    }
    return /* @__PURE__ */ React10__namespace.createElement(
      "article",
      {
        ref,
        className: commonClasses,
        style: commonStyles,
        "aria-labelledby": titleId,
        "aria-describedby": subtitleId,
        role: props.onClick ? "button" : props.role,
        tabIndex: props.onClick ? props.tabIndex ?? 0 : props.tabIndex,
        onKeyDown: (e) => {
          if (props.onClick && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            props.onClick(e);
          }
          props.onKeyDown?.(e);
        },
        ...props
      },
      content
    );
  }
);
Card.displayName = "Card";
var tableVariants = classVarianceAuthority.cva("w-full text-left text-sm border-collapse", {
  variants: {
    variant: {
      default: "text-slate-700",
      striped: "text-slate-700 [&_tbody_tr:nth-child(even)]:bg-slate-50/70",
      bordered: "text-slate-700 border border-slate-200 [&_th]:border-r [&_th]:border-slate-200 [&_td]:border-r [&_td]:border-slate-100",
      caf: "text-slate-700 [&_thead]:bg-[#0b3299] [&_thead_th]:text-white [&_thead_th]:font-semibold [&_thead_th]:border-none [&_thead]:border-none"
    },
    density: {
      default: "[&_th]:px-5 [&_th]:py-3.5 sm:[&_th]:px-6 sm:[&_th]:py-4 [&_td]:px-5 [&_td]:py-3.5 sm:[&_td]:px-6 sm:[&_td]:py-4",
      compact: "[&_th]:px-4 [&_th]:py-2.5 sm:[&_th]:px-4.5 sm:[&_th]:py-3 [&_td]:px-4 [&_td]:py-2.5 sm:[&_td]:px-4.5 sm:[&_td]:py-3",
      relaxed: "[&_th]:px-6 [&_th]:py-4 sm:[&_th]:px-7 sm:[&_th]:py-5 [&_td]:px-6 [&_td]:py-4.5 sm:[&_td]:px-7 sm:[&_td]:py-5"
    }
  },
  defaultVariants: {
    variant: "default",
    density: "default"
  }
});
function getPaginationRange(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const showLeftEllipsis = currentPage > 4;
  const showRightEllipsis = currentPage < totalPages - 3;
  if (!showLeftEllipsis && showRightEllipsis) {
    return [1, 2, 3, 4, 5, "...", totalPages];
  }
  if (showLeftEllipsis && !showRightEllipsis) {
    return [
      1,
      "...",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages
    ];
  }
  return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
}
function isColumnBold(colIndex, columnDef, boldFirstColumn, boldColumns) {
  if (columnDef?.bold !== void 0) {
    return columnDef.bold;
  }
  if (colIndex === 0 && boldFirstColumn !== void 0) {
    return Boolean(boldFirstColumn);
  }
  if (boldColumns !== void 0 && Array.isArray(boldColumns)) {
    if (boldColumns.length === 0) return false;
    if (typeof boldColumns[0] === "number") {
      return boldColumns.includes(colIndex);
    }
    if (typeof boldColumns[colIndex] === "boolean") {
      return Boolean(boldColumns[colIndex]);
    }
  }
  if (colIndex === 0) {
    return boldFirstColumn ?? true;
  }
  return false;
}
function resolveContainerStyles({
  backgroundColor,
  textColor,
  borderRadius,
  style
}) {
  const resolvedBg = backgroundColor ? backgroundColor.startsWith("--") ? `var(${backgroundColor})` : backgroundColor : void 0;
  const resolvedTextColor = textColor ? textColor.startsWith("--") ? `var(${textColor})` : textColor : void 0;
  const resolvedBr = typeof borderRadius === "number" ? `${borderRadius}px` : borderRadius ? borderRadius.startsWith("--") ? `var(${borderRadius})` : borderRadius : void 0;
  return {
    ...resolvedBg ? { backgroundColor: resolvedBg } : {},
    ...resolvedTextColor ? { color: resolvedTextColor } : {},
    ...resolvedBr ? { borderRadius: resolvedBr } : {},
    ...style
  };
}
function getContainerAriaLabel(scrollableRegionLabel, tableAriaLabel) {
  return scrollableRegionLabel || (tableAriaLabel ? `${tableAriaLabel} (regi\xE3o com rolagem)` : "Tabela de dados com rolagem horizontal");
}
function normalizeTableColumns({
  columns,
  headers,
  columnsCount,
  boldFirstColumn = true,
  boldColumns,
  filterable = false,
  filterOptionsMap
}) {
  if (columns && columns.length > 0) {
    const sliced = typeof columnsCount === "number" ? columns.slice(0, columnsCount) : columns;
    return sliced.map((col, idx) => ({
      ...col,
      filterable: col.filterable !== void 0 ? col.filterable : filterable,
      filterOptions: col.filterOptions || (filterOptionsMap ? filterOptionsMap[col.key || idx] : void 0),
      bold: isColumnBold(idx, col, boldFirstColumn, boldColumns)
    }));
  }
  if (headers && headers.length > 0) {
    const slicedHeaders = typeof columnsCount === "number" ? headers.slice(0, columnsCount) : headers;
    const result = slicedHeaders.map((header, idx) => ({
      key: `col-${idx}`,
      header,
      filterable,
      filterOptions: filterOptionsMap ? filterOptionsMap[`col-${idx}`] || filterOptionsMap[idx] : void 0,
      bold: isColumnBold(idx, void 0, boldFirstColumn, boldColumns)
    }));
    if (typeof columnsCount === "number" && result.length < columnsCount) {
      const diff = columnsCount - result.length;
      for (let i = 0; i < diff; i++) {
        const idx = result.length;
        result.push({
          key: `col-${idx}`,
          header: `Coluna ${idx + 1}`,
          filterable,
          bold: isColumnBold(idx, void 0, boldFirstColumn, boldColumns)
        });
      }
    }
    return result;
  }
  if (typeof columnsCount === "number" && columnsCount > 0) {
    return Array.from({ length: columnsCount }).map((_, idx) => ({
      key: `col-${idx}`,
      header: `Coluna ${idx + 1}`,
      filterable,
      bold: isColumnBold(idx, void 0, boldFirstColumn, boldColumns)
    }));
  }
  return [];
}
function paginateData({
  data,
  isPaginationActive,
  startIndex,
  endIndex,
  totalItems,
  effectivePageSize
}) {
  if (!data || !isPaginationActive) return data;
  if (totalItems !== void 0 && effectivePageSize && data.length <= effectivePageSize) {
    return data;
  }
  return data.slice(startIndex, endIndex);
}
function extractCellValue({
  row,
  colIndex,
  colDef,
  rowIndex
}) {
  const isArrayRow = Array.isArray(row);
  let rawValue = null;
  if (isArrayRow) {
    rawValue = row[colIndex];
  } else if (colDef?.key && typeof row === "object" && row !== null) {
    rawValue = row[colDef.key];
  } else if (typeof row === "object" && row !== null) {
    const keys = Object.keys(row);
    rawValue = row[keys[colIndex]];
  }
  const renderedContent = colDef?.render ? colDef.render(rawValue, row, rowIndex, colIndex) : rawValue;
  return { rawValue, renderedContent };
}
function calculatePaginationValues({
  totalItems,
  dataLength = 0,
  pageSize,
  limit,
  currentPage
}) {
  const effectivePageSize = typeof pageSize === "number" ? pageSize : typeof limit === "number" ? limit : void 0;
  const totalCount = totalItems !== void 0 ? totalItems : dataLength;
  const totalPages = effectivePageSize && effectivePageSize > 0 ? Math.max(1, Math.ceil(totalCount / effectivePageSize)) : 1;
  const activePage = Math.min(Math.max(1, currentPage), totalPages);
  const isPaginationActive = Boolean(effectivePageSize && effectivePageSize > 0);
  const startIndex = isPaginationActive ? (activePage - 1) * effectivePageSize : 0;
  const endIndex = isPaginationActive ? startIndex + effectivePageSize : totalCount;
  return {
    effectivePageSize,
    totalCount,
    totalPages,
    activePage,
    isPaginationActive,
    startIndex,
    endIndex
  };
}
function getNodeText(node) {
  if (node === null || node === void 0) return "";
  if (typeof node === "string" || typeof node === "number" || typeof node === "boolean") {
    return String(node).trim();
  }
  if (Array.isArray(node)) {
    return node.map(getNodeText).filter(Boolean).join(" ").trim();
  }
  if (React10__namespace.isValidElement(node)) {
    const props = node.props;
    if (props && props.children !== void 0) {
      return getNodeText(props.children);
    }
    if (props && (props["aria-label"] || props.title)) {
      return String(props["aria-label"] || props.title).trim();
    }
    return "";
  }
  if (typeof node === "object") {
    if ("label" in node) return getNodeText(node.label);
    if ("value" in node) return getNodeText(node.value);
  }
  return String(node).trim();
}
function normalizeFilterOptions(options) {
  if (!options || options.length === 0) return [];
  return options.map((opt) => {
    if (typeof opt === "object" && opt !== null && "label" in opt && "value" in opt) {
      const label2 = getNodeText(opt.label) || String(opt.label);
      return {
        label: label2,
        value: opt.value
      };
    }
    const label = getNodeText(opt) || String(opt);
    return { label, value: typeof opt === "string" || typeof opt === "number" ? opt : label };
  });
}
function extractUniqueColumnValues(data, colIndex, colKey) {
  if (!data || !Array.isArray(data) || data.length === 0) return [];
  const valuesSet = /* @__PURE__ */ new Set();
  data.forEach((row, rowIndex) => {
    if (!row) return;
    const { rawValue, renderedContent } = extractCellValue({ row, colIndex, rowIndex });
    const textVal = getNodeText(rawValue) || getNodeText(renderedContent);
    if (textVal.length > 0) {
      valuesSet.add(textVal);
    }
  });
  return Array.from(valuesSet).sort((a, b) => a.localeCompare(b, "pt-BR")).map((val) => ({ label: val, value: val }));
}
function filterTableData({
  data,
  filters,
  columns
}) {
  if (!data || !Array.isArray(data)) return [];
  if (!filters || Object.keys(filters).length === 0) return data;
  const activeEntries = Object.entries(filters).filter(([_, val]) => {
    if (val === void 0 || val === null) return false;
    if (Array.isArray(val)) return val.length > 0;
    if (typeof val === "string") return val.trim().length > 0;
    return true;
  });
  if (activeEntries.length === 0) return data;
  return data.filter((row, rowIndex) => {
    return activeEntries.every(([colIdentifier, filterValue]) => {
      const colIndex = columns.findIndex(
        (col, idx) => col.key === colIdentifier || `col-${idx}` === colIdentifier || col.header === colIdentifier
      );
      const colDef = colIndex !== -1 ? columns[colIndex] : void 0;
      const targetIndex = colIndex !== -1 ? colIndex : 0;
      const { rawValue, renderedContent } = extractCellValue({
        row,
        colIndex: targetIndex,
        colDef,
        rowIndex
      });
      if (colDef?.filterFn) {
        return colDef.filterFn(rawValue, filterValue, row);
      }
      const rawText = getNodeText(rawValue);
      const renderedText = getNodeText(renderedContent);
      const cellText = (rawText || renderedText).trim();
      if (colDef?.filterType === "text" || typeof filterValue === "string" && !Array.isArray(filterValue)) {
        return cellText.toLowerCase().includes(String(filterValue).toLowerCase().trim());
      }
      if (Array.isArray(filterValue)) {
        return filterValue.some((val) => {
          const filterText = getNodeText(val).trim().toLowerCase();
          return filterText.length > 0 && filterText === cellText.toLowerCase() || val === rawValue || String(val).toLowerCase().trim() === cellText.toLowerCase();
        });
      }
      const singleFilterText = getNodeText(filterValue).trim().toLowerCase();
      return singleFilterText.length > 0 && singleFilterText === cellText.toLowerCase() || filterValue === rawValue || String(filterValue).toLowerCase().trim() === cellText.toLowerCase();
    });
  });
}
function updateColumnFilter(currentFilters, colKey, val) {
  const nextFilters = { ...currentFilters };
  if (val === void 0 || val === null || Array.isArray(val) && val.length === 0 || typeof val === "string" && val.trim() === "") {
    delete nextFilters[colKey];
  } else {
    nextFilters[colKey] = val;
  }
  return nextFilters;
}
function buildColumnsFilterOptionsMap({
  columns,
  filterable = false,
  data
}) {
  const map = {};
  columns.forEach((col, colIndex) => {
    const isColFilterable = col.filterable !== void 0 ? col.filterable : filterable;
    if (!isColFilterable) return;
    if (col.filterOptions && col.filterOptions.length > 0) {
      map[colIndex] = normalizeFilterOptions(col.filterOptions);
    } else if (data && data.length > 0) {
      map[colIndex] = extractUniqueColumnValues(data, colIndex, col.key);
    } else {
      map[colIndex] = [];
    }
  });
  return map;
}
function clampPage(newPage, totalPages) {
  return Math.min(Math.max(1, newPage), Math.max(1, totalPages));
}
function checkShouldRenderPagination({
  isLoading = false,
  showPagination,
  isPaginationActive,
  totalCount,
  hideOnSinglePage = false,
  hasPageSizeSelector,
  totalPages
}) {
  if (isLoading) return false;
  if (showPagination !== void 0) return showPagination;
  return isPaginationActive && totalCount > 0 && (!hideOnSinglePage || hasPageSizeSelector || totalPages > 1);
}
function handleRowKeyDown(e, isClickable, onClick, onKeyDown) {
  if (isClickable && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    onClick?.(e);
  }
  onKeyDown?.(e);
}
function filterChildrenWithoutHeader(children) {
  return React10__namespace.Children.map(children, (child) => {
    if (React10__namespace.isValidElement(child) && (child.type?.displayName === "TableHeader" || child.type?.name === "TableHeader" || typeof child.type === "string" && child.type === "thead")) {
      return null;
    }
    return child;
  });
}
function useTableState({
  data,
  columns,
  headers,
  columnsCount,
  boldFirstColumn = true,
  boldColumns,
  pageSize,
  limit,
  page,
  defaultPage = 1,
  onPageChange,
  totalItems,
  pageSizeOptions,
  onPageSizeChange,
  showPagination,
  hideOnSinglePage = false,
  isLoading = false,
  filterable,
  filters,
  defaultFilters,
  onFilterChange
}) {
  const initialPageSize = typeof pageSize === "number" ? pageSize : typeof limit === "number" ? limit : void 0;
  const [internalPageSize, setInternalPageSize] = React10__namespace.useState(initialPageSize);
  React10__namespace.useEffect(() => {
    const resolvedSize = typeof pageSize === "number" ? pageSize : typeof limit === "number" ? limit : void 0;
    setInternalPageSize(resolvedSize);
  }, [pageSize, limit]);
  const [internalPage, setInternalPage] = React10__namespace.useState(defaultPage ?? 1);
  const currentPage = page !== void 0 ? page : internalPage;
  const [internalFilters, setInternalFilters] = React10__namespace.useState(defaultFilters || {});
  const activeFilters = filters !== void 0 ? filters : internalFilters;
  const handleColumnFilterChange = React10__namespace.useCallback(
    (colKey, val) => {
      const nextFilters = updateColumnFilter(activeFilters, colKey, val);
      if (filters === void 0) {
        setInternalFilters(nextFilters);
        setInternalPage(1);
      }
      onFilterChange?.(nextFilters);
      onPageChange?.(1);
    },
    [activeFilters, filters, onFilterChange, onPageChange]
  );
  const handleClearAllFilters = React10__namespace.useCallback(() => {
    if (filters === void 0) {
      setInternalFilters({});
      setInternalPage(1);
    }
    onFilterChange?.({});
    onPageChange?.(1);
  }, [filters, onFilterChange, onPageChange]);
  const normalizedColumns = React10__namespace.useMemo(() => {
    return normalizeTableColumns({
      columns,
      headers,
      columnsCount,
      boldFirstColumn,
      boldColumns,
      filterable
    });
  }, [columns, headers, columnsCount, boldFirstColumn, boldColumns, filterable]);
  const columnsFilterOptionsMap = React10__namespace.useMemo(() => {
    return buildColumnsFilterOptionsMap({
      columns: normalizedColumns,
      filterable,
      data
    });
  }, [normalizedColumns, filterable, data]);
  const filteredData = React10__namespace.useMemo(() => {
    return filterTableData({
      data,
      filters: activeFilters,
      columns: normalizedColumns
    });
  }, [data, activeFilters, normalizedColumns]);
  const isFiltered = Object.keys(activeFilters).length > 0;
  const {
    effectivePageSize,
    totalCount,
    totalPages,
    activePage,
    isPaginationActive,
    startIndex,
    endIndex
  } = calculatePaginationValues({
    totalItems: totalItems !== void 0 ? totalItems : filteredData ? filteredData.length : 0,
    dataLength: filteredData ? filteredData.length : 0,
    pageSize: internalPageSize,
    currentPage
  });
  const handlePageChange = React10__namespace.useCallback(
    (newPage) => {
      const clamped = clampPage(newPage, totalPages);
      if (page === void 0) {
        setInternalPage(clamped);
      }
      onPageChange?.(clamped);
    },
    [page, totalPages, onPageChange]
  );
  const handlePageSizeChange = React10__namespace.useCallback(
    (newSize) => {
      setInternalPageSize(newSize);
      onPageSizeChange?.(newSize);
      if (page === void 0) {
        setInternalPage(1);
      }
      onPageChange?.(1);
    },
    [page, onPageSizeChange, onPageChange]
  );
  const hasPageSizeSelector = Boolean(pageSizeOptions && pageSizeOptions.length > 0);
  const shouldRenderPagination = checkShouldRenderPagination({
    isLoading,
    showPagination,
    isPaginationActive,
    totalCount,
    hideOnSinglePage,
    hasPageSizeSelector,
    totalPages
  });
  const paginatedData = React10__namespace.useMemo(() => {
    return paginateData({
      data: filteredData,
      isPaginationActive,
      startIndex,
      endIndex,
      totalItems,
      effectivePageSize
    });
  }, [filteredData, isPaginationActive, startIndex, endIndex, totalItems, effectivePageSize]);
  return {
    currentPage,
    activePage,
    totalPages,
    totalCount,
    effectivePageSize,
    startIndex,
    endIndex,
    isPaginationActive,
    normalizedColumns,
    columnsFilterOptionsMap,
    filteredData,
    paginatedData,
    activeFilters,
    isFiltered,
    shouldRenderPagination,
    handleColumnFilterChange,
    handleClearAllFilters,
    handlePageChange,
    handlePageSizeChange
  };
}
function resolveSortButtonAriaLabel(columnTitle, sortDirection, sortAriaLabel) {
  if (sortAriaLabel) return sortAriaLabel;
  if (typeof columnTitle === "string") {
    const statusText = sortDirection === "ascending" ? ", atualmente em ordem crescente" : sortDirection === "descending" ? ", atualmente em ordem decrescente" : ", n\xE3o ordenado";
    return `Ordenar por ${columnTitle}${statusText}`;
  }
  return void 0;
}
function checkShouldRenderHeader(showHeader, hasHeader) {
  if (showHeader === false || showHeader === "false") return false;
  if (hasHeader === false || hasHeader === "false") return false;
  return true;
}
function checkIsDeclarativeTable(columnsLength, dataLength) {
  return columnsLength > 0 || Boolean(dataLength && dataLength > 0);
}
function calculatePaginationOffsets(currentPage, pageSize, totalItems) {
  const startIndex = pageSize ? (currentPage - 1) * pageSize : 0;
  const endIndex = pageSize ? startIndex + pageSize : totalItems ?? 0;
  return { startIndex, endIndex };
}
function useTablePageSizeMenu() {
  const [isPageSizeOpen, setIsPageSizeOpen] = React10__namespace.useState(false);
  const pageSizeButtonRef = React10__namespace.useRef(null);
  const pageSizeMenuRef = React10__namespace.useRef(null);
  const [menuCoords, setMenuCoords] = React10__namespace.useState(null);
  const updateMenuPosition = React10__namespace.useCallback(() => {
    if (!pageSizeButtonRef.current || typeof window === "undefined") return;
    const rect = pageSizeButtonRef.current.getBoundingClientRect();
    const menuWidth = 84;
    const spaceAbove = rect.top;
    const spaceBelow = window.innerHeight - rect.bottom;
    const openAbove = spaceAbove >= 160 || spaceAbove >= spaceBelow;
    const left = Math.max(12, Math.min(rect.right - menuWidth, window.innerWidth - menuWidth - 12));
    if (openAbove) {
      setMenuCoords({
        bottom: window.innerHeight - rect.top + 6,
        left
      });
    } else {
      setMenuCoords({
        top: rect.bottom + 6,
        left
      });
    }
  }, []);
  React10__namespace.useEffect(() => {
    if (!isPageSizeOpen) return;
    updateMenuPosition();
    const handleScrollOrResize = () => updateMenuPosition();
    window.addEventListener("scroll", handleScrollOrResize, true);
    window.addEventListener("resize", handleScrollOrResize);
    const handleClickOutside = (e) => {
      const target = e.target;
      if (pageSizeMenuRef.current && !pageSizeMenuRef.current.contains(target) && pageSizeButtonRef.current && !pageSizeButtonRef.current.contains(target)) {
        setIsPageSizeOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      window.removeEventListener("scroll", handleScrollOrResize, true);
      window.removeEventListener("resize", handleScrollOrResize);
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [isPageSizeOpen, updateMenuPosition]);
  return {
    isPageSizeOpen,
    setIsPageSizeOpen,
    pageSizeButtonRef,
    pageSizeMenuRef,
    menuCoords
  };
}
function resolveFilterState(value) {
  const isFilterActive = (() => {
    if (value === void 0 || value === null) return false;
    if (Array.isArray(value)) return value.length > 0;
    if (typeof value === "string") return value.trim().length > 0;
    return true;
  })();
  const activeCount = Array.isArray(value) ? value.length : isFilterActive ? 1 : 0;
  const selectedValues = (() => {
    if (Array.isArray(value)) return value;
    if (value !== void 0 && value !== null && value !== "") return [value];
    return [];
  })();
  return { isFilterActive, activeCount, selectedValues };
}
function toggleCheckboxFilterValue(selectedValues, optValue) {
  const exists = selectedValues.some((v) => String(v) === String(optValue));
  let next;
  if (exists) {
    next = selectedValues.filter((v) => String(v) !== String(optValue));
  } else {
    next = [...selectedValues, optValue];
  }
  return next.length > 0 ? next : void 0;
}
function resolveTableColumnFilterAriaLabel(titleText, isFilterActive, activeCount, customAriaLabel) {
  if (customAriaLabel) return customAriaLabel;
  if (titleText) {
    if (isFilterActive && activeCount && activeCount > 0) {
      return `Filtrar coluna ${titleText}, filtro ativo com ${activeCount} item(ns) selecionado(s)`;
    }
    return isFilterActive ? `Filtrar coluna ${titleText}, filtro ativo` : `Filtrar coluna ${titleText}`;
  }
  return isFilterActive ? "Filtrar coluna, filtro ativo" : "Filtrar coluna";
}
function resolveTableColumnFilterMenuAriaLabel(titleText) {
  return titleText ? `Menu de filtros para ${titleText}` : "Menu de filtros da coluna";
}
function useTableColumnFilter({
  options,
  value,
  onChange,
  columnTitle,
  ariaLabel
}) {
  const [isOpen, setIsOpen] = React10__namespace.useState(false);
  const [searchQuery, setSearchQuery] = React10__namespace.useState("");
  const normalizedOptions = React10__namespace.useMemo(() => {
    return normalizeFilterOptions(options);
  }, [options]);
  const { isFilterActive, activeCount, selectedValues } = React10__namespace.useMemo(() => {
    return resolveFilterState(value);
  }, [value]);
  React10__namespace.useEffect(() => {
    if (!isOpen) {
      setSearchQuery("");
    }
  }, [isOpen]);
  const handleCheckboxToggle = (optValue) => {
    const next = toggleCheckboxFilterValue(selectedValues, optValue);
    onChange?.(next);
  };
  const handleSelectAll = () => {
    const allVals = normalizedOptions.map((o) => o.value);
    onChange?.(allVals);
  };
  const handleClear = () => {
    onChange?.(void 0);
    setSearchQuery("");
  };
  const visibleOptions = React10__namespace.useMemo(() => {
    if (!searchQuery.trim()) return normalizedOptions;
    const q = searchQuery.toLowerCase().trim();
    return normalizedOptions.filter((opt) => opt.label.toLowerCase().includes(q));
  }, [normalizedOptions, searchQuery]);
  const titleText = typeof columnTitle === "string" ? columnTitle : void 0;
  const triggerAriaLabel = resolveTableColumnFilterAriaLabel(
    titleText,
    isFilterActive,
    activeCount,
    ariaLabel
  );
  const menuAriaLabel = resolveTableColumnFilterMenuAriaLabel(titleText);
  return {
    isOpen,
    setIsOpen,
    searchQuery,
    setSearchQuery,
    normalizedOptions,
    isFilterActive,
    activeCount,
    selectedValues,
    visibleOptions,
    titleText,
    triggerAriaLabel,
    menuAriaLabel,
    handleCheckboxToggle,
    handleSelectAll,
    handleClear
  };
}
function calculateDropdownCoords({
  triggerElement,
  align = "left",
  width = 260,
  estimatedHeight = 320,
  viewportMargin = 12
}) {
  if (!triggerElement || typeof window === "undefined") return null;
  const rect = triggerElement.getBoundingClientRect();
  if (rect.bottom < -50 || rect.top > window.innerHeight + 50) {
    return null;
  }
  const dropdownWidth = width;
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const spaceBelow = viewportHeight - rect.bottom;
  const shouldFlipToTop = spaceBelow < estimatedHeight && rect.top > estimatedHeight;
  let left;
  if (align === "right") {
    left = rect.right - dropdownWidth;
  } else if (align === "center") {
    left = rect.left + rect.width / 2 - dropdownWidth / 2;
  } else {
    left = rect.left;
  }
  const clampedLeft = Math.max(
    viewportMargin,
    Math.min(left, viewportWidth - dropdownWidth - viewportMargin)
  );
  return {
    top: rect.bottom + 6,
    left: clampedLeft,
    placement: shouldFlipToTop ? "top" : "bottom"
  };
}
function getDropdownFixedStyles(coords, triggerElement, animationDuration, customStyle) {
  const isTop = coords.placement === "top";
  const bottomOffset = triggerElement && typeof window !== "undefined" ? window.innerHeight - triggerElement.getBoundingClientRect().top + 6 : 0;
  return {
    position: "fixed",
    left: `${coords.left}px`,
    ...isTop ? { bottom: `${bottomOffset}px` } : { top: `${coords.top}px` },
    transitionDuration: `${animationDuration}ms`,
    ...customStyle
  };
}
var DROPDOWN_SIZE_CLASSES = {
  sm: {
    withText: "h-8 px-2.5 text-xs rounded-md gap-1.5",
    singleIcon: "w-8 h-8 p-0 rounded-md justify-center",
    multipleIcons: "h-8 px-2 text-xs rounded-md gap-1 justify-center"
  },
  md: {
    withText: "h-9 px-3.5 text-sm rounded-lg gap-2",
    singleIcon: "w-9 h-9 p-0 rounded-lg justify-center",
    multipleIcons: "h-9 px-2.5 text-sm rounded-lg gap-1.5 justify-center"
  },
  lg: {
    withText: "h-11 px-4 text-base rounded-xl gap-2.5",
    singleIcon: "w-11 h-11 p-0 rounded-xl justify-center",
    multipleIcons: "h-11 px-3 text-base rounded-xl gap-2 justify-center"
  }
};
function getDropdownTriggerSizeClass(size = "md", hasText, isSingleIcon) {
  const sizeConfig = DROPDOWN_SIZE_CLASSES[size] ?? DROPDOWN_SIZE_CLASSES.md;
  if (hasText) {
    return sizeConfig.withText;
  }
  return isSingleIcon ? sizeConfig.singleIcon : sizeConfig.multipleIcons;
}
var DROPDOWN_VARIANT_CLASSES = {
  outline: "bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400 active:bg-slate-100 shadow-2xs",
  primary: "bg-slate-900 border border-slate-900 text-white hover:bg-slate-800 active:scale-[0.98] shadow-sm",
  secondary: "bg-slate-100 border border-slate-200 text-slate-900 hover:bg-slate-200 active:scale-[0.98]",
  ghost: "bg-transparent border border-transparent text-slate-700 hover:bg-slate-100 active:bg-slate-200"
};
function getDropdownTriggerVariantClass(variant = "outline") {
  return DROPDOWN_VARIANT_CLASSES[variant] ?? DROPDOWN_VARIANT_CLASSES.outline;
}
function resolveDropdownTriggerState({
  label,
  triggerText,
  iconLeft,
  iconRight,
  leftIcon,
  rightIcon,
  hasCustomTrigger
}) {
  const resolvedLabel = label !== void 0 ? label : triggerText;
  const hasText = resolvedLabel !== void 0 && resolvedLabel !== null && resolvedLabel !== "";
  const showIconLeft = iconLeft !== void 0 ? iconLeft : Boolean(leftIcon);
  const showIconRight = iconRight !== void 0 ? iconRight : Boolean(rightIcon);
  const fallbackNeeded = !hasCustomTrigger && !hasText && !showIconLeft && !showIconRight;
  const isSingleIcon = !hasText && (showIconLeft && !showIconRight || !showIconLeft && showIconRight || fallbackNeeded);
  return {
    resolvedLabel,
    hasText,
    showIconLeft,
    showIconRight,
    fallbackNeeded,
    isSingleIcon
  };
}
function useDropdownState({
  open,
  defaultOpen = false,
  onOpenChange,
  align = "left",
  width = 260,
  animationDuration = 200
}) {
  const [internalOpen, setInternalOpen] = React10__namespace.useState(defaultOpen);
  const isControlled = open !== void 0;
  const isOpen = isControlled ? open : internalOpen;
  const [isMounted, setIsMounted] = React10__namespace.useState(false);
  const [isVisible, setIsVisible] = React10__namespace.useState(false);
  const [coords, setCoords] = React10__namespace.useState({
    top: 0,
    left: 0,
    placement: "bottom"
  });
  const triggerContainerRef = React10__namespace.useRef(null);
  const popoverRef = React10__namespace.useRef(null);
  const handleSetOpen = React10__namespace.useCallback(
    (nextOpen) => {
      if (!isControlled) {
        setInternalOpen(nextOpen);
      }
      onOpenChange?.(nextOpen);
    },
    [isControlled, onOpenChange]
  );
  const toggle = React10__namespace.useCallback(() => {
    handleSetOpen(!isOpen);
  }, [handleSetOpen, isOpen]);
  const getCoords = React10__namespace.useCallback(() => {
    return calculateDropdownCoords({
      triggerElement: triggerContainerRef.current,
      align,
      width
    });
  }, [align, width]);
  const updatePosition = React10__namespace.useCallback(() => {
    const nextCoords = getCoords();
    if (!nextCoords) {
      handleSetOpen(false);
      return;
    }
    setCoords(nextCoords);
  }, [getCoords, handleSetOpen]);
  const isFirstRender = React10__namespace.useRef(true);
  React10__namespace.useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      if (!isOpen) return;
    }
    if (isOpen) {
      const initialCoords = getCoords();
      if (initialCoords) {
        setCoords(initialCoords);
      }
      setIsMounted(true);
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsVisible(true);
          setTimeout(() => {
            if (popoverRef.current) {
              const focusables = popoverRef.current.querySelectorAll(
                'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
              );
              if (focusables.length > 0) {
                focusables[0].focus();
              } else {
                popoverRef.current.focus();
              }
            }
          }, 30);
        });
      });
      return () => cancelAnimationFrame(raf);
    } else {
      setIsVisible(false);
      const timer = setTimeout(() => {
        setIsMounted(false);
      }, animationDuration);
      return () => clearTimeout(timer);
    }
  }, [isOpen, animationDuration, getCoords]);
  React10__namespace.useEffect(() => {
    if (!isOpen) return;
    const handleScrollOrResize = () => {
      updatePosition();
    };
    window.addEventListener("scroll", handleScrollOrResize, true);
    window.addEventListener("resize", handleScrollOrResize);
    return () => {
      window.removeEventListener("scroll", handleScrollOrResize, true);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, [isOpen, updatePosition]);
  React10__namespace.useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (event) => {
      const target = event.target;
      if (popoverRef.current && !popoverRef.current.contains(target) && triggerContainerRef.current && !triggerContainerRef.current.contains(target)) {
        handleSetOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        handleSetOpen(false);
        const button = triggerContainerRef.current?.querySelector("button, [tabindex]");
        button?.focus();
        return;
      }
      if (event.key === "Tab" && popoverRef.current) {
        const focusables = Array.from(
          popoverRef.current.querySelectorAll(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length > 0) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      }
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        if (popoverRef.current) {
          const items = Array.from(
            popoverRef.current.querySelectorAll(
              'button:not([disabled]), [role="menuitem"]:not([disabled])'
            )
          );
          if (items.length > 0) {
            event.preventDefault();
            const currentIndex = items.indexOf(document.activeElement);
            if (event.key === "ArrowDown") {
              const nextIndex = currentIndex < items.length - 1 ? currentIndex + 1 : 0;
              items[nextIndex].focus();
            } else {
              const prevIndex = currentIndex > 0 ? currentIndex - 1 : items.length - 1;
              items[prevIndex].focus();
            }
          }
        }
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleSetOpen]);
  return {
    isOpen,
    handleSetOpen,
    toggle,
    coords,
    isMounted,
    isVisible,
    triggerContainerRef,
    popoverRef,
    updatePosition
  };
}

// src/components/core/Dropdown.tsx
var DropdownComponent = React10__namespace.forwardRef(
  ({
    open,
    defaultOpen = false,
    onOpenChange,
    trigger,
    label,
    triggerText,
    iconLeft,
    iconRight,
    leftIcon,
    rightIcon,
    triggerClassName,
    triggerVariant = "outline",
    size = "md",
    children,
    align = "left",
    className,
    style,
    width = 260,
    animationDuration = 200,
    portal = true,
    ariaLabel = "Menu de op\xE7\xF5es",
    role = "dialog"
  }, ref) => {
    const {
      isOpen,
      coords,
      isMounted,
      isVisible,
      triggerContainerRef,
      popoverRef,
      toggle} = useDropdownState({
      open,
      defaultOpen,
      onOpenChange,
      align,
      width,
      animationDuration
    });
    React10__namespace.useImperativeHandle(ref, () => triggerContainerRef.current);
    const fixedStyles = getDropdownFixedStyles(
      coords,
      triggerContainerRef.current,
      animationDuration,
      style
    );
    const popoverContent = /* @__PURE__ */ React10__namespace.createElement(
      "div",
      {
        ref: popoverRef,
        role,
        tabIndex: -1,
        "aria-modal": role === "dialog" ? "true" : void 0,
        "aria-label": ariaLabel,
        onClick: (e) => e.stopPropagation(),
        style: fixedStyles,
        className: cn(
          "z-9999 min-w-55 max-w-xs w-64 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl shadow-slate-900/20 border border-slate-200/90 ring-1 ring-slate-900/5 p-3.5 text-xs text-slate-800 outline-none",
          "transform-gpu motion-reduce:transition-none",
          "transition-[opacity,transform] will-change-[opacity,transform]",
          isVisible ? "opacity-100 scale-100 translate-y-0 ease-out" : coords.placement === "top" ? "opacity-0 scale-95 translate-y-2 ease-in pointer-events-none" : "opacity-0 scale-95 -translate-y-2 ease-in pointer-events-none",
          className
        )
      },
      children
    );
    const {
      resolvedLabel,
      hasText,
      showIconLeft,
      showIconRight,
      fallbackNeeded,
      isSingleIcon
    } = resolveDropdownTriggerState({
      label,
      triggerText,
      iconLeft,
      iconRight,
      leftIcon,
      rightIcon,
      hasCustomTrigger: Boolean(trigger)
    });
    const defaultChevron = /* @__PURE__ */ React10__namespace.createElement(lucideReact.ChevronDown, { className: cn("w-4 h-4 text-slate-500 transition-transform duration-200", isOpen && "rotate-180") });
    const defaultLeftIcon = /* @__PURE__ */ React10__namespace.createElement(lucideReact.MoreVertical, { className: "w-4 h-4 text-slate-500" });
    const resolvedLeftIcon = leftIcon ?? (showIconLeft ? defaultLeftIcon : null);
    const resolvedRightIcon = rightIcon ?? (showIconRight ? defaultChevron : null);
    const sizeClass = getDropdownTriggerSizeClass(size, hasText, isSingleIcon);
    const variantClass = getDropdownTriggerVariantClass(triggerVariant);
    const renderDefaultTrigger = () => /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": isOpen,
        "aria-label": typeof resolvedLabel === "string" && resolvedLabel ? resolvedLabel : ariaLabel || "Menu de op\xE7\xF5es",
        className: cn(
          "inline-flex items-center font-medium transition-all duration-150 select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2",
          variantClass,
          sizeClass,
          isOpen && (triggerVariant === "primary" ? "ring-2 ring-slate-950/20" : "bg-slate-50 border-slate-400 ring-2 ring-slate-400/20"),
          triggerClassName
        )
      },
      fallbackNeeded ? /* @__PURE__ */ React10__namespace.createElement("span", { className: "shrink-0 inline-flex items-center justify-center" }, /* @__PURE__ */ React10__namespace.createElement(lucideReact.MoreVertical, { className: "w-4 h-4 text-slate-600" })) : /* @__PURE__ */ React10__namespace.createElement(React10__namespace.Fragment, null, showIconLeft && resolvedLeftIcon && /* @__PURE__ */ React10__namespace.createElement("span", { className: "shrink-0 inline-flex items-center justify-center" }, resolvedLeftIcon), hasText && /* @__PURE__ */ React10__namespace.createElement("span", { className: "truncate" }, resolvedLabel), showIconRight && resolvedRightIcon && /* @__PURE__ */ React10__namespace.createElement("span", { className: "shrink-0 inline-flex items-center justify-center" }, resolvedRightIcon))
    );
    const triggerElement = trigger ? typeof trigger === "function" ? trigger({ isOpen, toggle }) : trigger : renderDefaultTrigger();
    return /* @__PURE__ */ React10__namespace.createElement("div", { ref: triggerContainerRef, className: "relative inline-flex items-center" }, /* @__PURE__ */ React10__namespace.createElement(
      "div",
      {
        onClick: (e) => {
          e.stopPropagation();
          toggle();
        },
        className: "inline-flex items-center"
      },
      triggerElement
    ), isMounted && typeof document !== "undefined" && (portal ? reactDom.createPortal(popoverContent, document.body) : popoverContent));
  }
);
DropdownComponent.displayName = "Dropdown";
var DropdownItem = React10__namespace.forwardRef(({ children, label, iconLeft, iconRight, leftIcon, rightIcon, variant = "default", className, ...props }, ref) => {
  const { resolvedLabel, hasText, showIconLeft, showIconRight } = resolveDropdownTriggerState({
    label: label ?? children,
    iconLeft,
    iconRight,
    leftIcon,
    rightIcon
  });
  return /* @__PURE__ */ React10__namespace.createElement(
    "button",
    {
      ref,
      type: "button",
      role: "menuitem",
      className: cn(
        "w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg transition-colors text-left cursor-pointer text-xs",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-inset focus-visible:bg-slate-100",
        variant === "danger" ? "text-rose-600 hover:bg-rose-50 font-medium focus-visible:ring-rose-500 focus-visible:bg-rose-50" : "text-slate-700 hover:bg-slate-100",
        !hasText && "justify-center",
        className
      ),
      ...props
    },
    showIconLeft && leftIcon && /* @__PURE__ */ React10__namespace.createElement("span", { className: "shrink-0 inline-flex items-center", "aria-hidden": "true" }, leftIcon),
    hasText && /* @__PURE__ */ React10__namespace.createElement("span", { className: "grow truncate" }, resolvedLabel),
    showIconRight && rightIcon && /* @__PURE__ */ React10__namespace.createElement("span", { className: "shrink-0 inline-flex items-center ml-auto", "aria-hidden": "true" }, rightIcon)
  );
});
DropdownItem.displayName = "DropdownItem";
var Dropdown = Object.assign(DropdownComponent, {
  Item: DropdownItem
});

// src/components/core/TableColumnFilter.tsx
var TableColumnFilter = React10__namespace.forwardRef(
  ({ columnTitle, filterType = "checkbox", options, value, onChange, placeholder, align = "left", ariaLabel, isCaf = false }, ref) => {
    const textInputRef = React10__namespace.useRef(null);
    const {
      isOpen,
      setIsOpen,
      searchQuery,
      setSearchQuery,
      normalizedOptions,
      isFilterActive,
      activeCount,
      selectedValues,
      visibleOptions,
      titleText,
      triggerAriaLabel,
      menuAriaLabel,
      handleCheckboxToggle,
      handleSelectAll,
      handleClear
    } = useTableColumnFilter({
      options,
      value,
      onChange,
      columnTitle,
      ariaLabel
    });
    React10__namespace.useEffect(() => {
      if (isOpen && filterType === "text") {
        const timer = setTimeout(() => {
          textInputRef.current?.focus();
        }, 50);
        return () => clearTimeout(timer);
      }
    }, [isOpen, filterType]);
    const textInputValue = typeof value === "string" ? value : value !== void 0 && value !== null ? String(value) : "";
    const textInputAriaLabel = placeholder || (titleText ? `Filtrar coluna ${titleText} por texto` : "Filtrar por texto");
    const searchOptionsAriaLabel = placeholder || (titleText ? `Buscar op\xE7\xF5es de ${titleText}` : "Buscar op\xE7\xF5es");
    return /* @__PURE__ */ React10__namespace.createElement(
      Dropdown,
      {
        ref,
        open: isOpen,
        onOpenChange: setIsOpen,
        align,
        ariaLabel: menuAriaLabel,
        trigger: /* @__PURE__ */ React10__namespace.createElement(
          "button",
          {
            type: "button",
            "aria-haspopup": "dialog",
            "aria-expanded": isOpen,
            "aria-label": triggerAriaLabel,
            className: cn(
              "relative inline-flex items-center justify-center p-1 rounded-md transition-all duration-150 motion-reduce:transition-none cursor-pointer",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 active:scale-95",
              isCaf ? cn(
                isOpen && "ring-2 ring-white/60 text-white bg-white/20",
                isFilterActive && !isOpen && "bg-white text-[#0b3299] hover:bg-white/90 shadow-2xs font-semibold",
                !isFilterActive && !isOpen && "text-white/80 hover:text-white hover:bg-white/15"
              ) : cn(
                isOpen && "ring-2 ring-blue-600/30 text-blue-700 bg-blue-50/80",
                isFilterActive && !isOpen && "bg-blue-100 text-blue-700 hover:bg-blue-200/80 shadow-2xs font-semibold",
                !isFilterActive && !isOpen && "text-slate-400 hover:text-slate-700 hover:bg-slate-200/70"
              )
            )
          },
          /* @__PURE__ */ React10__namespace.createElement(lucideReact.Filter, { className: cn("w-3.5 h-3.5 shrink-0 transition-transform duration-150", isOpen && (isCaf ? "scale-110 text-white" : "scale-110 text-blue-600")), "aria-hidden": "true" }),
          isFilterActive && activeCount > 0 && /* @__PURE__ */ React10__namespace.createElement(
            "span",
            {
              className: cn(
                "ml-1 inline-flex items-center justify-center text-[10px] font-bold rounded-full leading-none shadow-xs",
                isCaf ? "bg-white text-[#0b3299]" : "bg-blue-600 text-white",
                activeCount > 9 ? "px-1 min-w-4 h-4" : "w-4 h-4"
              )
            },
            activeCount
          )
        )
      },
      /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-100 font-semibold text-slate-900" }, /* @__PURE__ */ React10__namespace.createElement("span", { className: "truncate" }, titleText ? `Filtrar: ${titleText}` : "Filtrar coluna"), isFilterActive && /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: handleClear,
          "aria-label": "Limpar filtros aplicados nesta coluna",
          className: "inline-flex items-center gap-1 text-[11px] font-medium text-blue-600 hover:text-blue-800 transition-colors cursor-pointer rounded px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        },
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.RotateCcw, { className: "w-3 h-3", "aria-hidden": "true" }),
        /* @__PURE__ */ React10__namespace.createElement("span", null, "Limpar")
      )),
      filterType === "text" ? /* @__PURE__ */ React10__namespace.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "relative" }, /* @__PURE__ */ React10__namespace.createElement(lucideReact.Search, { className: "absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400 pointer-events-none", "aria-hidden": "true" }), /* @__PURE__ */ React10__namespace.createElement(
        "input",
        {
          ref: textInputRef,
          type: "text",
          value: textInputValue,
          onChange: (e) => onChange?.(e.target.value ? e.target.value : void 0),
          placeholder: placeholder || "Filtrar por texto...",
          "aria-label": textInputAriaLabel,
          className: "w-full pl-8 pr-7 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
        }
      ), textInputValue && /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: handleClear,
          className: "absolute right-2 top-2 p-0.5 text-slate-400 hover:text-slate-600 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600",
          "aria-label": "Limpar campo de texto"
        },
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.X, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      ))) : filterType === "select" ? /* @__PURE__ */ React10__namespace.createElement("div", { role: "listbox", "aria-label": titleText ? `Op\xE7\xF5es de filtro para ${titleText}` : "Op\xE7\xF5es de filtro", className: "max-h-52 overflow-y-auto space-y-0.5 pr-0.5" }, /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          role: "option",
          "aria-selected": !isFilterActive,
          onClick: () => {
            onChange?.(void 0);
            setIsOpen(false);
          },
          className: cn(
            "w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left transition-colors cursor-pointer",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-inset",
            !isFilterActive ? "bg-blue-50 text-blue-700 font-semibold" : "text-slate-700 hover:bg-slate-100"
          )
        },
        /* @__PURE__ */ React10__namespace.createElement("span", null, "Todos"),
        !isFilterActive && /* @__PURE__ */ React10__namespace.createElement(lucideReact.Check, { className: "w-3.5 h-3.5 text-blue-600 shrink-0", "aria-hidden": "true" })
      ), normalizedOptions.map((opt, i) => {
        const isSelected = String(value) === String(opt.value);
        return /* @__PURE__ */ React10__namespace.createElement(
          "button",
          {
            key: `select-opt-${i}-${opt.value}`,
            type: "button",
            role: "option",
            "aria-selected": isSelected,
            onClick: () => {
              onChange?.(opt.value);
              setIsOpen(false);
            },
            className: cn(
              "w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left transition-colors cursor-pointer",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-inset",
              isSelected ? "bg-blue-50 text-blue-700 font-semibold" : "text-slate-700 hover:bg-slate-100"
            )
          },
          /* @__PURE__ */ React10__namespace.createElement("span", { className: "truncate" }, opt.label),
          isSelected && /* @__PURE__ */ React10__namespace.createElement(lucideReact.Check, { className: "w-3.5 h-3.5 text-blue-600 shrink-0", "aria-hidden": "true" })
        );
      })) : (
        /* filterType === "checkbox" (padrão) */
        /* @__PURE__ */ React10__namespace.createElement("div", { className: "space-y-2" }, normalizedOptions.length > 4 && /* @__PURE__ */ React10__namespace.createElement("div", { className: "relative" }, /* @__PURE__ */ React10__namespace.createElement(lucideReact.Search, { className: "absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400 pointer-events-none", "aria-hidden": "true" }), /* @__PURE__ */ React10__namespace.createElement(
          "input",
          {
            type: "text",
            value: searchQuery,
            onChange: (e) => setSearchQuery(e.target.value),
            placeholder: placeholder || "Buscar op\xE7\xF5es...",
            "aria-label": searchOptionsAriaLabel,
            className: "w-full pl-8 pr-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800  focus:outline-none focus:ring-2 focus:ring-blue-600  transition-all"
          }
        )), normalizedOptions.length > 1 && /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center justify-between px-1 text-[11px] text-slate-500 font-medium" }, /* @__PURE__ */ React10__namespace.createElement(
          "button",
          {
            type: "button",
            onClick: handleSelectAll,
            className: "hover:text-blue-600 transition-colors cursor-pointer rounded px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          },
          "Selecionar todos"
        ), /* @__PURE__ */ React10__namespace.createElement(
          "button",
          {
            type: "button",
            onClick: handleClear,
            className: "hover:text-rose-600 transition-colors cursor-pointer rounded px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
          },
          "Desmarcar todos"
        )), /* @__PURE__ */ React10__namespace.createElement("div", { className: "max-h-48 overflow-y-auto space-y-0.5 divide-y divide-slate-50 pr-0.5" }, visibleOptions.length > 0 ? visibleOptions.map((opt, i) => {
          const isChecked = selectedValues.some((v) => String(v) === String(opt.value));
          return /* @__PURE__ */ React10__namespace.createElement("label", { key: `check-opt-${i}-${opt.value}`, className: "flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-100/80 cursor-pointer select-none transition-colors" }, /* @__PURE__ */ React10__namespace.createElement(
            "input",
            {
              type: "checkbox",
              checked: isChecked,
              onChange: () => handleCheckboxToggle(opt.value),
              className: "w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500 focus:ring-offset-0 cursor-pointer focus-visible:ring-2"
            }
          ), /* @__PURE__ */ React10__namespace.createElement("span", { className: "truncate text-slate-700" }, opt.label));
        }) : /* @__PURE__ */ React10__namespace.createElement("div", { role: "status", "aria-live": "polite", className: "py-4 text-center text-slate-400 italic" }, "Nenhuma op\xE7\xE3o encontrada.")), /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center justify-between pt-2 border-t border-slate-100" }, /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-[11px] text-slate-500", "aria-live": "polite" }, selectedValues.length, " de ", normalizedOptions.length, " selecionado(s)"), /* @__PURE__ */ React10__namespace.createElement(
          "button",
          {
            type: "button",
            onClick: () => setIsOpen(false),
            className: "px-2.5 py-1 text-xs font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-1"
          },
          "Concluir"
        )))
      )
    );
  }
);
TableColumnFilter.displayName = "TableColumnFilter";

// src/components/core/Table.tsx
var TableHeader = React10__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ React10__namespace.createElement("thead", { ref, className: cn("bg-slate-100/90 text-xs sm:text-sm font-semibold text-slate-900 border-b border-slate-200/80", className), ...props }));
TableHeader.displayName = "TableHeader";
var TableBody = React10__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ React10__namespace.createElement("tbody", { ref, className: cn("divide-y divide-slate-100 bg-white", className), ...props }));
TableBody.displayName = "TableBody";
var TableFooter = React10__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ React10__namespace.createElement("tfoot", { ref, className: cn("bg-slate-50 font-medium text-slate-900 border-t border-slate-200", className), ...props }));
TableFooter.displayName = "TableFooter";
var TableRow = React10__namespace.forwardRef(({ className, hoverable = true, isInteractive = false, selected, onClick, onKeyDown, tabIndex, role, ...props }, ref) => {
  const isClickable = isInteractive || Boolean(onClick);
  return /* @__PURE__ */ React10__namespace.createElement(
    "tr",
    {
      ref,
      tabIndex: isClickable ? tabIndex ?? 0 : tabIndex,
      role,
      "aria-selected": selected,
      onClick,
      onKeyDown: (e) => handleRowKeyDown(e, isClickable, onClick, onKeyDown),
      className: cn(
        "border-slate-100 last:border-b-0 transition-colors motion-reduce:transition-none",
        hoverable && "hover:bg-slate-50/70",
        selected && "bg-blue-50/70 hover:bg-blue-50/90",
        isClickable && "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-inset",
        className
      ),
      ...props
    }
  );
});
TableRow.displayName = "TableRow";
var TableHead = React10__namespace.forwardRef(
  ({
    className,
    align = "left",
    scope = "col",
    sortable = false,
    sortDirection,
    onSort,
    sortAriaLabel,
    filterable = false,
    filterType = "checkbox",
    filterOptions,
    filterValue,
    onFilterChange,
    filterPlaceholder,
    variant,
    children,
    ...props
  }, ref) => {
    const isCaf = variant === "caf";
    const ariaSortValue = sortDirection || (sortable ? "none" : void 0);
    const hasFilter = filterable && Boolean(onFilterChange || filterOptions);
    const resolvedSortAriaLabel = resolveSortButtonAriaLabel(children, sortDirection, sortAriaLabel);
    const sortButton = sortable ? /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        type: "button",
        onClick: onSort,
        "aria-label": resolvedSortAriaLabel,
        className: cn(
          "group inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 -mx-1.5 -my-1 font-semibold",
          isCaf ? "text-white hover:bg-white/10" : "font-bold text-slate-900 hover:bg-slate-200/70",
          "transition-colors motion-reduce:transition-none cursor-pointer",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1",
          align === "center" && "justify-center mx-auto",
          align === "right" && "justify-end ml-auto"
        )
      },
      /* @__PURE__ */ React10__namespace.createElement("span", null, children),
      /* @__PURE__ */ React10__namespace.createElement("span", { className: cn("inline-flex shrink-0", isCaf ? "text-white/80 group-hover:text-white" : "text-slate-600 group-hover:text-slate-900"), "aria-hidden": "true" }, sortDirection === "ascending" ? /* @__PURE__ */ React10__namespace.createElement(lucideReact.ArrowUp, { className: "w-3.5 h-3.5" }) : sortDirection === "descending" ? /* @__PURE__ */ React10__namespace.createElement(lucideReact.ArrowDown, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ React10__namespace.createElement(lucideReact.ArrowUpDown, { className: "w-3.5 h-3.5 opacity-60 group-hover:opacity-100" }))
    ) : null;
    const baseThClasses = cn(
      isCaf ? "font-semibold text-white tracking-tight text-left" : "font-bold text-slate-900 tracking-tight text-left",
      align === "center" && "text-center",
      align === "right" && "text-right",
      className
    );
    if (!hasFilter) {
      return /* @__PURE__ */ React10__namespace.createElement("th", { ref, scope, "aria-sort": ariaSortValue, className: baseThClasses, ...props }, sortable ? sortButton : children);
    }
    return /* @__PURE__ */ React10__namespace.createElement(
      "th",
      {
        ref,
        scope,
        "aria-sort": ariaSortValue,
        className: cn(
          isCaf ? "font-semibold text-white tracking-tight text-left relative" : "font-bold text-slate-900 tracking-tight text-left relative",
          align === "center" && "text-center",
          align === "right" && "text-right",
          className
        ),
        ...props
      },
      /* @__PURE__ */ React10__namespace.createElement("div", { className: cn("inline-flex items-center gap-1.5 max-w-full", align === "center" && "justify-center mx-auto", align === "right" && "justify-end ml-auto") }, sortable ? sortButton : /* @__PURE__ */ React10__namespace.createElement("span", null, children), /* @__PURE__ */ React10__namespace.createElement(
        TableColumnFilter,
        {
          columnTitle: children,
          filterType,
          options: filterOptions,
          value: filterValue,
          onChange: onFilterChange,
          placeholder: filterPlaceholder,
          align,
          isCaf
        }
      ))
    );
  }
);
TableHead.displayName = "TableHead";
var TableCell = React10__namespace.forwardRef(({ className, bold, align = "left", as, scope, ...props }, ref) => {
  const isRowHeader = as === "th" || scope === "row";
  const Component = isRowHeader ? "th" : "td";
  const shouldBeBold = bold !== void 0 ? bold : isRowHeader;
  return /* @__PURE__ */ React10__namespace.createElement(
    Component,
    {
      ref,
      scope: scope ?? (isRowHeader ? "row" : void 0),
      className: cn(
        "leading-relaxed transition-colors motion-reduce:transition-none",
        shouldBeBold ? "font-bold text-slate-900" : "font-normal text-slate-700",
        isRowHeader && "text-left",
        align === "center" && "text-center",
        align === "right" && "text-right",
        className
      ),
      ...props
    }
  );
});
TableCell.displayName = "TableCell";
var TableCaption = React10__namespace.forwardRef(({ className, side = "bottom", srOnly = false, ...props }, ref) => /* @__PURE__ */ React10__namespace.createElement(
  "caption",
  {
    ref,
    className: cn(srOnly ? "sr-only" : cn("text-xs sm:text-sm text-slate-600 font-medium", side === "top" ? "caption-top mb-3 text-left" : "caption-bottom mt-3 text-center"), className),
    ...props
  }
));
TableCaption.displayName = "TableCaption";
var TablePagination = React10__namespace.forwardRef(
  ({
    className,
    variant = "default",
    currentPage,
    totalPages,
    totalItems,
    pageSize,
    onPageChange,
    showInfo = true,
    showFirstLast = true,
    pageSizeOptions,
    onPageSizeChange,
    ariaLabel = "Pagina\xE7\xE3o da tabela",
    itemLabel = "itens",
    ...props
  }, ref) => {
    const isCaf = variant === "caf";
    const pages = React10__namespace.useMemo(() => getPaginationRange(currentPage, totalPages), [currentPage, totalPages]);
    const { startIndex, endIndex } = calculatePaginationOffsets(currentPage, pageSize, totalItems);
    const {
      isPageSizeOpen,
      setIsPageSizeOpen,
      pageSizeButtonRef,
      pageSizeMenuRef,
      menuCoords
    } = useTablePageSizeMenu();
    const navButtonClass = cn(
      "inline-flex items-center justify-center h-8 rounded-lg border border-slate-200/80 bg-white text-slate-700 shadow-xs transition-colors motion-reduce:transition-none shrink-0",
      "hover:bg-slate-100 hover:text-slate-900 hover:border-slate-300 cursor-pointer",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1",
      "disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none disabled:border-slate-200"
    );
    return /* @__PURE__ */ React10__namespace.createElement(
      "div",
      {
        ref,
        role: "group",
        "aria-label": ariaLabel,
        className: cn(
          "flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 px-3 sm:px-6 py-3 border-t border-slate-200/80 bg-slate-50/50 text-slate-700 text-xs sm:text-sm select-none",
          isCaf && "bg-white border-slate-100 text-slate-500",
          className
        ),
        ...props
      },
      /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center justify-between w-full sm:w-auto gap-2 sm:gap-4" }, showInfo && /* @__PURE__ */ React10__namespace.createElement("div", { role: "status", "aria-live": "polite", className: cn("text-xs sm:text-sm font-medium", isCaf ? "text-slate-500 font-normal" : "text-slate-600") }, isCaf ? /* @__PURE__ */ React10__namespace.createElement(React10__namespace.Fragment, null, "P\xE1gina ", /* @__PURE__ */ React10__namespace.createElement("span", { className: "font-semibold text-slate-800" }, currentPage), " de ", /* @__PURE__ */ React10__namespace.createElement("span", { className: "font-semibold text-slate-800" }, totalPages), " (", totalItems ?? 0, " ", itemLabel, ")") : totalItems !== void 0 && pageSize !== void 0 ? /* @__PURE__ */ React10__namespace.createElement(React10__namespace.Fragment, null, /* @__PURE__ */ React10__namespace.createElement("span", { className: "hidden sm:inline" }, "Mostrando "), /* @__PURE__ */ React10__namespace.createElement("span", { className: "font-semibold text-slate-900" }, totalItems === 0 ? 0 : startIndex + 1), " a ", /* @__PURE__ */ React10__namespace.createElement("span", { className: "font-semibold text-slate-900" }, Math.min(endIndex, totalItems)), " ", "de ", /* @__PURE__ */ React10__namespace.createElement("span", { className: "font-semibold text-slate-900" }, totalItems), " ", itemLabel) : /* @__PURE__ */ React10__namespace.createElement(React10__namespace.Fragment, null, "P\xE1gina ", /* @__PURE__ */ React10__namespace.createElement("span", { className: "font-semibold text-slate-900" }, currentPage), " de ", /* @__PURE__ */ React10__namespace.createElement("span", { className: "font-semibold text-slate-900" }, totalPages)))),
      isCaf ? /* @__PURE__ */ React10__namespace.createElement("nav", { role: "navigation", "aria-label": ariaLabel, className: "inline-flex items-center gap-1 sm:gap-1.5" }, /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: () => onPageChange(currentPage - 1),
          disabled: currentPage <= 1,
          "aria-label": "P\xE1gina anterior",
          className: "w-7 h-7 sm:w-8 sm:h-8 inline-flex items-center justify-center rounded-md border border-slate-200/90 bg-white text-slate-400 hover:text-slate-700 hover:border-slate-300 disabled:opacity-40 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299] focus-visible:ring-offset-1"
        },
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.ChevronLeft, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      ), pages.map((p, idx) => {
        if (typeof p === "string") {
          return /* @__PURE__ */ React10__namespace.createElement("span", { key: `ellipsis-${idx}`, className: "inline-flex items-center justify-center min-w-7 h-7 text-slate-400 select-none text-xs", "aria-hidden": "true" }, "\u2026");
        }
        const isActive = p === currentPage;
        return /* @__PURE__ */ React10__namespace.createElement(
          "button",
          {
            key: `page-${p}`,
            type: "button",
            onClick: () => onPageChange(p),
            "aria-current": isActive ? "page" : void 0,
            "aria-label": isActive ? `P\xE1gina ${p}, p\xE1gina atual` : `Ir para a p\xE1gina ${p}`,
            className: cn(
              "w-7 h-7 sm:w-8 sm:h-8 inline-flex items-center justify-center text-xs font-bold rounded-md transition-colors cursor-pointer",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299] focus-visible:ring-offset-1",
              isActive ? "bg-[#0b3299] text-white shadow-2xs" : "bg-white text-slate-700 hover:bg-slate-100 border border-transparent"
            )
          },
          p
        );
      }), /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: () => onPageChange(currentPage + 1),
          disabled: currentPage >= totalPages,
          "aria-label": "Pr\xF3xima p\xE1gina",
          className: "w-7 h-7 sm:w-8 sm:h-8 inline-flex items-center justify-center rounded-md border border-slate-200/90 bg-white text-slate-400 hover:text-slate-700 hover:border-slate-300 disabled:opacity-40 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299] focus-visible:ring-offset-1"
        },
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.ChevronRight, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      )) : /* @__PURE__ */ React10__namespace.createElement("nav", { role: "navigation", "aria-label": ariaLabel, className: "w-full sm:w-auto" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex sm:hidden items-center justify-between w-full gap-2 pt-2 border-t border-slate-200/60" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "inline-flex items-center gap-1" }, showFirstLast && /* @__PURE__ */ React10__namespace.createElement("button", { type: "button", onClick: () => onPageChange(1), disabled: currentPage <= 1, "aria-label": "Ir para a primeira p\xE1gina", className: cn(navButtonClass, "w-8 h-8 p-0") }, /* @__PURE__ */ React10__namespace.createElement(lucideReact.ChevronsLeft, { className: "w-4 h-4", "aria-hidden": "true" }), /* @__PURE__ */ React10__namespace.createElement("span", { className: "sr-only" }, "Primeira p\xE1gina")), /* @__PURE__ */ React10__namespace.createElement("button", { type: "button", onClick: () => onPageChange(currentPage - 1), disabled: currentPage <= 1, "aria-label": "Ir para a p\xE1gina anterior", className: cn(navButtonClass, "w-8 h-8 p-0") }, /* @__PURE__ */ React10__namespace.createElement(lucideReact.ChevronLeft, { className: "w-4 h-4", "aria-hidden": "true" }), /* @__PURE__ */ React10__namespace.createElement("span", { className: "sr-only" }, "P\xE1gina anterior"))), /* @__PURE__ */ React10__namespace.createElement("div", { className: "text-xs font-medium text-slate-700 select-none text-center px-1" }, "P\xE1gina ", /* @__PURE__ */ React10__namespace.createElement("strong", { className: "font-bold text-slate-900" }, currentPage), " de ", /* @__PURE__ */ React10__namespace.createElement("strong", { className: "font-bold text-slate-900" }, totalPages)), /* @__PURE__ */ React10__namespace.createElement("div", { className: "inline-flex items-center gap-1" }, /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: () => onPageChange(currentPage + 1),
          disabled: currentPage >= totalPages,
          "aria-label": "Ir para a pr\xF3xima p\xE1gina",
          className: cn(navButtonClass, "w-8 h-8 p-0")
        },
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.ChevronRight, { className: "w-4 h-4", "aria-hidden": "true" }),
        /* @__PURE__ */ React10__namespace.createElement("span", { className: "sr-only" }, "Pr\xF3xima p\xE1gina")
      ), showFirstLast && /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: () => onPageChange(totalPages),
          disabled: currentPage >= totalPages,
          "aria-label": "Ir para a \xFAltima p\xE1gina",
          className: cn(navButtonClass, "w-8 h-8 p-0")
        },
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.ChevronsRight, { className: "w-4 h-4", "aria-hidden": "true" }),
        /* @__PURE__ */ React10__namespace.createElement("span", { className: "sr-only" }, "\xDAltima p\xE1gina")
      ))), /* @__PURE__ */ React10__namespace.createElement("div", { className: "hidden sm:inline-flex items-center gap-1 sm:gap-1.5 justify-end" }, showFirstLast && /* @__PURE__ */ React10__namespace.createElement("button", { type: "button", onClick: () => onPageChange(1), disabled: currentPage <= 1, "aria-label": "Ir para a primeira p\xE1gina", className: cn(navButtonClass, "w-8 p-0") }, /* @__PURE__ */ React10__namespace.createElement(lucideReact.ChevronsLeft, { className: "w-4 h-4", "aria-hidden": "true" }), /* @__PURE__ */ React10__namespace.createElement("span", { className: "sr-only" }, "Primeira p\xE1gina")), /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: () => onPageChange(currentPage - 1),
          disabled: currentPage <= 1,
          "aria-label": "Ir para a p\xE1gina anterior",
          className: cn(navButtonClass, "gap-1 px-2.5 sm:px-3")
        },
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.ChevronLeft, { className: "w-4 h-4", "aria-hidden": "true" }),
        /* @__PURE__ */ React10__namespace.createElement("span", { className: "hidden sm:inline font-medium" }, "Anterior")
      ), /* @__PURE__ */ React10__namespace.createElement("div", { className: "inline-flex items-center gap-1" }, pages.map((p, idx) => {
        if (typeof p === "string") {
          return /* @__PURE__ */ React10__namespace.createElement("span", { key: `ellipsis-${idx}`, className: "inline-flex items-center justify-center min-w-8 h-8 text-slate-400 select-none text-xs sm:text-sm", "aria-hidden": "true" }, "\u2026");
        }
        const isActive = p === currentPage;
        return /* @__PURE__ */ React10__namespace.createElement(
          "button",
          {
            type: "button",
            key: `page-${p}`,
            onClick: () => onPageChange(p),
            "aria-current": isActive ? "page" : void 0,
            "aria-label": isActive ? `P\xE1gina ${p}, p\xE1gina atual` : `Ir para a p\xE1gina ${p}`,
            className: cn(
              "inline-flex items-center justify-center min-w-8 h-8 px-2 text-xs sm:text-sm font-medium rounded-lg transition-colors motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1",
              isActive ? "bg-slate-900 text-white font-semibold shadow-xs" : "text-slate-700 hover:bg-slate-200/70 hover:text-slate-900 border border-transparent"
            )
          },
          p
        );
      })), /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: () => onPageChange(currentPage + 1),
          disabled: currentPage >= totalPages,
          "aria-label": "Ir para a pr\xF3xima p\xE1gina",
          className: cn(navButtonClass, "gap-1 px-2.5 sm:px-3")
        },
        /* @__PURE__ */ React10__namespace.createElement("span", { className: "hidden sm:inline font-medium" }, "Pr\xF3xima"),
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.ChevronRight, { className: "w-4 h-4", "aria-hidden": "true" })
      ), showFirstLast && /* @__PURE__ */ React10__namespace.createElement("button", { type: "button", onClick: () => onPageChange(totalPages), disabled: currentPage >= totalPages, "aria-label": "Ir para a \xFAltima p\xE1gina", className: cn(navButtonClass, "w-8 p-0") }, /* @__PURE__ */ React10__namespace.createElement(lucideReact.ChevronsRight, { className: "w-4 h-4", "aria-hidden": "true" }), /* @__PURE__ */ React10__namespace.createElement("span", { className: "sr-only" }, "\xDAltima p\xE1gina")))),
      pageSizeOptions && pageSizeOptions.length > 0 && onPageSizeChange && /* @__PURE__ */ React10__namespace.createElement("div", { className: "inline-flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-slate-500 font-normal shrink-0" }, /* @__PURE__ */ React10__namespace.createElement("span", { className: "whitespace-nowrap" }, "Itens por p\xE1gina:"), isCaf ? /* @__PURE__ */ React10__namespace.createElement("div", { className: "relative inline-flex items-center" }, /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          ref: pageSizeButtonRef,
          type: "button",
          onClick: () => setIsPageSizeOpen((prev) => !prev),
          "aria-haspopup": "listbox",
          "aria-expanded": isPageSizeOpen,
          "aria-label": `Selecionar itens por p\xE1gina, atualmente ${pageSize}`,
          className: "inline-flex items-center justify-between gap-1.5 min-w-13.5 px-2.5 py-1 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm font-medium text-slate-800 shadow-2xs hover:border-slate-300 hover:bg-slate-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        },
        /* @__PURE__ */ React10__namespace.createElement("span", null, pageSize),
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.ChevronDown, { className: cn("w-3.5 h-3.5 text-slate-400 transition-transform duration-150", isPageSizeOpen && "rotate-180"), "aria-hidden": "true" })
      ), isPageSizeOpen && typeof document !== "undefined" && reactDom.createPortal(
        /* @__PURE__ */ React10__namespace.createElement(
          "div",
          {
            ref: pageSizeMenuRef,
            role: "listbox",
            "aria-label": "Op\xE7\xF5es de quantidade de itens por p\xE1gina",
            style: {
              position: "fixed",
              left: menuCoords ? `${menuCoords.left}px` : void 0,
              top: menuCoords?.top !== void 0 ? `${menuCoords.top}px` : void 0,
              bottom: menuCoords?.bottom !== void 0 ? `${menuCoords.bottom}px` : void 0,
              zIndex: 99999
            },
            className: "min-w-21 max-h-60 overflow-y-auto bg-white rounded-xl shadow-2xl border border-slate-200/90 ring-1 ring-slate-900/5 py-1.5 animate-in fade-in-50 zoom-in-95 duration-100"
          },
          pageSizeOptions.map((opt) => {
            const isSelected = opt === pageSize;
            return /* @__PURE__ */ React10__namespace.createElement(
              "button",
              {
                key: opt,
                type: "button",
                role: "option",
                "aria-selected": isSelected,
                onClick: () => {
                  onPageSizeChange(opt);
                  setIsPageSizeOpen(false);
                  pageSizeButtonRef.current?.focus();
                },
                className: cn(
                  "w-full flex items-center gap-1.5 pl-2.5 pr-4 py-1.5 text-xs text-slate-700 hover:bg-slate-100/80 cursor-pointer transition-colors text-left",
                  isSelected && "font-semibold text-slate-900 bg-slate-50/80"
                )
              },
              /* @__PURE__ */ React10__namespace.createElement("span", { className: "w-3.5 flex items-center justify-center text-[#0b3299]" }, isSelected ? /* @__PURE__ */ React10__namespace.createElement(lucideReact.Check, { className: "w-3.5 h-3.5 stroke-[2.5]", "aria-hidden": "true" }) : null),
              /* @__PURE__ */ React10__namespace.createElement("span", null, opt)
            );
          })
        ),
        document.body
      )) : /* @__PURE__ */ React10__namespace.createElement(
        "select",
        {
          id: "table-page-size-select",
          value: pageSize,
          onChange: (e) => onPageSizeChange(Number(e.target.value)),
          "aria-label": "Selecionar quantidade de itens por p\xE1gina",
          className: "rounded-lg border bg-white px-2 py-1 text-xs sm:text-sm font-medium text-slate-800 shadow-xs hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 cursor-pointer"
        },
        pageSizeOptions.map((opt) => /* @__PURE__ */ React10__namespace.createElement("option", { key: opt, value: opt }, opt))
      ))
    );
  }
);
TablePagination.displayName = "TablePagination";
var Table = React10__namespace.forwardRef(
  ({
    className,
    variant = "default",
    density = "default",
    columnsCount,
    boldFirstColumn = true,
    boldColumns,
    headers,
    columns,
    showHeader = true,
    hasHeader,
    data,
    hoverable = true,
    rowHeaderColIndex,
    emptyMessage = "Nenhum dado encontrado.",
    isLoading = false,
    loadingMessage = "Carregando dados da tabela...",
    scrollableRegionLabel,
    keyboardScrollable = true,
    containerProps,
    onRowClick,
    backgroundColor,
    textColor,
    borderRadius,
    limit,
    pageSize,
    page,
    defaultPage = 1,
    onPageChange,
    totalItems,
    showPagination,
    hideOnSinglePage = false,
    showPaginationInfo = true,
    showFirstLastButtons = true,
    pageSizeOptions,
    onPageSizeChange,
    paginationAriaLabel,
    paginationClassName,
    filterable,
    filters,
    defaultFilters,
    onFilterChange,
    style,
    children,
    ...props
  }, ref) => {
    const {
      activePage,
      totalPages,
      totalCount,
      effectivePageSize,
      startIndex,
      normalizedColumns,
      columnsFilterOptionsMap,
      filteredData,
      paginatedData,
      activeFilters,
      isFiltered,
      shouldRenderPagination,
      handleColumnFilterChange,
      handleClearAllFilters,
      handlePageChange,
      handlePageSizeChange
    } = useTableState({
      data,
      columns,
      headers,
      columnsCount,
      boldFirstColumn,
      boldColumns,
      pageSize,
      limit,
      page,
      defaultPage,
      onPageChange,
      totalItems,
      pageSizeOptions,
      onPageSizeChange,
      showPagination,
      hideOnSinglePage,
      isLoading,
      filterable,
      filters,
      defaultFilters,
      onFilterChange
    });
    const containerStyles = resolveContainerStyles({
      backgroundColor,
      textColor,
      borderRadius,
      style
    });
    const containerAriaLabel = getContainerAriaLabel(scrollableRegionLabel, props["aria-label"]);
    const isDeclarativeMode = checkIsDeclarativeTable(normalizedColumns.length, data?.length);
    const shouldRenderHeader = checkShouldRenderHeader(showHeader, hasHeader);
    Boolean(filterable || normalizedColumns.some((c) => c.filterable));
    return /* @__PURE__ */ React10__namespace.createElement(
      "div",
      {
        style: Object.keys(containerStyles).length > 0 ? containerStyles : void 0,
        ...containerProps,
        className: cn(
          "w-full rounded-2xl border border-slate-200/80 bg-white shadow-xs overflow-hidden transition-all motion-reduce:transition-none flex flex-col",
          containerProps?.className,
          className
        )
      },
      /* @__PURE__ */ React10__namespace.createElement(
        "div",
        {
          role: "region",
          "aria-label": containerAriaLabel,
          tabIndex: keyboardScrollable ? 0 : void 0,
          className: cn("w-full overflow-x-auto", keyboardScrollable && "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-inset")
        },
        /* @__PURE__ */ React10__namespace.createElement("table", { ref, "aria-busy": isLoading ? true : void 0, className: cn(tableVariants({ variant, density })), ...props }, isDeclarativeMode ? /* @__PURE__ */ React10__namespace.createElement(React10__namespace.Fragment, null, shouldRenderHeader && normalizedColumns.length > 0 && /* @__PURE__ */ React10__namespace.createElement(TableHeader, { className: variant === "caf" ? "bg-[#0b3299] text-white border-b-0" : void 0 }, /* @__PURE__ */ React10__namespace.createElement(TableRow, { hoverable: false, className: variant === "caf" ? "border-b-0 hover:bg-transparent" : void 0 }, normalizedColumns.map((col, colIndex) => {
          const colKey = col.key || `col-${colIndex}`;
          const isAvaliacaoCol = col.key?.toLowerCase() === "avaliacao" || typeof col.header === "string" && col.header.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes("avaliacao");
          const isColFilterable = variant === "caf" && isAvaliacaoCol ? false : col.filterable !== void 0 ? col.filterable : filterable ?? false;
          const colFilterOptions = columnsFilterOptionsMap[colIndex];
          const currentFilterValue = activeFilters[colKey] ?? activeFilters[col.key || ""] ?? (typeof col.header === "string" ? activeFilters[col.header] : void 0);
          return /* @__PURE__ */ React10__namespace.createElement(
            TableHead,
            {
              key: colKey,
              variant,
              align: col.align,
              sortable: col.sortable,
              sortDirection: col.sortDirection,
              onSort: col.onSort,
              sortAriaLabel: col.sortAriaLabel,
              style: col.width ? { width: col.width } : void 0,
              filterable: isColFilterable,
              filterType: col.filterType || "checkbox",
              filterOptions: colFilterOptions,
              filterValue: currentFilterValue,
              onFilterChange: (val) => handleColumnFilterChange(colKey, val),
              filterPlaceholder: col.filterPlaceholder
            },
            col.header
          );
        }))), /* @__PURE__ */ React10__namespace.createElement(TableBody, null, isLoading ? /* @__PURE__ */ React10__namespace.createElement(TableRow, { hoverable: false }, /* @__PURE__ */ React10__namespace.createElement(TableCell, { colSpan: normalizedColumns.length || columnsCount || 1, className: "py-12 text-center" }, /* @__PURE__ */ React10__namespace.createElement("div", { role: "status", "aria-live": "polite", className: "inline-flex flex-col items-center justify-center gap-2 text-slate-600 font-medium" }, /* @__PURE__ */ React10__namespace.createElement(lucideReact.Loader2, { className: "w-6 h-6 animate-spin text-blue-600 shrink-0 inline-block", "aria-hidden": "true" }), /* @__PURE__ */ React10__namespace.createElement("span", null, loadingMessage)))) : paginatedData && paginatedData.length > 0 ? paginatedData.map((row, indexOnPage) => {
          const rowIndex = startIndex + indexOnPage;
          const isArrayRow = Array.isArray(row);
          const totalCols = normalizedColumns.length > 0 ? normalizedColumns.length : typeof columnsCount === "number" ? columnsCount : isArrayRow ? row.length : Object.keys(row).length;
          return /* @__PURE__ */ React10__namespace.createElement(TableRow, { key: `row-${rowIndex}`, hoverable, isInteractive: Boolean(onRowClick), onClick: onRowClick ? () => onRowClick(row, rowIndex) : void 0 }, Array.from({ length: totalCols }).map((_, colIndex) => {
            const colDef = normalizedColumns[colIndex];
            const cellBold = isColumnBold(colIndex, colDef, boldFirstColumn, boldColumns);
            const isRowHeader = colDef?.isRowHeader ?? (rowHeaderColIndex !== void 0 ? rowHeaderColIndex === colIndex : false);
            const { renderedContent } = extractCellValue({
              row,
              colIndex,
              colDef,
              rowIndex
            });
            return /* @__PURE__ */ React10__namespace.createElement(TableCell, { key: `cell-${rowIndex}-${colIndex}`, as: isRowHeader ? "th" : "td", scope: isRowHeader ? "row" : void 0, bold: cellBold, align: colDef?.align }, renderedContent);
          }));
        }) : filteredData && filteredData.length === 0 && data && data.length > 0 && isFiltered ? /* @__PURE__ */ React10__namespace.createElement(TableRow, { hoverable: false }, /* @__PURE__ */ React10__namespace.createElement(TableCell, { colSpan: normalizedColumns.length || columnsCount || 1, className: "py-10 text-center" }, /* @__PURE__ */ React10__namespace.createElement("div", { role: "status", "aria-live": "polite", className: "flex flex-col items-center justify-center gap-2" }, /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-slate-600 font-medium" }, "Nenhum resultado encontrado para os filtros aplicados."), /* @__PURE__ */ React10__namespace.createElement(
          "button",
          {
            type: "button",
            onClick: handleClearAllFilters,
            className: "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1"
          },
          /* @__PURE__ */ React10__namespace.createElement(lucideReact.RotateCcw, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
          /* @__PURE__ */ React10__namespace.createElement("span", null, "Limpar todos os filtros")
        )))) : /* @__PURE__ */ React10__namespace.createElement(TableRow, { hoverable: false }, /* @__PURE__ */ React10__namespace.createElement(TableCell, { colSpan: normalizedColumns.length || columnsCount || 1, className: "py-8 text-center" }, /* @__PURE__ */ React10__namespace.createElement("div", { role: "status", "aria-live": "polite", className: "text-slate-600 font-medium italic" }, emptyMessage))))) : shouldRenderHeader ? children : filterChildrenWithoutHeader(children))
      ),
      shouldRenderPagination && /* @__PURE__ */ React10__namespace.createElement(
        TablePagination,
        {
          variant,
          currentPage: activePage,
          totalPages,
          totalItems: totalCount,
          pageSize: effectivePageSize,
          onPageChange: handlePageChange,
          showInfo: showPaginationInfo,
          showFirstLast: variant === "caf" ? false : showFirstLastButtons,
          pageSizeOptions: pageSizeOptions ?? (variant === "caf" ? [5, 10, 15, 20, 30, 50] : void 0),
          onPageSizeChange: handlePageSizeChange,
          ariaLabel: paginationAriaLabel,
          className: paginationClassName
        }
      )
    );
  }
);
Table.displayName = "Table";
var badgeVariants = classVarianceAuthority.cva(
  "inline-flex items-center gap-1.5 font-medium transition-colors select-none",
  {
    variants: {
      variant: {
        default: "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900",
        secondary: "bg-slate-100 text-slate-800 border border-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700",
        info: "bg-blue-50 text-blue-800 border border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800",
        success: "bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800",
        warning: "bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800",
        destructive: "bg-rose-50 text-rose-800 border border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800",
        outline: "bg-transparent text-slate-700 border border-slate-300 dark:text-slate-300 dark:border-slate-700",
        pmsp: "bg-[#0b3299] text-white border border-[#082878] shadow-xs"
      },
      size: {
        sm: "text-[11px] px-2 py-0.5 rounded-sm",
        md: "text-xs px-2.5 py-1 rounded-md",
        lg: "text-sm px-3 py-1.5 rounded-lg"
      },
      pill: {
        true: "!rounded-full"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      pill: false
    }
  }
);

// src/components/core/Badge.tsx
var Badge = React10__namespace.forwardRef(
  ({
    className,
    variant,
    size,
    pill,
    icon,
    onRemove,
    removeAriaLabel = "Remover",
    children,
    ...props
  }, ref) => {
    return /* @__PURE__ */ React10__namespace.createElement(
      "span",
      {
        ref,
        className: cn(badgeVariants({ variant, size, pill }), className),
        ...props
      },
      icon && /* @__PURE__ */ React10__namespace.createElement("span", { className: "inline-flex shrink-0" }, icon),
      /* @__PURE__ */ React10__namespace.createElement("span", null, children),
      onRemove && /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: (e) => {
            e.stopPropagation();
            onRemove();
          },
          "aria-label": removeAriaLabel,
          className: "ml-0.5 inline-flex h-3.5 w-3.5 items-center justify-center rounded-full hover:bg-black/10 dark:hover:bg-white/20 transition-colors cursor-pointer"
        },
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.X, { className: "h-2.5 w-2.5" })
      )
    );
  }
);
Badge.displayName = "Badge";
var alertVariants = classVarianceAuthority.cva(
  "relative w-full rounded-lg border p-4 text-sm transition-all flex items-start gap-3",
  {
    variants: {
      variant: {
        info: "bg-blue-50/80 border-blue-200 text-blue-900 dark:bg-blue-950/40 dark:border-blue-900 dark:text-blue-200 [&>svg]:text-blue-600 dark:[&>svg]:text-blue-400",
        success: "bg-emerald-50/80 border-emerald-200 text-emerald-900 dark:bg-emerald-950/40 dark:border-emerald-900 dark:text-emerald-200 [&>svg]:text-emerald-600 dark:[&>svg]:text-emerald-400",
        warning: "bg-amber-50/80 border-amber-200 text-amber-900 dark:bg-amber-950/40 dark:border-amber-900 dark:text-amber-200 [&>svg]:text-amber-600 dark:[&>svg]:text-amber-400",
        destructive: "bg-rose-50/80 border-rose-200 text-rose-900 dark:bg-rose-950/40 dark:border-rose-900 dark:text-rose-200 [&>svg]:text-rose-600 dark:[&>svg]:text-rose-400",
        neutral: "bg-slate-50 border-slate-200 text-slate-900 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-100 [&>svg]:text-slate-600 dark:[&>svg]:text-slate-400"
      }
    },
    defaultVariants: {
      variant: "info"
    }
  }
);

// src/components/core/Alert.tsx
var DEFAULT_ALERT_ICONS = {
  info: lucideReact.Info,
  success: lucideReact.CheckCircle2,
  warning: lucideReact.AlertTriangle,
  destructive: lucideReact.AlertCircle,
  neutral: lucideReact.Info
};
var Alert = React10__namespace.forwardRef(
  ({
    className,
    variant = "info",
    title,
    icon,
    onClose,
    closeAriaLabel = "Fechar alerta",
    action,
    children,
    ...props
  }, ref) => {
    const resolvedVariant = variant || "info";
    const DefaultIcon = DEFAULT_ALERT_ICONS[resolvedVariant];
    let renderedIcon = null;
    if (icon === false) {
      renderedIcon = null;
    } else if (icon) {
      renderedIcon = icon;
    } else {
      renderedIcon = /* @__PURE__ */ React10__namespace.createElement(DefaultIcon, { className: "h-5 w-5 shrink-0 mt-0.5" });
    }
    return /* @__PURE__ */ React10__namespace.createElement(
      "div",
      {
        ref,
        role: resolvedVariant === "destructive" || resolvedVariant === "warning" ? "alert" : "status",
        className: cn(alertVariants({ variant: resolvedVariant }), className),
        ...props
      },
      renderedIcon,
      /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex-1 space-y-1" }, title && /* @__PURE__ */ React10__namespace.createElement("div", { className: "font-semibold text-sm leading-tight" }, title), children && /* @__PURE__ */ React10__namespace.createElement("div", { className: "text-sm opacity-90 leading-relaxed" }, children), action && /* @__PURE__ */ React10__namespace.createElement("div", { className: "pt-2" }, action)),
      onClose && /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: onClose,
          "aria-label": closeAriaLabel,
          className: "shrink-0 p-1 -mr-1 -mt-1 rounded-md opacity-70 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10 transition-opacity cursor-pointer"
        },
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.X, { className: "h-4 w-4" })
      )
    );
  }
);
Alert.displayName = "Alert";
var inputVariants = classVarianceAuthority.cva(
  "flex w-full rounded-md border bg-white text-slate-900 transition-colors placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500",
  {
    variants: {
      variant: {
        default: "border-slate-300 focus-visible:border-slate-900 focus-visible:ring-slate-950/20 dark:border-slate-700 dark:focus-visible:border-slate-100 dark:focus-visible:ring-slate-100/20",
        pmsp: "border-slate-300 focus-visible:border-[#0b3299] focus-visible:ring-[#0b3299]/20 shadow-xs",
        error: "border-rose-500 text-rose-900 focus-visible:border-rose-600 focus-visible:ring-rose-500/20 dark:border-rose-700 dark:text-rose-200"
      },
      inputSize: {
        sm: "h-8 px-2.5 text-xs",
        md: "h-10 px-3 py-2 text-sm",
        lg: "h-12 px-4 text-base"
      }
    },
    defaultVariants: {
      variant: "default",
      inputSize: "md"
    }
  }
);

// src/components/core/Input.tsx
var Input = React10__namespace.forwardRef(
  ({
    className,
    variant = "default",
    inputSize = "md",
    type = "text",
    leftIcon,
    rightIcon,
    isInvalid = false,
    isLoading = false,
    disabled,
    ...props
  }, ref) => {
    const resolvedVariant = isInvalid ? "error" : variant;
    if (!leftIcon && !rightIcon && !isLoading) {
      return /* @__PURE__ */ React10__namespace.createElement(
        "input",
        {
          type,
          ref,
          disabled: disabled || isLoading,
          "aria-invalid": isInvalid,
          className: cn(inputVariants({ variant: resolvedVariant, inputSize }), className),
          ...props
        }
      );
    }
    return /* @__PURE__ */ React10__namespace.createElement("div", { className: "relative flex w-full items-center" }, leftIcon && /* @__PURE__ */ React10__namespace.createElement("div", { className: "absolute left-3 flex items-center justify-center pointer-events-none text-slate-400 dark:text-slate-500 [&>svg]:h-4 [&>svg]:w-4" }, leftIcon), /* @__PURE__ */ React10__namespace.createElement(
      "input",
      {
        type,
        ref,
        disabled: disabled || isLoading,
        "aria-invalid": isInvalid,
        className: cn(
          inputVariants({ variant: resolvedVariant, inputSize }),
          leftIcon && "pl-9",
          (rightIcon || isLoading) && "pr-9",
          className
        ),
        ...props
      }
    ), (rightIcon || isLoading) && /* @__PURE__ */ React10__namespace.createElement("div", { className: "absolute right-3 flex items-center justify-center text-slate-400 dark:text-slate-500 [&>svg]:h-4 [&>svg]:w-4" }, isLoading ? /* @__PURE__ */ React10__namespace.createElement(lucideReact.Loader2, { className: "animate-spin" }) : rightIcon));
  }
);
Input.displayName = "Input";
var FormField = React10__namespace.forwardRef(
  ({ className, label, htmlFor, required, helperText, errorMessage, children, ...props }, ref) => {
    const errorId = htmlFor ? `${htmlFor}-error` : void 0;
    const helperId = htmlFor ? `${htmlFor}-helper` : void 0;
    return /* @__PURE__ */ React10__namespace.createElement("div", { ref, className: cn("flex flex-col gap-1.5 w-full", className), ...props }, label && /* @__PURE__ */ React10__namespace.createElement(
      "label",
      {
        htmlFor,
        className: "text-sm font-medium text-slate-900 dark:text-slate-100 flex items-center gap-1 select-none"
      },
      label,
      required && /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-rose-500 font-semibold", "aria-hidden": "true" }, "*")
    ), children, errorMessage ? /* @__PURE__ */ React10__namespace.createElement("p", { id: errorId, role: "alert", className: "text-xs text-rose-600 dark:text-rose-400 mt-0.5" }, errorMessage) : helperText ? /* @__PURE__ */ React10__namespace.createElement("p", { id: helperId, className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5" }, helperText) : null);
  }
);
FormField.displayName = "FormField";
var Textarea = React10__namespace.forwardRef(
  ({
    className,
    isInvalid = false,
    showCount = false,
    maxLength,
    value,
    defaultValue,
    onChange,
    disabled,
    ...props
  }, ref) => {
    const [currentLength, setCurrentLength] = React10__namespace.useState(() => {
      if (typeof value === "string") return value.length;
      if (typeof defaultValue === "string") return defaultValue.length;
      return 0;
    });
    React10__namespace.useEffect(() => {
      if (typeof value === "string") {
        setCurrentLength(value.length);
      }
    }, [value]);
    const handleChange = (e) => {
      setCurrentLength(e.target.value.length);
      onChange?.(e);
    };
    return /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col w-full" }, /* @__PURE__ */ React10__namespace.createElement(
      "textarea",
      {
        ref,
        disabled,
        maxLength,
        value,
        defaultValue,
        onChange: handleChange,
        "aria-invalid": isInvalid,
        className: cn(
          "flex min-h-[90px] w-full rounded-md border bg-white px-3 py-2 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500",
          isInvalid ? "border-rose-500 focus-visible:border-rose-600 focus-visible:ring-rose-500/20 dark:border-rose-700" : "border-slate-300 focus-visible:border-[#0b3299] focus-visible:ring-[#0b3299]/20 dark:border-slate-700 dark:focus-visible:border-slate-100",
          className
        ),
        ...props
      }
    ), showCount && maxLength !== void 0 && /* @__PURE__ */ React10__namespace.createElement("div", { className: "mt-1 text-right text-xs text-slate-400 dark:text-slate-500 select-none" }, currentLength, " / ", maxLength));
  }
);
Textarea.displayName = "Textarea";
var Skeleton = React10__namespace.forwardRef(
  ({ className, shape = "rectangular", ...props }, ref) => {
    return /* @__PURE__ */ React10__namespace.createElement(
      "div",
      {
        ref,
        "aria-hidden": "true",
        className: cn(
          "animate-pulse bg-slate-200 dark:bg-slate-800",
          shape === "circular" && "rounded-full",
          shape === "text" && "h-4 w-full rounded-sm",
          shape === "rectangular" && "rounded-md",
          className
        ),
        ...props
      }
    );
  }
);
Skeleton.displayName = "Skeleton";
var MAX_WIDTH_MAP = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-2xl",
  full: "max-w-4xl"
};
var Modal = ({
  isOpen,
  onClose,
  title,
  description,
  maxWidth = "md",
  children,
  footer,
  hideCloseButton = false
}) => {
  const titleId = React10__namespace.useId();
  const descId = React10__namespace.useId();
  React10__namespace.useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);
  if (!isOpen) return null;
  return /* @__PURE__ */ React10__namespace.createElement(
    "div",
    {
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": title ? titleId : void 0,
      "aria-describedby": description ? descId : void 0,
      className: "fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    },
    /* @__PURE__ */ React10__namespace.createElement(
      "div",
      {
        className: "fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200",
        onClick: onClose,
        "aria-hidden": "true"
      }
    ),
    /* @__PURE__ */ React10__namespace.createElement(
      "div",
      {
        className: cn(
          "relative z-10 w-full rounded-xl bg-white shadow-2xl border border-slate-200 p-6 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-100 transition-all transform animate-in zoom-in-95 duration-200",
          MAX_WIDTH_MAP[maxWidth]
        )
      },
      (title || !hideCloseButton) && /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-start justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800" }, /* @__PURE__ */ React10__namespace.createElement("div", null, title && /* @__PURE__ */ React10__namespace.createElement("h3", { id: titleId, className: "text-lg font-semibold text-slate-900 dark:text-slate-100" }, title), description && /* @__PURE__ */ React10__namespace.createElement("p", { id: descId, className: "text-sm text-slate-500 dark:text-slate-400 mt-1" }, description)), !hideCloseButton && /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: onClose,
          "aria-label": "Fechar janela",
          className: "rounded-md p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:text-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        },
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.X, { className: "h-4 w-4" })
      )),
      /* @__PURE__ */ React10__namespace.createElement("div", { className: "py-4 text-sm text-slate-700 dark:text-slate-300" }, children),
      footer && /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800" }, footer)
    )
  );
};
Modal.displayName = "Modal";
var TabsContext = React10__namespace.createContext(null);
var Tabs = React10__namespace.forwardRef(
  ({
    value,
    defaultValue = "",
    onValueChange,
    orientation = "horizontal",
    className,
    children,
    ...props
  }, ref) => {
    const [internalTab, setInternalTab] = React10__namespace.useState(defaultValue);
    const activeTab = value !== void 0 ? value : internalTab;
    const setActiveTab = React10__namespace.useCallback(
      (newVal) => {
        if (value === void 0) {
          setInternalTab(newVal);
        }
        onValueChange?.(newVal);
      },
      [value, onValueChange]
    );
    return /* @__PURE__ */ React10__namespace.createElement(TabsContext.Provider, { value: { activeTab, setActiveTab, orientation } }, /* @__PURE__ */ React10__namespace.createElement(
      "div",
      {
        ref,
        className: cn(
          "flex",
          orientation === "vertical" ? "flex-row gap-6" : "flex-col gap-4",
          className
        ),
        ...props
      },
      children
    ));
  }
);
Tabs.displayName = "Tabs";
var TabsList = React10__namespace.forwardRef(
  ({ className, variant = "boxed", children, ...props }, ref) => {
    return /* @__PURE__ */ React10__namespace.createElement(
      "div",
      {
        ref,
        role: "tablist",
        className: cn(
          "inline-flex items-center select-none",
          variant === "boxed" && "bg-slate-100 p-1 rounded-lg border border-slate-200 dark:bg-slate-800 dark:border-slate-700",
          variant === "pills" && "gap-2",
          variant === "underline" && "border-b border-slate-200 dark:border-slate-700 w-full gap-4",
          className
        ),
        ...props
      },
      children
    );
  }
);
TabsList.displayName = "TabsList";
var TabsTrigger = React10__namespace.forwardRef(
  ({ className, value, children, ...props }, ref) => {
    const ctx = React10__namespace.useContext(TabsContext);
    if (!ctx) throw new Error("TabsTrigger deve ser usado dentro de Tabs");
    const isSelected = ctx.activeTab === value;
    return /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        ref,
        role: "tab",
        type: "button",
        "aria-selected": isSelected,
        tabIndex: isSelected ? 0 : -1,
        onClick: () => ctx.setActiveTab(value),
        className: cn(
          "inline-flex items-center justify-center whitespace-nowrap px-3.5 py-1.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950/20 disabled:pointer-events-none disabled:opacity-50 cursor-pointer rounded-md",
          isSelected ? "bg-white text-slate-900 shadow-xs font-semibold dark:bg-slate-900 dark:text-slate-100" : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100",
          className
        ),
        ...props
      },
      children
    );
  }
);
TabsTrigger.displayName = "TabsTrigger";
var TabsContent = React10__namespace.forwardRef(
  ({ className, value, children, ...props }, ref) => {
    const ctx = React10__namespace.useContext(TabsContext);
    if (!ctx) throw new Error("TabsContent deve ser usado dentro de Tabs");
    if (ctx.activeTab !== value) return null;
    return /* @__PURE__ */ React10__namespace.createElement(
      "div",
      {
        ref,
        role: "tabpanel",
        tabIndex: 0,
        className: cn("focus-visible:outline-none animate-in fade-in-50 duration-150", className),
        ...props
      },
      children
    );
  }
);
TabsContent.displayName = "TabsContent";
var Breadcrumb = React10__namespace.forwardRef(({ ...props }, ref) => /* @__PURE__ */ React10__namespace.createElement("nav", { ref, "aria-label": "breadcrumb", ...props }));
Breadcrumb.displayName = "Breadcrumb";
var BreadcrumbList = React10__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ React10__namespace.createElement(
  "ol",
  {
    ref,
    className: cn(
      "flex flex-wrap items-center gap-1.5 break-words text-sm text-slate-500 dark:text-slate-400",
      className
    ),
    ...props
  }
));
BreadcrumbList.displayName = "BreadcrumbList";
var BreadcrumbItem = React10__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ React10__namespace.createElement("li", { ref, className: cn("inline-flex items-center gap-1.5", className), ...props }));
BreadcrumbItem.displayName = "BreadcrumbItem";
var BreadcrumbLink = React10__namespace.forwardRef(({ className, ...props }, ref) => {
  return /* @__PURE__ */ React10__namespace.createElement(
    "a",
    {
      ref,
      className: cn(
        "transition-colors hover:text-slate-900 dark:hover:text-slate-100 hover:underline cursor-pointer",
        className
      ),
      ...props
    }
  );
});
BreadcrumbLink.displayName = "BreadcrumbLink";
var BreadcrumbPage = React10__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ React10__namespace.createElement(
  "span",
  {
    ref,
    role: "link",
    "aria-disabled": "true",
    "aria-current": "page",
    className: cn("font-medium text-slate-900 dark:text-slate-100", className),
    ...props
  }
));
BreadcrumbPage.displayName = "BreadcrumbPage";
var BreadcrumbSeparator = ({
  children,
  className,
  ...props
}) => /* @__PURE__ */ React10__namespace.createElement(
  "li",
  {
    role: "presentation",
    "aria-hidden": "true",
    className: cn("[&>svg]:h-3.5 [&>svg]:w-3.5 text-slate-400", className),
    ...props
  },
  children ?? /* @__PURE__ */ React10__namespace.createElement(lucideReact.ChevronRight, null)
);
BreadcrumbSeparator.displayName = "BreadcrumbSeparator";
var BreadcrumbEllipsis = ({
  className,
  ...props
}) => /* @__PURE__ */ React10__namespace.createElement(
  "span",
  {
    role: "presentation",
    "aria-hidden": "true",
    className: cn("flex h-7 w-7 items-center justify-center text-slate-400", className),
    ...props
  },
  /* @__PURE__ */ React10__namespace.createElement(lucideReact.MoreHorizontal, { className: "h-4 w-4" }),
  /* @__PURE__ */ React10__namespace.createElement("span", { className: "sr-only" }, "Mais p\xE1ginas")
);
BreadcrumbEllipsis.displayName = "BreadcrumbEllipsis";
var Tooltip = ({
  content,
  position = "top",
  delay = 150,
  children,
  className
}) => {
  const [isVisible, setIsVisible] = React10__namespace.useState(false);
  const timeoutRef = React10__namespace.useRef(null);
  const tooltipId = React10__namespace.useId();
  const show = () => {
    timeoutRef.current = setTimeout(() => setIsVisible(true), delay);
  };
  const hide = () => {
    clearTimeout(timeoutRef.current);
    setIsVisible(false);
  };
  const positionClasses = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2"
  };
  return /* @__PURE__ */ React10__namespace.createElement("div", { className: "relative inline-flex", onMouseEnter: show, onMouseLeave: hide }, React10__namespace.cloneElement(children, {
    onFocus: (e) => {
      show();
      children.props?.onFocus?.(e);
    },
    onBlur: (e) => {
      hide();
      children.props?.onBlur?.(e);
    },
    "aria-describedby": isVisible ? tooltipId : void 0
  }), isVisible && /* @__PURE__ */ React10__namespace.createElement(
    "div",
    {
      id: tooltipId,
      role: "tooltip",
      className: cn(
        "absolute z-50 whitespace-nowrap rounded-md bg-slate-900 px-2.5 py-1 text-xs text-white shadow-md dark:bg-slate-100 dark:text-slate-900 pointer-events-none animate-in fade-in-0 zoom-in-95 duration-150",
        positionClasses[position],
        className
      )
    },
    content
  ));
};
Tooltip.displayName = "Tooltip";
var AccessibilityBar = React10__namespace.forwardRef(
  ({
    className,
    contentId = "main-content",
    menuId = "main-nav",
    searchId = "main-search",
    footerId = "main-footer",
    onFontSizeChange,
    onToggleContrast,
    ...props
  }, ref) => {
    const [fontSizeScale, setFontSizeScale] = React10__namespace.useState(100);
    const [isContrast, setIsContrast] = React10__namespace.useState(false);
    const handleFontSize = (delta) => {
      const newScale = Math.min(Math.max(fontSizeScale + delta, 85), 130);
      setFontSizeScale(newScale);
      document.documentElement.style.fontSize = `${newScale}%`;
      onFontSizeChange?.(newScale);
    };
    const handleResetFontSize = () => {
      setFontSizeScale(100);
      document.documentElement.style.fontSize = "100%";
      onFontSizeChange?.(100);
    };
    const handleToggleContrast = () => {
      const nextContrast = !isContrast;
      setIsContrast(nextContrast);
      if (nextContrast) {
        document.documentElement.classList.add("high-contrast");
      } else {
        document.documentElement.classList.remove("high-contrast");
      }
      onToggleContrast?.(nextContrast);
    };
    return /* @__PURE__ */ React10__namespace.createElement(
      "header",
      {
        ref,
        role: "region",
        "aria-label": "Barra de acessibilidade governamental",
        className: cn(
          "w-full bg-slate-900 text-white text-xs py-1.5 px-4 flex flex-wrap items-center justify-between gap-3 select-none border-b border-slate-800",
          className
        ),
        ...props
      },
      /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center gap-3" }, /* @__PURE__ */ React10__namespace.createElement(
        "a",
        {
          href: `#${contentId}`,
          className: "focus:inline-block hidden focus:absolute focus:z-50 focus:bg-[#0b3299] focus:text-white focus:px-3 focus:py-1 focus:rounded-md font-semibold underline"
        },
        "Ir para o conte\xFAdo [Alt + 1]"
      ), /* @__PURE__ */ React10__namespace.createElement("div", { className: "hidden md:flex items-center gap-3 text-slate-300" }, /* @__PURE__ */ React10__namespace.createElement("a", { href: `#${contentId}`, className: "hover:text-white hover:underline transition-colors" }, "Ir para o conte\xFAdo ", /* @__PURE__ */ React10__namespace.createElement("span", { className: "opacity-60" }, "[1]")), /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-slate-600" }, "|"), /* @__PURE__ */ React10__namespace.createElement("a", { href: `#${menuId}`, className: "hover:text-white hover:underline transition-colors" }, "Ir para o menu ", /* @__PURE__ */ React10__namespace.createElement("span", { className: "opacity-60" }, "[2]")), /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-slate-600" }, "|"), /* @__PURE__ */ React10__namespace.createElement("a", { href: `#${searchId}`, className: "hover:text-white hover:underline transition-colors" }, "Ir para a busca ", /* @__PURE__ */ React10__namespace.createElement("span", { className: "opacity-60" }, "[3]")), /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-slate-600" }, "|"), /* @__PURE__ */ React10__namespace.createElement("a", { href: `#${footerId}`, className: "hover:text-white hover:underline transition-colors" }, "Ir para o rodap\xE9 ", /* @__PURE__ */ React10__namespace.createElement("span", { className: "opacity-60" }, "[4]")))),
      /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center gap-4 ml-auto" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center gap-1 border-r border-slate-700 pr-3" }, /* @__PURE__ */ React10__namespace.createElement("span", { className: "sr-only" }, "Tamanho do texto"), /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: () => handleFontSize(-5),
          title: "Diminuir tamanho da fonte",
          "aria-label": "Diminuir tamanho da fonte",
          className: "px-1.5 py-0.5 font-bold hover:bg-slate-800 rounded transition-colors cursor-pointer text-slate-300 hover:text-white"
        },
        "A-"
      ), /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: handleResetFontSize,
          title: "Redefinir tamanho padr\xE3o da fonte",
          "aria-label": "Redefinir tamanho padr\xE3o da fonte",
          className: "px-1.5 py-0.5 font-semibold hover:bg-slate-800 rounded transition-colors cursor-pointer text-slate-300 hover:text-white"
        },
        "A"
      ), /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: () => handleFontSize(5),
          title: "Aumentar tamanho da fonte",
          "aria-label": "Aumentar tamanho da fonte",
          className: "px-1.5 py-0.5 font-bold hover:bg-slate-800 rounded transition-colors cursor-pointer text-slate-300 hover:text-white"
        },
        "A+"
      )), /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: handleToggleContrast,
          "aria-pressed": isContrast,
          className: cn(
            "flex items-center gap-1.5 px-2 py-0.5 rounded transition-colors cursor-pointer",
            isContrast ? "bg-amber-400 text-slate-950 font-bold" : "hover:bg-slate-800 text-slate-200"
          )
        },
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.Eye, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ React10__namespace.createElement("span", null, "Alto Contraste")
      ))
    );
  }
);
AccessibilityBar.displayName = "AccessibilityBar";
var ToastContext = React10__namespace.createContext(null);
var useToast = () => {
  const context = React10__namespace.useContext(ToastContext);
  if (!context) {
    throw new Error("useToast deve ser usado dentro de um ToastProvider");
  }
  return context;
};
var TOAST_ICONS = {
  info: /* @__PURE__ */ React10__namespace.createElement(lucideReact.Info, { className: "h-4 w-4 text-blue-500 shrink-0 mt-0.5" }),
  success: /* @__PURE__ */ React10__namespace.createElement(lucideReact.CheckCircle2, { className: "h-4 w-4 text-emerald-500 shrink-0 mt-0.5" }),
  warning: /* @__PURE__ */ React10__namespace.createElement(lucideReact.AlertTriangle, { className: "h-4 w-4 text-amber-500 shrink-0 mt-0.5" }),
  destructive: /* @__PURE__ */ React10__namespace.createElement(lucideReact.AlertCircle, { className: "h-4 w-4 text-rose-500 shrink-0 mt-0.5" })
};
var TOAST_VARIANTS = {
  info: "border-blue-200 bg-white dark:bg-slate-900 dark:border-blue-900",
  success: "border-emerald-200 bg-white dark:bg-slate-900 dark:border-emerald-900",
  warning: "border-amber-200 bg-white dark:bg-slate-900 dark:border-amber-900",
  destructive: "border-rose-200 bg-white dark:bg-slate-900 dark:border-rose-900"
};
var ToastProvider = ({ children }) => {
  const [toasts, setToasts] = React10__namespace.useState([]);
  const dismiss = React10__namespace.useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);
  const toast2 = React10__namespace.useCallback(
    ({ duration = 4e3, ...options }) => {
      const id = options.id || Math.random().toString(36).substring(2, 9);
      const newToast = { ...options, id, duration };
      setToasts((prev) => [...prev, newToast]);
      if (duration > 0) {
        setTimeout(() => {
          dismiss(id);
        }, duration);
      }
    },
    [dismiss]
  );
  return /* @__PURE__ */ React10__namespace.createElement(ToastContext.Provider, { value: { toast: toast2, dismiss } }, children, /* @__PURE__ */ React10__namespace.createElement(
    "div",
    {
      "aria-live": "polite",
      className: "fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none"
    },
    toasts.map((t) => {
      const variant = t.variant || "info";
      return /* @__PURE__ */ React10__namespace.createElement(
        "div",
        {
          key: t.id,
          role: variant === "destructive" ? "alert" : "status",
          className: cn(
            "pointer-events-auto flex items-start gap-3 rounded-lg border p-4 shadow-lg transition-all animate-in slide-in-from-bottom-5 duration-200",
            TOAST_VARIANTS[variant]
          )
        },
        TOAST_ICONS[variant],
        /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex-1 space-y-1" }, t.title && /* @__PURE__ */ React10__namespace.createElement("div", { className: "text-sm font-semibold text-slate-900 dark:text-slate-100" }, t.title), t.description && /* @__PURE__ */ React10__namespace.createElement("div", { className: "text-xs text-slate-600 dark:text-slate-300 leading-relaxed" }, t.description)),
        /* @__PURE__ */ React10__namespace.createElement(
          "button",
          {
            type: "button",
            onClick: () => dismiss(t.id),
            "aria-label": "Dispensar notifica\xE7\xE3o",
            className: "text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-0.5 rounded cursor-pointer"
          },
          /* @__PURE__ */ React10__namespace.createElement(lucideReact.X, { className: "h-3.5 w-3.5" })
        )
      );
    })
  ));
};
function CipaMotionProvider({ children }) {
  return /* @__PURE__ */ React10__namespace.createElement(framerMotion.MotionConfig, { reducedMotion: "user" }, children);
}
function CipaFadeIn({
  children,
  delay = 0,
  y = 10,
  className = "",
  ...rest
}) {
  return /* @__PURE__ */ React10__namespace.createElement(
    framerMotion.motion.div,
    {
      initial: { opacity: 0, y },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.28, delay, ease: [0.22, 1, 0.36, 1] },
      className,
      ...rest
    },
    children
  );
}
function CipaStaggerGrid({
  children,
  className = ""
}) {
  return /* @__PURE__ */ React10__namespace.createElement(
    framerMotion.motion.div,
    {
      initial: "hidden",
      animate: "visible",
      variants: {
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.045
          }
        }
      },
      className
    },
    children
  );
}
function CipaStaggerItem({
  children,
  className = ""
}) {
  return /* @__PURE__ */ React10__namespace.createElement(
    framerMotion.motion.div,
    {
      variants: {
        hidden: { opacity: 0, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.26, ease: [0.22, 1, 0.36, 1] }
        }
      },
      className
    },
    children
  );
}
var VARIANT_CLASSES = {
  primary: "bg-cipa hover:bg-cipa-hover text-white font-bold px-4 py-2 shadow-sm",
  secondary: "bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold px-4 py-2",
  inverse: "bg-white hover:bg-gray-100 text-cipa font-bold px-3.5 py-1.5 shadow-sm",
  outline: "bg-white hover:bg-cipa/10 text-cipa border border-cipa font-bold px-4 py-2"
};
var CipaButton = React10__namespace.forwardRef(
  ({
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
  }, ref) => {
    const label = title ?? children;
    return /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        ref,
        type,
        disabled,
        onClick,
        className: cn(
          "rounded-full cursor-pointer inline-flex justify-center items-center text-center gap-2 text-xs transition-all ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cipa disabled:opacity-50 disabled:cursor-not-allowed",
          VARIANT_CLASSES[variant],
          className
        ),
        ...props
      },
      leftIcon,
      label && /* @__PURE__ */ React10__namespace.createElement("span", null, label),
      icon
    );
  }
);
CipaButton.displayName = "CipaButton";
function CipaAccessibilityBar({ persistStorage = true, onFontSizeChange, onHighContrastChange, className, ...props }) {
  const [fontSize, setFontSize] = React10__namespace.useState(100);
  const [highContrast, setHighContrast] = React10__namespace.useState(false);
  React10__namespace.useEffect(() => {
    if (!persistStorage || typeof window === "undefined") return;
    const savedContrast = localStorage.getItem("highContrast") === "true";
    const savedFontSize = localStorage.getItem("fontSize");
    if (savedContrast) {
      setHighContrast(true);
      document.documentElement.classList.add("high-contrast");
    }
    if (savedFontSize) {
      const size = Number(savedFontSize);
      if (!Number.isNaN(size) && size >= 85 && size <= 140) {
        setFontSize(size);
        document.documentElement.style.fontSize = `${size}%`;
        document.body.style.fontSize = `${size}%`;
      }
    }
    return () => {
      document.documentElement.classList.remove("high-contrast");
      document.documentElement.style.fontSize = "";
      document.body.style.fontSize = "";
    };
  }, [persistStorage]);
  const handleFontSizeChange = (action) => {
    let newSize = fontSize;
    if (action === "decrease") {
      newSize = Math.max(85, fontSize - 10);
    } else if (action === "increase") {
      newSize = Math.min(140, fontSize + 10);
    } else {
      newSize = 100;
    }
    setFontSize(newSize);
    if (persistStorage && typeof window !== "undefined") {
      localStorage.setItem("fontSize", String(newSize));
      document.documentElement.style.fontSize = `${newSize}%`;
      document.body.style.fontSize = `${newSize}%`;
    }
    onFontSizeChange?.(newSize);
  };
  const toggleHighContrast = () => {
    const nextState = !highContrast;
    setHighContrast(nextState);
    if (persistStorage && typeof window !== "undefined") {
      localStorage.setItem("highContrast", String(nextState));
      if (nextState) {
        document.documentElement.classList.add("high-contrast");
      } else {
        document.documentElement.classList.remove("high-contrast");
      }
    }
    onHighContrastChange?.(nextState);
  };
  const isDecreased = fontSize < 100;
  const isDefault = fontSize === 100;
  const isIncreased = fontSize > 100;
  return /* @__PURE__ */ React10__namespace.createElement(
    "div",
    {
      role: "region",
      "aria-label": "Barra de ferramentas de acessibilidade",
      className: cn("accessibility-bar bg-white text-black border-b border-gray-200 py-1.5 px-4 text-xs select-none", className),
      ...props
    },
    /* @__PURE__ */ React10__namespace.createElement("div", { className: "max-w-295 mx-auto flex flex-wrap items-center justify-between sm:justify-end gap-3 sm:gap-4" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center gap-1.5" }, /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-gray-700 font-medium mr-1" }, "Fonte (", fontSize, "%):"), /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        type: "button",
        onClick: () => handleFontSizeChange("decrease"),
        disabled: fontSize <= 85,
        "aria-label": "Diminuir fonte",
        "aria-pressed": isDecreased,
        className: `font-bold px-2 py-0.5 rounded border transition-colors text-xs  disabled:opacity-40 disabled:cursor-not-allowed ${isDecreased ? "bg-cipa text-white border-cipa" : "bg-white text-black border-zinc-700 hover:bg-gray-100"}`,
        title: "Diminuir fonte (A-)"
      },
      "A-"
    ), /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        type: "button",
        onClick: () => handleFontSizeChange("reset"),
        "aria-label": "Tamanho padr\xE3o da fonte (100%)",
        "aria-pressed": isDefault,
        className: `font-bold px-2.5 py-0.5 rounded border transition-colors text-xs cursor-pointer ${isDefault ? "bg-cipa text-white border-cipa" : "bg-white text-black border-zinc-700 hover:bg-gray-100"}`,
        title: "Tamanho normal (A)"
      },
      "A"
    ), /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        type: "button",
        onClick: () => handleFontSizeChange("increase"),
        disabled: fontSize >= 140,
        "aria-label": "Aumentar fonte",
        "aria-pressed": isIncreased,
        className: `font-bold px-2 py-0.5 rounded border transition-colors text-xs  disabled:opacity-40 disabled:cursor-not-allowed ${isIncreased ? "bg-cipa text-white border-cipa" : "bg-white text-black border-zinc-700 hover:bg-gray-100"}`,
        title: "Aumentar fonte (A+)"
      },
      "A+"
    )), /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        type: "button",
        onClick: toggleHighContrast,
        "aria-pressed": highContrast,
        className: "flex items-center gap-2 bg-white hover:bg-gray-100 text-black px-3 py-1 rounded border border-zinc-700 transition-colors font-medium text-xs cursor-pointer"
      },
      /* @__PURE__ */ React10__namespace.createElement(lucideReact.Contrast, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": "true" }),
      /* @__PURE__ */ React10__namespace.createElement("span", null, "Alto contraste: ", /* @__PURE__ */ React10__namespace.createElement("strong", { className: "font-semibold" }, highContrast ? "ativado" : "desativado"))
    ))
  );
}
function CipaAlertBanner({
  message = "Sofreu ou presenciou ass\xE9dio moral ou sexual? Voc\xEA n\xE3o est\xE1 sozinho(a).",
  buttonTitle = "Canal de den\xFAncia e Acolhimento",
  href = "/cipa/fale-conosco#acolhimento",
  onButtonClick,
  className,
  ...props
}) {
  const handleClick = () => {
    if (onButtonClick) {
      onButtonClick();
    } else if (typeof window !== "undefined" && href) {
      window.location.assign(href);
    }
  };
  return /* @__PURE__ */ React10__namespace.createElement(
    "div",
    {
      role: "region",
      "aria-label": "Aviso de acolhimento e den\xFAncia",
      className: cn(
        "banner-alert flex flex-col sm:flex-row gap-2 sm:gap-4 items-center justify-center bg-cipa px-4 py-2.5 sm:py-2 text-center",
        className
      ),
      ...props
    },
    /* @__PURE__ */ React10__namespace.createElement("span", { className: "flex items-center justify-center gap-2 text-xs text-white font-bold" }, /* @__PURE__ */ React10__namespace.createElement(
      lucideReact.TriangleAlert,
      {
        className: "w-4 h-4 shrink-0 text-white",
        "aria-hidden": "true"
      }
    ), /* @__PURE__ */ React10__namespace.createElement("span", null, message)),
    /* @__PURE__ */ React10__namespace.createElement(
      CipaButton,
      {
        variant: "inverse",
        className: "text-xs sm:text-sm shrink-0 px-3 py-1",
        onClick: handleClick,
        title: buttonTitle,
        icon: /* @__PURE__ */ React10__namespace.createElement(lucideReact.ArrowRight, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": "true" })
      }
    )
  );
}

// src/utils/cipa/constants.ts
var CIPA_OFFICIAL_EMAIL = "cipasmul@prefeitura.sp.gov.br";
var CIPA_DEFAULT_NAV_ITEMS = [
  { label: "In\xEDcio", href: "/cipa" },
  { label: "Fale conosco", href: "/cipa/fale-conosco" },
  { label: "Informa\xE7\xF5es", href: "/cipa/informacoes" },
  { label: "Campanhas", href: "/cipa/campanhas" },
  { label: "V\xEDdeos", href: "/cipa/videos" },
  { label: "Equipe", href: "/cipa/equipe" },
  { label: "Parcerias", href: "/cipa/parcerias" }
];
var CIPA_SUGGESTED_TAGS = [
  "Preven\xE7\xE3o de Acidentes",
  "Seguran\xE7a El\xE9trica",
  "Sa\xFAde e Ergonomia",
  "Combate ao Ass\xE9dio",
  "SIPAT",
  "Campanha CIPA"
];

// src/components/cipa/CipaHeader.tsx
function isNavItemActive(pathname, href) {
  if (!pathname) return false;
  return pathname === href || pathname === `${href}/` || href !== "/cipa" && pathname.startsWith(href);
}
function NavLinkItem({
  item,
  isActive,
  variant,
  onClick
}) {
  const baseClass = variant === "desktop" ? "text-sm font-bold px-2.5 py-1.5 lg:px-3.5 rounded-full whitespace-nowrap transition-all duration-200 block" : "text-sm font-bold px-4 py-2.5 rounded-lg transition-all duration-200 block";
  const stateClass = isActive ? "bg-cipa text-white shadow-sm" : "text-gray-900 hover:text-green-700 hover:bg-gray-100";
  return /* @__PURE__ */ React10__namespace.createElement("li", null, /* @__PURE__ */ React10__namespace.createElement(
    Link2__default.default,
    {
      href: item.href,
      "aria-current": isActive ? "page" : void 0,
      onClick,
      className: `${baseClass} ${stateClass}`
    },
    item.label
  ));
}
function CipaHeader({
  items = CIPA_DEFAULT_NAV_ITEMS,
  activeHref = "/cipa",
  brandTitle = "CIPA SMUL",
  brandSubtitle = "Preven\xE7\xE3o de acidentes e ass\xE9dio",
  logoSrc = "/cipa/logo-cipa.svg",
  logo,
  homeHref = "/cipa",
  onNavigate,
  className,
  ...props
}) {
  const [isOpen, setIsOpen] = React10__namespace.useState(false);
  const headerRef = React10__namespace.useRef(null);
  const toggleMenu = () => setIsOpen((prev) => !prev);
  React10__namespace.useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event) => {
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
  const handleItemClick = (e, href, item) => {
    setIsOpen(false);
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href, item);
    }
  };
  return /* @__PURE__ */ React10__namespace.createElement(
    "div",
    {
      ref: headerRef,
      className: cn("sticky top-0 z-50 bg-white shadow-sm relative", className),
      ...props
    },
    /* @__PURE__ */ React10__namespace.createElement("header", { className: "max-w-[1180px] mx-auto px-6 py-4 flex items-center justify-between gap-4" }, /* @__PURE__ */ React10__namespace.createElement(
      Link2__default.default,
      {
        href: homeHref,
        onClick: (e) => handleItemClick(e, homeHref),
        className: "flex items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cipa"
      },
      logo ?? /* @__PURE__ */ React10__namespace.createElement(
        "img",
        {
          src: logoSrc,
          alt: `Logo ${brandTitle}`,
          width: 30,
          height: 30,
          className: "w-[30px] h-[30px] object-contain"
        }
      ),
      /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col" }, /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-base font-bold leading-tight text-gray-900" }, brandTitle), /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-[0.55rem] text-gray-600" }, brandSubtitle))
    ), /* @__PURE__ */ React10__namespace.createElement("nav", { "aria-label": "Navega\xE7\xE3o principal", className: "hidden md:block" }, /* @__PURE__ */ React10__namespace.createElement("ul", { className: "flex items-center gap-1.5 lg:gap-3 transition-all duration-300" }, items.map((item) => /* @__PURE__ */ React10__namespace.createElement(
      NavLinkItem,
      {
        key: item.href,
        item,
        isActive: isNavItemActive(activeHref, item.href),
        variant: "desktop",
        onClick: (e) => handleItemClick(e, item.href, item)
      }
    )))), /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        type: "button",
        onClick: toggleMenu,
        "aria-expanded": isOpen,
        "aria-controls": "cipa-mobile-menu",
        className: "md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-cipa transition-colors cursor-pointer",
        "aria-label": isOpen ? "Fechar menu" : "Abrir menu"
      },
      isOpen ? /* @__PURE__ */ React10__namespace.createElement(lucideReact.X, { className: "w-6 h-6" }) : /* @__PURE__ */ React10__namespace.createElement(lucideReact.Menu, { className: "w-6 h-6" })
    )),
    /* @__PURE__ */ React10__namespace.createElement(
      "div",
      {
        id: "cipa-mobile-menu",
        className: `absolute top-full left-0 w-full md:hidden grid transition-all duration-300 ease-in-out bg-white border-gray-100 shadow-xl z-50 ${isOpen ? "grid-rows-[1fr] opacity-100 border-t py-4 pointer-events-auto" : "grid-rows-[0fr] opacity-0 border-t-0 py-0 pointer-events-none"}`
      },
      /* @__PURE__ */ React10__namespace.createElement("div", { className: "overflow-hidden px-6" }, /* @__PURE__ */ React10__namespace.createElement("ul", { className: "flex flex-col gap-2" }, items.map((item) => /* @__PURE__ */ React10__namespace.createElement(
        NavLinkItem,
        {
          key: item.href,
          item,
          isActive: isNavItemActive(activeHref, item.href),
          variant: "mobile",
          onClick: (e) => handleItemClick(e, item.href, item)
        }
      ))))
    )
  );
}
function CipaFooter({
  institutionLabel = "Secretaria Municipal de Urbanismo e Licenciamento \u2014 SMUL \xB7 Comiss\xE3o Interna de Preven\xE7\xE3o de Acidentes e Ass\xE9dio (CIPA)",
  email = CIPA_OFFICIAL_EMAIL,
  contactHref = "/cipa/fale-conosco",
  contactLabel = "Canais de Atendimento e Acolhimento",
  className,
  ...props
}) {
  return /* @__PURE__ */ React10__namespace.createElement(
    "footer",
    {
      className: cn(
        "flex flex-col justify-center items-center text-center gap-1.5 bg-gray-100 border-t border-gray-200 py-8 px-6 mt-auto",
        className
      ),
      ...props
    },
    /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-[13px] font-medium text-gray-800" }, institutionLabel),
    /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-gray-500" }, /* @__PURE__ */ React10__namespace.createElement(
      "a",
      {
        className: "hover:text-cipa hover:underline transition-colors cursor-pointer",
        href: `mailto:${email}`
      },
      email
    ), /* @__PURE__ */ React10__namespace.createElement("span", { "aria-hidden": "true" }, "\xB7"), /* @__PURE__ */ React10__namespace.createElement(
      Link2__default.default,
      {
        href: contactHref,
        className: "hover:text-cipa hover:underline transition-colors"
      },
      contactLabel
    ))
  );
}
function CipaBackLink({
  href = "/cipa",
  label = "Voltar para o in\xEDcio",
  onClick,
  className
}) {
  return /* @__PURE__ */ React10__namespace.createElement(
    Link2__default.default,
    {
      href,
      onClick,
      className: cn(
        "inline-flex items-center gap-1.5 w-fit h-8 px-2 -ml-2 rounded-lg text-cipa hover:bg-cipa/10 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cipa transition-colors cursor-pointer",
        className
      )
    },
    /* @__PURE__ */ React10__namespace.createElement(lucideReact.ArrowLeft, { size: 14, "aria-hidden": "true" }),
    /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-xs font-bold" }, label)
  );
}
function CipaPageHeader({
  title,
  description,
  badge,
  actions,
  showBorder = false,
  backHref = "/cipa",
  backLabel = "Voltar para o in\xEDcio",
  hideBackLink = false,
  onBackClick,
  className,
  ...props
}) {
  return /* @__PURE__ */ React10__namespace.createElement(
    "div",
    {
      className: cn(
        "flex flex-col gap-3 pt-2 pb-6",
        showBorder ? "mb-6 border-b border-gray-200" : "mb-2",
        className
      ),
      ...props
    },
    !hideBackLink && /* @__PURE__ */ React10__namespace.createElement(
      CipaBackLink,
      {
        href: backHref,
        label: backLabel,
        onClick: onBackClick
      }
    ),
    /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col md:flex-row md:items-end justify-between gap-4" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col gap-2" }, badge && /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-cipa text-xs uppercase font-bold tracking-widest" }, badge), /* @__PURE__ */ React10__namespace.createElement("h1", { className: "text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight" }, title), description && /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-sm text-gray-600 max-w-[68ch] leading-relaxed" }, description)), actions && /* @__PURE__ */ React10__namespace.createElement("div", { className: "shrink-0" }, actions))
  );
}
function CipaVideoCard({
  id,
  title,
  description,
  category = "CIPA SMUL",
  duration,
  status = "Em breve",
  hasCaptions = true,
  onSelect,
  className
}) {
  const videoTitle = title || `V\xEDdeo da CIPA #${id}`;
  const isAvailable = status.toLowerCase() === "dispon\xEDvel";
  return /* @__PURE__ */ React10__namespace.createElement(
    "div",
    {
      onClick: onSelect,
      role: onSelect ? "button" : void 0,
      tabIndex: onSelect ? 0 : void 0,
      onKeyDown: onSelect ? (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      } : void 0,
      className: cn(
        "group flex flex-col bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm transition-all hover:shadow-md hover:border-cipa/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cipa",
        onSelect && "cursor-pointer",
        className
      )
    },
    /* @__PURE__ */ React10__namespace.createElement("div", { className: "relative w-full aspect-video flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#f5f5f7] to-[#eaf6f0] border-b border-dashed border-gray-200 p-4 overflow-hidden" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "w-11 h-11 rounded-full bg-white/90 shadow-sm flex items-center justify-center text-cipa group-hover:scale-110 group-hover:bg-cipa group-hover:text-white transition-all" }, /* @__PURE__ */ React10__namespace.createElement(lucideReact.PlayCircle, { className: "w-6 h-6", "aria-hidden": "true" })), /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-xs text-gray-500 font-medium" }, isAvailable ? "Clique para assistir" : "Pr\xE9via do conte\xFAdo"), duration && /* @__PURE__ */ React10__namespace.createElement("span", { className: "absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 bg-black/75 text-white text-[10px] font-bold px-2 py-0.5 rounded-full" }, /* @__PURE__ */ React10__namespace.createElement(lucideReact.Clock, { className: "w-3 h-3", "aria-hidden": "true" }), duration), hasCaptions && /* @__PURE__ */ React10__namespace.createElement(
      "span",
      {
        title: "Legendado em Portugu\xEAs (CC)",
        className: "absolute top-2.5 left-2.5 inline-flex items-center gap-1 bg-white/90 text-gray-800 border border-gray-200 text-[10px] font-bold px-2 py-0.5 rounded-full"
      },
      /* @__PURE__ */ React10__namespace.createElement(lucideReact.Captions, { className: "w-3 h-3 text-cipa", "aria-hidden": "true" }),
      "CC"
    )),
    /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-1 flex-col justify-between gap-3 p-4" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col gap-1.5" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center justify-between gap-2" }, /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-cipa" }, category), /* @__PURE__ */ React10__namespace.createElement(
      "span",
      {
        className: `text-[10px] font-semibold px-2 py-0.5 rounded-full ${isAvailable ? "bg-green-50 text-cipa" : "bg-gray-100 text-gray-600 italic"}`
      },
      status
    )), /* @__PURE__ */ React10__namespace.createElement("h2", { className: "font-bold text-sm text-gray-900 group-hover:text-cipa transition-colors line-clamp-2" }, videoTitle), description && /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-xs text-gray-600 leading-relaxed line-clamp-2" }, description)))
  );
}

// src/utils/cipa/teamUtils.ts
function getInitials(name) {
  const parts = name.trim().split(/\s+/).filter(
    (word) => word.length > 0 && !["da", "de", "do", "das", "dos"].includes(word.toLowerCase())
  );
  if (parts.length === 0) return "CI";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

// src/components/cipa/CipaCard.tsx
function CipaCard({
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
  className
}) {
  const [copied, setCopied] = React10__namespace.useState(false);
  const handleCopy = async () => {
    if (!copyValue) return;
    try {
      await navigator.clipboard.writeText(copyValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
    }
  };
  if (variant === "info") {
    return /* @__PURE__ */ React10__namespace.createElement(
      "div",
      {
        className: cn(
          "flex flex-col gap-2.5 bg-[#f5f5f7] p-5 rounded-xl border border-gray-200/80",
          className
        )
      },
      /* @__PURE__ */ React10__namespace.createElement("h2", { className: "font-bold text-base sm:text-lg text-gray-900" }, title),
      description && /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-sm text-gray-700 leading-relaxed" }, description),
      list && list.length > 0 && /* @__PURE__ */ React10__namespace.createElement("ul", { className: "flex flex-col gap-1 list-disc pl-4 mt-1" }, list.map((item, key) => /* @__PURE__ */ React10__namespace.createElement("li", { className: "text-sm text-gray-700", key }, item)))
    );
  }
  if (variant === "quick-access") {
    const content = /* @__PURE__ */ React10__namespace.createElement(
      "article",
      {
        className: cn(
          "w-full h-full flex flex-col justify-between p-5 gap-3 bg-white rounded-xl border border-gray-200 shadow-sm group-hover:border-cipa/60 group-hover:shadow-md transition-all",
          className
        )
      },
      /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col items-start gap-2.5" }, icon && /* @__PURE__ */ React10__namespace.createElement("span", { className: "p-2.5 rounded-lg bg-cipa/10 text-cipa group-hover:bg-cipa/15 transition-colors" }, icon), /* @__PURE__ */ React10__namespace.createElement("h3", { className: "font-bold text-sm text-gray-900 group-hover:text-cipa transition-colors" }, title), description && /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-xs text-gray-600 leading-relaxed" }, description)),
      /* @__PURE__ */ React10__namespace.createElement("span", { className: "inline-flex items-center gap-1 text-xs font-bold text-cipa pt-1 group-hover:translate-x-0.5 transition-transform" }, actionLabel || "Acessar", /* @__PURE__ */ React10__namespace.createElement(lucideReact.ArrowRight, { size: 13, "aria-hidden": "true" }))
    );
    if (href) {
      return /* @__PURE__ */ React10__namespace.createElement(
        Link2__default.default,
        {
          href,
          onClick,
          className: "group w-full h-full flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cipa rounded-xl"
        },
        content
      );
    }
    return /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        type: "button",
        onClick,
        className: "group w-full h-full text-left flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cipa rounded-xl cursor-pointer"
      },
      content
    );
  }
  if (variant === "contact" || variant === "contact-highlight") {
    const isHighlight = variant === "contact-highlight";
    const isMailLink = Boolean(href && !isHighlight);
    return /* @__PURE__ */ React10__namespace.createElement(
      "article",
      {
        className: cn(
          "flex flex-1 flex-col justify-between gap-4 rounded-2xl p-6 border transition-all",
          isHighlight ? "bg-cipa text-white border-cipa shadow-md" : "bg-white text-gray-900 border-gray-200 shadow-sm",
          className
        )
      },
      /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col gap-3" }, /* @__PURE__ */ React10__namespace.createElement("h2", { className: "flex items-center gap-2.5 text-base font-bold" }, icon, /* @__PURE__ */ React10__namespace.createElement("span", null, title)), isMailLink && href ? /* @__PURE__ */ React10__namespace.createElement(
        "a",
        {
          href,
          className: "text-sm font-bold text-cipa underline hover:opacity-80 break-all mt-1"
        },
        description
      ) : description && /* @__PURE__ */ React10__namespace.createElement(
        "p",
        {
          className: cn(
            "text-sm leading-relaxed font-normal",
            isHighlight ? "text-white/95" : "text-gray-600"
          )
        },
        description
      )),
      copyValue && !isHighlight && /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-wrap items-center gap-2 pt-2" }, /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: () => void handleCopy(),
          className: "inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors cursor-pointer"
        },
        copied ? /* @__PURE__ */ React10__namespace.createElement(React10__namespace.Fragment, null, /* @__PURE__ */ React10__namespace.createElement(lucideReact.Check, { className: "w-3.5 h-3.5 text-cipa" }), /* @__PURE__ */ React10__namespace.createElement("span", null, "E-mail copiado!")) : /* @__PURE__ */ React10__namespace.createElement(React10__namespace.Fragment, null, /* @__PURE__ */ React10__namespace.createElement(lucideReact.Copy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ React10__namespace.createElement("span", null, actionLabel || "Copiar e-mail"))
      )),
      isHighlight && href && /* @__PURE__ */ React10__namespace.createElement("div", { className: "pt-2" }, /* @__PURE__ */ React10__namespace.createElement(
        "a",
        {
          href,
          className: "inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-full bg-white text-cipa hover:bg-gray-100 transition-colors shadow-sm"
        },
        /* @__PURE__ */ React10__namespace.createElement("span", null, actionLabel || "Entrar em contato"),
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.ExternalLink, { className: "w-3.5 h-3.5 shrink-0" })
      ))
    );
  }
  if (variant === "topic") {
    return /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        type: "button",
        onClick,
        "aria-expanded": selected,
        className: cn(
          "w-full h-full text-left flex flex-col justify-between gap-3 p-5 border-2 rounded-2xl transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cipa",
          selected ? "bg-cipa text-white border-cipa shadow-md" : "bg-white text-gray-900 border-cipa/70 hover:border-cipa hover:shadow-sm",
          className
        )
      },
      /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col gap-1.5" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center justify-between gap-2" }, /* @__PURE__ */ React10__namespace.createElement("h2", { className: "text-sm font-bold" }, title), /* @__PURE__ */ React10__namespace.createElement(
        lucideReact.Info,
        {
          className: cn(
            "w-4 h-4 shrink-0",
            selected ? "text-white" : "text-cipa"
          ),
          "aria-hidden": "true"
        }
      )), description && /* @__PURE__ */ React10__namespace.createElement(
        "p",
        {
          className: cn(
            "text-xs leading-relaxed",
            selected ? "text-white/90" : "text-gray-600"
          )
        },
        description
      )),
      /* @__PURE__ */ React10__namespace.createElement(
        "span",
        {
          className: cn(
            "text-[11px] font-bold inline-flex items-center gap-1",
            selected ? "text-white underline" : "text-cipa"
          )
        },
        selected ? "Ocultar resumo" : actionLabel || "Saiba mais",
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.ArrowRight, { className: "w-3 h-3", "aria-hidden": "true" })
      )
    );
  }
  const hasRole = Boolean(role && role !== "\u2014");
  return /* @__PURE__ */ React10__namespace.createElement(
    "article",
    {
      className: cn(
        "flex flex-col items-center bg-white rounded-xl border border-gray-200 p-3 shadow-sm hover:border-cipa/50 transition-all",
        className
      )
    },
    /* @__PURE__ */ React10__namespace.createElement("div", { className: "w-full aspect-[3/4] max-h-40 flex flex-col text-center items-center justify-center rounded-lg gap-2 bg-[#f5f5f7] border border-dashed border-gray-300 p-3 overflow-hidden" }, photoUrl ? /* @__PURE__ */ React10__namespace.createElement(
      "img",
      {
        src: photoUrl,
        alt: title,
        loading: "lazy",
        decoding: "async",
        className: "w-full h-full object-cover rounded-md"
      }
    ) : /* @__PURE__ */ React10__namespace.createElement(React10__namespace.Fragment, null, /* @__PURE__ */ React10__namespace.createElement("div", { className: "w-11 h-11 rounded-full bg-cipa/10 text-cipa flex items-center justify-center font-bold text-xs" }, getInitials(title)), /* @__PURE__ */ React10__namespace.createElement("span", { className: "inline-flex items-center gap-1 text-[11px] text-gray-500 font-normal" }, /* @__PURE__ */ React10__namespace.createElement(lucideReact.UserRound, { className: "w-3 h-3", "aria-hidden": "true" }), "Foto da equipe"))),
    /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col text-center gap-0.5 pt-2.5 px-1" }, /* @__PURE__ */ React10__namespace.createElement("p", { className: "font-bold text-xs text-gray-900 leading-snug" }, title), /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-[11px] text-gray-500" }, unit && unit !== "\u2014" ? unit : "SMUL"), hasRole && /* @__PURE__ */ React10__namespace.createElement("span", { className: "mt-1 inline-block text-[10px] font-bold text-cipa bg-cipa/10 px-2 py-0.5 rounded-full" }, role))
  );
}
function CipaAccordion({
  items,
  defaultOpenId,
  className,
  ...props
}) {
  const [openId, setOpenId] = React10__namespace.useState(
    defaultOpenId !== void 0 ? defaultOpenId : items[0]?.id ?? null
  );
  return /* @__PURE__ */ React10__namespace.createElement("div", { className: cn("flex flex-col gap-2.5", className), ...props }, items.map((item) => {
    const isOpen = openId === item.id;
    return /* @__PURE__ */ React10__namespace.createElement(
      "div",
      {
        key: item.id,
        className: "bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
      },
      /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: () => setOpenId(isOpen ? null : item.id),
          "aria-expanded": isOpen,
          "aria-controls": `cipa-accordion-panel-${item.id}`,
          className: "w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-gray-900 hover:bg-gray-50/80 transition-colors cursor-pointer"
        },
        /* @__PURE__ */ React10__namespace.createElement("span", null, item.question),
        /* @__PURE__ */ React10__namespace.createElement(
          lucideReact.ChevronDown,
          {
            className: `w-4 h-4 text-cipa shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`,
            "aria-hidden": "true"
          }
        )
      ),
      /* @__PURE__ */ React10__namespace.createElement(framerMotion.AnimatePresence, { initial: false }, isOpen && /* @__PURE__ */ React10__namespace.createElement(
        framerMotion.motion.div,
        {
          id: `cipa-accordion-panel-${item.id}`,
          initial: { height: 0, opacity: 0 },
          animate: { height: "auto", opacity: 1 },
          exit: { height: 0, opacity: 0 },
          transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
          className: "overflow-hidden"
        },
        /* @__PURE__ */ React10__namespace.createElement("p", { className: "px-5 pb-4 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100" }, item.answer)
      ))
    );
  }));
}
var CipaTempCampaignsContext = React10__namespace.createContext({
  tempCampaigns: [],
  latestTempCampaign: null,
  addTempCampaign: () => {
  },
  clearTempCampaigns: () => {
  }
});
function revokeCampaignUrls(campaigns) {
  campaigns.forEach((c) => {
    c.images.forEach((img) => {
      if (img.desktopSrc.startsWith("blob:")) {
        URL.revokeObjectURL(img.desktopSrc);
      }
    });
  });
}
function CipaTempCampaignsProvider({
  children
}) {
  const [tempCampaigns, setTempCampaigns] = React10__namespace.useState([]);
  const campaignsRef = React10__namespace.useRef([]);
  campaignsRef.current = tempCampaigns;
  const addTempCampaign = React10__namespace.useCallback((campaign) => {
    setTempCampaigns((prev) => [campaign, ...prev]);
  }, []);
  const clearTempCampaigns = React10__namespace.useCallback(() => {
    setTempCampaigns((prev) => {
      revokeCampaignUrls(prev);
      return [];
    });
  }, []);
  React10__namespace.useEffect(() => {
    return () => {
      revokeCampaignUrls(campaignsRef.current);
    };
  }, []);
  return /* @__PURE__ */ React10__namespace.createElement(
    CipaTempCampaignsContext.Provider,
    {
      value: {
        tempCampaigns,
        latestTempCampaign: tempCampaigns[0] ?? null,
        addTempCampaign,
        clearTempCampaigns
      }
    },
    children
  );
}
function useCipaTempCampaigns() {
  return React10__namespace.useContext(CipaTempCampaignsContext);
}
function CipaCampaignArt({
  slide,
  campaignTitle,
  dateBadge,
  inModal = false
}) {
  const [desktopError, setDesktopError] = React10__namespace.useState(false);
  const [mobileError, setMobileError] = React10__namespace.useState(false);
  const mobileSrc = slide.mobileSrc || slide.desktopSrc;
  const accessibleAlt = slide.accessibleText?.trim() || (slide.caption ? `${campaignTitle} \u2014 ${slide.caption}` : campaignTitle);
  React10__namespace.useEffect(() => {
    setDesktopError(false);
    setMobileError(false);
  }, [slide.desktopSrc, slide.mobileSrc]);
  const sizeClasses = inModal ? "w-[min(100%,calc((82vh_-_11rem)*9/16))] md:w-[min(100%,calc((82vh_-_11rem)*16/9))] aspect-[9/16] md:aspect-video rounded-2xl shadow-md" : "w-full max-w-[260px] md:max-w-none mx-auto aspect-[9/16] md:aspect-video rounded-xl";
  return /* @__PURE__ */ React10__namespace.createElement(
    "div",
    {
      className: `relative overflow-hidden bg-[#eaf6f6] select-none ${sizeClasses}`
    },
    /* @__PURE__ */ React10__namespace.createElement("div", { className: "hidden md:flex relative w-full h-full items-center justify-center" }, !slide.desktopSrc || desktopError ? /* @__PURE__ */ React10__namespace.createElement("div", { className: "w-full h-full flex flex-col items-center justify-center text-center border-2 border-dashed border-gray-300 bg-[#f5f5f7] p-6 gap-2" }, /* @__PURE__ */ React10__namespace.createElement(
      lucideReact.ImageIcon,
      {
        className: inModal ? "w-11 h-11 text-gray-400" : "w-7 h-7 text-gray-400",
        "aria-hidden": "true"
      }
    ), /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-[11px] uppercase font-bold tracking-wider text-cipa" }, dateBadge), /* @__PURE__ */ React10__namespace.createElement(
      "p",
      {
        className: `font-bold text-gray-800 ${inModal ? "text-base" : "text-xs line-clamp-1"}`
      },
      slide.caption || campaignTitle
    )) : /* @__PURE__ */ React10__namespace.createElement(React10__namespace.Fragment, null, /* @__PURE__ */ React10__namespace.createElement(
      "img",
      {
        src: slide.desktopSrc,
        alt: "",
        "aria-hidden": "true",
        draggable: false,
        loading: inModal ? "eager" : "lazy",
        decoding: "async",
        className: "campaign-ambient-bg absolute inset-0 w-full h-full object-cover blur-xl opacity-35 scale-110 pointer-events-none"
      }
    ), /* @__PURE__ */ React10__namespace.createElement(
      "img",
      {
        src: slide.desktopSrc,
        alt: accessibleAlt,
        draggable: false,
        loading: inModal ? "eager" : "lazy",
        decoding: "async",
        onError: () => setDesktopError(true),
        className: "relative z-10 w-full h-full object-contain"
      }
    ))),
    /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex md:hidden relative w-full h-full items-center justify-center" }, !mobileSrc || mobileError ? /* @__PURE__ */ React10__namespace.createElement("div", { className: "w-full h-full flex flex-col items-center justify-center text-center border-2 border-dashed border-gray-300 bg-[#f5f5f7] p-5 gap-2.5" }, /* @__PURE__ */ React10__namespace.createElement(
      lucideReact.ImageIcon,
      {
        className: inModal ? "w-10 h-10 text-gray-400" : "w-7 h-7 text-gray-400",
        "aria-hidden": "true"
      }
    ), /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-[11px] uppercase font-bold tracking-wider text-cipa" }, dateBadge), /* @__PURE__ */ React10__namespace.createElement(
      "p",
      {
        className: `font-bold text-gray-800 ${inModal ? "text-sm" : "text-xs line-clamp-2"}`
      },
      slide.caption || campaignTitle
    )) : /* @__PURE__ */ React10__namespace.createElement(React10__namespace.Fragment, null, /* @__PURE__ */ React10__namespace.createElement(
      "img",
      {
        src: mobileSrc,
        alt: "",
        "aria-hidden": "true",
        draggable: false,
        loading: inModal ? "eager" : "lazy",
        decoding: "async",
        className: "campaign-ambient-bg absolute inset-0 w-full h-full object-cover blur-xl opacity-35 scale-110 pointer-events-none"
      }
    ), /* @__PURE__ */ React10__namespace.createElement(
      "img",
      {
        src: mobileSrc,
        alt: accessibleAlt,
        draggable: false,
        loading: inModal ? "eager" : "lazy",
        decoding: "async",
        onError: () => setMobileError(true),
        className: "relative z-10 w-full h-full object-contain"
      }
    )))
  );
}
function CipaCampaignCard({
  campaign,
  index,
  onOpen
}) {
  const isLeft = index % 2 === 0;
  const coverSlide = campaign.images[0];
  return /* @__PURE__ */ React10__namespace.createElement(
    framerMotion.motion.li,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: {
        duration: 0.28,
        delay: Math.min(index * 0.06, 0.3),
        ease: [0.22, 1, 0.36, 1]
      },
      className: "relative grid grid-cols-1 md:grid-cols-2 items-center gap-6 md:gap-12 pl-12 md:pl-0"
    },
    /* @__PURE__ */ React10__namespace.createElement(
      "div",
      {
        "aria-hidden": "true",
        className: "campaign-timeline-dot absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-cipa ring-4 ring-white shadow-sm z-10"
      }
    ),
    /* @__PURE__ */ React10__namespace.createElement(
      "div",
      {
        className: isLeft ? "md:col-start-1 md:pr-4" : "md:col-start-2 md:pl-4"
      },
      /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: () => onOpen(campaign),
          "aria-label": `Abrir campanha de ${campaign.dateFormatted}: ${campaign.title}`,
          className: "campaign-card-btn w-full text-left group bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm hover:shadow-md hover:border-cipa/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-cipa transition-all cursor-pointer flex flex-col gap-4"
        },
        coverSlide && /* @__PURE__ */ React10__namespace.createElement("div", { className: "relative w-full overflow-hidden rounded-xl" }, /* @__PURE__ */ React10__namespace.createElement(
          CipaCampaignArt,
          {
            slide: coverSlide,
            campaignTitle: campaign.title,
            dateBadge: campaign.dateFormatted
          }
        ), campaign.images.length > 1 && /* @__PURE__ */ React10__namespace.createElement("span", { className: "absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 bg-black/75 text-white text-[11px] font-bold px-2.5 py-1 rounded-full backdrop-blur-sm" }, /* @__PURE__ */ React10__namespace.createElement(lucideReact.Images, { className: "w-3.5 h-3.5", "aria-hidden": "true" }), campaign.images.length, " cartazes"), /* @__PURE__ */ React10__namespace.createElement("div", { className: "campaign-zoom-overlay absolute inset-0 z-20 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center rounded-xl" }, /* @__PURE__ */ React10__namespace.createElement("span", { className: "campaign-zoom-pill inline-flex items-center gap-1.5 bg-white text-gray-900 text-xs font-bold px-3.5 py-2 rounded-full shadow" }, /* @__PURE__ */ React10__namespace.createElement(lucideReact.ZoomIn, { className: "w-4 h-4", "aria-hidden": "true" }), "Abrir campanha"))),
        /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col gap-2" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-wrap items-center gap-2" }, /* @__PURE__ */ React10__namespace.createElement("span", { className: "inline-flex items-center gap-1 text-xs font-bold text-cipa bg-cipa/10 px-2.5 py-1 rounded-full whitespace-nowrap" }, /* @__PURE__ */ React10__namespace.createElement(lucideReact.Calendar, { className: "w-3 h-3 shrink-0", "aria-hidden": "true" }), campaign.dateFormatted), /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-[11px] font-medium text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full whitespace-nowrap" }, campaign.tag)), /* @__PURE__ */ React10__namespace.createElement("h2", { className: "text-base sm:text-lg font-bold text-gray-900 group-hover:text-cipa transition-colors" }, campaign.title), /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-xs text-gray-600 leading-relaxed" }, campaign.description))
      )
    )
  );
}
var FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])"
].join(", ");
function useModalAccessibility({
  isOpen,
  containerRef,
  onClose,
  onArrowLeft,
  onArrowRight
}) {
  const onCloseRef = React10.useRef(onClose);
  const onArrowLeftRef = React10.useRef(onArrowLeft);
  const onArrowRightRef = React10.useRef(onArrowRight);
  onCloseRef.current = onClose;
  onArrowLeftRef.current = onArrowLeft;
  onArrowRightRef.current = onArrowRight;
  React10.useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFirst = () => {
      const container = containerRef.current;
      if (!container) return;
      const focusables = Array.from(
        container.querySelectorAll(FOCUSABLE_SELECTOR)
      ).filter(
        (el) => el.offsetParent !== null || el === document.activeElement
      );
      if (focusables.length > 0) {
        focusables[0].focus();
      } else {
        container.focus();
      }
    };
    const timer = window.setTimeout(focusFirst, 10);
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      const target = e.target;
      const isTextInput = target?.tagName === "INPUT" || target?.tagName === "TEXTAREA" || target?.tagName === "SELECT";
      if (!isTextInput && e.key === "ArrowLeft" && onArrowLeftRef.current) {
        e.preventDefault();
        onArrowLeftRef.current();
        return;
      }
      if (!isTextInput && e.key === "ArrowRight" && onArrowRightRef.current) {
        e.preventDefault();
        onArrowRightRef.current();
        return;
      }
      if (e.key === "Tab") {
        const container = containerRef.current;
        if (!container) return;
        const focusables = Array.from(
          container.querySelectorAll(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);
        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !container.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !container.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (previouslyFocused && document.contains(previouslyFocused)) {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, containerRef]);
}

// src/components/cipa/CipaCampaignLightbox.tsx
function CipaCampaignLightbox({
  campaign,
  onClose
}) {
  const [currentSlide, setCurrentSlide] = React10__namespace.useState(0);
  const [dragOffsetX, setDragOffsetX] = React10__namespace.useState(0);
  const [isDragging, setIsDragging] = React10__namespace.useState(false);
  const carouselViewportRef = React10__namespace.useRef(null);
  const modalBoxRef = React10__namespace.useRef(null);
  const dragStateRef = React10__namespace.useRef({
    pointerId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    startTime: 0,
    lockedAxis: null,
    captured: false
  });
  React10__namespace.useEffect(() => {
    setCurrentSlide(0);
    setDragOffsetX(0);
    setIsDragging(false);
  }, [campaign?.id]);
  const totalSlides = campaign?.images.length ?? 0;
  const hasMultipleSlides = totalSlides > 1;
  const activeSlide = campaign?.images[currentSlide] ?? campaign?.images[0];
  const prevSlide = React10__namespace.useCallback(() => {
    if (!campaign || campaign.images.length <= 1) return;
    setCurrentSlide(
      (prev) => prev === 0 ? campaign.images.length - 1 : prev - 1
    );
  }, [campaign]);
  const nextSlide = React10__namespace.useCallback(() => {
    if (!campaign || campaign.images.length <= 1) return;
    setCurrentSlide(
      (prev) => prev === campaign.images.length - 1 ? 0 : prev + 1
    );
  }, [campaign]);
  useModalAccessibility({
    isOpen: Boolean(campaign),
    containerRef: modalBoxRef,
    onClose,
    onArrowLeft: hasMultipleSlides ? prevSlide : void 0,
    onArrowRight: hasMultipleSlides ? nextSlide : void 0
  });
  const handleShareCampaign = async () => {
    if (!campaign) return;
    try {
      const shareUrl = `${window.location.origin}/cipa/campanhas?campanha=${encodeURIComponent(
        campaign.id
      )}`;
      await navigator.clipboard.writeText(shareUrl);
      sonner.toast.success("Link da campanha copiado!");
    } catch {
      sonner.toast.error("N\xE3o foi poss\xEDvel copiar o link.");
    }
  };
  const handlePointerDown = React10__namespace.useCallback(
    (e) => {
      if (!hasMultipleSlides) return;
      if (!e.isPrimary) {
        dragStateRef.current.pointerId = null;
        dragStateRef.current.lockedAxis = null;
        dragStateRef.current.captured = false;
        setIsDragging(false);
        setDragOffsetX(0);
        return;
      }
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragStateRef.current = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        lastX: e.clientX,
        startTime: Date.now(),
        lockedAxis: null,
        captured: false
      };
    },
    [hasMultipleSlides]
  );
  const handlePointerMove = React10__namespace.useCallback(
    (e) => {
      const state = dragStateRef.current;
      if (!hasMultipleSlides || state.pointerId !== e.pointerId) return;
      const dx = e.clientX - state.startX;
      const dy = e.clientY - state.startY;
      state.lastX = e.clientX;
      if (state.lockedAxis === null) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        if (Math.abs(dy) > Math.abs(dx) * 1.25) {
          state.lockedAxis = "y";
          state.pointerId = null;
          setIsDragging(false);
          setDragOffsetX(0);
          return;
        }
        state.lockedAxis = "x";
        setIsDragging(true);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
          state.captured = true;
        } catch {
        }
      }
      if (state.lockedAxis === "x") {
        const isPastStart = currentSlide === 0 && dx > 0;
        const isPastEnd = currentSlide === totalSlides - 1 && dx < 0;
        const dampedDx = isPastStart || isPastEnd ? dx * 0.28 : dx;
        setDragOffsetX(dampedDx);
      }
    },
    [hasMultipleSlides, currentSlide, totalSlides]
  );
  const handlePointerEnd = React10__namespace.useCallback(
    (e) => {
      const state = dragStateRef.current;
      if (state.pointerId !== e.pointerId) return;
      if (state.captured) {
        try {
          e.currentTarget.releasePointerCapture(e.pointerId);
        } catch {
        }
      }
      if (state.lockedAxis === "x" && hasMultipleSlides) {
        const endX = e.type === "pointercancel" ? state.lastX : e.clientX;
        const dx = endX - state.startX;
        const width = carouselViewportRef.current?.clientWidth || 320;
        const elapsed = Math.max(1, Date.now() - state.startTime);
        const velocity = Math.abs(dx) / elapsed;
        const distanceThreshold = Math.min(65, width * 0.16);
        const isQuickFlick = e.type === "pointerup" && velocity > 0.3 && Math.abs(dx) > 20;
        if ((dx < -distanceThreshold || isQuickFlick && dx < 0) && currentSlide < totalSlides - 1) {
          setCurrentSlide((prev) => prev + 1);
        } else if ((dx > distanceThreshold || isQuickFlick && dx > 0) && currentSlide > 0) {
          setCurrentSlide((prev) => prev - 1);
        }
      }
      dragStateRef.current.pointerId = null;
      dragStateRef.current.lockedAxis = null;
      dragStateRef.current.captured = false;
      setIsDragging(false);
      setDragOffsetX(0);
    },
    [hasMultipleSlides, currentSlide, totalSlides]
  );
  return /* @__PURE__ */ React10__namespace.createElement(framerMotion.AnimatePresence, null, campaign && activeSlide && /* @__PURE__ */ React10__namespace.createElement(
    framerMotion.motion.div,
    {
      key: "campaign-lightbox-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": `Campanha em destaque: ${campaign.title}`,
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: 0.22 },
      onClick: onClose,
      className: "campaign-modal-backdrop fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-md"
    },
    /* @__PURE__ */ React10__namespace.createElement(
      framerMotion.motion.div,
      {
        ref: modalBoxRef,
        tabIndex: -1,
        initial: { opacity: 0, scale: 0.96, y: 14 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.96, y: 10 },
        transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
        onClick: (e) => e.stopPropagation(),
        className: "campaign-popup-box relative w-[92vw] sm:w-[86vw] min-w-[80vw] h-[85vh] min-h-[80vh] max-h-[92vh] bg-white rounded-3xl border border-gray-200 shadow-2xl flex flex-col justify-between overflow-hidden"
      },
      /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-start sm:items-center justify-between gap-3 sm:gap-4 px-4 sm:px-7 py-3.5 sm:py-4 border-b border-gray-100 shrink-0" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col gap-1 min-w-0" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1" }, /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-xs font-bold text-cipa whitespace-nowrap" }, campaign.dateFormatted, /* @__PURE__ */ React10__namespace.createElement("span", { className: "hidden sm:inline" }, " ", "(", campaign.dateLabel, " de ", campaign.year, ")")), /* @__PURE__ */ React10__namespace.createElement("span", { className: "hidden sm:inline text-xs text-gray-300" }, "\u2022"), /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-xs text-gray-500 whitespace-nowrap" }, campaign.tag), hasMultipleSlides && /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-[11px] font-bold bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full whitespace-nowrap" }, currentSlide + 1, " / ", totalSlides)), /* @__PURE__ */ React10__namespace.createElement("h2", { className: "text-sm sm:text-xl font-bold text-gray-900 line-clamp-2 sm:truncate leading-snug" }, campaign.title)), /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center gap-2 shrink-0" }, !campaign.id.startsWith("temp-") && /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: () => void handleShareCampaign(),
          "aria-label": "Copiar link desta campanha",
          title: "Copiar link desta campanha",
          className: "inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors cursor-pointer"
        },
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.Share2, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
        /* @__PURE__ */ React10__namespace.createElement("span", { className: "hidden md:inline" }, "Copiar link")
      ), /* @__PURE__ */ React10__namespace.createElement(
        "a",
        {
          href: activeSlide.desktopSrc,
          download: `cipa-cartaz-${campaign.folderName}-${currentSlide + 1}`,
          "aria-label": "Baixar cartaz atual",
          title: "Baixar cartaz atual",
          className: "inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors"
        },
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.Download, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
        /* @__PURE__ */ React10__namespace.createElement("span", { className: "hidden md:inline" }, "Baixar cartaz")
      ), /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: onClose,
          "aria-label": "Fechar pop-up da campanha",
          className: "p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors shrink-0 cursor-pointer"
        },
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.X, { className: "w-5 h-5" })
      ))),
      /* @__PURE__ */ React10__namespace.createElement("div", { className: "relative flex-1 min-h-0 overflow-hidden bg-[#fbfbfd]" }, hasMultipleSlides && /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: prevSlide,
          "aria-label": "Cartaz anterior",
          className: "absolute left-1.5 sm:left-5 top-1/2 -translate-y-1/2 z-20 p-1.5 sm:p-3 rounded-full bg-white/95 hover:bg-white text-gray-900 border border-gray-200 shadow-md transition-transform hover:scale-105 cursor-pointer"
        },
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.ChevronLeft, { className: "w-4 h-4 sm:w-5 sm:h-5" })
      ), /* @__PURE__ */ React10__namespace.createElement(
        "div",
        {
          ref: carouselViewportRef,
          onPointerDown: handlePointerDown,
          onPointerMove: handlePointerMove,
          onPointerUp: handlePointerEnd,
          onPointerCancel: handlePointerEnd,
          onDragStart: (e) => e.preventDefault(),
          style: { touchAction: hasMultipleSlides ? "pinch-zoom" : "auto" },
          className: `w-full h-full overflow-hidden select-none ${hasMultipleSlides ? "cursor-grab active:cursor-grabbing" : ""}`
        },
        /* @__PURE__ */ React10__namespace.createElement(
          "div",
          {
            style: {
              transform: `translate3d(calc(${-currentSlide * 100}% + ${dragOffsetX}px), 0, 0)`,
              transition: isDragging ? "none" : "transform 300ms cubic-bezier(0.22, 1, 0.36, 1)"
            },
            className: "flex w-full h-full will-change-transform"
          },
          campaign.images.map((slide, idx) => /* @__PURE__ */ React10__namespace.createElement(
            "div",
            {
              key: `${campaign.id}-${idx}`,
              "aria-hidden": idx !== currentSlide,
              className: "w-full h-full shrink-0 flex items-center justify-center px-3 sm:px-14 py-4"
            },
            /* @__PURE__ */ React10__namespace.createElement(
              CipaCampaignArt,
              {
                slide,
                campaignTitle: campaign.title,
                dateBadge: campaign.dateFormatted,
                inModal: true
              }
            )
          ))
        )
      ), hasMultipleSlides && /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: nextSlide,
          "aria-label": "Pr\xF3ximo cartaz",
          className: "absolute right-1.5 sm:right-5 top-1/2 -translate-y-1/2 z-20 p-1.5 sm:p-3 rounded-full bg-white/95 hover:bg-white text-gray-900 border border-gray-200 shadow-md transition-transform hover:scale-105 cursor-pointer"
        },
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.ChevronRight, { className: "w-4 h-4 sm:w-5 sm:h-5" })
      )),
      /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col sm:flex-row items-center justify-between gap-3 px-5 sm:px-7 py-3.5 border-t border-gray-100 shrink-0" }, /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-xs text-gray-600 text-center sm:text-left line-clamp-2" }, activeSlide.caption || campaign.description), hasMultipleSlides && /* @__PURE__ */ React10__namespace.createElement(
        "div",
        {
          className: "flex items-center gap-2 shrink-0",
          role: "tablist",
          "aria-label": "P\xE1ginas da campanha"
        },
        campaign.images.map((_, idx) => {
          const isCurrent = idx === currentSlide;
          return /* @__PURE__ */ React10__namespace.createElement(
            "button",
            {
              key: idx,
              type: "button",
              role: "tab",
              "aria-selected": isCurrent,
              "aria-label": `Ir para cartaz ${idx + 1}`,
              onClick: () => setCurrentSlide(idx),
              className: `campaign-carousel-dot h-2.5 rounded-full transition-all duration-200 cursor-pointer ${isCurrent ? "w-7 bg-cipa" : "w-2.5 bg-gray-300 hover:bg-gray-400"}`
            }
          );
        })
      ))
    )
  ));
}
function CipaCampaignSlideItem({
  slide,
  index,
  totalSlides,
  onFieldChange,
  onMove,
  onRemove,
  onReprocessOcr
}) {
  return /* @__PURE__ */ React10__namespace.createElement(
    framerMotion.motion.div,
    {
      layout: true,
      initial: { opacity: 0, y: 10 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, scale: 0.96 },
      transition: { duration: 0.2 },
      className: "flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-3.5 shadow-sm"
    },
    /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col sm:flex-row items-start sm:items-center gap-3" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "relative w-full sm:w-24 h-24 rounded-lg overflow-hidden bg-[#f5f5f7] border border-gray-200 shrink-0" }, /* @__PURE__ */ React10__namespace.createElement(
      "img",
      {
        src: slide.previewUrl,
        alt: `Pr\xE9via do cartaz ${index + 1}`,
        className: "w-full h-full object-contain"
      }
    ), /* @__PURE__ */ React10__namespace.createElement("span", { className: "absolute top-1 left-1 text-[10px] font-bold bg-cipa text-white px-1.5 py-0.5 rounded-full" }, index === 0 ? "Capa" : `#${index + 1}`)), /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex-1 w-full flex flex-col gap-2 min-w-0" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-wrap items-center justify-between gap-2" }, /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-xs font-bold text-gray-800 truncate max-w-xs" }, slide.file.name), /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-wrap items-center gap-1.5", role: "status" }, slide.ocrStatus === "processing" && /* @__PURE__ */ React10__namespace.createElement("span", { className: "inline-flex items-center gap-1 text-[11px] font-semibold bg-cipa/10 text-cipa px-2.5 py-0.5 rounded-full" }, /* @__PURE__ */ React10__namespace.createElement(lucideReact.Loader2, { className: "w-3 h-3 animate-spin", "aria-hidden": "true" }), "Lendo texto (", slide.ocrProgress, "%)"), slide.ocrStatus === "done" && /* @__PURE__ */ React10__namespace.createElement("span", { className: "inline-flex items-center gap-1 text-[11px] font-semibold bg-green-50 text-cipa px-2.5 py-0.5 rounded-full" }, /* @__PURE__ */ React10__namespace.createElement(lucideReact.FileText, { className: "w-3 h-3", "aria-hidden": "true" }), "Texto extra\xEDdo via OCR"), slide.ocrStatus === "error" && /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-[11px] font-semibold bg-red-50 text-red-700 px-2.5 py-0.5 rounded-full" }, "N\xE3o foi poss\xEDvel ler o texto"), /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        type: "button",
        onClick: () => onReprocessOcr(slide.id, slide.file),
        disabled: slide.ocrStatus === "processing",
        title: "Reprocessar leitura OCR da imagem",
        "aria-label": `Reprocessar OCR do cartaz ${index + 1}`,
        className: "inline-flex items-center gap-1 text-[11px] font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 px-2 py-0.5 rounded-full disabled:opacity-40 cursor-pointer"
      },
      /* @__PURE__ */ React10__namespace.createElement(lucideReact.RefreshCw, { className: "w-3 h-3", "aria-hidden": "true" }),
      /* @__PURE__ */ React10__namespace.createElement("span", null, "Reprocessar")
    ), /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        type: "button",
        onClick: () => onReprocessOcr(slide.id, slide.file, { inverted: true }),
        disabled: slide.ocrStatus === "processing",
        title: "Reprocessar invertendo cores (melhor para texto branco em fundo escuro)",
        "aria-label": `Reprocessar OCR em modo texto claro do cartaz ${index + 1}`,
        className: "inline-flex items-center gap-1 text-[11px] font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 px-2 py-0.5 rounded-full disabled:opacity-40 cursor-pointer"
      },
      /* @__PURE__ */ React10__namespace.createElement("span", null, "Texto claro")
    ))), /* @__PURE__ */ React10__namespace.createElement(
      "input",
      {
        type: "text",
        value: slide.caption,
        onChange: (e) => onFieldChange(slide.id, "caption", e.target.value),
        placeholder: `Legenda opcional do cartaz ${index + 1}`,
        "aria-label": `Legenda do cartaz ${index + 1}`,
        className: "w-full rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs text-gray-900 focus:border-cipa focus:outline-none focus:ring-2 focus:ring-cipa/30"
      }
    )), /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center gap-1 self-end sm:self-center shrink-0" }, /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        type: "button",
        onClick: () => onMove(index, -1),
        disabled: index === 0,
        "aria-label": `Mover cartaz ${index + 1} para cima`,
        className: "p-1.5 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
      },
      /* @__PURE__ */ React10__namespace.createElement(lucideReact.ArrowUp, { className: "w-3.5 h-3.5" })
    ), /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        type: "button",
        onClick: () => onMove(index, 1),
        disabled: index === totalSlides - 1,
        "aria-label": `Mover cartaz ${index + 1} para baixo`,
        className: "p-1.5 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
      },
      /* @__PURE__ */ React10__namespace.createElement(lucideReact.ArrowDown, { className: "w-3.5 h-3.5" })
    ), /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        type: "button",
        onClick: () => onRemove(slide.id),
        "aria-label": `Remover cartaz ${index + 1}`,
        className: "p-1.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 cursor-pointer"
      },
      /* @__PURE__ */ React10__namespace.createElement(lucideReact.Trash2, { className: "w-3.5 h-3.5" })
    ))),
    /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col gap-1" }, /* @__PURE__ */ React10__namespace.createElement(
      "label",
      {
        htmlFor: `accessible-text-${slide.id}`,
        className: "text-[11px] font-bold text-gray-700"
      },
      "Texto alternativo / Transcri\xE7\xE3o para acessibilidade (leitores de tela)"
    ), /* @__PURE__ */ React10__namespace.createElement(
      "textarea",
      {
        id: `accessible-text-${slide.id}`,
        rows: 3,
        value: slide.accessibleText,
        onChange: (e) => onFieldChange(slide.id, "accessibleText", e.target.value),
        placeholder: slide.ocrStatus === "processing" ? "Extraindo texto do cartaz automaticamente..." : "Revise o texto extra\xEDdo pelo OCR ou descreva o conte\xFAdo do cartaz para pessoas com defici\xEAncia visual...",
        className: "w-full rounded-lg border border-gray-300 bg-[#fbfbfd] px-3 py-2 text-xs text-gray-800 focus:border-cipa focus:outline-none focus:ring-2 focus:ring-cipa/30 resize-y"
      }
    ))
  );
}

// src/utils/cipa/dateUtils.ts
var MONTHS_PT_BR = [
  "Janeiro",
  "Fevereiro",
  "Mar\xE7o",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro"
];
function getTodayIsoDate() {
  const now = /* @__PURE__ */ new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function formatDatePreview(isoDate) {
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) {
    return { formatted: isoDate, label: isoDate, year: "" };
  }
  const paddedDay = day.padStart(2, "0");
  const paddedMonth = month.padStart(2, "0");
  const monthName = MONTHS_PT_BR[Number(month) - 1] ?? paddedMonth;
  return {
    formatted: `${paddedDay}/${paddedMonth}/${year}`,
    label: `${paddedDay} de ${monthName}`,
    year
  };
}

// src/components/cipa/CipaCampaignPreview.tsx
function CipaCampaignPreview({
  title,
  tag,
  date,
  description,
  slides,
  previewSlideIndex,
  onSelectSlide
}) {
  const [previewDevice, setPreviewDevice] = React10__namespace.useState("desktop");
  const dateInfo = formatDatePreview(date);
  const currentPreviewSlide = slides[previewSlideIndex] ?? slides[0];
  const hasMultipleSlides = slides.length > 1;
  return /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col gap-4" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-cipa/30 bg-cipa/5 px-4 py-3 text-xs text-gray-700" }, /* @__PURE__ */ React10__namespace.createElement("span", null, "Confira abaixo como o pop-up da campanha ficar\xE1 para os usu\xE1rios. Se precisar ajustar algo, clique em ", /* @__PURE__ */ React10__namespace.createElement("strong", null, "Voltar e corrigir"), "."), /* @__PURE__ */ React10__namespace.createElement(
    "div",
    {
      role: "tablist",
      "aria-label": "Alternar formato de visualiza\xE7\xE3o da pr\xE9via",
      className: "inline-flex items-center gap-1 bg-white border border-gray-200 p-1 rounded-full shrink-0 self-start sm:self-center"
    },
    /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": previewDevice === "desktop",
        onClick: () => setPreviewDevice("desktop"),
        className: `inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${previewDevice === "desktop" ? "bg-cipa text-white" : "text-gray-600 hover:text-gray-900"}`
      },
      /* @__PURE__ */ React10__namespace.createElement(lucideReact.Monitor, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
      /* @__PURE__ */ React10__namespace.createElement("span", null, "Desktop (16:9)")
    ),
    /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": previewDevice === "mobile",
        onClick: () => setPreviewDevice("mobile"),
        className: `inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${previewDevice === "mobile" ? "bg-cipa text-white" : "text-gray-600 hover:text-gray-900"}`
      },
      /* @__PURE__ */ React10__namespace.createElement(lucideReact.Smartphone, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
      /* @__PURE__ */ React10__namespace.createElement("span", null, "Celular (9:16)")
    )
  )), currentPreviewSlide && /* @__PURE__ */ React10__namespace.createElement("div", { className: "rounded-2xl border border-gray-200 bg-[#fbfbfd] shadow-sm overflow-hidden flex flex-col" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col gap-1 px-5 py-3.5 bg-white border-b border-gray-100" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1" }, /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-xs font-bold text-cipa whitespace-nowrap" }, dateInfo.formatted, dateInfo.year && /* @__PURE__ */ React10__namespace.createElement("span", { className: "hidden sm:inline" }, " ", "(", dateInfo.label, " de ", dateInfo.year, ")")), /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-xs text-gray-300" }, "\u2022"), /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-xs text-gray-500 whitespace-nowrap" }, tag), hasMultipleSlides && /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-[11px] font-bold bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full whitespace-nowrap" }, previewSlideIndex + 1, " / ", slides.length)), /* @__PURE__ */ React10__namespace.createElement("h3", { className: "text-base sm:text-lg font-bold text-gray-900 leading-snug" }, title)), /* @__PURE__ */ React10__namespace.createElement("div", { className: "relative flex items-center justify-center p-4 sm:p-6 bg-[#fbfbfd]" }, hasMultipleSlides && /* @__PURE__ */ React10__namespace.createElement(
    "button",
    {
      type: "button",
      onClick: () => onSelectSlide(
        previewSlideIndex === 0 ? slides.length - 1 : previewSlideIndex - 1
      ),
      "aria-label": "Cartaz anterior na pr\xE9via",
      className: "absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/95 hover:bg-white text-gray-900 border border-gray-200 shadow-md cursor-pointer"
    },
    /* @__PURE__ */ React10__namespace.createElement(lucideReact.ChevronLeft, { className: "w-4 h-4" })
  ), /* @__PURE__ */ React10__namespace.createElement(
    framerMotion.motion.div,
    {
      layout: true,
      transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
      className: `relative rounded-2xl overflow-hidden bg-[#eaf6f6] shadow-sm flex items-center justify-center ${previewDevice === "mobile" ? "w-[220px] aspect-[9/16]" : "w-full max-w-xl aspect-video"}`
    },
    /* @__PURE__ */ React10__namespace.createElement(
      "img",
      {
        src: currentPreviewSlide.previewUrl,
        alt: "",
        "aria-hidden": "true",
        className: "campaign-ambient-bg absolute inset-0 w-full h-full object-cover blur-xl opacity-35 scale-110 pointer-events-none"
      }
    ),
    /* @__PURE__ */ React10__namespace.createElement(
      "img",
      {
        src: currentPreviewSlide.previewUrl,
        alt: currentPreviewSlide.accessibleText.trim() || `${title} \u2014 Cartaz ${previewSlideIndex + 1}`,
        className: "relative z-10 w-full h-full object-contain"
      }
    )
  ), hasMultipleSlides && /* @__PURE__ */ React10__namespace.createElement(
    "button",
    {
      type: "button",
      onClick: () => onSelectSlide(
        previewSlideIndex === slides.length - 1 ? 0 : previewSlideIndex + 1
      ),
      "aria-label": "Pr\xF3ximo cartaz na pr\xE9via",
      className: "absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/95 hover:bg-white text-gray-900 border border-gray-200 shadow-md cursor-pointer"
    },
    /* @__PURE__ */ React10__namespace.createElement(lucideReact.ChevronRight, { className: "w-4 h-4" })
  )), /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-3 bg-white border-t border-gray-100" }, /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-xs text-gray-600 text-center sm:text-left" }, currentPreviewSlide.caption.trim() || `Cartaz ${previewSlideIndex + 1} de ${slides.length} \u2014 ${dateInfo.formatted}`), hasMultipleSlides && /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center gap-2 shrink-0" }, slides.map((s, idx) => /* @__PURE__ */ React10__namespace.createElement(
    "button",
    {
      key: s.id,
      type: "button",
      "aria-label": `Ir para cartaz ${idx + 1} na pr\xE9via`,
      onClick: () => onSelectSlide(idx),
      className: `campaign-carousel-dot h-2.5 rounded-full transition-all cursor-pointer ${idx === previewSlideIndex ? "w-7 bg-cipa" : "w-2.5 bg-gray-300 hover:bg-gray-400"}`
    }
  ))))), /* @__PURE__ */ React10__namespace.createElement("div", { className: "rounded-xl border border-gray-200 bg-white px-4 py-3 flex flex-col gap-1" }, /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-gray-500" }, "Descri\xE7\xE3o exibida na linha do tempo e no destaque"), /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-xs text-gray-700 leading-relaxed" }, description)));
}

// src/utils/cipa/ocrCartaz.ts
var VALID_SHORT_PT_WORDS = /* @__PURE__ */ new Set([
  "a",
  "\xE0",
  "e",
  "\xE9",
  "o",
  "os",
  "as",
  "de",
  "do",
  "da",
  "em",
  "no",
  "na",
  "se",
  "ou",
  "um",
  "h\xE1",
  "ao",
  "s\xE3"
]);
var sharedWorkerPromise = null;
var activeProgressCallback = null;
var ocrQueue = Promise.resolve();
async function getSharedOcrWorker(langPath) {
  if (!sharedWorkerPromise) {
    sharedWorkerPromise = (async () => {
      const { createWorker, PSM } = await import('tesseract.js');
      const worker = await createWorker("por", 1, {
        ...langPath ? { langPath } : {},
        logger: (message) => {
          if (message.status === "recognizing text" && typeof message.progress === "number") {
            activeProgressCallback?.(Math.round(message.progress * 100));
          }
        }
      });
      await worker.setParameters({
        tessedit_pageseg_mode: PSM.SPARSE_TEXT,
        user_defined_dpi: "300"
      });
      return worker;
    })().catch((err) => {
      sharedWorkerPromise = null;
      throw err;
    });
  }
  return sharedWorkerPromise;
}
async function terminateSharedOcrWorker() {
  const pending = sharedWorkerPromise;
  sharedWorkerPromise = null;
  activeProgressCallback = null;
  if (!pending) return;
  try {
    const worker = await pending;
    await worker.terminate();
  } catch {
  }
}
async function preprocessImageForOcr(file, options) {
  const imageUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error("N\xE3o foi poss\xEDvel carregar a imagem para leitura OCR."));
      element.src = imageUrl;
    });
    const minTargetWidth = 2e3;
    const scale = img.naturalWidth < minTargetWidth ? Math.min(2.5, Math.max(1.5, minTargetWidth / Math.max(1, img.naturalWidth))) : 1;
    const width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = Math.max(1, Math.round(img.naturalHeight * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) {
      throw new Error("Contexto 2D indispon\xEDvel para pr\xE9-processamento da imagem.");
    }
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);
    if (options?.inverted) {
      const imageData = ctx.getImageData(0, 0, width, height);
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        data[i] = 255 - data[i];
        data[i + 1] = 255 - data[i + 1];
        data[i + 2] = 255 - data[i + 2];
      }
      ctx.putImageData(imageData, 0, 0);
    }
    return canvas;
  } finally {
    URL.revokeObjectURL(imageUrl);
  }
}
function isReliableWord(word) {
  const cleaned = word.text.trim();
  if (!cleaned) return false;
  const alphaNum = cleaned.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ0-9]/g, "");
  if (alphaNum.length === 0) return false;
  if (alphaNum.length <= 2) {
    if (VALID_SHORT_PT_WORDS.has(alphaNum.toLowerCase())) {
      return word.confidence >= 45;
    }
    return word.confidence >= 78;
  }
  return word.confidence >= 42;
}
function cleanLineArtifacts(lineText) {
  return lineText.replace(/^(?:[=|:;~•·\-–—"'`°ºª]+\s*)+/, "").replace(/[ \t]+/g, " ").trim();
}
function extractReliableLines(blocks, fallbackText) {
  if (!blocks || blocks.length === 0) {
    return fallbackText.replace(/\r\n/g, "\n").split("\n").map(cleanLineArtifacts).filter((line) => (line.match(/[A-Za-zÀ-ÖØ-öø-ÿ0-9]/g) ?? []).length >= 3).join("\n");
  }
  const keptLines = [];
  for (const block of blocks) {
    for (const paragraph of block.paragraphs) {
      for (const line of paragraph.lines) {
        const reliableWords = line.words.filter(isReliableWord);
        if (reliableWords.length === 0) continue;
        const avgConfidence = reliableWords.reduce((sum, w) => sum + w.confidence, 0) / reliableWords.length;
        if (avgConfidence < 50) continue;
        const joined = cleanLineArtifacts(
          reliableWords.map((w) => w.text.trim()).join(" ")
        );
        const alphaNumCount = (joined.match(/[A-Za-zÀ-ÖØ-öø-ÿ0-9]/g) ?? []).length;
        if (alphaNumCount < 3) continue;
        keptLines.push(joined);
      }
    }
  }
  return keptLines.join("\n");
}
function buildSuggestedCaption(cleanedText) {
  if (!cleanedText) return "";
  const meaningfulLines = cleanedText.split("\n").map((l) => l.trim()).filter((l) => l.length >= 10);
  const summary = meaningfulLines.slice(0, 2).join(" \u2014 ");
  if (!summary) return "";
  if (summary.length <= 110) return summary;
  return `${summary.slice(0, 107).trimEnd()}...`;
}
var BOILERPLATE_PATTERNS = [
  /^aqui na smul$/i,
  /^tem cipa$/i,
  /^aqui na smul tem cipa$/i,
  /^prefeitura de/i,
  /^s[ãa]o paulo$/i,
  /^cipa smul$/i,
  /^cipasmul@/i
];
function summarizeCampaignFromSlides(slideTexts) {
  const seen = /* @__PURE__ */ new Set();
  const candidates = [];
  for (const rawSlideText of slideTexts) {
    if (!rawSlideText.trim()) continue;
    const normalized = rawSlideText.replace(/\r\n/g, "\n").replace(/([a-zà-öø-ÿ,])\n([a-zà-öø-ÿ])/g, "$1 $2");
    const parts = normalized.split(/\n|(?<=[.!?:])\s+/).map((part) => cleanLineArtifacts(part)).filter((part) => {
      if (part.length < 18) return false;
      if (BOILERPLATE_PATTERNS.some((rx) => rx.test(part))) return false;
      return true;
    });
    for (const part of parts) {
      const key = part.toLowerCase().replace(/[^a-zà-öø-ÿ0-9]/g, "");
      if (!key || seen.has(key)) continue;
      seen.add(key);
      candidates.push(part);
    }
  }
  if (candidates.length === 0) return "";
  const selected = [];
  let totalLength = 0;
  const maxSummaryLength = 300;
  for (const sentence of candidates) {
    const formatted = /[.!?]$/.test(sentence) ? sentence : `${sentence}.`;
    if (selected.length > 0 && totalLength + formatted.length + 1 > maxSummaryLength) {
      break;
    }
    selected.push(formatted);
    totalLength += formatted.length + 1;
    if (selected.length >= 3) break;
  }
  return selected.join(" ");
}
function extractTextFromPoster(file, onProgress, options) {
  const job = ocrQueue.then(async () => {
    const preprocessedCanvas = await preprocessImageForOcr(file, options);
    const worker = await getSharedOcrWorker(options?.langPath);
    activeProgressCallback = onProgress ?? null;
    try {
      const { data } = await worker.recognize(
        preprocessedCanvas,
        {},
        { blocks: true, text: true }
      );
      const cleaned = extractReliableLines(data.blocks, data.text ?? "");
      return {
        text: cleaned,
        suggestedCaption: buildSuggestedCaption(cleaned)
      };
    } finally {
      activeProgressCallback = null;
    }
  });
  ocrQueue = job.catch(() => {
  });
  return job;
}

// src/components/cipa/CipaCampaignUploadModal.tsx
var MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024;
function CipaCampaignUploadModal({
  isOpen,
  initialFiles,
  ocrLangPath,
  onClose,
  onSave
}) {
  const [step, setStep] = React10__namespace.useState("form");
  const [previewSlideIndex, setPreviewSlideIndex] = React10__namespace.useState(0);
  const [title, setTitle] = React10__namespace.useState("");
  const [tag, setTag] = React10__namespace.useState(CIPA_SUGGESTED_TAGS[0]);
  const [date, setDate] = React10__namespace.useState(getTodayIsoDate());
  const [description, setDescription] = React10__namespace.useState("");
  const [isDescriptionManual, setIsDescriptionManual] = React10__namespace.useState(false);
  const [slides, setSlides] = React10__namespace.useState([]);
  const [isDraggingOver, setIsDraggingOver] = React10__namespace.useState(false);
  const [isSubmitting, setIsSubmitting] = React10__namespace.useState(false);
  const [error, setError] = React10__namespace.useState(null);
  const fileInputRef = React10__namespace.useRef(null);
  const modalBoxRef = React10__namespace.useRef(null);
  const slidesRef = React10__namespace.useRef([]);
  slidesRef.current = slides;
  const runOcrForSlide = React10__namespace.useCallback(
    async (slideId, file, options) => {
      setSlides(
        (prev) => prev.map(
          (s) => s.id === slideId ? { ...s, ocrStatus: "processing", ocrProgress: 0 } : s
        )
      );
      try {
        const result = await extractTextFromPoster(
          file,
          (progress) => {
            setSlides(
              (prev) => prev.map(
                (s) => s.id === slideId ? { ...s, ocrProgress: progress } : s
              )
            );
          },
          { ...options, langPath: options?.langPath ?? ocrLangPath }
        );
        setSlides(
          (prev) => prev.map((s) => {
            if (s.id !== slideId) return s;
            return {
              ...s,
              ocrStatus: "done",
              ocrProgress: 100,
              accessibleText: result.text || s.accessibleText,
              caption: s.caption.trim() ? s.caption : result.suggestedCaption
            };
          })
        );
      } catch {
        setSlides(
          (prev) => prev.map(
            (s) => s.id === slideId ? { ...s, ocrStatus: "error", ocrProgress: 0 } : s
          )
        );
      }
    },
    [ocrLangPath]
  );
  const appendFiles = React10__namespace.useCallback(
    (fileList) => {
      if (!fileList) return;
      const allFiles = Array.from(fileList);
      const imageFiles = allFiles.filter(
        (file) => file.type.startsWith("image/")
      );
      if (imageFiles.length === 0) {
        setError(
          "Selecione apenas arquivos de imagem v\xE1lidos (PNG, JPG, WebP, etc.)."
        );
        return;
      }
      const oversized = imageFiles.filter(
        (file) => file.size > MAX_IMAGE_SIZE_BYTES
      );
      const validFiles = imageFiles.filter(
        (file) => file.size <= MAX_IMAGE_SIZE_BYTES
      );
      if (validFiles.length === 0) {
        setError(
          "As imagens selecionadas excedem o limite m\xE1ximo de 10 MB por arquivo."
        );
        return;
      }
      setError(
        oversized.length > 0 ? `${oversized.length} arquivo(s) ignorado(s) por ultrapassar o limite de 10 MB.` : null
      );
      const createdSlides = validFiles.map(
        (file, index) => ({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}-${index}`,
          file,
          previewUrl: URL.createObjectURL(file),
          caption: "",
          accessibleText: "",
          ocrStatus: "processing",
          ocrProgress: 0
        })
      );
      setSlides((prev) => [...prev, ...createdSlides]);
      void (async () => {
        for (const slide of createdSlides) {
          await runOcrForSlide(slide.id, slide.file);
        }
      })();
    },
    [runOcrForSlide]
  );
  const resetModalState = React10__namespace.useCallback(() => {
    setStep("form");
    setPreviewSlideIndex(0);
    setSlides([]);
    setTitle("");
    setTag(CIPA_SUGGESTED_TAGS[0]);
    setDate(getTodayIsoDate());
    setDescription("");
    setIsDescriptionManual(false);
    setError(null);
  }, []);
  React10__namespace.useEffect(() => {
    if (isDescriptionManual) return;
    const extractedTexts = slides.map((s) => s.accessibleText).filter((t) => t.trim().length > 0);
    if (extractedTexts.length === 0) return;
    const summary = summarizeCampaignFromSlides(extractedTexts);
    if (summary) setDescription(summary);
  }, [slides, isDescriptionManual]);
  const handleGenerateSummaryFromSlides = () => {
    const extractedTexts = slides.map((s) => s.accessibleText).filter((t) => t.trim().length > 0);
    if (extractedTexts.length === 0) return;
    const summary = summarizeCampaignFromSlides(extractedTexts);
    if (summary) {
      setDescription(summary);
      setIsDescriptionManual(false);
    }
  };
  const handleClose = React10__namespace.useCallback(() => {
    slidesRef.current.forEach((s) => URL.revokeObjectURL(s.previewUrl));
    void terminateSharedOcrWorker();
    resetModalState();
    onClose();
  }, [resetModalState, onClose]);
  React10__namespace.useEffect(() => {
    return () => {
      void terminateSharedOcrWorker();
    };
  }, []);
  React10__namespace.useEffect(() => {
    if (!isOpen) return;
    if (initialFiles && initialFiles.length > 0) {
      appendFiles(initialFiles);
    }
  }, [isOpen, initialFiles, appendFiles]);
  useModalAccessibility({
    isOpen,
    containerRef: modalBoxRef,
    onClose: handleClose,
    onArrowLeft: step === "preview" && slides.length > 1 ? () => setPreviewSlideIndex(
      (prev) => prev === 0 ? slides.length - 1 : prev - 1
    ) : void 0,
    onArrowRight: step === "preview" && slides.length > 1 ? () => setPreviewSlideIndex(
      (prev) => prev === slides.length - 1 ? 0 : prev + 1
    ) : void 0
  });
  const handleRemoveSlide = (id) => {
    setSlides((prev) => {
      const target = prev.find((s) => s.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((s) => s.id !== id);
    });
  };
  const handleMoveSlide = (index, direction) => {
    setSlides((prev) => {
      const targetIndex = index + direction;
      if (targetIndex < 0 || targetIndex >= prev.length) return prev;
      const copy = [...prev];
      const [item] = copy.splice(index, 1);
      copy.splice(targetIndex, 0, item);
      return copy;
    });
  };
  const handleSlideFieldChange = (id, field, value) => {
    setSlides(
      (prev) => prev.map((s) => s.id === id ? { ...s, [field]: value } : s)
    );
  };
  const handleGoToPreview = (e) => {
    e.preventDefault();
    if (!title.trim()) return setError("Informe o t\xEDtulo da campanha.");
    if (!tag.trim()) return setError("Informe ou selecione a categoria/tag.");
    if (!date) return setError("Informe a data de publica\xE7\xE3o da campanha.");
    if (!description.trim())
      return setError("Informe uma descri\xE7\xE3o para a campanha.");
    if (slides.length === 0)
      return setError("Adicione pelo menos uma foto/cartaz para a campanha.");
    setError(null);
    setPreviewSlideIndex(0);
    setStep("preview");
  };
  const handleApproveAndPublish = async () => {
    setIsSubmitting(true);
    setError(null);
    try {
      await onSave({
        title: title.trim(),
        tag: tag.trim(),
        date,
        description: description.trim(),
        slides
      });
      resetModalState();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "N\xE3o foi poss\xEDvel publicar a campanha. Tente novamente."
      );
    } finally {
      setIsSubmitting(false);
    }
  };
  const isAnyOcrProcessing = slides.some((s) => s.ocrStatus === "processing");
  return /* @__PURE__ */ React10__namespace.createElement(framerMotion.AnimatePresence, null, isOpen && /* @__PURE__ */ React10__namespace.createElement(
    framerMotion.motion.div,
    {
      key: "campaign-upload-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "upload-campaign-modal-title",
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: 0.2 },
      onClick: handleClose,
      className: "campaign-modal-backdrop fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-sm"
    },
    /* @__PURE__ */ React10__namespace.createElement(
      framerMotion.motion.div,
      {
        ref: modalBoxRef,
        tabIndex: -1,
        initial: { opacity: 0, scale: 0.96, y: 12 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.96, y: 8 },
        transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
        onClick: (e) => e.stopPropagation(),
        className: `campaign-popup-box w-full ${step === "preview" ? "max-w-4xl" : "max-w-2xl"} max-h-[92vh] bg-white rounded-3xl border border-gray-200 shadow-2xl flex flex-col overflow-hidden transition-all`
      },
      /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-start justify-between gap-4 px-6 py-4 border-b border-gray-100 shrink-0" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col gap-1.5" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-wrap items-center gap-2" }, /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-xs font-bold uppercase tracking-wider text-cipa" }, "Nova Campanha / Cartaz do M\xEAs"), /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-xs text-gray-300" }, "\u2022"), /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center gap-1.5 text-[11px] font-bold" }, /* @__PURE__ */ React10__namespace.createElement(
        "span",
        {
          className: `px-2 py-0.5 rounded-full ${step === "form" ? "bg-cipa text-white" : "bg-gray-100 text-gray-600"}`
        },
        "1. Dados, fotos e OCR"
      ), /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-gray-400" }, "\u2192"), /* @__PURE__ */ React10__namespace.createElement(
        "span",
        {
          className: `px-2 py-0.5 rounded-full ${step === "preview" ? "bg-cipa text-white" : "bg-gray-100 text-gray-500"}`
        },
        "2. Pr\xE9-visualiza\xE7\xE3o obrigat\xF3ria"
      ))), /* @__PURE__ */ React10__namespace.createElement(
        "h2",
        {
          id: "upload-campaign-modal-title",
          className: "text-lg sm:text-xl font-bold text-gray-900"
        },
        step === "form" ? "Enviar fotos e dados da campanha" : "Confira como a campanha ser\xE1 exibida"
      )), /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: handleClose,
          "aria-label": "Fechar modal de upload",
          className: "p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors cursor-pointer shrink-0"
        },
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.X, { className: "w-5 h-5" })
      )),
      step === "form" ? /* @__PURE__ */ React10__namespace.createElement(
        "form",
        {
          onSubmit: handleGoToPreview,
          className: "flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-5"
        },
        error && /* @__PURE__ */ React10__namespace.createElement(
          "div",
          {
            role: "alert",
            className: "rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700"
          },
          error
        ),
        /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col gap-1.5" }, /* @__PURE__ */ React10__namespace.createElement(
          "label",
          {
            htmlFor: "campaign-title",
            className: "text-xs font-bold text-gray-800"
          },
          "T\xEDtulo da campanha ",
          /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-red-600" }, "*")
        ), /* @__PURE__ */ React10__namespace.createElement(
          "input",
          {
            id: "campaign-title",
            type: "text",
            value: title,
            onChange: (e) => setTitle(e.target.value),
            placeholder: "Ex.: Seguran\xE7a El\xE9trica \u2014 Preven\xE7\xE3o de Riscos El\xE9tricos",
            className: "w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 shadow-sm focus:border-cipa focus:outline-none focus:ring-2 focus:ring-cipa/30"
          }
        )),
        /* @__PURE__ */ React10__namespace.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col gap-1.5" }, /* @__PURE__ */ React10__namespace.createElement(
          "label",
          {
            htmlFor: "campaign-date",
            className: "text-xs font-bold text-gray-800 flex items-center gap-1.5"
          },
          /* @__PURE__ */ React10__namespace.createElement(
            lucideReact.Calendar,
            {
              className: "w-3.5 h-3.5 text-cipa",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ React10__namespace.createElement("span", null, "Data da campanha ", /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-red-600" }, "*"))
        ), /* @__PURE__ */ React10__namespace.createElement(
          "input",
          {
            id: "campaign-date",
            type: "date",
            value: date,
            onChange: (e) => setDate(e.target.value),
            className: "w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 shadow-sm focus:border-cipa focus:outline-none focus:ring-2 focus:ring-cipa/30"
          }
        )), /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col gap-1.5" }, /* @__PURE__ */ React10__namespace.createElement(
          "label",
          {
            htmlFor: "campaign-tag",
            className: "text-xs font-bold text-gray-800 flex items-center gap-1.5"
          },
          /* @__PURE__ */ React10__namespace.createElement(
            lucideReact.Tag,
            {
              className: "w-3.5 h-3.5 text-cipa",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ React10__namespace.createElement("span", null, "Categoria / Tag ", /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-red-600" }, "*"))
        ), /* @__PURE__ */ React10__namespace.createElement(
          "select",
          {
            id: "campaign-tag",
            value: tag,
            onChange: (e) => setTag(e.target.value),
            className: "w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 shadow-sm focus:border-cipa focus:outline-none focus:ring-2 focus:ring-cipa/30 cursor-pointer"
          },
          CIPA_SUGGESTED_TAGS.map((item) => /* @__PURE__ */ React10__namespace.createElement("option", { key: item, value: item }, item))
        ))),
        /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col gap-1.5" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-wrap items-center justify-between gap-2" }, /* @__PURE__ */ React10__namespace.createElement(
          "label",
          {
            htmlFor: "campaign-description",
            className: "text-xs font-bold text-gray-800"
          },
          "Descri\xE7\xE3o ",
          /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-red-600" }, "*")
        ), slides.some((s) => s.accessibleText.trim().length > 0) && /* @__PURE__ */ React10__namespace.createElement(
          "button",
          {
            type: "button",
            onClick: handleGenerateSummaryFromSlides,
            className: "inline-flex items-center gap-1.5 text-[11px] font-bold text-cipa bg-cipa/10 hover:bg-cipa/15 px-2.5 py-1 rounded-full transition-colors cursor-pointer"
          },
          /* @__PURE__ */ React10__namespace.createElement(lucideReact.Sparkles, { className: "w-3 h-3", "aria-hidden": "true" }),
          /* @__PURE__ */ React10__namespace.createElement("span", null, "Gerar resumo das imagens")
        )), /* @__PURE__ */ React10__namespace.createElement(
          "textarea",
          {
            id: "campaign-description",
            rows: 3,
            value: description,
            onChange: (e) => {
              const nextVal = e.target.value;
              setDescription(nextVal);
              setIsDescriptionManual(nextVal.trim().length > 0);
            },
            placeholder: isAnyOcrProcessing ? "Lendo os cartazes para gerar um resumo autom\xE1tico da descri\xE7\xE3o..." : "Descreva os principais objetivos e orienta\xE7\xF5es desta campanha (ou gere automaticamente a partir das imagens)...",
            className: "w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 shadow-sm focus:border-cipa focus:outline-none focus:ring-2 focus:ring-cipa/30 resize-y"
          }
        ), !isDescriptionManual && description.trim().length > 0 && /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-[11px] text-gray-500" }, "Resumo gerado automaticamente a partir do texto lido nas imagens \u2014 voc\xEA pode editar livremente acima.")),
        /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col gap-2" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-wrap items-center justify-between gap-2" }, /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-xs font-bold text-gray-800" }, "Fotos / Cartazes da campanha", " ", /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-red-600" }, "*")), /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-[11px] text-gray-500" }, slides.length, " ", slides.length === 1 ? "imagem selecionada" : "imagens selecionadas"), slides.length > 0 && /* @__PURE__ */ React10__namespace.createElement(
          "button",
          {
            type: "button",
            onClick: () => fileInputRef.current?.click(),
            className: "inline-flex items-center gap-1 text-[11px] font-bold text-cipa bg-cipa/10 hover:bg-cipa/15 px-2.5 py-1 rounded-full transition-colors cursor-pointer"
          },
          /* @__PURE__ */ React10__namespace.createElement(lucideReact.ImagePlus, { className: "w-3 h-3", "aria-hidden": "true" }),
          /* @__PURE__ */ React10__namespace.createElement("span", null, "Adicionar mais fotos")
        ))), /* @__PURE__ */ React10__namespace.createElement(
          "input",
          {
            ref: fileInputRef,
            type: "file",
            accept: "image/*",
            multiple: true,
            onChange: (e) => {
              appendFiles(e.target.files);
              e.target.value = "";
            },
            className: "hidden"
          }
        ), /* @__PURE__ */ React10__namespace.createElement(
          "button",
          {
            type: "button",
            onClick: () => fileInputRef.current?.click(),
            onDragOver: (e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsDraggingOver(true);
            },
            onDragLeave: (e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsDraggingOver(false);
            },
            onDrop: (e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsDraggingOver(false);
              appendFiles(e.dataTransfer.files);
            },
            className: `w-full flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed text-center cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cipa ${slides.length > 0 ? "p-4" : "p-6"} ${isDraggingOver ? "border-cipa bg-cipa/10" : "border-gray-300 bg-[#f5f5f7] hover:border-cipa/70"}`
          },
          /* @__PURE__ */ React10__namespace.createElement(
            lucideReact.ImagePlus,
            {
              className: "w-7 h-7 text-cipa",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-xs sm:text-sm font-bold text-gray-800" }, slides.length > 0 ? "Clique ou arraste mais imagens para adicionar \xE0 campanha" : "Clique para selecionar v\xE1rias imagens (Ctrl/Shift) ou arraste-as aqui"),
          /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-[11px] text-gray-500" }, "Voc\xEA pode adicionar quantos cartazes quiser (m\xE1x. 10 MB por arquivo). O OCR ler\xE1 os textos automaticamente.")
        ), slides.length > 0 && /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col gap-3 mt-2" }, /* @__PURE__ */ React10__namespace.createElement(framerMotion.AnimatePresence, { initial: false }, slides.map((slide, index) => /* @__PURE__ */ React10__namespace.createElement(
          CipaCampaignSlideItem,
          {
            key: slide.id,
            slide,
            index,
            totalSlides: slides.length,
            onFieldChange: handleSlideFieldChange,
            onMove: handleMoveSlide,
            onRemove: handleRemoveSlide,
            onReprocessOcr: (id, file, opts) => void runOcrForSlide(id, file, opts)
          }
        ))))),
        /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gray-100 mt-auto" }, /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-[11px] text-gray-500" }, isAnyOcrProcessing ? "Leitura OCR em andamento em segundo plano..." : "Revise os textos extra\xEDdos antes de avan\xE7ar."), /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-wrap items-center gap-2" }, /* @__PURE__ */ React10__namespace.createElement(
          "button",
          {
            type: "button",
            onClick: handleClose,
            className: "text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2.5 rounded-full transition-colors cursor-pointer"
          },
          "Cancelar"
        ), /* @__PURE__ */ React10__namespace.createElement(
          "button",
          {
            type: "submit",
            className: "inline-flex items-center gap-2 text-xs font-bold bg-cipa hover:bg-cipa-hover text-white px-5 py-2.5 rounded-full shadow-sm transition-colors cursor-pointer"
          },
          /* @__PURE__ */ React10__namespace.createElement(lucideReact.Eye, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
          /* @__PURE__ */ React10__namespace.createElement("span", null, "Visualizar antes de postar")
        )))
      ) : /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-4" }, error && /* @__PURE__ */ React10__namespace.createElement(
        "div",
        {
          role: "alert",
          className: "rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700"
        },
        error
      ), /* @__PURE__ */ React10__namespace.createElement(
        CipaCampaignPreview,
        {
          title,
          tag,
          date,
          description,
          slides,
          previewSlideIndex,
          onSelectSlide: setPreviewSlideIndex
        }
      ), /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gray-100 mt-auto" }, /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: () => setStep("form"),
          className: "inline-flex items-center gap-2 text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2.5 rounded-full transition-colors cursor-pointer"
        },
        /* @__PURE__ */ React10__namespace.createElement(lucideReact.ArrowLeft, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
        /* @__PURE__ */ React10__namespace.createElement("span", null, "Voltar e corrigir")
      ), /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-wrap items-center gap-2" }, /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: handleClose,
          className: "text-xs font-bold bg-white border border-gray-200 hover:bg-gray-100 text-gray-700 px-4 py-2.5 rounded-full transition-colors cursor-pointer"
        },
        "Cancelar"
      ), /* @__PURE__ */ React10__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: () => void handleApproveAndPublish(),
          disabled: isAnyOcrProcessing || isSubmitting,
          className: "inline-flex items-center gap-2 text-xs font-bold bg-cipa hover:bg-cipa-hover text-white px-5 py-2.5 rounded-full shadow-sm transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        },
        isSubmitting ? /* @__PURE__ */ React10__namespace.createElement(
          lucideReact.Loader2,
          {
            className: "w-4 h-4 animate-spin",
            "aria-hidden": "true"
          }
        ) : /* @__PURE__ */ React10__namespace.createElement(lucideReact.CheckCircle2, { className: "w-4 h-4", "aria-hidden": "true" }),
        /* @__PURE__ */ React10__namespace.createElement("span", null, isSubmitting ? "Publicando..." : "Aprovar e postar campanha")
      ))))
    )
  ));
}
var INTRANET_DEFAULT_NOTIFICATIONS = [
  {
    id: "notif-1",
    message: React10__namespace.createElement(
      "span",
      null,
      React10__namespace.createElement("strong", null, "Ingrid Jesus Costa e mais 4 pessoas"),
      " parabenizaram ",
      React10__namespace.createElement("strong", null, "Mieco Miyazato"),
      " pelo anivers\xE1rio."
    ),
    time: "h\xE1 20 min",
    read: false,
    dotColor: "pink"
  },
  {
    id: "notif-2",
    message: React10__namespace.createElement(
      "span",
      null,
      React10__namespace.createElement(
        "strong",
        null,
        "Novo comunicado oficial: Atualiza\xE7\xE3o cadastral obrigat\xF3ria."
      )
    ),
    time: "h\xE1 2h",
    read: false,
    dotColor: "blue"
  },
  {
    id: "notif-3",
    message: React10__namespace.createElement(
      "span",
      null,
      React10__namespace.createElement("strong", null, "Rog\xE9rio do N. Gon\xE7alves"),
      " comentou no seu post."
    ),
    time: "ontem",
    read: true,
    dotColor: "gray"
  },
  {
    id: "notif-4",
    message: React10__namespace.createElement(
      "span",
      null,
      React10__namespace.createElement(
        "strong",
        null,
        "Vaga interna aberta na Coordenadoria de Licenciamento."
      )
    ),
    time: "h\xE1 2 dias",
    read: true,
    dotColor: "gray"
  }
];
var INTRANET_THEME_OPTIONS = [
  { id: "light", label: "Claro" },
  { id: "dark", label: "Escuro" },
  { id: "system", label: "Sistema" }
];
var INTRANET_DEFAULT_USER = {
  name: "Voce",
  role: "Analista de Sistemas - TI",
  email: "voce@prefeitura.sp.gov.br",
  initials: "VV",
  avatarBg: "#f43f5e"
};
function getNotificationDotClass(dotColor = "gray", read = false) {
  if (read) {
    return "bg-slate-400";
  }
  switch (dotColor) {
    case "pink":
      return "bg-[#f43f5e]";
    case "blue":
      return "bg-[#0b3299]";
    case "green":
      return "bg-emerald-500";
    case "gray":
    default:
      return "bg-slate-400";
  }
}
function getIntranetHeaderContainerClass(className) {
  return cn(
    "w-full bg-white rounded-2xl border border-slate-200/90 shadow-xs px-4 py-2.5 sm:px-6 sm:py-3 transition-all",
    className
  );
}
function getIntranetDropdownMenuClass(extraClass) {
  return cn(
    "absolute right-0 top-full mt-2.5 z-50 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-150 origin-top-right",
    extraClass
  );
}
function useIntranetHeaderState({
  defaultOpenDropdown = null,
  notifications: initialNotifications = INTRANET_DEFAULT_NOTIFICATIONS,
  onNotificationReadChange,
  onMarkAllAsRead,
  defaultTheme = "light",
  onThemeChange
} = {}) {
  const [activeDropdown, setActiveDropdown] = React10__namespace.useState(
    defaultOpenDropdown
  );
  const [notificationsList, setNotificationsList] = React10__namespace.useState(
    initialNotifications
  );
  const [currentTheme, setCurrentTheme] = React10__namespace.useState(defaultTheme);
  const [searchQuery, setSearchQuery] = React10__namespace.useState("");
  React10__namespace.useEffect(() => {
    setActiveDropdown(defaultOpenDropdown);
  }, [defaultOpenDropdown]);
  React10__namespace.useEffect(() => {
    setNotificationsList(initialNotifications);
  }, [initialNotifications]);
  const containerRef = React10__namespace.useRef(null);
  const toggleDropdown = React10__namespace.useCallback(
    (type) => {
      setActiveDropdown((prev) => prev === type ? null : type);
    },
    []
  );
  const closeDropdown = React10__namespace.useCallback(() => {
    setActiveDropdown(null);
  }, []);
  React10__namespace.useEffect(() => {
    if (!activeDropdown) return;
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        closeDropdown();
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        const currentType = activeDropdown;
        closeDropdown();
        if (currentType === "notifications") {
          document.getElementById("intranet-notifications-trigger")?.focus();
        } else if (currentType === "theme") {
          document.getElementById("intranet-theme-trigger")?.focus();
        } else if (currentType === "profile") {
          document.getElementById("intranet-user-trigger")?.focus();
        }
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeDropdown, closeDropdown]);
  const unreadCount = React10__namespace.useMemo(() => {
    return notificationsList.filter((n) => !n.read).length;
  }, [notificationsList]);
  const handleMarkAllAsRead = React10__namespace.useCallback(() => {
    setNotificationsList(
      (prev) => prev.map((n) => ({ ...n, read: true }))
    );
    onMarkAllAsRead?.();
  }, [onMarkAllAsRead]);
  const handleNotificationClick = React10__namespace.useCallback(
    (item) => {
      if (!item.read) {
        setNotificationsList(
          (prev) => prev.map((n) => n.id === item.id ? { ...n, read: true } : n)
        );
        onNotificationReadChange?.(item.id, true);
      }
      item.onClick?.();
    },
    [onNotificationReadChange]
  );
  const handleSelectTheme = React10__namespace.useCallback(
    (themeId) => {
      setCurrentTheme(themeId);
      onThemeChange?.(themeId);
      closeDropdown();
    },
    [onThemeChange, closeDropdown]
  );
  return {
    containerRef,
    activeDropdown,
    setActiveDropdown,
    toggleDropdown,
    closeDropdown,
    notificationsList,
    unreadCount,
    handleMarkAllAsRead,
    handleNotificationClick,
    currentTheme,
    handleSelectTheme,
    searchQuery,
    setSearchQuery
  };
}

// src/components/intranet/IntranetHeader.tsx
var INTRANET_DEFAULT_USER_MENU_ITEMS = [
  {
    id: "profile",
    label: "Meu perfil",
    icon: /* @__PURE__ */ React10__namespace.createElement(lucideReact.User, { className: "w-4 h-4" })
  }
];
var IntranetHeader = React10__namespace.forwardRef(
  ({
    logo,
    title = "SMUL Intranet",
    subtitle = "Urbanismo e Licenciamento",
    searchPlaceholder = "Buscar pessoas, comunicados, posts...",
    searchValue,
    onSearchChange,
    onSearchSubmit,
    notifications = INTRANET_DEFAULT_NOTIFICATIONS,
    unreadCount: explicitUnreadCount,
    onMarkAllAsRead,
    onNotificationClick,
    theme = "light",
    themeOptions = INTRANET_THEME_OPTIONS,
    onThemeChange,
    user = INTRANET_DEFAULT_USER,
    userMenuItems = INTRANET_DEFAULT_USER_MENU_ITEMS,
    defaultOpenDropdown = null,
    onDropdownChange,
    hideSearch = false,
    className,
    style,
    ...props
  }, ref) => {
    const {
      containerRef,
      activeDropdown,
      toggleDropdown,
      closeDropdown,
      notificationsList,
      unreadCount: calculatedUnreadCount,
      handleMarkAllAsRead,
      handleNotificationClick,
      currentTheme,
      handleSelectTheme,
      searchQuery,
      setSearchQuery
    } = useIntranetHeaderState({
      defaultOpenDropdown,
      notifications,
      onMarkAllAsRead,
      defaultTheme: theme,
      onThemeChange
    });
    React10__namespace.useEffect(() => {
      onDropdownChange?.(activeDropdown);
    }, [activeDropdown, onDropdownChange]);
    const activeUnreadCount = explicitUnreadCount !== void 0 ? explicitUnreadCount : calculatedUnreadCount;
    const currentSearchValue = searchValue !== void 0 ? searchValue : searchQuery;
    const handleInputChange = (e) => {
      const val = e.target.value;
      if (searchValue === void 0) {
        setSearchQuery(val);
      }
      onSearchChange?.(val);
    };
    const handleFormSubmit = (e) => {
      e.preventDefault();
      onSearchSubmit?.(currentSearchValue);
    };
    return /* @__PURE__ */ React10__namespace.createElement("header", { ref, role: "banner", className: getIntranetHeaderContainerClass(className), style, ...props }, /* @__PURE__ */ React10__namespace.createElement("div", { ref: containerRef, className: "w-full flex items-center justify-between gap-3 sm:gap-4 relative" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center gap-2.5 sm:gap-3 shrink-0" }, logo ? logo : /* @__PURE__ */ React10__namespace.createElement("div", { className: "w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#0b3299] flex items-center justify-center shrink-0 shadow-2xs select-none", "aria-hidden": "true" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "w-4 h-4 rounded-sm bg-white/20 border border-white/40" })), /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex flex-col" }, /* @__PURE__ */ React10__namespace.createElement("span", { className: "font-bold text-sm sm:text-base text-[#0b3299] leading-snug" }, title), /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-[11px] sm:text-xs text-slate-500 font-normal leading-tight" }, subtitle))), !hideSearch && /* @__PURE__ */ React10__namespace.createElement("form", { role: "search", "aria-label": "Busca na Intranet", onSubmit: handleFormSubmit, className: "grow max-w-xs md:max-w-md lg:max-w-lg hidden sm:flex items-center" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "w-full flex items-center gap-2.5 px-3.5 py-1.5 sm:py-2  hover:bg-slate-100/70  rounded-full focus-within:border-[#0b3299] focus-within:ring-2 focus-within:ring-[#0b3299]/15 transition-all" }, /* @__PURE__ */ React10__namespace.createElement(lucideReact.Search, { className: "w-4 h-4 text-slate-400 shrink-0", "aria-hidden": "true" }), /* @__PURE__ */ React10__namespace.createElement(
      "input",
      {
        id: "intranet-search-input",
        type: "search",
        value: currentSearchValue,
        onChange: handleInputChange,
        placeholder: searchPlaceholder,
        "aria-label": searchPlaceholder || "Buscar pessoas, comunicados, posts...",
        className: "w-full bg-transparent text-xs sm:text-sm text-slate-800 outline-none"
      }
    ))), /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center gap-1.5 sm:gap-2 shrink-0" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "relative" }, /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        type: "button",
        id: "intranet-notifications-trigger",
        onClick: () => toggleDropdown("notifications"),
        "aria-expanded": activeDropdown === "notifications",
        "aria-haspopup": "dialog",
        "aria-label": `Notifica\xE7\xF5es (${activeUnreadCount} n\xE3o lidas)`,
        className: "relative w-9 h-9 flex items-center justify-center rounded-xl hover:bg-slate-100 text-[#0b3299] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299]"
      },
      /* @__PURE__ */ React10__namespace.createElement(lucideReact.Bell, { className: "w-5 h-5 stroke-[1.75]" }),
      activeUnreadCount > 0 && /* @__PURE__ */ React10__namespace.createElement("span", { className: "absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold rounded-full h-4 min-w-4 px-1 flex items-center justify-center ring-2 ring-white" }, activeUnreadCount)
    ), activeDropdown === "notifications" && /* @__PURE__ */ React10__namespace.createElement("div", { role: "region", "aria-label": "Painel de Notifica\xE7\xF5es", className: getIntranetDropdownMenuClass("w-[320px] sm:w-90 p-0") }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-white" }, /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-sm font-bold text-slate-900" }, "Notifica\xE7\xF5es"), /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        type: "button",
        onClick: handleMarkAllAsRead,
        "aria-label": "Marcar todas as notifica\xE7\xF5es como lidas",
        className: "text-xs font-semibold text-[#0b3299] hover:text-blue-800 hover:underline transition-colors cursor-pointer rounded px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299]"
      },
      "Marcar como lidas"
    )), /* @__PURE__ */ React10__namespace.createElement("div", { className: "divide-y divide-slate-100 max-h-90 overflow-y-auto bg-white" }, notificationsList.length === 0 ? /* @__PURE__ */ React10__namespace.createElement("div", { className: "p-6 text-center text-xs text-slate-400" }, "Nenhuma notifica\xE7\xE3o no momento.") : notificationsList.map((notif) => /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        key: notif.id,
        type: "button",
        onClick: () => {
          handleNotificationClick(notif);
          onNotificationClick?.(notif);
        },
        className: "w-full flex items-start gap-3 px-4 py-3 hover:bg-slate-50/90 transition-colors cursor-pointer text-left select-none outline-none focus-visible:bg-slate-50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0b3299]"
      },
      /* @__PURE__ */ React10__namespace.createElement("span", { className: `w-2 h-2 rounded-full shrink-0 mt-1.5 ${getNotificationDotClass(notif.dotColor, notif.read)}`, "aria-hidden": "true" }),
      /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React10__namespace.createElement("span", { className: "sr-only" }, notif.read ? "Notifica\xE7\xE3o lida: " : "Nova notifica\xE7\xE3o: "), /* @__PURE__ */ React10__namespace.createElement("div", { className: "text-xs text-slate-800 leading-snug font-normal" }, notif.message), /* @__PURE__ */ React10__namespace.createElement("span", { className: "block text-[11px] text-slate-400 mt-1" }, notif.time))
    ))))), /* @__PURE__ */ React10__namespace.createElement("div", { className: "relative" }, /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        type: "button",
        id: "intranet-theme-trigger",
        onClick: () => toggleDropdown("theme"),
        "aria-expanded": activeDropdown === "theme",
        "aria-haspopup": "menu",
        "aria-label": "Selecionar tema visual",
        className: "w-9 h-9 flex items-center justify-center rounded-xl hover:bg-slate-100 text-[#0b3299] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299]"
      },
      /* @__PURE__ */ React10__namespace.createElement(lucideReact.Sun, { className: "w-5 h-5 stroke-[1.75]" })
    ), activeDropdown === "theme" && /* @__PURE__ */ React10__namespace.createElement("div", { role: "menu", "aria-labelledby": "intranet-theme-trigger", className: getIntranetDropdownMenuClass("w-35 p-1.5") }, themeOptions.map((opt) => /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        key: opt.id,
        type: "button",
        role: "menuitem",
        onClick: () => handleSelectTheme(opt.id),
        className: `w-full text-left px-3 py-2 text-sm rounded-xl transition-colors cursor-pointer flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299] focus-visible:ring-inset ${currentTheme === opt.id ? "bg-[#0b3299]/10 text-[#0b3299] font-medium" : "text-slate-800 hover:bg-slate-50"}`
      },
      /* @__PURE__ */ React10__namespace.createElement("span", null, opt.label),
      currentTheme === opt.id && /* @__PURE__ */ React10__namespace.createElement("span", { className: "w-1.5 h-1.5 rounded-full bg-[#0b3299]" })
    )))), /* @__PURE__ */ React10__namespace.createElement("div", { className: "relative" }, /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        type: "button",
        id: "intranet-user-trigger",
        onClick: () => toggleDropdown("profile"),
        "aria-expanded": activeDropdown === "profile",
        "aria-haspopup": "menu",
        "aria-label": `Menu de usu\xE1rio: ${user.name}`,
        className: "flex items-center gap-2.5 p-1 sm:p-1.5 sm:pr-2 rounded-xl hover:bg-slate-100/80 cursor-pointer transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299]"
      },
      /* @__PURE__ */ React10__namespace.createElement(
        "div",
        {
          className: "w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-xs shrink-0 shadow-2xs select-none",
          style: { backgroundColor: user.avatarBg || "#f43f5e" }
        },
        user.initials || "VV"
      ),
      /* @__PURE__ */ React10__namespace.createElement("div", { className: "hidden md:block text-left min-w-0" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "font-semibold text-xs text-slate-900 leading-tight" }, user.name), /* @__PURE__ */ React10__namespace.createElement("div", { className: "text-[11px] text-slate-500 leading-tight mt-0.5" }, user.role)),
      /* @__PURE__ */ React10__namespace.createElement(lucideReact.ChevronsUpDown, { className: "w-3.5 h-3.5 text-slate-400 ml-0.5 shrink-0" })
    ), activeDropdown === "profile" && /* @__PURE__ */ React10__namespace.createElement("div", { role: "menu", "aria-labelledby": "intranet-user-trigger", className: getIntranetDropdownMenuClass("w-65 p-0") }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center gap-3 p-3.5 border-b border-slate-100 bg-white" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-2xs", style: { backgroundColor: user.avatarBg || "#f43f5e" } }, user.initials || "VV"), /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "font-semibold text-sm text-slate-900 leading-tight" }, user.name), /* @__PURE__ */ React10__namespace.createElement("div", { className: "text-xs text-slate-500 truncate leading-tight mt-0.5" }, user.email))), /* @__PURE__ */ React10__namespace.createElement("div", { className: "p-1.5 bg-white" }, userMenuItems.map((item) => /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        key: item.id,
        type: "button",
        role: "menuitem",
        onClick: () => {
          item.onClick?.();
          closeDropdown();
        },
        className: `w-full flex items-center gap-2.5 px-3 py-2 text-sm rounded-xl transition-colors cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299] focus-visible:ring-inset ${item.danger ? "text-rose-600 hover:bg-rose-50" : "text-slate-700 hover:bg-slate-50"}`
      },
      item.icon && /* @__PURE__ */ React10__namespace.createElement("span", { className: "shrink-0 text-slate-500", "aria-hidden": "true" }, item.icon),
      /* @__PURE__ */ React10__namespace.createElement("span", null, item.label)
    ))))))));
  }
);
IntranetHeader.displayName = "IntranetHeader";
var INTRANET_DEFAULT_SIDEBAR_ITEMS = [
  {
    id: "inicio",
    label: "Inicio",
    icon: React10__namespace.createElement(lucideReact.Home, { className: "w-4 h-4 shrink-0" }),
    href: "#"
  },
  {
    id: "aniversarios",
    label: "Anivers\xE1rios",
    icon: React10__namespace.createElement(lucideReact.CalendarDays, { className: "w-4 h-4 shrink-0" }),
    href: "#"
  },
  {
    id: "comunicados",
    label: "Comunicados",
    icon: React10__namespace.createElement(lucideReact.Megaphone, { className: "w-4 h-4 shrink-0" }),
    href: "#"
  },
  {
    id: "diretorio",
    label: "Diret\xF3rio",
    icon: React10__namespace.createElement(lucideReact.Contact, { className: "w-4 h-4 shrink-0" }),
    href: "#"
  },
  {
    id: "eventos",
    label: "Eventos",
    icon: React10__namespace.createElement(lucideReact.Newspaper, { className: "w-4 h-4 shrink-0" }),
    href: "#"
  },
  {
    id: "perfil",
    label: "Meu perfil",
    icon: React10__namespace.createElement(lucideReact.User, { className: "w-4 h-4 shrink-0" }),
    href: "#"
  }
];
function getIntranetSidebarContainerClass(className) {
  return cn(
    "w-64 sm:w-72 bg-white rounded-2xl border border-slate-200/90 shadow-xs p-4 sm:p-5 flex flex-col justify-between select-none transition-all",
    className
  );
}
function getIntranetSidebarItemClass(isActive, disabled) {
  if (disabled) {
    return "flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-300 cursor-not-allowed opacity-60 pointer-events-none";
  }
  if (isActive) {
    return "flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#0b3299] bg-[#f0f4ff] shadow-2xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299] focus-visible:ring-offset-2";
  }
  return "flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 active:scale-[0.99] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299] focus-visible:ring-offset-2";
}
function getIntranetSupportCardClass(className) {
  return cn(
    "mt-6 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs flex flex-col transition-all",
    className
  );
}
function useIntranetSidebarState({
  activeItemId: controlledActiveId,
  defaultActiveItemId = "inicio",
  onItemSelect
}) {
  const [internalActiveId, setInternalActiveId] = React10__namespace.useState(defaultActiveItemId);
  const isControlled = controlledActiveId !== void 0;
  const currentActiveId = isControlled ? controlledActiveId : internalActiveId;
  const handleItemClick = (item, e) => {
    if (item.disabled) {
      e.preventDefault();
      return;
    }
    if (!isControlled) {
      setInternalActiveId(item.id);
    }
    if (onItemSelect) {
      onItemSelect(item);
    }
  };
  return {
    currentActiveId,
    handleItemClick
  };
}

// src/components/intranet/IntranetSidebar.tsx
var IntranetSidebar = React10__namespace.forwardRef(
  ({
    className,
    items = INTRANET_DEFAULT_SIDEBAR_ITEMS,
    activeItemId: controlledActiveId,
    defaultActiveItemId = "inicio",
    onItemSelect,
    sectionTitle = "NAVEGACAO",
    showSupportCard = true,
    supportTitle = "Suporte tecnico",
    supportDescription1 = "Precisa de ajuda com sistemas ou equipamentos?",
    supportDescription2 = "Abra um chamado para receber atendimento da equipe responsavel.",
    supportButtonText = "Abrir chamado",
    supportIcon,
    onSupportClick,
    ...props
  }, ref) => {
    const { currentActiveId, handleItemClick } = useIntranetSidebarState({
      activeItemId: controlledActiveId,
      defaultActiveItemId,
      onItemSelect
    });
    return /* @__PURE__ */ React10__namespace.createElement(
      "aside",
      {
        ref,
        "aria-label": "Barra lateral da Intranet",
        className: getIntranetSidebarContainerClass(className),
        ...props
      },
      /* @__PURE__ */ React10__namespace.createElement("nav", { "aria-label": "Menu principal da Intranet" }, sectionTitle && /* @__PURE__ */ React10__namespace.createElement("h2", { className: "text-xs font-semibold uppercase tracking-wider text-slate-800 mb-3 px-1" }, sectionTitle), /* @__PURE__ */ React10__namespace.createElement("ul", { className: "space-y-1" }, items.map((item) => {
        const isActive = item.id === currentActiveId;
        return /* @__PURE__ */ React10__namespace.createElement("li", { key: item.id }, /* @__PURE__ */ React10__namespace.createElement(
          "a",
          {
            href: item.href || "#",
            onClick: (e) => handleItemClick(item, e),
            tabIndex: item.disabled ? -1 : void 0,
            "aria-current": isActive ? "page" : void 0,
            "aria-disabled": item.disabled ? "true" : void 0,
            className: getIntranetSidebarItemClass(isActive, item.disabled)
          },
          item.icon && /* @__PURE__ */ React10__namespace.createElement(
            "span",
            {
              className: cn(
                "w-4 h-4 shrink-0 transition-colors",
                isActive ? "text-[#0b3299]" : "text-slate-700"
              ),
              "aria-hidden": "true"
            },
            item.icon
          ),
          /* @__PURE__ */ React10__namespace.createElement("span", { className: "flex-1 truncate" }, item.label),
          item.badge !== void 0 && /* @__PURE__ */ React10__namespace.createElement(
            "span",
            {
              className: cn(
                "ml-auto text-xs font-semibold px-2 py-0.5 rounded-full shrink-0",
                isActive ? "bg-[#0b3299]/10 text-[#0b3299]" : "bg-slate-100 text-slate-600"
              )
            },
            item.badge
          )
        ));
      }))),
      showSupportCard && /* @__PURE__ */ React10__namespace.createElement("section", { "aria-label": supportTitle, className: getIntranetSupportCardClass() }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center gap-2 mb-2" }, supportIcon ?? /* @__PURE__ */ React10__namespace.createElement(lucideReact.LifeBuoy, { className: "w-4 h-4 text-[#0b3299] shrink-0", "aria-hidden": "true" }), /* @__PURE__ */ React10__namespace.createElement("h3", { className: "text-sm font-semibold text-slate-900 leading-none" }, supportTitle)), supportDescription1 && /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-xs text-slate-500 leading-relaxed font-normal" }, supportDescription1), supportDescription2 && /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-xs text-slate-500 leading-relaxed font-normal mt-3 mb-4" }, supportDescription2), /* @__PURE__ */ React10__namespace.createElement(
        Button,
        {
          theme: "intranet",
          variant: "primary",
          rounded: "lg",
          className: "w-full text-sm font-medium py-2.5 shadow-2xs",
          "aria-label": `${supportButtonText}: ${supportTitle}`,
          onClick: onSupportClick
        },
        supportButtonText
      ))
    );
  }
);
IntranetSidebar.displayName = "IntranetSidebar";
var INTRANET_DEFAULT_CURRENT_USER = {
  name: "Vinicius Vieira",
  initials: "VV",
  avatarColor: "#e11d48"
};
var INTRANET_DEFAULT_POST_COMMENTS = [
  {
    id: "comment-1",
    authorName: "Sandra Maria Coelho Cruz",
    authorInitials: "SC",
    authorColor: "#7c3aed",
    content: "Feito! Muito importante essa atualizacao.",
    createdAt: "ha 45min"
  }
];
var INTRANET_SAMPLE_POST = {
  author: {
    name: "Coordenadoria de Comunicacao",
    initials: "CC",
    avatarColor: "#1e3a8a",
    subtitle: "Comunicacao SMUL - ha 1h",
    tag: "comunicado"
  },
  content: "Ja conferiu se o seu cadastro esta atualizado? Atualize seus dados de contato no portal do servidor para mantermos uma comunicacao assertiva. E simples e rapido!",
  image: "/intranet_post_banner.jpg",
  imageAlt: "O novo site da INTRANET est\xE1 no ar!",
  likesCount: 34,
  comments: INTRANET_DEFAULT_POST_COMMENTS
};
function resolveIntranetPostAuthor({
  author,
  authorName,
  authorSubtitle,
  authorTag,
  authorInitials,
  authorColor,
  authorAvatar
}) {
  const effectiveAuthorName = authorName || author?.name || "Coordenadoria de Comunica\xE7\xE3o";
  const effectiveAuthorSubtitle = authorSubtitle || author?.subtitle || "Comunica\xE7\xE3o SMUL - h\xE1 1h";
  const effectiveAuthorTag = authorTag || author?.tag || "comunicado";
  const effectiveAuthorInitials = authorInitials || author?.initials || getIntranetInitials(effectiveAuthorName);
  const effectiveAuthorColor = authorColor || author?.avatarColor || getIntranetAvatarColor(effectiveAuthorName);
  const effectiveAuthorAvatar = authorAvatar || author?.avatarSrc;
  return {
    effectiveAuthorName,
    effectiveAuthorSubtitle,
    effectiveAuthorTag,
    effectiveAuthorInitials,
    effectiveAuthorColor,
    effectiveAuthorAvatar
  };
}
function useIntranetPostState({
  controlledLikesCount,
  controlledIsLiked,
  onLikeToggle,
  comments = INTRANET_DEFAULT_POST_COMMENTS,
  onCommentSubmit,
  currentUser = INTRANET_DEFAULT_CURRENT_USER,
  onShare
}) {
  const [internalIsLiked, setInternalIsLiked] = React10__namespace.useState(controlledIsLiked ?? false);
  const [internalLikesCount, setInternalLikesCount] = React10__namespace.useState(
    controlledLikesCount ?? INTRANET_SAMPLE_POST.likesCount
  );
  React10__namespace.useEffect(() => {
    if (controlledIsLiked !== void 0) {
      setInternalIsLiked(controlledIsLiked);
    }
  }, [controlledIsLiked]);
  React10__namespace.useEffect(() => {
    if (controlledLikesCount !== void 0) {
      setInternalLikesCount(controlledLikesCount);
    }
  }, [controlledLikesCount]);
  const isLiked = controlledIsLiked !== void 0 ? controlledIsLiked : internalIsLiked;
  const likes = controlledLikesCount !== void 0 ? controlledLikesCount : internalLikesCount;
  const handleLikeClick = () => {
    const nextLiked = !isLiked;
    const nextCount = nextLiked ? likes + 1 : Math.max(0, likes - 1);
    if (controlledIsLiked === void 0) {
      setInternalIsLiked(nextLiked);
    }
    if (controlledLikesCount === void 0) {
      setInternalLikesCount(nextCount);
    }
    onLikeToggle?.(nextLiked, nextCount);
  };
  const [internalComments, setInternalComments] = React10__namespace.useState(comments);
  const [commentText, setCommentText] = React10__namespace.useState("");
  const [copiedShare, setCopiedShare] = React10__namespace.useState(false);
  const [feedbackMessage, setFeedbackMessage] = React10__namespace.useState("");
  const commentInputRef = React10__namespace.useRef(null);
  React10__namespace.useEffect(() => {
    setInternalComments(comments);
  }, [comments]);
  const commentsList = internalComments;
  const handleCommentSubmit = (e) => {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) return;
    const newComment = {
      id: `comment-${Date.now()}`,
      authorName: currentUser.name,
      authorInitials: currentUser.initials || getIntranetInitials(currentUser.name),
      authorAvatar: currentUser.avatarSrc,
      authorColor: currentUser.avatarColor || getIntranetAvatarColor(currentUser.name),
      content: trimmed,
      createdAt: "Agora"
    };
    setInternalComments((prev) => [...prev, newComment]);
    setCommentText("");
    setFeedbackMessage("Coment\xE1rio publicado com sucesso.");
    setTimeout(() => setFeedbackMessage(""), 3e3);
    onCommentSubmit?.(newComment);
  };
  const handleShareClick = () => {
    if (onShare) {
      onShare();
      return;
    }
    if (typeof window !== "undefined" && navigator?.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setFeedbackMessage("Link copiado para a \xE1rea de transfer\xEAncia.");
      setTimeout(() => {
        setCopiedShare(false);
        setFeedbackMessage("");
      }, 2e3);
    }
  };
  return {
    isLiked,
    likes,
    handleLikeClick,
    commentsList,
    commentText,
    setCommentText,
    copiedShare,
    feedbackMessage,
    commentInputRef,
    handleCommentSubmit,
    handleShareClick
  };
}
function resolveCommentAuthor(comment) {
  const initial = comment.authorInitials || getIntranetInitials(comment.authorName);
  const color = comment.authorColor || getIntranetAvatarColor(comment.authorName);
  return { initial, color };
}
function resolveCurrentUserAvatar(currentUser) {
  const initial = currentUser.initials || getIntranetInitials(currentUser.name);
  const color = currentUser.avatarColor || getIntranetAvatarColor(currentUser.name);
  return { initial, color };
}

// src/components/intranet/IntranetPost.tsx
var IntranetPost = React10__namespace.forwardRef(
  ({
    className,
    author = INTRANET_SAMPLE_POST.author,
    authorName,
    authorSubtitle,
    authorTag,
    authorInitials,
    authorColor,
    authorAvatar,
    content = INTRANET_SAMPLE_POST.content,
    image = INTRANET_SAMPLE_POST.image,
    imageAlt = INTRANET_SAMPLE_POST.imageAlt,
    likesCount: controlledLikesCount,
    isLiked: controlledIsLiked,
    onLikeToggle,
    comments = INTRANET_DEFAULT_POST_COMMENTS,
    onCommentSubmit,
    currentUser = INTRANET_DEFAULT_CURRENT_USER,
    commentPlaceholder = "Escreva um comentario...",
    onShare,
    showComments = true,
    children,
    ...props
  }, ref) => {
    const {
      effectiveAuthorName,
      effectiveAuthorSubtitle,
      effectiveAuthorTag,
      effectiveAuthorInitials,
      effectiveAuthorColor,
      effectiveAuthorAvatar
    } = resolveIntranetPostAuthor({
      author,
      authorName,
      authorSubtitle,
      authorTag,
      authorInitials,
      authorColor,
      authorAvatar
    });
    const {
      isLiked,
      likes,
      handleLikeClick,
      commentsList,
      commentText,
      setCommentText,
      copiedShare,
      feedbackMessage,
      commentInputRef,
      handleCommentSubmit,
      handleShareClick
    } = useIntranetPostState({
      controlledLikesCount,
      controlledIsLiked,
      onLikeToggle,
      comments,
      onCommentSubmit,
      currentUser,
      onShare
    });
    return /* @__PURE__ */ React10__namespace.createElement("article", { ref, className: cn("w-full max-w-2xl bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-5 sm:p-6 transition-all duration-200 text-left", className), ...props }, feedbackMessage && /* @__PURE__ */ React10__namespace.createElement("div", { role: "status", "aria-live": "polite", className: "sr-only" }, feedbackMessage), /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center gap-3" }, /* @__PURE__ */ React10__namespace.createElement(
      "div",
      {
        className: "w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-2xs select-none overflow-hidden",
        style: {
          backgroundColor: effectiveAuthorAvatar ? "transparent" : effectiveAuthorColor
        },
        "aria-hidden": "true"
      },
      effectiveAuthorAvatar ? (
        // eslint-disable-next-line @next/next/no-img-element
        /* @__PURE__ */ React10__namespace.createElement("img", { src: effectiveAuthorAvatar, alt: effectiveAuthorName, className: "w-full h-full object-cover" })
      ) : /* @__PURE__ */ React10__namespace.createElement("span", null, effectiveAuthorInitials)
    ), /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center gap-2 flex-wrap" }, /* @__PURE__ */ React10__namespace.createElement("h3", { className: "text-sm sm:text-base font-bold text-slate-900 leading-snug truncate" }, effectiveAuthorName), effectiveAuthorTag && /* @__PURE__ */ React10__namespace.createElement("span", { className: "inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-blue-50 text-blue-700 border border-blue-200/60 leading-none" }, effectiveAuthorTag)), effectiveAuthorSubtitle && /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-xs text-slate-500 font-normal mt-0.5 leading-tight" }, effectiveAuthorSubtitle))), content && /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-sm text-slate-800 leading-relaxed mt-4 font-normal wrap-break-word" }, content), image && /* @__PURE__ */ React10__namespace.createElement("div", { className: "mt-4 rounded-xl sm:rounded-2xl overflow-hidden border border-slate-100 shadow-2xs bg-slate-50" }, /* @__PURE__ */ React10__namespace.createElement("img", { src: image, alt: imageAlt || "Imagem da publica\xE7\xE3o", className: "w-full h-auto object-cover max-h-105 transition-transform duration-300 hover:scale-[1.01]", loading: "lazy" })), children, /* @__PURE__ */ React10__namespace.createElement("div", { className: "mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm text-slate-700" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center gap-4 sm:gap-6" }, /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        type: "button",
        onClick: handleLikeClick,
        "aria-pressed": isLiked,
        "aria-label": `${isLiked ? "Descurtir" : "Curtir"} publica\xE7\xE3o. Atualmente com ${likes} ${likes === 1 ? "curtida" : "curtidas"}.`,
        className: cn(
          "group flex items-center gap-1.5 font-medium transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299] rounded-md px-1.5 py-1 -ml-1.5 select-none",
          isLiked ? "text-rose-600 font-semibold" : "text-slate-700 hover:text-rose-600"
        )
      },
      /* @__PURE__ */ React10__namespace.createElement(lucideReact.Heart, { className: cn("w-4 h-4 transition-transform duration-200 group-hover:scale-110", isLiked ? "text-rose-600 fill-rose-600 scale-105" : "text-slate-700"), "aria-hidden": "true" }),
      /* @__PURE__ */ React10__namespace.createElement("span", null, likes, " ", likes === 1 ? "curtida" : "curtidas")
    ), /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        type: "button",
        onClick: () => commentInputRef.current?.focus(),
        "aria-label": `Coment\xE1rios da publica\xE7\xE3o. Total de ${commentsList.length} coment\xE1rios.`,
        className: "group flex items-center gap-1.5 font-medium text-slate-700 hover:text-[#0b3299] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299] rounded-md px-1.5 py-1 select-none"
      },
      /* @__PURE__ */ React10__namespace.createElement(lucideReact.MessageCircle, { className: "w-4 h-4 transition-transform duration-200 group-hover:scale-110 text-slate-700 group-hover:text-[#0b3299]", "aria-hidden": "true" }),
      /* @__PURE__ */ React10__namespace.createElement("span", null, commentsList.length, " ", commentsList.length === 1 ? "comentario" : "comentarios")
    )), /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        type: "button",
        onClick: handleShareClick,
        "aria-label": "Compartilhar publica\xE7\xE3o",
        className: "group flex items-center gap-1.5 font-medium text-slate-700 hover:text-[#0b3299] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299] rounded-md px-1.5 py-1 select-none"
      },
      copiedShare ? /* @__PURE__ */ React10__namespace.createElement(React10__namespace.Fragment, null, /* @__PURE__ */ React10__namespace.createElement(lucideReact.Check, { className: "w-4 h-4 text-emerald-600", "aria-hidden": "true" }), /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-emerald-600 font-semibold" }, "Copiado!")) : /* @__PURE__ */ React10__namespace.createElement(React10__namespace.Fragment, null, /* @__PURE__ */ React10__namespace.createElement(lucideReact.Share2, { className: "w-4 h-4 transition-transform duration-200 group-hover:scale-110 text-slate-700 group-hover:text-[#0b3299]", "aria-hidden": "true" }), /* @__PURE__ */ React10__namespace.createElement("span", null, "Compartilhar"))
    )), showComments && /* @__PURE__ */ React10__namespace.createElement("div", { className: "mt-4 pt-4 border-t border-slate-100 space-y-3" }, commentsList.length > 0 && /* @__PURE__ */ React10__namespace.createElement("ul", { className: "space-y-3" }, commentsList.map((comment) => {
      const { initial, color } = resolveCommentAuthor(comment);
      return /* @__PURE__ */ React10__namespace.createElement("li", { key: comment.id, className: "flex items-start gap-2.5 group" }, /* @__PURE__ */ React10__namespace.createElement(
        "div",
        {
          className: "w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-2xs select-none overflow-hidden mt-0.5",
          style: {
            backgroundColor: comment.authorAvatar ? "transparent" : color
          },
          "aria-hidden": "true"
        },
        comment.authorAvatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          /* @__PURE__ */ React10__namespace.createElement("img", { src: comment.authorAvatar, alt: comment.authorName, className: "w-full h-full object-cover" })
        ) : /* @__PURE__ */ React10__namespace.createElement("span", null, initial)
      ), /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex-1 bg-slate-100/70 hover:bg-slate-100 px-3.5 py-2.5 rounded-2xl max-w-[92%] transition-colors" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center justify-between gap-2" }, /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-xs sm:text-sm font-bold text-slate-900 leading-tight" }, comment.authorName), comment.createdAt && /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-[11px] text-slate-400 font-normal leading-none shrink-0" }, comment.createdAt)), /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-xs sm:text-sm text-slate-700 font-normal leading-relaxed mt-1 wrap-break-word" }, comment.content)));
    })), /* @__PURE__ */ React10__namespace.createElement("form", { onSubmit: handleCommentSubmit, className: "flex items-center gap-2.5 pt-1" }, (() => {
      const { initial: userInitial, color: userColor } = resolveCurrentUserAvatar(currentUser);
      return /* @__PURE__ */ React10__namespace.createElement(
        "div",
        {
          className: "w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-2xs select-none overflow-hidden",
          style: {
            backgroundColor: currentUser.avatarSrc ? "transparent" : userColor
          },
          "aria-hidden": "true"
        },
        currentUser.avatarSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          /* @__PURE__ */ React10__namespace.createElement("img", { src: currentUser.avatarSrc, alt: currentUser.name, className: "w-full h-full object-cover" })
        ) : /* @__PURE__ */ React10__namespace.createElement("span", null, userInitial)
      );
    })(), /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex-1 relative flex items-center" }, /* @__PURE__ */ React10__namespace.createElement(
      "input",
      {
        ref: commentInputRef,
        type: "text",
        value: commentText,
        onChange: (e) => setCommentText(e.target.value),
        placeholder: commentPlaceholder,
        "aria-label": "Escrever um coment\xE1rio para a publica\xE7\xE3o",
        className: "w-full text-xs sm:text-sm pl-4 pr-11 py-2.5 rounded-xl bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0b3299]/20 focus:border-[#0b3299] transition-all"
      }
    ), /* @__PURE__ */ React10__namespace.createElement(
      "button",
      {
        type: "submit",
        disabled: !commentText.trim(),
        "aria-label": "Publicar coment\xE1rio",
        className: "absolute right-1.5 w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-lg text-[#0b3299] hover:bg-blue-50 active:scale-95 transition-all disabled:opacity-30 disabled:pointer-events-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299]"
      },
      /* @__PURE__ */ React10__namespace.createElement(lucideReact.Send, { className: "w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0", "aria-hidden": "true" })
    )))));
  }
);
IntranetPost.displayName = "IntranetPost";

// src/utils/intranetEventCard.ts
var INTRANET_SAMPLE_EVENT = {
  day: "08",
  month: "JUL",
  category: "Evento",
  title: "Reuniao geral SMUL",
  description: "Auditorio principal, 10h - apresentacao de resultados do semestre.",
  location: "Auditorio principal",
  time: "10h"
};
var PT_BR_MONTHS = [
  "JAN",
  "FEV",
  "MAR",
  "ABR",
  "MAI",
  "JUN",
  "JUL",
  "AGO",
  "SET",
  "OUT",
  "NOV",
  "DEZ"
];
function resolveEventDate(dayProp, monthProp, dateProp) {
  if (dayProp !== void 0 && monthProp !== void 0) {
    const formattedDay = typeof dayProp === "number" ? String(dayProp).padStart(2, "0") : dayProp.length === 1 ? `0${dayProp}` : dayProp;
    return { day: formattedDay, month: monthProp.toUpperCase() };
  }
  if (dateProp) {
    let d;
    if (dateProp instanceof Date) {
      d = dateProp;
    } else {
      if (dateProp.includes("/")) {
        const parts = dateProp.split("/");
        const dayPart = parseInt(parts[0], 10);
        const monthPart = parseInt(parts[1], 10) - 1;
        const yearPart = parts[2] ? parseInt(parts[2], 10) : (/* @__PURE__ */ new Date()).getFullYear();
        d = new Date(yearPart, monthPart, dayPart);
      } else {
        d = new Date(dateProp);
      }
    }
    if (!isNaN(d.getTime())) {
      const day = String(d.getDate()).padStart(2, "0");
      const month = PT_BR_MONTHS[d.getMonth()] || "JUL";
      return {
        day: dayProp !== void 0 ? String(dayProp) : day,
        month: monthProp !== void 0 ? monthProp.toUpperCase() : month
      };
    }
  }
  return {
    day: dayProp !== void 0 ? String(dayProp) : "08",
    month: monthProp ? monthProp.toUpperCase() : "JUL"
  };
}
function resolveEventDescription(options) {
  if (options.description) return options.description;
  const parts = [];
  if (options.location && options.time) {
    parts.push(`${options.location}, ${options.time}`);
  } else if (options.location) {
    parts.push(options.location);
  } else if (options.time) {
    parts.push(options.time);
  }
  if (options.details) {
    if (parts.length > 0) {
      return `${parts.join(", ")} - ${options.details}`;
    }
    return options.details;
  }
  return parts.join(", ") || INTRANET_SAMPLE_EVENT.description;
}
function resolveEventInteractive({
  href,
  target,
  rel,
  onClick,
  action
}) {
  const isInteractive = Boolean(href || onClick);
  const hasInteractiveAction = Boolean(action);
  const Component = href && !hasInteractiveAction ? "a" : "article";
  const resolvedRel = rel ?? (target === "_blank" ? "noopener noreferrer" : void 0);
  const interactiveProps = href && !hasInteractiveAction ? { href, target, rel: resolvedRel } : onClick ? { role: "button", tabIndex: 0 } : {};
  const handleKeyDown = (e) => {
    if (onClick && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      onClick(e);
    }
  };
  return {
    Component,
    isInteractive,
    hasInteractiveAction,
    resolvedRel,
    interactiveProps,
    handleKeyDown
  };
}

// src/components/intranet/IntranetEventCard.tsx
var IntranetEventCard = React10__namespace.forwardRef(
  ({
    className,
    day = INTRANET_SAMPLE_EVENT.day,
    month = INTRANET_SAMPLE_EVENT.month,
    date,
    category = INTRANET_SAMPLE_EVENT.category,
    categoryIcon,
    title = INTRANET_SAMPLE_EVENT.title,
    description,
    location = INTRANET_SAMPLE_EVENT.location,
    time = INTRANET_SAMPLE_EVENT.time,
    details,
    badge,
    dateBadgeColor,
    href,
    target,
    rel,
    action,
    onClick,
    children,
    ...props
  }, ref) => {
    const { day: resolvedDay, month: resolvedMonth } = resolveEventDate(day, month, date);
    const effectiveDescription = resolveEventDescription({
      description,
      location,
      time,
      details
    });
    const { Component, isInteractive, hasInteractiveAction, resolvedRel, interactiveProps, handleKeyDown } = resolveEventInteractive({
      href,
      target,
      rel,
      onClick,
      action
    });
    return /* @__PURE__ */ React10__namespace.createElement(
      Component,
      {
        ref,
        className: cn(
          "group block w-full max-w-2xl bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-5 sm:p-6 text-left transition-all duration-200",
          isInteractive && "cursor-pointer hover:shadow-md hover:border-slate-300 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299]",
          className
        ),
        onClick,
        onKeyDown: onClick ? handleKeyDown : void 0,
        ...interactiveProps,
        ...props
      },
      /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-start justify-between gap-3" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center gap-3.5 sm:gap-4 min-w-0" }, /* @__PURE__ */ React10__namespace.createElement(
        "time",
        {
          dateTime: date instanceof Date ? date.toISOString().split("T")[0] : void 0,
          className: "w-13 h-13 sm:w-14 sm:h-14 rounded-xl flex flex-col items-center justify-center shrink-0 shadow-2xs select-none transition-transform duration-200 group-hover:scale-[1.02]",
          style: {
            backgroundColor: dateBadgeColor || "#0b3299"
          },
          "aria-label": `Data do evento: ${resolvedDay} de ${resolvedMonth}`
        },
        /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-lg sm:text-xl font-bold text-white leading-none tracking-tight" }, resolvedDay),
        /* @__PURE__ */ React10__namespace.createElement("span", { className: "text-[10px] sm:text-[11px] font-bold text-white/95 uppercase tracking-wider leading-none mt-1" }, resolvedMonth)
      ), /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React10__namespace.createElement("div", { className: "flex items-center gap-1.5 text-xs text-slate-500 font-medium" }, categoryIcon ?? /* @__PURE__ */ React10__namespace.createElement(lucideReact.Calendar, { className: "w-3.5 h-3.5 text-slate-500 shrink-0", "aria-hidden": "true" }), /* @__PURE__ */ React10__namespace.createElement("span", null, category)), /* @__PURE__ */ React10__namespace.createElement("h3", { className: "text-base sm:text-lg font-bold text-slate-900 leading-snug mt-0.5 truncate transition-colors group-hover:text-[#0b3299]" }, href && hasInteractiveAction ? /* @__PURE__ */ React10__namespace.createElement("a", { href, target, rel: resolvedRel, className: "hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299] rounded" }, title) : title))), (badge || action) && /* @__PURE__ */ React10__namespace.createElement("div", { className: "shrink-0 flex items-center gap-2", onClick: (e) => hasInteractiveAction && e.stopPropagation() }, badge && /* @__PURE__ */ React10__namespace.createElement("span", { className: "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200/60 leading-none" }, badge), action)),
      effectiveDescription && /* @__PURE__ */ React10__namespace.createElement("p", { className: "text-xs sm:text-sm text-slate-500 leading-relaxed font-normal mt-4 sm:mt-5 wrap-break-word" }, effectiveDescription),
      children
    );
  }
);
IntranetEventCard.displayName = "IntranetEventCard";

// src/utils/cafCard.ts
var CAF_CARD_SAMPLE_ACTIONS = [
  {
    id: "avaliacao",
    title: "Fazer nova avalia\xE7\xE3o",
    subtitle: "Realize uma nova avalia\xE7\xE3o de limpeza para as salas da institui\xE7\xE3o"
  },
  {
    id: "reserva",
    title: "Criar Reserva",
    subtitle: "Agende uma nova sala para sua reuni\xE3o ou evento"
  },
  {
    id: "chamado",
    title: "Abrir Chamado",
    subtitle: "Solicite manuten\xE7\xE3o corretiva ou preventiva para os ambientes"
  }
];

// src/components/sistema-caf/CafCard.tsx
var CafCard = React10__namespace.forwardRef(
  ({
    title = "Fazer nova avalia\xE7\xE3o",
    subtitle = "Realize uma nova avalia\xE7\xE3o de limpeza para as salas da institui\xE7\xE3o",
    icon,
    className,
    ...props
  }, ref) => {
    return /* @__PURE__ */ React10__namespace.createElement(
      Card,
      {
        ref,
        variant: "caf",
        title,
        subtitle,
        icon: icon ?? /* @__PURE__ */ React10__namespace.createElement(lucideReact.Plus, { className: "w-5 h-5 stroke-[2] text-slate-800" }),
        className: cn("bg-white border-slate-200/90 hover:border-slate-300", className),
        ...props
      }
    );
  }
);
CafCard.displayName = "CafCard";

// src/utils/cafTable.ts
function formatCafScore(score, threshold = 7) {
  const num = typeof score === "number" ? score : parseFloat(String(score));
  const formatted = typeof score === "number" ? score.toFixed(2) : String(score);
  const isHigh = !isNaN(num) && num >= threshold;
  return { num, formatted, isHigh };
}
function getCafScoreBadgeClass(isHigh, className) {
  return cn(
    "inline-flex items-center justify-center min-w-[50px] px-2.5 py-0.5 text-xs font-bold rounded-full transition-colors select-none",
    isHigh ? "bg-[#0b3299] text-white shadow-2xs" : "bg-white border border-slate-300 text-slate-700 shadow-2xs",
    className
  );
}
function isAvaliacaoColumn(col) {
  if (!col) return false;
  if (col.key?.toLowerCase() === "avaliacao") return true;
  if (typeof col.header === "string") {
    const normalized = col.header.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return normalized.includes("avaliacao");
  }
  return false;
}
function resolveCafColumns(columns, defaultColumns) {
  const cols = columns ?? defaultColumns ?? [];
  return cols.map((col) => {
    if (isAvaliacaoColumn(col)) {
      return {
        ...col,
        filterable: false
      };
    }
    return col;
  });
}
function resolveCafTableContainerClass(className) {
  return cn(
    "border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs bg-white",
    className
  );
}
var CAF_TABLE_SAMPLE_DATA = [
  {
    id: 1,
    avaliacao: 9.17,
    sala: "Sala de Reuni\xF5es A",
    periodo: "04/26",
    observacao: "Limpeza geral realizada com sucesso. Sal...",
    criadoEm: "22/04/26"
  },
  {
    id: 2,
    avaliacao: 5.83,
    sala: "Audit\xF3rio Principal",
    periodo: "04/26",
    observacao: "Alguns pontos precisam de melhoria na li...",
    criadoEm: "21/04/26"
  },
  {
    id: 3,
    avaliacao: 10,
    sala: "Sala de Treinamento",
    periodo: "04/26",
    observacao: "Excelente estado de limpeza. Parab\xE9ns \xE0 ...",
    criadoEm: "20/04/26"
  }
];
var CAF_TABLE_FULL_DATA = [
  ...CAF_TABLE_SAMPLE_DATA,
  {
    id: 4,
    avaliacao: 8.75,
    sala: "Laborat\xF3rio de Inform\xE1tica",
    periodo: "04/26",
    observacao: "Equipamentos e bancadas devidamente higienizados.",
    criadoEm: "19/04/26"
  },
  {
    id: 5,
    avaliacao: 4.5,
    sala: "Refeit\xF3rio Bloco B",
    periodo: "04/26",
    observacao: "Necess\xE1ria reposi\xE7\xE3o urgente de dispensers de sabonete.",
    criadoEm: "18/04/26"
  },
  {
    id: 6,
    avaliacao: 9.8,
    sala: "Biblioteca Central",
    periodo: "04/26",
    observacao: "Ambiente impec\xE1vel, ventila\xE7\xE3o e mesas limpas.",
    criadoEm: "17/04/26"
  },
  {
    id: 7,
    avaliacao: 6.2,
    sala: "Sala de Reuni\xF5es B",
    periodo: "04/26",
    observacao: "Quadro branco manchado necessita limpeza profunda.",
    criadoEm: "16/04/26"
  },
  {
    id: 8,
    avaliacao: 9.5,
    sala: "Diretoria de Administra\xE7\xE3o",
    periodo: "04/26",
    observacao: "Higieniza\xE7\xE3o completa sem qualquer pend\xEAncia.",
    criadoEm: "15/04/26"
  },
  {
    id: 9,
    avaliacao: 8.9,
    sala: "\xC1rea de Descompress\xE3o",
    periodo: "04/26",
    observacao: "Sof\xE1s aspirados e lixeiras esvaziadas no hor\xE1rio.",
    criadoEm: "14/04/26"
  },
  {
    id: 10,
    avaliacao: 7.3,
    sala: "Recep\xE7\xE3o Principal",
    periodo: "04/26",
    observacao: "Piso polido e vidros limpos na entrada.",
    criadoEm: "13/04/26"
  },
  {
    id: 11,
    avaliacao: 9.9,
    sala: "Ambulat\xF3rio M\xE9dico",
    periodo: "04/26",
    observacao: "Protocolos sanit\xE1rios e de esteriliza\xE7\xE3o rigorosamente cumpridos.",
    criadoEm: "12/04/26"
  },
  {
    id: 12,
    avaliacao: 5.1,
    sala: "Almoxarifado Central",
    periodo: "04/26",
    observacao: "Ac\xFAmulo de poeira nas prateleiras superiores.",
    criadoEm: "11/04/26"
  }
];
var CAF_DEFAULT_PAGE_SIZE_OPTIONS = [5, 10, 15, 20, 30, 50];
function createCafDefaultColumns(renderBadge) {
  return [
    {
      key: "avaliacao",
      header: "Avalia\xE7\xE3o",
      filterable: false,
      render: renderBadge
    },
    {
      key: "sala",
      header: "Sala",
      bold: true
    },
    {
      key: "periodo",
      header: "Periodo"
    },
    {
      key: "observacao",
      header: "Observa\xE7\xE3o"
    },
    {
      key: "criadoEm",
      header: "Criado em"
    }
  ];
}

// src/components/sistema-caf/CafTable.tsx
var CafScoreBadge = ({ score, threshold = 7, className, ...props }) => {
  const { formatted, isHigh } = formatCafScore(score, threshold);
  return /* @__PURE__ */ React10__namespace.createElement(
    "span",
    {
      className: getCafScoreBadgeClass(isHigh, className),
      "aria-label": `Nota de avalia\xE7\xE3o: ${formatted} de 10`,
      title: `Avalia\xE7\xE3o: ${formatted}`,
      ...props
    },
    formatted
  );
};
var CAF_DEFAULT_COLUMNS = createCafDefaultColumns((val) => /* @__PURE__ */ React10__namespace.createElement(CafScoreBadge, { score: val }));
var CafTable = React10__namespace.forwardRef(
  ({ columns, boldFirstColumn = false, pageSizeOptions = CAF_DEFAULT_PAGE_SIZE_OPTIONS, pageSize = 10, className, ...props }, ref) => {
    const resolvedColumns = React10__namespace.useMemo(() => {
      return resolveCafColumns(columns, CAF_DEFAULT_COLUMNS);
    }, [columns]);
    return /* @__PURE__ */ React10__namespace.createElement(
      Table,
      {
        ref,
        variant: "caf",
        columns: resolvedColumns,
        boldFirstColumn,
        pageSizeOptions,
        pageSize,
        className: resolveCafTableContainerClass(className),
        ...props
      }
    );
  }
);
CafTable.displayName = "CafTable";
var CAF_DEFAULT_HEADER_ITEMS = [
  { id: "avaliacoes", label: "Avalia\xE7\xF5es", href: "/avaliacoes" },
  { id: "categorias", label: "Categorias", href: "/categorias" },
  { id: "criterios", label: "Crit\xE9rios de Avalia\xE7\xE3o", href: "/criterios" },
  { id: "salas", label: "Salas", href: "/salas" }
];
function resolveCafHeaderItems(items) {
  return items.map((item) => ({
    ...item,
    href: item.href || item.route || `/${item.id}`
  }));
}
function renderCafHeaderBadge(badge, isActive) {
  if (badge === null || badge === void 0 || badge === false) {
    return null;
  }
  if (typeof badge === "number" || typeof badge === "string") {
    return React10__namespace.createElement(
      "span",
      {
        className: cn(
          "px-1.5 py-0.5 text-[10px] font-bold rounded-full transition-colors",
          isActive ? "bg-white text-[#0b3299]" : "bg-slate-200 text-slate-700"
        )
      },
      badge
    );
  }
  return badge;
}
function getCafHeaderItemClass({
  isActive,
  disabled = false,
  className
}) {
  if (disabled) {
    return cn(
      "inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-all select-none opacity-40 cursor-not-allowed pointer-events-none text-slate-400",
      className
    );
  }
  if (isActive) {
    return cn(
      "inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl select-none transition-all duration-150",
      "bg-[#0b3299] text-white shadow-2xs cursor-pointer",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299] focus-visible:ring-offset-2",
      className
    );
  }
  return cn(
    "inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-normal rounded-xl select-none transition-all duration-150",
    "text-slate-600 cursor-pointer",
    // Hover com tom azul suave (azul mais fraco)
    "hover:bg-[#0b3299]/10 hover:text-[#0b3299] hover:font-medium active:bg-[#0b3299]/15",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299] focus-visible:ring-offset-2",
    className
  );
}
function resolveCafHeaderContainerClass({
  variant = "floating",
  className
}) {
  const base = "w-full transition-all duration-200";
  switch (variant) {
    case "floating":
      return cn(
        base,
        "rounded-2xl border border-slate-200/90 bg-white/95 backdrop-blur-md shadow-xs p-2 sm:px-4 sm:py-2.5",
        className
      );
    case "fixed":
      return cn(
        base,
        "sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md shadow-xs px-4 py-2.5 sm:px-6",
        className
      );
    case "full":
      return cn(
        base,
        "border-b border-slate-200/90 bg-white px-4 py-2.5 sm:px-6",
        className
      );
    default:
      return cn(base, className);
  }
}
function useCafHeaderState({
  items = CAF_DEFAULT_HEADER_ITEMS,
  activeId,
  defaultActiveId,
  onItemClick,
  onActiveChange,
  allowDeselect = true
}) {
  const [internalActiveId, setInternalActiveId] = React10__namespace.useState(
    defaultActiveId
  );
  React10__namespace.useEffect(() => {
    setInternalActiveId(defaultActiveId);
  }, [defaultActiveId]);
  const isControlled = activeId !== void 0;
  const currentActiveId = isControlled ? activeId : internalActiveId;
  const handleSelect = React10__namespace.useCallback(
    (item, index) => {
      if (item.disabled) return;
      const nextId = allowDeselect && currentActiveId === item.id ? null : item.id;
      if (!isControlled) {
        setInternalActiveId(nextId);
      }
      onActiveChange?.(nextId);
      onItemClick?.(item, index);
    },
    [isControlled, currentActiveId, allowDeselect, onActiveChange, onItemClick]
  );
  return {
    currentActiveId,
    handleSelect,
    items
  };
}

// src/components/sistema-caf/CafHeader.tsx
var CafHeader = React10__namespace.forwardRef(
  ({
    items = CAF_DEFAULT_HEADER_ITEMS,
    badges,
    activeId,
    defaultActiveId,
    allowDeselect = true,
    onActiveChange,
    onItemClick,
    align = "center",
    variant = "floating",
    logo,
    rightContent,
    className,
    style,
    ...props
  }, ref) => {
    const resolvedItems = React10__namespace.useMemo(() => resolveCafHeaderItems(items), [items]);
    const { currentActiveId, handleSelect } = useCafHeaderState({
      items: resolvedItems,
      activeId,
      defaultActiveId,
      allowDeselect,
      onItemClick,
      onActiveChange
    });
    const alignClass = align === "start" ? "justify-start" : align === "end" ? "justify-end" : align === "between" ? "justify-between" : "justify-center";
    return /* @__PURE__ */ React10__namespace.createElement(
      "header",
      {
        ref,
        role: "banner",
        className: resolveCafHeaderContainerClass({ variant, className }),
        style,
        ...props
      },
      /* @__PURE__ */ React10__namespace.createElement("div", { className: "w-full flex items-center justify-between gap-4" }, logo && /* @__PURE__ */ React10__namespace.createElement("div", { className: "shrink-0 flex items-center" }, logo), /* @__PURE__ */ React10__namespace.createElement(
        "nav",
        {
          role: "navigation",
          "aria-label": "Navega\xE7\xE3o principal do Sistema-CAF",
          className: cn("grow flex items-center gap-1 sm:gap-2 flex-wrap", alignClass)
        },
        resolvedItems.map((item, index) => {
          const isActive = Boolean(currentActiveId && item.id === currentActiveId);
          const itemClassName = getCafHeaderItemClass({
            isActive,
            disabled: item.disabled
          });
          const handleClick = (e) => {
            if (item.disabled) {
              e.preventDefault();
              return;
            }
            handleSelect(item, index);
          };
          const rawBadge = badges?.[item.id] !== void 0 ? badges[item.id] : item.badge;
          const renderedBadge = renderCafHeaderBadge(rawBadge, isActive);
          const content = /* @__PURE__ */ React10__namespace.createElement(React10__namespace.Fragment, null, item.icon && /* @__PURE__ */ React10__namespace.createElement("span", { className: "mr-1.5 inline-flex items-center", "aria-hidden": "true" }, item.icon), /* @__PURE__ */ React10__namespace.createElement("span", null, item.label), renderedBadge && /* @__PURE__ */ React10__namespace.createElement("span", { className: "ml-1.5 inline-flex items-center", "aria-hidden": "true" }, renderedBadge));
          return /* @__PURE__ */ React10__namespace.createElement(
            Link2__default.default,
            {
              key: item.id,
              href: item.href,
              onClick: handleClick,
              tabIndex: item.disabled ? -1 : void 0,
              "aria-current": isActive ? "page" : void 0,
              "aria-disabled": item.disabled ? "true" : void 0,
              className: itemClassName
            },
            content
          );
        })
      ), rightContent && /* @__PURE__ */ React10__namespace.createElement("div", { className: "shrink-0 flex items-center gap-2" }, rightContent))
    );
  }
);
CafHeader.displayName = "CafHeader";

exports.AccessibilityBar = AccessibilityBar;
exports.Alert = Alert;
exports.Badge = Badge;
exports.Breadcrumb = Breadcrumb;
exports.BreadcrumbEllipsis = BreadcrumbEllipsis;
exports.BreadcrumbItem = BreadcrumbItem;
exports.BreadcrumbLink = BreadcrumbLink;
exports.BreadcrumbList = BreadcrumbList;
exports.BreadcrumbPage = BreadcrumbPage;
exports.BreadcrumbSeparator = BreadcrumbSeparator;
exports.Button = Button;
exports.CAF_CARD_SAMPLE_ACTIONS = CAF_CARD_SAMPLE_ACTIONS;
exports.CAF_DEFAULT_COLUMNS = CAF_DEFAULT_COLUMNS;
exports.CAF_DEFAULT_HEADER_ITEMS = CAF_DEFAULT_HEADER_ITEMS;
exports.CAF_DEFAULT_PAGE_SIZE_OPTIONS = CAF_DEFAULT_PAGE_SIZE_OPTIONS;
exports.CAF_TABLE_FULL_DATA = CAF_TABLE_FULL_DATA;
exports.CAF_TABLE_SAMPLE_DATA = CAF_TABLE_SAMPLE_DATA;
exports.CafCard = CafCard;
exports.CafHeader = CafHeader;
exports.CafScoreBadge = CafScoreBadge;
exports.CafTable = CafTable;
exports.Card = Card;
exports.CipaAccessibilityBar = CipaAccessibilityBar;
exports.CipaAccordion = CipaAccordion;
exports.CipaAlertBanner = CipaAlertBanner;
exports.CipaBackLink = CipaBackLink;
exports.CipaButton = CipaButton;
exports.CipaCampaignArt = CipaCampaignArt;
exports.CipaCampaignCard = CipaCampaignCard;
exports.CipaCampaignLightbox = CipaCampaignLightbox;
exports.CipaCampaignPreview = CipaCampaignPreview;
exports.CipaCampaignSlideItem = CipaCampaignSlideItem;
exports.CipaCampaignUploadModal = CipaCampaignUploadModal;
exports.CipaCard = CipaCard;
exports.CipaFadeIn = CipaFadeIn;
exports.CipaFooter = CipaFooter;
exports.CipaHeader = CipaHeader;
exports.CipaMotionProvider = CipaMotionProvider;
exports.CipaPageHeader = CipaPageHeader;
exports.CipaStaggerGrid = CipaStaggerGrid;
exports.CipaStaggerItem = CipaStaggerItem;
exports.CipaTempCampaignsProvider = CipaTempCampaignsProvider;
exports.CipaVideoCard = CipaVideoCard;
exports.Dropdown = Dropdown;
exports.DropdownItem = DropdownItem;
exports.FormField = FormField;
exports.INTRANET_DEFAULT_CURRENT_USER = INTRANET_DEFAULT_CURRENT_USER;
exports.INTRANET_DEFAULT_NOTIFICATIONS = INTRANET_DEFAULT_NOTIFICATIONS;
exports.INTRANET_DEFAULT_POST_COMMENTS = INTRANET_DEFAULT_POST_COMMENTS;
exports.INTRANET_DEFAULT_SIDEBAR_ITEMS = INTRANET_DEFAULT_SIDEBAR_ITEMS;
exports.INTRANET_DEFAULT_USER = INTRANET_DEFAULT_USER;
exports.INTRANET_SAMPLE_POST = INTRANET_SAMPLE_POST;
exports.INTRANET_THEME_OPTIONS = INTRANET_THEME_OPTIONS;
exports.Input = Input;
exports.IntranetCard = IntranetCard;
exports.IntranetEventCard = IntranetEventCard;
exports.IntranetHeader = IntranetHeader;
exports.IntranetPost = IntranetPost;
exports.IntranetSidebar = IntranetSidebar;
exports.Modal = Modal;
exports.Skeleton = Skeleton;
exports.Table = Table;
exports.TableBody = TableBody;
exports.TableCaption = TableCaption;
exports.TableCell = TableCell;
exports.TableColumnFilter = TableColumnFilter;
exports.TableFooter = TableFooter;
exports.TableHead = TableHead;
exports.TableHeader = TableHeader;
exports.TablePagination = TablePagination;
exports.TableRow = TableRow;
exports.Tabs = Tabs;
exports.TabsContent = TabsContent;
exports.TabsList = TabsList;
exports.TabsTrigger = TabsTrigger;
exports.Textarea = Textarea;
exports.ToastProvider = ToastProvider;
exports.Tooltip = Tooltip;
exports.buttonVariants = buttonVariants;
exports.cardVariants = cardVariants;
exports.getIntranetSidebarContainerClass = getIntranetSidebarContainerClass;
exports.getIntranetSidebarItemClass = getIntranetSidebarItemClass;
exports.getIntranetSupportCardClass = getIntranetSupportCardClass;
exports.renderCafHeaderBadge = renderCafHeaderBadge;
exports.resolveCafHeaderItems = resolveCafHeaderItems;
exports.tableVariants = tableVariants;
exports.useCipaTempCampaigns = useCipaTempCampaigns;
exports.useToast = useToast;
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map