import { useState } from 'react';
import { Phone, MessageCircle, BookOpen, Copy, Check, Newspaper, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { TOSS_BUTTON_SPRING, TOSS_BUTTON_TAP } from '../lib/motionPresets';

export default function FooterAndFloating() {
  const [copiedField, setCopiedField] = useState<string | null>(null);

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
                  상무중앙로 7, 5층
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
                    <a
                      href="https://xn--ai-qp6i07ao9q5qeizg.kr"
                      className="text-[#333D4B] hover:text-[#3182F6]"
                    >
                      모든ai부동산.kr
                    </a>
                  </span>
                  <span className="text-[#D1D6DB]">|</span>
                  <span>
                    <span className="font-semibold text-[#4E5968]">AI·교육:</span>{' '}
                    <a
                      href="https://nadooai.kr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#333D4B] hover:text-[#3182F6]"
                    >
                      nadooai.kr
                    </a>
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
                  handleCopy('광주광역시 서구 상무중앙로 7, 5층', 'address')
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

              <motion.a
                href="https://nadooai.kr"
                target="_blank"
                rel="noopener noreferrer"
                whileTap={TOSS_BUTTON_TAP}
                transition={TOSS_BUTTON_SPRING}
                className="inline-flex items-center gap-1.5 rounded-[12px] bg-[#E8F3FF] px-3.5 py-2 text-[13px] font-semibold text-[#1B64DA] hover:bg-[#3182F6] hover:text-white transition-colors"
              >
                나두AI.kr 모바일 대문 · 지도
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.a>
            </div>
          </div>

          <div className="mt-8 border-t border-[#E5E8EB] pt-6 text-[12px] text-[#8B95A1] tabular-nums">
            <p className="mb-2 text-[12.5px] text-[#6B7684]">
              AI 컨설팅·교육·광주 개발·상권 지도는{' '}
              <a
                href="https://nadooai.kr"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#3182F6] underline-offset-2 hover:underline"
              >
                나두AI (nadooai.kr)
              </a>
              에서 함께합니다.
            </p>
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

        <motion.a
          href="https://open.kakao.com/o/spfAOg8h"
          target="_blank"
          rel="noopener noreferrer"
          whileTap={TOSS_BUTTON_TAP}
          transition={TOSS_BUTTON_SPRING}
          className="group flex items-center gap-2 rounded-[14px] px-3 py-2.5 text-[13px] font-semibold text-[#191F28] transition-colors hover:bg-[#FFF9DB] whitespace-nowrap"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FEE500] text-[#191F28]">
            <MessageCircle className="h-3.5 w-3.5" />
          </span>
          <span className="hidden sm:inline">카카오톡 문의</span>
          <span className="sm:hidden">카톡</span>
        </motion.a>

        <motion.a
          href="https://blog.naver.com/nadoo-ai"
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
    </>
  );
}
