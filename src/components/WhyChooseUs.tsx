import { motion } from 'motion/react';
import { TOSS_SPRING, TOSS_CARD_HOVER, TOSS_CARD_TAP } from '../lib/motionPresets';

function DataVerificationIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="tossBlueGrad1" x1="8" y1="6" x2="48" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor="#64A8FF" />
          <stop offset="1" stopColor="#3182F6" />
        </linearGradient>
        <linearGradient id="tossSoft1" x1="12" y1="12" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E8F3FF" />
          <stop offset="1" stopColor="#CFE4FF" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="48" height="48" rx="16" fill="url(#tossSoft1)" />
      <rect x="14" y="28" width="7" height="14" rx="3.5" fill="#90C2FF" />
      <rect x="24.5" y="21" width="7" height="21" rx="3.5" fill="#529AFF" />
      <rect x="35" y="14" width="7" height="28" rx="3.5" fill="url(#tossBlueGrad1)" />
      <circle cx="38.5" cy="14" r="5" fill="#FFFFFF" stroke="#3182F6" strokeWidth="2.5" />
    </svg>
  );
}

function BriefingReportIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="tossReportGrad" x1="10" y1="8" x2="46" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5AA1FF" />
          <stop offset="1" stopColor="#2272EB" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="48" height="48" rx="16" fill="#EDF4FF" />
      <rect x="14" y="12" width="24" height="32" rx="6" fill="#FFFFFF" />
      <rect x="19" y="19" width="14" height="3" rx="1.5" fill="#3182F6" />
      <rect x="19" y="25" width="11" height="2.8" rx="1.4" fill="#B0C9EE" />
      <rect x="19" y="31" width="9" height="2.8" rx="1.4" fill="#D5E3F8" />
      <circle cx="37" cy="36" r="8.5" fill="url(#tossReportGrad)" />
      <path
        d="M33.5 36.2L36 38.7L40.8 33.8"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SmartMatchingIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="tossMatchGrad" x1="12" y1="10" x2="44" y2="46" gradientUnits="userSpaceOnUse">
          <stop stopColor="#65A9FF" />
          <stop offset="1" stopColor="#1B64DA" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="48" height="48" rx="16" fill="#EAF3FF" />
      <circle cx="28" cy="28" r="15" stroke="#B6D4FE" strokeWidth="3" />
      <circle cx="28" cy="28" r="9.5" stroke="#64A8FF" strokeWidth="3" />
      <circle cx="28" cy="28" r="5" fill="url(#tossMatchGrad)" />
      <path
        d="M37 19L42 14M42 14H37.5M42 14V18.5"
        stroke="#1B64DA"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const VALUE_PROPOSITIONS = [
  {
    id: 'value-1',
    icon: <DataVerificationIcon />,
    title: '데이터 기반 적정가 검증',
    description:
      '감이 아닌 실거래 데이터와 AI 시세 분석으로 객관적인 거래 기준을 제시합니다.',
  },
  {
    id: 'value-2',
    icon: <BriefingReportIcon />,
    title: '한눈에 보는 AI 브리핑 리포트',
    description:
      '건축물대장, 권리관계, 주변 시세 변동 추이를 이해하기 쉬운 리포트로 정리해 드립니다.',
  },
  {
    id: 'value-3',
    icon: <SmartMatchingIcon />,
    title: '맞춤형 AI 조건 매칭',
    description:
      '원하는 예산, 입지, 수익률 조건에 딱 맞는 매물만 선별해 탐색 시간을 줄여드립니다.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="insights" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-6">
        <div className="max-w-[640px]">
          <p className="text-[14px] font-semibold text-[#3182F6]">중개 인사이트</p>
          <h2 className="mt-1.5 text-[26px] font-bold leading-[1.3] text-[#191F28] sm:text-[32px]">
            왜{' '}
            <span className="brand-gradient-text inline-block">
              모든AI부동산중개사무소
            </span>
            인가요?
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#4E5968] sm:text-[16px]">
            불투명한 호가와 복잡한 서류 확인 과정을 데이터로 투명하게 바꿔드립니다.
          </p>
        </div>

        {/* 3 Core Value Cards */}
        <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
          {VALUE_PROPOSITIONS.map((item) => (
            <motion.div
              key={item.id}
              whileHover={TOSS_CARD_HOVER}
              whileTap={TOSS_CARD_TAP}
              transition={TOSS_SPRING}
              className="toss-card toss-card-interactive flex flex-col p-7"
            >
              <div>{item.icon}</div>
              <h3 className="mt-6 text-[20px] font-bold leading-[1.35] text-[#191F28]">
                {item.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#4E5968]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
