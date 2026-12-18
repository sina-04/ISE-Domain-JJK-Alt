'use client';
/* Supplied vector artwork needs no raster optimization. */
/* eslint-disable @next/next/no-img-element */
import {
  useEffect,
  useRef,
  useSyncExternalStore,
  useState,
  type ReactNode,
} from 'react';
import {
  ArrowUpRight,
  GraduationCap,
  ListChecks,
  Link2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Calculator,
  Settings,
  Wrench,
  Rocket,
  Search,
  Target,
  Camera,
  Megaphone,
  Compass,
  MessagesSquare,
  BookOpen,
  Landmark,
  Mail,
  TriangleAlert,
  Lightbulb,
  Send,
  Factory,
  Flame,
  Pointer,
  type LucideIcon,
} from 'lucide-react';
import { guide as g } from '@/lib/student-guide';
import { withBasePath } from '@/lib/base-path';
import type { Locale } from '@/lib/domain-config';
import Link from './site-link';

const ids = [
  'assoc-intro',
  'about',
  'path',
  'start',
  'advisor',
  'team',
  'links',
  'faq',
  'social',
];
const linkIcons = [
  Camera,
  Megaphone,
  Compass,
  MessagesSquare,
  BookOpen,
  Landmark,
];
const fieldIcons = [
  'M2 21V9l7-4v7l6-4v4l4-9h2l1 18H2ZM6 16h2m3 0h2m3 0h2',
  'M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5V13',
  'M3 3v18h18M7 17v-5m6 5V8m6 9V4M6 8l6-5',
  'M12 2l9 4v6q0 6-9 10-9-4-9-10V6ZM8 12l3 3 5-6',
  'M2 17V5h12v12H9m-5 0H2m12-8h4l4 5v3h-2m-6 0h2M8 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0m12 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  'M2 20V4h7l3 3h10v13ZM6 11h5m-2 3h6m-2 3h5',
  'M3 12h18M5 10a7 7 0 0 1 14 0M10 8V2h4v6M6 15a6 6 0 0 0 12 0',
  'M4 21V3h16v18H4Zm5 0v-5h6v5M9 9h6m-3-3v6',
];
function FieldIcon({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d={fieldIcons[index]} />
    </svg>
  );
}

const key = 'ise-first-steps-v1';
function subscribeChecklist(listener: () => void) {
  window.addEventListener('storage', listener);
  window.addEventListener('ise-checklist', listener);
  return () => {
    window.removeEventListener('storage', listener);
    window.removeEventListener('ise-checklist', listener);
  };
}
function readChecklist() {
  try {
    return localStorage.getItem(key) || '[]';
  } catch {
    return null;
  }
}
function Checklist({ locale }: { locale: Locale }) {
  const snapshot = useSyncExternalStore(
    subscribeChecklist,
    readChecklist,
    () => '[]',
  );
  const [fallback, setFallback] = useState<boolean[] | null>(null);
  const saved = snapshot !== null && !fallback;
  let done = fallback || [];
  if (saved) {
    try {
      const values = JSON.parse(snapshot);
      if (Array.isArray(values))
        done = g.tasks.map((_, i) => values[i] === true);
    } catch {
      /* Ignore malformed progress. */
    }
  }
  const count = done.filter(Boolean).length;
  const percent = new Intl.NumberFormat(locale, { style: 'percent' }).format(
    count / g.tasks.length,
  );
  return (
    <>
      <p>
        {saved
          ? g.save[locale]
          : locale === 'fa'
            ? 'ذخیره‌سازی در این مرورگر در دسترس نیست.'
            : 'Browser storage is unavailable.'}
      </p>
      <div className="guide-progress">
        <progress
          value={count}
          max={g.tasks.length}
          aria-label={g.titles[3][locale]}
        />
        <output>{percent}</output>
      </div>
      <div className="guide-tasks">
        {g.tasks.map((task, i) => (
          <label key={task.en}>
            <input
              type="checkbox"
              checked={!!done[i]}
              onChange={(event) => {
                const next = g.tasks.map((_, j) =>
                  i === j ? event.target.checked : !!done[j],
                );

                try {
                  localStorage.setItem(key, JSON.stringify(next));
                  setFallback(null);
                  window.dispatchEvent(new Event('ise-checklist'));
                } catch {
                  setFallback(next);
                }
              }}
            />
            <span>{task[locale]}</span>
          </label>
        ))}
      </div>
    </>
  );
}

function MemberRow({
  locale,
  title,
  people,
}: {
  locale: Locale;
  title: string;
  people: typeof g.boardMembers;
}) {
  const fa = locale === 'fa';
  const t = (en: string, per: string) => (fa ? per : en);
  const row = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });
  useEffect(() => {
    const list = row.current;
    if (!list) return;
    const update = () => {
      const offset = Math.abs(list.scrollLeft);
      setEdges({
        start: offset < 1,
        end: offset + list.clientWidth >= list.scrollWidth - 1,
      });
    };
    const observer = new ResizeObserver(update);
    observer.observe(list);
    list.addEventListener('scroll', update);
    return () => {
      observer.disconnect();
      list.removeEventListener('scroll', update);
    };
  }, []);
  const scrollMembers = (direction: number) => {
    const list = row.current;
    if (!list) return;
    list.scrollBy({
      left: direction * (fa ? -1 : 1) * list.clientWidth * 0.85,
    });
  };
  return (
    <div className="member-group">
      <div className="member-heading">
        <h3>{title}</h3>
        {(!edges.start || !edges.end) && (
          <div className="member-controls">
            <button
              type="button"
              disabled={edges.start}
              aria-label={t('Previous members', 'اعضای قبلی')}
              onClick={() => scrollMembers(-1)}
            >
              {fa ? <ChevronRight /> : <ChevronLeft />}
            </button>
            <button
              type="button"
              disabled={edges.end}
              aria-label={t('Next members', 'اعضای بعدی')}
              onClick={() => scrollMembers(1)}
            >
              {fa ? <ChevronLeft /> : <ChevronRight />}
            </button>
          </div>
        )}
      </div>
      <div ref={row} className="guide-members">
        {people.map((person) => (
          <article key={person.name.en}>
            <img
              src={withBasePath('/' + person.avatar + '.svg')}
              alt=""
              width="58"
              height="58"
              loading="lazy"
            />
            <h4>{person.name[locale]}</h4>
            <p>{person.role[locale]}</p>
            {person.handle && (
              <a dir="ltr" href={'https://t.me/' + person.handle.slice(1)}>
                {person.handle}
              </a>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

export function StudentGuide({ locale }: { locale: Locale }) {
  const fa = locale === 'fa';
  const t = (en: string, per: string) => (fa ? per : en);
  const num = (i: number) => (i + 1).toLocaleString(locale);
  const section = (i: number, children: ReactNode) => (
    <section id={ids[i]} aria-labelledby={ids[i] + '-title'}>
      <h2 id={ids[i] + '-title'}>
        <span>{num(i)}</span>
        {g.titles[i][locale]}
      </h2>
      {children}
    </section>
  );
  const cards = (items: typeof g.fields, icons?: LucideIcon[]) => (
    <div className="guide-grid">
      {items.map(({ title, text }, i) => {
        const Icon = icons?.[i];
        return (
          <article key={title.en}>
            {Icon ? <Icon /> : <FieldIcon index={i} />}
            <h3>{title[locale]}</h3>
            <p>{text[locale]}</p>
          </article>
        );
      })}
    </div>
  );
  const links = (indices: number[]) => (
    <div className="guide-links">
      {indices.map((i) => {
        const entry = g.links[i],
          Icon = indices.length === 2 && i === 2 ? Send : linkIcons[i];
        return (
          <a
            key={entry.href}
            href={entry.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon />
            <span>
              {entry.title[locale]}
              <small dir="ltr">
                {entry.href.replace('https://', '').replace(/\/$/, '')}
              </small>
            </span>
            <ArrowUpRight />
          </a>
        );
      })}
    </div>
  );
  return (
    <div className="guide">
      <header className="guide-hero">
        <div>
          <div className="guide-kicker">
            <GraduationCap />
            {t('For new students · 2026 entry', 'ویژه دانشجویان نو‌ورود ۱۴۰۵')}
          </div>
          <h1>
            <span>{t('Welcome to', 'خوش آمدید به')}</span>
            {t('Industrial & Systems Engineering', 'مهندسی صنایع و سیستم‌ها')}
          </h1>
          <div className="guide-university">
            {t('Shiraz University of Technology', 'دانشگاه صنعتی شیراز')}
          </div>
          <p className="guide-hook">{g.intro[0][locale]}</p>
          <p>
            {g.intro[1][locale]}
            <br />
            {g.intro[2][locale]}
          </p>
          <div className="guide-actions">
            <a href="#start">
              <ListChecks />
              {t('First-day checklist', 'چک لیست اولین روز')}
            </a>
            <a href="#links">
              <Link2 />
              {g.titles[6][locale]}
            </a>
          </div>
        </div>
        <img
          src={withBasePath('/SUTech-IE.svg')}
          alt={t(
            'SUTech Industrial Engineering Association',
            'انجمن علمی مهندسی صنایع دانشگاه صنعتی شیراز',
          )}
          width="340"
          height="340"
        />
      </header>
      <nav aria-label={t('On this page', 'در این صفحه')}>
        {(fa
          ? [
              'انجمن',
              'رشته',
              'مسیر تحصیل',
              'اولین قدم‌ها',
              'استاد مشاور',
              'اعضا',
              'لینک‌ها',
              'پرسش‌ها',
              'اخبار',
            ]
          : [
              'Association',
              'The field',
              'Study path',
              'First steps',
              'Advisor',
              'Members',
              'Links',
              'FAQ',
              'Updates',
            ]
        ).map((name, i) => (
          <a key={name} href={'#' + ids[i]}>
            {name}
          </a>
        ))}
      </nav>
      {section(
        0,
        <div className="guide-intro">
          <strong>{g.association[0][locale]}</strong>
          <div>
            {g.association.slice(1).map((item) => (
              <p key={item.en}>{item[locale]}</p>
            ))}
          </div>
        </div>,
      )}
      {section(
        1,
        <>
          {g.about.map((item) => (
            <p key={item.en}>{item[locale]}</p>
          ))}
          {cards(g.fields)}
        </>,
      )}
      {section(
        2,
        <>
          <p>{g.path[locale]}</p>
          {cards([...g.study, g.jobs], [Calculator, Settings, Wrench, Rocket])}
          {[
            { title: g.tracks, items: g.areas, Icon: Search },
            { title: g.degrees, items: g.options, Icon: Target },
          ].map(({ title, items, Icon }) => (
            <details key={title.en}>
              <summary>
                <Icon />
                {title[locale]}
                <ChevronDown />
              </summary>
              <ul>
                {items.map((x) => (
                  <li key={x.en}>{x[locale]}</li>
                ))}
              </ul>
            </details>
          ))}
          <Link className="guide-inline" href={'/' + locale + '/chart'}>
            {t('Explore the curriculum', 'مشاهدهٔ برنامه درسی')}
            <ArrowUpRight />
          </Link>
        </>,
      )}
      {section(3, <Checklist locale={locale} />)}
      {section(
        4,
        <div className="guide-advisor">
          <img
            src={withBasePath('/Portrait.svg')}
            width="210"
            height="210"
            alt={g.advisor[1][locale]}
            loading="lazy"
          />
          <div>
            <h3>{g.advisor[1][locale]}</h3>
            <strong>{g.advisor[2][locale]}</strong>
            <p>{g.advisor[0][locale]}</p>
            <p>{g.advisor[3][locale]}</p>
            <a className="guide-inline" href="mailto:mb.jamali@sutech.ac.ir">
              <Mail />
              <bdi>mb.jamali@sutech.ac.ir</bdi>
            </a>
          </div>
        </div>,
      )}
      {section(
        5,
        <>
          <MemberRow
            title={g.executive[locale]}
            locale={locale}
            people={g.boardMembers}
          />
          <MemberRow
            title={g.mentors[locale]}
            locale={locale}
            people={g.roshanaMembers}
          />
        </>,
      )}
      {section(
        6,
        <>
          <p>{g.linkLead[locale]}</p>
          {links([0, 1, 2, 3, 4, 5])}
        </>,
      )}
      {section(
        7,
        <>
          {g.faq.map((q) => (
            <details key={q.title.en}>
              <summary>
                {q.title[locale]}
                <ChevronDown />
              </summary>
              <p>{q.text[locale]}</p>
            </details>
          ))}
          <p className="guide-note">
            <TriangleAlert />
            {g.notice[locale]}
          </p>
        </>,
      )}
      {section(
        8,
        <>
          <p className="guide-note">
            <Flame />
            {g.news[locale]}
          </p>
          {cards(g.updates, [Factory, GraduationCap, Megaphone, Lightbulb])}
          <strong className="guide-inline">
            <Pointer />
            {g.follow[locale]}
          </strong>
          {links([2, 0])}
          <small>
            {g.credit[0][locale]} · {g.credit[1][locale]}
          </small>
        </>,
      )}
    </div>
  );
}
