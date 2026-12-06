import { useState } from 'react';
import { Building2, RotateCcw, Sparkles, Info } from 'lucide-react';
import { motion } from 'motion/react';
import {
  AreaReportItem,
  PropertyCategory,
  DealType,
  ReportBadgeType,
} from '../data/properties';
import {
  TOSS_SPRING,
  TOSS_BUTTON_SPRING,
  TOSS_CARD_HOVER,
  TOSS_CARD_TAP,
  TOSS_BUTTON_TAP,
} from '../lib/motionPresets';

interface ListingGridProps {
  reports: AreaReportItem[];
  totalCount: number;
  selectedCategory: PropertyCategory;
  selectedDealType: DealType;
  keyword: string;
  onCategoryChange: (category: PropertyCategory) => void;
  onResetFilters: () => void;
  onSelectReport: (report: AreaReportItem) => void;
}

const SEGMENT_TABS: PropertyCategory[] = ['전체', '아파트', '상가·사무실', '오피스텔'];

function getBadgeStyle(badge: ReportBadgeType): string {
  switch (badge) {
    case '시세 안정권':
    case '오피스 밀집':
      return 'bg-[#E8F3FF] text-[#1B64DA]';
    case '핵심 상권':
    case '전세 선호권':
      return 'bg-[#EDF8F2] text-[#058E52]';
    case '1~2인 인기':
    case '수익형 주목':
      return 'bg-[#F3EEFF] text-[#6B3DF5]';
  }
}

function AreaReportCard({
  report,
  onClick,
}: {
  report: AreaReportItem;
  onClick: () => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      whileHover={TOSS_CARD_HOVER}
      whileTap={TOSS_CARD_TAP}
      transition={TOSS_SPRING}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`${report.title} ${report.priceRangeDisplay} 시세·입지 분석 리포트 보기`}
      className="toss-card toss-card-interactive group flex flex-col overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3182F6]"
    >
      {/* 4:3 Image Thumbnail with Fallback */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E9EEF5]">
        {!imgError ? (
          <img
            src={report.imageUrl}
            alt={`${report.title} 권역 참고 이미지`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EAF2FF] to-[#F2F4F6] text-[#6B7684]">
            <Building2 className="h-9 w-9 text-[#3182F6]/60" />
            <span className="mt-2 text-[13px] font-medium">{report.title}</span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          {/* Soft badge + category/district metadata */}
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center rounded-[8px] px-2.5 py-1 text-[12px] font-semibold whitespace-nowrap shrink-0 ${getBadgeStyle(
                report.badge
              )}`}
            >
              {report.badge}
            </span>
            <span className="text-[12px] font-medium text-[#8B95A1] truncate">
              {report.category} · {report.district}
            </span>
          </div>

          {/* District Report Title */}
          <h3 className="mt-3 text-[18px] font-bold leading-[1.35] text-[#191F28] group-hover:text-[#3182F6] transition-colors">
            {report.title}
          </h3>

          {/* Prominent Market Price Range */}
          <p className="mt-2 text-[20px] font-bold tracking-[-0.025em] text-[#191F28] tabular-nums">
            <span className="mr-1.5 text-[15px] font-semibold text-[#3182F6]">
              {report.dealType} 시세
            </span>
            {report.priceRangeShort}
          </p>

          {/* Standard Basis line */}
          <p className="mt-2 text-[13px] font-medium text-[#6B7684] truncate tabular-nums">
            {report.standardBasis}
          </p>
        </div>

        {/* Bottom Light-Blue AI Summary Box */}
        <div className="mt-5 rounded-[14px] bg-[#E8F3FF] px-3.5 py-3">
          <div className="flex items-start gap-2">
            <Sparkles
              aria-hidden="true"
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3182F6]"
            />
            <p className="text-[13px] leading-[1.48] font-medium text-[#1B64DA] line-clamp-2 tabular-nums">
              <span className="font-bold">AI 시세 분석</span>{' '}
              <span className="text-[#2C5B9E]">{report.aiComment}</span>
            </p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function ListingGrid({
  reports,
  totalCount,
  selectedCategory,
  selectedDealType,
  keyword,
  onCategoryChange,
  onResetFilters,
  onSelectReport,
}: ListingGridProps) {
  const hasActiveFilter =
    selectedCategory !== '전체' || selectedDealType !== '전체' || keyword.trim() !== '';

  return (
    <section id="listings" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-6">
        {/* Section Heading + Toss Segmented Tabs */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-[14px] font-semibold text-[#3182F6]">AI 단지·상권 분석</p>
            <h2 className="mt-1.5 text-[26px] font-bold leading-[1.3] text-[#191F28] sm:text-[32px]">
              치평동·상무지구 AI 시세·입지 리포트
            </h2>
          </div>

          {/* Toss-style Segmented Control */}
          <div
            role="tablist"
            aria-label="유형별 리포트 필터"
            className="inline-flex w-full overflow-x-auto rounded-[16px] bg-[#E5E8EB]/80 p-1.5 md:w-auto"
          >
            {SEGMENT_TABS.map((tab) => {
              const isActive = selectedCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(tab)}
                  className={`relative flex-1 rounded-[12px] px-4 py-2.5 text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer md:flex-initial focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3182F6] ${
                    isActive ? 'text-[#191F28]' : 'text-[#6B7684] hover:text-[#333D4B]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeListingTab"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 rounded-[12px] bg-white shadow-[0_2px_8px_rgba(25,31,40,0.08)]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Filter Indicator Strip */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[14px] font-medium text-[#4E5968] tabular-nums">
            권역별 분석 리포트{' '}
            <span className="font-bold text-[#3182F6]">{reports.length}</span>건
            {hasActiveFilter && (
              <span className="ml-1.5 text-[#8B95A1]">
                (전체 {totalCount}개 권역 중 조건 일치)
              </span>
            )}
          </p>

          {hasActiveFilter && (
            <div className="flex flex-wrap items-center gap-2 text-[13px]">
              {selectedDealType !== '전체' && (
                <span className="text-[#4E5968]">거래: {selectedDealType}</span>
              )}
              {keyword.trim() !== '' && (
                <span className="text-[#4E5968]">
                  키워드: &ldquo;{keyword.trim()}&rdquo;
                </span>
              )}
              <motion.button
                type="button"
                whileTap={TOSS_BUTTON_TAP}
                transition={TOSS_BUTTON_SPRING}
                onClick={onResetFilters}
                className="inline-flex items-center gap-1 rounded-[10px] bg-white px-3 py-1.5 text-[13px] font-semibold text-[#4E5968] shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:text-[#3182F6] transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                필터 초기화
              </motion.button>
            </div>
          )}
        </div>

        {/* 3-Column Report Grid or Empty State */}
        {reports.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reports.map((report) => (
              <AreaReportCard
                key={report.id}
                report={report}
                onClick={() => onSelectReport(report)}
              />
            ))}
          </div>
        ) : (
          <div className="toss-card mt-6 flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-[#F2F4F6] text-[#8B95A1]">
              <Building2 className="h-7 w-7" />
            </div>
            <h3 className="mt-4 text-[19px] font-bold text-[#191F28]">
              조건에 맞는 권역 리포트가 없습니다
            </h3>
            <p className="mt-2 max-w-[420px] text-[14px] leading-[1.6] text-[#6B7684]">
              검색어를 줄이거나 필터를 초기화해 보세요. 찾으시는 지역·조건을 아래 맞춤 의뢰로 남겨주시면 확인 매물과 시세 리포트를 개별 안내해 드립니다.
            </p>
            <motion.button
              type="button"
              whileTap={TOSS_BUTTON_TAP}
              transition={TOSS_BUTTON_SPRING}
              onClick={onResetFilters}
              className="mt-6 rounded-[14px] bg-[#3182F6] px-5 py-3 text-[14px] font-semibold text-white hover:bg-[#1B64DA] transition-colors cursor-pointer"
            >
              전체 리포트 다시 보기
            </motion.button>
          </div>
        )}

        {/* Legal Compliance Notice */}
        <div className="mt-6 flex items-start gap-2 rounded-[16px] bg-white/70 px-4 py-3.5 text-[12.5px] leading-[1.6] text-[#6B7684]">
          <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#8B95A1]" />
          <p>
            본 영역은 국토교통부 실거래가 및 공개 상권 데이터를 기반으로 정리한 권역별 시세·입지 참고 리포트이며, 개별 중개대상물의 표시·광고가 아닙니다. 희망 조건을 의뢰해 주시면 소유주 확인이 완료된 실제 매물을 개별 안내해 드립니다.
          </p>
        </div>
      </div>
    </section>
  );
}
