'use strict';

var React2 = require('react');
var lucideReact = require('lucide-react');
var clsx = require('clsx');
var tailwindMerge = require('tailwind-merge');
var reactSlot = require('@radix-ui/react-slot');
var classVarianceAuthority = require('class-variance-authority');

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

var React2__namespace = /*#__PURE__*/_interopNamespace(React2);

// src/components/intranet/IntranetHeader.tsx
function cn(...inputs) {
  return tailwindMerge.twMerge(clsx.clsx(inputs));
}

// src/utils/intranetHeader.ts
var INTRANET_DEFAULT_NOTIFICATIONS = [
  {
    id: "notif-1",
    message: React2__namespace.createElement(
      "span",
      null,
      React2__namespace.createElement("strong", null, "Ingrid Jesus Costa e mais 4 pessoas"),
      " parabenizaram ",
      React2__namespace.createElement("strong", null, "Mieco Miyazato"),
      " pelo anivers\xE1rio."
    ),
    time: "h\xE1 20 min",
    read: false,
    dotColor: "pink"
  },
  {
    id: "notif-2",
    message: React2__namespace.createElement(
      "span",
      null,
      React2__namespace.createElement(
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
    message: React2__namespace.createElement(
      "span",
      null,
      React2__namespace.createElement("strong", null, "Rog\xE9rio do N. Gon\xE7alves"),
      " comentou no seu post."
    ),
    time: "ontem",
    read: true,
    dotColor: "gray"
  },
  {
    id: "notif-4",
    message: React2__namespace.createElement(
      "span",
      null,
      React2__namespace.createElement(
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
  const [activeDropdown, setActiveDropdown] = React2__namespace.useState(
    defaultOpenDropdown
  );
  const [notificationsList, setNotificationsList] = React2__namespace.useState(
    initialNotifications
  );
  const [currentTheme, setCurrentTheme] = React2__namespace.useState(defaultTheme);
  const [searchQuery, setSearchQuery] = React2__namespace.useState("");
  React2__namespace.useEffect(() => {
    setActiveDropdown(defaultOpenDropdown);
  }, [defaultOpenDropdown]);
  React2__namespace.useEffect(() => {
    setNotificationsList(initialNotifications);
  }, [initialNotifications]);
  const containerRef = React2__namespace.useRef(null);
  const toggleDropdown = React2__namespace.useCallback(
    (type) => {
      setActiveDropdown((prev) => prev === type ? null : type);
    },
    []
  );
  const closeDropdown = React2__namespace.useCallback(() => {
    setActiveDropdown(null);
  }, []);
  React2__namespace.useEffect(() => {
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
  const unreadCount = React2__namespace.useMemo(() => {
    return notificationsList.filter((n) => !n.read).length;
  }, [notificationsList]);
  const handleMarkAllAsRead = React2__namespace.useCallback(() => {
    setNotificationsList(
      (prev) => prev.map((n) => ({ ...n, read: true }))
    );
    onMarkAllAsRead?.();
  }, [onMarkAllAsRead]);
  const handleNotificationClick = React2__namespace.useCallback(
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
  const handleSelectTheme = React2__namespace.useCallback(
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
    icon: /* @__PURE__ */ React2__namespace.createElement(lucideReact.User, { className: "w-4 h-4" })
  }
];
var IntranetHeader = React2__namespace.forwardRef(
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
    React2__namespace.useEffect(() => {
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
    return /* @__PURE__ */ React2__namespace.createElement("header", { ref, role: "banner", className: getIntranetHeaderContainerClass(className), style, ...props }, /* @__PURE__ */ React2__namespace.createElement("div", { ref: containerRef, className: "w-full flex items-center justify-between gap-3 sm:gap-4 relative" }, /* @__PURE__ */ React2__namespace.createElement("div", { className: "flex items-center gap-2.5 sm:gap-3 shrink-0" }, logo ? logo : /* @__PURE__ */ React2__namespace.createElement("div", { className: "w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#0b3299] flex items-center justify-center shrink-0 shadow-2xs select-none", "aria-hidden": "true" }, /* @__PURE__ */ React2__namespace.createElement("div", { className: "w-4 h-4 rounded-sm bg-white/20 border border-white/40" })), /* @__PURE__ */ React2__namespace.createElement("div", { className: "flex flex-col" }, /* @__PURE__ */ React2__namespace.createElement("span", { className: "font-bold text-sm sm:text-base text-[#0b3299] leading-snug" }, title), /* @__PURE__ */ React2__namespace.createElement("span", { className: "text-[11px] sm:text-xs text-slate-500 font-normal leading-tight" }, subtitle))), !hideSearch && /* @__PURE__ */ React2__namespace.createElement("form", { role: "search", "aria-label": "Busca na Intranet", onSubmit: handleFormSubmit, className: "grow max-w-xs md:max-w-md lg:max-w-lg hidden sm:flex items-center" }, /* @__PURE__ */ React2__namespace.createElement("div", { className: "w-full flex items-center gap-2.5 px-3.5 py-1.5 sm:py-2  hover:bg-slate-100/70  rounded-full focus-within:border-[#0b3299] focus-within:ring-2 focus-within:ring-[#0b3299]/15 transition-all" }, /* @__PURE__ */ React2__namespace.createElement(lucideReact.Search, { className: "w-4 h-4 text-slate-400 shrink-0", "aria-hidden": "true" }), /* @__PURE__ */ React2__namespace.createElement(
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
    ))), /* @__PURE__ */ React2__namespace.createElement("div", { className: "flex items-center gap-1.5 sm:gap-2 shrink-0" }, /* @__PURE__ */ React2__namespace.createElement("div", { className: "relative" }, /* @__PURE__ */ React2__namespace.createElement(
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
      /* @__PURE__ */ React2__namespace.createElement(lucideReact.Bell, { className: "w-5 h-5 stroke-[1.75]" }),
      activeUnreadCount > 0 && /* @__PURE__ */ React2__namespace.createElement("span", { className: "absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold rounded-full h-4 min-w-4 px-1 flex items-center justify-center ring-2 ring-white" }, activeUnreadCount)
    ), activeDropdown === "notifications" && /* @__PURE__ */ React2__namespace.createElement("div", { role: "region", "aria-label": "Painel de Notifica\xE7\xF5es", className: getIntranetDropdownMenuClass("w-[320px] sm:w-90 p-0") }, /* @__PURE__ */ React2__namespace.createElement("div", { className: "flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-white" }, /* @__PURE__ */ React2__namespace.createElement("span", { className: "text-sm font-bold text-slate-900" }, "Notifica\xE7\xF5es"), /* @__PURE__ */ React2__namespace.createElement(
      "button",
      {
        type: "button",
        onClick: handleMarkAllAsRead,
        "aria-label": "Marcar todas as notifica\xE7\xF5es como lidas",
        className: "text-xs font-semibold text-[#0b3299] hover:text-blue-800 hover:underline transition-colors cursor-pointer rounded px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299]"
      },
      "Marcar como lidas"
    )), /* @__PURE__ */ React2__namespace.createElement("div", { className: "divide-y divide-slate-100 max-h-90 overflow-y-auto bg-white" }, notificationsList.length === 0 ? /* @__PURE__ */ React2__namespace.createElement("div", { className: "p-6 text-center text-xs text-slate-400" }, "Nenhuma notifica\xE7\xE3o no momento.") : notificationsList.map((notif) => /* @__PURE__ */ React2__namespace.createElement(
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
      /* @__PURE__ */ React2__namespace.createElement("span", { className: `w-2 h-2 rounded-full shrink-0 mt-1.5 ${getNotificationDotClass(notif.dotColor, notif.read)}`, "aria-hidden": "true" }),
      /* @__PURE__ */ React2__namespace.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React2__namespace.createElement("span", { className: "sr-only" }, notif.read ? "Notifica\xE7\xE3o lida: " : "Nova notifica\xE7\xE3o: "), /* @__PURE__ */ React2__namespace.createElement("div", { className: "text-xs text-slate-800 leading-snug font-normal" }, notif.message), /* @__PURE__ */ React2__namespace.createElement("span", { className: "block text-[11px] text-slate-400 mt-1" }, notif.time))
    ))))), /* @__PURE__ */ React2__namespace.createElement("div", { className: "relative" }, /* @__PURE__ */ React2__namespace.createElement(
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
      /* @__PURE__ */ React2__namespace.createElement(lucideReact.Sun, { className: "w-5 h-5 stroke-[1.75]" })
    ), activeDropdown === "theme" && /* @__PURE__ */ React2__namespace.createElement("div", { role: "menu", "aria-labelledby": "intranet-theme-trigger", className: getIntranetDropdownMenuClass("w-35 p-1.5") }, themeOptions.map((opt) => /* @__PURE__ */ React2__namespace.createElement(
      "button",
      {
        key: opt.id,
        type: "button",
        role: "menuitem",
        onClick: () => handleSelectTheme(opt.id),
        className: `w-full text-left px-3 py-2 text-sm rounded-xl transition-colors cursor-pointer flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299] focus-visible:ring-inset ${currentTheme === opt.id ? "bg-[#0b3299]/10 text-[#0b3299] font-medium" : "text-slate-800 hover:bg-slate-50"}`
      },
      /* @__PURE__ */ React2__namespace.createElement("span", null, opt.label),
      currentTheme === opt.id && /* @__PURE__ */ React2__namespace.createElement("span", { className: "w-1.5 h-1.5 rounded-full bg-[#0b3299]" })
    )))), /* @__PURE__ */ React2__namespace.createElement("div", { className: "relative" }, /* @__PURE__ */ React2__namespace.createElement(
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
      /* @__PURE__ */ React2__namespace.createElement(
        "div",
        {
          className: "w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-xs shrink-0 shadow-2xs select-none",
          style: { backgroundColor: user.avatarBg || "#f43f5e" }
        },
        user.initials || "VV"
      ),
      /* @__PURE__ */ React2__namespace.createElement("div", { className: "hidden md:block text-left min-w-0" }, /* @__PURE__ */ React2__namespace.createElement("div", { className: "font-semibold text-xs text-slate-900 leading-tight" }, user.name), /* @__PURE__ */ React2__namespace.createElement("div", { className: "text-[11px] text-slate-500 leading-tight mt-0.5" }, user.role)),
      /* @__PURE__ */ React2__namespace.createElement(lucideReact.ChevronsUpDown, { className: "w-3.5 h-3.5 text-slate-400 ml-0.5 shrink-0" })
    ), activeDropdown === "profile" && /* @__PURE__ */ React2__namespace.createElement("div", { role: "menu", "aria-labelledby": "intranet-user-trigger", className: getIntranetDropdownMenuClass("w-65 p-0") }, /* @__PURE__ */ React2__namespace.createElement("div", { className: "flex items-center gap-3 p-3.5 border-b border-slate-100 bg-white" }, /* @__PURE__ */ React2__namespace.createElement("div", { className: "w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-2xs", style: { backgroundColor: user.avatarBg || "#f43f5e" } }, user.initials || "VV"), /* @__PURE__ */ React2__namespace.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React2__namespace.createElement("div", { className: "font-semibold text-sm text-slate-900 leading-tight" }, user.name), /* @__PURE__ */ React2__namespace.createElement("div", { className: "text-xs text-slate-500 truncate leading-tight mt-0.5" }, user.email))), /* @__PURE__ */ React2__namespace.createElement("div", { className: "p-1.5 bg-white" }, userMenuItems.map((item) => /* @__PURE__ */ React2__namespace.createElement(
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
      item.icon && /* @__PURE__ */ React2__namespace.createElement("span", { className: "shrink-0 text-slate-500", "aria-hidden": "true" }, item.icon),
      /* @__PURE__ */ React2__namespace.createElement("span", null, item.label)
    ))))))));
  }
);
IntranetHeader.displayName = "IntranetHeader";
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
var Button = React2__namespace.forwardRef(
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
      return /* @__PURE__ */ React2__namespace.createElement(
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
    return /* @__PURE__ */ React2__namespace.createElement(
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
      isLoading && /* @__PURE__ */ React2__namespace.createElement("span", { className: "inline-flex shrink-0 animate-spin", "aria-hidden": "true" }, /* @__PURE__ */ React2__namespace.createElement(lucideReact.Loader2, { className: "w-4 h-4" })),
      isLoading && loadingText && /* @__PURE__ */ React2__namespace.createElement("span", { className: "sr-only" }, loadingText),
      !isLoading && showIconLeft && leftIcon && /* @__PURE__ */ React2__namespace.createElement("span", { className: "inline-flex shrink-0", "aria-hidden": "true" }, leftIcon),
      children,
      !isLoading && showIconRight && rightIcon && /* @__PURE__ */ React2__namespace.createElement("span", { className: "inline-flex shrink-0", "aria-hidden": "true" }, rightIcon)
    );
  }
);
Button.displayName = "Button";
var INTRANET_DEFAULT_SIDEBAR_ITEMS = [
  {
    id: "inicio",
    label: "Inicio",
    icon: React2__namespace.createElement(lucideReact.Home, { className: "w-4 h-4 shrink-0" }),
    href: "#"
  },
  {
    id: "aniversarios",
    label: "Anivers\xE1rios",
    icon: React2__namespace.createElement(lucideReact.CalendarDays, { className: "w-4 h-4 shrink-0" }),
    href: "#"
  },
  {
    id: "comunicados",
    label: "Comunicados",
    icon: React2__namespace.createElement(lucideReact.Megaphone, { className: "w-4 h-4 shrink-0" }),
    href: "#"
  },
  {
    id: "diretorio",
    label: "Diret\xF3rio",
    icon: React2__namespace.createElement(lucideReact.Contact, { className: "w-4 h-4 shrink-0" }),
    href: "#"
  },
  {
    id: "eventos",
    label: "Eventos",
    icon: React2__namespace.createElement(lucideReact.Newspaper, { className: "w-4 h-4 shrink-0" }),
    href: "#"
  },
  {
    id: "perfil",
    label: "Meu perfil",
    icon: React2__namespace.createElement(lucideReact.User, { className: "w-4 h-4 shrink-0" }),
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
  const [internalActiveId, setInternalActiveId] = React2__namespace.useState(defaultActiveItemId);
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
var IntranetSidebar = React2__namespace.forwardRef(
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
    return /* @__PURE__ */ React2__namespace.createElement(
      "aside",
      {
        ref,
        "aria-label": "Barra lateral da Intranet",
        className: getIntranetSidebarContainerClass(className),
        ...props
      },
      /* @__PURE__ */ React2__namespace.createElement("nav", { "aria-label": "Menu principal da Intranet" }, sectionTitle && /* @__PURE__ */ React2__namespace.createElement("h2", { className: "text-xs font-semibold uppercase tracking-wider text-slate-800 mb-3 px-1" }, sectionTitle), /* @__PURE__ */ React2__namespace.createElement("ul", { className: "space-y-1" }, items.map((item) => {
        const isActive = item.id === currentActiveId;
        return /* @__PURE__ */ React2__namespace.createElement("li", { key: item.id }, /* @__PURE__ */ React2__namespace.createElement(
          "a",
          {
            href: item.href || "#",
            onClick: (e) => handleItemClick(item, e),
            tabIndex: item.disabled ? -1 : void 0,
            "aria-current": isActive ? "page" : void 0,
            "aria-disabled": item.disabled ? "true" : void 0,
            className: getIntranetSidebarItemClass(isActive, item.disabled)
          },
          item.icon && /* @__PURE__ */ React2__namespace.createElement(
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
          /* @__PURE__ */ React2__namespace.createElement("span", { className: "flex-1 truncate" }, item.label),
          item.badge !== void 0 && /* @__PURE__ */ React2__namespace.createElement(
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
      showSupportCard && /* @__PURE__ */ React2__namespace.createElement("section", { "aria-label": supportTitle, className: getIntranetSupportCardClass() }, /* @__PURE__ */ React2__namespace.createElement("div", { className: "flex items-center gap-2 mb-2" }, supportIcon ?? /* @__PURE__ */ React2__namespace.createElement(lucideReact.LifeBuoy, { className: "w-4 h-4 text-[#0b3299] shrink-0", "aria-hidden": "true" }), /* @__PURE__ */ React2__namespace.createElement("h3", { className: "text-sm font-semibold text-slate-900 leading-none" }, supportTitle)), supportDescription1 && /* @__PURE__ */ React2__namespace.createElement("p", { className: "text-xs text-slate-500 leading-relaxed font-normal" }, supportDescription1), supportDescription2 && /* @__PURE__ */ React2__namespace.createElement("p", { className: "text-xs text-slate-500 leading-relaxed font-normal mt-3 mb-4" }, supportDescription2), /* @__PURE__ */ React2__namespace.createElement(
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
var IntranetCard = React2__namespace.forwardRef(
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
    return /* @__PURE__ */ React2__namespace.createElement("article", { ref, className: getIntranetCardContainerClass(variant, className), style: inlineStyles, ...props }, isBirthdayVariant ? /* @__PURE__ */ React2__namespace.createElement(React2__namespace.Fragment, null, /* @__PURE__ */ React2__namespace.createElement("div", { className: "flex items-start gap-3.5" }, /* @__PURE__ */ React2__namespace.createElement(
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
        /* @__PURE__ */ React2__namespace.createElement("img", { src: resolvedAvatarSrc, alt: avatar?.alt || effectiveName, className: "w-full h-full object-cover" })
      ) : /* @__PURE__ */ React2__namespace.createElement("span", null, resolvedInitials)
    ), /* @__PURE__ */ React2__namespace.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React2__namespace.createElement("h3", { className: "text-sm sm:text-base font-bold text-slate-900 tracking-tight leading-snug truncate", title: effectiveName }, effectiveName), hasBadge && /* @__PURE__ */ React2__namespace.createElement("div", { className: "mt-1" }, /* @__PURE__ */ React2__namespace.createElement("span", { className: "inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#0d9488] text-white leading-tight shadow-2xs" }, /* @__PURE__ */ React2__namespace.createElement("span", { className: "sr-only" }, "Aniversariante de "), badgeText)), effectiveDept && /* @__PURE__ */ React2__namespace.createElement("p", { className: cn("text-xs text-slate-500 font-normal leading-relaxed wrap-break-word", hasBadge ? "mt-1.5" : "mt-1") }, effectiveDept))), children, /* @__PURE__ */ React2__namespace.createElement("div", { className: "mt-6 pt-2" }, (displayDate || effectiveStatus) && /* @__PURE__ */ React2__namespace.createElement("div", { className: "mb-3.5" }, displayDate && /* @__PURE__ */ React2__namespace.createElement("p", { className: "text-sm font-bold text-slate-900 leading-tight" }, displayDate), effectiveStatus && /* @__PURE__ */ React2__namespace.createElement("p", { className: "text-xs text-slate-500 font-normal mt-0.5 leading-tight" }, effectiveStatus)), /* @__PURE__ */ React2__namespace.createElement(
      Button,
      {
        theme: "intranet",
        variant: buttonVariant,
        disabled: buttonDisabled,
        onClick: onButtonClick,
        "aria-label": `${buttonText}: ${effectiveName}`,
        className: "w-full text-sm font-semibold py-2.5 rounded-lg shadow-2xs transition-transform active:scale-[0.99]"
      },
      buttonIcon && /* @__PURE__ */ React2__namespace.createElement("span", { className: "mr-1.5 shrink-0", "aria-hidden": "true" }, buttonIcon),
      buttonText
    ))) : (
      /* Variante com Apenas Textos (Comunicados Recentes / Avisos / Feed) */
      /* @__PURE__ */ React2__namespace.createElement("div", { className: "flex flex-col w-full h-full justify-between" }, /* @__PURE__ */ React2__namespace.createElement("div", null, effectiveTextTitle && /* @__PURE__ */ React2__namespace.createElement("h3", { className: "text-base sm:text-lg font-bold text-slate-900 tracking-tight leading-snug mb-3.5" }, effectiveTextTitle), description && /* @__PURE__ */ React2__namespace.createElement("p", { className: "text-xs sm:text-sm text-slate-600 mb-3 leading-relaxed" }, description), effectiveItems && effectiveItems.length > 0 ? /* @__PURE__ */ React2__namespace.createElement("ul", { className: "space-y-4" }, effectiveItems.map((item, index) => {
        const itemId = item.id || `item-${index}`;
        const isClickable = Boolean(item.href || item.onClick);
        const content = /* @__PURE__ */ React2__namespace.createElement("div", null, /* @__PURE__ */ React2__namespace.createElement("p", { className: cn("text-sm font-bold text-slate-900 leading-snug transition-colors", isClickable && "hover:text-[#0b3299] group-hover:text-[#0b3299]") }, item.title), item.date && /* @__PURE__ */ React2__namespace.createElement("p", { className: "text-xs text-slate-500 font-normal leading-none pt-1.5" }, item.date), item.subtitle && /* @__PURE__ */ React2__namespace.createElement("p", { className: "text-xs text-slate-600 leading-relaxed pt-1" }, item.subtitle));
        return /* @__PURE__ */ React2__namespace.createElement("li", { key: itemId, className: "group" }, item.href ? /* @__PURE__ */ React2__namespace.createElement("a", { href: item.href, className: "block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299] rounded-md transition-colors" }, content) : item.onClick ? /* @__PURE__ */ React2__namespace.createElement(
          "button",
          {
            type: "button",
            onClick: item.onClick,
            className: "w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299] rounded-md transition-colors cursor-pointer"
          },
          content
        ) : content);
      })) : emptyText ? /* @__PURE__ */ React2__namespace.createElement("p", { className: "text-sm text-slate-500 font-normal py-1" }, emptyText) : null, children))
    ));
  }
);
IntranetCard.displayName = "IntranetCard";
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
  const [internalIsLiked, setInternalIsLiked] = React2__namespace.useState(controlledIsLiked ?? false);
  const [internalLikesCount, setInternalLikesCount] = React2__namespace.useState(
    controlledLikesCount ?? INTRANET_SAMPLE_POST.likesCount
  );
  React2__namespace.useEffect(() => {
    if (controlledIsLiked !== void 0) {
      setInternalIsLiked(controlledIsLiked);
    }
  }, [controlledIsLiked]);
  React2__namespace.useEffect(() => {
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
  const [internalComments, setInternalComments] = React2__namespace.useState(comments);
  const [commentText, setCommentText] = React2__namespace.useState("");
  const [copiedShare, setCopiedShare] = React2__namespace.useState(false);
  const [feedbackMessage, setFeedbackMessage] = React2__namespace.useState("");
  const commentInputRef = React2__namespace.useRef(null);
  React2__namespace.useEffect(() => {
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
var IntranetPost = React2__namespace.forwardRef(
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
    return /* @__PURE__ */ React2__namespace.createElement("article", { ref, className: cn("w-full max-w-2xl bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-5 sm:p-6 transition-all duration-200 text-left", className), ...props }, feedbackMessage && /* @__PURE__ */ React2__namespace.createElement("div", { role: "status", "aria-live": "polite", className: "sr-only" }, feedbackMessage), /* @__PURE__ */ React2__namespace.createElement("div", { className: "flex items-center gap-3" }, /* @__PURE__ */ React2__namespace.createElement(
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
        /* @__PURE__ */ React2__namespace.createElement("img", { src: effectiveAuthorAvatar, alt: effectiveAuthorName, className: "w-full h-full object-cover" })
      ) : /* @__PURE__ */ React2__namespace.createElement("span", null, effectiveAuthorInitials)
    ), /* @__PURE__ */ React2__namespace.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React2__namespace.createElement("div", { className: "flex items-center gap-2 flex-wrap" }, /* @__PURE__ */ React2__namespace.createElement("h3", { className: "text-sm sm:text-base font-bold text-slate-900 leading-snug truncate" }, effectiveAuthorName), effectiveAuthorTag && /* @__PURE__ */ React2__namespace.createElement("span", { className: "inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-blue-50 text-blue-700 border border-blue-200/60 leading-none" }, effectiveAuthorTag)), effectiveAuthorSubtitle && /* @__PURE__ */ React2__namespace.createElement("p", { className: "text-xs text-slate-500 font-normal mt-0.5 leading-tight" }, effectiveAuthorSubtitle))), content && /* @__PURE__ */ React2__namespace.createElement("p", { className: "text-sm text-slate-800 leading-relaxed mt-4 font-normal wrap-break-word" }, content), image && /* @__PURE__ */ React2__namespace.createElement("div", { className: "mt-4 rounded-xl sm:rounded-2xl overflow-hidden border border-slate-100 shadow-2xs bg-slate-50" }, /* @__PURE__ */ React2__namespace.createElement("img", { src: image, alt: imageAlt || "Imagem da publica\xE7\xE3o", className: "w-full h-auto object-cover max-h-105 transition-transform duration-300 hover:scale-[1.01]", loading: "lazy" })), children, /* @__PURE__ */ React2__namespace.createElement("div", { className: "mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm text-slate-700" }, /* @__PURE__ */ React2__namespace.createElement("div", { className: "flex items-center gap-4 sm:gap-6" }, /* @__PURE__ */ React2__namespace.createElement(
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
      /* @__PURE__ */ React2__namespace.createElement(lucideReact.Heart, { className: cn("w-4 h-4 transition-transform duration-200 group-hover:scale-110", isLiked ? "text-rose-600 fill-rose-600 scale-105" : "text-slate-700"), "aria-hidden": "true" }),
      /* @__PURE__ */ React2__namespace.createElement("span", null, likes, " ", likes === 1 ? "curtida" : "curtidas")
    ), /* @__PURE__ */ React2__namespace.createElement(
      "button",
      {
        type: "button",
        onClick: () => commentInputRef.current?.focus(),
        "aria-label": `Coment\xE1rios da publica\xE7\xE3o. Total de ${commentsList.length} coment\xE1rios.`,
        className: "group flex items-center gap-1.5 font-medium text-slate-700 hover:text-[#0b3299] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299] rounded-md px-1.5 py-1 select-none"
      },
      /* @__PURE__ */ React2__namespace.createElement(lucideReact.MessageCircle, { className: "w-4 h-4 transition-transform duration-200 group-hover:scale-110 text-slate-700 group-hover:text-[#0b3299]", "aria-hidden": "true" }),
      /* @__PURE__ */ React2__namespace.createElement("span", null, commentsList.length, " ", commentsList.length === 1 ? "comentario" : "comentarios")
    )), /* @__PURE__ */ React2__namespace.createElement(
      "button",
      {
        type: "button",
        onClick: handleShareClick,
        "aria-label": "Compartilhar publica\xE7\xE3o",
        className: "group flex items-center gap-1.5 font-medium text-slate-700 hover:text-[#0b3299] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299] rounded-md px-1.5 py-1 select-none"
      },
      copiedShare ? /* @__PURE__ */ React2__namespace.createElement(React2__namespace.Fragment, null, /* @__PURE__ */ React2__namespace.createElement(lucideReact.Check, { className: "w-4 h-4 text-emerald-600", "aria-hidden": "true" }), /* @__PURE__ */ React2__namespace.createElement("span", { className: "text-emerald-600 font-semibold" }, "Copiado!")) : /* @__PURE__ */ React2__namespace.createElement(React2__namespace.Fragment, null, /* @__PURE__ */ React2__namespace.createElement(lucideReact.Share2, { className: "w-4 h-4 transition-transform duration-200 group-hover:scale-110 text-slate-700 group-hover:text-[#0b3299]", "aria-hidden": "true" }), /* @__PURE__ */ React2__namespace.createElement("span", null, "Compartilhar"))
    )), showComments && /* @__PURE__ */ React2__namespace.createElement("div", { className: "mt-4 pt-4 border-t border-slate-100 space-y-3" }, commentsList.length > 0 && /* @__PURE__ */ React2__namespace.createElement("ul", { className: "space-y-3" }, commentsList.map((comment) => {
      const { initial, color } = resolveCommentAuthor(comment);
      return /* @__PURE__ */ React2__namespace.createElement("li", { key: comment.id, className: "flex items-start gap-2.5 group" }, /* @__PURE__ */ React2__namespace.createElement(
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
          /* @__PURE__ */ React2__namespace.createElement("img", { src: comment.authorAvatar, alt: comment.authorName, className: "w-full h-full object-cover" })
        ) : /* @__PURE__ */ React2__namespace.createElement("span", null, initial)
      ), /* @__PURE__ */ React2__namespace.createElement("div", { className: "flex-1 bg-slate-100/70 hover:bg-slate-100 px-3.5 py-2.5 rounded-2xl max-w-[92%] transition-colors" }, /* @__PURE__ */ React2__namespace.createElement("div", { className: "flex items-center justify-between gap-2" }, /* @__PURE__ */ React2__namespace.createElement("p", { className: "text-xs sm:text-sm font-bold text-slate-900 leading-tight" }, comment.authorName), comment.createdAt && /* @__PURE__ */ React2__namespace.createElement("span", { className: "text-[11px] text-slate-400 font-normal leading-none shrink-0" }, comment.createdAt)), /* @__PURE__ */ React2__namespace.createElement("p", { className: "text-xs sm:text-sm text-slate-700 font-normal leading-relaxed mt-1 wrap-break-word" }, comment.content)));
    })), /* @__PURE__ */ React2__namespace.createElement("form", { onSubmit: handleCommentSubmit, className: "flex items-center gap-2.5 pt-1" }, (() => {
      const { initial: userInitial, color: userColor } = resolveCurrentUserAvatar(currentUser);
      return /* @__PURE__ */ React2__namespace.createElement(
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
          /* @__PURE__ */ React2__namespace.createElement("img", { src: currentUser.avatarSrc, alt: currentUser.name, className: "w-full h-full object-cover" })
        ) : /* @__PURE__ */ React2__namespace.createElement("span", null, userInitial)
      );
    })(), /* @__PURE__ */ React2__namespace.createElement("div", { className: "flex-1 relative flex items-center" }, /* @__PURE__ */ React2__namespace.createElement(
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
    ), /* @__PURE__ */ React2__namespace.createElement(
      "button",
      {
        type: "submit",
        disabled: !commentText.trim(),
        "aria-label": "Publicar coment\xE1rio",
        className: "absolute right-1.5 w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-lg text-[#0b3299] hover:bg-blue-50 active:scale-95 transition-all disabled:opacity-30 disabled:pointer-events-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299]"
      },
      /* @__PURE__ */ React2__namespace.createElement(lucideReact.Send, { className: "w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0", "aria-hidden": "true" })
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
var IntranetEventCard = React2__namespace.forwardRef(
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
    return /* @__PURE__ */ React2__namespace.createElement(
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
      /* @__PURE__ */ React2__namespace.createElement("div", { className: "flex items-start justify-between gap-3" }, /* @__PURE__ */ React2__namespace.createElement("div", { className: "flex items-center gap-3.5 sm:gap-4 min-w-0" }, /* @__PURE__ */ React2__namespace.createElement(
        "time",
        {
          dateTime: date instanceof Date ? date.toISOString().split("T")[0] : void 0,
          className: "w-13 h-13 sm:w-14 sm:h-14 rounded-xl flex flex-col items-center justify-center shrink-0 shadow-2xs select-none transition-transform duration-200 group-hover:scale-[1.02]",
          style: {
            backgroundColor: dateBadgeColor || "#0b3299"
          },
          "aria-label": `Data do evento: ${resolvedDay} de ${resolvedMonth}`
        },
        /* @__PURE__ */ React2__namespace.createElement("span", { className: "text-lg sm:text-xl font-bold text-white leading-none tracking-tight" }, resolvedDay),
        /* @__PURE__ */ React2__namespace.createElement("span", { className: "text-[10px] sm:text-[11px] font-bold text-white/95 uppercase tracking-wider leading-none mt-1" }, resolvedMonth)
      ), /* @__PURE__ */ React2__namespace.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React2__namespace.createElement("div", { className: "flex items-center gap-1.5 text-xs text-slate-500 font-medium" }, categoryIcon ?? /* @__PURE__ */ React2__namespace.createElement(lucideReact.Calendar, { className: "w-3.5 h-3.5 text-slate-500 shrink-0", "aria-hidden": "true" }), /* @__PURE__ */ React2__namespace.createElement("span", null, category)), /* @__PURE__ */ React2__namespace.createElement("h3", { className: "text-base sm:text-lg font-bold text-slate-900 leading-snug mt-0.5 truncate transition-colors group-hover:text-[#0b3299]" }, href && hasInteractiveAction ? /* @__PURE__ */ React2__namespace.createElement("a", { href, target, rel: resolvedRel, className: "hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3299] rounded" }, title) : title))), (badge || action) && /* @__PURE__ */ React2__namespace.createElement("div", { className: "shrink-0 flex items-center gap-2", onClick: (e) => hasInteractiveAction && e.stopPropagation() }, badge && /* @__PURE__ */ React2__namespace.createElement("span", { className: "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200/60 leading-none" }, badge), action)),
      effectiveDescription && /* @__PURE__ */ React2__namespace.createElement("p", { className: "text-xs sm:text-sm text-slate-500 leading-relaxed font-normal mt-4 sm:mt-5 wrap-break-word" }, effectiveDescription),
      children
    );
  }
);
IntranetEventCard.displayName = "IntranetEventCard";

exports.INTRANET_DEFAULT_CURRENT_USER = INTRANET_DEFAULT_CURRENT_USER;
exports.INTRANET_DEFAULT_NOTIFICATIONS = INTRANET_DEFAULT_NOTIFICATIONS;
exports.INTRANET_DEFAULT_POST_COMMENTS = INTRANET_DEFAULT_POST_COMMENTS;
exports.INTRANET_DEFAULT_SIDEBAR_ITEMS = INTRANET_DEFAULT_SIDEBAR_ITEMS;
exports.INTRANET_DEFAULT_USER = INTRANET_DEFAULT_USER;
exports.INTRANET_SAMPLE_POST = INTRANET_SAMPLE_POST;
exports.INTRANET_THEME_OPTIONS = INTRANET_THEME_OPTIONS;
exports.IntranetCard = IntranetCard;
exports.IntranetEventCard = IntranetEventCard;
exports.IntranetHeader = IntranetHeader;
exports.IntranetPost = IntranetPost;
exports.IntranetSidebar = IntranetSidebar;
exports.getIntranetSidebarContainerClass = getIntranetSidebarContainerClass;
exports.getIntranetSidebarItemClass = getIntranetSidebarItemClass;
exports.getIntranetSupportCardClass = getIntranetSupportCardClass;
//# sourceMappingURL=intranet.js.map
//# sourceMappingURL=intranet.js.map