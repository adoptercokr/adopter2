import { 
  Layout, 
  Palette, 
  Code2, 
  Search, 
  Headset, 
  Rocket, 
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Share2,
  Globe,
  ChevronDown,
  Phone
} from 'lucide-react';

export const NAV_LINKS = [
  { label: '서비스', href: '#services' },
  { label: '요금 안내', href: '#pricing' },
  { label: '자주 묻는 질문', href: '#faq' },
];

export const SERVICES = [
  {
    id: 1,
    title: '기획 및 브랜딩',
    description: '비즈니스의 본질을 꿰뚫는 전략을 수립합니다. 단순한 디자인을 넘어 브랜드의 가치를 전달합니다.',
    icon: Layout,
    tags: ['시장 분석', 'UX 전략'],
    span: 'md:col-span-2',
    color: 'bg-surface-container'
  },
  {
    id: 2,
    title: '고도화된 디자인',
    description: '트렌디하고 감각적인 UI를 통해 고객의 시선을 사로잡습니다. 프리미엄 이미지를 구축하는 최상의 퀄리티.',
    icon: Palette,
    span: 'md:col-span-2',
    color: 'primary-gradient',
    darkText: false
  },
  {
    id: 3,
    title: '안정적인 개발',
    description: '속도와 안정성을 최우선으로 최신 스택을 활용한 고성능 웹을 구축합니다.',
    icon: Code2,
    span: 'md:col-span-1',
    color: 'bg-surface-container'
  },
  {
    id: 4,
    title: 'SEO 최적화',
    description: '검색 엔진 상위 노출을 위한 정밀한 기술적 SEO와 콘텐츠 전략을 실행합니다.',
    icon: Search,
    span: 'md:col-span-2',
    color: 'bg-surface-container',
    showRank: true
  },
  {
    id: 5,
    title: '상시 관리',
    description: '런칭 후에도 지속적인 업데이트와 모니터링으로 성장을 돕습니다.',
    icon: Headset,
    span: 'md:col-span-1',
    color: 'bg-surface-container'
  }
];

export const PORTFOLIO = [
  {
    title: 'Luxury Living Brand',
    description: '매출 240% 상승 및 브랜드 이미지 리뉴얼 성공',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200',
    category: '브랜딩 + 웹개발'
  },
  {
    title: 'Next-Gen Fintech Platform',
    description: '사용자 친화적 UI로 월간 활성 이용자 15만 돌파',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200',
    category: '앱 플랫폼 구축'
  }
];

export const PRICING = [
  {
    name: '실속형',
    price: '월 1.9만~',
    description: '초기 스타트업 및 소상공인을 위한 필수 패키지',
    features: ['반응형 웹사이트 1페이지', '기본 SEO 세팅', '모바일 최적화'],
    buttonText: '시작하기',
    popular: false
  },
  {
    name: '기본형',
    price: '월 4.9만~',
    description: '확장성을 고려한 본격적인 비즈니스 성장 패키지',
    features: [
      '맞춤형 웹사이트 5페이지 내외',
      '관리자 페이지 제공',
      '네이버/구글 검색 노출',
      '카카오 알림톡 연동'
    ],
    buttonText: '상담 예약',
    popular: true
  },
  {
    name: '고급형',
    price: '별도 문의',
    description: '독창적인 브랜드 경험과 고도화된 기능이 필요한 기업',
    features: ['풀 커스텀 디자인 & 개발', '데이터 분석 대시보드', '전담 매니저 유지보수'],
    buttonText: '커스텀 요청',
    popular: false
  }
];

export const FAQS = [
  {
    question: '제작 기간은 얼마나 걸리나요?',
    answer: '프로젝트의 규모에 따라 다르지만, 일반적으로 실속형은 1주일, 기본형은 2-4주일 정도 소요됩니다.'
  },
  {
    question: '제작 후 직접 수정이 가능한가요?',
    answer: '네, 누구나 쉽게 관리할 수 있는 관리자 페이지를 기본 제공해 드립니다. 텍스트나 이미지 교체는 직접 가능합니다.'
  },
  {
    question: '유지보수 비용은 어떻게 되나요?',
    answer: '월 기본 관리비에는 서버 호스팅과 보안 업데이트가 포함되어 있으며, 고객님의 선택 사양에 따라 달라집니다.'
  }
];
