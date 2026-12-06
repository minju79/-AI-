import { FormEvent, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check } from 'lucide-react';
import { TOSS_BUTTON_SPRING, TOSS_BUTTON_TAP } from '../lib/motionPresets';

export interface PrefillInquiry {
  region: string;
  propertyType: string;
  dealCondition: string;
  memo: string;
  timestamp: number;
}

interface ConsultationFormProps {
  prefill: PrefillInquiry | null;
}

type InquiryMode = 'buy_rent' | 'sell_lease';

const PROPERTY_TYPE_OPTIONS = ['아파트', '오피스텔', '상가·사무실', '토지·건물 기타'];

function formatKoreanPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length < 4) return digits;
  if (digits.length < 8) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

export default function ConsultationForm({ prefill }: ConsultationFormProps) {
  const [mode, setMode] = useState<InquiryMode>('buy_rent');
  const [region, setRegion] = useState('');
  const [propertyType, setPropertyType] = useState('아파트');
  const [dealCondition, setDealCondition] = useState('');
  const [phone, setPhone] = useState('');
  const [memo, setMemo] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedData, setSubmittedData] = useState<{
    modeLabel: string;
    region: string;
    propertyType: string;
    dealCondition: string;
    phone: string;
  } | null>(null);

  useEffect(() => {
    if (!prefill) return;
    setSubmittedData(null);
    setMode('buy_rent');
    setRegion(prefill.region);
    setPropertyType(
      PROPERTY_TYPE_OPTIONS.includes(prefill.propertyType)
        ? prefill.propertyType
        : '아파트'
    );
    setDealCondition(prefill.dealCondition);
    setMemo(prefill.memo);
    setErrorMessage('');
  }, [prefill]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedRegion = region.trim();
    const digits = phone.replace(/\D/g, '');

    if (!trimmedRegion) {
      setErrorMessage(
        mode === 'buy_rent'
          ? '희망 지역 또는 단지명을 입력해 주세요.'
          : '내놓으실 매물의 지역 또는 단지명을 입력해 주세요.'
      );
      return;
    }

    if (digits.length < 10) {
      setErrorMessage('올바른 연락처(휴대폰 번호 10~11자리)를 입력해 주세요.');
      return;
    }

    if (!agreed) {
      setErrorMessage('상담 진행을 위해 개인정보 수집·이용에 동의해 주세요.');
      return;
    }

    setErrorMessage('');
    setSubmittedData({
      modeLabel:
        mode === 'buy_rent' ? '매물 구하기 (매수·임차)' : '매물 내놓기 (매도·임대)',
      region: trimmedRegion,
      propertyType,
      dealCondition: dealCondition.trim() || '상담 시 협의',
      phone: formatKoreanPhone(digits),
    });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setRegion('');
    setDealCondition('');
    setPhone('');
    setMemo('');
    setErrorMessage('');
  };

  return (
    <section id="consult" className="scroll-mt-20 py-14 sm:py-22">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-6">
        <div className="mx-auto max-w-[680px]">
          <div className="text-center">
            <p className="text-[14px] font-semibold text-[#3182F6]">AI 맞춤 의뢰</p>
            <h2 className="mt-1.5 text-[26px] font-bold leading-[1.3] text-[#191F28] sm:text-[34px]">
              원클릭 간편 중개 의뢰
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#4E5968]">
              조건만 남겨주시면 AI 시세 검증 리포트와 맞춤 매물 리스트를 빠르게 안내해 드립니다.
            </p>
          </div>

          <div className="toss-card mt-8 p-6 sm:p-9">
            <AnimatePresence mode="wait">
              {!submittedData ? (
                <motion.form
                  key="inquiry-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  {/* Top Segmented Toggle Tabs */}
                  <div
                    role="tablist"
                    aria-label="의뢰 유형 선택"
                    className="grid grid-cols-2 rounded-[16px] bg-[#F2F4F6] p-1.5"
                  >
                    {(
                      [
                        { id: 'buy_rent', label: '매물 구하기 (매수·임차)' },
                        { id: 'sell_lease', label: '매물 내놓기 (매도·임대)' },
                      ] as const
                    ).map((tab) => {
                      const active = mode === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setMode(tab.id)}
                          className={`relative rounded-[12px] py-3 px-2 text-[13px] sm:text-[15px] font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3182F6] ${
                            active ? 'text-[#191F28]' : 'text-[#6B7684] hover:text-[#333D4B]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="consultModeTab"
                              transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                              className="absolute inset-0 rounded-[12px] bg-white shadow-[0_2px_8px_rgba(25,31,40,0.08)]"
                            />
                          )}
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Region / Complex */}
                  <div>
                    <label
                      htmlFor="consult-region"
                      className="block text-[14px] font-semibold text-[#333D4B]"
                    >
                      {mode === 'buy_rent' ? '희망 지역 / 단지명' : '매물 소재지 / 단지명'}
                      <span className="ml-1 text-[#3182F6]">*</span>
                    </label>
                    <input
                      id="consult-region"
                      type="text"
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      placeholder={
                        mode === 'buy_rent'
                          ? '예) 광주 치평동 아파트, 상무역 인근 30평대 사무실'
                          : '예) 광주 서구 치평동 상무센트럴자이 102동'
                      }
                      className="mt-2 h-[52px] w-full rounded-[14px] border border-transparent bg-[#F9FAFB] px-4 text-[15px] font-medium text-[#191F28] placeholder:text-[#8B95A1] transition-all focus:border-[#3182F6] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#3182F6]/10"
                    />
                  </div>

                  {/* Property Type */}
                  <div>
                    <span className="block text-[14px] font-semibold text-[#333D4B]">
                      매물 종류
                    </span>
                    <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {PROPERTY_TYPE_OPTIONS.map((option) => {
                        const selected = propertyType === option;
                        return (
                          <motion.button
                            key={option}
                            type="button"
                            whileTap={TOSS_BUTTON_TAP}
                            transition={TOSS_BUTTON_SPRING}
                            onClick={() => setPropertyType(option)}
                            className={`h-[44px] rounded-[12px] text-[14px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                              selected
                                ? 'bg-[#E8F3FF] text-[#1B64DA] ring-1 ring-[#3182F6]'
                                : 'bg-[#F9FAFB] text-[#4E5968] hover:bg-[#F2F4F6]'
                            }`}
                          >
                            {option}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Deal Condition + Phone 2-column */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="consult-condition"
                        className="block text-[14px] font-semibold text-[#333D4B]"
                      >
                        희망 거래 조건
                      </label>
                      <input
                        id="consult-condition"
                        type="text"
                        value={dealCondition}
                        onChange={(e) => setDealCondition(e.target.value)}
                        placeholder={
                          mode === 'buy_rent'
                            ? '예) 매매 5억대 / 보증금 3,000 월 180'
                            : '예) 매매 6억 희망 / 즉시 입주 가능'
                        }
                        className="mt-2 h-[52px] w-full rounded-[14px] border border-transparent bg-[#F9FAFB] px-4 text-[15px] font-medium text-[#191F28] placeholder:text-[#8B95A1] transition-all focus:border-[#3182F6] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#3182F6]/10"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="consult-phone"
                        className="block text-[14px] font-semibold text-[#333D4B]"
                      >
                        연락처<span className="ml-1 text-[#3182F6]">*</span>
                      </label>
                      <input
                        id="consult-phone"
                        type="tel"
                        inputMode="numeric"
                        value={phone}
                        onChange={(e) => setPhone(formatKoreanPhone(e.target.value))}
                        placeholder="010-0000-0000"
                        className="mt-2 h-[52px] w-full rounded-[14px] border border-transparent bg-[#F9FAFB] px-4 text-[15px] font-medium text-[#191F28] placeholder:text-[#8B95A1] tabular-nums transition-all focus:border-[#3182F6] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#3182F6]/10"
                      />
                    </div>
                  </div>

                  {/* Memo */}
                  <div>
                    <label
                      htmlFor="consult-memo"
                      className="block text-[14px] font-semibold text-[#333D4B]"
                    >
                      간단 메모
                    </label>
                    <textarea
                      id="consult-memo"
                      rows={3}
                      value={memo}
                      onChange={(e) => setMemo(e.target.value)}
                      placeholder="입주 희망 시기, 주차 대수, 학군, 인테리어 조건 등 편하게 남겨주세요."
                      className="mt-2 w-full resize-none rounded-[14px] border border-transparent bg-[#F9FAFB] p-4 text-[15px] font-medium text-[#191F28] placeholder:text-[#8B95A1] transition-all focus:border-[#3182F6] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#3182F6]/10"
                    />
                  </div>

                  {/* Privacy Agreement */}
                  <label className="flex items-center gap-2.5 cursor-pointer select-none">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={agreed}
                      onClick={() => setAgreed((prev) => !prev)}
                      className={`flex h-5 w-5 items-center justify-center rounded-[6px] transition-colors cursor-pointer ${
                        agreed
                          ? 'bg-[#3182F6] text-white'
                          : 'border border-[#D1D6DB] bg-white'
                      }`}
                    >
                      {agreed && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                    </button>
                    <span className="text-[13px] font-medium text-[#4E5968]">
                      중개 상담 및 AI 리포트 안내를 위한 연락처 수집·이용에 동의합니다.
                    </span>
                  </label>

                  {/* Validation Error */}
                  {errorMessage && (
                    <div
                      role="alert"
                      className="rounded-[12px] bg-[#FFF0F1] px-4 py-3 text-[13px] font-semibold text-[#E12D39]"
                    >
                      {errorMessage}
                    </div>
                  )}

                  {/* Full-width Toss Blue Submit Button */}
                  <motion.button
                    type="submit"
                    whileTap={TOSS_BUTTON_TAP}
                    transition={TOSS_BUTTON_SPRING}
                    className="h-[56px] w-full rounded-[16px] bg-[#3182F6] text-[16px] font-bold text-white shadow-[0_6px_20px_rgba(49,130,246,0.28)] transition-colors duration-150 hover:bg-[#1B64DA] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3182F6] focus-visible:ring-offset-2"
                  >
                    AI 매물 분석 및 상담 신청하기
                  </motion.button>
                </motion.form>
              ) : (
                /* Toss-style Animated Checkmark Completion Screen */
                <motion.div
                  key="inquiry-success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center py-6 text-center"
                >
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                    className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#3182F6] shadow-[0_10px_28px_rgba(49,130,246,0.34)]"
                  >
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                      <motion.path
                        d="M9.5 18.5L15.5 24.5L27 12.5"
                        stroke="#FFFFFF"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.42, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </svg>
                  </motion.div>

                  <h3 className="mt-6 text-[24px] font-bold text-[#191F28]">
                    상담 신청이 접수되었어요
                  </h3>
                  <p className="mt-2.5 max-w-[420px] text-[15px] leading-[1.6] text-[#4E5968]">
                    담당 공인중개사가 실거래·권리 데이터를 먼저 분석한 뒤, 영업시간 기준 30분 내로 연락드리겠습니다.
                  </p>

                  <div className="mt-6 w-full rounded-[18px] bg-[#F9FAFB] p-5 text-left space-y-2.5 text-[14px]">
                    <div className="flex justify-between gap-4">
                      <span className="text-[#8B95A1]">의뢰 구분</span>
                      <span className="font-semibold text-[#191F28]">
                        {submittedData.modeLabel}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#8B95A1]">지역 / 매물</span>
                      <span className="font-semibold text-[#191F28] text-right">
                        {submittedData.region} ({submittedData.propertyType})
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#8B95A1]">거래 조건</span>
                      <span className="font-semibold text-[#191F28] text-right tabular-nums">
                        {submittedData.dealCondition}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#8B95A1]">연락처</span>
                      <span className="font-semibold text-[#3182F6] tabular-nums">
                        {submittedData.phone}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex w-full flex-col gap-2.5 sm:flex-row">
                    <motion.button
                      type="button"
                      whileTap={TOSS_BUTTON_TAP}
                      transition={TOSS_BUTTON_SPRING}
                      onClick={handleReset}
                      className="h-[50px] flex-1 rounded-[14px] bg-[#F2F4F6] text-[15px] font-semibold text-[#333D4B] hover:bg-[#E5E8EB] transition-colors cursor-pointer"
                    >
                      추가 의뢰 남기기
                    </motion.button>
                    <motion.a
                      href="tel:010-3973-4338"
                      whileTap={TOSS_BUTTON_TAP}
                      transition={TOSS_BUTTON_SPRING}
                      className="flex h-[50px] flex-1 items-center justify-center rounded-[14px] bg-[#3182F6] text-[15px] font-semibold text-white hover:bg-[#1B64DA] transition-colors tabular-nums"
                    >
                      바로 전화 연결 (010-3973-4338)
                    </motion.a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
