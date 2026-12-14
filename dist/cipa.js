'use strict';

var React19 = require('react');
var framerMotion = require('framer-motion');
var clsx = require('clsx');
var tailwindMerge = require('tailwind-merge');
var lucideReact = require('lucide-react');
var Link = require('next/link');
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

var React19__namespace = /*#__PURE__*/_interopNamespace(React19);
var Link__default = /*#__PURE__*/_interopDefault(Link);

// src/components/cipa/CipaMotionProvider.tsx
function CipaMotionProvider({ children }) {
  return /* @__PURE__ */ React19__namespace.createElement(framerMotion.MotionConfig, { reducedMotion: "user" }, children);
}
function CipaFadeIn({
  children,
  delay = 0,
  y = 10,
  className = "",
  ...rest
}) {
  return /* @__PURE__ */ React19__namespace.createElement(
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
  return /* @__PURE__ */ React19__namespace.createElement(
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
  return /* @__PURE__ */ React19__namespace.createElement(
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
function cn(...inputs) {
  return tailwindMerge.twMerge(clsx.clsx(inputs));
}

// src/components/cipa/CipaButton.tsx
var VARIANT_CLASSES = {
  primary: "bg-cipa hover:bg-cipa-hover text-white font-bold px-4 py-2 shadow-sm",
  secondary: "bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold px-4 py-2",
  inverse: "bg-white hover:bg-gray-100 text-cipa font-bold px-3.5 py-1.5 shadow-sm",
  outline: "bg-white hover:bg-cipa/10 text-cipa border border-cipa font-bold px-4 py-2"
};
var CipaButton = React19__namespace.forwardRef(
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
    return /* @__PURE__ */ React19__namespace.createElement(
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
      label && /* @__PURE__ */ React19__namespace.createElement("span", null, label),
      icon
    );
  }
);
CipaButton.displayName = "CipaButton";
function CipaAccessibilityBar({ persistStorage = true, onFontSizeChange, onHighContrastChange, className, ...props }) {
  const [fontSize, setFontSize] = React19__namespace.useState(100);
  const [highContrast, setHighContrast] = React19__namespace.useState(false);
  React19__namespace.useEffect(() => {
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
  return /* @__PURE__ */ React19__namespace.createElement(
    "div",
    {
      role: "region",
      "aria-label": "Barra de ferramentas de acessibilidade",
      className: cn("accessibility-bar bg-white text-black border-b border-gray-200 py-1.5 px-4 text-xs select-none", className),
      ...props
    },
    /* @__PURE__ */ React19__namespace.createElement("div", { className: "max-w-295 mx-auto flex flex-wrap items-center justify-between sm:justify-end gap-3 sm:gap-4" }, /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex items-center gap-1.5" }, /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-gray-700 font-medium mr-1" }, "Fonte (", fontSize, "%):"), /* @__PURE__ */ React19__namespace.createElement(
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
    ), /* @__PURE__ */ React19__namespace.createElement(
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
    ), /* @__PURE__ */ React19__namespace.createElement(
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
    )), /* @__PURE__ */ React19__namespace.createElement(
      "button",
      {
        type: "button",
        onClick: toggleHighContrast,
        "aria-pressed": highContrast,
        className: "flex items-center gap-2 bg-white hover:bg-gray-100 text-black px-3 py-1 rounded border border-zinc-700 transition-colors font-medium text-xs cursor-pointer"
      },
      /* @__PURE__ */ React19__namespace.createElement(lucideReact.Contrast, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": "true" }),
      /* @__PURE__ */ React19__namespace.createElement("span", null, "Alto contraste: ", /* @__PURE__ */ React19__namespace.createElement("strong", { className: "font-semibold" }, highContrast ? "ativado" : "desativado"))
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
  return /* @__PURE__ */ React19__namespace.createElement(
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
    /* @__PURE__ */ React19__namespace.createElement("span", { className: "flex items-center justify-center gap-2 text-xs text-white font-bold" }, /* @__PURE__ */ React19__namespace.createElement(
      lucideReact.TriangleAlert,
      {
        className: "w-4 h-4 shrink-0 text-white",
        "aria-hidden": "true"
      }
    ), /* @__PURE__ */ React19__namespace.createElement("span", null, message)),
    /* @__PURE__ */ React19__namespace.createElement(
      CipaButton,
      {
        variant: "inverse",
        className: "text-xs sm:text-sm shrink-0 px-3 py-1",
        onClick: handleClick,
        title: buttonTitle,
        icon: /* @__PURE__ */ React19__namespace.createElement(lucideReact.ArrowRight, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": "true" })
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
  return /* @__PURE__ */ React19__namespace.createElement("li", null, /* @__PURE__ */ React19__namespace.createElement(
    Link__default.default,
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
  const [isOpen, setIsOpen] = React19__namespace.useState(false);
  const headerRef = React19__namespace.useRef(null);
  const toggleMenu = () => setIsOpen((prev) => !prev);
  React19__namespace.useEffect(() => {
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
  return /* @__PURE__ */ React19__namespace.createElement(
    "div",
    {
      ref: headerRef,
      className: cn("sticky top-0 z-50 bg-white shadow-sm relative", className),
      ...props
    },
    /* @__PURE__ */ React19__namespace.createElement("header", { className: "max-w-[1180px] mx-auto px-6 py-4 flex items-center justify-between gap-4" }, /* @__PURE__ */ React19__namespace.createElement(
      Link__default.default,
      {
        href: homeHref,
        onClick: (e) => handleItemClick(e, homeHref),
        className: "flex items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cipa"
      },
      logo ?? /* @__PURE__ */ React19__namespace.createElement(
        "img",
        {
          src: logoSrc,
          alt: `Logo ${brandTitle}`,
          width: 30,
          height: 30,
          className: "w-[30px] h-[30px] object-contain"
        }
      ),
      /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-col" }, /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-base font-bold leading-tight text-gray-900" }, brandTitle), /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-[0.55rem] text-gray-600" }, brandSubtitle))
    ), /* @__PURE__ */ React19__namespace.createElement("nav", { "aria-label": "Navega\xE7\xE3o principal", className: "hidden md:block" }, /* @__PURE__ */ React19__namespace.createElement("ul", { className: "flex items-center gap-1.5 lg:gap-3 transition-all duration-300" }, items.map((item) => /* @__PURE__ */ React19__namespace.createElement(
      NavLinkItem,
      {
        key: item.href,
        item,
        isActive: isNavItemActive(activeHref, item.href),
        variant: "desktop",
        onClick: (e) => handleItemClick(e, item.href, item)
      }
    )))), /* @__PURE__ */ React19__namespace.createElement(
      "button",
      {
        type: "button",
        onClick: toggleMenu,
        "aria-expanded": isOpen,
        "aria-controls": "cipa-mobile-menu",
        className: "md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-cipa transition-colors cursor-pointer",
        "aria-label": isOpen ? "Fechar menu" : "Abrir menu"
      },
      isOpen ? /* @__PURE__ */ React19__namespace.createElement(lucideReact.X, { className: "w-6 h-6" }) : /* @__PURE__ */ React19__namespace.createElement(lucideReact.Menu, { className: "w-6 h-6" })
    )),
    /* @__PURE__ */ React19__namespace.createElement(
      "div",
      {
        id: "cipa-mobile-menu",
        className: `absolute top-full left-0 w-full md:hidden grid transition-all duration-300 ease-in-out bg-white border-gray-100 shadow-xl z-50 ${isOpen ? "grid-rows-[1fr] opacity-100 border-t py-4 pointer-events-auto" : "grid-rows-[0fr] opacity-0 border-t-0 py-0 pointer-events-none"}`
      },
      /* @__PURE__ */ React19__namespace.createElement("div", { className: "overflow-hidden px-6" }, /* @__PURE__ */ React19__namespace.createElement("ul", { className: "flex flex-col gap-2" }, items.map((item) => /* @__PURE__ */ React19__namespace.createElement(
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
  return /* @__PURE__ */ React19__namespace.createElement(
    "footer",
    {
      className: cn(
        "flex flex-col justify-center items-center text-center gap-1.5 bg-gray-100 border-t border-gray-200 py-8 px-6 mt-auto",
        className
      ),
      ...props
    },
    /* @__PURE__ */ React19__namespace.createElement("p", { className: "text-[13px] font-medium text-gray-800" }, institutionLabel),
    /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-gray-500" }, /* @__PURE__ */ React19__namespace.createElement(
      "a",
      {
        className: "hover:text-cipa hover:underline transition-colors cursor-pointer",
        href: `mailto:${email}`
      },
      email
    ), /* @__PURE__ */ React19__namespace.createElement("span", { "aria-hidden": "true" }, "\xB7"), /* @__PURE__ */ React19__namespace.createElement(
      Link__default.default,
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
  return /* @__PURE__ */ React19__namespace.createElement(
    Link__default.default,
    {
      href,
      onClick,
      className: cn(
        "inline-flex items-center gap-1.5 w-fit h-8 px-2 -ml-2 rounded-lg text-cipa hover:bg-cipa/10 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cipa transition-colors cursor-pointer",
        className
      )
    },
    /* @__PURE__ */ React19__namespace.createElement(lucideReact.ArrowLeft, { size: 14, "aria-hidden": "true" }),
    /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-xs font-bold" }, label)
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
  return /* @__PURE__ */ React19__namespace.createElement(
    "div",
    {
      className: cn(
        "flex flex-col gap-3 pt-2 pb-6",
        showBorder ? "mb-6 border-b border-gray-200" : "mb-2",
        className
      ),
      ...props
    },
    !hideBackLink && /* @__PURE__ */ React19__namespace.createElement(
      CipaBackLink,
      {
        href: backHref,
        label: backLabel,
        onClick: onBackClick
      }
    ),
    /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-col md:flex-row md:items-end justify-between gap-4" }, /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-col gap-2" }, badge && /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-cipa text-xs uppercase font-bold tracking-widest" }, badge), /* @__PURE__ */ React19__namespace.createElement("h1", { className: "text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight" }, title), description && /* @__PURE__ */ React19__namespace.createElement("p", { className: "text-sm text-gray-600 max-w-[68ch] leading-relaxed" }, description)), actions && /* @__PURE__ */ React19__namespace.createElement("div", { className: "shrink-0" }, actions))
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
  return /* @__PURE__ */ React19__namespace.createElement(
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
    /* @__PURE__ */ React19__namespace.createElement("div", { className: "relative w-full aspect-video flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#f5f5f7] to-[#eaf6f0] border-b border-dashed border-gray-200 p-4 overflow-hidden" }, /* @__PURE__ */ React19__namespace.createElement("div", { className: "w-11 h-11 rounded-full bg-white/90 shadow-sm flex items-center justify-center text-cipa group-hover:scale-110 group-hover:bg-cipa group-hover:text-white transition-all" }, /* @__PURE__ */ React19__namespace.createElement(lucideReact.PlayCircle, { className: "w-6 h-6", "aria-hidden": "true" })), /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-xs text-gray-500 font-medium" }, isAvailable ? "Clique para assistir" : "Pr\xE9via do conte\xFAdo"), duration && /* @__PURE__ */ React19__namespace.createElement("span", { className: "absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 bg-black/75 text-white text-[10px] font-bold px-2 py-0.5 rounded-full" }, /* @__PURE__ */ React19__namespace.createElement(lucideReact.Clock, { className: "w-3 h-3", "aria-hidden": "true" }), duration), hasCaptions && /* @__PURE__ */ React19__namespace.createElement(
      "span",
      {
        title: "Legendado em Portugu\xEAs (CC)",
        className: "absolute top-2.5 left-2.5 inline-flex items-center gap-1 bg-white/90 text-gray-800 border border-gray-200 text-[10px] font-bold px-2 py-0.5 rounded-full"
      },
      /* @__PURE__ */ React19__namespace.createElement(lucideReact.Captions, { className: "w-3 h-3 text-cipa", "aria-hidden": "true" }),
      "CC"
    )),
    /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-1 flex-col justify-between gap-3 p-4" }, /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-col gap-1.5" }, /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex items-center justify-between gap-2" }, /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-cipa" }, category), /* @__PURE__ */ React19__namespace.createElement(
      "span",
      {
        className: `text-[10px] font-semibold px-2 py-0.5 rounded-full ${isAvailable ? "bg-green-50 text-cipa" : "bg-gray-100 text-gray-600 italic"}`
      },
      status
    )), /* @__PURE__ */ React19__namespace.createElement("h2", { className: "font-bold text-sm text-gray-900 group-hover:text-cipa transition-colors line-clamp-2" }, videoTitle), description && /* @__PURE__ */ React19__namespace.createElement("p", { className: "text-xs text-gray-600 leading-relaxed line-clamp-2" }, description)))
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
  const [copied, setCopied] = React19__namespace.useState(false);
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
    return /* @__PURE__ */ React19__namespace.createElement(
      "div",
      {
        className: cn(
          "flex flex-col gap-2.5 bg-[#f5f5f7] p-5 rounded-xl border border-gray-200/80",
          className
        )
      },
      /* @__PURE__ */ React19__namespace.createElement("h2", { className: "font-bold text-base sm:text-lg text-gray-900" }, title),
      description && /* @__PURE__ */ React19__namespace.createElement("p", { className: "text-sm text-gray-700 leading-relaxed" }, description),
      list && list.length > 0 && /* @__PURE__ */ React19__namespace.createElement("ul", { className: "flex flex-col gap-1 list-disc pl-4 mt-1" }, list.map((item, key) => /* @__PURE__ */ React19__namespace.createElement("li", { className: "text-sm text-gray-700", key }, item)))
    );
  }
  if (variant === "quick-access") {
    const content = /* @__PURE__ */ React19__namespace.createElement(
      "article",
      {
        className: cn(
          "w-full h-full flex flex-col justify-between p-5 gap-3 bg-white rounded-xl border border-gray-200 shadow-sm group-hover:border-cipa/60 group-hover:shadow-md transition-all",
          className
        )
      },
      /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-col items-start gap-2.5" }, icon && /* @__PURE__ */ React19__namespace.createElement("span", { className: "p-2.5 rounded-lg bg-cipa/10 text-cipa group-hover:bg-cipa/15 transition-colors" }, icon), /* @__PURE__ */ React19__namespace.createElement("h3", { className: "font-bold text-sm text-gray-900 group-hover:text-cipa transition-colors" }, title), description && /* @__PURE__ */ React19__namespace.createElement("p", { className: "text-xs text-gray-600 leading-relaxed" }, description)),
      /* @__PURE__ */ React19__namespace.createElement("span", { className: "inline-flex items-center gap-1 text-xs font-bold text-cipa pt-1 group-hover:translate-x-0.5 transition-transform" }, actionLabel || "Acessar", /* @__PURE__ */ React19__namespace.createElement(lucideReact.ArrowRight, { size: 13, "aria-hidden": "true" }))
    );
    if (href) {
      return /* @__PURE__ */ React19__namespace.createElement(
        Link__default.default,
        {
          href,
          onClick,
          className: "group w-full h-full flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cipa rounded-xl"
        },
        content
      );
    }
    return /* @__PURE__ */ React19__namespace.createElement(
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
    return /* @__PURE__ */ React19__namespace.createElement(
      "article",
      {
        className: cn(
          "flex flex-1 flex-col justify-between gap-4 rounded-2xl p-6 border transition-all",
          isHighlight ? "bg-cipa text-white border-cipa shadow-md" : "bg-white text-gray-900 border-gray-200 shadow-sm",
          className
        )
      },
      /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-col gap-3" }, /* @__PURE__ */ React19__namespace.createElement("h2", { className: "flex items-center gap-2.5 text-base font-bold" }, icon, /* @__PURE__ */ React19__namespace.createElement("span", null, title)), isMailLink && href ? /* @__PURE__ */ React19__namespace.createElement(
        "a",
        {
          href,
          className: "text-sm font-bold text-cipa underline hover:opacity-80 break-all mt-1"
        },
        description
      ) : description && /* @__PURE__ */ React19__namespace.createElement(
        "p",
        {
          className: cn(
            "text-sm leading-relaxed font-normal",
            isHighlight ? "text-white/95" : "text-gray-600"
          )
        },
        description
      )),
      copyValue && !isHighlight && /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-wrap items-center gap-2 pt-2" }, /* @__PURE__ */ React19__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: () => void handleCopy(),
          className: "inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors cursor-pointer"
        },
        copied ? /* @__PURE__ */ React19__namespace.createElement(React19__namespace.Fragment, null, /* @__PURE__ */ React19__namespace.createElement(lucideReact.Check, { className: "w-3.5 h-3.5 text-cipa" }), /* @__PURE__ */ React19__namespace.createElement("span", null, "E-mail copiado!")) : /* @__PURE__ */ React19__namespace.createElement(React19__namespace.Fragment, null, /* @__PURE__ */ React19__namespace.createElement(lucideReact.Copy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ React19__namespace.createElement("span", null, actionLabel || "Copiar e-mail"))
      )),
      isHighlight && href && /* @__PURE__ */ React19__namespace.createElement("div", { className: "pt-2" }, /* @__PURE__ */ React19__namespace.createElement(
        "a",
        {
          href,
          className: "inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-full bg-white text-cipa hover:bg-gray-100 transition-colors shadow-sm"
        },
        /* @__PURE__ */ React19__namespace.createElement("span", null, actionLabel || "Entrar em contato"),
        /* @__PURE__ */ React19__namespace.createElement(lucideReact.ExternalLink, { className: "w-3.5 h-3.5 shrink-0" })
      ))
    );
  }
  if (variant === "topic") {
    return /* @__PURE__ */ React19__namespace.createElement(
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
      /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-col gap-1.5" }, /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex items-center justify-between gap-2" }, /* @__PURE__ */ React19__namespace.createElement("h2", { className: "text-sm font-bold" }, title), /* @__PURE__ */ React19__namespace.createElement(
        lucideReact.Info,
        {
          className: cn(
            "w-4 h-4 shrink-0",
            selected ? "text-white" : "text-cipa"
          ),
          "aria-hidden": "true"
        }
      )), description && /* @__PURE__ */ React19__namespace.createElement(
        "p",
        {
          className: cn(
            "text-xs leading-relaxed",
            selected ? "text-white/90" : "text-gray-600"
          )
        },
        description
      )),
      /* @__PURE__ */ React19__namespace.createElement(
        "span",
        {
          className: cn(
            "text-[11px] font-bold inline-flex items-center gap-1",
            selected ? "text-white underline" : "text-cipa"
          )
        },
        selected ? "Ocultar resumo" : actionLabel || "Saiba mais",
        /* @__PURE__ */ React19__namespace.createElement(lucideReact.ArrowRight, { className: "w-3 h-3", "aria-hidden": "true" })
      )
    );
  }
  const hasRole = Boolean(role && role !== "\u2014");
  return /* @__PURE__ */ React19__namespace.createElement(
    "article",
    {
      className: cn(
        "flex flex-col items-center bg-white rounded-xl border border-gray-200 p-3 shadow-sm hover:border-cipa/50 transition-all",
        className
      )
    },
    /* @__PURE__ */ React19__namespace.createElement("div", { className: "w-full aspect-[3/4] max-h-40 flex flex-col text-center items-center justify-center rounded-lg gap-2 bg-[#f5f5f7] border border-dashed border-gray-300 p-3 overflow-hidden" }, photoUrl ? /* @__PURE__ */ React19__namespace.createElement(
      "img",
      {
        src: photoUrl,
        alt: title,
        loading: "lazy",
        decoding: "async",
        className: "w-full h-full object-cover rounded-md"
      }
    ) : /* @__PURE__ */ React19__namespace.createElement(React19__namespace.Fragment, null, /* @__PURE__ */ React19__namespace.createElement("div", { className: "w-11 h-11 rounded-full bg-cipa/10 text-cipa flex items-center justify-center font-bold text-xs" }, getInitials(title)), /* @__PURE__ */ React19__namespace.createElement("span", { className: "inline-flex items-center gap-1 text-[11px] text-gray-500 font-normal" }, /* @__PURE__ */ React19__namespace.createElement(lucideReact.UserRound, { className: "w-3 h-3", "aria-hidden": "true" }), "Foto da equipe"))),
    /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-col text-center gap-0.5 pt-2.5 px-1" }, /* @__PURE__ */ React19__namespace.createElement("p", { className: "font-bold text-xs text-gray-900 leading-snug" }, title), /* @__PURE__ */ React19__namespace.createElement("p", { className: "text-[11px] text-gray-500" }, unit && unit !== "\u2014" ? unit : "SMUL"), hasRole && /* @__PURE__ */ React19__namespace.createElement("span", { className: "mt-1 inline-block text-[10px] font-bold text-cipa bg-cipa/10 px-2 py-0.5 rounded-full" }, role))
  );
}
function CipaAccordion({
  items,
  defaultOpenId,
  className,
  ...props
}) {
  const [openId, setOpenId] = React19__namespace.useState(
    defaultOpenId !== void 0 ? defaultOpenId : items[0]?.id ?? null
  );
  return /* @__PURE__ */ React19__namespace.createElement("div", { className: cn("flex flex-col gap-2.5", className), ...props }, items.map((item) => {
    const isOpen = openId === item.id;
    return /* @__PURE__ */ React19__namespace.createElement(
      "div",
      {
        key: item.id,
        className: "bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
      },
      /* @__PURE__ */ React19__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: () => setOpenId(isOpen ? null : item.id),
          "aria-expanded": isOpen,
          "aria-controls": `cipa-accordion-panel-${item.id}`,
          className: "w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-gray-900 hover:bg-gray-50/80 transition-colors cursor-pointer"
        },
        /* @__PURE__ */ React19__namespace.createElement("span", null, item.question),
        /* @__PURE__ */ React19__namespace.createElement(
          lucideReact.ChevronDown,
          {
            className: `w-4 h-4 text-cipa shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`,
            "aria-hidden": "true"
          }
        )
      ),
      /* @__PURE__ */ React19__namespace.createElement(framerMotion.AnimatePresence, { initial: false }, isOpen && /* @__PURE__ */ React19__namespace.createElement(
        framerMotion.motion.div,
        {
          id: `cipa-accordion-panel-${item.id}`,
          initial: { height: 0, opacity: 0 },
          animate: { height: "auto", opacity: 1 },
          exit: { height: 0, opacity: 0 },
          transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
          className: "overflow-hidden"
        },
        /* @__PURE__ */ React19__namespace.createElement("p", { className: "px-5 pb-4 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100" }, item.answer)
      ))
    );
  }));
}
var CipaTempCampaignsContext = React19__namespace.createContext({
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
  const [tempCampaigns, setTempCampaigns] = React19__namespace.useState([]);
  const campaignsRef = React19__namespace.useRef([]);
  campaignsRef.current = tempCampaigns;
  const addTempCampaign = React19__namespace.useCallback((campaign) => {
    setTempCampaigns((prev) => [campaign, ...prev]);
  }, []);
  const clearTempCampaigns = React19__namespace.useCallback(() => {
    setTempCampaigns((prev) => {
      revokeCampaignUrls(prev);
      return [];
    });
  }, []);
  React19__namespace.useEffect(() => {
    return () => {
      revokeCampaignUrls(campaignsRef.current);
    };
  }, []);
  return /* @__PURE__ */ React19__namespace.createElement(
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
  return React19__namespace.useContext(CipaTempCampaignsContext);
}
function CipaCampaignArt({
  slide,
  campaignTitle,
  dateBadge,
  inModal = false
}) {
  const [desktopError, setDesktopError] = React19__namespace.useState(false);
  const [mobileError, setMobileError] = React19__namespace.useState(false);
  const mobileSrc = slide.mobileSrc || slide.desktopSrc;
  const accessibleAlt = slide.accessibleText?.trim() || (slide.caption ? `${campaignTitle} \u2014 ${slide.caption}` : campaignTitle);
  React19__namespace.useEffect(() => {
    setDesktopError(false);
    setMobileError(false);
  }, [slide.desktopSrc, slide.mobileSrc]);
  const sizeClasses = inModal ? "w-[min(100%,calc((82vh_-_11rem)*9/16))] md:w-[min(100%,calc((82vh_-_11rem)*16/9))] aspect-[9/16] md:aspect-video rounded-2xl shadow-md" : "w-full max-w-[260px] md:max-w-none mx-auto aspect-[9/16] md:aspect-video rounded-xl";
  return /* @__PURE__ */ React19__namespace.createElement(
    "div",
    {
      className: `relative overflow-hidden bg-[#eaf6f6] select-none ${sizeClasses}`
    },
    /* @__PURE__ */ React19__namespace.createElement("div", { className: "hidden md:flex relative w-full h-full items-center justify-center" }, !slide.desktopSrc || desktopError ? /* @__PURE__ */ React19__namespace.createElement("div", { className: "w-full h-full flex flex-col items-center justify-center text-center border-2 border-dashed border-gray-300 bg-[#f5f5f7] p-6 gap-2" }, /* @__PURE__ */ React19__namespace.createElement(
      lucideReact.ImageIcon,
      {
        className: inModal ? "w-11 h-11 text-gray-400" : "w-7 h-7 text-gray-400",
        "aria-hidden": "true"
      }
    ), /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-[11px] uppercase font-bold tracking-wider text-cipa" }, dateBadge), /* @__PURE__ */ React19__namespace.createElement(
      "p",
      {
        className: `font-bold text-gray-800 ${inModal ? "text-base" : "text-xs line-clamp-1"}`
      },
      slide.caption || campaignTitle
    )) : /* @__PURE__ */ React19__namespace.createElement(React19__namespace.Fragment, null, /* @__PURE__ */ React19__namespace.createElement(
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
    ), /* @__PURE__ */ React19__namespace.createElement(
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
    /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex md:hidden relative w-full h-full items-center justify-center" }, !mobileSrc || mobileError ? /* @__PURE__ */ React19__namespace.createElement("div", { className: "w-full h-full flex flex-col items-center justify-center text-center border-2 border-dashed border-gray-300 bg-[#f5f5f7] p-5 gap-2.5" }, /* @__PURE__ */ React19__namespace.createElement(
      lucideReact.ImageIcon,
      {
        className: inModal ? "w-10 h-10 text-gray-400" : "w-7 h-7 text-gray-400",
        "aria-hidden": "true"
      }
    ), /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-[11px] uppercase font-bold tracking-wider text-cipa" }, dateBadge), /* @__PURE__ */ React19__namespace.createElement(
      "p",
      {
        className: `font-bold text-gray-800 ${inModal ? "text-sm" : "text-xs line-clamp-2"}`
      },
      slide.caption || campaignTitle
    )) : /* @__PURE__ */ React19__namespace.createElement(React19__namespace.Fragment, null, /* @__PURE__ */ React19__namespace.createElement(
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
    ), /* @__PURE__ */ React19__namespace.createElement(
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
  return /* @__PURE__ */ React19__namespace.createElement(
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
    /* @__PURE__ */ React19__namespace.createElement(
      "div",
      {
        "aria-hidden": "true",
        className: "campaign-timeline-dot absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-cipa ring-4 ring-white shadow-sm z-10"
      }
    ),
    /* @__PURE__ */ React19__namespace.createElement(
      "div",
      {
        className: isLeft ? "md:col-start-1 md:pr-4" : "md:col-start-2 md:pl-4"
      },
      /* @__PURE__ */ React19__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: () => onOpen(campaign),
          "aria-label": `Abrir campanha de ${campaign.dateFormatted}: ${campaign.title}`,
          className: "campaign-card-btn w-full text-left group bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm hover:shadow-md hover:border-cipa/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-cipa transition-all cursor-pointer flex flex-col gap-4"
        },
        coverSlide && /* @__PURE__ */ React19__namespace.createElement("div", { className: "relative w-full overflow-hidden rounded-xl" }, /* @__PURE__ */ React19__namespace.createElement(
          CipaCampaignArt,
          {
            slide: coverSlide,
            campaignTitle: campaign.title,
            dateBadge: campaign.dateFormatted
          }
        ), campaign.images.length > 1 && /* @__PURE__ */ React19__namespace.createElement("span", { className: "absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 bg-black/75 text-white text-[11px] font-bold px-2.5 py-1 rounded-full backdrop-blur-sm" }, /* @__PURE__ */ React19__namespace.createElement(lucideReact.Images, { className: "w-3.5 h-3.5", "aria-hidden": "true" }), campaign.images.length, " cartazes"), /* @__PURE__ */ React19__namespace.createElement("div", { className: "campaign-zoom-overlay absolute inset-0 z-20 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center rounded-xl" }, /* @__PURE__ */ React19__namespace.createElement("span", { className: "campaign-zoom-pill inline-flex items-center gap-1.5 bg-white text-gray-900 text-xs font-bold px-3.5 py-2 rounded-full shadow" }, /* @__PURE__ */ React19__namespace.createElement(lucideReact.ZoomIn, { className: "w-4 h-4", "aria-hidden": "true" }), "Abrir campanha"))),
        /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-col gap-2" }, /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-wrap items-center gap-2" }, /* @__PURE__ */ React19__namespace.createElement("span", { className: "inline-flex items-center gap-1 text-xs font-bold text-cipa bg-cipa/10 px-2.5 py-1 rounded-full whitespace-nowrap" }, /* @__PURE__ */ React19__namespace.createElement(lucideReact.Calendar, { className: "w-3 h-3 shrink-0", "aria-hidden": "true" }), campaign.dateFormatted), /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-[11px] font-medium text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full whitespace-nowrap" }, campaign.tag)), /* @__PURE__ */ React19__namespace.createElement("h2", { className: "text-base sm:text-lg font-bold text-gray-900 group-hover:text-cipa transition-colors" }, campaign.title), /* @__PURE__ */ React19__namespace.createElement("p", { className: "text-xs text-gray-600 leading-relaxed" }, campaign.description))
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
  const onCloseRef = React19.useRef(onClose);
  const onArrowLeftRef = React19.useRef(onArrowLeft);
  const onArrowRightRef = React19.useRef(onArrowRight);
  onCloseRef.current = onClose;
  onArrowLeftRef.current = onArrowLeft;
  onArrowRightRef.current = onArrowRight;
  React19.useEffect(() => {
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
  const [currentSlide, setCurrentSlide] = React19__namespace.useState(0);
  const [dragOffsetX, setDragOffsetX] = React19__namespace.useState(0);
  const [isDragging, setIsDragging] = React19__namespace.useState(false);
  const carouselViewportRef = React19__namespace.useRef(null);
  const modalBoxRef = React19__namespace.useRef(null);
  const dragStateRef = React19__namespace.useRef({
    pointerId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    startTime: 0,
    lockedAxis: null,
    captured: false
  });
  React19__namespace.useEffect(() => {
    setCurrentSlide(0);
    setDragOffsetX(0);
    setIsDragging(false);
  }, [campaign?.id]);
  const totalSlides = campaign?.images.length ?? 0;
  const hasMultipleSlides = totalSlides > 1;
  const activeSlide = campaign?.images[currentSlide] ?? campaign?.images[0];
  const prevSlide = React19__namespace.useCallback(() => {
    if (!campaign || campaign.images.length <= 1) return;
    setCurrentSlide(
      (prev) => prev === 0 ? campaign.images.length - 1 : prev - 1
    );
  }, [campaign]);
  const nextSlide = React19__namespace.useCallback(() => {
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
  const handlePointerDown = React19__namespace.useCallback(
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
  const handlePointerMove = React19__namespace.useCallback(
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
  const handlePointerEnd = React19__namespace.useCallback(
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
  return /* @__PURE__ */ React19__namespace.createElement(framerMotion.AnimatePresence, null, campaign && activeSlide && /* @__PURE__ */ React19__namespace.createElement(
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
    /* @__PURE__ */ React19__namespace.createElement(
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
      /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex items-start sm:items-center justify-between gap-3 sm:gap-4 px-4 sm:px-7 py-3.5 sm:py-4 border-b border-gray-100 shrink-0" }, /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-col gap-1 min-w-0" }, /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1" }, /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-xs font-bold text-cipa whitespace-nowrap" }, campaign.dateFormatted, /* @__PURE__ */ React19__namespace.createElement("span", { className: "hidden sm:inline" }, " ", "(", campaign.dateLabel, " de ", campaign.year, ")")), /* @__PURE__ */ React19__namespace.createElement("span", { className: "hidden sm:inline text-xs text-gray-300" }, "\u2022"), /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-xs text-gray-500 whitespace-nowrap" }, campaign.tag), hasMultipleSlides && /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-[11px] font-bold bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full whitespace-nowrap" }, currentSlide + 1, " / ", totalSlides)), /* @__PURE__ */ React19__namespace.createElement("h2", { className: "text-sm sm:text-xl font-bold text-gray-900 line-clamp-2 sm:truncate leading-snug" }, campaign.title)), /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex items-center gap-2 shrink-0" }, !campaign.id.startsWith("temp-") && /* @__PURE__ */ React19__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: () => void handleShareCampaign(),
          "aria-label": "Copiar link desta campanha",
          title: "Copiar link desta campanha",
          className: "inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors cursor-pointer"
        },
        /* @__PURE__ */ React19__namespace.createElement(lucideReact.Share2, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
        /* @__PURE__ */ React19__namespace.createElement("span", { className: "hidden md:inline" }, "Copiar link")
      ), /* @__PURE__ */ React19__namespace.createElement(
        "a",
        {
          href: activeSlide.desktopSrc,
          download: `cipa-cartaz-${campaign.folderName}-${currentSlide + 1}`,
          "aria-label": "Baixar cartaz atual",
          title: "Baixar cartaz atual",
          className: "inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors"
        },
        /* @__PURE__ */ React19__namespace.createElement(lucideReact.Download, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
        /* @__PURE__ */ React19__namespace.createElement("span", { className: "hidden md:inline" }, "Baixar cartaz")
      ), /* @__PURE__ */ React19__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: onClose,
          "aria-label": "Fechar pop-up da campanha",
          className: "p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors shrink-0 cursor-pointer"
        },
        /* @__PURE__ */ React19__namespace.createElement(lucideReact.X, { className: "w-5 h-5" })
      ))),
      /* @__PURE__ */ React19__namespace.createElement("div", { className: "relative flex-1 min-h-0 overflow-hidden bg-[#fbfbfd]" }, hasMultipleSlides && /* @__PURE__ */ React19__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: prevSlide,
          "aria-label": "Cartaz anterior",
          className: "absolute left-1.5 sm:left-5 top-1/2 -translate-y-1/2 z-20 p-1.5 sm:p-3 rounded-full bg-white/95 hover:bg-white text-gray-900 border border-gray-200 shadow-md transition-transform hover:scale-105 cursor-pointer"
        },
        /* @__PURE__ */ React19__namespace.createElement(lucideReact.ChevronLeft, { className: "w-4 h-4 sm:w-5 sm:h-5" })
      ), /* @__PURE__ */ React19__namespace.createElement(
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
        /* @__PURE__ */ React19__namespace.createElement(
          "div",
          {
            style: {
              transform: `translate3d(calc(${-currentSlide * 100}% + ${dragOffsetX}px), 0, 0)`,
              transition: isDragging ? "none" : "transform 300ms cubic-bezier(0.22, 1, 0.36, 1)"
            },
            className: "flex w-full h-full will-change-transform"
          },
          campaign.images.map((slide, idx) => /* @__PURE__ */ React19__namespace.createElement(
            "div",
            {
              key: `${campaign.id}-${idx}`,
              "aria-hidden": idx !== currentSlide,
              className: "w-full h-full shrink-0 flex items-center justify-center px-3 sm:px-14 py-4"
            },
            /* @__PURE__ */ React19__namespace.createElement(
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
      ), hasMultipleSlides && /* @__PURE__ */ React19__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: nextSlide,
          "aria-label": "Pr\xF3ximo cartaz",
          className: "absolute right-1.5 sm:right-5 top-1/2 -translate-y-1/2 z-20 p-1.5 sm:p-3 rounded-full bg-white/95 hover:bg-white text-gray-900 border border-gray-200 shadow-md transition-transform hover:scale-105 cursor-pointer"
        },
        /* @__PURE__ */ React19__namespace.createElement(lucideReact.ChevronRight, { className: "w-4 h-4 sm:w-5 sm:h-5" })
      )),
      /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-col sm:flex-row items-center justify-between gap-3 px-5 sm:px-7 py-3.5 border-t border-gray-100 shrink-0" }, /* @__PURE__ */ React19__namespace.createElement("p", { className: "text-xs text-gray-600 text-center sm:text-left line-clamp-2" }, activeSlide.caption || campaign.description), hasMultipleSlides && /* @__PURE__ */ React19__namespace.createElement(
        "div",
        {
          className: "flex items-center gap-2 shrink-0",
          role: "tablist",
          "aria-label": "P\xE1ginas da campanha"
        },
        campaign.images.map((_, idx) => {
          const isCurrent = idx === currentSlide;
          return /* @__PURE__ */ React19__namespace.createElement(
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
  return /* @__PURE__ */ React19__namespace.createElement(
    framerMotion.motion.div,
    {
      layout: true,
      initial: { opacity: 0, y: 10 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, scale: 0.96 },
      transition: { duration: 0.2 },
      className: "flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-3.5 shadow-sm"
    },
    /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-col sm:flex-row items-start sm:items-center gap-3" }, /* @__PURE__ */ React19__namespace.createElement("div", { className: "relative w-full sm:w-24 h-24 rounded-lg overflow-hidden bg-[#f5f5f7] border border-gray-200 shrink-0" }, /* @__PURE__ */ React19__namespace.createElement(
      "img",
      {
        src: slide.previewUrl,
        alt: `Pr\xE9via do cartaz ${index + 1}`,
        className: "w-full h-full object-contain"
      }
    ), /* @__PURE__ */ React19__namespace.createElement("span", { className: "absolute top-1 left-1 text-[10px] font-bold bg-cipa text-white px-1.5 py-0.5 rounded-full" }, index === 0 ? "Capa" : `#${index + 1}`)), /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex-1 w-full flex flex-col gap-2 min-w-0" }, /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-wrap items-center justify-between gap-2" }, /* @__PURE__ */ React19__namespace.createElement("p", { className: "text-xs font-bold text-gray-800 truncate max-w-xs" }, slide.file.name), /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-wrap items-center gap-1.5", role: "status" }, slide.ocrStatus === "processing" && /* @__PURE__ */ React19__namespace.createElement("span", { className: "inline-flex items-center gap-1 text-[11px] font-semibold bg-cipa/10 text-cipa px-2.5 py-0.5 rounded-full" }, /* @__PURE__ */ React19__namespace.createElement(lucideReact.Loader2, { className: "w-3 h-3 animate-spin", "aria-hidden": "true" }), "Lendo texto (", slide.ocrProgress, "%)"), slide.ocrStatus === "done" && /* @__PURE__ */ React19__namespace.createElement("span", { className: "inline-flex items-center gap-1 text-[11px] font-semibold bg-green-50 text-cipa px-2.5 py-0.5 rounded-full" }, /* @__PURE__ */ React19__namespace.createElement(lucideReact.FileText, { className: "w-3 h-3", "aria-hidden": "true" }), "Texto extra\xEDdo via OCR"), slide.ocrStatus === "error" && /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-[11px] font-semibold bg-red-50 text-red-700 px-2.5 py-0.5 rounded-full" }, "N\xE3o foi poss\xEDvel ler o texto"), /* @__PURE__ */ React19__namespace.createElement(
      "button",
      {
        type: "button",
        onClick: () => onReprocessOcr(slide.id, slide.file),
        disabled: slide.ocrStatus === "processing",
        title: "Reprocessar leitura OCR da imagem",
        "aria-label": `Reprocessar OCR do cartaz ${index + 1}`,
        className: "inline-flex items-center gap-1 text-[11px] font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 px-2 py-0.5 rounded-full disabled:opacity-40 cursor-pointer"
      },
      /* @__PURE__ */ React19__namespace.createElement(lucideReact.RefreshCw, { className: "w-3 h-3", "aria-hidden": "true" }),
      /* @__PURE__ */ React19__namespace.createElement("span", null, "Reprocessar")
    ), /* @__PURE__ */ React19__namespace.createElement(
      "button",
      {
        type: "button",
        onClick: () => onReprocessOcr(slide.id, slide.file, { inverted: true }),
        disabled: slide.ocrStatus === "processing",
        title: "Reprocessar invertendo cores (melhor para texto branco em fundo escuro)",
        "aria-label": `Reprocessar OCR em modo texto claro do cartaz ${index + 1}`,
        className: "inline-flex items-center gap-1 text-[11px] font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 px-2 py-0.5 rounded-full disabled:opacity-40 cursor-pointer"
      },
      /* @__PURE__ */ React19__namespace.createElement("span", null, "Texto claro")
    ))), /* @__PURE__ */ React19__namespace.createElement(
      "input",
      {
        type: "text",
        value: slide.caption,
        onChange: (e) => onFieldChange(slide.id, "caption", e.target.value),
        placeholder: `Legenda opcional do cartaz ${index + 1}`,
        "aria-label": `Legenda do cartaz ${index + 1}`,
        className: "w-full rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs text-gray-900 focus:border-cipa focus:outline-none focus:ring-2 focus:ring-cipa/30"
      }
    )), /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex items-center gap-1 self-end sm:self-center shrink-0" }, /* @__PURE__ */ React19__namespace.createElement(
      "button",
      {
        type: "button",
        onClick: () => onMove(index, -1),
        disabled: index === 0,
        "aria-label": `Mover cartaz ${index + 1} para cima`,
        className: "p-1.5 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
      },
      /* @__PURE__ */ React19__namespace.createElement(lucideReact.ArrowUp, { className: "w-3.5 h-3.5" })
    ), /* @__PURE__ */ React19__namespace.createElement(
      "button",
      {
        type: "button",
        onClick: () => onMove(index, 1),
        disabled: index === totalSlides - 1,
        "aria-label": `Mover cartaz ${index + 1} para baixo`,
        className: "p-1.5 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
      },
      /* @__PURE__ */ React19__namespace.createElement(lucideReact.ArrowDown, { className: "w-3.5 h-3.5" })
    ), /* @__PURE__ */ React19__namespace.createElement(
      "button",
      {
        type: "button",
        onClick: () => onRemove(slide.id),
        "aria-label": `Remover cartaz ${index + 1}`,
        className: "p-1.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 cursor-pointer"
      },
      /* @__PURE__ */ React19__namespace.createElement(lucideReact.Trash2, { className: "w-3.5 h-3.5" })
    ))),
    /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-col gap-1" }, /* @__PURE__ */ React19__namespace.createElement(
      "label",
      {
        htmlFor: `accessible-text-${slide.id}`,
        className: "text-[11px] font-bold text-gray-700"
      },
      "Texto alternativo / Transcri\xE7\xE3o para acessibilidade (leitores de tela)"
    ), /* @__PURE__ */ React19__namespace.createElement(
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
  const [previewDevice, setPreviewDevice] = React19__namespace.useState("desktop");
  const dateInfo = formatDatePreview(date);
  const currentPreviewSlide = slides[previewSlideIndex] ?? slides[0];
  const hasMultipleSlides = slides.length > 1;
  return /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-col gap-4" }, /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-cipa/30 bg-cipa/5 px-4 py-3 text-xs text-gray-700" }, /* @__PURE__ */ React19__namespace.createElement("span", null, "Confira abaixo como o pop-up da campanha ficar\xE1 para os usu\xE1rios. Se precisar ajustar algo, clique em ", /* @__PURE__ */ React19__namespace.createElement("strong", null, "Voltar e corrigir"), "."), /* @__PURE__ */ React19__namespace.createElement(
    "div",
    {
      role: "tablist",
      "aria-label": "Alternar formato de visualiza\xE7\xE3o da pr\xE9via",
      className: "inline-flex items-center gap-1 bg-white border border-gray-200 p-1 rounded-full shrink-0 self-start sm:self-center"
    },
    /* @__PURE__ */ React19__namespace.createElement(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": previewDevice === "desktop",
        onClick: () => setPreviewDevice("desktop"),
        className: `inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${previewDevice === "desktop" ? "bg-cipa text-white" : "text-gray-600 hover:text-gray-900"}`
      },
      /* @__PURE__ */ React19__namespace.createElement(lucideReact.Monitor, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
      /* @__PURE__ */ React19__namespace.createElement("span", null, "Desktop (16:9)")
    ),
    /* @__PURE__ */ React19__namespace.createElement(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": previewDevice === "mobile",
        onClick: () => setPreviewDevice("mobile"),
        className: `inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${previewDevice === "mobile" ? "bg-cipa text-white" : "text-gray-600 hover:text-gray-900"}`
      },
      /* @__PURE__ */ React19__namespace.createElement(lucideReact.Smartphone, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
      /* @__PURE__ */ React19__namespace.createElement("span", null, "Celular (9:16)")
    )
  )), currentPreviewSlide && /* @__PURE__ */ React19__namespace.createElement("div", { className: "rounded-2xl border border-gray-200 bg-[#fbfbfd] shadow-sm overflow-hidden flex flex-col" }, /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-col gap-1 px-5 py-3.5 bg-white border-b border-gray-100" }, /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1" }, /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-xs font-bold text-cipa whitespace-nowrap" }, dateInfo.formatted, dateInfo.year && /* @__PURE__ */ React19__namespace.createElement("span", { className: "hidden sm:inline" }, " ", "(", dateInfo.label, " de ", dateInfo.year, ")")), /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-xs text-gray-300" }, "\u2022"), /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-xs text-gray-500 whitespace-nowrap" }, tag), hasMultipleSlides && /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-[11px] font-bold bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full whitespace-nowrap" }, previewSlideIndex + 1, " / ", slides.length)), /* @__PURE__ */ React19__namespace.createElement("h3", { className: "text-base sm:text-lg font-bold text-gray-900 leading-snug" }, title)), /* @__PURE__ */ React19__namespace.createElement("div", { className: "relative flex items-center justify-center p-4 sm:p-6 bg-[#fbfbfd]" }, hasMultipleSlides && /* @__PURE__ */ React19__namespace.createElement(
    "button",
    {
      type: "button",
      onClick: () => onSelectSlide(
        previewSlideIndex === 0 ? slides.length - 1 : previewSlideIndex - 1
      ),
      "aria-label": "Cartaz anterior na pr\xE9via",
      className: "absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/95 hover:bg-white text-gray-900 border border-gray-200 shadow-md cursor-pointer"
    },
    /* @__PURE__ */ React19__namespace.createElement(lucideReact.ChevronLeft, { className: "w-4 h-4" })
  ), /* @__PURE__ */ React19__namespace.createElement(
    framerMotion.motion.div,
    {
      layout: true,
      transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
      className: `relative rounded-2xl overflow-hidden bg-[#eaf6f6] shadow-sm flex items-center justify-center ${previewDevice === "mobile" ? "w-[220px] aspect-[9/16]" : "w-full max-w-xl aspect-video"}`
    },
    /* @__PURE__ */ React19__namespace.createElement(
      "img",
      {
        src: currentPreviewSlide.previewUrl,
        alt: "",
        "aria-hidden": "true",
        className: "campaign-ambient-bg absolute inset-0 w-full h-full object-cover blur-xl opacity-35 scale-110 pointer-events-none"
      }
    ),
    /* @__PURE__ */ React19__namespace.createElement(
      "img",
      {
        src: currentPreviewSlide.previewUrl,
        alt: currentPreviewSlide.accessibleText.trim() || `${title} \u2014 Cartaz ${previewSlideIndex + 1}`,
        className: "relative z-10 w-full h-full object-contain"
      }
    )
  ), hasMultipleSlides && /* @__PURE__ */ React19__namespace.createElement(
    "button",
    {
      type: "button",
      onClick: () => onSelectSlide(
        previewSlideIndex === slides.length - 1 ? 0 : previewSlideIndex + 1
      ),
      "aria-label": "Pr\xF3ximo cartaz na pr\xE9via",
      className: "absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/95 hover:bg-white text-gray-900 border border-gray-200 shadow-md cursor-pointer"
    },
    /* @__PURE__ */ React19__namespace.createElement(lucideReact.ChevronRight, { className: "w-4 h-4" })
  )), /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-3 bg-white border-t border-gray-100" }, /* @__PURE__ */ React19__namespace.createElement("p", { className: "text-xs text-gray-600 text-center sm:text-left" }, currentPreviewSlide.caption.trim() || `Cartaz ${previewSlideIndex + 1} de ${slides.length} \u2014 ${dateInfo.formatted}`), hasMultipleSlides && /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex items-center gap-2 shrink-0" }, slides.map((s, idx) => /* @__PURE__ */ React19__namespace.createElement(
    "button",
    {
      key: s.id,
      type: "button",
      "aria-label": `Ir para cartaz ${idx + 1} na pr\xE9via`,
      onClick: () => onSelectSlide(idx),
      className: `campaign-carousel-dot h-2.5 rounded-full transition-all cursor-pointer ${idx === previewSlideIndex ? "w-7 bg-cipa" : "w-2.5 bg-gray-300 hover:bg-gray-400"}`
    }
  ))))), /* @__PURE__ */ React19__namespace.createElement("div", { className: "rounded-xl border border-gray-200 bg-white px-4 py-3 flex flex-col gap-1" }, /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-gray-500" }, "Descri\xE7\xE3o exibida na linha do tempo e no destaque"), /* @__PURE__ */ React19__namespace.createElement("p", { className: "text-xs text-gray-700 leading-relaxed" }, description)));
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
  const [step, setStep] = React19__namespace.useState("form");
  const [previewSlideIndex, setPreviewSlideIndex] = React19__namespace.useState(0);
  const [title, setTitle] = React19__namespace.useState("");
  const [tag, setTag] = React19__namespace.useState(CIPA_SUGGESTED_TAGS[0]);
  const [date, setDate] = React19__namespace.useState(getTodayIsoDate());
  const [description, setDescription] = React19__namespace.useState("");
  const [isDescriptionManual, setIsDescriptionManual] = React19__namespace.useState(false);
  const [slides, setSlides] = React19__namespace.useState([]);
  const [isDraggingOver, setIsDraggingOver] = React19__namespace.useState(false);
  const [isSubmitting, setIsSubmitting] = React19__namespace.useState(false);
  const [error, setError] = React19__namespace.useState(null);
  const fileInputRef = React19__namespace.useRef(null);
  const modalBoxRef = React19__namespace.useRef(null);
  const slidesRef = React19__namespace.useRef([]);
  slidesRef.current = slides;
  const runOcrForSlide = React19__namespace.useCallback(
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
  const appendFiles = React19__namespace.useCallback(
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
  const resetModalState = React19__namespace.useCallback(() => {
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
  React19__namespace.useEffect(() => {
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
  const handleClose = React19__namespace.useCallback(() => {
    slidesRef.current.forEach((s) => URL.revokeObjectURL(s.previewUrl));
    void terminateSharedOcrWorker();
    resetModalState();
    onClose();
  }, [resetModalState, onClose]);
  React19__namespace.useEffect(() => {
    return () => {
      void terminateSharedOcrWorker();
    };
  }, []);
  React19__namespace.useEffect(() => {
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
  return /* @__PURE__ */ React19__namespace.createElement(framerMotion.AnimatePresence, null, isOpen && /* @__PURE__ */ React19__namespace.createElement(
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
    /* @__PURE__ */ React19__namespace.createElement(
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
      /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex items-start justify-between gap-4 px-6 py-4 border-b border-gray-100 shrink-0" }, /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-col gap-1.5" }, /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-wrap items-center gap-2" }, /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-xs font-bold uppercase tracking-wider text-cipa" }, "Nova Campanha / Cartaz do M\xEAs"), /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-xs text-gray-300" }, "\u2022"), /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex items-center gap-1.5 text-[11px] font-bold" }, /* @__PURE__ */ React19__namespace.createElement(
        "span",
        {
          className: `px-2 py-0.5 rounded-full ${step === "form" ? "bg-cipa text-white" : "bg-gray-100 text-gray-600"}`
        },
        "1. Dados, fotos e OCR"
      ), /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-gray-400" }, "\u2192"), /* @__PURE__ */ React19__namespace.createElement(
        "span",
        {
          className: `px-2 py-0.5 rounded-full ${step === "preview" ? "bg-cipa text-white" : "bg-gray-100 text-gray-500"}`
        },
        "2. Pr\xE9-visualiza\xE7\xE3o obrigat\xF3ria"
      ))), /* @__PURE__ */ React19__namespace.createElement(
        "h2",
        {
          id: "upload-campaign-modal-title",
          className: "text-lg sm:text-xl font-bold text-gray-900"
        },
        step === "form" ? "Enviar fotos e dados da campanha" : "Confira como a campanha ser\xE1 exibida"
      )), /* @__PURE__ */ React19__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: handleClose,
          "aria-label": "Fechar modal de upload",
          className: "p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors cursor-pointer shrink-0"
        },
        /* @__PURE__ */ React19__namespace.createElement(lucideReact.X, { className: "w-5 h-5" })
      )),
      step === "form" ? /* @__PURE__ */ React19__namespace.createElement(
        "form",
        {
          onSubmit: handleGoToPreview,
          className: "flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-5"
        },
        error && /* @__PURE__ */ React19__namespace.createElement(
          "div",
          {
            role: "alert",
            className: "rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700"
          },
          error
        ),
        /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-col gap-1.5" }, /* @__PURE__ */ React19__namespace.createElement(
          "label",
          {
            htmlFor: "campaign-title",
            className: "text-xs font-bold text-gray-800"
          },
          "T\xEDtulo da campanha ",
          /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-red-600" }, "*")
        ), /* @__PURE__ */ React19__namespace.createElement(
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
        /* @__PURE__ */ React19__namespace.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-col gap-1.5" }, /* @__PURE__ */ React19__namespace.createElement(
          "label",
          {
            htmlFor: "campaign-date",
            className: "text-xs font-bold text-gray-800 flex items-center gap-1.5"
          },
          /* @__PURE__ */ React19__namespace.createElement(
            lucideReact.Calendar,
            {
              className: "w-3.5 h-3.5 text-cipa",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ React19__namespace.createElement("span", null, "Data da campanha ", /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-red-600" }, "*"))
        ), /* @__PURE__ */ React19__namespace.createElement(
          "input",
          {
            id: "campaign-date",
            type: "date",
            value: date,
            onChange: (e) => setDate(e.target.value),
            className: "w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 shadow-sm focus:border-cipa focus:outline-none focus:ring-2 focus:ring-cipa/30"
          }
        )), /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-col gap-1.5" }, /* @__PURE__ */ React19__namespace.createElement(
          "label",
          {
            htmlFor: "campaign-tag",
            className: "text-xs font-bold text-gray-800 flex items-center gap-1.5"
          },
          /* @__PURE__ */ React19__namespace.createElement(
            lucideReact.Tag,
            {
              className: "w-3.5 h-3.5 text-cipa",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ React19__namespace.createElement("span", null, "Categoria / Tag ", /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-red-600" }, "*"))
        ), /* @__PURE__ */ React19__namespace.createElement(
          "select",
          {
            id: "campaign-tag",
            value: tag,
            onChange: (e) => setTag(e.target.value),
            className: "w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 shadow-sm focus:border-cipa focus:outline-none focus:ring-2 focus:ring-cipa/30 cursor-pointer"
          },
          CIPA_SUGGESTED_TAGS.map((item) => /* @__PURE__ */ React19__namespace.createElement("option", { key: item, value: item }, item))
        ))),
        /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-col gap-1.5" }, /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-wrap items-center justify-between gap-2" }, /* @__PURE__ */ React19__namespace.createElement(
          "label",
          {
            htmlFor: "campaign-description",
            className: "text-xs font-bold text-gray-800"
          },
          "Descri\xE7\xE3o ",
          /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-red-600" }, "*")
        ), slides.some((s) => s.accessibleText.trim().length > 0) && /* @__PURE__ */ React19__namespace.createElement(
          "button",
          {
            type: "button",
            onClick: handleGenerateSummaryFromSlides,
            className: "inline-flex items-center gap-1.5 text-[11px] font-bold text-cipa bg-cipa/10 hover:bg-cipa/15 px-2.5 py-1 rounded-full transition-colors cursor-pointer"
          },
          /* @__PURE__ */ React19__namespace.createElement(lucideReact.Sparkles, { className: "w-3 h-3", "aria-hidden": "true" }),
          /* @__PURE__ */ React19__namespace.createElement("span", null, "Gerar resumo das imagens")
        )), /* @__PURE__ */ React19__namespace.createElement(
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
        ), !isDescriptionManual && description.trim().length > 0 && /* @__PURE__ */ React19__namespace.createElement("p", { className: "text-[11px] text-gray-500" }, "Resumo gerado automaticamente a partir do texto lido nas imagens \u2014 voc\xEA pode editar livremente acima.")),
        /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-col gap-2" }, /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-wrap items-center justify-between gap-2" }, /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-xs font-bold text-gray-800" }, "Fotos / Cartazes da campanha", " ", /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-red-600" }, "*")), /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-[11px] text-gray-500" }, slides.length, " ", slides.length === 1 ? "imagem selecionada" : "imagens selecionadas"), slides.length > 0 && /* @__PURE__ */ React19__namespace.createElement(
          "button",
          {
            type: "button",
            onClick: () => fileInputRef.current?.click(),
            className: "inline-flex items-center gap-1 text-[11px] font-bold text-cipa bg-cipa/10 hover:bg-cipa/15 px-2.5 py-1 rounded-full transition-colors cursor-pointer"
          },
          /* @__PURE__ */ React19__namespace.createElement(lucideReact.ImagePlus, { className: "w-3 h-3", "aria-hidden": "true" }),
          /* @__PURE__ */ React19__namespace.createElement("span", null, "Adicionar mais fotos")
        ))), /* @__PURE__ */ React19__namespace.createElement(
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
        ), /* @__PURE__ */ React19__namespace.createElement(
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
          /* @__PURE__ */ React19__namespace.createElement(
            lucideReact.ImagePlus,
            {
              className: "w-7 h-7 text-cipa",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-xs sm:text-sm font-bold text-gray-800" }, slides.length > 0 ? "Clique ou arraste mais imagens para adicionar \xE0 campanha" : "Clique para selecionar v\xE1rias imagens (Ctrl/Shift) ou arraste-as aqui"),
          /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-[11px] text-gray-500" }, "Voc\xEA pode adicionar quantos cartazes quiser (m\xE1x. 10 MB por arquivo). O OCR ler\xE1 os textos automaticamente.")
        ), slides.length > 0 && /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-col gap-3 mt-2" }, /* @__PURE__ */ React19__namespace.createElement(framerMotion.AnimatePresence, { initial: false }, slides.map((slide, index) => /* @__PURE__ */ React19__namespace.createElement(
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
        /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gray-100 mt-auto" }, /* @__PURE__ */ React19__namespace.createElement("span", { className: "text-[11px] text-gray-500" }, isAnyOcrProcessing ? "Leitura OCR em andamento em segundo plano..." : "Revise os textos extra\xEDdos antes de avan\xE7ar."), /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-wrap items-center gap-2" }, /* @__PURE__ */ React19__namespace.createElement(
          "button",
          {
            type: "button",
            onClick: handleClose,
            className: "text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2.5 rounded-full transition-colors cursor-pointer"
          },
          "Cancelar"
        ), /* @__PURE__ */ React19__namespace.createElement(
          "button",
          {
            type: "submit",
            className: "inline-flex items-center gap-2 text-xs font-bold bg-cipa hover:bg-cipa-hover text-white px-5 py-2.5 rounded-full shadow-sm transition-colors cursor-pointer"
          },
          /* @__PURE__ */ React19__namespace.createElement(lucideReact.Eye, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
          /* @__PURE__ */ React19__namespace.createElement("span", null, "Visualizar antes de postar")
        )))
      ) : /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-4" }, error && /* @__PURE__ */ React19__namespace.createElement(
        "div",
        {
          role: "alert",
          className: "rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700"
        },
        error
      ), /* @__PURE__ */ React19__namespace.createElement(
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
      ), /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gray-100 mt-auto" }, /* @__PURE__ */ React19__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: () => setStep("form"),
          className: "inline-flex items-center gap-2 text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2.5 rounded-full transition-colors cursor-pointer"
        },
        /* @__PURE__ */ React19__namespace.createElement(lucideReact.ArrowLeft, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
        /* @__PURE__ */ React19__namespace.createElement("span", null, "Voltar e corrigir")
      ), /* @__PURE__ */ React19__namespace.createElement("div", { className: "flex flex-wrap items-center gap-2" }, /* @__PURE__ */ React19__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: handleClose,
          className: "text-xs font-bold bg-white border border-gray-200 hover:bg-gray-100 text-gray-700 px-4 py-2.5 rounded-full transition-colors cursor-pointer"
        },
        "Cancelar"
      ), /* @__PURE__ */ React19__namespace.createElement(
        "button",
        {
          type: "button",
          onClick: () => void handleApproveAndPublish(),
          disabled: isAnyOcrProcessing || isSubmitting,
          className: "inline-flex items-center gap-2 text-xs font-bold bg-cipa hover:bg-cipa-hover text-white px-5 py-2.5 rounded-full shadow-sm transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        },
        isSubmitting ? /* @__PURE__ */ React19__namespace.createElement(
          lucideReact.Loader2,
          {
            className: "w-4 h-4 animate-spin",
            "aria-hidden": "true"
          }
        ) : /* @__PURE__ */ React19__namespace.createElement(lucideReact.CheckCircle2, { className: "w-4 h-4", "aria-hidden": "true" }),
        /* @__PURE__ */ React19__namespace.createElement("span", null, isSubmitting ? "Publicando..." : "Aprovar e postar campanha")
      ))))
    )
  ));
}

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
exports.useCipaTempCampaigns = useCipaTempCampaigns;
//# sourceMappingURL=cipa.js.map
//# sourceMappingURL=cipa.js.map