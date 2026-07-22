/* @ds-bundle: {"format":4,"namespace":"PrivatePracticeCollectiveDesignSystem_9dc6d2","components":[{"name":"Badge","sourcePath":"components/badges/Badge.jsx"},{"name":"PILLAR_KEYS","sourcePath":"components/badges/Badge.jsx"},{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"FeatureCard","sourcePath":"components/cards/FeatureCard.jsx"},{"name":"StatCard","sourcePath":"components/cards/StatCard.jsx"},{"name":"FoundingRibbon","sourcePath":"components/content/FoundingRibbon.jsx"},{"name":"PricingCard","sourcePath":"components/content/PricingCard.jsx"},{"name":"QuoteBlock","sourcePath":"components/content/QuoteBlock.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"ConsentCheckbox","sourcePath":"components/forms/Input.jsx"},{"name":"Footer","sourcePath":"components/navigation/Footer.jsx"},{"name":"NavHeader","sourcePath":"components/navigation/NavHeader.jsx"}],"sourceHashes":{"components/badges/Badge.jsx":"07e1c3ee5094","components/brand/Logo.jsx":"35fc790f6ff7","components/buttons/Button.jsx":"23514e1df103","components/cards/FeatureCard.jsx":"42c53187cc32","components/cards/StatCard.jsx":"51b5260d2446","components/content/FoundingRibbon.jsx":"aa51df7f4222","components/content/PricingCard.jsx":"c2b0118f650a","components/content/QuoteBlock.jsx":"d6a8b2d17473","components/forms/Input.jsx":"05976668984b","components/navigation/Footer.jsx":"8a8f71810650","components/navigation/NavHeader.jsx":"7f7e70e337f3","ui_kits/collective-site/Home.jsx":"0640d97f8d6b","ui_kits/collective-site/Proposal.jsx":"c2070f940a94","ui_kits/collective-site/Services.jsx":"1aef8da1403c","ui_kits/crm-site/Funnel.jsx":"643fc7cc40f7","ui_kits/crm-site/Login.jsx":"5f95675ddaaa","ui_kits/crm-site/Pricing.jsx":"8c19b66f36db","ui_kits/crm-site/ProductHome.jsx":"79b48cfc5bb7"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.PrivatePracticeCollectiveDesignSystem_9dc6d2 = window.PrivatePracticeCollectiveDesignSystem_9dc6d2 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/badges/Badge.jsx
try { (() => {
const PILLARS = {
  'case-studies': {
    label: 'CASE STUDIES & PROOF',
    hex: 'var(--pillar-case-studies)'
  },
  'news': {
    label: 'COMPANY & PRODUCT NEWS',
    hex: 'var(--pillar-news)'
  },
  'education': {
    label: 'PRACTICE GROWTH EDUCATION',
    hex: 'var(--pillar-education)'
  },
  'offer': {
    label: 'FOUNDING MEMBER',
    hex: 'var(--pillar-offer)'
  },
  'workshops': {
    label: 'WORKSHOPS & EVENTS',
    hex: 'var(--pillar-workshops)'
  }
};
function Badge({
  pillar,
  tone = 'outline',
  children,
  style
}) {
  const color = pillar ? PILLARS[pillar].hex : 'var(--plum)';
  const text = children ?? (pillar ? PILLARS[pillar].label : '');
  const s = tone === 'solid' ? {
    background: color,
    color: '#fff',
    border: '1px solid transparent'
  } : {
    background: 'transparent',
    color: color,
    border: `1.5px solid ${color}`
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      fontSize: '12px',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      padding: '5px 14px',
      borderRadius: 'var(--radius-pill)',
      display: 'inline-block',
      lineHeight: 1.4,
      ...s,
      ...style
    }
  }, text);
}
const PILLAR_KEYS = Object.keys(PILLARS);
Object.assign(__ds_scope, { Badge, PILLAR_KEYS });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/badges/Badge.jsx", error: String((e && e.message) || e) }); }

// components/brand/Logo.jsx
try { (() => {
// Live renderer mirroring the canonical brand SVGs in assets/logos/ (which use <text> + webfonts and fall back to Georgia inside <img>). Keep geometry in sync with those files.
function Logo({
  brand = 'collective',
  tone = 'light',
  kind = 'full',
  height = 44,
  style
}) {
  const dark = tone === 'dark';
  const main = dark ? '#FFF8F2' : '#241B29',
    sub = dark ? '#EFCB9D' : '#7C666B';
  const crm = brand === 'crm';
  const name = crm ? 'Private Practice CRM' : 'Private Practice Collective';
  if (brand === 'practiceos') {
    const inkText = dark ? '#F2EDF7' : '#241B29',
      tag = dark ? '#A78BC8' : '#7C666B';
    const OsMark = ({
      x = 0,
      y = 0
    }) => /*#__PURE__*/React.createElement("g", {
      transform: `translate(${x} ${y})`
    }, /*#__PURE__*/React.createElement("rect", {
      width: "124",
      height: "124",
      rx: "24",
      fill: dark ? '#241B2E' : '#1C1523'
    }), /*#__PURE__*/React.createElement("rect", {
      x: "12",
      y: "12",
      width: "100",
      height: "100",
      rx: "18",
      fill: "none",
      stroke: "#EFCB9D",
      strokeWidth: "2.5"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "34",
      y: "74",
      width: "56",
      height: "12",
      rx: "6",
      fill: "#554861"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "34",
      y: "56",
      width: "56",
      height: "12",
      rx: "6",
      fill: "#A78BC8"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "34",
      y: "38",
      width: "56",
      height: "12",
      rx: "6",
      fill: "#EFCB9D"
    }));
    if (kind === 'mark') return /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 124 124",
      style: {
        height,
        display: 'block',
        ...style
      },
      role: "img",
      "aria-label": "PracticeOS layer mark"
    }, /*#__PURE__*/React.createElement(OsMark, null));
    return /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 780 200",
      style: {
        height,
        display: 'block',
        ...style
      },
      role: "img",
      "aria-label": "PracticeOS"
    }, /*#__PURE__*/React.createElement(OsMark, {
      x: 36,
      y: 38
    }), /*#__PURE__*/React.createElement("text", {
      x: "196",
      y: "94",
      fontFamily: "var(--font-body)",
      fontSize: "48",
      fontWeight: "800",
      fill: inkText
    }, "Practice"), /*#__PURE__*/React.createElement("g", {
      transform: "translate(400 54)"
    }, /*#__PURE__*/React.createElement("rect", {
      width: "86",
      height: "52",
      rx: "12",
      fill: "#554861"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "4",
      y: "4",
      width: "78",
      height: "44",
      rx: "9",
      fill: "none",
      stroke: "#EFCB9D",
      strokeWidth: "1.5"
    }), /*#__PURE__*/React.createElement("text", {
      x: "43",
      y: "36",
      fontFamily: "var(--font-mono)",
      fontSize: "28",
      fontWeight: "700",
      letterSpacing: "2",
      textAnchor: "middle",
      fill: "#FFFFFF"
    }, "OS")), /*#__PURE__*/React.createElement("text", {
      x: "199",
      y: "131",
      fontFamily: "var(--font-mono)",
      fontSize: "13",
      fontWeight: "600",
      letterSpacing: "4",
      fill: tag
    }, "THE OPERATING LAYER"));
  }
  const Mark = ({
    x = 0,
    y = 0
  }) => /*#__PURE__*/React.createElement("g", {
    transform: `translate(${x} ${y})`
  }, /*#__PURE__*/React.createElement("rect", {
    width: "124",
    height: "124",
    rx: "24",
    fill: "#554861"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "12",
    y: "12",
    width: "100",
    height: "100",
    rx: "18",
    fill: "none",
    stroke: "#EFCB9D",
    strokeWidth: "2.5"
  }), /*#__PURE__*/React.createElement("text", {
    x: "62",
    y: "87",
    fontFamily: "var(--font-display)",
    fontSize: "78",
    fontWeight: "500",
    textAnchor: "middle",
    fill: "#FFF8F2"
  }, "P"));
  const Tag = ({
    x,
    y,
    anchor
  }) => crm ? /*#__PURE__*/React.createElement("text", {
    x: x,
    y: y,
    textAnchor: anchor,
    fontFamily: "var(--font-body)",
    fontSize: "14",
    fontWeight: "700",
    letterSpacing: "4",
    fill: sub
  }, "PRACTICEOS") : /*#__PURE__*/React.createElement("text", {
    x: x,
    y: y,
    textAnchor: anchor,
    fontFamily: "var(--font-body)",
    fontSize: "17",
    fontWeight: "700",
    fill: sub
  }, "Business systems for private practices");
  if (kind === 'mark') return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 124 124",
    style: {
      height,
      display: 'block',
      ...style
    },
    role: "img",
    "aria-label": "Framed P mark"
  }, /*#__PURE__*/React.createElement(Mark, null));
  if (kind === 'stacked') return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 620 360",
    style: {
      height,
      display: 'block',
      ...style
    },
    role: "img",
    "aria-label": name
  }, /*#__PURE__*/React.createElement(Mark, {
    x: 248,
    y: 43
  }), /*#__PURE__*/React.createElement("text", {
    x: "310",
    y: "232",
    textAnchor: "middle",
    fontFamily: "var(--font-display)",
    fontSize: "48",
    fontWeight: "500",
    fill: main
  }, name), /*#__PURE__*/React.createElement(Tag, {
    x: 310,
    y: 270,
    anchor: "middle"
  }));
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: crm ? '0 0 760 200' : '0 0 920 200',
    style: {
      height,
      display: 'block',
      ...style
    },
    role: "img",
    "aria-label": name
  }, /*#__PURE__*/React.createElement(Mark, {
    x: 36,
    y: 38
  }), /*#__PURE__*/React.createElement("text", {
    x: "196",
    y: "94",
    fontFamily: "var(--font-display)",
    fontSize: "48",
    fontWeight: "500",
    fill: main
  }, name), /*#__PURE__*/React.createElement(Tag, {
    x: 199,
    y: 131
  }));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/buttons/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Button({
  variant = 'primary',
  size = 'md',
  children,
  style,
  ...rest
}) {
  const pad = {
    sm: '6px 14px',
    md: '10px 22px',
    lg: '14px 30px'
  }[size];
  const fs = {
    sm: '14px',
    md: '16px',
    lg: '17px'
  }[size];
  const base = {
    fontFamily: 'var(--font-body)',
    fontWeight: 700,
    fontSize: fs,
    padding: pad,
    borderRadius: 'var(--radius-md)',
    cursor: 'pointer',
    transition: 'background .18s ease,color .18s ease,border-color .18s ease',
    lineHeight: 1.2,
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px'
  };
  const variants = {
    primary: {
      background: 'var(--plum)',
      color: '#fff',
      border: '1px solid var(--plum)'
    },
    secondary: {
      background: 'transparent',
      color: 'var(--plum)',
      border: '1.5px solid var(--plum)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--plum)',
      border: '1px solid transparent',
      textDecoration: 'underline',
      textUnderlineOffset: '3px'
    }
  };
  const hover = {
    primary: {
      background: 'var(--deep-plum)',
      borderColor: 'var(--deep-plum)'
    },
    secondary: {
      background: 'var(--soft-blush)'
    },
    ghost: {
      color: 'var(--deep-plum)'
    }
  };
  const [h, setH] = React.useState(false);
  const dis = rest.disabled ? {
    opacity: .45,
    cursor: 'not-allowed'
  } : null;
  return /*#__PURE__*/React.createElement("button", _extends({}, rest, {
    onMouseEnter: e => {
      setH(true);
      rest.onMouseEnter && rest.onMouseEnter(e);
    },
    onMouseLeave: e => {
      setH(false);
      rest.onMouseLeave && rest.onMouseLeave(e);
    },
    style: {
      ...base,
      ...variants[variant],
      ...(h && !rest.disabled ? hover[variant] : null),
      ...dis,
      ...style
    }
  }), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/cards/FeatureCard.jsx
try { (() => {
function FeatureCard({
  kicker,
  title,
  children,
  accent = false,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-panel)',
      border: '1px solid var(--border-hairline)',
      borderTop: accent ? '3px solid var(--peach)' : '1px solid var(--border-hairline)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)',
      padding: 'var(--space-6)',
      ...style
    }
  }, kicker && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      fontSize: '12px',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: 'var(--mauve)',
      marginBottom: 'var(--space-3)'
    }
  }, kicker), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 500,
      fontSize: 'var(--text-xl)',
      color: 'var(--deep-text)',
      lineHeight: 'var(--leading-snug)',
      marginBottom: 'var(--space-3)'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-base)',
      color: 'var(--mauve)',
      lineHeight: 'var(--leading-body)'
    }
  }, children));
}
Object.assign(__ds_scope, { FeatureCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/FeatureCard.jsx", error: String((e && e.message) || e) }); }

// components/cards/StatCard.jsx
try { (() => {
function StatCard({
  value,
  label,
  note,
  placeholder = false,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-panel)',
      border: '1px solid var(--border-hairline)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)',
      padding: 'var(--space-5) var(--space-6)',
      textAlign: 'center',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 500,
      fontSize: 'var(--text-3xl)',
      color: 'var(--plum)',
      lineHeight: 1.1
    }
  }, value), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      fontSize: 'var(--text-sm)',
      color: 'var(--deep-text)',
      marginTop: 'var(--space-2)'
    }
  }, label), note && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-xs)',
      color: 'var(--mauve)',
      marginTop: '4px'
    }
  }, note), placeholder && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '11px',
      fontStyle: 'italic',
      color: 'var(--mauve)',
      marginTop: '6px'
    }
  }, "Placeholder \u2014 not a real figure"));
}
Object.assign(__ds_scope, { StatCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/StatCard.jsx", error: String((e && e.message) || e) }); }

// components/content/FoundingRibbon.jsx
try { (() => {
function FoundingRibbon({
  children = 'Founding Member',
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-block',
      background: 'var(--pillar-offer)',
      color: '#fff',
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      fontSize: '12px',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      padding: '6px 16px',
      borderRadius: 'var(--radius-sm)',
      boxShadow: 'var(--shadow-sm)',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { FoundingRibbon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/FoundingRibbon.jsx", error: String((e && e.message) || e) }); }

// components/content/PricingCard.jsx
try { (() => {
function PricingCard({
  name,
  price,
  period = '/mo',
  blurb,
  features = [],
  cta = 'Get started',
  featured = false,
  founding = false,
  onCta,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-panel)',
      border: featured ? '2px solid var(--plum)' : '1px solid var(--border-hairline)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: featured ? 'var(--shadow-md)' : 'var(--shadow-sm)',
      padding: 'var(--space-6)',
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)',
      ...style
    }
  }, founding && /*#__PURE__*/React.createElement(__ds_scope.FoundingRibbon, {
    style: {
      position: 'absolute',
      top: '-14px',
      left: 'var(--space-6)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      fontSize: 'var(--text-sm)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: 'var(--mauve)'
    }
  }, name), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 500,
      fontSize: 'var(--text-3xl)',
      color: 'var(--deep-text)'
    }
  }, price), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-sm)',
      color: 'var(--mauve)'
    }
  }, period), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '11px',
      fontStyle: 'italic',
      color: 'var(--mauve)',
      marginTop: '2px'
    }
  }, "Placeholder figure \u2014 final pricing not set")), blurb && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-sm)',
      color: 'var(--mauve)',
      lineHeight: 'var(--leading-body)'
    }
  }, blurb), features.length > 0 && /*#__PURE__*/React.createElement("ul", {
    style: {
      margin: 0,
      padding: 0,
      listStyle: 'none',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)'
    }
  }, features.map((f, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-sm)',
      color: 'var(--deep-text)',
      paddingLeft: '18px',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 0,
      color: 'var(--peach)'
    }
  }, "\u2014"), f))), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: featured ? 'primary' : 'secondary',
    onClick: onCta,
    style: {
      marginTop: 'auto',
      justifyContent: 'center'
    }
  }, cta));
}
Object.assign(__ds_scope, { PricingCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/PricingCard.jsx", error: String((e && e.message) || e) }); }

// components/content/QuoteBlock.jsx
try { (() => {
function QuoteBlock({
  quote,
  name,
  role,
  tone = 'light',
  style
}) {
  const dark = tone === 'dark';
  return /*#__PURE__*/React.createElement("figure", {
    style: {
      margin: 0,
      background: dark ? 'var(--deep-plum)' : 'var(--soft-blush)',
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--space-7) var(--space-7)',
      position: 'relative',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-2xl)',
      fontStyle: 'italic',
      fontWeight: 500,
      lineHeight: 'var(--leading-snug)',
      color: dark ? '#fff' : 'var(--deep-text)'
    }
  }, "\u201C", quote, "\u201D"), (name || role) && /*#__PURE__*/React.createElement("figcaption", {
    style: {
      marginTop: 'var(--space-5)',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-sm)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      color: dark ? 'var(--peach)' : 'var(--plum)'
    }
  }, name), role && /*#__PURE__*/React.createElement("span", {
    style: {
      color: dark ? 'var(--text-on-dark-soft)' : 'var(--mauve)'
    }
  }, " \xB7 ", role)));
}
Object.assign(__ds_scope, { QuoteBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/QuoteBlock.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Input({
  label,
  hint,
  type = 'text',
  as = 'input',
  options = [],
  placeholder,
  optional = false,
  style,
  ...rest
}) {
  const field = {
    fontFamily: 'var(--font-body)',
    fontSize: 'var(--text-base)',
    color: 'var(--deep-text)',
    background: '#fff',
    border: '1.5px solid var(--border-hairline)',
    borderRadius: 'var(--radius-md)',
    padding: '11px 14px',
    width: '100%',
    boxSizing: 'border-box',
    outline: 'none',
    transition: 'border-color .15s ease,box-shadow .15s ease'
  };
  const [f, setF] = React.useState(false);
  const fs = f ? {
    borderColor: 'var(--plum)',
    boxShadow: '0 0 0 3px var(--focus-ring)'
  } : null;
  const common = {
    ...field,
    ...fs,
    placeholder,
    onFocus: () => setF(true),
    onBlur: () => setF(false),
    ...rest
  };
  let el;
  if (as === 'textarea') el = /*#__PURE__*/React.createElement("textarea", _extends({}, common, {
    style: {
      ...common.style,
      ...field,
      ...fs,
      minHeight: '110px',
      resize: 'vertical'
    }
  }));else if (as === 'select') el = /*#__PURE__*/React.createElement("select", _extends({}, common, {
    style: {
      ...field,
      ...fs
    }
  }), options.map((o, i) => /*#__PURE__*/React.createElement("option", {
    key: i
  }, o)));else el = /*#__PURE__*/React.createElement("input", _extends({
    type: type
  }, common, {
    style: {
      ...field,
      ...fs
    }
  }));
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'block',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      fontSize: 'var(--text-sm)',
      color: 'var(--deep-text)',
      marginBottom: '6px'
    }
  }, label, optional && /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 400,
      color: 'var(--mauve)'
    }
  }, " (optional)")), el, hint && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-xs)',
      color: 'var(--mauve)',
      marginTop: '5px'
    }
  }, hint));
}
function ConsentCheckbox({
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      gap: '10px',
      alignItems: 'flex-start',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-xs)',
      color: 'var(--mauve)',
      lineHeight: 1.55,
      cursor: 'pointer',
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox"
  }, rest, {
    style: {
      marginTop: '2px',
      accentColor: 'var(--plum)',
      width: '16px',
      height: '16px',
      flexShrink: 0
    }
  })), /*#__PURE__*/React.createElement("span", null, children));
}
Object.assign(__ds_scope, { Input, ConsentCheckbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Footer.jsx
try { (() => {
function Footer({
  brand = 'collective',
  style
}) {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--deep-plum)',
      color: '#fff',
      padding: 'var(--space-7) var(--space-6) var(--space-5)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: 'var(--space-6)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    brand: brand,
    tone: "dark",
    height: 40,
    style: {
      marginBottom: 'var(--space-4)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-sm)',
      color: 'var(--text-on-dark-soft)',
      maxWidth: '380px',
      lineHeight: 'var(--leading-body)'
    }
  }, "A calmer way to run the front office of your practice.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-8)'
    }
  }, [['Company', ['About', 'Services', 'Contact']], ['Resources', ['Free workshop', 'Privacy Policy', 'Terms & Conditions']]].map(([h, items]) => /*#__PURE__*/React.createElement("div", {
    key: h
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      fontSize: '12px',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: 'var(--peach)',
      marginBottom: 'var(--space-3)'
    }
  }, h), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)'
    }
  }, items.map((t, i) => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-sm)',
      color: 'var(--text-on-dark-soft)',
      textDecoration: 'none'
    }
  }, t))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid rgba(255,255,255,.14)',
      marginTop: 'var(--space-6)',
      paddingTop: 'var(--space-4)',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-xs)',
      color: 'var(--text-on-dark-soft)'
    }
  }, "\xA9 2026 Private Practice Collective LLC \xB7 250 East 200 South, Suite 1521, Salt Lake City, UT 84111 \xB7 contact@privatepracticecollective.co"));
}
Object.assign(__ds_scope, { Footer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Footer.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavHeader.jsx
try { (() => {
function NavHeader({
  brand = 'collective',
  links = ['Home', 'About', 'Services', 'Contact'],
  cta = 'Book a free call',
  onCta,
  style
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      background: '#fff',
      borderBottom: '1px solid var(--border-hairline)',
      padding: '0 var(--space-6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: '76px',
      gap: 'var(--space-5)',
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    brand: brand,
    height: 44
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-5)'
    }
  }, links.map((t, i) => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 600,
      fontSize: '15px',
      color: 'var(--deep-text)',
      textDecoration: 'none'
    }
  }, t)), /*#__PURE__*/React.createElement("button", {
    onClick: onCta,
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      fontSize: '15px',
      background: 'var(--plum)',
      color: '#fff',
      border: 'none',
      borderRadius: 'var(--radius-md)',
      padding: '9px 20px',
      cursor: 'pointer'
    }
  }, cta)));
}
Object.assign(__ds_scope, { NavHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavHeader.jsx", error: String((e && e.message) || e) }); }

// ui_kits/collective-site/Home.jsx
try { (() => {
const DS = window.PrivatePracticeCollectiveDesignSystem_9dc6d2;
const {
  NavHeader,
  Footer,
  Button,
  Badge,
  FeatureCard,
  StatCard,
  QuoteBlock,
  Input,
  ConsentCheckbox,
  Logo
} = DS;
function CoHome() {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(NavHeader, {
    brand: "collective",
    links: ['Home', 'About', 'Services', 'Free Workshop', 'Contact'],
    cta: "Register free"
  }), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '88px 64px 72px',
      maxWidth: '880px',
      margin: '0 auto',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Badge, null, "Free live workshop \u2014 weekly"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 500,
      fontSize: '56px',
      lineHeight: 1.12,
      color: 'var(--deep-text)',
      margin: '26px 0 20px'
    }
  }, "A calmer way to run the front office of your practice."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '19px',
      lineHeight: 1.6,
      color: 'var(--mauve)',
      maxWidth: '660px',
      margin: '0 auto 32px'
    }
  }, "Private Practice Collective gives private-practice therapists the CRM, workflows, and follow-up to capture more clients and spend less time on admin \u2014 without your practice feeling corporate or clinical."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '14px',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg"
  }, "Start with Private Practice CRM"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "lg"
  }, "Book a free call"))), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '0 64px 72px',
      maxWidth: '1140px',
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: '22px'
    }
  }, /*#__PURE__*/React.createElement(FeatureCard, {
    accent: true,
    kicker: "Capture",
    title: "Capture every inquiry"
  }, "New leads, consult requests, and intake land in one organized place instead of scattered across your inbox and voicemail."), /*#__PURE__*/React.createElement(FeatureCard, {
    accent: true,
    kicker: "Follow up",
    title: "Follow up automatically"
  }, "Warm, on-brand texts and emails that answer questions and book the consult, so good-fit clients don't slip away."), /*#__PURE__*/React.createElement(FeatureCard, {
    accent: true,
    kicker: "Run",
    title: "Run it in one calm system"
  }, "Scheduling, client communication, and your pipeline together \u2014 built to feel human, not like generic software."))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--soft-blush)',
      padding: '64px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: '880px',
      margin: '0 auto',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 500,
      fontSize: '34px',
      color: 'var(--deep-text)',
      margin: '0 0 14px'
    }
  }, "Built for private-practice therapists"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '17px',
      lineHeight: 1.65,
      color: 'var(--deep-text)',
      margin: 0
    }
  }, "You didn't open a practice to chase leads and wrangle software. Private Practice CRM is the front-office layer behind a more organized practice \u2014 set up for how therapists actually work, with PracticeOS handling the workflows and automations behind the scenes."))), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '72px 64px',
      maxWidth: '1140px',
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 500,
      fontSize: '34px',
      color: 'var(--deep-text)',
      textAlign: 'center',
      margin: '0 0 40px'
    }
  }, "How it works"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: '22px'
    }
  }, [['1', 'Start the CRM', 'Get Private Practice CRM and your guided onboarding.'], ['2', 'We build your lead engine', 'Your booking funnel, calendar, and follow-up automations.'], ['3', 'Run a calmer practice', 'Spend your energy on clients, not admin.']].map(([n, t, b]) => /*#__PURE__*/React.createElement("div", {
    key: n,
    style: {
      textAlign: 'center',
      padding: '0 12px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: '40px',
      fontWeight: 500,
      color: 'var(--plum)'
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      fontSize: '18px',
      color: 'var(--deep-text)',
      margin: '10px 0 8px'
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '15px',
      lineHeight: 1.6,
      color: 'var(--mauve)'
    }
  }, b))))), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '0 64px 80px',
      maxWidth: '880px',
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(QuoteBlock, {
    tone: "dark",
    quote: "Now onboarding our founding cohort of private-practice therapists.",
    name: "Generic social-proof placeholder",
    role: "replace with approved proof when available"
  })), /*#__PURE__*/React.createElement(Footer, {
    brand: "collective"
  }));
}
window.CoHome = CoHome;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/collective-site/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/collective-site/Proposal.jsx
try { (() => {
const DS = window.PrivatePracticeCollectiveDesignSystem_9dc6d2;
const {
  Logo,
  Badge,
  StatCard,
  Button
} = DS;
function CoProposal() {
  const h2 = {
    fontFamily: 'var(--font-body)',
    fontWeight: 700,
    fontSize: '12px',
    letterSpacing: '.12em',
    textTransform: 'uppercase',
    color: 'var(--mauve)',
    margin: '0 0 10px'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: '820px',
      margin: '40px auto',
      background: '#fff',
      border: '1px solid var(--border-hairline)',
      boxShadow: 'var(--shadow-md)',
      borderRadius: 'var(--radius-lg)',
      padding: '56px 64px',
      fontFamily: 'var(--font-body)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '40px'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    brand: "collective",
    height: 40
  }), /*#__PURE__*/React.createElement(Badge, null, "Proposal")), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 500,
      fontSize: '34px',
      lineHeight: 1.2,
      color: 'var(--deep-text)',
      margin: '0 0 8px'
    }
  }, "A calmer front office for [Practice Name]"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '14px',
      color: 'var(--mauve)',
      marginBottom: '36px'
    }
  }, "Prepared for [Client] \xB7 [Date] \xB7 Private Practice Collective"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: '30px'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: h2
  }, "Where you are"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: '15px',
      lineHeight: 1.65,
      color: 'var(--deep-text)',
      margin: 0
    }
  }, "[Two or three sentences on the practice's current front-office friction \u2014 scattered inquiries, manual follow-up, admin time. Keep it factual and kind; no fear language.]")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: '30px'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: h2
  }, "What we'd put in place"), /*#__PURE__*/React.createElement("ul", {
    style: {
      margin: 0,
      padding: 0,
      listStyle: 'none',
      fontSize: '15px',
      lineHeight: 1.9,
      color: 'var(--deep-text)'
    }
  }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--peach)',
      marginRight: '8px'
    }
  }, "\u2014"), "Private Practice CRM: leads, scheduling, follow-up, and client communication in one place"), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--peach)',
      marginRight: '8px'
    }
  }, "\u2014"), "Booking funnel and calendar wired to your consult flow"), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--peach)',
      marginRight: '8px'
    }
  }, "\u2014"), "Warm, on-brand follow-up automations (PracticeOS workflows)"), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--peach)',
      marginRight: '8px'
    }
  }, "\u2014"), "Guided onboarding and ongoing support"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: '34px'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: h2
  }, "What that could look like"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: '14px'
    }
  }, /*#__PURE__*/React.createElement(StatCard, {
    value: "XX%",
    label: "Fewer missed inquiries",
    placeholder: true
  }), /*#__PURE__*/React.createElement(StatCard, {
    value: "XX hrs",
    label: "Admin time back per week",
    placeholder: true
  }), /*#__PURE__*/React.createElement(StatCard, {
    value: "XX",
    label: "Consults booked monthly",
    placeholder: true
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: '40px'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: h2
  }, "Investment"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: '15px',
      lineHeight: 1.65,
      color: 'var(--deep-text)',
      margin: 0
    }
  }, "Setup: ", /*#__PURE__*/React.createElement("strong", null, "$X,XXX"), " one-time \xB7 Software & support: ", /*#__PURE__*/React.createElement("strong", null, "$XX/mo"), " ", /*#__PURE__*/React.createElement("em", {
    style: {
      color: 'var(--mauve)'
    }
  }, "(placeholder figures \u2014 final pricing to be confirmed)"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '12px',
      marginBottom: '44px'
    }
  }, /*#__PURE__*/React.createElement(Button, null, "Accept proposal"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary"
  }, "Book a call to discuss")), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--border-hairline)',
      paddingTop: '14px',
      fontSize: '11px',
      color: 'var(--mauve)'
    }
  }, "Private Practice Collective LLC \xB7 250 East 200 South, Suite 1521, Salt Lake City, UT 84111 \xB7 contact@privatepracticecollective.co"));
}
window.CoProposal = CoProposal;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/collective-site/Proposal.jsx", error: String((e && e.message) || e) }); }

// ui_kits/collective-site/Services.jsx
try { (() => {
const DS = window.PrivatePracticeCollectiveDesignSystem_9dc6d2;
const {
  NavHeader,
  Footer,
  Button,
  Badge,
  FeatureCard,
  QuoteBlock
} = DS;
function CoServices() {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(NavHeader, {
    brand: "collective",
    links: ['Home', 'About', 'Services', 'Free Workshop', 'Contact'],
    cta: "Register free"
  }), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '72px 64px 48px',
      maxWidth: '880px',
      margin: '0 auto',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Badge, null, "Services"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 500,
      fontSize: '44px',
      lineHeight: 1.15,
      color: 'var(--deep-text)',
      margin: '24px 0 16px'
    }
  }, "Systems behind a calmer practice."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '17px',
      lineHeight: 1.65,
      color: 'var(--mauve)',
      margin: 0
    }
  }, "From a free weekly workshop to a fully run growth partnership \u2014 every rung feeds the same calm, organized front office.")), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '24px 64px 80px',
      maxWidth: '1140px',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '22px'
    }
  }, /*#__PURE__*/React.createElement(FeatureCard, {
    kicker: "Free",
    title: "The Calm Front Office Workshop"
  }, "A free, live 45-minute training for private-practice therapists \u2014 capture more of the right clients and automate your follow-up, without your practice feeling like a call center."), /*#__PURE__*/React.createElement(FeatureCard, {
    accent: true,
    kicker: "Software",
    title: "Private Practice CRM"
  }, "Leads, scheduling, follow-up, and client communication in one place \u2014 software plus guided onboarding, powered by a reliable platform."), /*#__PURE__*/React.createElement(FeatureCard, {
    kicker: "Done for you",
    title: "Meta Ads Setup"
  }, "Done-for-you ad campaigns and a booking funnel that fills your calendar, feeding inquiries straight into your CRM \u2014 set up to stay within Meta's rules for mental-health advertisers."), /*#__PURE__*/React.createElement(FeatureCard, {
    kicker: "Done with you",
    title: "Coaching & Growth Partner"
  }, "High-touch, done-with-you practice growth and ongoing strategy for practices that want it run with them.")), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '0 64px 80px',
      maxWidth: '880px',
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(QuoteBlock, {
    quote: "Practice workflows, client follow-up, and CRM tools in one place."
  })), /*#__PURE__*/React.createElement(Footer, {
    brand: "collective"
  }));
}
window.CoServices = CoServices;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/collective-site/Services.jsx", error: String((e && e.message) || e) }); }

// ui_kits/crm-site/Funnel.jsx
try { (() => {
const DS = window.PrivatePracticeCollectiveDesignSystem_9dc6d2;
const {
  NavHeader,
  Footer,
  Button,
  Badge,
  Input,
  ConsentCheckbox,
  FoundingRibbon,
  QuoteBlock
} = DS;
function CrmFunnel() {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(NavHeader, {
    brand: "crm",
    links: ['Product', 'Pricing'],
    cta: "Login"
  }), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '72px 64px 80px',
      maxWidth: '1100px',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '1.1fr 1fr',
      gap: '56px',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(FoundingRibbon, null), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 500,
      fontSize: '44px',
      lineHeight: 1.15,
      color: 'var(--deep-text)',
      margin: '22px 0 18px'
    }
  }, "Become a founding member of Private Practice CRM."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '17px',
      lineHeight: 1.65,
      color: 'var(--mauve)',
      marginBottom: '26px'
    }
  }, "A small founding cohort of private-practice therapists gets guided onboarding, direct input on the roadmap, and founding pricing \u2014 locked in."), /*#__PURE__*/React.createElement("ul", {
    style: {
      margin: 0,
      padding: 0,
      listStyle: 'none',
      fontFamily: 'var(--font-body)',
      fontSize: '15px',
      lineHeight: 2,
      color: 'var(--deep-text)'
    }
  }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--peach)',
      marginRight: '8px'
    }
  }, "\u2014"), "Leads, scheduling, follow-up, and client comms in one place"), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--peach)',
      marginRight: '8px'
    }
  }, "\u2014"), "Guided onboarding, set up for how therapists actually work"), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--peach)',
      marginRight: '8px'
    }
  }, "\u2014"), "Founding pricing: ", /*#__PURE__*/React.createElement("strong", null, "$XX/mo"), " ", /*#__PURE__*/React.createElement("em", {
    style: {
      color: 'var(--mauve)'
    }
  }, "(placeholder \u2014 final pricing not set)"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '28px'
    }
  }, /*#__PURE__*/React.createElement(QuoteBlock, {
    quote: "Built for private-practice therapists who need systems that feel human."
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      border: '1px solid var(--border-hairline)',
      borderTop: '3px solid var(--peach)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-md)',
      padding: '32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 500,
      fontSize: '24px',
      color: 'var(--deep-text)',
      marginBottom: '20px'
    }
  }, "Apply for founding access"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "First name",
    placeholder: "Your name"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Email",
    type: "email",
    placeholder: "you@practice.com"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Phone",
    optional: true,
    placeholder: "(555) 000-0000"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Your practice / role",
    as: "select",
    options: ['Solo private practice', 'Group practice', 'Other']
  }), /*#__PURE__*/React.createElement(ConsentCheckbox, null, "I consent to receive non-marketing text messages from Private Practice Collective LLC about my application and service inquiries. Message frequency may vary, message & data rates may apply. I am 18 or older. Text HELP for assistance, reply STOP to opt out."), /*#__PURE__*/React.createElement(ConsentCheckbox, null, "I consent to receive marketing text messages, about offers and updates, from Private Practice Collective LLC at the number provided. Message frequency may vary, message & data rates may apply. I am 18 or older. Text HELP for assistance, reply STOP to opt out."), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    style: {
      justifyContent: 'center'
    }
  }, "Submit application")))), /*#__PURE__*/React.createElement(Footer, {
    brand: "crm"
  }));
}
window.CrmFunnel = CrmFunnel;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/crm-site/Funnel.jsx", error: String((e && e.message) || e) }); }

// ui_kits/crm-site/Login.jsx
try { (() => {
const DS = window.PrivatePracticeCollectiveDesignSystem_9dc6d2;
const {
  Logo,
  Button,
  Input
} = DS;
function CrmLogin() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100vh',
      background: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '400px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      marginBottom: '36px'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    brand: "crm",
    height: 52
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      border: '1px solid var(--border-hairline)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-md)',
      padding: '36px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 500,
      fontSize: '24px',
      color: 'var(--deep-text)',
      textAlign: 'center',
      marginBottom: '8px'
    }
  }, "Welcome back"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '14px',
      color: 'var(--mauve)',
      textAlign: 'center',
      marginBottom: '26px'
    }
  }, "Sign in to your practice workspace."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Email",
    type: "email",
    placeholder: "you@practice.com"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Password",
    type: "password",
    placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
  }), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    style: {
      justifyContent: 'center'
    }
  }, "Sign in"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '13px',
      color: 'var(--plum)',
      textAlign: 'center'
    }
  }, "Forgot your password?"))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '11px',
      color: 'var(--mauve)',
      textAlign: 'center',
      marginTop: '22px'
    }
  }, "my.privatepracticecrm.app \xB7 Private Practice Collective LLC")));
}
window.CrmLogin = CrmLogin;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/crm-site/Login.jsx", error: String((e && e.message) || e) }); }

// ui_kits/crm-site/Pricing.jsx
try { (() => {
const DS = window.PrivatePracticeCollectiveDesignSystem_9dc6d2;
const {
  NavHeader,
  Footer,
  PricingCard,
  Badge
} = DS;
function CrmPricing() {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(NavHeader, {
    brand: "crm",
    links: ['Product', 'How it works', 'Pricing', 'Login'],
    cta: "Apply for founding access"
  }), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '72px 64px 40px',
      maxWidth: '760px',
      margin: '0 auto',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Badge, null, "Pricing"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 500,
      fontSize: '44px',
      lineHeight: 1.15,
      color: 'var(--deep-text)',
      margin: '24px 0 14px'
    }
  }, "Simple, calm pricing."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '16px',
      lineHeight: 1.6,
      color: 'var(--mauve)',
      margin: 0
    }
  }, "All figures below are placeholders \u2014 final pricing is being confirmed with the founding cohort.")), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '24px 64px 88px',
      maxWidth: '1100px',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: '22px',
      alignItems: 'stretch'
    }
  }, /*#__PURE__*/React.createElement(PricingCard, {
    name: "Workshop",
    price: "$0",
    period: "",
    blurb: "The Calm Front Office Workshop \u2014 free, live, weekly.",
    features: ['45-minute live training', 'Q&A with the team', 'No software required'],
    cta: "Register free"
  }), /*#__PURE__*/React.createElement(PricingCard, {
    founding: true,
    featured: true,
    name: "Private Practice CRM",
    price: "$XX",
    blurb: "Software + guided onboarding.",
    features: ['Lead + consult capture', 'Online scheduling & reminders', 'Two-way text + email inbox', 'Simple pipeline', 'Branded site + booking funnel'],
    cta: "Apply for founding access"
  }), /*#__PURE__*/React.createElement(PricingCard, {
    name: "Growth Partner",
    price: "$X,XXX",
    blurb: "High-touch, done-with-you practice growth.",
    features: ['Everything in the CRM', 'Ads + funnel built for you', 'Ongoing strategy'],
    cta: "Book a call"
  })), /*#__PURE__*/React.createElement(Footer, {
    brand: "crm"
  }));
}
window.CrmPricing = CrmPricing;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/crm-site/Pricing.jsx", error: String((e && e.message) || e) }); }

// ui_kits/crm-site/ProductHome.jsx
try { (() => {
const DS = window.PrivatePracticeCollectiveDesignSystem_9dc6d2;
const {
  NavHeader,
  Footer,
  Button,
  Badge,
  FeatureCard,
  QuoteBlock,
  FoundingRibbon
} = DS;
function CrmHome() {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(NavHeader, {
    brand: "crm",
    links: ['Product', 'How it works', 'Pricing', 'Login'],
    cta: "Apply for founding access"
  }), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '88px 64px 72px',
      maxWidth: '880px',
      margin: '0 auto',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(FoundingRibbon, null, "Founding cohort now enrolling"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 500,
      fontSize: '54px',
      lineHeight: 1.12,
      color: 'var(--deep-text)',
      margin: '26px 0 20px'
    }
  }, "The front office of your practice, in one calm place."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '19px',
      lineHeight: 1.6,
      color: 'var(--mauve)',
      maxWidth: '680px',
      margin: '0 auto 32px'
    }
  }, "Private Practice CRM is a warm, therapist-aware CRM and workflow system for running the front office of a private practice \u2014 leads, consultations, scheduling, follow-up, and client communication together."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '14px',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg"
  }, "Apply for founding access"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "lg"
  }, "See how it works"))), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '0 64px 80px',
      maxWidth: '1140px',
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: '22px'
    }
  }, /*#__PURE__*/React.createElement(FeatureCard, {
    kicker: "Leads",
    title: "Lead & consult capture"
  }, "Every inquiry lands in one organized pipeline, from first contact to booked client."), /*#__PURE__*/React.createElement(FeatureCard, {
    kicker: "Scheduling",
    title: "Online scheduling & reminders"
  }, "Consults book themselves onto your calendar, with reminders that reduce no-shows."), /*#__PURE__*/React.createElement(FeatureCard, {
    kicker: "Inbox",
    title: "Two-way text & email"
  }, "One inbox for warm, on-brand follow-up \u2014 while you're in session."), /*#__PURE__*/React.createElement(FeatureCard, {
    kicker: "Pipeline",
    title: "A simple pipeline"
  }, "Inquiry \u2192 consult \u2192 client, visible at a glance. No spreadsheet wrangling."), /*#__PURE__*/React.createElement(FeatureCard, {
    kicker: "Site",
    title: "Branded site & booking funnel"
  }, "Your practice site and booking flow, wired straight into the CRM."), /*#__PURE__*/React.createElement(FeatureCard, {
    kicker: "PracticeOS",
    title: "Workflows behind the scenes"
  }, "PracticeOS \u2014 the method layer of workflows, automations, and templates \u2014 keeps it all running quietly."))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--deep-plum)',
      padding: '72px 64px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: '820px',
      margin: '0 auto',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontStyle: 'italic',
      fontWeight: 500,
      fontSize: '30px',
      lineHeight: 1.35,
      color: '#fff'
    }
  }, "\u201CLess scattered admin. More consistent client care.\u201D"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '28px'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    style: {
      background: 'var(--peach)',
      borderColor: 'var(--peach)',
      color: 'var(--deep-plum)'
    }
  }, "Apply for founding access")))), /*#__PURE__*/React.createElement(Footer, {
    brand: "crm"
  }));
}
window.CrmHome = CrmHome;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/crm-site/ProductHome.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.PILLAR_KEYS = __ds_scope.PILLAR_KEYS;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.FeatureCard = __ds_scope.FeatureCard;

__ds_ns.StatCard = __ds_scope.StatCard;

__ds_ns.FoundingRibbon = __ds_scope.FoundingRibbon;

__ds_ns.PricingCard = __ds_scope.PricingCard;

__ds_ns.QuoteBlock = __ds_scope.QuoteBlock;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.ConsentCheckbox = __ds_scope.ConsentCheckbox;

__ds_ns.Footer = __ds_scope.Footer;

__ds_ns.NavHeader = __ds_scope.NavHeader;

})();
