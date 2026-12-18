'use client';
/* Supplied SVG artwork is preserved without raster optimization. */
/* eslint-disable @next/next/no-img-element */

import {
  Suspense,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent,
} from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { flushSync } from 'react-dom';
import {
  ChevronLeft,
  ChevronRight,
  ArrowUp,
  Globe2,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import Link from '@/components/site-link';
import { guideSections } from '@/lib/student-guide';
import { StudentGuide } from '@/components/student-guide';
import { DomainOverview } from '@/components/domain-overview';
import { Explorer } from '@/components/explorer';
import { DataSciencePage } from '@/components/data-science-page';
import { SiteSearch } from '@/components/site-search';
import type { Locale } from '@/lib/domain-config';
import { withBasePath } from '@/lib/base-path';
import { SocialLinks } from '@/components/social-links';
import { StyleSwitcher } from '@/components/style-switcher';

const navigation = [
  ['home', 'Overview', 'نمای کلی'],
  ...guideSections,
  ['courses', 'Courses', 'درس‌ها'],
  ['chart', 'Curriculum', 'برنامه درسی'],
  ['majors', 'Graduate pathways', 'گرایش‌های ارشد'],
  ['careers', 'Careers', 'مسیرهای شغلی'],
  ['tools', 'Tools & software', 'ابزار و نرم‌افزار'],
  ['resources', 'Reading room', 'کتابخانه'],
  ['wikipedia', 'Wikipedia', 'ویکی‌پدیا'],
] as const;

const subscribeTheme = (listener: () => void) => {
  window.addEventListener('ise-themechange', listener);
  return () => window.removeEventListener('ise-themechange', listener);
};
const readTheme = () =>
  document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
function GitHubMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
    >
      <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2.23c-3.22.7-3.9-1.37-3.9-1.37-.52-1.34-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.74.4-1.25.73-1.54-2.57-.29-5.27-1.28-5.27-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.47.11-3.05 0 0 .97-.31 3.16 1.18a10.99 10.99 0 0 1 5.76 0c2.19-1.49 3.15-1.18 3.15-1.18.63 1.58.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.71 5.38-5.29 5.67.42.36.79 1.06.79 2.14v3.18c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z" />
    </svg>
  );
}

export function DomainApp({
  locale,
  section,
}: {
  locale: Locale;
  section: string;
}) {
  const fa = locale === 'fa';
  const t = (en: string, per: string) => (fa ? per : en);
  const href = (id: string) => `/${locale}${id === 'home' ? '' : `/${id}`}`;
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => 'light');
  const [activeSection, setActiveSection] = useState(section);
  const [menu, setMenu] = useState(false);
  const themeTransition = useRef(false);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = fa ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('ise-language', locale);
    } catch {}
  }, [locale, fa]);

  useEffect(() => {
    const syncSection = () => {
      const parts = window.location.pathname.split('/').filter(Boolean);
      const localeIndex = parts.lastIndexOf(locale);
      setActiveSection(parts[localeIndex + 1] || 'home');
      setMenu(false);
    };
    window.addEventListener('popstate', syncSection);
    return () => window.removeEventListener('popstate', syncSection);
  }, [locale]);

  useEffect(() => {
    if (!menu) return;
    const desktop = window.matchMedia('(min-width: 801px)');
    const onResize = () => {
      if (desktop.matches) setMenu(false);
    };
    desktop.addEventListener('change', onResize);
    return () => desktop.removeEventListener('change', onResize);
  }, [menu]);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches || !('IntersectionObserver' in window)) return;
    const tracked = new Map<Element, Animation | null>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tracked.get(entry.target)?.play();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -24px 0px' },
    );
    const register = () => {
      document
        .querySelectorAll(
          '.field-entry, .next-directory, .industry-note, .course-group, .pathway-card, .tool-card, .resource-row, .wiki-row',
        )
        .forEach((element) => {
          if (tracked.has(element) || reducedMotion.matches) return;
          tracked.set(element, null);
          if (element.getBoundingClientRect().top < window.innerHeight - 40)
            return;
          if (typeof element.animate !== 'function') return;
          const animation = element.animate(
            [
              { opacity: 0, transform: 'translateY(16px)' },
              { opacity: 1, transform: 'translateY(0)' },
            ],
            {
              duration: 420,
              easing: 'cubic-bezier(.23, 1, .32, 1)',
              fill: 'both',
            },
          );
          animation.pause();
          animation.currentTime = 0;
          tracked.set(element, animation);
          void animation.finished
            .then(() => animation.cancel())
            .catch(() => {});
          observer.observe(element);
        });
    };
    const revealFocused = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      for (
        let element: Element | null = event.target;
        element;
        element = element.parentElement
      ) {
        tracked.get(element)?.finish();
      }
    };
    const revealAll = () => {
      if (reducedMotion.matches)
        tracked.forEach((animation) => animation?.cancel());
    };
    register();
    const mutations = new MutationObserver(register);
    const main = document.getElementById('main');
    if (main) mutations.observe(main, { childList: true, subtree: true });
    document.addEventListener('focusin', revealFocused);
    reducedMotion.addEventListener('change', revealAll);
    return () => {
      observer.disconnect();
      mutations.disconnect();
      document.removeEventListener('focusin', revealFocused);
      reducedMotion.removeEventListener('change', revealAll);
      tracked.forEach((animation) => animation?.cancel());
    };
  }, [activeSection]);

  async function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
    if (themeTransition.current) return;
    const next = theme === 'dark' ? 'light' : 'dark';
    let applied = false;
    const apply = () => {
      applied = true;
      document.documentElement.dataset.theme = next;
      window.dispatchEvent(new Event('ise-themechange'));
      try {
        localStorage.setItem('ise-theme', next);
      } catch {}
    };
    if (
      !document.startViewTransition ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      apply();
      return;
    }
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = bounds.left + bounds.width / 2;
    const y = bounds.top + bounds.height / 2;
    const radius = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y),
    );
    document.documentElement.style.setProperty('--theme-x', `${x}px`);
    document.documentElement.style.setProperty('--theme-y', `${y}px`);
    document.documentElement.style.setProperty('--theme-radius', `${radius}px`);
    themeTransition.current = true;
    try {
      const transition = document.startViewTransition(() => flushSync(apply));
      await transition.finished;
    } catch {
      if (!applied) apply();
    } finally {
      themeTransition.current = false;
    }
  }

  const [anchor, setAnchor] = useState('');
  useEffect(() => {
    const sync = () => setAnchor(window.location.hash.slice(1));
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  const selected =
    activeSection === 'home' && guideSections.some(([id]) => id === anchor)
      ? anchor
      : activeSection;
  const strip = useRef<HTMLElement>(null);
  const [overflow, setOverflow] = useState(false);
  useEffect(() => {
    const nav = strip.current;
    if (!nav) return;
    const measure = () =>
      setOverflow(
        Array.from(nav.children).reduce(
          (width, child) => width + child.getBoundingClientRect().width,
          0,
        ) +
          2 * (nav.children.length - 1) >
          (nav.parentElement?.clientWidth ?? 0) + 1,
      );
    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    for (const child of nav.children) observer.observe(child);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const link = strip.current?.querySelector<HTMLElement>('.active');
    if (!link || !strip.current) return;
    const nav = strip.current;
    const rect = link.getBoundingClientRect(),
      bounds = nav.getBoundingClientRect();
    if (rect.left < bounds.left || rect.right > bounds.right)
      nav.scrollBy({
        left: rect.left - bounds.left - (bounds.width - rect.width) / 2,
      });
  }, [selected, overflow]);
  const advance = (by: number) =>
    strip.current?.scrollBy({
      left: by * (fa ? -1 : 1) * strip.current.clientWidth * 0.75,
    });
  const navLinks = navigation.map(([id, en, per], index) => {
    const guideLink = guideSections.some(([key]) => key === id);
    const active = selected === id;
    return (
      <Link
        key={id}
        href={
          guideLink
            ? (activeSection === 'home' ? '' : href('home')) + '#' + id
            : href(id)
        }
        onClick={() => setMenu(false)}
        aria-current={active ? (guideLink ? 'location' : 'page') : undefined}
        className={active ? 'active' : ''}
      >
        <span className="nav-index" aria-hidden="true">
          {(index + 1).toLocaleString(locale)}
        </span>
        {t(en, per)}
      </Link>
    );
  });
  return (
    <div
      id="top"
      className="site-shell editorial-shell"
      dir={fa ? 'rtl' : 'ltr'}
    >
      <a href="#main" className="skip-link">
        {t('Skip to content', 'رفتن به محتوا')}
      </a>
      <header className="site-header">
        <div className="header-topline">
          <Link
            href={href('home')}
            className="brand"
            aria-label={t('ISE Domain overview', 'نمای کلی قلمرو صنایع')}
          >
            <span className="brand-symbol" aria-hidden="true">
              <img
                src={withBasePath('/factory.svg')}
                width="32"
                height="32"
                alt=""
              />
            </span>
            <span>
              ISE<span className="brand-thin">DOMAIN</span>
              <small>INDUSTRIAL & SYSTEMS ENGINEERING</small>
            </span>
          </Link>
          <div className="header-actions">
            <StyleSwitcher locale={locale} theme={theme} />
            <a
              className="repository-link"
              href="https://github.com/sina-04/ISE-Domain-JJK-Alt"
              target="_blank"
              rel="noreferrer"
              aria-label={t(
                'Project repository on GitHub',
                'مخزن پروژه در گیت‌هاب',
              )}
            >
              <GitHubMark />
            </a>
            <a
              className="language-button"
              href={withBasePath(
                `/${fa ? 'en' : 'fa'}${activeSection === 'home' ? '' : `/${activeSection}`}`,
              )}
              onClick={(event) => {
                event.preventDefault();
                window.location.href = withBasePath(
                  `/${fa ? 'en' : 'fa'}${activeSection === 'home' ? '' : `/${activeSection}`}${window.location.search}`,
                );
              }}
              lang={fa ? 'en' : 'fa'}
              aria-label={t('Switch to Persian', 'تغییر زبان به انگلیسی')}
            >
              <Globe2 size={17} aria-hidden="true" />
              {fa ? 'EN' : 'فا'}
            </a>
            <button
              type="button"
              className="icon-button"
              onClick={toggleTheme}
              aria-label={t(
                theme === 'dark' ? 'Use light theme' : 'Use dark theme',
                theme === 'dark' ? 'حالت روشن' : 'حالت تیره',
              )}
            >
              {theme === 'dark' ? (
                <Sun size={19} aria-hidden="true" />
              ) : (
                <Moon size={19} aria-hidden="true" />
              )}
            </button>
            <Dialog.Root open={menu} onOpenChange={setMenu}>
              <Dialog.Trigger className="icon-button menu-button">
                <Menu size={20} aria-hidden="true" />
                <span>{t('Menu', 'فهرست')}</span>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Backdrop className="nav-shade" />
                <Dialog.Popup
                  className="mobile-drawer editorial-shell"
                  dir={fa ? 'rtl' : 'ltr'}
                >
                  <div className="drawer-title">
                    <Dialog.Title>{t('Menu', 'فهرست')}</Dialog.Title>
                    <Dialog.Close
                      className="icon-button"
                      aria-label={t('Close menu', 'بستن فهرست')}
                    >
                      <X size={20} />
                    </Dialog.Close>
                  </div>
                  <SiteSearch locale={locale} />
                  <nav aria-label={t('Main navigation', 'ناوبری اصلی')}>
                    {navLinks}
                  </nav>
                </Dialog.Popup>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
          <SiteSearch locale={locale} />
        </div>
        <div className="nav-strip">
          {overflow && (
            <button
              type="button"
              aria-label={t('Previous navigation links', 'پیوندهای قبلی')}
              onClick={() => advance(-1)}
            >
              {fa ? <ChevronRight /> : <ChevronLeft />}
            </button>
          )}
          <nav
            ref={strip}
            id="primary-navigation"
            aria-label={t('Main navigation', 'ناوبری اصلی')}
            className="main-nav"
          >
            {navLinks}
          </nav>
          {overflow && (
            <button
              type="button"
              aria-label={t('More navigation links', 'پیوندهای بعدی')}
              onClick={() => advance(1)}
            >
              {fa ? <ChevronLeft /> : <ChevronRight />}
            </button>
          )}
        </div>
      </header>
      <main id="main" className="main-content" tabIndex={-1}>
        {activeSection === 'home' ? (
          <StudentGuide locale={locale} />
        ) : activeSection === 'courses' ? (
          <DomainOverview locale={locale} />
        ) : activeSection === 'data-science' ? (
          <DataSciencePage locale={locale} />
        ) : (
          <Suspense
            fallback={
              <output className="loading-state">
                {t('Loading the catalog…', 'در حال بارگذاری فهرست…')}
              </output>
            }
          >
            <Explorer locale={locale} section={activeSection} />
          </Suspense>
        )}
      </main>
      <footer className="site-footer">
        <div className="footer-main">
          <Link className="footer-brand" href={href('home')}>
            ISE DOMAIN
            <span lang="ja" aria-hidden="true">
              領域
            </span>
          </Link>
          <p>
            {t(
              'A student guide to industrial and systems engineering.',
              'راهنمای دانشجویی مهندسی صنایع و سیستم‌ها.',
            )}
          </p>
          <a className="back-to-top" href="#top">
            {t('Back to top', 'بازگشت به بالا')}
            <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="footer-meta">
          <p className="footer-credit">
            {t(
              'By Sina Rezaei · Industrial & Systems Engineering student',
              'اثر سینا رضایی · دانشجوی مهندسی صنایع و سیستم‌ها',
            )}
          </p>
          <SocialLinks locale={locale} />
        </div>
      </footer>
    </div>
  );
}
