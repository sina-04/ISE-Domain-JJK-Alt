export const styleOptions = [
  {
    id: 'navy',
    name: { en: 'Navy + Gold', fa: 'سرمه‌ای و طلایی' },
    description: { en: 'University navy and gold', fa: 'سرمه‌ای و طلایی دانشگاه' },
    dark: ['#0b1f37', '#0f2a4a', '#f5c518'],
    light: ['#fffbea', '#0f2a4a', '#f5c518'],
  },
  {
    id: 'graphite',
    name: { en: 'Graphite + Amber', fa: 'گرافیت و کهربا' },
    description: { en: 'Crisp surfaces, warm emphasis', fa: 'سطوح دقیق، تأکید گرم' },
    dark: ['#15181b', '#20262b', '#e3a23b'],
    light: ['#f5f3ed', '#ffffff', '#8a570d'],
  },
  {
    id: 'forest',
    name: { en: 'Paper + Forest', fa: 'کاغذ و جنگل' },
    description: { en: 'A quiet student field guide', fa: 'راهنمای آرام دانشجویی' },
    dark: ['#17201b', '#202d25', '#8fc7a3'],
    light: ['#f4f4ed', '#ffffff', '#235c43'],
  },
  {
    id: 'blueprint',
    name: { en: 'Blueprint + Copper', fa: 'نقشه و مس' },
    description: { en: 'Cool blue, considered copper', fa: 'آبی خنک، جزئیات مسی' },
    dark: ['#14212b', '#1d2e3b', '#8cbbd9'],
    light: ['#f2f5f6', '#ffffff', '#245a78'],
  },
  {
    id: 'vermilion',
    name: { en: 'Charcoal + Vermilion', fa: 'زغال و شنگرف' },
    description: { en: 'Warm neutrals, expressive coral', fa: 'رنگ‌های خنثی گرم، مرجانی زنده' },
    dark: ['#191b1a', '#252825', '#f07b62'],
    light: ['#f6f3ee', '#ffffff', '#ac3e2d'],
  },
] as const;

export type SiteStyle = (typeof styleOptions)[number]['id'];
export const defaultStyle: SiteStyle = 'navy';
export const styleIds = styleOptions.map(({ id }) => id);

export function isSiteStyle(value: unknown): value is SiteStyle {
  return styleOptions.some(({ id }) => id === value);
}

export function readStyle(): SiteStyle {
  const value = document.documentElement.dataset.style;
  return isSiteStyle(value) ? value : defaultStyle;
}

export function subscribeStyle(listener: () => void) {
  window.addEventListener('ise-stylechange', listener);
  return () => window.removeEventListener('ise-stylechange', listener);
}

export function applyStyle(value: string) {
  if (!isSiteStyle(value)) return;
  document.documentElement.dataset.style = value;
  try {
    localStorage.setItem('ise-style', value);
  } catch {
    // The in-memory preference still works when storage is blocked.
  }
  window.dispatchEvent(new Event('ise-stylechange'));
}

// Run before paint, including full document navigation and language changes.
export const appearanceBootstrap = `(()=>{const root=document.documentElement;const fa=/(?:^|\\/)fa(?:\\/|$)/.test(location.pathname);root.lang=fa?'fa':'en';root.dir=fa?'rtl':'ltr';let style='${defaultStyle}',theme='light';try{style=localStorage.getItem('ise-style')||style;theme=localStorage.getItem('ise-theme')||theme}catch{}root.dataset.style=${JSON.stringify(styleIds)}.includes(style)?style:'${defaultStyle}';root.dataset.theme=theme==='dark'?'dark':'light'})();`;
