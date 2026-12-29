'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BadgeCheck,
  Grid3X3,
  Film,
  Users,
  Heart,
  MessageCircle,
  Play,
  ArrowLeft,
  ExternalLink,
  Send,
  Code2,
  MapPin,
  Layers,
  Mail,
  Home,
  Sparkles,
  Globe,
  Zap,
} from 'lucide-react';
import { AkobirLangProvider, useAkobirLang, type AkobirLang } from '@/context/AkobirLangContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { VibePlayer } from './VibePlayer';
import { LiquidGlassFilter } from './LiquidGlassFilter';
import { InstaStoryModal, type InstaHighlight } from './InstaStoryModal';
import { InstaPostModal, type InstaPostItem } from './InstaPostModal';
import { OWNER } from '@/data/akobirPortfolio';
import { assetPath } from '@/lib/assetPath';

type SocialTab = 'feed' | 'reels' | 'about';

const WEBCRAFTIX_IG = 'https://www.instagram.com/webcraftix/';
const WEBCRAFTIX_TG = 'https://t.me/webcraftix';
const WEBCRAFTIX_CONTACT = 'https://t.me/wqw_007';

const COPY: Record<
  AkobirLang,
  {
    portfolio: string;
    statusBadge: string;
    sidebarMeta: string;
    joinCommunity: string;
    instagramBtn: string;
    contactBtn: string;
    bioLine: string;
    metaLeft1: string;
    metaRight1: string;
    metaLeft2: string;
    metaRight2: string;
    postsLabel: string;
    followersLabel: string;
    followingLabel: string;
    socialProof: string;
    navFeed: string;
    navReels: string;
    navAbout: string;
    aboutTitle: string;
    aboutBody: string;
    whoForTitle: string;
    whoForTags: string[];
    servicesTitle: string;
    servicesList: string[];
    linksTitle: string;
    links: { label: string; sub: string; href: string }[];
  }
> = {
  en: {
    portfolio: 'Back to Portfolio',
    statusBadge: 'Community Open',
    sidebarMeta: '122+ builders',
    joinCommunity: 'Join Community',
    instagramBtn: 'Instagram',
    contactBtn: 'Contact',
    bioLine:
      'Code. Build. Repeat. Frontend Developer & Vibe Coder crafting Clean UI, Fast UX, and modern web products.',
    metaLeft1: 'Landing Pages, Business & E-commerce',
    metaRight1: 'Tashkent, Uzbekistan',
    metaLeft2: 'Vibe Coding · Clean UI · Fast UX',
    metaRight2: 't.me/wqw_007',
    postsLabel: 'posts',
    followersLabel: 'followers',
    followingLabel: 'following',
    socialProof: 'Built with Vibe Coders, Frontend Devs & Designers',
    navFeed: 'Feed',
    navReels: 'Reels',
    navAbout: 'About',
    aboutTitle: 'About WebCraftix',
    aboutBody:
      'WebCraftix is a creative community and Telegram hub for Vibe Coders, Frontend Developers, UI/UX Designers, and Founders. We share real builds, modern web aesthetics, AI coding workflows, and open UI critiques.',
    whoForTitle: 'Who is it for?',
    whoForTags: ['Vibe Coders', 'Frontend Devs', 'UI/UX Designers', 'Startup Founders'],
    servicesTitle: 'Modern Website Development',
    servicesList: ['Landing Pages', 'Business Websites', 'E-commerce', 'Portfolio Websites'],
    linksTitle: 'Official Links',
    links: [
      { label: 'Instagram · @webcraftix', sub: 'Reels, UI breakdowns & daily builds', href: WEBCRAFTIX_IG },
      { label: 'Telegram · @webcraftix', sub: 'Join the community & project updates', href: WEBCRAFTIX_TG },
      { label: 'Direct Contact · @wqw_007', sub: 'Collaborations & web development', href: WEBCRAFTIX_CONTACT },
    ],
  },
  uz: {
    portfolio: 'Portfolioga qaytish',
    statusBadge: 'Community Ochiq',
    sidebarMeta: '122+ yaratuvchi',
    joinCommunity: 'Communityga qo‘shilish',
    instagramBtn: 'Instagram',
    contactBtn: 'Bog‘lanish',
    bioLine:
      'Code. Build. Repeat. Frontend Developer va Vibe Coder — Clean UI, Fast UX hamda zamonaviy veb-mahsulotlar.',
    metaLeft1: 'Landing Pages, Biznes va E-commerce',
    metaRight1: 'Toshkent, O‘zbekiston',
    metaLeft2: 'Vibe Coding · Clean UI · Fast UX',
    metaRight2: 't.me/wqw_007',
    postsLabel: 'post',
    followersLabel: 'obunachi',
    followingLabel: 'obuna',
    socialProof: 'Vibe Coderlar, Frontend Dasturchilar va Dizaynerlar jamiyati',
    navFeed: 'Lenta',
    navReels: 'Reels',
    navAbout: 'Haqida',
    aboutTitle: 'WebCraftix haqida',
    aboutBody:
      'WebCraftix — bu Vibe Coderlar, Frontend dasturchilar, UI/UX dizaynerlar va startap asoschilari uchun yaratilgan ijodiy jamiyat hamda Telegram kanal. Bu yerda real loyihalar, zamonaviy veb-dizayn, AI dasturlash usullari va jonli tahlillar ulashiladi.',
    whoForTitle: 'Kimlar uchun?',
    whoForTags: ['Vibe Coderlar', 'Frontend Dasturchilar', 'UI/UX Dizaynerlar', 'Startapchilar'],
    servicesTitle: 'Zamonaviy veb-sayt yo‘nalishlari',
    servicesList: ['Landing Pages', 'Business Websites', 'E-commerce', 'Portfolio Websites'],
    linksTitle: 'Rasmiy Havolalar',
    links: [
      { label: 'Instagram · @webcraftix', sub: 'Reels, UI tahlillar va kunlik jarayon', href: WEBCRAFTIX_IG },
      { label: 'Telegram · @webcraftix', sub: 'Communityga qo‘shilish va yangiliklar', href: WEBCRAFTIX_TG },
      { label: 'Aloqa · @wqw_007', sub: 'Loyihalar va hamkorlik uchun', href: WEBCRAFTIX_CONTACT },
    ],
  },
  ru: {
    portfolio: 'Назад в портфолио',
    statusBadge: 'Комьюнити открыто',
    sidebarMeta: '122+ билдеров',
    joinCommunity: 'Вступить в комьюнити',
    instagramBtn: 'Instagram',
    contactBtn: 'Контакт',
    bioLine:
      'Code. Build. Repeat. Frontend Developer и Vibe Coder — создаём Clean UI, Fast UX и современные веб-продукты.',
    metaLeft1: 'Landing Pages, Бизнес и E-commerce',
    metaRight1: 'Ташкент, Узбекистан',
    metaLeft2: 'Vibe Coding · Clean UI · Fast UX',
    metaRight2: 't.me/wqw_007',
    postsLabel: 'публикаций',
    followersLabel: 'подписчиков',
    followingLabel: 'подписок',
    socialProof: 'Сообщество Vibe-кодеров, Frontend-разработчиков и дизайнеров',
    navFeed: 'Лента',
    navReels: 'Reels',
    navAbout: 'О нас',
    aboutTitle: 'О WebCraftix',
    aboutBody:
      'WebCraftix — это творческое комьюнити и Telegram-канал для Vibe-кодеров, фронтенд-разработчиков, UI/UX дизайнеров и фаундеров. Здесь мы делимся реальными запусками, эстетикой чистого UI и AI-инструментами.',
    whoForTitle: 'Для кого?',
    whoForTags: ['Vibe-кодеры', 'Frontend-разработчики', 'UI/UX дизайнеры', 'Фаундеры'],
    servicesTitle: 'Разработка современных сайтов',
    servicesList: ['Landing Pages', 'Business Websites', 'E-commerce', 'Portfolio Websites'],
    linksTitle: 'Официальные ссылки',
    links: [
      { label: 'Instagram · @webcraftix', sub: 'Reels, разборы UI и закулисье', href: WEBCRAFTIX_IG },
      { label: 'Telegram · @webcraftix', sub: 'Вступить в комьюнити и обновления', href: WEBCRAFTIX_TG },
      { label: 'Контакт · @wqw_007', sub: 'Сотрудничество и заказы сайтов', href: WEBCRAFTIX_CONTACT },
    ],
  },
};

const HIGHLIGHTS: InstaHighlight[] = [
  {
    id: 'webcraftix',
    label: 'WebCraftix',
    cover: assetPath('/images/community/webcraftix-hero.jpg'),
    slides: [
      {
        image: assetPath('/images/community/webcraftix-hero.jpg'),
        tag: 'WEBCRAFTIX · HUB',
        timeAgo: '1h',
        caption: {
          en: 'Welcome to WebCraftix — Instagram @webcraftix & Telegram @webcraftix.',
          uz: 'WebCraftix olamiga xush kelibsiz — Instagram @webcraftix va Telegram @webcraftix.',
          ru: 'Добро пожаловать в WebCraftix — Instagram @webcraftix и Telegram @webcraftix.',
        },
      },
    ],
  },
  {
    id: 'landing',
    label: 'Landing',
    cover: assetPath('/images/projects/vibecoding.jpg'),
    slides: [
      {
        image: assetPath('/images/projects/vibecoding.jpg'),
        tag: 'LANDING PAGES',
        timeAgo: '1d',
        caption: {
          en: 'High-converting interactive landing pages with custom GSAP & Framer-level motion.',
          uz: 'GSAP va zamonaviy animatsiyali yuqori konversiyali Landing sahifalar.',
          ru: 'Эффектные лендинги с плавной анимацией уровня Awwwards.',
        },
      },
    ],
  },
  {
    id: 'fintech',
    label: 'Fintech UI',
    cover: assetPath('/images/projects/payfintech.jpg'),
    slides: [
      {
        image: assetPath('/images/projects/payfintech.jpg'),
        tag: 'BUSINESS WEBSITES',
        timeAgo: '2d',
        caption: {
          en: 'Clean UI & Fast UX for fintech platforms and business dashboards.',
          uz: 'Fintech platformalar va biznes tizimlar uchun toza UI va tezkor UX.',
          ru: 'Чистый UI и быстрый UX для финтех-платформ и бизнес-сайтов.',
        },
      },
    ],
  },
  {
    id: 'ai',
    label: 'AI Builds',
    cover: assetPath('/images/projects/arlo-ai.jpg'),
    slides: [
      {
        image: assetPath('/images/projects/arlo-ai.jpg'),
        tag: 'AI PRODUCTS',
        timeAgo: '4d',
        caption: {
          en: 'Shipping AI-powered interfaces with Claude Code and structured design systems.',
          uz: 'Claude Code va tizimli dizayn orqali AI interfeyslar yaratish.',
          ru: 'Запуск AI-интерфейсов с помощью Claude Code и дизайн-систем.',
        },
      },
    ],
  },
  {
    id: 'tashkent',
    label: 'Tashkent',
    cover: assetPath('/images/trilliant-building.jpg'),
    slides: [
      {
        image: assetPath('/images/trilliant-building.jpg'),
        tag: 'TASHKENT',
        timeAgo: '6d',
        caption: {
          en: 'Building from Tashkent, connecting young developers across Uzbekistan.',
          uz: 'Toshkentdan turib O‘zbekiston bo‘ylab yosh yaratuvchilarni birlashtiramiz.',
          ru: 'Строим из Ташкента и объединяем разработчиков по всему Узбекистану.',
        },
      },
    ],
  },
];

const POSTS: InstaPostItem[] = [
  {
    id: 'p1',
    image: assetPath('/images/community/webcraftix-hero.jpg'),
    location: 'WebCraftix · Tashkent',
    likes: 412,
    timeAgo: '3 hours ago',
    hashtags: '#webcraftix #vibecoding #frontend #cleanui',
    isReel: true,
    views: '18.4K',
    caption: {
      en: 'Code. Build. Repeat. Follow @webcraftix on Instagram & join our Telegram community!',
      uz: 'Code. Build. Repeat. Instagramda @webcraftix ni kuzating va Telegram communityga qo‘shiling!',
      ru: 'Code. Build. Repeat. Подписывайтесь на @webcraftix в Instagram и вступайте в Telegram!',
    },
    comments: [
      { user: 'sardor.dev', text: 'Visuals are insane 🔥', time: '1h' },
      { user: 'webcraftix', text: 'Link in bio to join Telegram!', time: '40m' },
    ],
  },
  {
    id: 'p2',
    image: assetPath('/images/projects/vibecoding.jpg'),
    location: 'WebCraftix Studio',
    likes: 328,
    timeAgo: '1 day ago',
    hashtags: '#vibecoding #nextjs #webdesign #ux',
    isReel: true,
    views: '12.9K',
    caption: {
      en: 'Modern website development: Landing Pages, Business Websites, E-commerce & Portfolios.',
      uz: 'Zamonaviy veb-saytlar: Landing sahifalar, Biznes saytlar, E-commerce va Portfoliolar.',
      ru: 'Современная разработка: лендинги, бизнес-сайты, E-commerce и портфолио.',
    },
    comments: [{ user: 'aziz_ui', text: 'Cleanest grid ever 👌', time: '16h' }],
  },
  {
    id: 'p3',
    image: assetPath('/images/projects/payfintech.jpg'),
    location: 'PayFintech · Tashkent',
    likes: 274,
    timeAgo: '3 days ago',
    hashtags: '#fintech #uiux #cleanui #fastux',
    caption: {
      en: 'Clean UI + Fast UX in action — modular fintech architecture.',
      uz: 'Amalda Clean UI + Fast UX — modulli fintech arxitekturasi.',
      ru: 'Clean UI + Fast UX в действии — модульная финтех-архитектура.',
    },
    comments: [],
  },
  {
    id: 'p4',
    image: assetPath('/images/projects/arlo-ai.jpg'),
    location: 'Claude & AI Workflow',
    likes: 295,
    timeAgo: '5 days ago',
    hashtags: '#ai #vibecoder #webcraftix #buildinpublic',
    isReel: true,
    views: '11.2K',
    caption: {
      en: 'Building AI-native interfaces faster inside WebCraftix community sprints.',
      uz: 'WebCraftix sprintlarida AI-native interfeyslarni tez va sifatli qurish.',
      ru: 'Создаём AI-интерфейсы быстрее на спринтах комьюнити WebCraftix.',
    },
    comments: [],
  },
  {
    id: 'p5',
    image: assetPath('/images/projects/pully.jpg'),
    location: 'Tashkent, Uzbekistan',
    likes: 210,
    timeAgo: '1 week ago',
    hashtags: '#saas #ecommerce #frontend #webcraftix',
    caption: {
      en: 'E-commerce and SaaS product interfaces designed for speed and clarity.',
      uz: 'Tezlik va aniqlik uchun yaratilgan E-commerce va SaaS interfeyslar.',
      ru: 'Интерфейсы для E-commerce и SaaS, созданные для скорости и ясности.',
    },
    comments: [],
  },
  {
    id: 'p6',
    image: assetPath('/images/trilliant-building.jpg'),
    location: 'Trilliant Business Centre',
    likes: 364,
    timeAgo: '2 weeks ago',
    hashtags: '#tashkent #mobilography #architecture',
    isReel: true,
    views: '15.6K',
    caption: {
      en: 'Tashkent skyline & builder mindset. Every detail matters.',
      uz: 'Toshkent manzarasi va yaratuvchi ruhiyati. Har bir detal muhim.',
      ru: 'Ташкент и мышление билдера. Важна каждая деталь.',
    },
    comments: [],
  },
  {
    id: 'p7',
    image: assetPath('/images/projects/garant.jpg'),
    location: 'WebCraftix Showcase',
    likes: 188,
    timeAgo: '3 weeks ago',
    hashtags: '#businesswebsite #ui #design',
    caption: {
      en: 'Corporate & business web platforms crafted with precision.',
      uz: 'Aniqlik bilan yaratilgan korporativ va biznes veb-platformalar.',
      ru: 'Корпоративные и бизнес-платформы, созданные с точностью.',
    },
    comments: [],
  },
  {
    id: 'p8',
    image: assetPath('/images/projects/intask.jpg'),
    location: 'WebCraftix Community',
    likes: 196,
    timeAgo: '1 month ago',
    hashtags: '#darkui #productivity #vibecoding',
    caption: {
      en: 'Dark-mode task & workflow systems reviewed live in Telegram.',
      uz: 'Telegramda jonli tahlil qilingan dark-mode tizimlar.',
      ru: 'Dark-mode системы задач с живым разбором в Telegram.',
    },
    comments: [],
  },
  {
    id: 'p9',
    image: assetPath('/images/projects/oxen-travel.jpg'),
    location: 'Uzbekistan',
    likes: 249,
    timeAgo: '1 month ago',
    hashtags: '#portfolio #landingpage #motion',
    caption: {
      en: 'Story-driven portfolio & travel websites with smooth scroll.',
      uz: 'Silliq skrollga ega hikoyaviy portfolio va sayohat saytlari.',
      ru: 'Портфолио и travel-сайты с плавным скроллом и сторителлингом.',
    },
    comments: [],
  },
];

const MINI_AVATARS = [
  assetPath('/images/projects/vibecoding.jpg'),
  assetPath('/images/projects/arlo-ai.jpg'),
  assetPath('/images/projects/payfintech.jpg'),
  assetPath('/images/projects/pully.jpg'),
];

function CommunityContent() {
  const { lang } = useAkobirLang();
  const c = COPY[lang] ?? COPY.en;
  const pathname = usePathname() || '/community';
  const cleanPath = pathname.replace(/\/+$/, '');
  const homeHref = cleanPath.replace(/\/community$/, '') || '/';

  const [activeTab, setActiveTab] = useState<SocialTab>('feed');
  const [activeStory, setActiveStory] = useState<InstaHighlight | null>(null);
  const [activePost, setActivePost] = useState<InstaPostItem | null>(null);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});

  const toggleLike = (id: string) =>
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  const toggleSave = (id: string) =>
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));

  const skipHomeIntro = () => {
    const win = window as unknown as { __akobirIntroRevealed?: boolean };
    win.__akobirIntroRevealed = true;
    try {
      window.sessionStorage.setItem('akobir:skip-home-intro', '1');
      window.sessionStorage.setItem('akobir:intro-seen', '1');
    } catch {
      // ignore
    }
  };

  const visiblePosts = activeTab === 'reels' ? POSTS.filter((p) => p.isReel) : POSTS;

  return (
    <div className="min-h-screen bg-[#070708] text-[#F5F5F7] flex flex-col md:flex-row">
      {/* ── DESKTOP LEFT SIDEBAR (Exact Framer Social Feed Architecture) ─── */}
      <aside className="hidden md:flex fixed left-0 top-0 bottom-0 w-[236px] border-r border-white/10 bg-[#070708] px-4 py-6 flex-col justify-between z-40">
        <div>
          {/* Top-Left Creator Mini Profile */}
          <button
            type="button"
            onClick={() => setActiveStory(HIGHLIGHTS[0])}
            className="w-full flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-white/5 transition-colors mb-6 text-left cursor-pointer"
          >
            <img
              src={OWNER.avatarUrl}
              alt="WebCraftix"
              className="w-9 h-9 rounded-full object-cover ring-1 ring-white/15"
            />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">WebCraftix</p>
              <p className="text-[11px] text-white/45 truncate">@webcraftix</p>
            </div>
          </button>

          {/* Vertical Nav Links */}
          <nav className="space-y-1" aria-label="Social feed navigation">
            <button
              type="button"
              onClick={() => {
                setActiveTab('feed');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                activeTab === 'feed'
                  ? 'bg-[#161618] text-white'
                  : 'text-white/55 hover:text-white hover:bg-white/5'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>{c.navFeed}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('reels')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                activeTab === 'reels'
                  ? 'bg-[#161618] text-white'
                  : 'text-white/55 hover:text-white hover:bg-white/5'
              }`}
            >
              <Film className="w-4 h-4" />
              <span>{c.navReels}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('about')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                activeTab === 'about'
                  ? 'bg-[#161618] text-white'
                  : 'text-white/55 hover:text-white hover:bg-white/5'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>{c.navAbout}</span>
            </button>

            <a
              href={WEBCRAFTIX_IG}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium text-white/55 hover:text-white hover:bg-white/5 transition-colors"
            >
              <span className="inline-flex items-center gap-3">
                <Grid3X3 className="w-4 h-4" />
                <span>Instagram</span>
              </span>
              <ExternalLink className="w-3 h-3 opacity-50" />
            </a>

            <Link
              href={homeHref}
              onClick={skipHomeIntro}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium text-white/55 hover:text-white hover:bg-white/5 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{c.portfolio}</span>
            </Link>
          </nav>
        </div>

        {/* Bottom-Left Sticky CTA Card (Exact Framer Social Feed Style) */}
        <div className="space-y-3">
          <div className="px-1">
            <LanguageSwitcher onLightSurface={false} />
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#101012] p-3.5 space-y-3">
            <div className="flex items-center gap-2 text-[11px] font-medium text-white/85">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span>{c.statusBadge}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex -space-x-2">
                {MINI_AVATARS.map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt=""
                    className="w-6 h-6 rounded-full object-cover ring-2 ring-[#101012]"
                  />
                ))}
              </div>
              <span className="text-[11px] text-white/55">{c.sidebarMeta}</span>
            </div>

            <a
              href={WEBCRAFTIX_TG}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-9 rounded-full bg-[#246BFD] hover:bg-[#1a5be0] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-[0_6px_20px_rgba(36,107,253,0.35)]"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{c.joinCommunity}</span>
            </a>
          </div>
        </div>
      </aside>

      {/* ── MOBILE TOP BAR ───────────────────────────────────────────────── */}
      <header className="md:hidden sticky top-0 z-40 h-14 px-4 border-b border-white/10 bg-[#070708]/95 backdrop-blur-md flex items-center justify-between">
        <Link
          href={homeHref}
          onClick={skipHomeIntro}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-white/80 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{c.portfolio}</span>
        </Link>

        <span className="text-xs font-semibold text-white">WebCraftix</span>

        <div className="scale-90 origin-right">
          <LanguageSwitcher onLightSurface={false} />
        </div>
      </header>

      {/* ── MAIN SOCIAL FEED CANVAS ──────────────────────────────────────── */}
      <main className="flex-1 md:ml-[236px] pb-24 md:pb-16">
        <div className="max-w-[920px] mx-auto px-4 sm:px-8 pt-5 sm:pt-7">
          {/* 1. COVER BANNER + OVERLAPPING ROUNDED-SQUARE AVATAR */}
          <div className="relative">
            <div className="w-full aspect-[16/9] sm:aspect-[2.15/1] rounded-2xl overflow-hidden border border-white/10 bg-[#0e0f12] shadow-2xl">
              <img
                src={assetPath('/images/community/webcraftix-hero.jpg')}
                alt="WebCraftix — Instagram & Telegram"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Overlapping Rounded-Square Avatar + Status Pill (Exact Framer Social Feed) */}
            <div className="flex flex-wrap items-end justify-between gap-4 px-2 sm:px-5 -mt-12 sm:-mt-14 relative z-10">
              <button
                type="button"
                onClick={() => setActiveStory(HIGHLIGHTS[0])}
                className="group relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-4 border-[#070708] bg-[#121215] shadow-xl cursor-pointer"
              >
                <img
                  src={OWNER.avatarUrl}
                  alt="WebCraftix"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-1.5 inset-x-1.5 py-0.5 rounded-md bg-black/75 backdrop-blur-md text-[9px] font-medium text-white flex items-center justify-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Active</span>
                </span>
              </button>

              {/* Right Action Pills */}
              <div className="flex flex-wrap items-center gap-2 pb-1">
                <a
                  href={WEBCRAFTIX_TG}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 px-4 rounded-full bg-[#246BFD] hover:bg-[#1a5be0] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors shadow-[0_6px_20px_rgba(36,107,253,0.35)]"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{c.joinCommunity}</span>
                </a>
                <a
                  href={WEBCRAFTIX_IG}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 px-4 rounded-full bg-[#18181B] hover:bg-[#232327] border border-white/10 text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>{c.instagramBtn}</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
                <a
                  href={WEBCRAFTIX_CONTACT}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 px-4 rounded-full bg-[#18181B] hover:bg-[#232327] border border-white/10 text-white text-xs font-medium inline-flex items-center transition-colors"
                >
                  {c.contactBtn}
                </a>
              </div>
            </div>
          </div>

          {/* 2. PROFILE IDENTITY & 2x2 METADATA GRID (Exact Framer Social Feed) */}
          <section className="mt-5 px-2 sm:px-5">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                WebCraftix
              </h1>
              <BadgeCheck className="w-5 h-5 text-[#246BFD] fill-[#246BFD] stroke-[#070708]" />
            </div>
            <p className="text-xs text-white/45 mt-0.5">@webcraftix</p>

            <p className="text-sm text-white/85 leading-relaxed mt-3 max-w-2xl">
              {c.bioLine}
            </p>

            {/* 2x2 Metadata Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-8 mt-4 text-xs text-white/65 max-w-2xl">
              <div className="flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-white/40 shrink-0" />
                <span>{c.metaLeft1}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-white/40 shrink-0" />
                <span>{c.metaRight1}</span>
              </div>
              <div className="flex items-center gap-2">
                <Code2 className="w-3.5 h-3.5 text-white/40 shrink-0" />
                <span>{c.metaLeft2}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-white/40 shrink-0" />
                <a
                  href={WEBCRAFTIX_CONTACT}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {c.metaRight2}
                </a>
              </div>
            </div>

            {/* Stats + Overlapping Avatars Social Proof */}
            <div className="flex flex-wrap items-center gap-5 mt-5 text-xs">
              <span>
                <strong className="text-white font-semibold">13</strong>{' '}
                <span className="text-white/50">{c.postsLabel}</span>
              </span>
              <span>
                <strong className="text-white font-semibold">122</strong>{' '}
                <span className="text-white/50">{c.followersLabel}</span>
              </span>
              <span>
                <strong className="text-white font-semibold">70</strong>{' '}
                <span className="text-white/50">{c.followingLabel}</span>
              </span>
            </div>

            <div className="flex items-center gap-3 mt-4">
              <div className="flex -space-x-2">
                {MINI_AVATARS.map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt=""
                    className="w-6 h-6 rounded-full object-cover ring-2 ring-[#070708]"
                  />
                ))}
                <span className="w-6 h-6 rounded-full bg-[#18181B] ring-2 ring-[#070708] text-[9px] font-bold text-white/80 flex items-center justify-center">
                  +99
                </span>
              </div>
              <span className="text-xs text-white/55">{c.socialProof}</span>
            </div>
          </section>

          {/* 3. STORY HIGHLIGHTS */}
          <section
            aria-label="Story Highlights"
            className="flex items-center gap-4 sm:gap-6 overflow-x-auto px-2 sm:px-5 py-6 no-scrollbar"
          >
            {HIGHLIGHTS.map((hl) => (
              <button
                key={hl.id}
                type="button"
                onClick={() => setActiveStory(hl)}
                className="group flex flex-col items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <div className="p-[2px] rounded-full bg-white/15 group-hover:bg-gradient-to-tr group-hover:from-[#f09433] group-hover:via-[#dc2743] group-hover:to-[#bc1888] transition-all">
                  <div className="p-[2px] rounded-full bg-[#070708]">
                    <img
                      src={hl.cover}
                      alt={hl.label}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                  </div>
                </div>
                <span className="text-[11px] text-white/75 max-w-[68px] truncate">
                  {hl.label}
                </span>
              </button>
            ))}
          </section>

          {/* 4. FRAMER CHAPTER / TAB BAR (Matches the bottom bar in the reference) */}
          <div className="mx-2 sm:mx-5 rounded-2xl border border-white/10 bg-[#101012] px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 sm:gap-2">
              {(
                [
                  { id: 'feed', label: c.navFeed },
                  { id: 'reels', label: c.navReels },
                  { id: 'about', label: c.navAbout },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-white/10 text-white'
                        : 'text-white/50 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <a
              href={WEBCRAFTIX_TG}
              target="_blank"
              rel="noopener noreferrer"
              className="h-8 px-4 rounded-full bg-[#246BFD] hover:bg-[#1a5be0] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <span>{c.joinCommunity}</span>
            </a>
          </div>

          {/* 5. CONTENT AREA */}
          <div className="px-2 sm:px-5 pt-6">
            {/* ABOUT WEBCRAFTIX SECTION (Shown at top of Feed & in About tab) */}
            {(activeTab === 'feed' || activeTab === 'about') && (
              <section className="rounded-2xl border border-white/10 bg-[#0d0d0f] p-5 sm:p-6 mb-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#246BFD]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{c.aboutTitle}</span>
                  </div>
                  <a
                    href={WEBCRAFTIX_TG}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#246BFD] hover:underline inline-flex items-center gap-1"
                  >
                    <span>@webcraftix</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <p className="text-sm text-white/75 leading-relaxed mt-3">
                  {c.aboutBody}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-white/45 mr-1">{c.whoForTitle}</span>
                  {c.whoForTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-[11px] bg-white/5 border border-white/10 text-white/85"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {activeTab === 'about' && (
                  <>
                    <p className="text-xs font-mono uppercase tracking-widest text-white/45 mt-6 mb-3">
                      {c.servicesTitle}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {c.servicesList.map((srv, i) => {
                        const icons = [Globe, Layers, Zap, Code2];
                        const Icon = icons[i % icons.length];
                        return (
                          <div
                            key={srv}
                            className="rounded-xl border border-white/10 bg-[#121215] p-3.5 flex items-center gap-3 text-xs sm:text-sm text-white/90"
                          >
                            <Icon className="w-4 h-4 text-[#246BFD] shrink-0" />
                            <span>{srv}</span>
                          </div>
                        );
                      })}
                    </div>
                  </>
                )}

                {/* Linktree-style Links inside About/Feed */}
                <div className="mt-6 pt-5 border-t border-white/10">
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/45 mb-2.5">
                    {c.linksTitle}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {c.links.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group rounded-xl border border-white/10 bg-[#121215] hover:border-[#246BFD]/60 p-3 flex items-center justify-between gap-2 transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-white truncate">{item.label}</p>
                          <p className="text-[11px] text-white/45 truncate mt-0.5">{item.sub}</p>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-white/40 group-hover:text-white shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* INSTAGRAM FEED / REELS GRID */}
            {activeTab !== 'about' && (
              <section className="grid grid-cols-3 gap-1.5 sm:gap-2">
                {visiblePosts.map((post) => {
                  const isLiked = Boolean(likedIds[post.id]);
                  const likeCount = post.likes + (isLiked ? 1 : 0);
                  return (
                    <button
                      key={post.id}
                      type="button"
                      onClick={() => setActivePost(post)}
                      className={`group relative rounded-xl overflow-hidden bg-[#121215] border border-white/5 cursor-pointer ${
                        activeTab === 'reels' ? 'aspect-[9/16]' : 'aspect-square'
                      }`}
                    >
                      <img
                        src={post.image}
                        alt={post.caption[lang] ?? post.caption.en}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                      {post.isReel && (
                        <div className="absolute top-2.5 right-2.5 z-10 text-white drop-shadow">
                          <Play className="w-4 h-4 fill-white" />
                        </div>
                      )}

                      {activeTab === 'reels' && post.views && (
                        <div className="absolute bottom-2.5 left-2.5 z-10 flex items-center gap-1 text-xs font-semibold text-white drop-shadow">
                          <Play className="w-3.5 h-3.5 fill-white" />
                          <span>{post.views}</span>
                        </div>
                      )}

                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute inset-0 bg-black/55 flex items-center justify-center gap-5 text-white font-bold text-sm">
                        <span className="inline-flex items-center gap-1.5">
                          <Heart className="w-4 h-4 fill-white" />
                          {likeCount}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MessageCircle className="w-4 h-4 fill-white" />
                          {post.comments.length}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </section>
            )}
          </div>
        </div>
      </main>

      {/* ── MOBILE BOTTOM NAV BAR ────────────────────────────────────────── */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 border-t border-white/10 bg-[#070708]/95 backdrop-blur-md flex items-center justify-around"
      >
        <button
          type="button"
          onClick={() => setActiveTab('feed')}
          aria-label="Feed"
          className={`p-2 cursor-pointer ${
            activeTab === 'feed' ? 'text-white' : 'text-white/45'
          }`}
        >
          <Home className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('reels')}
          aria-label="Reels"
          className={`p-2 cursor-pointer ${
            activeTab === 'reels' ? 'text-white' : 'text-white/45'
          }`}
        >
          <Film className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('about')}
          aria-label="About"
          className={`p-2 cursor-pointer ${
            activeTab === 'about' ? 'text-white' : 'text-white/45'
          }`}
        >
          <Users className="w-5 h-5" />
        </button>
        <a
          href={WEBCRAFTIX_TG}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Join Community"
          className="px-3.5 py-1.5 rounded-full bg-[#246BFD] text-white text-[11px] font-semibold inline-flex items-center gap-1"
        >
          <Send className="w-3 h-3" />
          <span>Join</span>
        </a>
      </nav>

      {/* Interactive Story & Post Modals */}
      <InstaStoryModal
        highlight={activeStory}
        lang={lang}
        onClose={() => setActiveStory(null)}
      />
      <InstaPostModal
        post={activePost}
        lang={lang}
        liked={activePost ? Boolean(likedIds[activePost.id]) : false}
        saved={activePost ? Boolean(savedIds[activePost.id]) : false}
        onToggleLike={toggleLike}
        onToggleSave={toggleSave}
        onClose={() => setActivePost(null)}
      />
    </div>
  );
}

export function CommunityClient({ initialLang = 'en' }: { initialLang?: AkobirLang }) {
  return (
    <AkobirLangProvider initialLang={initialLang}>
      <LiquidGlassFilter />
      <CommunityContent />
      <VibePlayer />
    </AkobirLangProvider>
  );
}
