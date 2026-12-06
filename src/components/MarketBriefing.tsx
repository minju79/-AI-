import { useState, useEffect } from 'react';
import {
  TrendingUp,
  TrendingDown,
  ChevronRight,
  X,
  BarChart3,
  Radar,
  MapPinned,
  Newspaper,
  ArrowUpRight,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MARKET_BRIEFING_CARDS, MarketBriefingCardData } from '../data/properties';
import {
  TOSS_SPRING,
  TOSS_BUTTON_SPRING,
  TOSS_CARD_HOVER,
  TOSS_CARD_TAP,
  TOSS_BUTTON_TAP,
} from '../lib/motionPresets';

export default function MarketBriefing() {
  const [activeReport, setActiveReport] = useState<MarketBriefingCardData | null>(null);

  useEffect(() => {
    if (!activeReport) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveReport(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeReport]);

  const renderIcon = (type: MarketBriefingCardData['iconType']) => {
    switch (type) {
      case 'valuation':
        return (
          <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#E8F3FF] text-[#3182F6]">
            <BarChart3 className="h-5 w-5" />
          </div>
        );
      case 'curation':
        return (
          <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#FFF0F0] text-[#F04452]">
            <Radar className="h-5 w-5" />
          </div>
        );
      case 'location':
        return (
          <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#EDF8F2] text-[#05A660]">
            <MapPinned className="h-5 w-5" />
          </div>
        );
    }
  };

  return (
    <section id="market-briefing" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-[14px] font-semibold text-[#3182F6]">AI 시세·데이터 리포트</p>
            <h2 className="mt-1.5 text-[26px] font-bold leading-[1.3] text-[#191F28] sm:text-[32px]">
              숫자로 읽는 오늘의 시장 브리핑
            </h2>
          </div>
          <p className="text-[14px] text-[#8B95A1]">
            광주 서구 치평동·상무지구 실거래 기준 · 매일 업데이트
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {MARKET_BRIEFING_CARDS.map((card) => {
            const isRed = card.trendColor === 'red';
            return (
              <motion.button
                key={card.id}
                type="button"
                whileHover={TOSS_CARD_HOVER}
                whileTap={TOSS_CARD_TAP}
                transition={TOSS_SPRING}
                onClick={() => setActiveReport(card)}
                className="toss-card toss-card-interactive group flex flex-col justify-between p-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3182F6]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    {renderIcon(card.iconType)}
                    <span
                      className={`inline-flex items-center gap-1 rounded-[10px] px-2.5 py-1 text-[12px] font-semibold tabular-nums ${
                        isRed
                          ? 'bg-[#FFEEF0] text-[#E12D39]'
                          : 'bg-[#E8F3FF] text-[#1B64DA]'
                      }`}
                    >
                      {card.trendDirection === 'up' ? (
                        <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <TrendingDown className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {card.trendLabel}
                    </span>
                  </div>

                  <h3 className="mt-5 text-[18px] font-bold text-[#191F28]">{card.title}</h3>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[#4E5968] tabular-nums">
                    {card.subtitle}
                  </p>
                </div>

                <div className="mt-6 flex items-end justify-between border-t border-[#F2F4F6] pt-4">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[28px] font-bold tracking-[-0.03em] text-[#191F28] tabular-nums">
                      {card.metricValue}
                    </span>
                    <span className="text-[14px] font-semibold text-[#6B7684] tabular-nums">
                      {card.metricUnit}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-0.5 text-[13px] font-semibold text-[#8B95A1] transition-colors group-hover:text-[#3182F6]">
                    상세 보기
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* High-Contrast Toss Dark Spotlight Card: Gwangju Development News */}
        <motion.a
          href="https://maemul-app.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={TOSS_CARD_HOVER}
          whileTap={TOSS_CARD_TAP}
          transition={TOSS_SPRING}
          className="group relative mt-6 block overflow-hidden rounded-[24px] sm:rounded-[28px] bg-[#191F28] p-6 sm:p-8 lg:p-9 text-white shadow-[0_14px_38px_rgba(25,31,40,0.16)] transition-shadow duration-200 hover:shadow-[0_20px_48px_rgba(25,31,40,0.24)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3182F6] focus-visible:ring-offset-2"
        >
          {/* Subtle ambient Toss blue radial light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#3182F6]/25 blur-3xl transition-opacity duration-300 group-hover:opacity-100 opacity-80"
          />

          <div className="relative z-10 grid grid-cols-1 gap-7 lg:grid-cols-[1.15fr_1fr] lg:items-center">
            {/* Left: Main Headline & Primary CTA */}
            <div>
              <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#64A8FF]">
                <Newspaper className="h-4 w-4" aria-hidden="true" />
                <span>모든AI부동산 · NADOOAI 광주 개발·제도 정리</span>
              </div>

              <h3 className="mt-3 text-[24px] font-bold leading-[1.3] tracking-[-0.025em] text-white sm:text-[28px]">
                광주 개발소식,
                <br className="sm:hidden" /> 필요한 변화만 한눈에
              </h3>

              <p className="mt-3 max-w-[500px] text-[14px] leading-[1.65] text-[#B0B8C1] sm:text-[15px]">
                군공항 이전·반도체 특화단지·도시철도 2호선 등 광주 핵심 개발 호재부터
                부동산 제도 변화와 소상공인 지원 정보까지 한곳에 정리했습니다.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-[14px] bg-[#3182F6] px-5 py-3 text-[15px] font-semibold text-white shadow-[0_6px_20px_rgba(49,130,246,0.35)] transition-colors group-hover:bg-[#4593FC] whitespace-nowrap">
                  광주 개발소식 보러가기
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span className="text-[13px] font-medium text-[#8B95A1]">
                  실시간 업데이트 · 새 창 열림
                </span>
              </div>
            </div>

            {/* Right: 3 Structured Preview Items */}
            <div className="space-y-2.5">
              {[
                {
                  num: '01',
                  title: '지역의 변화',
                  detail: '군공항 이전 2027 · 반도체 특화단지 · 도시철도 2호선',
                  tag: 'SOC · 개발',
                },
                {
                  num: '02',
                  title: '확인할 제도',
                  detail: '토지거래허가 실거주 · 자금조달계획서 핵심 체크',
                  tag: '허가 · 세무',
                },
                {
                  num: '03',
                  title: '생활·사업 실무',
                  detail: '소상공인 지원 정책 · 실전 AI 활용 인사이트',
                  tag: 'NADOOAI',
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className="flex items-center justify-between gap-3 rounded-[16px] bg-white/[0.06] px-4 py-3.5 transition-colors group-hover:bg-white/[0.09]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[#3182F6]/20 text-[13px] font-bold text-[#64A8FF] tabular-nums">
                      {item.num}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[14px] font-bold text-white">{item.title}</p>
                      <p className="mt-0.5 truncate text-[12.5px] text-[#B0B8C1] tabular-nums">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-[11.5px] font-medium text-[#8B95A1] whitespace-nowrap">
                    {item.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.a>
      </div>

      {/* Toss-style Market Briefing Detail Modal */}
      <AnimatePresence>
        {activeReport && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="briefing-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setActiveReport(null)}
              className="fixed inset-0 bg-[#191F28]/45 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ opacity: 0, y: 36, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-[520px] rounded-t-[28px] sm:rounded-[28px] bg-white p-6 sm:p-7 shadow-[0_24px_60px_rgba(25,31,40,0.18)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[13px] font-semibold text-[#3182F6]">
                    {activeReport.title}
                  </span>
                  <h3
                    id="briefing-modal-title"
                    className="mt-1 text-[21px] font-bold leading-[1.35] text-[#191F28]"
                  >
                    {activeReport.detailHeadline}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveReport(null)}
                  aria-label="브리핑 닫기"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2F4F6] text-[#4E5968] hover:bg-[#E5E8EB] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 space-y-3">
                {activeReport.detailPoints.map((point) => (
                  <div
                    key={point.label}
                    className="rounded-[16px] bg-[#F9FAFB] px-4 py-3.5"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[13px] font-medium text-[#6B7684]">{point.label}</span>
                      <span className="text-[15px] font-bold text-[#191F28] tabular-nums">
                        {point.value}
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] text-[#4E5968]">{point.note}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-[16px] bg-[#E8F3FF] px-4 py-3.5 text-[13px] leading-[1.55] font-medium text-[#1B64DA]">
                {activeReport.summaryNote}
              </div>

              <motion.button
                type="button"
                whileTap={TOSS_BUTTON_TAP}
                transition={TOSS_BUTTON_SPRING}
                onClick={() => setActiveReport(null)}
                className="mt-5 h-[50px] w-full rounded-[14px] bg-[#3182F6] text-[15px] font-semibold text-white hover:bg-[#1B64DA] transition-colors cursor-pointer"
              >
                확인
              </motion.button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
