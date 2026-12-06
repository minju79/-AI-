import { useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Header from './components/Header';
import HeroSearch from './components/HeroSearch';
import MarketBriefing from './components/MarketBriefing';
import ListingGrid from './components/ListingGrid';
import PropertyDetailModal from './components/PropertyDetailModal';
import WhyChooseUs from './components/WhyChooseUs';
import ConsultationForm, { PrefillInquiry } from './components/ConsultationForm';
import OfficeProfile from './components/OfficeProfile';
import FooterAndFloating from './components/FooterAndFloating';
import {
  AREA_REPORTS,
  PropertyCategory,
  DealType,
  AreaReportItem,
} from './data/properties';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<PropertyCategory>('전체');
  const [selectedDealType, setSelectedDealType] = useState<DealType>('전체');
  const [keyword, setKeyword] = useState('');
  const [activeReport, setActiveReport] = useState<AreaReportItem | null>(null);
  const [consultPrefill, setConsultPrefill] = useState<PrefillInquiry | null>(null);
  const [kakaoModalOpen, setKakaoModalOpen] = useState(false);

  const filteredReports = useMemo(() => {
    const query = keyword.trim().toLowerCase();

    return AREA_REPORTS.filter((item) => {
      if (selectedCategory !== '전체' && item.category !== selectedCategory) {
        return false;
      }
      if (selectedDealType !== '전체' && item.dealType !== selectedDealType) {
        return false;
      }
      if (query) {
        const searchable = [
          item.title,
          item.category,
          item.dealType,
          item.district,
          item.areaScope,
          item.badge,
          item.aiComment,
          ...item.keywords,
        ]
          .join(' ')
          .toLowerCase();
        return searchable.includes(query);
      }
      return true;
    });
  }, [selectedCategory, selectedDealType, keyword]);

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSearchSubmit = () => {
    scrollToSection('#listings');
  };

  const handleResetFilters = () => {
    setSelectedCategory('전체');
    setSelectedDealType('전체');
    setKeyword('');
  };

  const handleInquireReport = (report: AreaReportItem) => {
    setActiveReport(null);
    setConsultPrefill({
      region: `${report.title} (${report.district})`,
      propertyType: report.category,
      dealCondition: report.priceRangeDisplay,
      memo: `[${report.title}] 권역에서 현재 거래 가능한 실제 확인 매물 안내 부탁드립니다.`,
      timestamp: Date.now(),
    });
    setTimeout(() => {
      scrollToSection('#consult');
    }, 120);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F2F4F6] text-[#191F28]">
        <Header onOpenConsult={() => scrollToSection('#consult')} />

        <main>
          <HeroSearch
            selectedCategory={selectedCategory}
            selectedDealType={selectedDealType}
            keyword={keyword}
            onCategoryChange={setSelectedCategory}
            onDealTypeChange={setSelectedDealType}
            onKeywordChange={setKeyword}
            onSearchSubmit={handleSearchSubmit}
          />

          <MarketBriefing />

          <ListingGrid
            reports={filteredReports}
            totalCount={AREA_REPORTS.length}
            selectedCategory={selectedCategory}
            selectedDealType={selectedDealType}
            keyword={keyword}
            onCategoryChange={setSelectedCategory}
            onResetFilters={handleResetFilters}
            onSelectReport={setActiveReport}
          />

          <WhyChooseUs />

          <ConsultationForm prefill={consultPrefill} />

          <OfficeProfile onOpenKakao={() => setKakaoModalOpen(true)} />
        </main>

        <FooterAndFloating
          onJumpToConsult={() => scrollToSection('#consult')}
          kakaoModalOpen={kakaoModalOpen}
          onKakaoModalOpenChange={setKakaoModalOpen}
        />

        <PropertyDetailModal
          report={activeReport}
          onClose={() => setActiveReport(null)}
          onInquireReport={handleInquireReport}
        />
      </div>
    </MotionConfig>
  );
}
