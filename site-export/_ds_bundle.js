/* @ds-bundle: {"format":4,"namespace":"MoreArchitectureDesignSystem_1c3961","components":[{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"IconButton","sourcePath":"components/buttons/IconButton.jsx"},{"name":"Badge","sourcePath":"components/feedback/Badge.jsx"},{"name":"Tag","sourcePath":"components/feedback/Tag.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"},{"name":"Dialog","sourcePath":"components/overlay/Dialog.jsx"},{"name":"Card","sourcePath":"components/surfaces/Card.jsx"}],"sourceHashes":{"components/buttons/Button.jsx":"45ae940f8f0d","components/buttons/IconButton.jsx":"3d57993dee71","components/feedback/Badge.jsx":"1b58fee07c4b","components/feedback/Tag.jsx":"9dfc261c3369","components/feedback/Toast.jsx":"6c0b2c198c29","components/feedback/Tooltip.jsx":"bd6d7b76cab9","components/forms/Checkbox.jsx":"656251070c87","components/forms/Input.jsx":"0fe27d928ad8","components/forms/Radio.jsx":"1b6908debbe1","components/forms/Select.jsx":"b81c995607b4","components/forms/Switch.jsx":"54efb25ddd3c","components/navigation/Tabs.jsx":"961aedb33c13","components/overlay/Dialog.jsx":"58aa19676a9f","components/surfaces/Card.jsx":"86d52842592e","i18n.js":"d4f9c52c40a7"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.MoreArchitectureDesignSystem_1c3961 = window.MoreArchitectureDesignSystem_1c3961 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/buttons/Button.jsx
try { (() => {
function PrimaryButton({
  size,
  disabled,
  children,
  onClick,
  style
}) {
  const ref = React.useRef(null);
  const [filled, setFilled] = React.useState(false);
  const [edge, setEdge] = React.useState({
    fx: '0%',
    fy: '-100%'
  });
  const sizes = {
    sm: {
      padding: '8px 14px',
      fontSize: 13
    },
    md: {
      padding: '12px 20px',
      fontSize: 15
    },
    lg: {
      padding: '16px 28px',
      fontSize: 17
    }
  };
  const computeEdge = e => {
    const rect = ref.current.getBoundingClientRect();
    const top = e.clientY - rect.top < rect.height / 2;
    return top ? {
      fx: '0%',
      fy: '-100%'
    } : {
      fx: '0%',
      fy: '100%'
    };
  };
  const onEnter = e => {
    if (disabled) return;
    setEdge(computeEdge(e));
    requestAnimationFrame(() => setFilled(true));
  };
  const onLeave = e => {
    if (disabled) return;
    setEdge(computeEdge(e));
    setFilled(false);
  };
  return React.createElement('button', {
    ref,
    disabled,
    onClick,
    onMouseEnter: onEnter,
    onMouseLeave: onLeave,
    style: {
      position: 'relative',
      overflow: 'hidden',
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      letterSpacing: '0.02em',
      background: 'transparent',
      border: '2px solid var(--accent-primary)',
      color: filled ? 'var(--color-cream)' : 'var(--accent-primary)',
      cursor: disabled ? 'default' : 'pointer',
      borderRadius: filled ? 'inherit' : '2px',
      boxShadow: 'none',
      transition: 'color 0.35s ease 0.05s, border-radius 0.4s cubic-bezier(0.22,1,0.36,1)',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      opacity: disabled ? 0.4 : 1,
      ...sizes[size],
      ...style
    }
  }, React.createElement('span', {
    style: {
      position: 'absolute',
      inset: '-2px',
      background: 'var(--accent-primary)',
      transform: `translate(${filled ? '0%' : edge.fx}, ${filled ? '0%' : edge.fy})`,
      transition: 'transform 0.4s cubic-bezier(0.22,1,0.36,1)',
      zIndex: 0
    }
  }), React.createElement('span', {
    style: {
      position: 'relative',
      zIndex: 1,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8
    }
  }, children));
}
function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  children,
  onClick,
  style
}) {
  if (variant === 'primary') return React.createElement(PrimaryButton, {
    size,
    disabled,
    children,
    onClick,
    style
  });
  const base = {
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    letterSpacing: '0.02em',
    border: 'none',
    borderRadius: 'var(--radius-none)',
    cursor: disabled ? 'default' : 'pointer',
    transition: 'transform var(--duration-fast) var(--ease-standard), background var(--duration-fast) var(--ease-standard)',
    opacity: disabled ? 0.4 : 1,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8
  };
  const sizes = {
    sm: {
      padding: '8px 14px',
      fontSize: 13
    },
    md: {
      padding: '12px 20px',
      fontSize: 15
    },
    lg: {
      padding: '16px 28px',
      fontSize: 17
    }
  };
  const variants = {
    accent: {
      background: 'var(--accent-primary)',
      color: 'var(--color-cream)',
      boxShadow: 'inset 0 0 0 2px var(--color-cream)'
    },
    secondary: {
      background: 'transparent',
      color: 'var(--color-black)',
      boxShadow: 'inset 0 0 0 2px var(--color-black)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--color-black)'
    }
  };
  return React.createElement('button', {
    disabled,
    onClick,
    style: {
      ...base,
      ...sizes[size],
      ...variants[variant],
      ...style
    },
    onMouseDown: e => {
      if (!disabled) e.currentTarget.style.transform = 'scale(0.98)';
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = 'scale(1)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'scale(1)';
    }
  }, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/buttons/IconButton.jsx
try { (() => {
function IconButton({
  icon,
  size = 36,
  variant = 'ghost',
  onClick,
  'aria-label': ariaLabel
}) {
  const variants = {
    ghost: {
      background: 'transparent',
      color: 'var(--color-black)'
    },
    filled: {
      background: 'var(--color-black)',
      color: 'var(--color-cream)'
    },
    outline: {
      background: 'transparent',
      color: 'var(--color-black)',
      boxShadow: 'inset 0 0 0 1px var(--border-strong)'
    }
  };
  return React.createElement('button', {
    onClick,
    'aria-label': ariaLabel,
    style: {
      width: size,
      height: size,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: 'none',
      borderRadius: 'var(--radius-none)',
      cursor: 'pointer',
      ...variants[variant]
    }
  }, icon);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Badge.jsx
try { (() => {
function Badge({
  children,
  color = 'black'
}) {
  const map = {
    black: {
      background: 'var(--color-black)',
      color: 'var(--color-cream)'
    },
    coral: {
      background: 'var(--color-coral)',
      color: 'var(--color-black)'
    },
    orange: {
      background: 'var(--color-orange)',
      color: 'var(--color-black)'
    },
    sage: {
      background: 'var(--color-sage)',
      color: 'var(--color-black)'
    }
  };
  return React.createElement('span', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      padding: '3px 8px',
      fontFamily: 'var(--font-body)',
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      borderRadius: 'var(--radius-sm)',
      ...map[color]
    }
  }, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Badge.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tag.jsx
try { (() => {
function Tag({
  children,
  onRemove
}) {
  return React.createElement('span', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '6px 12px',
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      borderRadius: 'var(--radius-full)',
      boxShadow: 'inset 0 0 0 1px var(--border-default)',
      background: 'var(--surface-card)'
    }
  }, children, onRemove && React.createElement('span', {
    onClick: onRemove,
    style: {
      cursor: 'pointer',
      fontWeight: 900,
      color: 'var(--text-secondary)'
    }
  }, '×'));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function Toast({
  message,
  variant = 'default',
  onClose
}) {
  const variants = {
    default: {
      background: 'var(--color-black)',
      color: 'var(--color-cream)'
    },
    accent: {
      background: 'var(--color-orange)',
      color: 'var(--color-black)'
    }
  };
  return React.createElement('div', {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '14px 18px',
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      boxShadow: 'var(--shadow-raised)',
      ...variants[variant]
    }
  }, React.createElement('span', {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900
    }
  }, '+'), React.createElement('span', {
    style: {
      flex: 1
    }
  }, message), onClose && React.createElement('span', {
    onClick: onClose,
    style: {
      cursor: 'pointer',
      opacity: 0.7
    }
  }, '×'));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function Tooltip({
  label,
  children
}) {
  const [show, setShow] = React.useState(false);
  return React.createElement('span', {
    style: {
      position: 'relative',
      display: 'inline-flex'
    },
    onMouseEnter: () => setShow(true),
    onMouseLeave: () => setShow(false)
  }, children, show && React.createElement('span', {
    style: {
      position: 'absolute',
      bottom: '120%',
      left: '50%',
      transform: 'translateX(-50%)',
      background: 'var(--color-black)',
      color: 'var(--color-cream)',
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      padding: '6px 10px',
      whiteSpace: 'nowrap',
      zIndex: 10
    }
  }, label));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({
  label,
  checked,
  onChange
}) {
  return React.createElement('label', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      cursor: 'pointer'
    }
  }, React.createElement('span', {
    onClick: () => onChange && onChange(!checked),
    style: {
      width: 18,
      height: 18,
      boxShadow: 'inset 0 0 0 1.5px var(--color-black)',
      background: checked ? 'var(--color-black)' : 'transparent',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--color-cream)',
      fontSize: 12,
      fontWeight: 900
    }
  }, checked ? '+' : ''), label);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function Input({
  label,
  placeholder,
  type = 'text',
  value,
  onChange,
  error
}) {
  return React.createElement('label', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontFamily: 'var(--font-body)',
      width: '100%'
    }
  }, label && React.createElement('span', {
    style: {
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      color: 'var(--text-secondary)'
    }
  }, label), React.createElement('input', {
    type,
    placeholder,
    value,
    onChange,
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      padding: '12px 14px',
      border: 'none',
      borderRadius: 'var(--radius-none)',
      boxShadow: error ? 'inset 0 0 0 1.5px var(--color-coral)' : 'inset 0 0 0 1px var(--border-default)',
      background: 'var(--surface-card)',
      outline: 'none'
    }
  }), error && React.createElement('span', {
    style: {
      fontSize: 12,
      color: 'var(--color-coral)'
    }
  }, error));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function Radio({
  label,
  checked,
  onChange
}) {
  return React.createElement('label', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      cursor: 'pointer'
    }
  }, React.createElement('span', {
    onClick: () => onChange && onChange(),
    style: {
      width: 18,
      height: 18,
      borderRadius: '999px',
      boxShadow: 'inset 0 0 0 1.5px var(--color-black)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, checked && React.createElement('span', {
    style: {
      width: 9,
      height: 9,
      borderRadius: '999px',
      background: 'var(--color-black)'
    }
  })), label);
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function Select({
  label,
  options = [],
  value,
  onChange
}) {
  return React.createElement('label', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontFamily: 'var(--font-body)',
      width: '100%'
    }
  }, label && React.createElement('span', {
    style: {
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      color: 'var(--text-secondary)'
    }
  }, label), React.createElement('select', {
    value,
    onChange,
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      padding: '12px 14px',
      border: 'none',
      borderRadius: 'var(--radius-none)',
      boxShadow: 'inset 0 0 0 1px var(--border-default)',
      background: 'var(--surface-card)',
      outline: 'none'
    }
  }, options.map(o => React.createElement('option', {
    key: o,
    value: o
  }, o))));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function Switch({
  checked,
  onChange,
  label
}) {
  return React.createElement('label', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      cursor: 'pointer'
    }
  }, React.createElement('span', {
    onClick: () => onChange && onChange(!checked),
    style: {
      width: 38,
      height: 20,
      background: checked ? 'var(--color-black)' : 'var(--color-stone)',
      position: 'relative',
      transition: 'background var(--duration-fast) var(--ease-standard)'
    }
  }, React.createElement('span', {
    style: {
      position: 'absolute',
      top: 2,
      left: checked ? 20 : 2,
      width: 16,
      height: 16,
      background: 'var(--color-cream)',
      transition: 'left var(--duration-fast) var(--ease-standard)'
    }
  })), label);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function Tabs({
  tabs = [],
  active,
  onChange
}) {
  const refs = React.useRef({});
  const [indicator, setIndicator] = React.useState({
    left: 0,
    width: 0
  });
  React.useEffect(() => {
    const el = refs.current[active];
    if (el) setIndicator({
      left: el.offsetLeft,
      width: el.offsetWidth
    });
  }, [active, tabs]);
  return React.createElement('div', {
    style: {
      position: 'relative',
      display: 'flex',
      gap: 0,
      borderBottom: '1px solid var(--border-default)',
      fontFamily: 'var(--font-body)'
    }
  }, tabs.map(t => React.createElement('button', {
    key: t,
    ref: el => refs.current[t] = el,
    onClick: () => onChange && onChange(t),
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: '12px 18px',
      fontSize: 13,
      fontWeight: 700,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      color: active === t ? 'var(--color-black)' : 'var(--text-secondary)',
      transition: 'color var(--duration-normal) var(--ease-standard)'
    }
  }, t)), React.createElement('div', {
    style: {
      position: 'absolute',
      bottom: -1,
      left: indicator.left,
      width: indicator.width,
      height: 2,
      background: 'var(--color-black)',
      transition: 'left var(--duration-normal) var(--ease-standard), width var(--duration-normal) var(--ease-standard)'
    }
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/overlay/Dialog.jsx
try { (() => {
function Dialog({
  open,
  title,
  children,
  onClose
}) {
  if (!open) return null;
  return React.createElement('div', {
    style: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(20,19,16,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100
    }
  }, React.createElement('div', {
    style: {
      background: 'var(--surface-card)',
      width: 420,
      maxWidth: '90vw',
      padding: 28,
      boxShadow: 'var(--shadow-raised)',
      fontFamily: 'var(--font-body)'
    }
  }, React.createElement('div', {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 16
    }
  }, React.createElement('span', {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 20
    }
  }, title), React.createElement('span', {
    onClick: onClose,
    style: {
      cursor: 'pointer',
      fontSize: 20
    }
  }, '×')), children));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlay/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Card.jsx
try { (() => {
function Card({
  title,
  meta,
  children,
  image,
  style
}) {
  return React.createElement('div', {
    style: {
      background: 'var(--surface-card)',
      boxShadow: 'var(--shadow-card)',
      border: '1px solid var(--border-default)',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'var(--font-body)',
      ...style
    }
  }, image && React.createElement('img', {
    src: image,
    style: {
      width: '100%',
      height: 180,
      objectFit: 'cover'
    }
  }), React.createElement('div', {
    style: {
      padding: 18,
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, meta && React.createElement('span', {
    style: {
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: 'var(--text-secondary)'
    }
  }, meta), title && React.createElement('span', {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 18,
      letterSpacing: '-0.01em'
    }
  }, title), children));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Card.jsx", error: String((e && e.message) || e) }); }

// i18n.js
try { (() => {
(function () {
  var translations = {
    en: {
      navWork: 'Work',
      navStudio: 'Studio',
      navApproach: 'Services',
      navContact: 'Contact',
      startProject: 'Start a project',
      searchPlaceholder: 'Search projects, pages…',
      searchWork: 'Work — Selected projects',
      searchStudio: 'Studio — Our approach',
      searchContact: 'Contact — Get in touch',
      searchNoResults: 'No results for',
      searchPages: 'Page',
      searchProjects: 'Project',
      heroTitle: 'MORE THAN A BUILDING.',
      heroSub: 'Architecture built on addition, balance, and precision.',
      studioEyebrow: 'Studio',
      studioLead: 'We design from one clear idea outward — the fall of light, the run of a wall — before we design from a brief.',
      servicesTitle: 'WHAT WE DO.',
      servicesLead: 'From first sketch to final permit — residential design, renovations, interiors, and full planning delivery, always built from one clear idea.',
      servicesEyebrow: 'What we do',
      tagSiteLed: 'Site-led',
      tagMaterial: 'Material honesty',
      tagDetail: 'Quiet detail',
      tagBuilt: 'Built to last',
      workEyebrow: 'Selected work',
      civicMeta: 'Civic · 2024',
      civicTitle: 'Civic Cultural Centre',
      courtyardMeta: 'Residential · 2023',
      courtyardTitle: 'Courtyard House',
      riversideMeta: 'Commercial · 2022',
      riversideTitle: 'Riverside Offices',
      servicesEyebrow: 'What we do',
      svc1Title: 'Residential design',
      svc1Body: 'New homes and additions designed from the plot outward — orientation, light, and the character of the street shape every plan before a single room does.',
      svc2Title: 'Renovations',
      svc2Body: 'Careful work on existing buildings: reading what a structure wants to keep, and giving the rest room to become quieter and more useful.',
      svc3Title: 'Interior architecture',
      svc3Body: 'Layout, light and material carried through to the last detail — interiors designed alongside the architecture, not applied to it afterwards.',
      svc4Title: 'Planning & permits',
      svc4Body: 'Full-service delivery through the permitting process, from concept submission to final approval — one point of contact from first sketch to build.',
      studioSecEyebrow: 'The studio',
      studioSecTitle: 'A small studio, built to last',
      studioSecBody: 'A team of four carries every project from first sketch to final permit — civic, residential, and commercial work, always built from one clear organizing idea.',
      contactTitle: 'Planning something ambitious?',
      contactBody: 'Tell us about the site and what you have in mind. We take on a small number of projects at a time, so an early conversation is the best place to start.',
      bookConsultation: 'Book a consultation',
      footerName: 'More Architecture+',
      footerStudioNo: 'Studio 2601',
      footerContact: 'Contact',
      footerHours: 'Hours',
      footerHoursValue: 'Mon–Fri, 9:00–17:00',
      footerSite: 'Site',
      aboutEyebrow: 'STUDIO',
      aboutTitle: 'WE BUILD BY ADDITION.',
      aboutLead: 'A small studio working on civic, residential, and commercial architecture — every project starts from one clear idea and adds precision, not ornament.',
      approachEyebrow: 'APPROACH',
      step1: 'STEP 01',
      step1Title: 'Find the idea',
      step1Body: 'Every project begins with one clear organizing principle — a single move that governs mass, light, and circulation.',
      step2: 'STEP 02',
      step2Title: 'Add with intent',
      step2Body: 'We layer material, structure, and detail only where they earn their place. Nothing decorative, nothing wasted.',
      step3: 'STEP 03',
      step3Title: 'Deliver precisely',
      step3Body: 'Construction documents are treated like the brand system itself — exact, numbered, and built to spec.',
      valuesEyebrow: 'VALUES',
      valuesTitle: 'MORE is about adding value.',
      valuesBody: 'The plus sign is the universal symbol of addition. It can stand alone or live alongside the word — together they form a bold, timeless identity for architecture practice.',
      tagAdditive: 'ADDITIVE',
      tagIntentional: 'INTENTIONAL',
      tagPrecise: 'PRECISE',
      tagTimeless: 'TIMELESS',
      tagBold: 'BOLD',
      tagFunctional: 'FUNCTIONAL',
      ctaBig: "LET'S ADD SOMETHING TOGETHER.",
      ctaButton: 'Start a project',
      contactEyebrow: 'CONTACT',
      contactHero: "LET'S ADD SOMETHING TOGETHER.",
      contactSub: 'Tell us about the project. We reply within two working days.',
      nameLabel: 'Name',
      emailLabel: 'Email',
      projectLabel: 'Project',
      sendMessage: 'Send message',
      sentTitle: 'Message sent.',
      sentBody: 'Thanks, a member of the studio will be in touch shortly.',
      infoStudio: 'STUDIO',
      infoEmail: 'EMAIL',
      infoPhone: 'PHONE',
      infoStudioNo: 'STUDIO NO.',
      langNameEn: 'English',
      langNameMt: 'Malti',
      langNameDe: 'Deutsch',
      backToWork: '← BACK TO WORK',
      moreWork: 'MORE WORK',
      projLabel: 'PROJECT',
      projNoLabel: 'PROJECT NO.',
      scaleLabel: 'SCALE',
      tabApproach: 'Approach',
      tabProcess: 'Process',
      tabDelivery: 'Delivery',
      captionApproach: 'How we start every project — the questions we ask before a single line is drawn.',
      captionProcess: 'How the work moves day to day, from first sketch to signed-off drawings.',
      captionDelivery: 'How a project reaches the client, on site and after handover.',
      procPhase1: 'PHASE 01',
      procPhase1Title: 'Site & brief',
      procPhase1Body: 'We walk the site, meet the client, and write a one-page brief — the only document every later decision gets checked against.',
      procPhase2: 'PHASE 02',
      procPhase2Title: 'Design development',
      procPhase2Body: 'Plans, sections, and models iterate together in weekly reviews, refining the single idea rather than replacing it.',
      procPhase3: 'PHASE 03',
      procPhase3Title: 'Documentation',
      procPhase3Body: 'Drawings are produced to construction standard in parallel with contractor pricing, so nothing is redrawn twice.',
      delStage1: 'STAGE 01',
      delStage1Title: 'Permitting',
      delStage1Body: 'We manage submissions and revisions directly with planning authorities until full approval is secured.',
      delStage2: 'STAGE 02',
      delStage2Title: 'On-site oversight',
      delStage2Body: 'A studio architect visits weekly through construction to check the build against the drawn intent.',
      delStage3: 'STAGE 03',
      delStage3Title: 'Handover',
      delStage3Body: 'Clients receive as-built drawings, a maintenance guide, and a direct line to the studio after move-in.'
    },
    mt: {
      navWork: 'Xogħol',
      navStudio: 'Studjo',
      navApproach: 'Servizzi',
      navContact: 'Kuntatt',
      startProject: 'Ibda proġett',
      searchPlaceholder: 'Fittex proġetti, paġni…',
      searchWork: 'Xogħol — Proġetti magħżula',
      searchStudio: 'Studjo — L-approċċ tagħna',
      searchContact: 'Kuntatt — Ikkuntattjana',
      searchNoResults: 'L-ebda riżultat għal',
      searchPages: 'Paġna',
      searchProjects: 'Proġett',
      heroTitle: 'AKTAR MINN BINI.',
      heroSub: 'Arkitettura mibnija fuq iż-żieda, il-bilanċ u l-preċiżjoni.',
      studioEyebrow: 'Studjo',
      studioLead: "Niddisinjaw minn idea waħda ċara 'l barra — id-dawl li jaqa', il-mixja ta' ħajt — qabel niddisinjaw minn brief.",
      servicesTitle: 'DAK LI NAGĦMLU.',
      servicesLead: 'Mill-ewwel abbozz sal-permess finali — disinn residenzjali, rinnovazzjonijiet, interni, u konsenja sħiħa ta\' ppjanar, dejjem mibnija minn idea waħda ċara.',
      servicesEyebrow: 'Xi nagħmlu',
      tagSiteLed: 'Immexxi mis-sit',
      tagMaterial: 'Onestà tal-materjal',
      tagDetail: 'Dettall kwiet',
      tagBuilt: 'Mibni biex idum',
      workEyebrow: 'Xogħol magħżul',
      civicMeta: 'Ċiviku · 2024',
      civicTitle: 'Ċentru Kulturali Ċiviku',
      courtyardMeta: 'Residenzjali · 2023',
      courtyardTitle: 'Dar bil-Bitħa',
      riversideMeta: 'Kummerċjali · 2022',
      riversideTitle: 'Uffiċċji tax-Xatt',
      servicesEyebrow: 'Xi nagħmlu',
      svc1Title: 'Disinn residenzjali',
      svc1Body: "Djar ġodda u estensjonijiet iddisinjati mill-plott 'l barra — l-orjentazzjoni, id-dawl, u l-karattru tat-triq ifasslu kull pjan qabel kamra waħda.",
      svc2Title: 'Rinnovazzjonijiet',
      svc2Body: "Xogħol bir-reqqa fuq bini eżistenti: naqraw x'jixtieq iżomm l-istruttura, u nagħtu lok lill-bqija biex isir aktar kwiet u utli.",
      svc3Title: 'Arkitettura interna',
      svc3Body: 'Tqassim, dawl u materjal imwassla sal-aħħar dettall — l-interni ddisinjati flimkien mal-arkitettura, mhux miżjuda warajha.',
      svc4Title: 'Ippjanar u permessi',
      svc4Body: "Konsenja sħiħa tul il-proċess tal-permessi, mis-sottomissjoni tal-kunċett sal-approvazzjoni finali — punt wieħed ta' kuntatt mill-ewwel abbozz sal-bini.",
      studioSecEyebrow: 'L-istudjo',
      studioSecTitle: 'Studjo żgħir, mibni biex idum',
      studioSecBody: "Tim ta' erbgħa jġorr kull proġett mill-ewwel abbozz sal-permess finali — xogħol ċiviku, residenzjali u kummerċjali, dejjem mibni minn idea organizzattiva waħda ċara.",
      contactTitle: 'Qed tippjana xi ħaġa ambizzjuża?',
      contactBody: "Għidilna dwar is-sit u x'għandek f'moħħok. Naċċettaw għadd żgħir ta' proġetti kull darba, għalhekk konverżazzjoni bikrija hija l-aħjar post minn fejn tibda.",
      bookConsultation: 'Ibbukkja konsultazzjoni',
      footerName: 'More Architecture+',
      footerStudioNo: 'Studjo 2601',
      footerContact: 'Kuntatt',
      footerHours: 'Ħinijiet',
      footerHoursValue: 'Mit-Tnejn sal-Ġimgħa, 9:00–17:00',
      footerSite: 'Sit',
      aboutEyebrow: 'STUDJO',
      aboutTitle: 'AĦNA NIBNU BIŻ-ŻIEDA.',
      aboutLead: 'Studjo żgħir li jaħdem fuq arkitettura ċivika, residenzjali u kummerċjali — kull proġett jibda minn idea waħda ċara u jżid preċiżjoni, mhux ornament.',
      approachEyebrow: 'APPROĊĊ',
      step1: 'PASS 01',
      step1Title: 'Sib l-idea',
      step1Body: 'Kull proġett jibda b\'prinċipju organizzattiv ċar wieħed — mossa waħda li tirregola l-massa, id-dawl u ċ-ċirkolazzjoni.',
      step2: 'PASS 02',
      step2Title: "Żid b'intenzjoni",
      step2Body: 'Nlaqqgħu materjal, struttura u dettall biss fejn jistħoqqilhom postom. Xejn dekorattiv, xejn moħli.',
      step3: 'PASS 03',
      step3Title: 'Wassal b\'preċiżjoni',
      step3Body: 'Id-dokumenti tal-kostruzzjoni jiġu ttrattati bħas-sistema tal-marka nnifisha — eżatti, innumerati, u mibnija skont l-ispeċifika.',
      valuesEyebrow: 'VALURI',
      valuesTitle: 'MORE tfisser iżid valur.',
      valuesBody: "Is-sinjal tal-pożittiv huwa s-simbolu universali taż-żieda. Jista' joqgħod waħdu jew flimkien mal-kelma — flimkien jiffurmaw identità qawwija u dejjiema għall-prattika tal-arkitettura.",
      tagAdditive: 'ADDITTIV',
      tagIntentional: 'INTENZJONAT',
      tagPrecise: 'PREĊIŻ',
      tagTimeless: 'DEJJIEM',
      tagBold: 'QAWWI',
      tagFunctional: 'FUNZJONALI',
      ctaBig: 'ĦA NŻIDU XI ĦAĠA FLIMKIEN.',
      ctaButton: 'Ibda proġett',
      contactEyebrow: 'KUNTATT',
      contactHero: 'ĦA NŻIDU XI ĦAĠA FLIMKIEN.',
      contactSub: 'Għidilna dwar il-proġett. Inweġbu fi żmien jumejn tax-xogħol.',
      nameLabel: 'Isem',
      emailLabel: 'Email',
      projectLabel: 'Proġett',
      sendMessage: 'Ibgħat messaġġ',
      sentTitle: 'Messaġġ mibgħut.',
      sentBody: 'Grazzi — membru tal-istudjo jikkuntattjak dalwaqt.',
      infoStudio: 'STUDJO',
      infoEmail: 'EMAIL',
      infoPhone: 'TELEFON',
      infoStudioNo: 'NUMRU STUDJO',
      langNameEn: 'Ingliż',
      langNameMt: 'Malti',
      langNameDe: 'Ġermaniż',
      backToWork: '← LURA GĦAX-XOGĦOL',
      moreWork: 'AKTAR XOGĦOL',
      projLabel: 'PROĠETT',
      projNoLabel: 'NUMRU PROĠETT',
      scaleLabel: 'SKALA',
      tabApproach: 'Approċċ',
      tabProcess: 'Proċess',
      tabDelivery: 'Konsenja',
      captionApproach: 'Kif nibdew kull proġett — il-mistoqsijiet li nagħmlu qabel ma tinġibed linja waħda.',
      captionProcess: 'Kif jimxi x-xogħol jum b\'jum, mill-ewwel abbozz sad-disinji ffirmati.',
      captionDelivery: 'Kif proġett jasal għand il-klijent, fuq is-sit u wara l-konsenja.',
      procPhase1: 'FAŻI 01',
      procPhase1Title: 'Sit u brief',
      procPhase1Body: 'Nimxu fuq is-sit, niltaqgħu mal-klijent, u niktbu brief ta\' paġna waħda — l-uniku dokument li kull deċiżjoni sussegwenti tiġi vverifikata kontra tiegħu.',
      procPhase2: 'FAŻI 02',
      procPhase2Title: 'Żvilupp tad-disinn',
      procPhase2Body: 'Pjanti, sezzjonijiet, u mudelli jiżviluppaw flimkien f\'reviżjonijiet ta\' kull ġimgħa, jirfinaw l-idea waħda minflok jibdluha.',
      procPhase3: 'FAŻI 03',
      procPhase3Title: 'Dokumentazzjoni',
      procPhase3Body: 'Id-disinji jiġu prodotti skont l-istandard tal-kostruzzjoni flimkien mal-ipprezzar tal-kuntrattur, biex xejn ma jiġi mfassal darbtejn.',
      delStage1: 'ISTADJU 01',
      delStage1Title: 'Permessi',
      delStage1Body: 'Immexxu s-sottomissjonijiet u r-reviżjonijiet direttament mal-awtoritajiet tal-ippjanar sakemm tinkiseb l-approvazzjoni sħiħa.',
      delStage2: 'ISTADJU 02',
      delStage2Title: 'Superviżjoni fuq is-sit',
      delStage2Body: 'Perit tal-istudjo jżur kull ġimgħa tul il-bini biex jivverifika l-bini kontra l-intenzjoni ddisinjata.',
      delStage3: 'ISTADJU 03',
      delStage3Title: 'Konsenja',
      delStage3Body: 'Il-klijenti jirċievu disinji as-built, gwida ta\' manutenzjoni, u linja diretta mal-istudjo wara li jidħlu.'
    },
    de: {
      navWork: 'Arbeiten',
      navStudio: 'Studio',
      navApproach: 'Leistungen',
      navContact: 'Kontakt',
      startProject: 'Projekt starten',
      searchPlaceholder: 'Projekte, Seiten durchsuchen…',
      searchWork: 'Arbeiten — Ausgewählte Projekte',
      searchStudio: 'Studio — Unser Ansatz',
      searchContact: 'Kontakt — Nehmen Sie Kontakt auf',
      searchNoResults: 'Keine Ergebnisse für',
      searchPages: 'Seite',
      searchProjects: 'Projekt',
      heroTitle: 'MEHR ALS EIN GEBÄUDE.',
      heroSub: 'Architektur, die auf Addition, Balance und Präzision aufbaut.',
      studioEyebrow: 'Studio',
      studioLead: 'Wir entwerfen von einer klaren Idee ausgehend — dem Lichteinfall, dem Verlauf einer Wand — bevor wir von einem Briefing ausgehen.',
      servicesTitle: 'WAS WIR TUN.',
      servicesLead: 'Vom ersten Entwurf bis zur endgültigen Genehmigung — Wohnbau-Entwurf, Renovierungen, Innenarchitektur und vollständige Planungsbetreuung, stets aus einer klaren Idee entwickelt.',
      servicesEyebrow: 'Was wir tun',
      tagSiteLed: 'Standortgeführt',
      tagMaterial: 'Materialehrlichkeit',
      tagDetail: 'Stilles Detail',
      tagBuilt: 'Für die Ewigkeit gebaut',
      workEyebrow: 'Ausgewählte Arbeiten',
      civicMeta: 'Öffentlich · 2024',
      civicTitle: 'Ziviles Kulturzentrum',
      courtyardMeta: 'Wohnen · 2023',
      courtyardTitle: 'Hofhaus',
      riversideMeta: 'Gewerbe · 2022',
      riversideTitle: 'Bürogebäude am Fluss',
      servicesEyebrow: 'Was wir tun',
      svc1Title: 'Wohnbau-Entwurf',
      svc1Body: 'Neubauten und Erweiterungen, vom Grundstück aus gedacht — Ausrichtung, Licht und der Charakter der Straße prägen jeden Plan, bevor ein einziger Raum entsteht.',
      svc2Title: 'Renovierungen',
      svc2Body: 'Sorgfältige Arbeit an bestehenden Gebäuden: erkennen, was eine Struktur bewahren möchte, und dem Rest Raum geben, ruhiger und nützlicher zu werden.',
      svc3Title: 'Innenarchitektur',
      svc3Body: 'Grundriss, Licht und Material bis ins letzte Detail durchgezogen — Innenräume, die zusammen mit der Architektur entworfen werden, nicht nachträglich aufgesetzt.',
      svc4Title: 'Planung & Genehmigungen',
      svc4Body: 'Vollständige Betreuung durch den Genehmigungsprozess, von der Konzepteinreichung bis zur endgültigen Genehmigung — ein Ansprechpartner vom ersten Entwurf bis zum Bau.',
      studioSecEyebrow: 'Das Studio',
      studioSecTitle: 'Ein kleines Studio, für die Ewigkeit gebaut',
      studioSecBody: 'Ein vierköpfiges Team begleitet jedes Projekt vom ersten Entwurf bis zur endgültigen Genehmigung — zivile, Wohn- und Gewerbeprojekte, stets aus einer klaren Leitidee entwickelt.',
      contactTitle: 'Planen Sie etwas Ambitioniertes?',
      contactBody: 'Erzählen Sie uns vom Grundstück und Ihren Vorstellungen. Wir übernehmen jeweils nur wenige Projekte, daher lohnt sich ein frühes Gespräch.',
      bookConsultation: 'Beratungstermin buchen',
      footerName: 'More Architecture+',
      footerStudioNo: 'Studio 2601',
      footerContact: 'Kontakt',
      footerHours: 'Öffnungszeiten',
      footerHoursValue: 'Mo–Fr, 9:00–17:00',
      footerSite: 'Seite',
      aboutEyebrow: 'STUDIO',
      aboutTitle: 'WIR BAUEN DURCH ADDITION.',
      aboutLead: 'Ein kleines Studio für zivile, Wohn- und Gewerbearchitektur — jedes Projekt beginnt mit einer klaren Idee und fügt Präzision hinzu, kein Ornament.',
      approachEyebrow: 'ANSATZ',
      step1: 'SCHRITT 01',
      step1Title: 'Die Idee finden',
      step1Body: 'Jedes Projekt beginnt mit einem klaren Ordnungsprinzip — einer einzigen Bewegung, die Masse, Licht und Erschließung bestimmt.',
      step2: 'SCHRITT 02',
      step2Title: 'Gezielt hinzufügen',
      step2Body: 'Wir schichten Material, Struktur und Detail nur dort, wo sie ihren Platz verdienen. Nichts Dekoratives, nichts Verschwendetes.',
      step3: 'SCHRITT 03',
      step3Title: 'Präzise liefern',
      step3Body: 'Ausführungspläne werden wie das Markensystem selbst behandelt — exakt, nummeriert und nach Spezifikation gebaut.',
      valuesEyebrow: 'WERTE',
      valuesTitle: 'MORE bedeutet, Wert hinzuzufügen.',
      valuesBody: 'Das Pluszeichen ist das universelle Symbol der Addition. Es kann allein stehen oder neben dem Wort leben — zusammen bilden sie eine kühne, zeitlose Identität für die Architekturpraxis.',
      tagAdditive: 'ADDITIV',
      tagIntentional: 'BEWUSST',
      tagPrecise: 'PRÄZISE',
      tagTimeless: 'ZEITLOS',
      tagBold: 'KÜHN',
      tagFunctional: 'FUNKTIONAL',
      ctaBig: 'LASST UNS ZUSAMMEN ETWAS HINZUFÜGEN.',
      ctaButton: 'Projekt starten',
      contactEyebrow: 'KONTAKT',
      contactHero: 'LASST UNS ZUSAMMEN ETWAS HINZUFÜGEN.',
      contactSub: 'Erzählen Sie uns von Ihrem Projekt. Wir antworten innerhalb von zwei Werktagen.',
      nameLabel: 'Name',
      emailLabel: 'E-Mail',
      projectLabel: 'Projekt',
      sendMessage: 'Nachricht senden',
      sentTitle: 'Nachricht gesendet.',
      sentBody: 'Danke — ein Mitglied des Studios meldet sich in Kürze bei Ihnen.',
      infoStudio: 'STUDIO',
      infoEmail: 'E-MAIL',
      infoPhone: 'TELEFON',
      infoStudioNo: 'STUDIO-NR.',
      langNameEn: 'Englisch',
      langNameMt: 'Maltesisch',
      langNameDe: 'Deutsch',
      backToWork: '← ZURÜCK ZU ARBEITEN',
      moreWork: 'WEITERE ARBEITEN',
      projLabel: 'PROJEKT',
      projNoLabel: 'PROJEKT-NR.',
      scaleLabel: 'MASSSTAB',
      tabApproach: 'Ansatz',
      tabProcess: 'Prozess',
      tabDelivery: 'Lieferung',
      captionApproach: 'Wie wir jedes Projekt beginnen — die Fragen, die wir stellen, bevor eine einzige Linie gezeichnet wird.',
      captionProcess: 'Wie die Arbeit Tag für Tag verläuft, vom ersten Entwurf bis zu den freigegebenen Plänen.',
      captionDelivery: 'Wie ein Projekt beim Kunden ankommt, auf der Baustelle und nach der Übergabe.',
      procPhase1: 'PHASE 01',
      procPhase1Title: 'Standort & Briefing',
      procPhase1Body: 'Wir besichtigen den Standort, treffen den Kunden und verfassen ein einseitiges Briefing — das einzige Dokument, an dem jede spätere Entscheidung geprüft wird.',
      procPhase2: 'PHASE 02',
      procPhase2Title: 'Entwurfsentwicklung',
      procPhase2Body: 'Pläne, Schnitte und Modelle entwickeln sich gemeinsam in wöchentlichen Reviews weiter und verfeinern die eine Idee, statt sie zu ersetzen.',
      procPhase3: 'PHASE 03',
      procPhase3Title: 'Dokumentation',
      procPhase3Body: 'Zeichnungen werden parallel zur Angebotskalkulation der Bauunternehmer auf Ausführungsniveau erstellt, sodass nichts doppelt gezeichnet wird.',
      delStage1: 'STUFE 01',
      delStage1Title: 'Genehmigung',
      delStage1Body: 'Wir betreuen Einreichungen und Überarbeitungen direkt mit den Genehmigungsbehörden, bis die vollständige Freigabe vorliegt.',
      delStage2: 'STUFE 02',
      delStage2Title: 'Baubegleitung',
      delStage2Body: 'Ein Studio-Architekt besucht die Baustelle wöchentlich, um den Bau mit der Entwurfsabsicht abzugleichen.',
      delStage3: 'STUFE 03',
      delStage3Title: 'Übergabe',
      delStage3Body: 'Kunden erhalten Bestandspläne, eine Wartungsanleitung und eine direkte Verbindung zum Studio nach dem Einzug.'
    }
  };
  function getLang() {
    try {
      return localStorage.getItem('ds-lang') || 'en';
    } catch (e) {
      return 'en';
    }
  }
  function setLang(l) {
    try {
      localStorage.setItem('ds-lang', l);
    } catch (e) {}
    window.dispatchEvent(new CustomEvent('ds-langchange', {
      detail: l
    }));
  }
  function t(lang, key) {
    return translations[lang] && translations[lang][key] || translations.en[key] || key;
  }
  window.MADS_I18N = {
    translations: translations,
    getLang: getLang,
    setLang: setLang,
    t: t
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "i18n.js", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Card = __ds_scope.Card;

})();
