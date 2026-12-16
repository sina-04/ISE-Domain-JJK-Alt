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

// The paths use the grid's pixel coordinates. Each bend is horizontal, vertical, or 45°.
export const timelineLinks: TimelineLink[] = [
  [
    'sci-101',
    'ise-118',
    'prerequisite',
    'M 108 364 L 108 328 L 212 224 L 212 212',
  ],
  ['ise-118', 'ise-109', 'prerequisite', 'M 292 160 L 348 160'],
  ['ise-109', 'ise-110', 'prerequisite', 'M 452 160 L 508 160'],
  ['sci-101', 'sci-102', 'prerequisite', 'M 132 416 L 188 416'],
  ['sci-102', 'sci-104', 'corequisite', 'M 292 416 L 348 416'],
  ['sci-102', 'sci-103', 'corequisite', 'M 268 468 L 268 516 L 348 516'],
  ['sci-104', 'ise-108', 'prerequisite', 'M 452 416 L 508 416'],
  [
    'sci-101',
    'ise-109',
    'prerequisite',
    'M 132 388 L 140 388 L 140 384 L 336 188 L 348 188',
  ],
  ['ise-108', 'ise-117', 'prerequisite', 'M 612 416 L 828 416'],
  [
    'ise-109',
    'ise-138',
    'prerequisite',
    'M 428 108 L 428 100 L 944 100 L 976 132 L 988 132',
  ],
  [
    'ise-109',
    'ise-139',
    'prerequisite',
    'M 428 212 L 428 260 L 1148 260',
    'catalog',
  ],
  ['sci-103', 'ise-153', 'prerequisite', 'M 452 544 L 1148 544'],
  ['sci-101', 'sci-115', 'prerequisite', 'M 108 468 L 108 644 L 508 644'],
  [
    'sci-114',
    'sci-115',
    'prerequisite',
    'M 292 868 L 400 868 L 532 736 L 532 724',
  ],
  ['sci-114', 'ise-119', 'prerequisite', 'M 292 896 L 508 896'],
  ['ise-119', 'ise-122', 'prerequisite', 'M 612 896 L 988 896'],
  [
    'ise-108',
    'ise-122',
    'prerequisite',
    'M 612 444 L 624 444 L 1012 832 L 1012 844',
  ],
  [
    'ise-108',
    'ise-145',
    'prerequisite',
    'M 588 468 L 588 584 L 692 688 L 692 972',
  ],
  [
    'sci-114',
    'ise-145',
    'prerequisite',
    'M 292 924 L 472 924 L 544 996 L 668 996',
  ],
  [
    'sci-114',
    'ise-140',
    'prerequisite',
    'M 292 912 L 452 912 L 664 1124 L 988 1124',
  ],
  [
    'sci-114',
    'ise-117',
    'prerequisite',
    'M 292 880 L 460 880 L 608 732 L 852 732 L 852 468',
  ],
  ['ise-101', 'ise-102', 'prerequisite', 'M 452 1376 L 508 1376'],
  ['ise-102', 'ise-113', 'prerequisite', 'M 588 1428 L 588 1476 L 668 1476'],
  ['ise-103', 'ise-142', 'prerequisite', 'M 772 1376 L 988 1376'],
  ['ise-103', 'ise-145', 'prerequisite', 'M 692 1324 L 692 1076'],
  [
    'ise-108',
    'ise-107',
    'prerequisite',
    'M 576 468 L 576 532 L 852 808 L 852 1676',
  ],
  ['ise-107', 'ise-132', 'prerequisite', 'M 932 1728 L 988 1728'],
  ['ise-112', 'ise-125', 'corequisite', 'M 132 1856 L 348 1856'],
  ['ise-112', 'ise-126', 'corequisite', 'M 108 1908 L 108 2112 L 508 2112'],
  ['ise-125', 'ise-114', 'prerequisite', 'M 400 1908 L 400 1932'],
  ['ise-114', 'ise-105', 'prerequisite', 'M 452 1984 L 508 1984'],
  ['ise-105', 'ise-106', 'prerequisite', 'M 612 1984 L 828 1984'],
  [
    'ise-112',
    'ise-106',
    'prerequisite',
    'M 132 1884 L 312 1884 L 352 1924 L 784 1924 L 816 1956 L 828 1956',
  ],
  ['ise-106', 'ise-131', 'prerequisite', 'M 932 1984 L 1148 1984'],
  [
    'ise-113',
    'ise-131',
    'prerequisite',
    'M 748 1556 L 748 1712 L 992 1956 L 1148 1956',
  ],
  [
    'sci-104',
    'ise-136',
    'prerequisite',
    'M 452 444 L 460 444 L 1184 1168 L 1184 1804',
  ],
  ['ise-113', 'ise-136', 'prerequisite', 'M 772 1532 L 1172 1532 L 1172 1804'],
  [
    'ise-109',
    'ise-104',
    'prerequisite',
    'M 416 212 L 416 316 L 464 364 L 464 1772 L 692 2000 L 692 2060',
  ],
  [
    'ise-109',
    'ise-115',
    'prerequisite',
    'M 452 188 L 500 188 L 500 2212 L 668 2212',
  ],
  ['ise-115', 'ise-116', 'prerequisite', 'M 772 2240 L 828 2240'],
  ['ise-128', 'ise-121', 'prerequisite', 'M 880 2420 L 880 2444'],
  ['gen-009', 'ise-124', 'prerequisite', 'M 132 2624 L 828 2624'],
];
