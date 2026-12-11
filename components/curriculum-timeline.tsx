'use client';

import { useId, useState, type CSSProperties } from 'react';
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover';
import { courseById, formatNumber } from '@/lib/catalog';
import {
  timelineBands,
  timelineCourseNotes,
  timelineGrid,
  timelineLinks,
} from '@/lib/curriculum-timeline';
import type { Locale } from '@/lib/domain-config';

const {
  semesters,
  columnWidth,
  totalWidth,
  rowHeight,
  courseSize,
  semesterHeight,
  headingHeight,
  totalsHeight,
} = timelineGrid;
const chartWidth = semesters * columnWidth + totalWidth;
const chartHeight = timelineBands.reduce(
  (height, band) =>
    height + headingHeight + totalsHeight + band.rows.length * rowHeight,
  semesterHeight,
);
const gridStyle = {
  '--timeline-columns': `repeat(${semesters}, ${columnWidth}px) ${totalWidth}px`,
  '--timeline-column-width': `${columnWidth}px`,
  '--timeline-total-width': `${totalWidth}px`,
  '--timeline-course-size': `${courseSize}px`,
  '--timeline-row-height': `${rowHeight}px`,
  '--timeline-semester-height': `${semesterHeight}px`,
  '--timeline-heading-height': `${headingHeight}px`,
  '--timeline-totals-height': `${totalsHeight}px`,
  width: chartWidth,
} as CSSProperties;
const terms = Array.from({ length: semesters }, (_, index) => index + 1);

const shortEnglishNames: Partial<Record<string, string>> = {
  'sci-104': 'Probability Theory',
  'sci-115': 'Numerical Analysis',
  'ise-103': 'Accounting and Costing',
  'ise-104': 'Project Planning and Management',
  'ise-105': 'Work Measurement',
  'ise-111': 'Management and Organization Theory',
  'ise-115': 'Warehouse and Inventory Management',
  'ise-119': 'Information Technology',
  'ise-121': 'Service Systems Design',
  'ise-122': 'AI and Digital Transformation',
  'ise-123': 'Research Methods and Reporting',
  'ise-124': 'Technical English for ISE',
  'ise-126': 'Welding and Foundry Workshop',
  'ise-128': 'Technology, Innovation and Entrepreneurship',
  'ise-132': 'Quality and Productivity',
  'ise-138': 'Transport Planning',
  'ise-153': 'Systems Analysis and Diagnosis',
};

const bands = timelineBands.map((band) => {
  const placements = band.rows.flatMap((row, index) =>
    Object.entries(row).map(([semester, id]) => ({
      semester: Number(semester),
      row: index + 1,
      course: courseById[id],
    })),
  );
  placements.sort((a, b) => a.semester - b.semester || a.row - b.row);
  return {
    ...band,
    placements,
    subtotals: terms.map((semester) =>
      placements.reduce(
        (sum, item) =>
          sum + (item.semester === semester ? item.course.credits : 0),
        0,
      ),
    ),
    credits: placements.reduce((sum, item) => sum + item.course.credits, 0),
  };
});

export function CurriculumTimeline({ locale }: { locale: Locale }) {
  const [hoveredCourse, setHoveredCourse] = useState<string | null>(null);
  const [focusedCourse, setFocusedCourse] = useState<string | null>(null);
  const [openedCourse, setOpenedCourse] = useState<string | null>(null);
  const markerId = useId();
  const descriptionId = useId();
  const t = (en: string, fa: string) => (locale === 'fa' ? fa : en);
  const num = (value: number) => formatNumber(value, locale);
  const creditLabel = (value: number) =>
    `${num(value)} ${t(value === 1 ? 'credit' : 'credits', 'واحد')}`;
  const semesterLabel = (value: number) =>
    `${t('Semester', 'نیمسال')} ${num(value)}`;
  const activeCourse = openedCourse ?? hoveredCourse ?? focusedCourse;
  const activeLinks = new Set(
    timelineLinks.filter(
      ([from, to]) => from === activeCourse || to === activeCourse,
    ),
  );
  const connectedCourses = new Set(
    [...activeLinks].flatMap(([from, to]) => [from, to]),
  );
  const displayedLinks = activeLinks.size
    ? [
        ...timelineLinks.filter((link) => !activeLinks.has(link)),
        ...activeLinks,
      ]
    : timelineLinks;

  return (
    <div className="curriculum-timeline" dir={locale === 'fa' ? 'rtl' : 'ltr'}>
      <div className="timeline-guide">
        <h2>{t('How to read the timeline', 'راهنمای خواندن خط زمانی')}</h2>
        <ul className="timeline-legend">
          {[1, 2, 3].map((credits) => (
            <li key={credits}>
              <span
                className="timeline-legend-shape"
                data-credits={credits}
                aria-hidden="true"
              />
              {creditLabel(credits)}
            </li>
          ))}
          {(['prerequisite', 'corequisite'] as const).map((kind) => (
            <li key={kind}>
              <svg
                className="timeline-legend-arrow"
                viewBox="0 0 48 16"
                aria-hidden="true"
              >
                <path
                  className="timeline-link-line"
                  data-kind={kind}
                  d="M 1 8 H 41"
                />
                <path
                  className="timeline-arrowhead"
                  d="M 40 4 L 47 8 L 40 12 Z"
                />
              </svg>
              {kind === 'prerequisite'
                ? t('Prerequisite', 'پیش‌نیاز')
                : t('Co-requisite', 'هم‌نیاز')}
            </li>
          ))}
        </ul>
        <p id={descriptionId}>
          {t(
            'Select a course to read its requirements. Arrows follow ISE Chart 1403.',
            'برای دیدن شرایط هر درس، آن را انتخاب کنید. پیکان‌ها براساس چارت مهندسی صنایع ۱۴۰۳ هستند.',
          )}
        </p>
      </div>

      <section
        className="timeline-scroll"
        aria-label={t('Curriculum timeline', 'خط زمانی برنامه درسی')}
        aria-describedby={descriptionId}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Let keyboard users scroll the region with the arrow keys.
        tabIndex={0}
      >
        <div className="timeline-chart" style={gridStyle}>
          <div className="timeline-semesters">
            {terms.map((semester) => (
              <span key={semester}>{semesterLabel(semester)}</span>
            ))}
            <strong>{t('Total credits', 'جمع واحدها')}</strong>
          </div>

          <svg
            className="timeline-connectors"
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            width={chartWidth}
            height={chartHeight}
            data-highlighted={activeLinks.size > 0}
            aria-hidden="true"
          >
            <defs>
              <marker
                id={markerId}
                markerWidth="8"
                markerHeight="8"
                refX="8"
                refY="4"
                orient="auto"
                markerUnits="userSpaceOnUse"
              >
                <path d="M 0 0 L 8 4 L 0 8 Z" fill="context-stroke" />
              </marker>
            </defs>
            <g
              transform={
                locale === 'fa'
                  ? `translate(${chartWidth} 0) scale(-1 1)`
                  : undefined
              }
            >
              {displayedLinks.map((link) => {
                const [from, to, kind, path] = link;
                return (
                  <g
                    className="timeline-link"
                    data-active={activeLinks.has(link)}
                    key={`${from}-${to}`}
                  >
                    <path
                      className="timeline-link-underlay"
                      data-kind={kind}
                      d={path}
                    />
                    <path
                      className="timeline-link-line"
                      data-kind={kind}
                      d={path}
                      markerEnd={`url(#${markerId})`}
                    />
                  </g>
                );
              })}
            </g>
          </svg>

          {bands.map((band) => (
            <section
              key={band.id}
              aria-labelledby={`${descriptionId}-${band.id}`}
            >
              <h3
                id={`${descriptionId}-${band.id}`}
                className="timeline-band-title"
              >
                {band.title[locale]}
              </h3>
              <div className="timeline-course-grid">
                {band.placements.map(({ course, semester, row }) => {
                  const id = course.id;
                  const label =
                    locale === 'en'
                      ? (shortEnglishNames[id] ?? course.name.en)
                      : course.name.fa;
                  const requirements = timelineLinks.filter(
                    ([, to]) => to === id,
                  );
                  const nextCourses = timelineLinks.filter(
                    ([from]) => from === id,
                  );
                  const note = timelineCourseNotes[id];

                  return (
                    <Popover
                      key={id}
                      open={openedCourse === id}
                      onOpenChange={(open) =>
                        setOpenedCourse((current) =>
                          open ? id : current === id ? null : current,
                        )
                      }
                    >
                      <PopoverTrigger
                        style={{ gridColumn: semester, gridRow: row }}
                        className="timeline-course"
                        data-credits={course.credits}
                        data-connected={connectedCourses.has(id)}
                        aria-label={`${label}, ${creditLabel(course.credits)}, ${semesterLabel(semester)}`}
                        onPointerEnter={() => setHoveredCourse(id)}
                        onPointerLeave={() => setHoveredCourse(null)}
                        onFocus={() => setFocusedCourse(id)}
                        onBlur={() => setFocusedCourse(null)}
                      >
                        <span className="timeline-course-name">{label}</span>
                        <span className="timeline-course-credits">
                          {creditLabel(course.credits)}
                        </span>
                      </PopoverTrigger>
                      <PopoverContent
                        className="timeline-course-details"
                        sideOffset={10}
                        dir={locale === 'fa' ? 'rtl' : 'ltr'}
                      >
                        <PopoverTitle>
                          {id === 'ise-122' ? label : course.name[locale]}
                        </PopoverTitle>
                        <PopoverDescription>
                          {semesterLabel(semester)} ·{' '}
                          {creditLabel(course.credits)}
                        </PopoverDescription>
                        <CourseConnections
                          title={t('Requirements', 'پیش‌نیازها و هم‌نیازها')}
                          links={requirements}
                          locale={locale}
                          incoming
                        />
                        {note && (
                          <p className="timeline-course-note">{note[locale]}</p>
                        )}
                        <CourseConnections
                          title={t('Connected courses', 'درس‌های مرتبط')}
                          links={nextCourses}
                          locale={locale}
                        />
                        {!requirements.length &&
                          !nextCourses.length &&
                          !note && (
                            <p className="timeline-course-note">
                              {t(
                                'No course relationships are listed.',
                                'برای این درس پیوندی ثبت نشده است.',
                              )}
                            </p>
                          )}
                      </PopoverContent>
                    </Popover>
                  );
                })}
              </div>
              <dl
                className="timeline-subtotals"
                aria-label={`${band.title[locale]} · ${t('Credits by semester', 'تعداد واحد در هر نیمسال')}`}
              >
                {band.subtotals.map((credits, index) => (
                  <div key={terms[index]}>
                    <dt className="sr-only">{semesterLabel(terms[index])}</dt>
                    <dd>{num(credits)}</dd>
                  </div>
                ))}
                <div className="timeline-subtotal-total">
                  <dt className="sr-only">
                    {t('Total credits', 'جمع واحدها')}
                  </dt>
                  <dd>
                    <strong>{num(band.credits)}</strong>
                  </dd>
                </div>
              </dl>
            </section>
          ))}
        </div>
      </section>
    </div>
  );
}

function CourseConnections({
  title,
  links,
  locale,
  incoming = false,
}: {
  title: string;
  links: typeof timelineLinks;
  locale: Locale;
  incoming?: boolean;
}) {
  if (!links.length) return null;

  const t = (en: string, fa: string) => (locale === 'fa' ? fa : en);
  return (
    <div className="timeline-text-connections">
      <h4>{title}</h4>
      <ul>
        {links.map(([from, to, kind, , source]) => {
          const course = courseById[incoming ? from : to];
          const relationship =
            kind === 'prerequisite'
              ? t('Prerequisite', 'پیش‌نیاز')
              : t('Co-requisite', 'هم‌نیاز');
          return (
            <li key={course.id}>
              <span>{course.name[locale]}</span>
              <small>
                {relationship}
                {source === 'catalog' &&
                  ` · ${t('Course catalog', 'فهرست دروس')}`}
              </small>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
