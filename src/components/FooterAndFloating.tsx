import { useState, useEffect } from 'react';
import { Phone, MessageCircle, BookOpen, Copy, Check, X, Newspaper, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TOSS_BUTTON_SPRING, TOSS_BUTTON_TAP } from '../lib/motionPresets';

interface FooterAndFloatingProps {
  onJumpToConsult: () => void;
  kakaoModalOpen: boolean;
  onKakaoModalOpenChange: (open: boolean) => void;
}

export default function FooterAndFloating({
  onJumpToConsult,
  kakaoModalOpen,
  onKakaoModalOpenChange,
}: FooterAndFloatingProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    if (!kakaoModalOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onKakaoModalOpenChange(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [kakaoModalOpen, onKakaoModalOpenChange]);

  const handleCopy = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <>
      {/* Calm Light-Gray Footer */}
      <footer className="border-t border-[#E5E8EB] bg-[#F9FAFB] pt-12 pb-28 sm:pb-14">
        <div className="mx-auto max-w-[1140px] px-5 sm:px-6">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
            <div>
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-[#3182F6] text-white"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M4 11.2L12 4.5L20 11.2V19.2C20 19.86 19.46 20.4 18.8 20.4H14.5V14.8C14.5 14.14 13.96 13.6 13.3 13.6H10.7C10.04 13.6 9.5 14.14 9.5 14.8V20.4H5.2C4.54 20.4 4 19.86 4 19.2V11.2Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <span className="text-[16px] font-bold text-[#191F28]">
                  모든AI부동산중개사무소
                </span>
              </div>

              <div className="mt-5 space-y-1.5 text-[13px] leading-[1.7] text-[#6B7684]">
                <p>
                  <span className="font-semibold text-[#4E5968]">상호:</span> 모든AI부동산중개사무소
                  <span className="mx-2 text-[#D1D6DB]">|</span>
                  <span className="font-semibold text-[#4E5968]">대표:</span> 오민주
                  <span className="mx-2 text-[#D1D6DB]">|</span>
                  <span className="font-semibold text-[#4E5968]">중개사무소 등록번호:</span>{' '}
                  <span className="tabular-nums">29140-2026-00043</span>
                </p>
                <p>
                  <span className="font-semibold text-[#4E5968]">주소:</span> 광주광역시 서구
                  상무중앙로 7, 5층 503호 (치평동, 상무타워)
                </p>
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span>
                    <span className="font-semibold text-[#4E5968]">대표전화:</span>{' '}
                    <a
                      href="tel:010-3973-4338"
                      className="font-semibold text-[#333D4B] hover:text-[#3182F6] tabular-nums"
                    >
                      010-3973-4338
                    </a>
                  </span>
                  <span className="text-[#D1D6DB]">|</span>
                  <span>
                    <span className="font-semibold text-[#4E5968]">홈페이지:</span>{' '}
                    <span className="text-[#333D4B]">모든ai부동산.kr</span>
                  </span>
                  <span className="text-[#D1D6DB]">|</span>
                  <span>
                    <span className="font-semibold text-[#4E5968]">이메일:</span>{' '}
                    <a
                      href="mailto:nadoo3379@gmail.com"
                      className="text-[#333D4B] hover:text-[#3182F6]"
                    >
                      nadoo3379@gmail.com
                    </a>
                  </span>
                </p>
              </div>
            </div>

            {/* Quick Copy Utilities */}
            <div className="flex flex-wrap gap-2">
              <motion.button
                type="button"
                whileTap={TOSS_BUTTON_TAP}
                transition={TOSS_BUTTON_SPRING}
                onClick={() =>
                  handleCopy(
                    '광주광역시 서구 상무중앙로 7, 5층 503호 (치평동, 상무타워)',
                    'address'
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-[12px] bg-white px-3.5 py-2 text-[13px] font-semibold text-[#4E5968] shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:text-[#3182F6] transition-colors cursor-pointer"
              >
                {copiedField === 'address' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#05A660]" />
                    주소 복사됨
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    주소 복사
                  </>
                )}
              </motion.button>

              <motion.button
                type="button"
                whileTap={TOSS_BUTTON_TAP}
                transition={TOSS_BUTTON_SPRING}
                onClick={() => handleCopy('010-3973-4338', 'phone')}
                className="inline-flex items-center gap-1.5 rounded-[12px] bg-white px-3.5 py-2 text-[13px] font-semibold text-[#4E5968] shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:text-[#3182F6] transition-colors cursor-pointer"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#05A660]" />
                    번호 복사됨
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    전화번호 복사
                  </>
                )}
              </motion.button>

              <motion.a
                href="https://maemul-app.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                whileTap={TOSS_BUTTON_TAP}
                transition={TOSS_BUTTON_SPRING}
                className="inline-flex items-center gap-1.5 rounded-[12px] bg-[#191F28] px-3.5 py-2 text-[13px] font-semibold text-white hover:bg-[#3182F6] transition-colors"
              >
                <Newspaper className="h-3.5 w-3.5" />
                광주 개발소식
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.a>
            </div>
          </div>

          <div className="mt-8 border-t border-[#E5E8EB] pt-6 text-[12px] text-[#8B95A1] tabular-nums">
            © {new Date().getFullYear()} 모든AI부동산중개사무소. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Bottom-Right Rounded White Floating Quick Menu */}
      <aside
        aria-label="빠른 상담 메뉴"
        className="fixed right-4 bottom-4 z-30 flex flex-row items-center gap-2 rounded-[20px] bg-white/95 p-1.5 shadow-[0_8px_28px_rgba(25,31,40,0.12)] backdrop-blur-md sm:right-6 sm:bottom-6 sm:flex-col sm:p-2"
      >
        <motion.a
          href="tel:010-3973-4338"
          whileTap={TOSS_BUTTON_TAP}
          transition={TOSS_BUTTON_SPRING}
          className="group flex items-center gap-2 rounded-[14px] px-3 py-2.5 text-[13px] font-semibold text-[#191F28] transition-colors hover:bg-[#E8F3FF] hover:text-[#1B64DA] whitespace-nowrap"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E8F3FF] text-[#3182F6] group-hover:bg-[#3182F6] group-hover:text-white transition-colors">
            <Phone className="h-3.5 w-3.5" />
          </span>
          <span className="hidden sm:inline">전화 상담</span>
          <span className="sm:hidden">전화</span>
        </motion.a>

        <motion.button
          type="button"
          whileTap={TOSS_BUTTON_TAP}
          transition={TOSS_BUTTON_SPRING}
          onClick={() => onKakaoModalOpenChange(true)}
          className="group flex items-center gap-2 rounded-[14px] px-3 py-2.5 text-[13px] font-semibold text-[#191F28] transition-colors hover:bg-[#FFF9DB] whitespace-nowrap cursor-pointer"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FEE500] text-[#191F28]">
            <MessageCircle className="h-3.5 w-3.5" />
          </span>
          <span className="hidden sm:inline">카카오톡 문의</span>
          <span className="sm:hidden">카톡</span>
        </motion.button>

        <motion.a
          href="https://blog.naver.com/nadooai"
          target="_blank"
          rel="noopener noreferrer"
          whileTap={TOSS_BUTTON_TAP}
          transition={TOSS_BUTTON_SPRING}
          className="group flex items-center gap-2 rounded-[14px] px-3 py-2.5 text-[13px] font-semibold text-[#191F28] transition-colors hover:bg-[#EDF8F2] hover:text-[#03A94D] whitespace-nowrap"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EDF8F2] text-[#03C75A] group-hover:bg-[#03C75A] group-hover:text-white transition-colors">
            <BookOpen className="h-3.5 w-3.5" />
          </span>
          <span className="hidden sm:inline">네이버 블로그</span>
          <span className="sm:hidden">블로그</span>
        </motion.a>

        <motion.a
          href="https://maemul-app.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          whileTap={TOSS_BUTTON_TAP}
          transition={TOSS_BUTTON_SPRING}
          className="group flex items-center gap-2 rounded-[14px] bg-[#191F28] px-3 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#3182F6] whitespace-nowrap"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-[#64A8FF] group-hover:bg-white/20 group-hover:text-white transition-colors">
            <Newspaper className="h-3.5 w-3.5" />
          </span>
          <span className="hidden sm:inline">광주 개발소식</span>
          <span className="sm:hidden">개발소식</span>
        </motion.a>
      </aside>

      {/* KakaoTalk Quick Consultation Modal */}
      <AnimatePresence>
        {kakaoModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="kakao-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => onKakaoModalOpenChange(false)}
              className="fixed inset-0 bg-[#191F28]/45 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-[420px] rounded-t-[28px] sm:rounded-[28px] bg-white p-6 shadow-[0_24px_60px_rgba(25,31,40,0.18)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#FEE500] text-[#191F28]">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 id="kakao-modal-title" className="text-[18px] font-bold text-[#191F28]">
                      카카오톡 빠른 상담 안내
                    </h3>
                    <p className="text-[13px] text-[#6B7684]">모든AI부동산중개사무소</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onKakaoModalOpenChange(false)}
                  aria-label="닫기"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F2F4F6] text-[#4E5968] hover:bg-[#E5E8EB] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 rounded-[16px] bg-[#F9FAFB] p-4 space-y-2.5 text-[14px]">
                <div className="flex items-center justify-between">
                  <span className="text-[#6B7684]">카카오톡 친구추가 번호</span>
                  <span className="font-bold text-[#191F28] tabular-nums">010-3973-4338</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#6B7684]">네이버 블로그 채널</span>
                  <span className="font-semibold text-[#03A94D]">@nadooai</span>
                </div>
                <p className="pt-1 text-[13px] leading-[1.55] text-[#4E5968]">
                  휴대폰 번호를 저장하시면 카카오톡으로 매물 사진과 AI 시세 브리핑 리포트를 바로 받아보실 수 있습니다.
                </p>
              </div>

              <div className="mt-5 flex flex-col gap-2.5">
                <motion.button
                  type="button"
                  whileTap={TOSS_BUTTON_TAP}
                  transition={TOSS_BUTTON_SPRING}
                  onClick={() => handleCopy('010-3973-4338', 'kakao-phone')}
                  className="flex h-[48px] w-full items-center justify-center gap-2 rounded-[14px] bg-[#FEE500] text-[15px] font-bold text-[#191F28] hover:brightness-95 transition-all cursor-pointer"
                >
                  {copiedField === 'kakao-phone' ? (
                    <>
                      <Check className="h-4 w-4" />
                      상담 번호가 복사되었어요
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      카카오톡 상담 번호 복사하기
                    </>
                  )}
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={TOSS_BUTTON_TAP}
                  transition={TOSS_BUTTON_SPRING}
                  onClick={() => {
                    onKakaoModalOpenChange(false);
                    onJumpToConsult();
                  }}
                  className="h-[48px] w-full rounded-[14px] bg-[#F2F4F6] text-[14px] font-semibold text-[#333D4B] hover:bg-[#E5E8EB] transition-colors cursor-pointer"
                >
                  홈페이지 간편 의뢰서 작성하기
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
