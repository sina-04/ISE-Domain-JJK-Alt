// Persian guide adapted from https://sanayeh.edgeone.dev/
export const guideSections = [
  ['assoc-intro', 'Association', 'انجمن'],
  ['about', 'The field', 'رشته'],
  ['path', 'Study path', 'مسیر تحصیل'],
  ['start', 'First steps', 'اولین قدم‌ها'],
  ['advisor', 'Advisor', 'استاد مشاور'],
  ['team', 'Members', 'اعضا'],
  ['links', 'Links', 'لینک‌ها'],
  ['faq', 'FAQ', 'پرسش‌ها'],
  ['social', 'Updates', 'اخبار'],
] as const;

export const guide = {
  intro: [
    {
      en: 'Everything you need to get started is here.',
      fa: 'هر چیزی که برای شروع لازم داری، همین‌جاست.',
    },
    {
      en: 'Learn to see how a system works and how to improve it,',
      fa: 'اینجا یاد می‌گیری «سیستم» را ببینی و بهترش کنی:',
    },
    {
      en: 'from a production line to a hospital, a supply chain to a startup.',
      fa: 'از یک خط تولید تا یک بیمارستان، از زنجیره تأمین تا یک استارتاپ.',
    },
  ],
  titles: [
    {
      en: 'The Industrial Engineering Student Association',
      fa: 'معرفی انجمن علمی مهندسی صنایع',
    },
    {
      en: 'What is industrial and systems engineering?',
      fa: 'مهندسی صنایع و سیستم‌ها چیست؟',
    },
    {
      en: 'Your study path',
      fa: 'مسیر تحصیل شما',
    },
    {
      en: 'Your first steps',
      fa: 'اولین قدم‌ها؛ از امروز شروع کنید',
    },
    {
      en: 'Faculty advisor',
      fa: 'استاد مشاور انجمن',
    },
    {
      en: 'Meet the association',
      fa: 'اعضای انجمن علمی',
    },
    {
      en: 'Essential links',
      fa: 'لینک‌های مهم',
    },
    {
      en: 'Questions from new students',
      fa: 'سوال‌های رایج نوورودها',
    },
    {
      en: 'Association updates',
      fa: 'جا نمون! همه‌چیز اول اینجاست',
    },
  ],
  association: [
    {
      en: 'The Industrial Engineering Student Association at Shiraz University of Technology takes learning beyond the classroom.',
      fa: 'انجمن علمی مهندسی صنایع دانشگاه صنعتی شیراز؛ جایی برای یادگیری فراتر از کلاس.',
    },
    {
      en: 'Students and faculty work together to build practical skills and connect the university with industry. The association runs workshops, courses, specialist events and industrial visits. It also prepares study materials and supports student projects.',
      fa: 'انجمن علمی مهندسی صنایع، بستری برای تعامل و همکاری دانشجویان و استادان این رشته است که با هدف ارتقای دانش و مهارت‌های تخصصی و گسترش ارتباط میان دانشگاه و صنعت فعالیت می‌کند. برگزاری کارگاه‌ها و دوره‌های آموزشی، تهیه منابع علمی، اجرای رویدادهای تخصصی، بازدیدهای صنعتی و حمایت از فعالیت‌ها و پروژه‌های دانشجویی، بخشی از برنامه‌های انجمن است.',
    },
    {
      en: 'If you’re new to the field, the association can help you find academic advice, explore opportunities and join a team for your first project.',
      fa: 'اگر به‌تازگی وارد این رشته شده‌اید، انجمن علمی می‌تواند همراه خوبی برای آشنایی با مهندسی صنایع، دریافت راهنمایی‌های آموزشی، شناخت فرصت‌های پیش رو و تجربه فعالیت‌های گروهی و علمی باشد.',
    },
  ],
  about: [
    {
      en: 'Industrial engineers use mathematics, statistics, management and technology to design, analyze and improve systems.',
      fa: 'مهندسی صنایع، دانش طراحی، تحلیل و بهبود سیستم‌ها با بهره‌گیری از ریاضیات، آمار، مدیریت و فناوری است.',
    },
    {
      en: 'A faster process may cost more or put workers at risk. Engineers balance quality, time, cost, safety, productivity and customer satisfaction in factories, hospitals, banks, transport networks and public agencies.',
      fa: 'هدف این رشته تنها کاهش هزینه یا افزایش سرعت نیست؛ بلکه ایجاد تعادل میان کیفیت، زمان، هزینه، ایمنی، بهره‌وری و رضایت مشتری است. مهندسان صنایع می‌توانند در حوزه‌های متنوعی مانند صنعت، بیمارستان، بانک، حمل‌ونقل و سازمان‌های دولتی فعالیت کنند.',
    },
  ],
  fields: [
    {
      title: {
        en: 'Process improvement',
        fa: 'بهبود فرایند',
      },
      text: {
        en: 'Find waste and bottlenecks and design better ways to work.',
        fa: 'پیدا کردن اتلاف و گلوگاه و طراحی روش بهتر کار',
      },
    },
    {
      title: {
        en: 'Production planning',
        fa: 'برنامه‌ریزی تولید',
      },
      text: {
        en: 'Plan capacity, schedules, inventory and output.',
        fa: 'ظرفیت، زمان‌بندی، موجودی و برنامه تولید',
      },
    },
    {
      title: {
        en: 'Data-driven decisions',
        fa: 'تصمیم‌گیری داده‌محور',
      },
      text: {
        en: 'Use mathematical models, simulation and data analysis.',
        fa: 'مدل‌سازی ریاضی، شبیه‌سازی و تحلیل داده',
      },
    },
    {
      title: {
        en: 'Quality and productivity',
        fa: 'کیفیت و بهره‌وری',
      },
      text: {
        en: 'Use statistical quality control to reduce errors and improve processes.',
        fa: 'کنترل آماری کیفیت، کاهش خطا و بهبود مستمر',
      },
    },
    {
      title: {
        en: 'Supply chains',
        fa: 'زنجیره تأمین',
      },
      text: {
        en: 'Coordinate purchasing, warehousing, distribution and logistics.',
        fa: 'خرید، انبار، توزیع و لجستیک',
      },
    },
    {
      title: {
        en: 'Project management',
        fa: 'مدیریت پروژه',
      },
      text: {
        en: 'Plan schedules, costs, resources and risks.',
        fa: 'برنامه‌ریزی زمان، هزینه، منابع و ریسک',
      },
    },
    {
      title: {
        en: 'Ergonomics and safety',
        fa: 'ارگونومی و ایمنی',
      },
      text: {
        en: 'Design workplaces around people.',
        fa: 'طراحی محیط کار متناسب با انسان',
      },
    },
    {
      title: {
        en: 'Service systems',
        fa: 'سیستم‌های خدماتی',
      },
      text: {
        en: 'Shorten queues and waiting times in banks and hospitals.',
        fa: 'کاهش صف و زمان انتظار در بانک و بیمارستان',
      },
    },
  ],
  path: {
    en: 'Check the curriculum on the faculty website to plan each semester. The university registers you for your first semester automatically. For later semesters, consult your academic advisor about course choices and degree requirements.',
    fa: 'برای آگاهی از دروس هر نیم‌سال و برنامه‌ریزی تحصیلی، به چارت درسی رشته در وب‌سایت دانشکده مراجعه کنید. انتخاب واحد نیم‌سال اول به‌صورت خودکار انجام می‌شود. در نیم‌سال‌های بعد، برای انتخاب واحد و رفع ابهام درباره مسیر تحصیلی خود، حتماً با استاد راهنمای آموزشی‌تان مشورت کنید.',
  },
  study: [
    {
      title: {
        en: 'Foundations',
        fa: 'برخی از دروس پایه',
      },
      text: {
        en: 'Calculus I and II, Physics I, linear algebra, differential equations, computer programming and electrical engineering fundamentals.',
        fa: 'ریاضی عمومی ۱ و ۲، فیزیک ۱، جبرخطی، معادلات دیفرانسیل، برنامه‌سازی کامپیوتر، مبانی برق',
      },
    },
    {
      title: {
        en: 'Core courses',
        fa: 'برخی از دروس تخصصی',
      },
      text: {
        en: 'Engineering statistics, probability, operations research I and II, engineering economics, work measurement, statistical quality control, simulation, production and inventory planning, and project management.',
        fa: 'آمار مهندسی، نظریه احتمال، تحقیق در عملیات ۱ و ۲، اقتصاد مهندسی، کارسنجی، کنترل کیفیت آماری، شبیه‌سازی، برنامه‌ریزی تولید و انبار، مدیریت پروژه',
      },
    },
    {
      title: {
        en: 'Practical skills',
        fa: 'مهارت و پروژه',
      },
      text: {
        en: 'Technical English, interpersonal skills, an internship and a final project.',
        fa: 'زبان تخصصی، مهارت‌های نرم، کارآموزی و پروژه تخصصی',
      },
    },
  ],
  tracks: {
    en: 'Areas of specialization',
    fa: 'گرایش‌ها و زمینه‌های تخصصی',
  },
  areas: [
    {
      en: 'Systems optimization',
      fa: 'بهینه‌سازی سیستم‌ها',
    },
    {
      en: 'Healthcare systems',
      fa: 'سیستم‌های سلامت',
    },
    {
      en: 'Logistics and supply chains',
      fa: 'لجستیک و زنجیره تأمین',
    },
    {
      en: 'Engineering management and quality',
      fa: 'مدیریت مهندسی و کیفیت',
    },
    {
      en: 'Data systems and artificial intelligence',
      fa: 'سیستم‌های داده و هوش مصنوعی',
    },
    {
      en: 'Financial systems',
      fa: 'سیستم‌های مالی',
    },
  ],
  degrees: {
    en: 'Graduate study',
    fa: 'تحصیلات تکمیلی: ارشد و دکتری',
  },
  options: [
    {
      en: 'A master’s degree takes about two years and prepares you for specialist roles in industry.',
      fa: 'کارشناسی ارشد (حدود ۲ سال): تخصص عمیق‌تر و ورود به صنعت با نقش تخصصی',
    },
    {
      en: 'A PhD prepares you for research and university teaching.',
      fa: 'دکتری: مناسب پژوهش، تدریس دانشگاهی و هیئت علمی',
    },
  ],
  jobs: {
    title: {
      en: 'Career paths',
      fa: 'مسیرهای شغلی',
    },
    text: {
      en: 'Production planning, project control, quality assurance, business and data analysis, supply chains, process improvement and management consulting.',
      fa: 'کارشناس برنامه‌ریزی تولید · کنترل پروژه · تضمین کیفیت · تحلیلگر کسب‌وکار و داده · زنجیره تأمین · بهبود فرایند · مشاور مدیریت',
    },
  },
  save: {
    en: 'This browser saves your progress on this device.',
    fa: 'یک چک‌لیست ساده. وضعیت‌ها در همین مرورگر ذخیره می‌شوند.',
  },
  tasks: [
    {
      en: 'Register and complete your record in the student portal.',
      fa: 'ثبت‌نام و تکمیل پرونده در سامانه آموزش',
    },
    {
      en: 'Join the university and association Telegram channels.',
      fa: 'عضویت در کانال تلگرام دانشگاه و کانال انجمن علمی',
    },
    {
      en: 'Join the university Telegram group.',
      fa: 'عضویت در گروه تلگرام دانشگاه',
    },
    {
      en: 'Download notes from the course notes channel.',
      fa: 'دریافت جزوات از کانال جزوات',
    },
    {
      en: 'Follow the association on Instagram.',
      fa: 'فالو کردن پیج اینستاگرام انجمن',
    },
    {
      en: 'Check the first-semester curriculum with the faculty education office.',
      fa: 'چک کردن چارت دروس ترم اول از آموزش دانشکده',
    },
    {
      en: 'Save the advisor’s contact details and the association secretary’s Telegram handle.',
      fa: 'ذخیره آیدی استاد مشاور و دبیر انجمن در تلگرام',
    },
    {
      en: 'Start learning Excel this semester.',
      fa: 'شروع یادگیری Excel از همین ترم',
    },
  ],
  advisor: [
    {
      en: 'The faculty advisor guides the association and oversees its academic work.',
      fa: 'راهنمایی، نظارت علمی و پشتیبانی انجمن با استاد مشاور است.',
    },
    {
      en: 'Dr. Mohammad Bagher Jamali',
      fa: 'دکتر محمدباقر جمالی',
    },
    {
      en: 'Roshana mentor and association advisor',
      fa: 'استاد روشنا و مشاور انجمن علمی',
    },
    {
      en: 'Dr. Jamali advises the Industrial Engineering Student Association at Shiraz University of Technology. Email him for academic guidance, questions about your studies or help planning association activities.',
      fa: 'استاد روشنا و مشاور انجمن علمی مهندسی صنایع دانشگاه صنعتی شیراز. برای مشاوره علمی، سوالات آموزشی و هدایت فعالیت‌های انجمن می‌توانید با ایشان در ارتباط باشید. برای پیام دادن به دکتر جمالی، به آدرس ایمیل ایشان پیام دهید.',
    },
  ],
  executive: {
    en: 'Executive board',
    fa: 'هیئت اجرایی',
  },
  mentors: {
    en: 'Roshana mentors',
    fa: 'همیار‌های روشنا',
  },
  boardMembers: [
    {
      name: {
        en: 'Melina Shourangiz',
        fa: 'ملینا شورانگیز',
      },
      role: {
        en: 'Secretary',
        fa: 'دبیر انجمن',
      },
      avatar: 'student-female-hijab',
      handle: '@melinash8',
    },
    {
      name: {
        en: 'Yasin Tavakoli',
        fa: 'یاسین توکلی',
      },
      role: {
        en: 'Industry relations and public relations',
        fa: 'واحد ارتباطات با صنعت و روابط عمومی',
      },
      avatar: 'student-male',
      handle: '@Sanaye_sutech',
    },
    {
      name: {
        en: 'Amirhossein Salami',
        fa: 'امیرحسین سلامی',
      },
      role: {
        en: 'Deputy secretary',
        fa: 'جانشین دبیر',
      },
      avatar: 'student-male',
      handle: null,
    },
    {
      name: {
        en: 'Mehdi Mazaheri',
        fa: 'مهدی مظاهری',
      },
      role: {
        en: 'Graphic and poster designer',
        fa: 'طراح گرافیکال و پوستر',
      },
      avatar: 'student-male',
      handle: null,
    },
    {
      name: {
        en: 'Hassan Eslami',
        fa: 'حسن اسلامی',
      },
      role: {
        en: 'Specialist course coordinator',
        fa: 'مسئول برگزاری دوره‌های تخصصی',
      },
      avatar: 'student-male',
      handle: null,
    },
  ],
  roshanaMembers: [
    {
      name: {
        en: 'Alireza Bolandi',
        fa: 'علیرضا بلندی',
      },
      role: {
        en: 'Roshana mentor',
        fa: 'همیار روشنا',
      },
      avatar: 'student-male',
      handle: null,
    },
    {
      name: {
        en: 'Mobina Sadat Hashemi',
        fa: 'مبینا سادات هاشمی',
      },
      role: {
        en: 'Roshana mentor',
        fa: 'همیار روشنا',
      },
      avatar: 'student-female-hijab',
      handle: null,
    },
    {
      name: {
        en: 'Yasaman Shahrizi',
        fa: 'یاسمن شهریزی',
      },
      role: {
        en: 'Roshana mentor',
        fa: 'همیار روشنا',
      },
      avatar: 'student-female-hijab',
      handle: null,
    },
  ],
  linkLead: {
    en: 'Save these channels and groups in one place.',
    fa: 'همه کانال‌ها و گروه‌ها را یک‌جا ذخیره کنید.',
  },
  links: [
    {
      title: {
        en: 'Association Instagram',
        fa: 'پیج اینستاگرام انجمن علمی صنایع',
      },
      href: 'https://www.instagram.com/sutech.ie/',
    },
    {
      title: {
        en: 'University Telegram channel',
        fa: 'کانال تلگرام دانشگاه',
      },
      href: 'https://t.me/Sutech_ac_ir',
    },
    {
      title: {
        en: 'Association Telegram channel',
        fa: 'کانال تلگرام انجمن علمی صنایع',
      },
      href: 'https://t.me/Iesutech',
    },
    {
      title: {
        en: 'University Telegram group',
        fa: 'گروه تلگرام دانشگاه',
      },
      href: 'https://t.me/+vRvlcbxKEktlYzY0',
    },
    {
      title: {
        en: 'Course notes',
        fa: 'کانال جزوات',
      },
      href: 'https://t.me/sharif_ie',
    },
    {
      title: {
        en: 'University website',
        fa: 'وب‌سایت رسمی دانشگاه',
      },
      href: 'https://www.sutech.ac.ir/',
    },
  ],
  faq: [
    {
      title: {
        en: 'Is industrial engineering difficult?',
        fa: 'مهندسی صنایع سخت است؟',
      },
      text: {
        en: 'Math, statistics and analytical thinking are often the biggest challenges in the first semester. Study regularly and ask questions early. The association offers review sessions and shared notes.',
        fa: 'ریاضی، آمار و تفکر تحلیلی پایه‌ی رشته‌اند و در ترم اول بیشترین فشار از همین‌هاست. اگر منظم درس بخوانید و سوال‌ها را زود بپرسید، پیشرفت طبیعی است. انجمن هم جلسات مرور و جزوه‌های مشترک دارد.',
      },
    },
    {
      title: {
        en: 'Where can I work after graduation?',
        fa: 'بعد از فارغ‌التحصیلی چه کار می‌کنم؟',
      },
      text: {
        en: 'Factories, logistics firms, hospitals, banks, consultancies, startups and government agencies hire industrial engineers for production planning, quality control, data analysis, project control and supply chain roles. You can also pursue a master’s degree or PhD.',
        fa: 'مهندس صنایع در کارخانه‌ها، شرکت‌های لجستیک، بیمارستان‌ها، بانک‌ها، شرکت‌های مشاوره، استارتاپ‌ها و سازمان‌های دولتی کار می‌کند. نقش‌هایی مثل برنامه‌ریزی تولید، کنترل کیفیت، تحلیلگر داده، کنترل پروژه و زنجیره تأمین رایج‌اند. ادامه تحصیل در ارشد و دکتری هم مسیر مهمی است.',
      },
    },
    {
      title: {
        en: 'Do I need to code?',
        fa: 'آیا کدنویسی لازم است؟',
      },
      text: {
        en: 'Yes, but you can learn gradually. Start with Excel, then learn Python for data analysis and SQL for databases. Employers value all three.',
        fa: 'بله، اما لازم نیست از اول حرفه‌ای باشید. از Excel شروع کنید، بعد Python برای تحلیل داده و SQL برای کار با پایگاه داده را یاد بگیرید. این مهارت‌ها در بازار کار خیلی ارزش دارند.',
      },
    },
    {
      title: {
        en: 'Where can I find study materials?',
        fa: 'جزوات و منابع درسی را از کجا بگیرم؟',
      },
      text: {
        en: 'The course notes and association channels share notes organized by course and instructor. Use them alongside the textbook and lecture slides.',
        fa: 'از کانال جزوات و کانال انجمن علمی. جزوه‌ها بر اساس درس و استاد دسته‌بندی شده‌اند. منبع اصلی همیشه کتاب و اسلاید استاد است؛ جزوه را مکمل آن بدانید.',
      },
    },
    {
      title: {
        en: 'When and how do I find an internship?',
        fa: 'کارآموزی کی و چطور انجام می‌شود؟',
      },
      text: {
        en: 'Check the faculty curriculum for prerequisites and timing. The association can help you find a placement and write a résumé. Confirm the requirements with the faculty education office.',
        fa: 'زمان کارآموزی طبق چارت دانشکده و پس از گذراندن واحدهای لازم است. انجمن در پیدا کردن محل کارآموزی و نوشتن رزومه کمک می‌کند. جزئیات دقیق را از آموزش دانشکده تأیید کنید.',
      },
    },
    {
      title: {
        en: 'How do I participate?',
        fa: 'چطور در فعالیت‌های انجمن شرکت کنم؟',
      },
      text: {
        en: 'Follow the association on Telegram and Instagram for membership and course registration forms. Many members join in their first semester. No experience is necessary.',
        fa: 'کانال انجمن و پیج اینستاگرام را دنبال کنید و فرم‌های عضویت و دوره‌ها را از همان‌جا ببینید. نیازی به تجربه قبلی نیست؛ بسیاری از اعضا از ترم اول شروع کرده‌اند.',
      },
    },
    {
      title: {
        en: 'How do I register for specialist courses?',
        fa: 'دوره‌های تخصصی چه هستند و چطور ثبت‌نام کنم؟',
      },
      text: {
        en: 'The courses teach practical tools and professional skills. Hassan Eslami coordinates them. Check the channel for registration, dates and any fees.',
        fa: 'دوره‌های تخصصی انجمن شامل آموزش ابزارهای کاربردی و مهارت‌های حرفه‌ای است. اطلاعیه ثبت‌نام، زمان و هزینه (در صورت وجود) در کانال منتشر می‌شود. مسئول برگزاری، حسن اسلامی است.',
      },
    },
    {
      title: {
        en: 'Who can answer my questions?',
        fa: 'برای سوال علمی یا مشاوره به چه کسی پیام بدهم؟',
      },
      text: {
        en: 'For academic advice, email Dr. Jamali, the Roshana mentor and faculty advisor, at mb.jamali@sutech.ac.ir. For association matters, message the secretary at @melinash8.',
        fa: 'برای مشاوره علمی به استاد روشنا و مشاور انجمن، دکتر جمالی، به آدرس ایمیل mb.jamali@sutech.ac.ir پیام دهید، و برای امور انجمن به دبیر انجمن (@melinash8) پیام بدهید.',
      },
    },
  ],
  notice: {
    en: 'This guide offers general information. Check official university systems for current registration, credit and curriculum requirements.',
    fa: 'این صفحه راهنمای عمومی است. برای جزئیات به‌روز (چارت، ثبت‌نام، واحدها) به سامانه‌های رسمی دانشگاه مراجعه کنید.',
  },
  news: {
    en: 'The association posts industrial visits, specialist courses and events on its channels first.',
    fa: 'اخبار بازدیدهای صنعتی، دوره‌های تخصصی و رویدادهای انجمن، اول در کانال و پیج منتشر می‌شوند.',
  },
  updates: [
    {
      title: {
        en: 'Industrial visits',
        fa: 'بازدید از صنایع',
      },
      text: {
        en: 'See factories and companies at work. Places are limited, so register early.',
        fa: 'اخبار بازدید از کارخانه‌ها و شرکت‌ها و تجربه‌ی دیدن صنعت از نزدیک. جای ثبت‌نام محدود است، زودتر باشید!',
      },
    },
    {
      title: {
        en: 'Specialist courses',
        fa: 'دوره‌های تخصصی',
      },
      text: {
        en: 'Follow the channel for early registration announcements.',
        fa: 'ثبت‌نام اول در دوره‌ها برای کسانی است که کانال را دنبال می‌کنند. اطلاعیه‌ها همان‌جا منتشر می‌شوند.',
      },
    },
    {
      title: {
        en: 'Events and competitions',
        fa: 'رویدادها و مسابقات',
      },
      text: {
        en: 'Build experience through workshops, conferences and team competitions.',
        fa: 'کارگاه، همایش و مسابقات تیمی؛ هر چیزی که رزومه‌ت را قوی‌تر می‌کند.',
      },
    },
    {
      title: {
        en: 'Weekly tip',
        fa: 'نکته‌ی هفته',
      },
      text: {
        en: 'Discover a useful technique, tool or resource each week.',
        fa: 'یک نکته‌ی کاربردی، ابزار یا منبع کوچک هر هفته؛ بدون حاشیه و فقط مفید.',
      },
    },
  ],
  follow: {
    en: 'Follow the association for the latest announcements.',
    fa: 'الان دنبالش کن؛ اولین خبرها همان‌جاست.',
  },
  credit: [
    {
      en: 'Scientific Association of Industrial Engineering · Shiraz University of Technology',
      fa: 'انجمن علمی مهندسی صنایع دانشگاه صنعتی شیراز · Scientific Association of Industrial Engineering – SUTech',
    },
    {
      en: 'For the incoming class of 1405 (2026–27)',
      fa: 'ساخته‌شده برای دانشجویان نوورود ۱۴۰۵',
    },
  ],
};
