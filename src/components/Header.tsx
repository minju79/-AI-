import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TOSS_BUTTON_SPRING, TOSS_BUTTON_TAP } from '../lib/motionPresets';

interface HeaderProps {
  onOpenConsult: () => void;
}

const NAV_ITEMS = [
  { label: 'AI 단지·상권 분석', href: '#listings' },
  { label: 'AI 시세·데이터 리포트', href: '#market-briefing' },
  { label: 'AI 맞춤 의뢰', href: '#consult' },
  { label: '중개 인사이트', href: '#insights' },
  { label: '사무소 소개', href: '#about' },
];

export default function Header({ onOpenConsult }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-md shadow-[0_1px_0_rgba(25,31,40,0.06)]'
          : 'bg-white/70 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1140px] items-center justify-between gap-6 px-5 sm:px-6">
        {/* Zone 1: Brand wordmark + crisp Toss-blue geometric mark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3182F6] rounded-lg"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#3182F6] text-white shadow-[0_4px_12px_rgba(49,130,246,0.28)]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 11.2L12 4.5L20 11.2V19.2C20 19.86 19.46 20.4 18.8 20.4H14.5V14.8C14.5 14.14 13.96 13.6 13.3 13.6H10.7C10.04 13.6 9.5 14.14 9.5 14.8V20.4H5.2C4.54 20.4 4 19.86 4 19.2V11.2Z"
                fill="currentColor"
              />
              <circle cx="17.5" cy="6.5" r="2.2" fill="#90C2FF" />
            </svg>
          </span>
          <span className="text-[17px] font-bold tracking-[-0.025em] text-[#191F28]">
            모든AI부동산중개사무소
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="주요 메뉴" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="text-[15px] font-medium text-[#4E5968] hover:text-[#191F28] transition-colors whitespace-nowrap shrink-0 py-1 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3182F6]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Sibling brand link (nadooai.kr) + Primary CTA button + mobile menu trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="https://nadooai.kr"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="나두AI 모바일 대문·광주 개발 지도 (nadooai.kr) 새 창으로 열기"
            className="hidden md:inline-flex lg:hidden xl:inline-flex items-center gap-1 rounded-[12px] px-3 py-2.5 text-[14px] font-semibold text-[#4E5968] transition-colors duration-150 hover:bg-[#F2F4F6] hover:text-[#1B64DA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3182F6]"
          >
            나두AI.kr
            <svg
              aria-hidden="true"
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17 17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </a>

          <motion.button
            type="button"
            whileTap={TOSS_BUTTON_TAP}
            transition={TOSS_BUTTON_SPRING}
            onClick={onOpenConsult}
            className="rounded-[12px] bg-[#3182F6] px-4 py-2.5 text-[14px] font-semibold text-white transition-colors duration-150 hover:bg-[#1B64DA] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3182F6] focus-visible:ring-offset-2"
          >
            AI 매물 의뢰
          </motion.button>

          <motion.button
            type="button"
            whileTap={TOSS_BUTTON_TAP}
            transition={TOSS_BUTTON_SPRING}
            aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-[12px] text-[#4E5968] hover:bg-[#F2F4F6] lg:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3182F6]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[#E5E8EB] bg-white/95 backdrop-blur-lg px-5 py-4 lg:hidden shadow-[0_12px_32px_rgba(25,31,40,0.08)]"
          >
            <nav className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="rounded-[12px] px-3.5 py-3 text-[15px] font-semibold text-[#333D4B] hover:bg-[#F2F4F6] hover:text-[#191F28] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="https://nadooai.kr"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-1 flex items-center justify-between rounded-[12px] bg-[#E8F3FF] px-3.5 py-3 text-[15px] font-semibold text-[#1B64DA] transition-colors hover:bg-[#D9E9FC]"
              >
                <span className="flex flex-wrap items-baseline gap-x-2">
                  NADOO_AI 바로가기
                  <span className="text-[12.5px] font-medium text-[#5B8DC7]">
                    광주 개발·상권 지도 · AI 실무
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
