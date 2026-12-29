/**
 * Community "Desk / Scrapbook" page — every link, texture and piece of copy (UZ / RU / EN) lives here.
 * Real content only: never invent stats, clients or testimonials.
 */

export type DeskLang = 'uz' | 'ru' | 'en';

export interface DeskVideo {
  href: string;
  title: string;
  caption?: string;
  shot?: string;
  clip?: string;
}

export interface DeskQuiz {
  id: string;
  question: string;
  options: string[];
  correct: number;
  right: string;
  wrong: string;
}

export interface DeskTopic {
  num: string;
  title: string;
  note: string;
  tilt: number;
}

export interface DeskLocaleContent {
  city: string;
  spreads: { id: string; num: string; label: string }[];
  intro: {
    helloPrefix: string;
    helloMe: string;
    line: string;
    crossed: string;
    alive: string;
    aliveSuffix: string;
  };
  telegram: {
    label: string;
    stamp: string;
    lines: string[];
  };
  sticky: {
    note: string;
    crossed: string;
    better: string;
    cta: string;
  };
  instagram: {
    seeMore: string;
    sub: string;
  };
  spreadNote: {
    top: string;
    text: string;
    jump: string;
  };
  film: {
    heading: string;
    sub: string;
    label: string;
    hint: string;
  };
  quiz: {
    heading: string;
    sub: string;
    qLabel: string;
    hint: string;
    doneLabel: string;
    topics: DeskTopic[];
    items: DeskQuiz[];
  };
  about: {
    heading: string;
    sub: string;
    listTitle: string;
    directLabel: string;
    builds: { title: string; detail: string }[];
  };
  nav: {
    back: string;
    reset: string;
    skipIntro: string;
  };
  printNotes: {
    thinkDifferent: string;
    thinkBig: string;
    binoculars: string;
    laptopHand: string;
    scribble: string;
    presentation: string;
  };
  ig: {
    heading: string;
    sub: string;
    handleNote: string;
    name: string;
    bioLines: string[];
    funny: string[];
    cta: string;
    shotCaption: string;
    reelsLabel: string;
  };
  community: {
    kicker: string;
    heading: string;
    sub: string;
    manifesto: string;
    rulesTitle: string;
    rules: { title: string; text: string }[];
    cta: string;
    shotCaption: string;
    stripLabel: string;
    stripHint: string;
    collageNotes: [string, string, string, string];
  };
  easterEgg: string;
  footer: string;
}

export const DESK = {
  brand: 'WebCraftix',
  name: 'Akobir',

  backgrounds: {
    desk: '/images/community/scrapbook-desk.jpg',
    kraft: '/images/community/scrapbook-kraft.jpg',
    graph: '/images/community/scrapbook-graph.jpg',
  },

  meta: {
    title: 'WebCraftix — Akobirning stoli',
    description:
      'Vibe coding va AI agentlar haqida community. Telegram, videolar, quizlar va men bilan bog‘lanish — hammasi bitta daftar ichida.',
    ogImage: '/images/community/webcraftix-hero.jpg',
  },

  photo: '/images/akobir-portrait.webp',
  photoAlt: 'Akobir',
  igAvatar: '/images/community/ig-avatar.jpg',
  igScreenshot: '/images/community/ig-profile-shot.jpg',
  tgScreenshot: '/images/community/tg-channel-shot.jpg',

  telegramHref: 'https://t.me/webcraftix',
  telegramHandle: '@webcraftix',

  contactHref: 'https://t.me/wqw_007',
  contactHandle: '@wqw_007',

  instagramHref: 'https://www.instagram.com/webcraftix/',
  instagramHandle: '@webcraftix',

  youtube: null as null | string,

  spline: {
    scene: null as null | string,
    poster: '/images/community/webcraftix-hero.jpg',
  },

  prints: {
    thinkDifferent: '/images/community/prints/print-01.jpg',
    thinkBig: '/images/community/prints/print-02.jpg',
    speech: '/images/community/prints/print-03.jpg',
    explosion: '/images/community/prints/print-04.jpg',
    franklin: '/images/community/prints/print-05.jpg',
    oilDesk: '/images/community/prints/print-06.jpg',
    binoculars: '/images/community/prints/print-07.jpg',
    laptopHand: '/images/community/prints/print-08.jpg',
    scribble: '/images/community/prints/print-09.jpg',
    presentation: '/images/community/prints/print-10.jpg',
  },

  instaCollage: [
    '/images/community/prints/print-01.jpg',
    '/images/community/prints/print-07.jpg',
    '/images/community/prints/print-05.jpg',
    '/images/community/prints/print-09.jpg',
  ],

  videos: [
    {
      href: 'https://www.instagram.com/p/DhStY-IRG1v/',
      title: '01',
      caption: '01A',
      shot: '/images/community/reels/reel-01.jpg',
      clip: '/videos/reels/reel-01.mp4',
    },
    {
      href: 'https://www.instagram.com/p/DhFOhf8o_ol/',
      title: '02',
      caption: '02A',
      shot: '/images/community/reels/reel-02.jpg',
      clip: '/videos/reels/reel-02.mp4',
    },
    {
      href: 'https://www.instagram.com/p/Dg2bWKVRMhR/',
      title: '03',
      caption: '03A',
      shot: '/images/community/reels/reel-03.jpg',
      clip: '/videos/reels/reel-03.mp4',
    },
    {
      href: 'https://www.instagram.com/p/DgfMgS_gC45/',
      title: '04',
      caption: '04A',
      shot: '/images/community/reels/reel-04.jpg',
      clip: '/videos/reels/reel-04.mp4',
    },
    {
      href: 'https://www.instagram.com/webcraftix/',
      title: '05',
      caption: '05A',
      shot: '/images/community/reels/reel-05.jpg',
      clip: '/videos/reels/reel-05.mp4',
    },
    {
      href: 'https://www.instagram.com/webcraftix/',
      title: '06',
      caption: '06A',
      shot: '/images/community/reels/reel-06.jpg',
      clip: '/videos/reels/reel-06.mp4',
    },
    {
      href: 'https://www.instagram.com/webcraftix/',
      title: '07',
      caption: '07A',
      shot: '/images/community/reels/reel-08.jpg',
      clip: '/videos/reels/reel-08.mp4',
    },
    {
      href: 'https://www.instagram.com/webcraftix/',
      title: '08',
      caption: '08A',
      shot: '/images/community/reels/reel-07.jpg',
      clip: '/videos/reels/reel-07.mp4',
    },
    {
      href: 'https://www.instagram.com/webcraftix/',
      title: '09',
      caption: '09A',
      shot: '/images/community/reels/reel-09.jpg',
      clip: '/videos/reels/reel-09.mp4',
    },
  ] as DeskVideo[],

  i18n: {
    uz: {
      city: 'Toshkent',
      spreads: [
        { id: 'stol', num: '01', label: 'Stol' },
        { id: 'instagram', num: '02', label: 'Instagram' },
        { id: 'videolar', num: '03', label: 'Videolar' },
        { id: 'community', num: '04', label: 'Community' },
        { id: 'quiz', num: '05', label: 'Telegram & Quiz' },
        { id: 'aloqa', num: '06', label: 'Men & Aloqa' },
      ],
      intro: {
        helloPrefix: 'Salom,',
        helloMe: 'men',
        line: 'Landing, biznes sayt, e-commerce va portfoliolar yig‘aman. Videolarda chiqaman, vibe coding va AI agentlar bo‘yicha o‘z communitymizni yuritaman.',
        crossed: 'shablon',
        alive: 'tirik saytlar',
        aliveSuffix: 'yasayman.',
      },
      telegram: {
        label: 'telegram kanalim:',
        stamp: 'kir!',
        lines: [
          'vibe coding postlari',
          'AI agent yangiliklari',
          'React / Next.js quizlar',
          'UI/UX roast & rebuild',
          'xavfsizlik va maxfiylik maslahatlari',
        ],
      },
      sticky: {
        note: 'Loyiha bormi? Yoz, gaplashamiz.',
        crossed: 'shovqin',
        better: 'aniq ish',
        cta: 'Menga yoz',
      },
      instagram: {
        seeMore: 'instagramda ko‘rish',
        sub: 'qisqa videolar va jarayonlar',
      },
      spreadNote: {
        top: 'daftar ichida:',
        text: 'Pastda insta, videolar, community va quizlar — bemalol aylanib chiq.',
        jump: 'pastga tush',
      },
      film: {
        heading: 'Kadr ortida nima bo‘lyapti?',
        sub: 'Kod, kulgili lahzalar va ishlarimdan qisqa lavhalar — xohlasang qo‘l bilan surib ko‘r.',
        label: 'ishlarimdan lavhalar',
        hint: 'surib ko‘r',
      },
      quiz: {
        heading: 'Qani, o‘zingni sinab ko‘r',
        sub: 'Kanalda nimalar bo‘ladi va miyani qizdirishga 3 ta tezkor savol.',
        qLabel: 'savol',
        hint: 'bosib javob ber',
        doneLabel: 'javob',
        topics: [
          { num: '01', title: 'Vibe coding', note: 'G‘oyadan ishlaydigan prototipgacha qisqa yo‘llar.', tilt: -2 },
          { num: '02', title: 'AI agentlar', note: 'Nima amalda ishlaydi, nima shunchaki shovqin.', tilt: 1.6 },
          { num: '03', title: 'React & Next.js', note: 'Qisqa quizlar — koddan oldin miyani qizdirish.', tilt: -1.1 },
          { num: '04', title: 'UI/UX roast', note: 'Sahifa kamchiligini topib, qaytadan toza yig‘ish.', tilt: 2 },
          { num: '05', title: 'Xavfsizlik', note: 'API kalitlar va foydalanuvchi ma’lumotlarini asrash.', tilt: -1.6 },
        ],
        items: [
          {
            id: 'q1',
            question: 'Next.js App Router’da komponentga hech narsa yozmasang qanday bo‘ladi?',
            options: ['Client Component', 'Server Component', 'Faqat statik HTML'],
            correct: 1,
            right: 'To‘g‘ri. JS kerak bo‘lsa, tepasiga "use client" yozasan.',
            wrong: 'Yo‘q. Default — Server Component.',
          },
          {
            id: 'q2',
            question: 'React ro‘yxatda `key={index}` ishlatish qachon muammo chiqaradi?',
            options: ['Ro‘yxat tartibi o‘zgarsa', 'Ro‘yxat faqat o‘qilsa', 'Har doim sekin'],
            correct: 0,
            right: 'Ha. Tartib o‘zgarsa state noto‘g‘ri qatorga yopishadi.',
            wrong: 'Tartib o‘zgarganda muammo chiqadi — barqaror id ishlat.',
          },
          {
            id: 'q3',
            question: 'AI agentga vazifa berganda eng birinchi nimani aniq yozish kerak?',
            options: ['Uzoq kirish so‘zi', 'Cheklov va kutilgan natija', 'Hamma faylni bitta xabarda'],
            correct: 1,
            right: 'Aniq. Cheklov + natija berilsa, taxmin kamayadi.',
            wrong: 'Asosiysi — cheklov va kutilgan natija.',
          },
        ],
      },
      about: {
        heading: 'Qo‘limdan nima keladi?',
        sub: 'Ortiqcha gap yo‘q — mana shu ishlarni noldan oxirigacha qilib beraman.',
        listTitle: 'nimalar yig‘aman:',
        directLabel: 'lichkaga yoz:',
        builds: [
          { title: 'Landing page', detail: 'bitta aniq maqsad uchun tez sahifa' },
          { title: 'Biznes sayt', detail: 'xizmatlaringni tushunarli ko‘rsatadi' },
          { title: 'E-commerce', detail: 'katalog, savat va oson buyurtma' },
          { title: 'Portfolio', detail: 'ishlaringni odamdek ko‘rsatish' },
        ],
      },
      nav: {
        back: '← portfolio',
        reset: 'joyiga qaytar',
        skipIntro: 'O‘tkazib yuborish →',
      },
      ig: {
        heading: 'Instagramda ham borman',
        sub: 'Kod ham yozaman, kamera oldida ham qotib qolmayman. Qisqa, lo‘nda, ortiqcha gapsiz.',
        handleNote: 'topib ol:',
        name: 'WebCraftix | Frontend Dev | Vibecoder',
        bioLines: ['Code. Build. Repeat.', 'Frontend Developer', 'Clean UI • Fast UX'],
        funny: [
          'Kamera oldida kod yozish — alohida sport.',
          'Reels 15 soniya, ammo montaj tuyuladi 15 soat.',
          'Algoritm, menga ham bir qarab qo‘y.',
        ],
        cta: 'Instaga o‘tish',
        shotCaption: 'mana shu o‘sha profil',
        reelsLabel: 'videolarim',
      },
      community: {
        kicker: 'bizning tg kanal:',
        heading: 'WebCraftix — yolg‘iz kod yozma',
        sub: 'bitta kuchli jamoa bo‘lib o‘samiz.',
        manifesto:
          'Yolg‘iz o‘tirib bug bilan urishish jonga tegdi. Keling, bitta zo‘r community yig‘amiz: vibe coding qilamiz, AI agentlarni sinaymiz, bir-birimizni fikrimiz bilan kuchaytiramiz, xato qilsak birga kulib to‘g‘rilaymiz. Kir, o‘zingniki bo‘lib ketasan.',
        rulesTitle: 'community qoidalari:',
        rules: [
          { title: '1-qoida', text: 'Insta bilan Telegramga obuna bo‘l — bo‘lmasa eng zo‘r narsalarni o‘tkazib yuborasan.' },
          { title: '2-qoida', text: 'Like, komment, repostni ayama — ko‘rib jimgina chiqib ketish yo‘q.' },
          { title: '3-qoida', text: 'Doim aktiv bo‘l: savol bormi, g‘oya bormi — bemalol yozib tashla.' },
          { title: '4-qoida', text: 'Fikringni yashirma — bitta zo‘r fikr butun chatni uyg‘otib yuboradi.' },
        ],
        cta: 'Kanalga kirish',
        shotCaption: 'kanal ichida shunaqa gaplar',
        stripLabel: 'kayfiyat uchun',
        stripHint: 'zerikish taqiqlangan',
        collageNotes: ['kalla to‘la g‘oya', 'deploy bosganda', 'soqqa hidi', 'birinchi zakaz'],
      },
      printNotes: {
        thinkDifferent: 'boshqacha kalla',
        thinkBig: 'katta o‘yla',
        binoculars: 'mayda detalni ham ko‘raman',
        laptopHand: 'AI + o‘z didim',
        scribble: 'tartibsizdan toza UI ga',
        presentation: 'zo‘r ishga zo‘r ko‘rinish',
      },
      easterEgg: 'Topding! Sen ham hamma narsani bosib ko‘rasan, a? Telegramda ko‘rishamiz.',
      footer: 'Hammasi qo‘lda, mehr bilan yig‘ildi.',
    },

    ru: {
      city: 'Ташкент',
      spreads: [
        { id: 'stol', num: '01', label: 'Стол' },
        { id: 'instagram', num: '02', label: 'Instagram' },
        { id: 'videolar', num: '03', label: 'Видео' },
        { id: 'community', num: '04', label: 'Community' },
        { id: 'quiz', num: '05', label: 'Telegram & Quiz' },
        { id: 'aloqa', num: '06', label: 'Обо мне' },
      ],
      intro: {
        helloPrefix: 'Привет,',
        helloMe: 'я',
        line: 'Собираю лендинги, бизнес-сайты, e-commerce и портфолио. Снимаю видео и веду комьюнити про vibe coding и AI-агентов.',
        crossed: 'шаблоны',
        alive: 'живые сайты',
        aliveSuffix: 'делаю.',
      },
      telegram: {
        label: 'мой telegram-канал:',
        stamp: 'войти!',
        lines: [
          'посты про vibe coding',
          'новости AI-агентов',
          'квизы по React / Next.js',
          'UI/UX roast & rebuild',
          'советы по безопасности и приватности',
        ],
      },
      sticky: {
        note: 'Есть проект? Напиши, обсудим.',
        crossed: 'вода',
        better: 'по делу',
        cta: 'Написать',
      },
      instagram: {
        seeMore: 'смотреть в instagram',
        sub: 'короткие видео и процесс работы',
      },
      spreadNote: {
        top: 'внутри тетради:',
        text: 'Ниже видео, квизы и контакты — листай спокойно.',
        jump: 'к видео',
      },
      film: {
        heading: 'Что творится за кадром?',
        sub: 'Код, угарные моменты и живые куски работы — можешь сам покрутить плёнку.',
        label: 'живые кадры',
        hint: 'крути сам',
      },
      quiz: {
        heading: 'Ну-ка, проверь себя',
        sub: 'О чём болтаем в канале плюс 3 быстрых вопроса на разминку.',
        qLabel: 'вопрос',
        hint: 'выбери ответ',
        doneLabel: 'ответов',
        topics: [
          { num: '01', title: 'Vibe coding', note: 'Короткий путь от идеи до рабочего прототипа.', tilt: -2 },
          { num: '02', title: 'AI-агенты', note: 'Что реально работает в коде, а что просто шум.', tilt: 1.6 },
          { num: '03', title: 'React & Next.js', note: 'Короткие квизы для разминки перед кодом.', tilt: -1.1 },
          { num: '04', title: 'UI/UX roast', note: 'Разбираю слабые экраны и пересобираю начисто.', tilt: 2 },
          { num: '05', title: 'Безопасность', note: 'API-ключи, приватность и защита данных.', tilt: -1.6 },
        ],
        items: [
          {
            id: 'q1',
            question: 'Каким будет компонент в Next.js App Router по умолчанию?',
            options: ['Client Component', 'Server Component', 'Только статический HTML'],
            correct: 1,
            right: 'Верно. Для браузерного JS сверху пишем "use client".',
            wrong: 'Нет. По умолчанию это Server Component.',
          },
          {
            id: 'q2',
            question: 'Когда `key={index}` в списке React вызывает баги?',
            options: ['Когда меняется порядок', 'Когда список только для чтения', 'Он всегда медленный'],
            correct: 0,
            right: 'Да. При сортировке или удалении state прилипает не к той строке.',
            wrong: 'Проблема при смене порядка — используй стабильный id.',
          },
          {
            id: 'q3',
            question: 'Что важнее всего сразу задать AI-агенту в промпте?',
            options: ['Длинное вступление', 'Ограничения и ожидаемый результат', 'Все файлы проекта разом'],
            correct: 1,
            right: 'Точно. Чёткие рамки и цель убирают лишние догадки.',
            wrong: 'Главное — ограничения и ожидаемый результат.',
          },
        ],
      },
      about: {
        heading: 'Что я реально делаю',
        sub: 'Без лишнего пафоса — собираю вот это от идеи до запуска.',
        listTitle: 'что собираю:',
        directLabel: 'пиши в личку:',
        builds: [
          { title: 'Landing page', detail: 'быстрая страница под одну чёткую цель' },
          { title: 'Бизнес-сайт', detail: 'понятно подаёт услуги и вызывает доверие' },
          { title: 'E-commerce', detail: 'каталог, корзина и удобный заказ' },
          { title: 'Портфолио', detail: 'показывает работы с характером, без шаблона' },
        ],
      },
      nav: {
        back: '← портфолио',
        reset: 'собрать стол',
        skipIntro: 'Пропустить →',
      },
      ig: {
        heading: 'В Инсте я тоже тут',
        sub: 'И код пилю, и в камеру не туплю. Коротко, живо и без лишней воды.',
        handleNote: 'заходи:',
        name: 'WebCraftix | Frontend Dev | Vibecoder',
        bioLines: ['Code. Build. Repeat.', 'Frontend Developer', 'Clean UI • Fast UX'],
        funny: [
          'Писать код перед камерой — отдельный вид спорта.',
          'Рилс — 15 секунд, но монтаж чувствуется как 15 часов.',
          'Алгоритм, посмотри и на меня, пожалуйста.',
        ],
        cta: 'Открыть Инсту',
        shotCaption: 'вот он, тот самый профиль',
        reelsLabel: 'мои видео',
      },
      community: {
        kicker: 'наш tg-канал:',
        heading: 'WebCraftix — не кодь в одиночку',
        sub: 'растём вместе, одной тусовкой.',
        manifesto:
          'Сидеть одному и воевать с багами надоело. Давай соберём свою сильную тусовку: вайбкодим, гоняем AI-агентов, делимся идеями и растём вместе. Залетай, здесь все свои.',
        rulesTitle: 'правила комьюнити:',
        rules: [
          { title: 'Правило 1', text: 'Подпишись на Инсту и Телегу — иначе пропустишь всю движуху.' },
          { title: 'Правило 2', text: 'Лайк, коммент, репост не жалей — молча пролистать не прокатит.' },
          { title: 'Правило 3', text: 'Будь на движе: есть вопрос или идея — сразу кидай в чат.' },
          { title: 'Правило 4', text: 'Делись своим мнением — одна годная мысль раскачает всех.' },
        ],
        cta: 'Залететь в канал',
        shotCaption: 'вот такая движуха внутри',
        stripLabel: 'для настроения',
        stripHint: 'скучать запрещено',
        collageNotes: ['голова полна идей', 'нажал deploy', 'чуйка на профит', 'первый заказ'],
      },
      printNotes: {
        thinkDifferent: 'не как у всех',
        thinkBig: 'мысли шире',
        binoculars: 'вижу каждую мелочь',
        laptopHand: 'AI + свой вкус',
        scribble: 'из бардака — в чистый UI',
        presentation: 'годной работе — годная подача',
      },
      easterEgg: 'Нашёл! Любишь нажимать на всё подряд, да? Увидимся в Telegram.',
      footer: 'Собрано вручную.',
    },

    en: {
      city: 'Tashkent',
      spreads: [
        { id: 'stol', num: '01', label: 'Desk' },
        { id: 'instagram', num: '02', label: 'Instagram' },
        { id: 'videolar', num: '03', label: 'Videos' },
        { id: 'community', num: '04', label: 'Community' },
        { id: 'quiz', num: '05', label: 'Telegram & Quiz' },
        { id: 'aloqa', num: '06', label: 'Work & Contact' },
      ],
      intro: {
        helloPrefix: 'Hey,',
        helloMe: "I'm",
        line: 'I build landing pages, business sites, e-commerce and portfolios. I show up on video and run a community around vibe coding and AI agents.',
        crossed: 'templates',
        alive: 'websites that breathe',
        aliveSuffix: '',
      },
      telegram: {
        label: 'my telegram channel:',
        stamp: 'join!',
        lines: [
          'vibe coding posts',
          'AI agent news',
          'React / Next.js quizzes',
          'UI/UX roast & rebuild',
          'security & privacy tips',
        ],
      },
      sticky: {
        note: 'Got a project? Drop a line, let’s talk.',
        crossed: 'fluff',
        better: 'real work',
        cta: 'Message me',
      },
      instagram: {
        seeMore: 'watch on instagram',
        sub: 'short reels & daily build process',
      },
      spreadNote: {
        top: 'inside this notebook:',
        text: 'Videos, playable quizzes and direct contact right below — flip through.',
        jump: 'jump to videos',
      },
      film: {
        heading: 'What goes on behind the lens?',
        sub: 'Code, funny moments and raw clips from my builds — grab and scrub it yourself.',
        label: 'raw clips',
        hint: 'scrub it',
      },
      quiz: {
        heading: 'Go on, test yourself',
        sub: 'What we actually talk about in the channel + 3 quick brain-teasers.',
        qLabel: 'question',
        hint: 'tap an answer',
        doneLabel: 'answered',
        topics: [
          { num: '01', title: 'Vibe coding', note: 'Fast paths from rough idea to working prototype.', tilt: -2 },
          { num: '02', title: 'AI agents', note: 'What actually helps in production vs pure hype.', tilt: 1.6 },
          { num: '03', title: 'React & Next.js', note: 'Quick warm-up quizzes before writing code.', tilt: -1.1 },
          { num: '04', title: 'UI/UX roast', note: 'Breaking down awkward screens and rebuilding them clean.', tilt: 2 },
          { num: '05', title: 'Security', note: 'Keeping API keys, auth and user data safe.', tilt: -1.6 },
        ],
        items: [
          {
            id: 'q1',
            question: 'In Next.js App Router, what is a component by default?',
            options: ['Client Component', 'Server Component', 'Static HTML only'],
            correct: 1,
            right: 'Right. Add "use client" at the top only when browser JS is needed.',
            wrong: 'Nope. Components are Server Components by default.',
          },
          {
            id: 'q2',
            question: 'When does `key={index}` cause bugs in a React list?',
            options: ['When item order changes', 'When the list is read-only', 'It is always slow'],
            correct: 0,
            right: 'Yep. Reordering or deleting rows attaches state to the wrong item.',
            wrong: 'It breaks when order changes — use a stable id.',
          },
          {
            id: 'q3',
            question: 'What matters most up front when prompting an AI coding agent?',
            options: ['A long backstory', 'Clear constraints & expected output', 'Pasting every file at once'],
            correct: 1,
            right: 'Spot on. Clear constraints + target output cut out guesswork.',
            wrong: 'Constraints and expected output come first.',
          },
        ],
      },
      about: {
        heading: 'What I actually ship',
        sub: 'No corporate buzzwords — here’s what I build start to finish.',
        listTitle: 'what I build:',
        directLabel: 'dm me directly:',
        builds: [
          { title: 'Landing page', detail: 'fast, focused page built around one goal' },
          { title: 'Business site', detail: 'explains your offer clearly and earns trust' },
          { title: 'E-commerce', detail: 'catalog, cart and frictionless checkout' },
          { title: 'Portfolio', detail: 'shows your work with personality, zero boilerplate' },
        ],
      },
      nav: {
        back: '← portfolio',
        reset: 'tidy desk',
        skipIntro: 'Skip →',
      },
      ig: {
        heading: 'Catch me on Instagram too',
        sub: 'I ship code and I don’t freeze in front of a camera. Short, raw, zero fluff.',
        handleNote: 'find me here:',
        name: 'WebCraftix | Frontend Dev | Vibecoder',
        bioLines: ['Code. Build. Repeat.', 'Frontend Developer', 'Clean UI • Fast UX'],
        funny: [
          'Coding in front of a camera is its own sport.',
          'A reel is 15 seconds. The edit feels like 15 hours.',
          'Algorithm, please look my way too.',
        ],
        cta: 'Open Instagram',
        shotCaption: 'yep, that’s the actual profile',
        reelsLabel: 'my videos',
      },
      community: {
        kicker: 'our telegram spot:',
        heading: 'WebCraftix — don’t code solo',
        sub: 'let’s grow together as one loud crew.',
        manifesto:
          'Fighting bugs alone at 2 AM gets old fast. Let’s build one real crew: we vibe-code, push AI agents, trade ideas and laugh through the messy parts together. Jump in, you’ll fit right in.',
        rulesTitle: 'community rules:',
        rules: [
          { title: 'Rule 1', text: 'Hit follow on Insta & Telegram — or you’ll miss the good stuff.' },
          { title: 'Rule 2', text: 'Drop a like, comment & repost — no silent ghosting allowed.' },
          { title: 'Rule 3', text: 'Stay active: got a question or wild idea? Throw it in.' },
          { title: 'Rule 4', text: 'Share your take — one sharp thought wakes up the whole chat.' },
        ],
        cta: 'Jump into the channel',
        shotCaption: 'what actually goes down inside',
        stripLabel: 'vibe check',
        stripHint: 'zero boredom allowed',
        collageNotes: ['head full of ideas', 'hit deploy', 'eyes on the prize', 'first client cheque'],
      },
      printNotes: {
        thinkDifferent: 'built different',
        thinkBig: 'think bigger',
        binoculars: 'spot every tiny detail',
        laptopHand: 'AI + human taste',
        scribble: 'chaos turned into clean UI',
        presentation: 'good work deserves a loud stage',
      },
      easterEgg: 'Found it! You tap on everything too, huh? See you on Telegram.',
      footer: 'Put together by hand.',
    },
  } as Record<DeskLang, DeskLocaleContent>,
} as const;
