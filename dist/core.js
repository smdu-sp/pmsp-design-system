'use strict';

var React10 = require('react');
var reactSlot = require('@radix-ui/react-slot');
var lucideReact = require('lucide-react');
var clsx = require('clsx');
var tailwindMerge = require('tailwind-merge');
var classVarianceAuthority = require('class-variance-authority');
var Link = require('next/link');
var reactDom = require('react-dom');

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
var Link__default = /*#__PURE__*/_interopDefault(Link);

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
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "US";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
function getIntranetAvatarColor(key) {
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
        Link__default.default,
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
  const toast = React10__namespace.useCallback(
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
  return /* @__PURE__ */ React10__namespace.createElement(ToastContext.Provider, { value: { toast, dismiss } }, children, /* @__PURE__ */ React10__namespace.createElement(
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
exports.Card = Card;
exports.Dropdown = Dropdown;
exports.DropdownItem = DropdownItem;
exports.FormField = FormField;
exports.Input = Input;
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
exports.tableVariants = tableVariants;
exports.useToast = useToast;
//# sourceMappingURL=core.js.map
//# sourceMappingURL=core.js.map