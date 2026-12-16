export const timelineGrid = {
  semesters: 8,
  columnWidth: 175,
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
    'M 115.5 364 L 115.5 304 L 155.5 264 L 194.5 264 L 234.5 224 L 234.5 212',
  ],
  ['ise-118', 'ise-109', 'prerequisite', 'M 314.5 160 L 385.5 160'],
  ['ise-109', 'ise-110', 'prerequisite', 'M 489.5 160 L 560.5 160'],
  ['sci-101', 'sci-102', 'prerequisite', 'M 139.5 416 L 210.5 416'],
  ['sci-102', 'sci-104', 'corequisite', 'M 314.5 416 L 385.5 416'],
  [
    'sci-102',
    'sci-103',
    'corequisite',
    'M 290.5 468 L 290.5 476 L 330.5 516 L 385.5 516',
  ],
  ['sci-104', 'ise-108', 'prerequisite', 'M 489.5 416 L 560.5 416'],
  [
    'sci-101',
    'ise-109',
    'prerequisite',
    'M 139.5 388 L 147.5 388 L 147.5 356 L 155.5 348 L 194.5 348 L 330.5 212 L 369.5 212 L 373.5 208 L 373.5 188 L 385.5 188',
  ],
  ['ise-108', 'ise-117', 'prerequisite', 'M 664.5 416 L 910.5 416'],
  [
    'ise-109',
    'ise-138',
    'prerequisite',
    'M 465.5 108 L 465.5 100 L 1002.5 100 L 1030.5 128 L 1069.5 128 L 1073.5 132 L 1085.5 132',
  ],
  [
    'ise-109',
    'ise-139',
    'prerequisite',
    'M 465.5 212 L 465.5 220 L 505.5 260 L 1260.5 260',
    'catalog',
  ],
  ['sci-103', 'ise-153', 'prerequisite', 'M 489.5 544 L 1260.5 544'],
  [
    'sci-101',
    'sci-115',
    'prerequisite',
    'M 115.5 468 L 115.5 476 L 155.5 516 L 194.5 516 L 322.5 644 L 560.5 644',
  ],
  [
    'sci-114',
    'sci-115',
    'prerequisite',
    'M 314.5 868 L 457.5 868 L 505.5 820 L 544.5 820 L 584.5 780 L 584.5 724',
  ],
  ['sci-114', 'ise-119', 'prerequisite', 'M 314.5 896 L 560.5 896'],
  ['ise-119', 'ise-122', 'prerequisite', 'M 664.5 896 L 1085.5 896'],
  [
    'ise-108',
    'ise-122',
    'prerequisite',
    'M 664.5 444 L 672.5 444 L 680.5 452 L 719.5 452 L 855.5 588 L 894.5 588 L 1030.5 724 L 1069.5 724 L 1109.5 764 L 1109.5 844',
  ],
  [
    'ise-108',
    'ise-145',
    'prerequisite',
    'M 640.5 468 L 640.5 580 L 680.5 620 L 719.5 620 L 759.5 660 L 759.5 972',
  ],
  [
    'sci-114',
    'ise-145',
    'prerequisite',
    'M 314.5 924 L 481.5 924 L 505.5 948 L 544.5 948 L 592.5 996 L 735.5 996',
  ],
  [
    'sci-114',
    'ise-140',
    'prerequisite',
    'M 314.5 912 L 461.5 912 L 505.5 956 L 544.5 956 L 680.5 1092 L 719.5 1092 L 751.5 1124 L 1085.5 1124',
  ],
  [
    'sci-114',
    'ise-117',
    'prerequisite',
    'M 314.5 880 L 469.5 880 L 505.5 844 L 544.5 844 L 612.5 776 L 640.5 776 L 680.5 736 L 719.5 736 L 855.5 600 L 894.5 600 L 934.5 560 L 934.5 468',
  ],
  ['ise-101', 'ise-102', 'prerequisite', 'M 489.5 1376 L 560.5 1376'],
  [
    'ise-102',
    'ise-113',
    'prerequisite',
    'M 640.5 1428 L 640.5 1436 L 680.5 1476 L 735.5 1476',
  ],
  ['ise-103', 'ise-142', 'prerequisite', 'M 839.5 1376 L 1085.5 1376'],
  ['ise-103', 'ise-145', 'prerequisite', 'M 759.5 1324 L 759.5 1076'],
  [
    'ise-108',
    'ise-107',
    'prerequisite',
    'M 628.5 468 L 628.5 560 L 680.5 612 L 719.5 612 L 855.5 748 L 894.5 748 L 934.5 788 L 934.5 1676',
  ],
  ['ise-107', 'ise-132', 'prerequisite', 'M 1014.5 1728 L 1085.5 1728'],
  ['ise-112', 'ise-125', 'corequisite', 'M 139.5 1856 L 385.5 1856'],
  [
    'ise-112',
    'ise-126',
    'corequisite',
    'M 115.5 1908 L 115.5 1916 L 155.5 1956 L 194.5 1956 L 330.5 2092 L 369.5 2092 L 389.5 2112 L 560.5 2112',
  ],
  ['ise-125', 'ise-114', 'prerequisite', 'M 437.5 1908 L 437.5 1932'],
  ['ise-114', 'ise-105', 'prerequisite', 'M 489.5 1984 L 560.5 1984'],
  ['ise-105', 'ise-106', 'prerequisite', 'M 664.5 1984 L 910.5 1984'],
  [
    'ise-112',
    'ise-106',
    'prerequisite',
    'M 139.5 1884 L 306.5 1884 L 330.5 1908 L 369.5 1908 L 385.5 1924 L 827.5 1924 L 855.5 1952 L 894.5 1952 L 898.5 1956 L 910.5 1956',
  ],
  ['ise-106', 'ise-131', 'prerequisite', 'M 1014.5 1984 L 1260.5 1984'],
  [
    'ise-113',
    'ise-131',
    'prerequisite',
    'M 815.5 1556 L 815.5 1740 L 855.5 1780 L 894.5 1780 L 1030.5 1916 L 1069.5 1916 L 1109.5 1956 L 1260.5 1956',
  ],
  [
    'sci-104',
    'ise-136',
    'prerequisite',
    'M 489.5 444 L 497.5 444 L 497.5 460 L 505.5 468 L 544.5 468 L 680.5 604 L 719.5 604 L 855.5 740 L 894.5 740 L 1030.5 876 L 1069.5 876 L 1077.5 884 L 1077.5 1492 L 1205.5 1620 L 1244.5 1620 L 1296.5 1672 L 1296.5 1804',
  ],
  [
    'ise-113',
    'ise-136',
    'prerequisite',
    'M 839.5 1532 L 998.5 1532 L 1030.5 1564 L 1069.5 1564 L 1173.5 1668 L 1197.5 1668 L 1205.5 1676 L 1244.5 1676 L 1284.5 1716 L 1284.5 1804',
  ],
  [
    'ise-109',
    'ise-104',
    'prerequisite',
    'M 453.5 212 L 453.5 312 L 505.5 364 L 544.5 364 L 552.5 372 L 552.5 1804 L 680.5 1932 L 719.5 1932 L 759.5 1972 L 759.5 2060',
  ],
  [
    'ise-109',
    'ise-115',
    'prerequisite',
    'M 489.5 188 L 497.5 188 L 497.5 220 L 505.5 228 L 544.5 228 L 680.5 364 L 719.5 364 L 723.5 368 L 723.5 2212 L 735.5 2212',
  ],
  ['ise-115', 'ise-116', 'prerequisite', 'M 839.5 2240 L 910.5 2240'],
  ['ise-128', 'ise-121', 'prerequisite', 'M 962.5 2420 L 962.5 2444'],
  ['gen-009', 'ise-124', 'prerequisite', 'M 139.5 2624 L 910.5 2624'],
];
