export type PropertyCategory = '전체' | '아파트' | '상가·사무실' | '오피스텔';
export type DealType = '전체' | '매매' | '전세' | '월세';

export type ReportBadgeType =
  | '시세 안정권'
  | '핵심 상권'
  | '전세 선호권'
  | '오피스 밀집'
  | '1~2인 인기'
  | '수익형 주목';

export interface AreaReportItem {
  id: string;
  title: string;
  category: Exclude<PropertyCategory, '전체'>;
  dealType: Exclude<DealType, '전체'>;
  priceRangeDisplay: string;
  priceRangeShort: string;
  badge: ReportBadgeType;
  district: string;
  areaScope: string;
  standardBasis: string;
  demandProfile: string;
  keyMetricLabel: string;
  keyMetricValue: string;
  trafficNote: string;
  turnoverNote: string;
  recommendedFor: string;
  imageUrl: string;
  aiComment: string;
  keywords: string[];
  aiReport: {
    lowRangeLabel: string;
    midRangeLabel: string;
    highRangeLabel: string;
    rangeHighlightLabel: string;
    lowBarPercent: number;
    highBarPercent: number;
    rightsChecklist: string;
    locationSummary: string;
    highlights: string[];
  };
}

export interface MarketBriefingCardData {
  id: string;
  title: string;
  subtitle: string;
  metricValue: string;
  metricUnit: string;
  trendDirection: 'up' | 'down';
  trendLabel: string;
  trendColor: 'red' | 'blue';
  iconType: 'valuation' | 'curation' | 'location';
  detailHeadline: string;
  detailPoints: {
    label: string;
    value: string;
    note: string;
  }[];
  summaryNote: string;
}

export const AREA_REPORTS: AreaReportItem[] = [
  {
    id: 'report-1',
    title: '치평동 상무시민공원 생활권 아파트',
    category: '아파트',
    dealType: '매매',
    priceRangeDisplay: '매매 5.5억 ~ 6.1억대',
    priceRangeShort: '5.5억 ~ 6.1억대',
    badge: '시세 안정권',
    district: '광주 서구 치평동',
    areaScope: '상무시민공원·상무평화로 인접 주거벨트',
    standardBasis: '전용 84㎡ 기준 (최근 3개월 실거래 구간)',
    demandProfile: '30~40대 실거주 및 갈아타기 수요 밀집',
    keyMetricLabel: '최근 3개월 평균 실거래',
    keyMetricValue: '약 5억 8,500만 원대',
    trafficNote: '상무역 생활권 · 상무대로 차량 진입 우수',
    turnoverNote: '서구 아파트 거래 회전율 상위권 유지',
    recommendedFor: '공원 조망과 실거주 환금성을 중시하는 매수자',
    imageUrl: '/src/assets/images/listing_chipyeong_apt_1796520674916.jpg',
    aiComment: '최근 3개월 실거래 하단 지지선 견고, 공원 인접·신축급 단지 중심 선호 뚜렷',
    keywords: ['치평동', '상무지구', '상무시민공원', '아파트', '매매', '공원뷰', '실거주'],
    aiReport: {
      lowRangeLabel: '5.5억 (저층·기본형)',
      midRangeLabel: '5.85억 (평균 실거래)',
      highRangeLabel: '6.1억 (고층·공원뷰)',
      rangeHighlightLabel: '전용 84㎡ 실거래 구간: 5.5억 ~ 6.1억 원',
      lowBarPercent: 72,
      highBarPercent: 92,
      rightsChecklist: '계약 전 등기부상 근저당 설정 비율 및 확장·유상옵션 승계 여부 필수 대조',
      locationSummary: '상무시민공원 도보권 녹지축과 치평초·중 통학권, 상무지구 편의시설 인접',
      highlights: [
        '층수·향·공원 조망 여부에 따라 동일 평형 내 시세 편차 약 4~7% 형성',
        '급매 소화 이후 실거주 중심의 안정적인 거래 흐름 지속',
        '맞춤 의뢰 시 최근 실거래가 이하 조건의 확인 매물 우선 탐색 가능',
      ],
    },
  },
  {
    id: 'report-2',
    title: '상무중앙로 대로변 1층 핵심 상권',
    category: '상가·사무실',
    dealType: '월세',
    priceRangeDisplay: '월세 3~5천 / 220~300만대',
    priceRangeShort: '3~5천 / 220~300만대',
    badge: '핵심 상권',
    district: '광주 서구 치평동',
    areaScope: '상무중앙로·상무역 도보 5분 코너 상권',
    standardBasis: '전용 60~75㎡ (20평대) 1층 기준',
    demandProfile: '직장인·관공서 방문객 평일 주간 유동 최상위',
    keyMetricLabel: '평당 평균 임대료 구간',
    keyMetricValue: '평당 11만 ~ 14.5만 원대',
    trafficNote: '상무역 도보 2~5분 · 광주시청 및 금융가 인접',
    turnoverNote: '대로변 1층 코너 기준 임차 대기 수요 높음',
    recommendedFor: '카페·쇼룸·베이커리·금융·전문 상담 업종 창업자',
    imageUrl: '/src/assets/images/listing_sangmu_retail_1796520676864.jpg',
    aiComment: '평일 점심·퇴근 유동인구 서구 최상위 블록, 전면 가시성 우수한 코너 입지 주목',
    keywords: ['상무지구', '상무중앙로', '상무역', '치평동', '상가', '1층', '코너', '대로변 상권', '월세', '카페'],
    aiReport: {
      lowRangeLabel: '월 220만 (이면·내측)',
      midRangeLabel: '월 260만 (대로변 평균)',
      highRangeLabel: '월 300만+ (양면 코너)',
      rangeHighlightLabel: '전용 20평대 1층 월세 구간: 220만 ~ 300만 원',
      lowBarPercent: 68,
      highBarPercent: 94,
      rightsChecklist: '근린생활시설 1·2종 용도 적합성, 정화조 용량 및 건축물대장 위반 여부 사전 검증 필수',
      locationSummary: '반경 300m 내 오피스 종사자 1만 4천여 명 및 관공서·금융기관 배후수요 밀집',
      highlights: [
        '전면 폭과 주차 지원 여부에 따라 매출 및 권리금 형성 차이 뚜렷',
        '신규 입점 시 렌트프리(무상 임대기간) 및 원상복구 특약 협의 핵심',
        '희망 업종과 예산을 알려주시면 상권 데이터 기반 확인 상가 매칭 가능',
      ],
    },
  },
  {
    id: 'report-3',
    title: '치평동 학세권 대단지 아파트 전세권',
    category: '아파트',
    dealType: '전세',
    priceRangeDisplay: '전세 4.0억 ~ 4.6억대',
    priceRangeShort: '4.0억 ~ 4.6억대',
    badge: '전세 선호권',
    district: '광주 서구 치평동',
    areaScope: '치평동 초·중학교 인접 공원형 대단지권',
    standardBasis: '전용 84㎡ 기준 (최근 전세 실거래 구간)',
    demandProfile: '학령기 자녀 가구 및 신혼부부 실거주 중심',
    keyMetricLabel: '평균 전세가율 구간',
    keyMetricValue: '매매가 대비 약 66% ~ 71%',
    trafficNote: '초·중 도보 통학권 및 대형마트·생활편의시설 인접',
    turnoverNote: '이사철·방학 시즌 전세 물량 빠른 소진',
    recommendedFor: '보증보험 가입 가능한 안전 전세를 찾는 실수요자',
    imageUrl: '/src/assets/images/listing_thesharp_apt_1796520676293.jpg',
    aiComment: '지상 차 없는 공원형 단지 선호도 높음 · HUG 보증보험 안전 구간 중심 분석',
    keywords: ['치평동', '아파트', '전세', '학세권', '대단지', '안심전세', '신혼부부'],
    aiReport: {
      lowRangeLabel: '4.0억 (저층·비확장)',
      midRangeLabel: '4.3억 (표준 전세 시세)',
      highRangeLabel: '4.6억 (고층·신축급)',
      rangeHighlightLabel: '전용 84㎡ 전세 실거래 구간: 4.0억 ~ 4.6억 원',
      lowBarPercent: 74,
      highBarPercent: 90,
      rightsChecklist: '선순위 근저당 유무, 국세·지방세 완납 여부 및 HUG 전세보증보험 가입 요건 사전 체크',
      locationSummary: '초·중학교 도보 5분 내 통학권과 학원가·대형마트를 갖춘 안정적 주거 환경',
      highlights: [
        '전세가율 70% 내외로 깡통전세 리스크가 낮은 안전 구간 유지',
        '4Bay 판상형·지하 주차장 직결 구조 단지의 임차 선호도 최상위',
        '입주 희망 시기와 대출 조건을 남겨주시면 무융자 확인 전세 우선 안내',
      ],
    },
  },
  {
    id: 'report-4',
    title: '상무역 역세권 프라임 오피스 벨트',
    category: '상가·사무실',
    dealType: '월세',
    priceRangeDisplay: '월세 평당 6.4만 ~ 7.3만대',
    priceRangeShort: '평당 6.4만 ~ 7.3만대',
    badge: '오피스 밀집',
    district: '광주 서구 치평동',
    areaScope: '상무역 반경 500m 핵심 업무지구',
    standardBasis: '전용 80~130㎡ (25~40평) 신축·준신축 기준',
    demandProfile: 'IT·스타트업·법무·세무·금융 지점 수요 집중',
    keyMetricLabel: '상무지구 평균 공실률',
    keyMetricValue: '약 4.1% (안정 구간)',
    trafficNote: '상무역 도보 3~5분 · 광주시청·법원 인근 접근성 우수',
    turnoverNote: '인테리어 완비(룸 분리형) 사무실 우선 소진',
    recommendedFor: '10~20인 규모 법인 이전·신규 지사 개설 기업',
    imageUrl: '/src/assets/images/listing_sangmu_office_1796520676690.jpg',
    aiComment: '업무시설 밀집 핵심 벨트, 회의실·냉난방기 구비 여부로 초기 이전비 큰 차이',
    keywords: ['상무지구', '상무역', '사무실', '오피스', '오피스 벨트', '월세', '치평동', '법인'],
    aiReport: {
      lowRangeLabel: '평당 6.4만 (기본형)',
      midRangeLabel: '평당 6.8만 (표준 업무빌딩)',
      highRangeLabel: '평당 7.3만 (신축·역초근접)',
      rangeHighlightLabel: '전용 평당 임대료 구간: 6.4만 ~ 7.3만 원 (관리비 별도)',
      lowBarPercent: 73,
      highBarPercent: 92,
      rightsChecklist: '업무시설 용도 등록 여부, 무료 주차 배정 대수, 부가세·관리비 포함 항목 사전 확인',
      locationSummary: '상무역과 광주시청을 잇는 광주 대표 업무 중심지로 직원 출퇴근 만족도 최상위',
      highlights: [
        '유리 파티션·회의실 인테리어 승계 시 초기 구축비 약 2,000만 원 이상 절감 효과',
        '건물별 자주식 주차 지원 대수와 냉난방 방식(개별/중앙) 비교가 핵심',
        '팀 인원수와 희망 평형을 알려주시면 조건 일치 확인 사무실 리스트 제공',
      ],
    },
  },
  {
    id: 'report-5',
    title: '상무역 도보권 복층·신축 오피스텔',
    category: '오피스텔',
    dealType: '전세',
    priceRangeDisplay: '전세 1.5억 ~ 1.8억대',
    priceRangeShort: '1.5억 ~ 1.8억대',
    badge: '1~2인 인기',
    district: '광주 서구 치평동',
    areaScope: '상무연하로·상무역 초역세권 주거단지',
    standardBasis: '전용 25~39㎡ 복층·1.5룸 기준',
    demandProfile: '상무지구 직장인·공무원 1~2인 가구 수요',
    keyMetricLabel: '월세 전환 시 시세 구간',
    keyMetricValue: '보증금 1천 / 월 65~80만 원대',
    trafficNote: '상무역 도보 3~6분 · 복합쇼핑몰·병원 도보권',
    turnoverNote: '자주식 주차·복층 구조 단지 임차 선호도 1위',
    recommendedFor: '직주근접과 깔끔한 풀옵션 주거를 원하는 1~2인 가구',
    imageUrl: '/src/assets/images/listing_sangmu_officetel_1796520677305.jpg',
    aiComment: '상무역 도보 5분 내 직주근접 수요 탄탄, 복층·자주식 주차 단지 만족도 최상위',
    keywords: ['상무지구', '치평동', '오피스텔', '복층', '역세권 복층', '전세', '월세', '1인가구'],
    aiReport: {
      lowRangeLabel: '1.5억 (원룸·단층)',
      midRangeLabel: '1.65억 (표준 복층형)',
      highRangeLabel: '1.8억 (1.5룸·신축)',
      rangeHighlightLabel: '역세권 복층·1.5룸 전세 구간: 1.5억 ~ 1.8억 원',
      lowBarPercent: 72,
      highBarPercent: 91,
      rightsChecklist: '주거용 전입신고 가능 여부, 신탁등기·선순위 담보 확인 및 보증보험 가입 한도 점검',
      locationSummary: '지하철·버스 환승과 마트·병원·피트니스가 도보 5분 내 집약된 원스톱 생활권',
      highlights: [
        '복층 서비스 면적과 빌트인 가전(건조기·스타일러 등) 옵션에 따른 선호도 격차',
        '기계식 대비 자주식 주차 가능 단지의 임차 유지율이 높게 형성',
        '전세·월세 예산과 입주 시기를 남기시면 안전한 확인 오피스텔만 선별 안내',
      ],
    },
  },
  {
    id: 'report-6',
    title: '상무대로 8차선 수익형 메디컬·상업 권역',
    category: '상가·사무실',
    dealType: '매매',
    priceRangeDisplay: '매매 평당 1,800 ~ 2,300만대',
    priceRangeShort: '평당 1,800 ~ 2,300만대',
    badge: '수익형 주목',
    district: '광주 서구 치평동',
    areaScope: '상무대로 대로변 랜드마크·메디컬 빌딩축',
    standardBasis: '전용 90~150㎡ 중대형 구분상가·오피스 기준',
    demandProfile: '병의원·학원·금융 등 장기 우량 임차 업종 선호',
    keyMetricLabel: '기대 임대수익률 구간',
    keyMetricValue: '연 5.8% ~ 6.6%대 (입지별 상이)',
    trafficNote: '상무대로 8차선 대로변 · 도시철도 2호선 환승 수혜권',
    turnoverNote: '장기 임대차 안정성 중시 투자 수요 꾸준',
    recommendedFor: '안정적 월 현금흐름과 중장기 입지 가치를 보는 매수자',
    imageUrl: '/src/assets/images/listing_sangmu_medical_1796520678462.jpg',
    aiComment: '대로변 가시성·도시철도 2호선 호재 권역, 우량 임차 업종 중심 안정 수익 구간',
    keywords: ['치평동', '상무대로', '대로변 상권', '상가', '사무실', '매매', '수익형', '병의원'],
    aiReport: {
      lowRangeLabel: '평당 1,800만 (중층부)',
      midRangeLabel: '평당 2,050만 (대로변 평균)',
      highRangeLabel: '평당 2,300만 (코너·메디컬)',
      rangeHighlightLabel: '전용 평당 매매 시세 구간: 1,800만 ~ 2,300만 원',
      lowBarPercent: 70,
      highBarPercent: 93,
      rightsChecklist: '기존 임대차계약서 잔여기간·렌트프리 여부, 건물 관리단 장기수선충당금 및 부가세 포괄양수도 검토',
      locationSummary: '광주 핵심 8차선 간선도로 접면 및 향후 도시철도 2호선 환승에 따른 유동인구 확대 기대',
      highlights: [
        '병의원·전문 클리닉·대형 학원 등 장기 임차 비중이 높아 공실 리스크 관리에 유리',
        '실투자금 대비 대출 금리·임대수익률 스프레드 사전 시뮬레이션 필수',
        '희망 투자 규모와 목표 수익률을 남겨주시면 조건 부합 확인 물건 브리핑 제공',
      ],
    },
  },
];

export const MARKET_BRIEFING_CARDS: MarketBriefingCardData[] = [
  {
    id: 'briefing-valuation',
    title: '실거래가 대비 적정가 분석',
    subtitle: '최근 3개월 실거래 데이터 기반 권역별 가격 적정성 진단',
    metricValue: '97.4',
    metricUnit: '% 정합도',
    trendDirection: 'up',
    trendLabel: '전월 대비 +1.8%',
    trendColor: 'red',
    iconType: 'valuation',
    detailHeadline: '광주 서구 치평동·상무지구 3개월 실거래 정밀 분석',
    detailPoints: [
      {
        label: '아파트 84㎡ 평균 적정가 구간',
        value: '5억 5,000만 ~ 6억 1,000만',
        note: '전월 대비 급매 소진으로 하단 지지선 1.4% 상승',
      },
      {
        label: '상무지구 오피스 평당 적정 임대료',
        value: '평당 6.4만 ~ 7.3만 원',
        note: '신축·준신축 기준 공실률 4.1%로 안정세 유지',
      },
      {
        label: '과다 호가 편차 사전 필터링',
        value: '실거래 ±10% 기준 검증',
        note: '객관적 실거래 데이터를 기준으로 적정 거래 구간 안내',
      },
    ],
    summaryNote:
      '국토교통부 실거래가 공개시스템과 건축물대장 데이터를 결합해 감이 아닌 객관적 거래 기준선을 안내합니다.',
  },
  {
    id: 'briefing-curation',
    title: 'AI 권역·유형별 시세 리포트',
    subtitle: '치평동·상무지구 주요 아파트·상가·오피스 핵심 6개 권역 분석',
    metricValue: '6',
    metricUnit: '개 핵심 권역',
    trendDirection: 'down',
    trendLabel: '탐색 시간 평균 -62%',
    trendColor: 'blue',
    iconType: 'curation',
    detailHeadline: '치평동·상무지구 주요 유형별 AI 분석 현황',
    detailPoints: [
      {
        label: '주거 권역 (아파트·오피스텔)',
        value: '3개 권역 분석',
        note: '공원 생활권 매매·학세권 안심 전세·역세권 복층 시세 구간 정리',
      },
      {
        label: '상업·업무 권역 (상가·사무실)',
        value: '3개 권역 분석',
        note: '대로변 1층 상권·프라임 오피스 벨트·수익형 메디컬 축 분석',
      },
      {
        label: '맞춤 의뢰 시 확인 매물 매칭',
        value: '등기·건축물대장 사전 점검',
        note: '홈페이지에 불특정 매물을 노출하지 않고 의뢰 조건에 맞는 실제 확인 매물만 안내',
      },
    ],
    summaryNote:
      '공인중개사법 표시·광고 기준을 준수하여 홈페이지에서는 권역별 객관적 시세 데이터만 제공하며, 의뢰 접수 시 소유주 확인이 완료된 실제 매물을 개별 브리핑합니다.',
  },
  {
    id: 'briefing-location',
    title: '상권·입지 데이터 리포트',
    subtitle: '유동인구, 배후수요, 개발 호재 요약 브리핑',
    metricValue: '42,800',
    metricUnit: '명 / 일평균',
    trendDirection: 'up',
    trendLabel: '전년 동기 대비 +6.4%',
    trendColor: 'red',
    iconType: 'location',
    detailHeadline: '상무중앙로·치평동 핵심 상권 및 교통 호재 요약',
    detailPoints: [
      {
        label: '상무역 반경 500m 직장인 배후수요',
        value: '약 28,400명',
        note: '광주시청·금융기관·민간 오피스 밀집으로 주중 수요 견고',
      },
      {
        label: '핵심 교통 개발 호재',
        value: '도시철도 2호선 환승권',
        note: '상무역 더블 역세권 전환에 따른 유동인구 확대 기대',
      },
      {
        label: '주거·상권 복합 선호도 지수',
        value: '광주 서구 1위',
        note: '상무시민공원 녹지축과 대형 상업시설 동시 접근 가능',
      },
    ],
    summaryNote:
      '단순 호가뿐만 아니라 실제 유동인구, 배후 세대수, 교통·정비사업 일정을 종합 분석해 중장기 입지 가치를 브리핑합니다.',
  },
];
