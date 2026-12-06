import { useState } from 'react';
import { MessageCircle, Phone, User } from 'lucide-react';
import { motion } from 'motion/react';
import {
  TOSS_BUTTON_SPRING,
  TOSS_BUTTON_TAP,
  TOSS_SPRING,
  TOSS_CARD_HOVER,
} from '../lib/motionPresets';

interface OfficeProfileProps {
  onOpenKakao: () => void;
}

const REPRESENTATIVE_PHOTO_SRC = '/assets/aistudio/________________-7_4fa0739f.png';

export default function OfficeProfile({ onOpenKakao }: OfficeProfileProps) {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section id="about" className="scroll-mt-20 pb-14 pt-4 sm:pb-20">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-6">
        <motion.div
          whileHover={TOSS_CARD_HOVER}
          transition={TOSS_SPRING}
          className="toss-card toss-card-interactive mx-auto max-w-[820px] p-6 sm:p-8"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            {/* Representative Portrait */}
            <div className="h-[116px] w-[96px] shrink-0 overflow-hidden rounded-[20px] bg-[#191F28] shadow-[0_6px_18px_rgba(25,31,40,0.12)]">
              {!photoError ? (
                <img
                  src={REPRESENTATIVE_PHOTO_SRC}
                  alt="모든AI부동산중개사무소 오민주 대표 공인중개사"
                  referrerPolicy="no-referrer"
                  onError={() => setPhotoError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-white/70">
                  <User className="h-9 w-9" />
                </div>
              )}
            </div>

            {/* Profile Info & Greeting */}
            <div className="min-w-0 flex-1">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[22px] font-bold tracking-[-0.025em] text-[#191F28]">
                      오민주
                    </h3>
                    <span className="inline-flex items-center rounded-[8px] bg-[#E8F3FF] px-2.5 py-1 text-[12px] font-semibold text-[#1B64DA] whitespace-nowrap">
                      대표 공인중개사
                    </span>
                  </div>
                  <p className="mt-0.5 text-[14px] font-semibold text-[#4E5968]">
                    모든AI부동산중개사무소
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <motion.button
                    type="button"
                    whileTap={TOSS_BUTTON_TAP}
                    transition={TOSS_BUTTON_SPRING}
                    onClick={onOpenKakao}
                    className="inline-flex h-[40px] items-center gap-1.5 rounded-[12px] bg-[#FEE500] px-3.5 text-[13px] font-bold text-[#191F28] hover:brightness-95 transition-all cursor-pointer whitespace-nowrap"
                  >
                    <MessageCircle className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    1:1 카톡 상담
                  </motion.button>

                  <motion.a
                    href="tel:010-3973-4338"
                    whileTap={TOSS_BUTTON_TAP}
                    transition={TOSS_BUTTON_SPRING}
                    className="inline-flex h-[40px] items-center gap-1.5 rounded-[12px] bg-[#F2F4F6] px-3.5 text-[13px] font-bold text-[#3182F6] hover:bg-[#E8F3FF] transition-colors whitespace-nowrap tabular-nums"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    010-3973-4338
                  </motion.a>
                </div>
              </div>

              <blockquote className="mt-4 border-t border-[#F2F4F6] pt-4 text-[14.5px] leading-[1.7] text-[#4E5968]">
                &ldquo;단순한 소개에 그치지 않고, 건축물대장과 토지이용계획 등 공공데이터를 면밀히
                대조하여 안전한 계약을 이끕니다. 고객님의 소중한 자산과 첫 출발을 AI와 함께합니다.&rdquo;
              </blockquote>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
