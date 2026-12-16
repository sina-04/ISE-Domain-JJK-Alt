export const timelineGrid = {
  semesters: 8,
  columnWidth: 136,
  totalWidth: 96,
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
    'M 96 364 L 96 304 L 176 224 L 176 212',
  ],
  ['ise-118', 'ise-109', 'prerequisite', 'M 256 160 L 288 160'],
  ['ise-109', 'ise-110', 'prerequisite', 'M 392 160 L 424 160'],
  ['sci-101', 'sci-102', 'prerequisite', 'M 120 416 L 152 416'],
  ['sci-102', 'sci-104', 'corequisite', 'M 256 416 L 288 416'],
  [
    'sci-102',
    'sci-103',
    'corequisite',
    'M 232 468 L 232 476 L 272 516 L 288 516',
  ],
  ['sci-104', 'ise-108', 'prerequisite', 'M 392 416 L 424 416'],
  [
    'sci-101',
    'ise-109',
    'prerequisite',
    'M 120 388 L 128 388 L 128 356 L 276 208 L 276 188 L 288 188',
  ],
  ['ise-108', 'ise-117', 'prerequisite', 'M 528 416 L 696 416'],
  [
    'ise-109',
    'ise-138',
    'prerequisite',
    'M 368 108 L 368 100 L 788 100 L 820 132 L 832 132',
  ],
  [
    'ise-109',
    'ise-139',
    'prerequisite',
    'M 368 212 L 368 220 L 408 260 L 968 260',
    'catalog',
  ],
  ['sci-103', 'ise-153', 'prerequisite', 'M 392 544 L 968 544'],
  [
    'sci-101',
    'sci-115',
    'prerequisite',
    'M 96 468 L 96 476 L 264 644 L 424 644',
  ],
  [
    'sci-114',
    'sci-115',
    'prerequisite',
    'M 256 868 L 360 868 L 448 780 L 448 724',
  ],
  ['sci-114', 'ise-119', 'prerequisite', 'M 256 896 L 424 896'],
  ['ise-119', 'ise-122', 'prerequisite', 'M 528 896 L 832 896'],
  [
    'ise-108',
    'ise-122',
    'prerequisite',
    'M 528 444 L 536 444 L 856 764 L 856 844',
  ],
  [
    'ise-108',
    'ise-145',
    'prerequisite',
    'M 504 468 L 504 580 L 584 660 L 584 972',
  ],
  [
    'sci-114',
    'ise-145',
    'prerequisite',
    'M 256 924 L 384 924 L 456 996 L 560 996',
  ],
  [
    'sci-114',
    'ise-140',
    'prerequisite',
    'M 256 912 L 364 912 L 576 1124 L 832 1124',
  ],
  [
    'sci-114',
    'ise-117',
    'prerequisite',
    'M 256 880 L 372 880 L 476 776 L 504 776 L 720 560 L 720 468',
  ],
  ['ise-101', 'ise-102', 'prerequisite', 'M 392 1376 L 424 1376'],
  [
    'ise-102',
    'ise-113',
    'prerequisite',
    'M 504 1428 L 504 1436 L 544 1476 L 560 1476',
  ],
  ['ise-103', 'ise-142', 'prerequisite', 'M 664 1376 L 832 1376'],
  ['ise-103', 'ise-145', 'prerequisite', 'M 584 1324 L 584 1076'],
  [
    'ise-108',
    'ise-107',
    'prerequisite',
    'M 492 468 L 492 560 L 720 788 L 720 1676',
  ],
  ['ise-107', 'ise-132', 'prerequisite', 'M 800 1728 L 832 1728'],
  ['ise-112', 'ise-125', 'corequisite', 'M 120 1856 L 288 1856'],
  [
    'ise-112',
    'ise-126',
    'corequisite',
    'M 96 1908 L 96 1916 L 292 2112 L 424 2112',
  ],
  ['ise-125', 'ise-114', 'prerequisite', 'M 340 1908 L 340 1932'],
  ['ise-114', 'ise-105', 'prerequisite', 'M 392 1984 L 424 1984'],
  ['ise-105', 'ise-106', 'prerequisite', 'M 528 1984 L 696 1984'],
  [
    'ise-112',
    'ise-106',
    'prerequisite',
    'M 120 1884 L 248 1884 L 288 1924 L 652 1924 L 684 1956 L 696 1956',
  ],
  ['ise-106', 'ise-131', 'prerequisite', 'M 800 1984 L 968 1984'],
  [
    'ise-113',
    'ise-131',
    'prerequisite',
    'M 640 1556 L 640 1740 L 856 1956 L 968 1956',
  ],
  [
    'sci-104',
    'ise-136',
    'prerequisite',
    'M 392 444 L 400 444 L 400 460 L 824 884 L 824 1492 L 1004 1672 L 1004 1804',
  ],
  [
    'ise-113',
    'ise-136',
    'prerequisite',
    'M 664 1532 L 784 1532 L 920 1668 L 944 1668 L 992 1716 L 992 1804',
  ],
  [
    'ise-109',
    'ise-104',
    'prerequisite',
    'M 356 212 L 356 312 L 416 372 L 416 1804 L 584 1972 L 584 2060',
  ],
  [
    'ise-109',
    'ise-115',
    'prerequisite',
    'M 392 188 L 400 188 L 400 220 L 548 368 L 548 2212 L 560 2212',
  ],
  ['ise-115', 'ise-116', 'prerequisite', 'M 664 2240 L 696 2240'],
  ['ise-128', 'ise-121', 'prerequisite', 'M 748 2420 L 748 2444'],
  ['gen-009', 'ise-124', 'prerequisite', 'M 120 2624 L 696 2624'],
];
