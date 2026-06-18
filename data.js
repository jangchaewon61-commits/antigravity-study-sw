// Chugumi.me - 데이터 구성 모듈 (data.js)

// 1. 추구미 유형 정의 (8개)
const CHUGUMI_TYPES = {
  Pure_Minimal: {
    id: "Pure_Minimal",
    name: "피어 미니멀 (Pure Minimal)",
    title: "정갈하고 담백한 여백의 미학",
    description: "불필요한 디테일을 배제하고 본질에 집중하는 스타일입니다. 화이트, 베이지, 뉴트럴 톤의 차분한 색감과 간결한 실루엣을 추구하며, 깨끗하고 자연스러운 무드를 자아냅니다.",
    hashtags: ["#미니멀룩", "#뉴트럴톤", "#꾸안꾸", "#클린뷰티", "#지속가능패션"],
    moodImages: [
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=600&q=80", // 린넨 감성
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=600&q=80", // 베이지/화이트 톤
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=600&q=80"  // 미니멀 바지 실루엣
    ]
  },
  Y2K_Cyber: {
    id: "Y2K_Cyber",
    name: "Y2K 사이버 (Y2K Cyber)",
    title: "세기말 테크노 감성과 힙한 아카이브",
    description: "2000년대 테크노 낙관주의와 사이버 감성을 현대적으로 재해석한 스타일입니다. 메탈릭 실버, 유광 레더, 로우라이즈, 고글 선글라스 등 미래지향적이면서도 레트로한 반항기를 연출합니다.",
    hashtags: ["#세기말감성", "#메탈릭실버", "#글래시립", "#사이버펑크", "#스트릿웨어"],
    moodImages: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80", // 힙스터 스트릿
      "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&w=600&q=80", // 실버 테크노/고글/네온
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=600&q=80"  // Y2K 팝 감성
    ]
  },
  Glow_Highteen: {
    id: "Glow_Highteen",
    name: "글로우 하이틴 (Glow Highteen)",
    title: "통통 튀는 캔디처럼 사랑스럽고 힙하게",
    description: "미국 하이틴 영화 속 퀸카 같은 화사함과 발랄함을 갖춘 스타일입니다. 비비드한 파스텔 컬러, 프레피 체크 스커트, 촉촉하고 생기 가득한 메이크업으로 에너제틱한 아우라를 뿜어냅니다.",
    hashtags: ["#하이틴룩", "#프레피룩", "#글로우뷰티", "#핑크캔디", "#발랄한생기"],
    moodImages: [
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=600&q=80", // 파스텔/글로우
      "https://images.unsplash.com/photo-1518049362265-d5b2a6467637?auto=format&fit=crop&w=600&q=80", // 리본/블링
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80"  // 사랑스러운 핑크 무드
    ]
  },
  Dark_Aesthetic: {
    id: "Dark_Aesthetic",
    name: "다크 에스테틱 (Dark Aesthetic)",
    title: "고혹적이고 딥한 다크 판타지",
    description: "고딕 예술 and 미스터리한 분위기에서 영감을 얻은 고혹적이고 깊이 있는 스타일입니다. 올 블랙 가죽 재킷, 시스루 레이스, 볼드한 실버 액세서리와 퇴폐적인 음영 립/아이 메이크업이 주를 이룹니다.",
    hashtags: ["#고스룩", "#시크블랙", "#스모키메이크업", "#레더자켓", "#다크판타지"],
    moodImages: [
      "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?auto=format&fit=crop&w=600&q=80", // 고스/가죽
      "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=600&q=80", // 퇴폐적이고 매혹적인 무드
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80"  // 올블랙 레더
    ]
  },
  Old_Money: {
    id: "Old_Money",
    name: "올드머니 (Old Money)",
    title: "귀티가 흐르는 조용한 럭셔리",
    description: "로고를 드러내지 않는 클래식하고 고급스러운 스타일입니다. 울, 캐시미어, 실크 등 최고급 소재의 테일러드 아웃핏과 자연스럽게 이목구비를 밝혀주는 투명하고 우아한 메이크업이 매력적입니다.",
    hashtags: ["#올드머니룩", "#조용한럭셔리", "#클래식뷰티", "#트위드재킷", "#귀티무드"],
    moodImages: [
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80", // 럭셔리 리조트/크루즈 패션
      "https://images.unsplash.com/photo-1608063615781-e2ef8c73d114?auto=format&fit=crop&w=600&q=80", // 트위드 자켓
      "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=600&q=80"  // 귀티나는 정돈된 무드
    ]
  },
  Street_Grunge: {
    id: "Street_Grunge",
    name: "스트리트 그란지 (Street Grunge)",
    title: "자유로운 반항아의 힙한 빈티지",
    description: "길거리 감성의 오버사이즈 실루엣과 바랜 듯한 워싱 디테일이 돋보이는 힙한 스타일입니다. 데미지 팬츠, 카고 디테일, 그런지 락 밴드 티셔츠와 스머지 립으로 쿨하고 자유로운 매력을 발산합니다.",
    hashtags: ["#그란지룩", "#스트릿웨어", "#오버사이즈", "#빈티지감성", "#스머지메이크업"],
    moodImages: [
      "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=600&q=80", // 그런지 오버핏
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=600&q=80", // 스트릿 그래피티
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=600&q=80"  // 힙스터 카고/워커
    ]
  },
  Romantic_Coquette: {
    id: "Romantic_Coquette",
    name: "로맨틱 코케트 (Romantic Coquette)",
    title: "레이스와 리본이 자아내는 소녀의 동화",
    description: "로맨틱하고 키치하며, 극도로 소녀스러운 빈티지 감성을 자극하는 스타일입니다. 러플, 레이스, 리본 디테일과 맑고 뽀얀 핑크빛 치크로 몽환적이면서 사랑스러운 무드를 자아냅니다.",
    hashtags: ["#코케트룩", "#리본레이스", "#소녀감성", "#러블리치크", "#몽환무드"],
    moodImages: [
      "https://images.unsplash.com/photo-1518049362265-d5b2a6467637?auto=format&fit=crop&w=600&q=80", // 리본/레이스 소품
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80", // 파스텔 핑크/프릴
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80"  // 몽환 생기 블러셔
    ]
  },
  City_Boy: {
    id: "City_Boy",
    name: "시티 보이 (City Boy)",
    title: "루즈한 여유로움 속의 도회적 소년미",
    description: "일본 잡지 뽀빠이(POPEYE)에서 비롯된, 루즈하고 편안한 어반 라이프스타일 웨어입니다. 넉넉한 핏의 셔츠와 와이드 치노 팬츠, 비니와 스니커즈로 도심 속의 편안하고 캐주얼한 소년미를 나타냅니다.",
    hashtags: ["#시티보이룩", "#아메카지", "#오버핏셔츠", "#치노팬츠", "#소년미"],
    moodImages: [
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=600&q=80", // 바스락 오버핏 블루 셔츠
      "https://images.unsplash.com/photo-1517462964-21fdcec3f25b?auto=format&fit=crop&w=600&q=80", // 도심 자전거
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80"  // 편안한 와이드/치노핏
    ]
  }
};

// 2. 밸런스 게임 질문 데이터 (8개)
// 각 이미지는 특정 추구미에 대한 가중치(weights)를 가지고 있음
const QUESTIONS = [
  {
    id: 1,
    title: "내 방의 인테리어를 꾸민다면, 더 끌리는 공간은?",
    optionA: {
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80", // 미니멀 모던 인테리어
      label: "여백이 있고 차분한 화이트&우드 톤 공간",
      weights: { Pure_Minimal: 2, Old_Money: 1, City_Boy: 1 }
    },
    optionB: {
      image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80", // 화려하거나 힙한 네온/빈티지 포스터 방
      label: "유니크한 조명과 키치한 소품이 가득한 힙한 공간",
      weights: { Y2K_Cyber: 1, Glow_Highteen: 2, Romantic_Coquette: 1, Street_Grunge: 1 }
    }
  },
  {
    id: 2,
    title: "오늘 약속에 입고 나갈 아우터, 당신의 선택은?",
    optionA: {
      image: "prd_images/image6.jpeg", // 우아한 트위드 자켓 (PRD 사진)
      label: "우아하고 화사한 짜임의 트위드 자켓",
      weights: { Old_Money: 2, Glow_Highteen: 1, Romantic_Coquette: 1 }
    },
    optionB: {
      image: "prd_images/image5.jpeg", // 세련된 롱 코트 (PRD 사진)
      label: "클래식하고 실루엣이 딱 떨어지는 롱 코트",
      weights: { Pure_Minimal: 2, Old_Money: 2, City_Boy: 1 }
    }
  },
  {
    id: 3,
    title: "주말 오후, 산책하면서 들을 플리(Playlist)의 분위기는?",
    optionA: {
      image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=600&q=80", // 어쿠스틱 그랜드 피아노
      label: "어쿠스틱, 잔잔한 인디 혹은 차분한 피아노 연주곡",
      weights: { Pure_Minimal: 1, Old_Money: 2, City_Boy: 1 }
    },
    optionB: {
      image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80", // 에너제틱 콘서트/팝
      label: "베이스가 둥둥 울리는 신나는 하이틴 팝 혹은 힙합",
      weights: { Glow_Highteen: 2, Y2K_Cyber: 2, Street_Grunge: 1 }
    }
  },
  {
    id: 4,
    title: "가장 선호하는 립 메이크업 텍스처는?",
    optionA: {
      image: "prd_images/image4.jpeg", // 글로우 틴트 (PRD 사진)
      label: "이슬을 머금은 듯 탱글탱글하고 맑게 반짝이는 글로우 틴트",
      weights: { Glow_Highteen: 2, Romantic_Coquette: 2, Pure_Minimal: 1 }
    },
    optionB: {
      image: "prd_images/image3.jpeg", // 매트 립스틱 (PRD 사진)
      label: "밀착력 있고 뽀송뽀송하게 물드는 시크한 매트 립스틱",
      weights: { Dark_Aesthetic: 2, Old_Money: 1, Street_Grunge: 2, City_Boy: 1 }
    }
  },
  {
    id: 5,
    title: "외출할 때 꼭 하나만 챙겨야 한다면?",
    optionA: {
      image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=600&q=80", // 깔끔한 선글라스/안경
      label: "미니멀한 무테 안경 혹은 클래식 프레임 안경",
      weights: { City_Boy: 2, Pure_Minimal: 2, Old_Money: 1 }
    },
    optionB: {
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80", // 볼드하고 반짝이는 악세서리
      label: "블링블링한 비즈 초커나 볼드한 실버 레이어드 목걸이",
      weights: { Y2K_Cyber: 2, Romantic_Coquette: 2, Glow_Highteen: 1, Dark_Aesthetic: 1 }
    }
  },
  {
    id: 6,
    title: "더 입고 싶은 워너비 하의 스타일링은?",
    optionA: {
      image: "prd_images/image2.jpeg", // 블랙 슬랙스 (PRD 사진)
      label: "세련되고 시크하게 떨어지는 핀터레스트풍 블랙 슬랙스",
      weights: { Pure_Minimal: 2, Old_Money: 2 }
    },
    optionB: {
      image: "prd_images/image1.jpeg", // 로우라이즈 데님 (PRD 사진)
      label: "자라(ZARA) 감성의 트렌디한 로우라이즈 부츠컷 데님",
      weights: { Street_Grunge: 2, Y2K_Cyber: 2, Glow_Highteen: 1 }
    }
  },
  {
    id: 7,
    title: "자주 쓰거나 가지고 싶은 향수의 분위기는?",
    optionA: {
      image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80", // 깨끗한 코튼/우드 향
      label: "비누향, 린넨, 혹은 갓 베어낸 나무향 같은 은은한 살냄새",
      weights: { Pure_Minimal: 2, City_Boy: 2, Old_Money: 1 }
    },
    optionB: {
      image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=600&q=80", // 매혹적인 니치 향수
      label: "바닐라 코코넛, 달콤한 솜사탕 혹은 묵직하고 매혹적인 스파이시 앰버 향",
      weights: { Glow_Highteen: 1, Romantic_Coquette: 2, Dark_Aesthetic: 2 }
    }
  },
  {
    id: 8,
    title: "친구와 주말을 보낸다면 가고 싶은 공간은?",
    optionA: {
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80", // 모던한 편집샵/미술관
      label: "조용하고 감각적인 에스프레소 바 혹은 차분한 미술 전시관",
      weights: { Pure_Minimal: 1, Old_Money: 2, City_Boy: 1 }
    },
    optionB: {
      image: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=600&q=80", // 시끌벅적 힙한 펍/빈티지 마켓
      label: "LP가 가득한 빈티지 펍 혹은 유니크한 성수동 편집샵",
      weights: { Y2K_Cyber: 1, Glow_Highteen: 1, Street_Grunge: 2, Dark_Aesthetic: 1 }
    }
  }
];

// 3. 상품 데이터베이스 (PRODUCTS)
// 카테고리: outer, top, bottom, beauty
// beauty의 세부 카테고리(subCategory): lip, eye, blush
// 각 상품별 대체 상품 풀을 마련하고, 데이터 부족 시 Basic 태그 상품으로 예외 처리함.
const PRODUCTS = [
  // --- Basic 태그 상품 (Fallback 예외처리용) ---
  {
    id: "basic_outer",
    name: "에센셜 오버핏 가디건",
    brand: "무신사 스탠다드",
    imageUrl: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://www.musinsa.com",
    category: "outer",
    chugumiTags: ["Basic"],
    personalColor: "Neutral",
    desc: "어느 코디에나 가볍게 걸치기 좋은 오버사이즈 니트 가디건입니다."
  },
  {
    id: "basic_top",
    name: "수피마 에센셜 라운드 티셔츠 (블랙/화이트)",
    brand: "무신사 스탠다드",
    imageUrl: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://www.musinsa.com",
    category: "top",
    chugumiTags: ["Basic"],
    personalColor: "Neutral",
    desc: "부드러운 터치감과 깔끔한 핏의 기본 면 티셔츠입니다."
  },
  {
    id: "basic_bottom",
    name: "데일리 스트레이트 블랙 데님",
    brand: "토피",
    imageUrl: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://www.musinsa.com",
    category: "bottom",
    chugumiTags: ["Basic"],
    personalColor: "Neutral",
    desc: "자연스러운 워싱감과 편안한 실루엣을 자아내는 스트레이트 핏 청바지입니다."
  },
  {
    id: "basic_lip",
    name: "컬러 이슬 글로우 립 틴트",
    brand: "롬앤",
    imageUrl: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://romand.co.kr",
    category: "beauty",
    subCategory: "lip",
    chugumiTags: ["Basic"],
    personalColor: "Neutral",
    desc: "건조함 없이 입술에 자연스러운 생기와 맑은 유리알 광을 올려주는 에센셜 틴트입니다."
  },

  // --- 1. Pure Minimal 상품군 ---
  {
    id: "pm_outer_1",
    name: "캐시미어 블렌드 라운드 카디건 (크림)",
    brand: "어나더오피스",
    imageUrl: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://anotheroffice.co.kr",
    category: "outer",
    chugumiTags: ["Pure_Minimal", "Old_Money"],
    personalColor: "Neutral",
    desc: "포근한 캐시미어 함유로 고급스럽고 미니멀한 무드의 카디건"
  },
  {
    id: "pm_top_1",
    name: "에센셜 오버핏 옥스포드 셔츠",
    brand: "무인양품",
    imageUrl: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://www.muji.com",
    category: "top",
    chugumiTags: ["Pure_Minimal", "City_Boy"],
    personalColor: "Neutral",
    desc: "단정하고 자연스럽게 핏되는 미니멀 셔츠의 정석"
  },
  {
    id: "pm_bottom_1",
    name: "코튼 와이드 플리츠 슬랙스 (베이지)",
    brand: "도큐먼트",
    imageUrl: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://document.com",
    category: "bottom",
    chugumiTags: ["Pure_Minimal", "Old_Money"],
    personalColor: "Neutral",
    desc: "주름 라인이 고급스러우며 담백한 와이드 베이지 슬랙스"
  },

  // --- 2. Y2K Cyber 상품군 ---
  {
    id: "y2k_outer_1",
    name: "메탈릭 크롭 푸퍼 패딩 (실버)",
    brand: "인스턴트펑크",
    imageUrl: "https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://instantfunk.co",
    category: "outer",
    chugumiTags: ["Y2K_Cyber"],
    personalColor: "Cool",
    desc: "세기말 테크노 느낌의 메탈릭 실버 크롭 패딩 자켓"
  },
  {
    id: "y2k_top_1",
    name: "메쉬 레이어드 타투 티셔츠",
    brand: "배드블러드",
    imageUrl: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://badblood.co.kr",
    category: "top",
    chugumiTags: ["Y2K_Cyber", "Street_Grunge"],
    personalColor: "Cool",
    desc: "몸에 핏되며 스포티한 슬릿과 타투 프린팅이 매력적인 탑"
  },
  {
    id: "y2k_bottom_1",
    name: "로우라이즈 카고 와이드 데님팬츠",
    brand: "오도어",
    imageUrl: "https://images.unsplash.com/photo-1604176354204-9268737828e4?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://theodor.co.kr",
    category: "bottom",
    chugumiTags: ["Y2K_Cyber", "Street_Grunge"],
    personalColor: "Neutral",
    desc: "골반에 걸쳐 입는 루즈하고 힙한 카고 주머니 데님"
  },

  // --- 3. Glow Highteen 상품군 ---
  {
    id: "gh_outer_1",
    name: "크롭 체크 트위드 자켓 (베이비핑크)",
    brand: "글로니",
    imageUrl: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://glowny.co.kr",
    category: "outer",
    chugumiTags: ["Glow_Highteen", "Romantic_Coquette"],
    personalColor: "Cool",
    desc: "러블리하고 톡톡 튀는 핑크 프레피 감성의 크롭 자켓"
  },
  {
    id: "gh_top_1",
    name: "코튼 베이비 카라 크롭 반팔티",
    brand: "쓰리타임즈",
    imageUrl: "https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://threetimes.kr",
    category: "top",
    chugumiTags: ["Glow_Highteen", "Romantic_Coquette"],
    personalColor: "Neutral",
    desc: "칼라 배색 포인트와 핏한 실루엣의 크롭 티셔츠"
  },
  {
    id: "gh_bottom_1",
    name: "에이라인 테니스 플리츠 미니스커트",
    brand: "글로니",
    imageUrl: "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://glowny.co.kr",
    category: "bottom",
    chugumiTags: ["Glow_Highteen"],
    personalColor: "Neutral",
    desc: "경쾌한 하이틴 룩을 완성하는 베이직 플리츠 숏스커트"
  },

  // --- 4. Dark Aesthetic 상품군 ---
  {
    id: "da_outer_1",
    name: "헤비 비건레더 오버핏 블루종 (블랙)",
    brand: "노이어",
    imageUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://noier.co.kr",
    category: "outer",
    chugumiTags: ["Dark_Aesthetic", "Y2K_Cyber"],
    personalColor: "Neutral",
    desc: "볼드하고 퇴폐적인 실루엣을 자아내는 시크 가죽 블루종"
  },
  {
    id: "da_top_1",
    name: "슬릿 드레이프 크롭 탑 (다크그레이)",
    brand: "쓰리타임즈",
    imageUrl: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://threetimes.kr",
    category: "top",
    chugumiTags: ["Dark_Aesthetic"],
    personalColor: "Cool",
    desc: "비정형 슬릿 포인트와 불규칙 셔링이 들어간 다크 감성의 상의"
  },
  {
    id: "da_bottom_1",
    name: "디스트로이드 레이스업 레이어드 락 스커트팬츠",
    brand: "오도어",
    imageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://theodor.co.kr",
    category: "bottom",
    chugumiTags: ["Dark_Aesthetic", "Street_Grunge"],
    personalColor: "Neutral",
    desc: "스커트와 팬츠가 레이어드되어 고스락 감성을 더한 하의"
  },

  // --- 5. Old Money 상품군 ---
  {
    id: "om_outer_1",
    name: "클래식 테일러드 트위드 리치 자켓 (네이비)",
    brand: "아비에무아",
    imageUrl: "https://images.unsplash.com/photo-1608063615781-e2ef8c73d114?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://aviemuah.com",
    category: "outer",
    chugumiTags: ["Old_Money"],
    personalColor: "Neutral",
    desc: "로고 없이도 고급스러운 원사 질감이 돋보이는 프렌치 트위드 자켓"
  },
  {
    id: "om_top_1",
    name: "파인 메리노울 보트넥 실크 니트 (오트밀)",
    brand: "르메르",
    imageUrl: "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://www.lemaire.fr",
    category: "top",
    chugumiTags: ["Old_Money", "Pure_Minimal"],
    personalColor: "Warm",
    desc: "우아하게 흐르는 넥라인 and 최상급 원사 질감의 니트 웨어"
  },
  {
    id: "om_bottom_1",
    name: "테일러드 와이드 벨티드 울 슬랙스",
    brand: "아비에무아",
    imageUrl: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://aviemuah.com",
    category: "bottom",
    chugumiTags: ["Old_Money", "Pure_Minimal"],
    personalColor: "Neutral",
    desc: "각이 잡혀있으면서 부드러운 하이웨이스트 와이드 슬랙스"
  },

  // --- 6. Street Grunge 상품군 ---
  {
    id: "sg_outer_1",
    name: "유즈드 워싱 데미지 데님 자켓",
    brand: "예스아이씨",
    imageUrl: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://yeseyesee.com",
    category: "outer",
    chugumiTags: ["Street_Grunge", "Y2K_Cyber"],
    personalColor: "Neutral",
    desc: "바랜 듯한 색감과 밑단 데미지로 락스타 무드를 담아낸 데님 자켓"
  },
  {
    id: "sg_top_1",
    name: "메탈 밴드 그래픽 빈티지 워싱 티셔츠",
    brand: "떠그클럽",
    imageUrl: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://thug-club.com",
    category: "top",
    chugumiTags: ["Street_Grunge", "Dark_Aesthetic"],
    personalColor: "Neutral",
    desc: "크랙 프린팅과 피그먼트 워싱으로 거친 매력을 주는 락 시크 탑"
  },
  {
    id: "sg_bottom_1",
    name: "벌룬 카고 밀리터리 멀티 포켓 팬츠",
    brand: "LMC",
    imageUrl: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://lostmanagementcities.com",
    category: "bottom",
    chugumiTags: ["Street_Grunge", "City_Boy"],
    personalColor: "Neutral",
    desc: "풍성한 볼륨감 and 그런지한 지퍼끈 디테일의 벌룬 카고"
  },

  // --- 7. Romantic Coquette 상품군 ---
  {
    id: "rc_outer_1",
    name: "자카드 프릴 레이스 볼레로 가디건",
    brand: "시노프시스",
    imageUrl: "https://images.unsplash.com/photo-1518049362265-d5b2a6467637?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://synopsis-studio.kr",
    category: "outer",
    chugumiTags: ["Romantic_Coquette"],
    personalColor: "Cool",
    desc: "리본 스트랩과 입체적인 프릴 레이스가 돋보이는 레이어드 카디건"
  },
  {
    id: "rc_top_1",
    name: "스위트하트 셔링 코르셋 탑 (화이트)",
    brand: "쓰리타임즈",
    imageUrl: "https://images.unsplash.com/photo-1518049362265-d5b2a6467637?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://threetimes.kr",
    category: "top",
    chugumiTags: ["Romantic_Coquette", "Glow_Highteen"],
    personalColor: "Neutral",
    desc: "가슴 하트라인 셔링과 리본 포인트로 로맨틱한 발레코어 탑"
  },
  {
    id: "rc_bottom_1",
    name: "티어드 캉캉 레이스 숏 스커트",
    brand: "시노프시스",
    imageUrl: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://synopsis-studio.kr",
    category: "bottom",
    chugumiTags: ["Romantic_Coquette", "Glow_Highteen"],
    personalColor: "Neutral",
    desc: "동화 같은 레이스 캉캉 주름이 특징인 러블리한 스커트"
  },

  // --- 8. City Boy 상품군 ---
  {
    id: "cb_outer_1",
    name: "라이트 마운틴 바람막이 자켓 (카키)",
    brand: "파타고니아",
    imageUrl: "https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://www.patagonia.co.kr",
    category: "outer",
    chugumiTags: ["City_Boy", "Street_Grunge"],
    personalColor: "Neutral",
    desc: "가볍고 내구성이 강해 야외 활동 및 데일리 아우터로 제격인 바람막이"
  },
  {
    id: "cb_top_1",
    name: "루즈 와이드 옥스포드 셔츠 (옥스포드블루)",
    brand: "셔터",
    imageUrl: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://shutter.co.kr",
    category: "top",
    chugumiTags: ["City_Boy", "Pure_Minimal"],
    personalColor: "Neutral",
    desc: "낙낙한 오버핏과 바스락거리는 코튼 재질이 매력적인 시티보이 셔츠"
  },
  {
    id: "cb_bottom_1",
    name: "2-턱 루즈 테이퍼드 치노 팬츠",
    brand: "그라미치",
    imageUrl: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://gramicci.kr",
    category: "bottom",
    chugumiTags: ["City_Boy"],
    personalColor: "Neutral",
    desc: "투턱 주름으로 허벅지는 넉넉하고 자연스럽게 좁아지는 치노 팬츠"
  },

  // --- BEAUTY 립 (Lip) 상품군 ---
  {
    id: "lip_cool_glow",
    name: "글래스팅 워터 틴트 (모브 휩)",
    brand: "롬앤",
    imageUrl: "https://images.unsplash.com/photo-1617224908553-8968d0ef9688?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://romand.co.kr",
    category: "beauty",
    subCategory: "lip",
    chugumiTags: ["Glow_Highteen", "Romantic_Coquette", "Y2K_Cyber"],
    personalColor: "Cool",
    desc: "차가운 모브 핑크빛을 머금은 탱글 촉촉한 이슬 립틴트"
  },
  {
    id: "lip_warm_glow",
    name: "쥬시 래스팅 틴트 (누카다미아)",
    brand: "롬앤",
    imageUrl: "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://romand.co.kr",
    category: "beauty",
    subCategory: "lip",
    chugumiTags: ["Glow_Highteen", "Old_Money", "Pure_Minimal"],
    personalColor: "Warm",
    desc: "은은하고 우아한 피치 베이지 베이스의 워터리 틴트"
  },
  {
    id: "lip_cool_matte",
    name: "블러 퍼지 틴트 (로지엔탈)",
    brand: "롬앤",
    imageUrl: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://romand.co.kr",
    category: "beauty",
    subCategory: "lip",
    chugumiTags: ["Dark_Aesthetic", "Street_Grunge"],
    personalColor: "Cool",
    desc: "장미 꽃잎을 바른 듯 그윽하고 매끈한 무광 벨벳 블러 립"
  },
  {
    id: "lip_warm_matte",
    name: "제로 매트 립스틱 (앤비 미)",
    brand: "롬앤",
    imageUrl: "https://images.unsplash.com/photo-1503236110015-c266a3a7dbdb?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://romand.co.kr",
    category: "beauty",
    subCategory: "lip",
    chugumiTags: ["Pure_Minimal", "City_Boy", "Old_Money"],
    personalColor: "Warm",
    desc: "가볍게 밀착되는 내추럴 웜 코랄 베이지 매트 립스틱"
  },
  {
    id: "lip_dark_aesthetic",
    name: "시크 벨벳 딥 플럼 틴트",
    brand: "에스쁘아",
    imageUrl: "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://espoir.com",
    category: "beauty",
    subCategory: "lip",
    chugumiTags: ["Dark_Aesthetic", "Y2K_Cyber"],
    personalColor: "Cool",
    desc: "어둡고 고혹적인 뱀파이어 버건디 핏 딥 플럼 틴트"
  },

  // --- BEAUTY 아이 (Eye) 상품군 ---
  {
    id: "eye_cool_shimmer",
    name: "베러 댄 팔레트 (피오니 가든)",
    brand: "롬앤",
    imageUrl: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://romand.co.kr",
    category: "beauty",
    subCategory: "eye",
    chugumiTags: ["Romantic_Coquette", "Glow_Highteen"],
    personalColor: "Cool",
    desc: "맑고 뽀얀 라벤더 핑크빛 글리터와 은은한 쿨 음영 팔레트"
  },
  {
    id: "eye_warm_shadow",
    name: "베러 댄 팔레트 (쉐이드 앤 섀도우 가든)",
    brand: "롬앤",
    imageUrl: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://romand.co.kr",
    category: "beauty",
    subCategory: "eye",
    chugumiTags: ["Pure_Minimal", "Old_Money", "City_Boy"],
    personalColor: "Warm",
    desc: "펄 없이 스킨톤처럼 자연스럽게 스며드는 웜 브라운 매트 음영"
  },
  {
    id: "eye_cyber_silver",
    name: "메탈릭 글램 리퀴드 라이너 (실버 더스트)",
    brand: "어반디케이",
    imageUrl: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://urbandecay.co.kr",
    category: "beauty",
    subCategory: "eye",
    chugumiTags: ["Y2K_Cyber", "Street_Grunge"],
    personalColor: "Cool",
    desc: "미래지향적인 은빛 스파클 광채를 더해주는 메탈릭 글리터 라이너"
  },
  {
    id: "eye_dark_aesthetic",
    name: "올 나이트 팔레트 (더스트 블랙)",
    brand: "클리오",
    imageUrl: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://clubclio.co.kr",
    category: "beauty",
    subCategory: "eye",
    chugumiTags: ["Dark_Aesthetic", "Street_Grunge"],
    personalColor: "Neutral",
    desc: "퇴폐적이고 스모키한 세미 매트 그레이와 블랙 음영 섀도우"
  },

  // --- BEAUTY 블러셔 (Blush) 상품군 ---
  {
    id: "blush_cool_pink",
    name: "베러 댄 치크 (블루베리 칩)",
    brand: "롬앤",
    imageUrl: "https://images.unsplash.com/photo-1631730359575-38e4755d772b?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://romand.co.kr",
    category: "beauty",
    subCategory: "blush",
    chugumiTags: ["Romantic_Coquette", "Glow_Highteen"],
    personalColor: "Cool",
    desc: "홍조를 뽀얗게 지워주어 라벤더빛 쿨 핑크 생기를 더하는 블러셔"
  },
  {
    id: "blush_warm_peach",
    name: "베러 댄 치크 (페어 칩)",
    brand: "롬앤",
    imageUrl: "https://images.unsplash.com/photo-1631730359575-38e4755d772b?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://romand.co.kr",
    category: "beauty",
    subCategory: "blush",
    chugumiTags: ["Pure_Minimal", "Old_Money", "City_Boy"],
    personalColor: "Warm",
    desc: "잘 말린 누드 피치 컬러로 자연스럽게 뺨에 무드를 심는 블러셔"
  },
  {
    id: "blush_dark_contour",
    name: "컨투어 치크 쉐이딩 (어스 브라운)",
    brand: "투쿨포스쿨",
    imageUrl: "https://images.unsplash.com/photo-1631730359575-38e4755d772b?auto=format&fit=crop&w=600&q=80",
    shopUrl: "https://toocoolforschool.com",
    category: "beauty",
    subCategory: "blush",
    chugumiTags: ["Dark_Aesthetic", "Street_Grunge", "Y2K_Cyber"],
    personalColor: "Neutral",
    desc: "광대 라인과 브릿지를 섀이딩해 세련된 골격 음영을 만들어주는 컬러"
  }
];

// 4. 품절 대비 및 대체 상품 맵핑 가상 DB
// 각 상품 아이디별로 최소 3개 이상의 대체 가능한 상품명을 나열해, 품절 대응 시 이를 표시해주는 정보
const ALTERNATIVE_PRODUCTS = {
  pm_outer_1: [
    { name: "파인 코튼 에센셜 가디건", brand: "코스(COS)" },
    { name: "미니멀 칼라리스 자켓", brand: "르메르(Lemaire)" },
    { name: "리사이클드 캐시미어 가디건", brand: "아르켓(ARKET)" }
  ],
  pm_top_1: [
    { name: "스탠다드 포플린 셔츠", brand: "코스(COS)" },
    { name: "데일리 베이직 옥스포드 셔츠", brand: "유니클로(Uniqlo)" },
    { name: "릴렉스 오버 셔츠", brand: "세터(SATUR)" }
  ],
  pm_bottom_1: [
    { name: "와이드 실루엣 코튼 팬츠", brand: "코스(COS)" },
    { name: "투턱 드레이프 슬랙스", brand: "무신사 스탠다드" },
    { name: "스트레이트 리넨 트라우저", brand: "아르켓(ARKET)" }
  ],
  y2k_outer_1: [
    { name: "에코레더 하이넥 바람막이", brand: "오도어" },
    { name: "실버 테크노 크롭 윈드브레이커", brand: "아디다스" },
    { name: "나일론 유틸리티 후드자켓", brand: "디젤(Diesel)" }
  ],
  y2k_top_1: [
    { name: "글리터 레이스업 크롭탑", brand: "쓰리타임즈" },
    { name: "시스루 메쉬 타이거 슬리브", brand: "오도어" },
    { name: "메탈 로고 바이크 슬림 티셔츠", brand: "배드블러드" }
  ],
  y2k_bottom_1: [
    { name: "로우 슬링 와이드 진", brand: "디젤(Diesel)" },
    { name: "사이드 버클 카고 나일론팬츠", brand: "예스아이씨" },
    { name: "실버 코팅 메탈릭 스키니진", brand: "인스턴트펑크" }
  ],
  gh_outer_1: [
    { name: "트위드 하프 크롭 코트", brand: "미우미우(MiuMiu)" },
    { name: "아가일 패턴 브이넥 카디건", brand: "폴로 랄프로렌" },
    { name: "프레피 크롭 자켓 (옐로우체크)", brand: "글로니" }
  ],
  gh_top_1: [
    { name: "베이비 폭스 레터링 링거 반팔티", brand: "메종키츠네" },
    { name: "스쿨 엠블럼 크롭 카라티", brand: "타미힐피거" },
    { name: "리본 스티치 골지 헨리넥", brand: "쓰리타임즈" }
  ],
  gh_bottom_1: [
    { name: "로 엣지 데님 테니스 스커트", brand: "오도어" },
    { name: "에이라인 체크 플리츠 숏치마", brand: "폴로 랄프로렌" },
    { name: "버클 스쿨 플리츠 스커트", brand: "글로니" }
  ],
  da_outer_1: [
    { name: "올세인츠 클래식 바이커 가죽재킷", brand: "올세인츠" },
    { name: "벨티드 라이더 오버 레더코트", brand: "노이어" },
    { name: "빈티지 워싱 레더 하프자켓", brand: "떠그클럽" }
  ],
  da_top_1: [
    { name: "체인 스트랩 오프숄더 탑", brand: "쓰리타임즈" },
    { name: "디스트로이드 레이스 슬리브리스", brand: "오도어" },
    { name: "코르셋 디테일 시스루 크롭", brand: "배드블러드" }
  ],
  da_bottom_1: [
    { name: "스플릿 디테일 롱 블랙 벨벳치마", brand: "디아이와이" },
    { name: "레더 코팅 멀티 카고진", brand: "노이어" },
    { name: "체인 볼드 데미지 블랙진", brand: "떠그클럽" }
  ],
  om_outer_1: [
    { name: "클래식 캐시미어 더블 버튼코트", brand: "막스마라" },
    { name: "버튼 트위드 테일러드 블레이저", brand: "산드로" },
    { name: "칼라리스 숏 트위드 재킷", brand: "샤넬" }
  ],
  om_top_1: [
    { name: "캐시미어 케이블 꽈배기 니트", brand: "폴로 랄프로렌" },
    { name: "실크 블렌드 보트넥 탑", brand: "코스(COS)" },
    { name: "우드버튼 골지 카디건", brand: "르메르" }
  ],
  om_bottom_1: [
    { name: "투턱 드레이프 와이드 슬랙스", brand: "코스(COS)" },
    { name: "실크 블렌드 하이스트레이트 트라우저", brand: "르메르" },
    { name: "클래식 핏 울 트라우저", brand: "아비에무아" }
  ],
  sg_outer_1: [
    { name: "피그먼트 오버사이즈 후드 워싱집업", brand: "LMC" },
    { name: "디스트로이드 패치 그런지 데님", brand: "떠그클럽" },
    { name: "러프 컷 사선 워싱 청자켓", brand: "예스아이씨" }
  ],
  sg_top_1: [
    { name: "너바나 그래픽 빈티지 반팔", brand: "자라(ZARA)" },
    { name: "스머지 다이 그라데이션 니트", brand: "오도어" },
    { name: "언밸런스 디스트로이드 오버핏 니트", brand: "LMC" }
  ],
  sg_bottom_1: [
    { name: "헤비 린넨 카고 타이 다잉 팬츠", brand: "오도어" },
    { name: "피그먼트 와이드 트랙 슬릿팬츠", brand: "예스아이씨" },
    { name: "사이드 멀티 집업 벌룬 팬츠", brand: "떠그클럽" }
  ],
  rc_outer_1: [
    { name: "러플 자카드 크롭 가디건", brand: "미우미우" },
    { name: "모헤어 리본 크로셰 가디건", brand: "쓰리타임즈" },
    { name: "페어리 쉬폰 레이스 로브", brand: "글로니" }
  ],
  rc_top_1: [
    { name: "레이스 프릴 뷔스티에 탑", brand: "샌디리앙" },
    { name: "리본 코르셋 자카드 슬리브리스", brand: "쓰리타임즈" },
    { name: "파스텔 퍼프 셔링 블라우스", brand: "글로니" }
  ],
  rc_bottom_1: [
    { name: "쉬폰 레이어드 캉캉 미니스커트", brand: "쓰리타임즈" },
    { name: "리본 새틴 플레어 롱치마", brand: "시노프시스" },
    { name: "프릴 트림 티어드 속바지스커트", brand: "글로니" }
  ],
  cb_outer_1: [
    { name: "오버사이즈 유틸리티 후디 야상", brand: "엔지니어드가먼츠" },
    { name: "피쉬테일 아웃도어 하프 파카", brand: "비슬로우" },
    { name: "고어텍스 마운틴 쉘 자켓", brand: "아크테릭스" }
  ],
  cb_top_1: [
    { name: "루즈 와이드 포플린 스트라이프 셔츠", brand: "코스(COS)" },
    { name: "헤비웨이트 옥스포드 셔츠", brand: "단톤(Danton)" },
    { name: "체크 유틸리티 릴렉스 탑", brand: "세터(SATUR)" }
  ],
  cb_bottom_1: [
    { name: "벌룬 핏 피그먼트 코튼팬츠", brand: "벌스데이수트" },
    { name: "오버사이즈 카고 벌룬 치노", brand: "그라미치" },
    { name: "원턱 세미와이드 면바지", brand: "셔터" }
  ],
  lip_cool_glow: [
    { name: "쥬시 래스팅 틴트 (베어 그레이프)", brand: "롬앤" },
    { name: "듀이 시럽 틴트 (스프링 샤워)", brand: "에스쁘아" },
    { name: "글래스 팅 립 플럼퍼 (쿨 핑크)", brand: "헤라" }
  ],
  lip_warm_glow: [
    { name: "틴트 아웃바운드 (누드 베이지)", brand: "3CE" },
    { name: "듀이 멜팅 립 오일 (코랄 피치)", brand: "입생로랑" },
    { name: "쥬시 래스팅 틴트 (포멜로 스킨)", brand: "롬앤" }
  ],
  lip_cool_matte: [
    { name: "블러 퍼지 틴트 (로즈 모브)", brand: "롬앤" },
    { name: "파우더 키스 립스틱 (어 다이얼 포 마일드)", brand: "맥" },
    { name: "에어리 벨벳 틴트 (로즈우드)", brand: "페리페라" }
  ],
  lip_warm_matte: [
    { name: "파우더 키스 (멀 잇 오버)", brand: "맥" },
    { name: "시어 매트 코랄 베이지 립", brand: "에스쁘아" },
    { name: "벨벳 브릭 로즈 틴트", brand: "3CE" }
  ],
  lip_dark_aesthetic: [
    { name: "루즈 알뤼르 립스틱 (디퍼 플럼)", brand: "샤넬" },
    { name: "파우더 키스 딥 와인 벨벳틴트", brand: "맥" },
    { name: "센슈얼 딥 플럼 글로우 립스틱", brand: "헤라" }
  ],
  eye_cool_shimmer: [
    { name: "플레이 컬러 아이즈 (라벤더 샤워)", brand: "에뛰드" },
    { name: "프로 아이 팔레트 (체리 로즈)", brand: "클리오" },
    { name: "멀티 아이 컬러 팔레트 (라일락)", brand: "3CE" }
  ],
  eye_warm_shadow: [
    { name: "플레이 컬러 아이즈 (오트밀 누드)", brand: "에뛰드" },
    { name: "프로 아이 팔레트 (코지 브라운)", brand: "클리오" },
    { name: "멀티 아이 컬러 팔레트 (버터 크림)", brand: "3CE" }
  ],
  eye_cyber_silver: [
    { name: "메탈 시머 펄 리퀴드 섀도우", brand: "스틸라" },
    { name: "다이아몬드 실버 스파클 파우더", brand: "메이크업포에버" },
    { name: "실버 리퀴드 아이라이너", brand: "어반디케이" }
  ],
  eye_dark_aesthetic: [
    { name: "모노 아이즈 스모키 챠콜 섀도우", brand: "아리따움" },
    { name: "스모키 아이즈 9구 챠콜블랙 팔레트", brand: "맥" },
    { name: "프로 아이 팔레트 (아틀리에 인 한남)", brand: "클리오" }
  ],
  blush_cool_pink: [
    { name: "러브 치크 블러셔 (쿨 핑크)", brand: "3CE" },
    { name: "치크 팝 (팬지 팝)", brand: "크리니크" },
    { name: "마이 블러셔 (라벤더 랜드)", brand: "이니스프리" }
  ],
  blush_warm_peach: [
    { name: "치크 팝 (누드 팝)", brand: "크리니크" },
    { name: "러브 치크 블러셔 (누드 피치)", brand: "3CE" },
    { name: "블러쉬온 (웜 코랄)", brand: "에스쁘아" }
  ],
  blush_dark_contour: [
    { name: "아트클래스 바이로댕 쉐이딩", brand: "투쿨포스쿨" },
    { name: "컨투어 브론징 파우더 (미디엄)", brand: "맥" },
    { name: "멀티 컨투어링 쉐이딩 스틱", brand: "에뛰드" }
  ]
};
