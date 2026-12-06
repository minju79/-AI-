import { useEffect, useState } from 'react';
import { X, Phone, ShieldCheck, MapPin, CheckCircle2, Building2, Info } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AreaReportItem } from '../data/properties';
import { TOSS_BUTTON_SPRING, TOSS_BUTTON_TAP } from '../lib/motionPresets';

interface PropertyDetailModalProps {
  report: AreaReportItem | null;
  onClose: () => void;
  onInquireReport: (report: AreaReportItem) => void;
}

export default function PropertyDetailModal({
  report,
  onClose,
  onInquireReport,
}: PropertyDetailModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [report?.id]);

  useEffect(() => {
    if (!report) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [report, onClose]);

  return (
    <AnimatePresence>
      {report && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="report-modal-title"
        >
          {/* Dimmed backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#191F28]/50 backdrop-blur-[2px]"
          />

          {/* Toss Bottom-Sheet (Mobile) / Modal Card (Desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 48, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 36, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-[640px] flex-col overflow-hidden rounded-t-[28px] sm:rounded-[28px] bg-white shadow-[0_24px_64px_rgba(25,31,40,0.2)]"
          >
            {/* Mobile drag handle indicator */}
            <div className="flex justify-center pt-3 pb-1 sm:hidden">
              <div className="h-1 w-10 rounded-full bg-[#D1D6DB]" />
            </div>

            {/* Sticky Modal Header */}
            <div className="flex items-center justify-between border-b border-[#F2F4F6] px-6 py-4">
              <div className="flex items-center gap-2">
                <span className="rounded-[8px] bg-[#E8F3FF] px-2.5 py-1 text-[12px] font-semibold text-[#1B64DA]">
                  {report.badge}
                </span>
                <span className="text-[13px] font-medium text-[#6B7684]">
                  {report.category} · 권역 시세 리포트
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="리포트 닫기"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2F4F6] text-[#4E5968] hover:bg-[#E5E8EB] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {/* Representative Area Photo */}
              <div className="overflow-hidden rounded-[20px] bg-[#EEF2F7] aspect-[16/10]">
                {!imgError ? (
                  <img
                    src={report.imageUrl}
                    alt={`${report.title} 권역 참고 이미지`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center text-[#6B7684]">
                    <Building2 className="h-10 w-10 text-[#3182F6]/60" />
                    <span className="mt-2 text-[14px] font-medium">{report.title}</span>
                  </div>
                )}
              </div>

              {/* Title & Market Price Range */}
              <div>
                <h3
                  id="report-modal-title"
                  className="text-[22px] font-bold leading-[1.3] text-[#191F28] sm:text-[24px]"
                >
                  {report.title}
                </h3>
                <p className="mt-2 text-[25px] font-bold tracking-[-0.03em] text-[#191F28] tabular-nums sm:text-[27px]">
                  <span className="mr-2 text-[18px] font-semibold text-[#3182F6]">
                    {report.dealType} 시세 구간
                  </span>
                  {report.priceRangeShort}
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-[14px] text-[#4E5968]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#8B95A1]" />
                  {report.district} · {report.areaScope}
                </p>
              </div>

              {/* Regional Analysis Summary Grid */}
              <div>
                <h4 className="text-[15px] font-bold text-[#191F28]">권역 데이터 요약</h4>
                <dl className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {[
                    { label: '분석 기준', value: report.standardBasis },
                    { label: report.keyMetricLabel, value: report.keyMetricValue },
                    { label: '주요 수요층', value: report.demandProfile },
                    { label: '교통·생활 입지', value: report.trafficNote },
                    { label: '시장 흐름·회전율', value: report.turnoverNote },
                    { label: '추천 의뢰 대상', value: report.recommendedFor },
                  ].map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-[14px] bg-[#F9FAFB] px-4 py-3"
                    >
                      <dt className="text-[12px] font-medium text-[#8B95A1]">{spec.label}</dt>
                      <dd className="mt-1 text-[14px] font-semibold text-[#191F28] tabular-nums">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* AI Market & Rights Checklist Panel */}
              <div className="rounded-[20px] bg-[#F6FAFF] p-5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-[16px] font-bold text-[#191F28]">
                    AI 시세 구간·권리 체크 리포트
                  </h4>
                  <span className="text-[12px] font-semibold text-[#3182F6]">
                    실거래 데이터 기준
                  </span>
                </div>

                {/* Price Band Visualization */}
                <div className="mt-4 rounded-[16px] bg-white p-4 shadow-[0_2px_10px_rgba(25,31,40,0.04)]">
                  <div className="text-[13px] font-semibold text-[#1B64DA] tabular-nums">
                    {report.aiReport.rangeHighlightLabel}
                  </div>
                  <div className="mt-3 space-y-2.5">
                    <div>
                      <div className="flex justify-between text-[12px] font-medium text-[#6B7684] tabular-nums">
                        <span>하단 시세</span>
                        <span>{report.aiReport.lowRangeLabel}</span>
                      </div>
                      <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#F2F4F6]">
                        <div
                          className="h-full rounded-full bg-[#90C2FF]"
                          style={{ width: `${report.aiReport.lowBarPercent}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-[12px] font-semibold text-[#191F28] tabular-nums">
                        <span>상단 시세</span>
                        <span className="text-[#3182F6]">{report.aiReport.highRangeLabel}</span>
                      </div>
                      <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#E8F3FF]">
                        <div
                          className="h-full rounded-full bg-[#3182F6]"
                          style={{ width: `${report.aiReport.highBarPercent}%` }}
                        />
                      </div>
                    </div>
                    <p className="pt-1 text-[12px] font-medium text-[#6B7684] tabular-nums">
                      중위 실거래 기준: <strong className="text-[#191F28]">{report.aiReport.midRangeLabel}</strong>
                    </p>
                  </div>
                </div>

                {/* Rights & Location Rows */}
                <div className="mt-4 space-y-3 text-[14px]">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#05A660]" />
                    <div>
                      <span className="font-semibold text-[#191F28]">계약 전 권리 체크: </span>
                      <span className="text-[#4E5968]">{report.aiReport.rightsChecklist}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#3182F6]" />
                    <div>
                      <span className="font-semibold text-[#191F28]">입지·수요 요약: </span>
                      <span className="text-[#4E5968]">{report.aiReport.locationSummary}</span>
                    </div>
                  </div>
                </div>

                {/* Bullet Highlights */}
                <ul className="mt-4 space-y-2 border-t border-[#E5EEF9] pt-4">
                  {report.aiReport.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[13px] leading-[1.5] text-[#333D4B]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3182F6]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Compliance Disclaimer */}
              <div className="flex items-start gap-2 rounded-[14px] bg-[#F9FAFB] px-3.5 py-3 text-[12px] leading-[1.55] text-[#6B7684]">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8B95A1]" />
                <span>
                  본 리포트는 특정 매물 광고가 아닌 권역 시세 참고 자료입니다. 아래 버튼으로 의뢰해 주시면 조건에 맞는 실제 확인 매물을 안내해 드립니다.
                </span>
              </div>
            </div>

            {/* Sticky Bottom CTA Bar */}
            <div className="flex items-center gap-3 border-t border-[#F2F4F6] bg-white px-6 py-4">
              <motion.a
                href="tel:010-3973-4338"
                whileTap={TOSS_BUTTON_TAP}
                transition={TOSS_BUTTON_SPRING}
                className="flex h-[52px] items-center justify-center gap-2 rounded-[14px] bg-[#F2F4F6] px-5 text-[15px] font-semibold text-[#333D4B] hover:bg-[#E5E8EB] transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="h-4 w-4" />
                전화 상담
              </motion.a>
              <motion.button
                type="button"
                whileTap={TOSS_BUTTON_TAP}
                transition={TOSS_BUTTON_SPRING}
                onClick={() => onInquireReport(report)}
                className="h-[52px] flex-1 rounded-[14px] bg-[#3182F6] px-5 text-[15px] font-semibold text-white hover:bg-[#1B64DA] transition-colors cursor-pointer"
              >
                이 권역 실제 매물 의뢰하기
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
