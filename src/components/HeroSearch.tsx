import { FormEvent, useEffect, useRef, useState } from 'react';
import { Search, ChevronDown, Volume2, VolumeX, Pause, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { PropertyCategory, DealType } from '../data/properties';
import { TOSS_BUTTON_SPRING, TOSS_BUTTON_TAP } from '../lib/motionPresets';

interface HeroSearchProps {
  selectedCategory: PropertyCategory;
  selectedDealType: DealType;
  keyword: string;
  onCategoryChange: (category: PropertyCategory) => void;
  onDealTypeChange: (dealType: DealType) => void;
  onKeywordChange: (keyword: string) => void;
  onSearchSubmit: () => void;
}

const PROPERTY_CATEGORIES: PropertyCategory[] = ['전체', '아파트', '오피스텔', '상가·사무실'];
const DEAL_TYPES: DealType[] = ['전체', '매매', '전세', '월세'];
const QUICK_KEYWORDS = ['치평동', '상무역', '대로변 상권', '오피스 벨트', '역세권 복층'];
const HERO_VIDEO_SRC = '/assets/aistudio/gemini_generated_video_932eebf7_8bdd7c78.mp4';

export default function HeroSearch({
  selectedCategory,
  selectedDealType,
  keyword,
  onCategoryChange,
  onDealTypeChange,
  onKeywordChange,
  onSearchSubmit,
}: HeroSearchProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      video.pause();
      setIsPaused(true);
    }
  }, []);

  const handleToggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    if (!nextMuted && video.paused) {
      video.play().catch(() => {});
      setIsPaused(false);
    }
    setIsMuted(nextMuted);
  };

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPaused(false);
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  const handleQuickKeyword = (word: string) => {
    onKeywordChange(word);
    onCategoryChange('전체');
    onDealTypeChange('전체');
    setTimeout(() => {
      onSearchSubmit();
    }, 50);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0E1624] pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* Full-bleed Ambient Cityscape & AI Network Background Video */}
      <video
        ref={videoRef}
        src={HERO_VIDEO_SRC}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center scale-[1.02]"
      />

      {/* Measured Contrast Scrim — preserves glowing AI network & night city lights while ensuring crisp text contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A1222]/75 via-[#0E192E]/58 to-[#121C2B]/84"
      />

      {/* Subtle blue top-center glow harmonizing with Toss blue accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-[#3182F6]/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1140px] px-5 sm:px-6">
        <div className="mx-auto max-w-[760px] text-center">
          {/* Top badge */}
          <div className="inline-flex items-center rounded-full border border-white/20 bg-white/12 px-4 py-1.5 text-[13px] font-semibold text-[#D6E8FF] backdrop-blur-md">
            AI 기반 스마트 부동산 플랫폼
          </div>

          <h1 className="mt-6 text-[32px] font-bold leading-[1.26] tracking-[-0.03em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.35)] sm:text-[46px] md:text-[54px]">
            데이터로 검증하고
            <br />
            <span className="hero-gradient-text inline-block">
              AI로 연결하는 스마트 중개
            </span>
          </h1>

          <p className="mt-5 text-[16px] font-medium leading-[1.6] text-[#E2E8F0] sm:text-[19px]">
            복잡한 권리 분석부터 적정 시세까지, AI가 먼저 분석합니다.
          </p>
        </div>

        {/* Integrated Smart Search Bar — high-contrast Toss white capsule */}
        <form
          onSubmit={handleSubmit}
          aria-label="스마트 매물 검색"
          className="mx-auto mt-10 max-w-[960px] rounded-[24px] sm:rounded-[28px] bg-white/96 p-3 sm:p-3.5 shadow-[0_20px_52px_rgba(0,0,0,0.32)] backdrop-blur-md"
        >
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-[160px_140px_1fr_auto] md:items-center md:gap-2">
            {/* Property Type Select */}
            <div className="relative">
              <label htmlFor="hero-property-type" className="sr-only">
                매물 유형 선택
              </label>
              <select
                id="hero-property-type"
                value={selectedCategory}
                onChange={(e) => onCategoryChange(e.target.value as PropertyCategory)}
                className="h-[52px] w-full appearance-none rounded-[16px] bg-[#F2F4F6] pl-4 pr-9 text-[15px] font-semibold text-[#191F28] transition-colors hover:bg-[#E8ECEF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3182F6] cursor-pointer"
              >
                {PROPERTY_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category === '전체' ? '매물 전체' : category}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7684]"
              />
            </div>

            {/* Deal Type Select */}
            <div className="relative">
              <label htmlFor="hero-deal-type" className="sr-only">
                거래 유형 선택
              </label>
              <select
                id="hero-deal-type"
                value={selectedDealType}
                onChange={(e) => onDealTypeChange(e.target.value as DealType)}
                className="h-[52px] w-full appearance-none rounded-[16px] bg-[#F2F4F6] pl-4 pr-9 text-[15px] font-semibold text-[#191F28] transition-colors hover:bg-[#E8ECEF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3182F6] cursor-pointer"
              >
                {DEAL_TYPES.map((deal) => (
                  <option key={deal} value={deal}>
                    {deal === '전체' ? '거래 전체' : deal}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7684]"
              />
            </div>

            {/* Keyword Input */}
            <div className="relative flex items-center">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-4 h-[18px] w-[18px] text-[#8B95A1]"
              />
              <label htmlFor="hero-keyword" className="sr-only">
                검색 키워드 입력
              </label>
              <input
                id="hero-keyword"
                type="text"
                value={keyword}
                onChange={(e) => onKeywordChange(e.target.value)}
                placeholder="치평동, 상무역, 오피스, 학세권 등 관심 권역·키워드를 입력하세요"
                className="h-[52px] w-full rounded-[16px] bg-[#F2F4F6] pl-11 pr-4 text-[15px] font-medium text-[#191F28] placeholder:text-[#8B95A1] transition-colors hover:bg-[#E8ECEF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3182F6]"
              />
            </div>

            {/* Primary Search Button */}
            <motion.button
              type="submit"
              whileTap={TOSS_BUTTON_TAP}
              transition={TOSS_BUTTON_SPRING}
              className="h-[52px] rounded-[16px] bg-[#3182F6] px-7 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-[#1B64DA] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3182F6] focus-visible:ring-offset-2"
            >
              AI 리포트 찾기
            </motion.button>
          </div>
        </form>

        {/* Quiet Quick-Filter Links + Discreet Video Audio/Playback Controls */}
        <div className="mx-auto mt-6 flex max-w-[960px] flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[13px] text-white/80 sm:justify-start">
            <span className="font-medium text-white/55">자주 찾는 검색</span>
            {QUICK_KEYWORDS.map((word) => (
              <motion.button
                key={word}
                type="button"
                whileTap={TOSS_BUTTON_TAP}
                transition={TOSS_BUTTON_SPRING}
                onClick={() => handleQuickKeyword(word)}
                className="font-medium text-white/85 hover:text-[#90C2FF] transition-colors cursor-pointer underline-offset-4 hover:underline"
              >
                #{word}
              </motion.button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <motion.button
              type="button"
              whileTap={TOSS_BUTTON_TAP}
              transition={TOSS_BUTTON_SPRING}
              onClick={handleToggleMute}
              aria-label={isMuted ? '배경 영상 음성 켜기' : '배경 영상 음소거'}
              className="inline-flex items-center gap-1.5 rounded-[10px] border border-white/15 bg-black/30 px-3 py-1.5 text-[12px] font-medium text-white/85 backdrop-blur-md transition-colors hover:bg-black/45 hover:text-white cursor-pointer whitespace-nowrap"
            >
              {isMuted ? (
                <>
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  음성 켜기
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-[#64A8FF]" aria-hidden="true" />
                  음소거
                </>
              )}
            </motion.button>

            <motion.button
              type="button"
              whileTap={TOSS_BUTTON_TAP}
              transition={TOSS_BUTTON_SPRING}
              onClick={handleTogglePlay}
              aria-label={isPaused ? '배경 영상 재생' : '배경 영상 일시정지'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] border border-white/15 bg-black/30 text-white/85 backdrop-blur-md transition-colors hover:bg-black/45 hover:text-white cursor-pointer"
            >
              {isPaused ? (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
