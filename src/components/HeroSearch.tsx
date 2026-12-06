import { FormEvent } from 'react';
import { Search, ChevronDown } from 'lucide-react';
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

export default function HeroSearch({
  selectedCategory,
  selectedDealType,
  keyword,
  onCategoryChange,
  onDealTypeChange,
  onKeywordChange,
  onSearchSubmit,
}: HeroSearchProps) {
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
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#F6FAFF] to-[#EEF5FF] pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Subtle ambient light radial accents — clean fintech atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[#3182F6]/[0.06] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1140px] px-5 sm:px-6">
        <div className="mx-auto max-w-[760px] text-center">
          {/* Top badge explicitly requested in brief */}
          <div className="inline-flex items-center rounded-full bg-[#E8F3FF] px-4 py-1.5 text-[13px] font-semibold text-[#1B64DA]">
            AI 기반 스마트 부동산 플랫폼
          </div>

          <h1 className="mt-6 text-[32px] font-bold leading-[1.26] tracking-[-0.03em] text-[#191F28] sm:text-[46px] md:text-[54px]">
            데이터로 검증하고
            <br />
            AI로 연결하는 스마트 중개
          </h1>

          <p className="mt-5 text-[16px] font-medium leading-[1.6] text-[#4E5968] sm:text-[19px]">
            복잡한 권리 분석부터 적정 시세까지, AI가 먼저 분석합니다.
          </p>
        </div>

        {/* Integrated Smart Search Bar — rounded white capsule */}
        <form
          onSubmit={handleSubmit}
          aria-label="스마트 매물 검색"
          className="mx-auto mt-10 max-w-[960px] rounded-[24px] sm:rounded-[28px] bg-white p-3 sm:p-3.5 shadow-[0_8px_36px_rgba(25,31,40,0.07)]"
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
                className="h-[52px] w-full appearance-none rounded-[16px] bg-[#F9FAFB] pl-4 pr-9 text-[15px] font-semibold text-[#191F28] transition-colors hover:bg-[#F2F4F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3182F6] cursor-pointer"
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
                className="h-[52px] w-full appearance-none rounded-[16px] bg-[#F9FAFB] pl-4 pr-9 text-[15px] font-semibold text-[#191F28] transition-colors hover:bg-[#F2F4F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3182F6] cursor-pointer"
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
                className="h-[52px] w-full rounded-[16px] bg-[#F9FAFB] pl-11 pr-4 text-[15px] font-medium text-[#191F28] placeholder:text-[#8B95A1] transition-colors hover:bg-[#F2F4F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3182F6]"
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

        {/* Quiet Quick-Filter Links */}
        <div className="mx-auto mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[13px] text-[#6B7684]">
          <span className="font-medium text-[#8B95A1]">자주 찾는 검색</span>
          {QUICK_KEYWORDS.map((word) => (
            <motion.button
              key={word}
              type="button"
              whileTap={TOSS_BUTTON_TAP}
              transition={TOSS_BUTTON_SPRING}
              onClick={() => handleQuickKeyword(word)}
              className="font-medium text-[#4E5968] hover:text-[#3182F6] transition-colors cursor-pointer underline-offset-4 hover:underline"
            >
              #{word}
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
