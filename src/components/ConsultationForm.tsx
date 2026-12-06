import { FormEvent, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Mic, Square, Sparkles } from 'lucide-react';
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

interface SpeechRecognitionEventLike {
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      [index: number]: {
        transcript: string;
      };
    };
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

const PROPERTY_TYPE_OPTIONS = ['아파트', '오피스텔', '상가·사무실', '토지·건물 기타'];

const VOICE_EXAMPLES = [
  '치평동 30평대 아파트 전세 4억대 알아보고 있어요',
  '상무역 근처 20평대 사무실 월세 보증금 3천에 180 이하',
  '상무지구 아파트 매매로 내놓고 싶어요',
];

function formatKoreanPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length < 4) return digits;
  if (digits.length < 8) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

function getSpeechRecognitionConstructor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

function parseVoiceTranscript(text: string): {
  mode?: InquiryMode;
  propertyType?: string;
  region?: string;
  dealCondition?: string;
  phone?: string;
} {
  const result: {
    mode?: InquiryMode;
    propertyType?: string;
    region?: string;
    dealCondition?: string;
    phone?: string;
  } = {};

  // 1. Inquiry Mode
  if (/내놓|매도|팔고|팔려|임대\s*내|세\s*놓|임대인/.test(text)) {
    result.mode = 'sell_lease';
  } else if (/구하|찾아|매수|임차|살고|알아보|입주/.test(text)) {
    result.mode = 'buy_rent';
  }

  // 2. Property Type
  if (/오피스텔|복층/.test(text)) {
    result.propertyType = '오피스텔';
  } else if (/상가|사무실|오피스|매장|점포|카페|병원|학원/.test(text)) {
    result.propertyType = '상가·사무실';
  } else if (/토지|땅|건물|빌딩|상가주택|단독/.test(text)) {
    result.propertyType = '토지·건물 기타';
  } else if (/아파트|단지|평대/.test(text)) {
    result.propertyType = '아파트';
  }

  // 3. Region / Location keywords
  const areaMatches = text.match(
    /(치평동|상무지구|상무역|상무중앙로|상무대로|상무시민공원|쌍촌동|화정동|금호동|풍암동|광천동|농성동|유촌동|봉선동|수완지구|첨단\d?지구|첨단|진월동|신창동|운암동|광주\s*서구|서구|남구|북구|광산구|동구)/g
  );
  if (areaMatches && areaMatches.length > 0) {
    const uniqueAreas = Array.from(new Set(areaMatches));
    result.region = uniqueAreas.join(' ');
  }

  // 4. Deal & Price Condition
  const dealParts: string[] = [];
  const dealTypeMatch = text.match(/(매매|전세|월세)/);
  if (dealTypeMatch) dealParts.push(dealTypeMatch[1]);

  const priceMatches = text.match(
    /(보증금\s*[\d,.\s]+(?:억|천|만)?\s*(?:원)?|[\d.]+\s*억\s*[\d,]*\s*만?대?|[\d,]+\s*천\s*만?대?|월\s*[\d,]+\s*만?\s*(?:원)?\s*(?:이하|정도|대)?|[\d,]+\s*만\s*원?\s*(?:이하|대)?)/g
  );
  if (priceMatches && priceMatches.length > 0) {
    const cleaned = priceMatches
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
    if (cleaned.length > 0) {
      dealParts.push(cleaned.join(' / '));
    }
  }
  if (dealParts.length > 0) {
    result.dealCondition = dealParts.join(' ');
  }

  // 5. Phone number if spoken
  const phoneMatch = text.match(/010[\s-]*\d{3,4}[\s-]*\d{4}/);
  if (phoneMatch) {
    result.phone = formatKoreanPhone(phoneMatch[0]);
  }

  return result;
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

  // Free Web Speech API Voice Inquiry state
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [voicePreview, setVoicePreview] = useState('');
  const [voiceFeedback, setVoiceFeedback] = useState('');
  const [voiceUnsupported, setVoiceUnsupported] = useState(false);

  const [submittedData, setSubmittedData] = useState<{
    modeLabel: string;
    region: string;
    propertyType: string;
    dealCondition: string;
    phone: string;
  } | null>(null);

  useEffect(() => {
    setVoiceUnsupported(getSpeechRecognitionConstructor() === null);
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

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
    setVoiceFeedback('');
  }, [prefill]);

  const applySpokenText = (spoken: string) => {
    const trimmed = spoken.trim();
    if (!trimmed) return;

    const parsed = parseVoiceTranscript(trimmed);
    if (parsed.mode) setMode(parsed.mode);
    if (parsed.propertyType) setPropertyType(parsed.propertyType);
    if (parsed.region) setRegion(parsed.region);
    if (parsed.dealCondition) setDealCondition(parsed.dealCondition);
    if (parsed.phone) setPhone(parsed.phone);

    setMemo((prev) => {
      const cleanPrev = prev.trim();
      if (!cleanPrev) return trimmed;
      if (cleanPrev.includes(trimmed)) return cleanPrev;
      return `${cleanPrev}\n${trimmed}`;
    });

    setVoiceFeedback(
      '음성 내용이 의뢰서에 자동 입력되었어요. 내용을 확인하고 연락처만 입력해 주세요.'
    );
    setErrorMessage('');
  };

  const handleToggleVoice = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognitionCtor = getSpeechRecognitionConstructor();
    if (!SpeechRecognitionCtor) {
      setVoiceUnsupported(true);
      setVoiceFeedback(
        '현재 브라우저에서는 음성 인식을 지원하지 않습니다. 크롬·사파리에서 이용하시거나 아래 예시를 눌러 간편 입력해 보세요.'
      );
      return;
    }

    try {
      const recognition = new SpeechRecognitionCtor();
      recognition.lang = 'ko-KR';
      recognition.interimResults = true;
      recognition.continuous = false;

      let latestTranscript = '';

      recognition.onresult = (event) => {
        let combined = '';
        for (let i = 0; i < event.results.length; i += 1) {
          combined += event.results[i][0].transcript;
        }
        latestTranscript = combined.trim();
        setVoicePreview(latestTranscript);
      };

      recognition.onerror = (event) => {
        setIsListening(false);
        if (event.error === 'not-allowed') {
          setVoiceFeedback('마이크 권한을 허용해 주시면 음성으로 바로 입력할 수 있어요.');
        } else if (event.error === 'no-speech') {
          setVoiceFeedback('음성이 감지되지 않았습니다. 마이크 버튼을 다시 눌러 말씀해 주세요.');
        } else {
          setVoiceFeedback('음성 인식 중 일시적인 오류가 발생했습니다. 다시 시도해 주세요.');
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        if (latestTranscript) {
          applySpokenText(latestTranscript);
        }
      };

      recognitionRef.current = recognition;
      setVoicePreview('');
      setVoiceFeedback('');
      setIsListening(true);
      recognition.start();
    } catch {
      setIsListening(false);
      setVoiceFeedback('음성 인식을 시작할 수 없습니다. 브라우저 마이크 권한을 확인해 주세요.');
    }
  };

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
    setVoicePreview('');
    setVoiceFeedback('');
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
              직접 입력하거나 마이크를 눌러 말로 남기시면, 실거래·권리 검증 후 확인 매물을 안내해 드립니다.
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

                  {/* Free Browser Voice Inquiry Box (Web Speech API - 0 cost) */}
                  <div
                    className={`rounded-[18px] p-4 transition-colors ${
                      isListening
                        ? 'bg-[#E8F3FF] ring-2 ring-[#3182F6]/35'
                        : 'bg-[#F6FAFF]'
                    }`}
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-[14px] font-bold text-[#191F28]">
                          <Sparkles className="h-4 w-4 shrink-0 text-[#3182F6]" aria-hidden="true" />
                          <span>타이핑이 번거로우신가요? 말로 바로 입력해 보세요</span>
                        </div>
                        <p className="mt-1 text-[12.5px] leading-[1.5] text-[#4E5968]">
                          {isListening
                            ? '지금 말씀해 주세요. 지역·유형·예산이 의뢰서에 자동으로 채워집니다.'
                            : '마이크를 누르고 원하시는 지역과 조건을 편하게 말씀하시면 자동 입력됩니다.'}
                        </p>
                      </div>

                      <motion.button
                        type="button"
                        whileTap={TOSS_BUTTON_TAP}
                        transition={TOSS_BUTTON_SPRING}
                        onClick={handleToggleVoice}
                        className={`inline-flex h-[44px] items-center justify-center gap-2 rounded-[12px] px-4 text-[13.5px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3182F6] ${
                          isListening
                            ? 'bg-[#E12D39] text-white hover:bg-[#C81E2B]'
                            : 'bg-[#3182F6] text-white hover:bg-[#1B64DA]'
                        }`}
                      >
                        {isListening ? (
                          <>
                            <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                            음성 입력 완료
                          </>
                        ) : (
                          <>
                            <Mic className="h-4 w-4" aria-hidden="true" />
                            음성으로 입력하기
                          </>
                        )}
                      </motion.button>
                    </div>

                    {/* Live transcript while listening */}
                    {isListening && (
                      <div className="mt-3 rounded-[12px] bg-white px-3.5 py-2.5 text-[13.5px] font-medium text-[#191F28]">
                        {voicePreview ? (
                          <span>&ldquo;{voicePreview}&rdquo;</span>
                        ) : (
                          <span className="text-[#8B95A1]">
                            음성을 듣고 있어요... (예: &ldquo;치평동 30평대 전세 4억대 찾아주세요&rdquo;)
                          </span>
                        )}
                      </div>
                    )}

                    {/* Voice feedback message */}
                    {voiceFeedback && !isListening && (
                      <p className="mt-2.5 text-[12.5px] font-semibold text-[#1B64DA]">
                        {voiceFeedback}
                      </p>
                    )}

                    {/* Quick spoken example chips (also work if mic unavailable) */}
                    {!isListening && (
                      <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[#E3EEFB] pt-2.5 text-[12px]">
                        <span className="font-medium text-[#6B7684] mr-1">
                          {voiceUnsupported ? '예시로 빠른 입력:' : '이렇게 말해 보세요:'}
                        </span>
                        {VOICE_EXAMPLES.map((example) => (
                          <button
                            key={example}
                            type="button"
                            onClick={() => applySpokenText(example)}
                            className="rounded-[8px] bg-white px-2.5 py-1 text-[12px] font-medium text-[#4E5968] hover:text-[#3182F6] transition-colors cursor-pointer text-left"
                          >
                            &ldquo;{example}&rdquo;
                          </button>
                        ))}
                      </div>
                    )}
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
                          : '예) 광주 서구 치평동 아파트 / 상무지구 상가'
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
                        className="mt-2 h-[52px] w-full rounded-[14px] border border-transparent bg-[#F9FAFB] px-4 text-[15px] font-medium text-[#191F28] placeholder:text-[#8B95A1] tabular-nums transition-all focus:border-[#3182F6] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#3182F6]/10"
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
