export const timelineGrid = {
  semesters: 8,
  columnWidth: 160,
  rowHeight: 128,
  courseSize: 104,
  semesterHeight: 48,
  headingHeight: 48,
  totalsHeight: 48,
};

// Each object is a row from the supplied layout, keyed by semester.
export const timelineBands = [
  {
    id: 'mathematics',
    title: { en: 'Mathematics', fa: 'ریاضیات' },
    rows: [
      { 2: 'ise-118', 3: 'ise-109', 4: 'ise-110', 7: 'ise-138' },
      { 8: 'ise-139' },
      { 1: 'sci-101', 2: 'sci-102', 3: 'sci-104', 4: 'ise-108', 6: 'ise-117' },
      { 3: 'sci-103', 8: 'ise-153' },
      { 4: 'sci-115' },
    ],
  },
  {
    id: 'programming',
    title: { en: 'Programming and Software', fa: 'برنامه‌سازی و نرم‌افزار' },
    rows: [
      { 2: 'sci-114', 4: 'ise-119', 7: 'ise-122' },
      { 5: 'ise-145' },
      { 7: 'ise-140' },
    ],
  },
  {
    id: 'economics',
    title: { en: 'Economics and Finance', fa: 'اقتصاد و مالی' },
    rows: [
      { 3: 'ise-101', 4: 'ise-102', 5: 'ise-103', 7: 'ise-142' },
      { 5: 'ise-113' },
    ],
  },
  {
    id: 'management',
    title: {
      en: 'Managerial, Industrial and Manufacturing',
      fa: 'مدیریتی، صنعتی و ساخت و تولید',
    },
    rows: [
      { 6: 'ise-107', 7: 'ise-132' },
      { 1: 'ise-112', 3: 'ise-125', 8: 'ise-136' },
      { 3: 'ise-114', 4: 'ise-105', 6: 'ise-106', 8: 'ise-131' },
      { 4: 'ise-126', 5: 'ise-104', 8: 'ise-141' },
      { 5: 'ise-115', 6: 'ise-116' },
      { 5: 'ise-123', 6: 'ise-128', 7: 'ise-130', 8: 'ise-129' },
      { 5: 'ise-111', 6: 'ise-121', 8: 'ise-127' },
      { 1: 'gen-009', 6: 'ise-124' },
    ],
  },
];

export const timelineCourseNotes: Partial<
  Record<string, { en: string; fa: string }>
> = {
  'ise-103': { en: 'Complete 60 credits.', fa: 'گذراندن ۶۰ واحد.' },
  'ise-111': {
    en: 'Complete at least 50 credits.',
    fa: 'گذراندن حداقل ۵۰ واحد.',
  },
  'ise-114': {
    en: 'Complete Machine Workshop before Manufacturing Processes. Both appear in semester 3 of this layout.',
    fa: 'کارگاه ماشین‌افزار را پیش از روش‌های ساخت و تولید بگذرانید. هر دو درس در این چیدمان در نیمسال سوم آمده‌اند.',
  },
  'ise-121': {
    en: 'Complete the prerequisite before taking this course. Both appear in semester 6 of this layout.',
    fa: 'مدیریت فناوری، نوآوری و کارآفرینی را پیش از طراحی و برنامه‌ریزی سیستم‌های خدماتی بگذرانید. هر دو درس در این چیدمان در نیمسال ششم آمده‌اند.',
  },
  'ise-123': {
    en: 'Complete at least 50 credits.',
    fa: 'گذراندن حداقل ۵۰ واحد.',
  },
  'ise-124': { en: 'Complete 80 credits.', fa: 'گذراندن ۸۰ واحد.' },
  'ise-127': { en: 'Complete 100 credits.', fa: 'گذراندن ۱۰۰ واحد.' },
  'ise-128': { en: 'Semester 6 or later.', fa: 'نیمسال ششم و بعد.' },
  'ise-129': { en: 'Complete 80 credits.', fa: 'گذراندن ۸۰ واحد.' },
  'ise-132': { en: 'Semester 7.', fa: 'نیمسال هفتم.' },
  'ise-141': { en: 'Complete 80 credits.', fa: 'گذراندن ۸۰ واحد.' },
  'ise-153': {
    en: 'The 1403 chart lists semester 6 in the requirements.',
    fa: 'در بخش پیش‌نیازهای چارت ۱۴۰۳، نیمسال ششم ذکر شده است.',
  },
};

type TimelineLink = [
  from: string,
  to: string,
  kind: 'prerequisite' | 'corequisite',
  path: string,
  source?: 'catalog',
];

// Paths meet the middle of a course edge. Links sharing an edge use nearby ports,
// 8 pixels apart. Segments run horizontally, vertically, or at 45°.
export const timelineLinks: TimelineLink[] = [
  ['sci-101', 'ise-118', 'prerequisite', 'M 76 364 L 76 272 L 188 160'],
  ['ise-118', 'ise-109', 'prerequisite', 'M 292 160 L 348 160'],
  ['ise-109', 'ise-110', 'prerequisite', 'M 452 160 L 508 160'],
  ['sci-101', 'sci-102', 'prerequisite', 'M 132 416 L 188 416'],
  ['sci-102', 'sci-104', 'corequisite', 'M 292 416 L 348 416'],
  ['sci-102', 'sci-103', 'corequisite', 'M 240 468 L 316 544 L 348 544'],
  ['sci-104', 'ise-108', 'prerequisite', 'M 452 416 L 508 416'],
  [
    'sci-101',
    'ise-109',
    'prerequisite',
    'M 84 364 L 228 220 L 296 220 L 348 168',
  ],
  ['ise-108', 'ise-117', 'prerequisite', 'M 612 416 L 828 416'],
  [
    'ise-109',
    'ise-138',
    'prerequisite',
    'M 400 108 L 408 100 L 928 100 L 988 160',
  ],
  [
    'ise-109',
    'ise-139',
    'prerequisite',
    'M 400 212 L 476 288 L 1148 288',
    'catalog',
  ],
  ['sci-103', 'ise-153', 'prerequisite', 'M 452 544 L 1148 544'],
  ['sci-101', 'sci-115', 'prerequisite', 'M 80 468 L 284 672 L 508 672'],
  ['sci-114', 'sci-115', 'prerequisite', 'M 292 880 L 404 880 L 560 724'],
  ['sci-114', 'ise-119', 'prerequisite', 'M 292 896 L 508 896'],
  ['ise-119', 'ise-122', 'prerequisite', 'M 612 896 L 988 896'],
  ['ise-108', 'ise-122', 'prerequisite', 'M 612 424 L 620 424 L 1040 844'],
  ['ise-108', 'ise-145', 'prerequisite', 'M 564 468 L 720 624 L 720 972'],
  ['sci-114', 'ise-145', 'prerequisite', 'M 292 912 L 404 1024 L 668 1024'],
  ['sci-114', 'ise-140', 'prerequisite', 'M 292 904 L 540 1152 L 988 1152'],
  [
    'sci-114',
    'ise-117',
    'prerequisite',
    'M 292 888 L 396 784 L 564 784 L 880 468',
  ],
  ['ise-101', 'ise-102', 'prerequisite', 'M 452 1376 L 508 1376'],
  ['ise-102', 'ise-113', 'prerequisite', 'M 560 1428 L 636 1504 L 668 1504'],
  ['ise-103', 'ise-142', 'prerequisite', 'M 772 1376 L 988 1376'],
  ['ise-103', 'ise-145', 'prerequisite', 'M 720 1324 L 720 1076'],
  ['ise-108', 'ise-107', 'prerequisite', 'M 556 468 L 880 792 L 880 1676'],
  ['ise-107', 'ise-132', 'prerequisite', 'M 932 1728 L 988 1728'],
  ['ise-112', 'ise-125', 'corequisite', 'M 132 1856 L 348 1856'],
  ['ise-112', 'ise-126', 'corequisite', 'M 80 1908 L 284 2112 L 508 2112'],
  ['ise-125', 'ise-114', 'prerequisite', 'M 400 1908 L 400 1932'],
  ['ise-114', 'ise-105', 'prerequisite', 'M 452 1984 L 508 1984'],
  ['ise-105', 'ise-106', 'prerequisite', 'M 612 1984 L 828 1984'],
  [
    'ise-112',
    'ise-106',
    'prerequisite',
    'M 132 1864 L 192 1924 L 776 1924 L 828 1976',
  ],
  ['ise-106', 'ise-131', 'prerequisite', 'M 932 1984 L 1148 1984'],
  [
    'ise-113',
    'ise-131',
    'prerequisite',
    'M 720 1556 L 720 1684 L 1012 1976 L 1148 1976',
  ],
  ['sci-104', 'ise-136', 'prerequisite', 'M 452 424 L 1204 1176 L 1204 1804'],
  ['ise-113', 'ise-136', 'prerequisite', 'M 772 1504 L 1196 1504 L 1196 1804'],
  [
    'ise-109',
    'ise-104',
    'prerequisite',
    'M 392 212 L 492 312 L 492 1800 L 720 2028 L 720 2060',
  ],
  [
    'ise-109',
    'ise-115',
    'prerequisite',
    'M 408 212 L 500 304 L 500 2240 L 668 2240',
  ],
  ['ise-115', 'ise-116', 'prerequisite', 'M 772 2240 L 828 2240'],
  ['ise-128', 'ise-121', 'prerequisite', 'M 880 2420 L 880 2444'],
  ['gen-009', 'ise-124', 'prerequisite', 'M 132 2624 L 828 2624'],
];
