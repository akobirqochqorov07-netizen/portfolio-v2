'use client';

import React, { useState } from 'react';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { FadeIn } from '@/components/jack/FadeIn';
import { useAkobirLang, type AkobirLang } from '@/context/AkobirLangContext';
import { ProcessStepper, type ProcessStep } from '@/components/ui/process-stepper-line-art';
import { LiquidMetalButton } from '@/components/ui/liquid-metal-button';

const VIBE_CODING_COPY: Record<
  AkobirLang,
  { heading: string; headingMuted: string; steps: ProcessStep[] }
> = {
  en: {
    heading: '5 Vibe Coding steps',
    headingMuted: 'from raw idea to live product',
    steps: [
      {
        title: 'Brief & BPMN logic',
        description:
          'We align on the business goal, map user flows and edge cases, and lock a crystal-clear PRD before coding.',
      },
      {
        title: 'UI & motion direction',
        description:
          'Before building, we set typography, color tokens, and the interaction language so every screen feels intentional.',
      },
      {
        title: 'Vibe coding prototype',
        description:
          'Using AI-accelerated engineering in Next.js & TypeScript, your core flows become a working prototype within days.',
      },
      {
        title: 'Production build',
        description:
          'The approved prototype evolves into clean, responsive production code with 60fps motion and handled edge states.',
      },
      {
        title: 'Audit & launch',
        description:
          'We test every viewport, interaction, and speed metric, then deploy cleanly to production.',
      },
    ],
  },
  uz: {
    heading: 'Vibe Coding · 5 qadam',
    headingMuted: 'g‘oyadan jonli mahsulotgacha',
    steps: [
      {
        title: 'Brief va BPMN mantiq',
        description:
          'Birinchi suhbatda biznes maqsadini kelishamiz, barcha oqimlar va chekka holatlarni aniq PRD ga tushiramiz.',
      },
      {
        title: 'Dizayn va motion yo‘nalish',
        description:
          'Kod yozishdan oldin tipografika, rang tokenlari va animatsiya uslubini belgilab olamiz.',
      },
      {
        title: 'Vibe coding prototip',
        description:
          'Next.js va TypeScript’da AI tezlashtirilgan muhandislik bilan asosiy ekranlar bir necha kunda jonli prototipga aylanadi.',
      },
      {
        title: 'Production yig‘ish',
        description:
          'Tasdiqlangan prototip barcha qurilmalarga mos, 60fps animatsiyali va xatosiz to‘liq mahsulotga aylanadi.',
      },
      {
        title: 'Tekshiruv va launch',
        description:
          'Har bir ekran, holat va tezlik ko‘rsatkichini tekshirib, loyihani jonli ishga tushiramiz.',
      },
    ],
  },
  ru: {
    heading: '5 шагов Vibe Coding',
    headingMuted: 'от идеи до живого запуска',
    steps: [
      {
        title: 'Бриф и BPMN-логика',
        description:
          'На первом созвоне фиксируем бизнес-цель, пользовательские сценарии и граничные случаи в чётком PRD.',
      },
      {
        title: 'UI и моушн-система',
        description:
          'До написания кода определяем типографику, токены цветов и характер анимаций.',
      },
      {
        title: 'Vibe coding прототип',
        description:
          'С помощью AI-ускоренной разработки на Next.js и TypeScript ключевые потоки оживают за считанные дни.',
      },
      {
        title: 'Продакшн-сборка',
        description:
          'Одобренный прототип превращается в чистый адаптивный продукт с плавностью 60fps и обработкой всех ошибок.',
      },
      {
        title: 'Тесты и запуск',
        description:
          'Проверяем каждый экран, состояние и скорость загрузки, после чего выводим продукт в продакшн.',
      },
    ],
  },
};

export function UniversalServices({
  onInquire,
}: {
  onInquire: (serviceName: string) => void;
}) {
  const { t, lang } = useAkobirLang();
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const vibeProcess = VIBE_CODING_COPY[lang] ?? VIBE_CODING_COPY.en;

  return (
    <section
      id="services"
      className="bg-[#FFFFFF] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <p
          data-lw="word"
          className="text-center text-[11px] uppercase tracking-[0.28em] text-[#0C0C0C]/50 mb-3"
        >
          {t.services.eyebrow}
        </p>
        <h2
          data-lw="char"
          className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-14 sm:mb-20"
          style={{ fontSize: 'clamp(3rem, 11vw, 150px)' }}
        >
          {t.services.heading}
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto flex flex-col gap-4">
        {t.servicesList.map((service, i) => {
          const isOpen = openIdx === i;
          return (
            <FadeIn key={service.num} delay={i * 0.08} y={24}>
              <div
                className={`rounded-[32px] sm:rounded-[44px] border transition-colors duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-[#0C0C0C] text-white border-[#0C0C0C]'
                    : 'bg-[#FAFAFA] text-[#0C0C0C] border-black/15 hover:border-black/40'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 sm:px-10 py-6 sm:py-8 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-5 sm:gap-10">
                    <span
                      className={`font-black leading-none shrink-0 ${
                        isOpen ? 'text-white' : 'text-[#0C0C0C]'
                      }`}
                      style={{ fontSize: 'clamp(2.2rem, 6vw, 72px)' }}
                    >
                      {service.num}
                    </span>
                    <div>
                      <h3
                        className="font-bold uppercase tracking-wide"
                        style={{ fontSize: 'clamp(1rem, 2.1vw, 1.85rem)' }}
                      >
                        {service.name}
                      </h3>
                      {!isOpen && (
                        <p className="text-xs sm:text-sm text-[#0C0C0C]/60 line-clamp-1 mt-1 font-light">
                          {service.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <span
                    className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? 'border-white/25 rotate-180 text-white'
                        : 'border-black/20 text-[#0C0C0C]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 sm:px-10 pb-8 pt-4 border-t border-white/10">
                    <p className="text-sm sm:text-base text-[#D7E2EA]/85 font-light leading-relaxed max-w-3xl">
                      {service.description}
                    </p>

                    {/* Clean 2-column editorial list (no pill clutter) */}
                    <div className="mt-6 pt-5 border-t border-white/10">
                      <p className="text-[10px] uppercase tracking-[0.24em] text-white/45 font-semibold mb-4">
                        {t.services.deliverables}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
                        {service.deliverables.map((item, idx) => (
                          <div
                            key={item}
                            className="flex items-center gap-3 py-1.5 border-b border-white/[0.08]"
                          >
                            <span className="text-[10px] font-mono text-[#C8FF00] font-bold">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="text-xs sm:text-sm text-white/90 font-normal">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.22em] text-white/40 block">
                          {t.services.examplesLabel}
                        </span>
                        <span className="text-xs sm:text-sm text-white/75 font-light mt-0.5 block">
                          {service.examples}
                        </span>
                      </div>

                      <LiquidMetalButton
                        label={t.services.inquire}
                        onClick={() => onInquire(service.name)}
                        icon={<ArrowUpRight className="w-4 h-4" />}
                        className="shrink-0 self-start sm:self-auto"
                      />
                    </div>
                  </div>
                )}
              </div>
            </FadeIn>
          );
        })}
      </div>

      {/* 5-Step Vibe Coding Process Stepper */}
      <div className="mt-16 sm:mt-24 -mx-5 sm:-mx-8 md:-mx-10">
        <ProcessStepper
          heading={vibeProcess.heading}
          headingMuted={vibeProcess.headingMuted}
          steps={vibeProcess.steps}
          stepLength={55}
          drawSpeed={1}
        />
      </div>
    </section>
  );
}
