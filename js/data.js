/* =========================================================
   포트폴리오 데이터
   - 작업물을 추가/수정할 때는 이 파일만 고치면 됩니다.
   - ko / en 두 언어를 함께 적습니다.
   ========================================================= */

const SITE = {
  name: { ko: "CEH", en: "CEH" }, // ← 이름으로 교체
  email: "studio_dip@naver.com", // ← 공개할 이메일로 교체
  links: [],
  title: "Brand Director",
  scope: "Brand Development · Creative Direction · Product Planning & Design",
  // About 맨 위 큰 제목 (줄바꿈 그대로 표시)
  motto: `be Creative
in Essence
from Heritage`,
  // About 큰 제목 아래 가치관 본문 — 여러 줄은 백틱(`)으로 감쌉니다. 큰따옴표(")는 한 줄만 가능
  intro: {
    ko: `새로운 시각으로 바라보고, 깊이 있는 탐구로 본질을 짚어냅니다. 브랜드가 지닌 고유한 가치를 발견하고, 새로운 경험으로 완성합니다.
각 분야의 전문성을 갖춘 파트너들과 함께 사고와 기술, 전략과 디자인의 경계를 연결하며 브랜드의 가능성을 확장합니다.`,
    en: `We look at things from a fresh perspective and get to the heart of them through in-depth exploration. We uncover the unique value each brand holds and shape it into new experiences.
Together with partners who bring expertise in their own fields, we bridge thinking and craft, strategy and design, to expand what a brand can become.`,
  },
};

/* 카테고리 (필터에 표시되는 순서) */
const CATEGORIES = [
  { id: "all", ko: "All", en: "All" },
  { id: "highlights", ko: "Highlights", en: "Highlights" },
  { id: "branding", ko: "Branding", en: "Branding" },
  { id: "product", ko: "Product", en: "Product" },
  { id: "goods", ko: "Goods", en: "Goods" },
  { id: "space", ko: "Event & Exhibition", en: "Event & Exhibition" },
];

/* 작업물
   - images: 첫 번째 이미지가 상세 대표 이미지
   - thumbs: 목록 썸네일에서 번갈아 보여줄 이미지 (2~3장 권장, 없으면 images 앞 3장)
   - columns: 상세 이미지를 열마다 직접 지정 [[왼쪽], [오른쪽]] (있으면 images 대신 사용)
   - intro:  피그마 레이아웃 소개 (kicker: 작은 설명, name: 브랜드명, roles: WORK SCOPE 항목, body: 오른쪽 설명 문단)
   - rows:   피그마 행 단위 배치 (있으면 columns·images 대신 사용)
             "01.jpg"                        → 가로 꽉 찬 1장
             { cols: ["02.jpg","03.jpg"] }   → 나란히 2장 (모바일은 세로로)
             { cols: ["04.jpg"], inset: true } → 좌우 여백 6.25% (숫자로 % 지정 가능)
             { stack: ["a.jpg","b.jpg"] }    → 간격 없이 이어 붙이기
             { ..., bg: "#fff", pad: 4 }     → 행 배경색 / 위아래 여백(%)
   - rowGap: rows 사이 간격 px (기본 10)
   - video:  썸네일용 mp4 경로 (있으면 이미지 대신 반복 재생) 예: "images/himiel/thumb.mp4"
*/
const PROJECTS = [
  {
    slug: "snuggle-sparkle",
    category: "product",
    year: "2026",
    client: { ko: "UNILEVER", en: "UNILEVER" },
    title: { ko: "Snuggle Sparkle Plus", en: "Snuggle Sparkle Plus" },
    role: "Key Visual Directing, Graphic Design",
    scope: {
      ko: ["Key Visual Plan & Artwork"],
      en: ["Key Visual Plan & Artwork"],
    },
    summary: {
      ko: "섬유유연제 스너글 스파클플러스의 패키지 디자인 리뉴얼을 총괄했습니다.",
      en: "Led the package design renewal of Snuggle Sparkle Plus fabric conditioner.",
    },
    intro: {
      kicker: "K-wellness lifestyle brand",
      name: ["**Snuggle**", "**sparkle plus**", "design renewal"],
      body: {
        ko: [
          "글로벌 소비재 기업 유니레버의 섬유유연제 브랜드 스너글 스파클 플러스(Snuggle Sparkle plus)의 라벨 디자인 리뉴얼을 총괄했습니다. ‘향기 부스트 캡슐’을 핵심 콘셉트로 발향 메시지를 시각화하고, 향과 용량, 보틀·파우치 등 다양한 패키지 형태를 아우르는 전체 제품 라인업에 디자인을 확장 적용했습니다. 제품별 규격과 구조에 맞춰 디자인을 조정하면서도 일관된 브랜드 이미지를 유지했습니다.",
        ],
        en: [
          "I led the label design renewal for Snuggle Sparkle Plus, a fabric conditioner brand from global consumer goods company Unilever. Using fragrance boost capsules as the core concept, I translated the fragrance-release message into a visual language and extended the design across the full product range, spanning different scents, sizes, and packaging formats, including bottles and pouches. Each application was tailored to the product’s dimensions and packaging structure while maintaining a consistent brand identity.",
        ],
      },
    },
    thumbs: ["01.jpg", "02.jpg"],
    // 상세페이지 — 피그마(snuggle_page.pdf) 배치
    rows: [
      "01.jpg",
      { cols: ["02.jpg", "03.jpg"] },
      "05.jpg",
      { cols: ["04.jpg"], inset: true },
      { cols: ["06.jpg"], inset: true },
      { cols: ["08.jpg"], inset: true },
    ],
    images: [
      "01.jpg",
      "02.jpg",
      "03.jpg",
      "04.jpg",
      "05.jpg",
      "06.jpg",
      "08.jpg",
    ],
  },
  {
    slug: "dalcomhan-soop",
    category: "branding",
    year: "2021–2022",
    client: { ko: "Dalcomhan Soop", en: "Dalcomhan Soop" },
    title: { ko: "Dalcomhan Soop", en: "Dalcomhan Soop" },
    role: "Brand Development",

    //  role: "Brand Look Development, Brand Concept and Graphic Design, Package Planning and design, Promotion planning, Photo Direction ",

    scope: {
      ko: [
        "브랜드 컨셉 빌딩",
        "네이밍",
        "브랜드 아이덴티티",
        "패키지 기획·디자인",
        "프로모션 기획",
        "연출 촬영",
      ],
      en: [
        "Brand Concept",
        "Naming",
        "Brand Identity",
        "Package Planning & Design",
        "Promotion Planning",
        "Photo Direction",
      ],
    },
    summary: {
      ko: "몽환의 숲을 컨셉으로 한 디저트 브랜드. 숲을 상징하는 삼각형을 모티브로 패키지 구조를 설계하고, 크리스마스·빼빼로데이 등 시즈널 에디션의 토퍼 구성품 기획과 연출 촬영까지 브랜드의 룩(LOOK) 전반",
      en: "A dessert brand built around a dreamlike forest. The package structure takes the forest's triangle as its motif, and the brand look extends to seasonal editions — Christmas, Pepero Day — with topper sets, styling and photo direction.",
    },
    intro: {
      kicker: "Brand Development · 2021–2022",
      name: "Dalcomhan Soop",
      roles: {
        ko: [
          "브랜드 컨셉 빌딩",
          "네이밍",
          "브랜드 아이덴티티",
          "패키지 기획·디자인",
          "프로모션 기획",
          "연출 촬영",
        ],
        en: [
          "Brand Concept",
          "Naming",
          "Brand Identity",
          "Package Planning & Design",
          "Promotion Planning",
          "Photo Direction",
        ],
      },
      body: {
        ko: [
          "몽환의 숲을 컨셉으로 한 디저트 브랜드. 숲을 상징하는 삼각형을 모티브로 패키지 구조를 설계하고, 크리스마스·빼빼로데이 등 시즈널 에디션의 토퍼 구성품 기획과 연출 촬영까지 브랜드의 룩(LOOK) 전반",
        ],
        en: [
          "A dessert brand built around a dreamlike forest. The package structure takes the forest's triangle as its motif, and the brand look extends to seasonal editions — Christmas, Pepero Day — with topper sets, styling and photo direction.",
        ],
      },
    },
    thumbs: ["01.jpg", "03.jpg", "06.jpg"],
    images: [
      "01.jpg",
      "02.jpg",
      "03.jpg",
      "04.jpg",
      "06.jpg",
      "07.jpg",
      "08.jpg",
    ],
  },
  {
    slug: "kamakura",
    category: "branding",
    year: "2026",
    client: { ko: "KAMAKURA", en: "KAMAKURA" },
    title: { ko: "KAMAKURA Dosan", en: "KAMAKURA Dosan" },
    role: "Planning & Operations Lead",
    // ▼ 초안입니다 — 소개 문구·작업 범위·상세 이미지는 직접 수정해 주세요
    scope: {
      ko: ["Store Planning", "Menu Development", "Brand Operations"],
      en: ["Store Planning", "Menu Development", "Brand Operations"],
    },
    summary: {
      ko: "글로벌 디저트 브랜드 KAMAKURA 도산점의 기획과 운영을 총괄했습니다.",
      en: "Led the planning and operations of KAMAKURA Dosan, a global dessert brand.",
    },
    thumbs: ["thmb2.jpg"],
    images: ["thmb2.jpg", "kinako.jpg", "thmb.jpg"],
  },
  {
    slug: "dermalogica",
    layout: "2",
    category: "product",
    year: "2025",
    client: { ko: "UNILEVER", en: "UNILEVER" },
    title: { ko: "Dermalogica", en: "Dermalogica" },
    role: "Product detail Page Design",
    scope: {
      ko: ["상세페이지 디자인", "촬영 아트디렉션"],
      en: ["Product Page Design", "Photo Art Direction"],
    },
    summary: {
      ko: "전문가용 스킨케어 브랜드 더말로지카의 온라인 판매를 위한 광고 비주얼과 제품 상세페이지.",
      en: "Online ad visuals and product detail pages for the professional skincare brand Dermalogica.",
    },
    intro: {
      kicker: "Global Beauty Brand",
      name: "**dermalogica**",
      body: {
        ko: [
          "유니레버 코리아가 국내에 선보인 미국의 전문 스킨케어 브랜드, 더말로지카의 제품 상세페이지 디자인 프로젝트입니다. 브랜드 특유의 정제되고 모던한 톤앤매너를 바탕으로 제품 사진의 촬영 연출과 그래픽 디자인을 담당했습니다. 제품의 특성과 브랜드의 전문성이 일관된 이미지로 전달되도록 시각적 완성도를 높였습니다.",
        ],
        en: [
          "I designed product detail pages for Dermalogica, an American professional skincare brand introduced to the Korean market by Unilever Korea. My work included art direction for product photography and graphic design, guided by the brand’s refined, modern aesthetic. I coordinated the imagery and graphics to highlight each product’s key features while consistently conveying the brand’s professional expertise.\nFollowing the launch, the client shared feedback that sales performance had improved.",
        ],
      },
    },
    // 썸네일 전용 (목록 화면)
    thumbs: ["thmb.jpg"],
    // 상세페이지 전용 — 왼쪽 열 / 오른쪽 열
    columns: [
      ["01.jpg", "02-1.jpg", "03.jpg", "04.jpg"],
      ["02.jpg", "05.jpg"],
    ],
    images: ["01.jpg", "02.jpg", "02-1.jpg", "03.jpg", "04.jpg", "05.jpg"],
  },
  {
    slug: "bhc",
    category: "branding",
    year: "2013",
    clientLabel: "Brand", // 정보 표의 CLIENT 대신 BRAND로 표시
    client: { ko: "BHC (In-house)", en: "BHC (In-house)" },
    title: { ko: "BHC BX Development", en: "BHC BX Development" },
    role: "Brand Design Lead",
    scope: {
      ko: ["Brand Identity Development", "Store Look & Feel", "Signage Design", "Graphic Applications"],
      en: ["Brand Identity Development", "Store Look & Feel", "Signage Design", "Graphic Applications"],
    },
    summary: {
      ko: [
        "분사 이후 BHC는 경쟁이 치열한 치킨 프랜차이즈 시장에서 독자적인 브랜드 입지를 구축하고 인지도를 높여야 하는 과제를 안고 있었습니다.",
        "당시 BHC 마케팅팀에 합류해 신설된 디자인 파트를 이끌며, 복잡한 도심 상권에서도 직관적으로 인지될 수 있는 Yellow & Black의 컬러 아이덴티티를 정립하였습니다. 이를 중심으로 브랜드의 시각적 체계를 구축하고, 매장 외관과 사이니지를 비롯한 다양한 고객 접점에 일관된 Look & Feel을 전개하여 BHC의 시각적 정체성을 형성하였습니다.",
      ],
      en: [
        "After its spin-off, BHC faced the challenge of establishing its own brand position and raising awareness in the highly competitive chicken franchise market.",
        "I joined BHC's marketing team to lead its newly formed design part, defining a Yellow & Black color identity that could be recognized instantly even in crowded urban districts. Building the brand's visual system around it, I rolled out a consistent look and feel across customer touchpoints, from storefronts to signage, shaping BHC's visual identity.",
      ],
    },
    intro: {
      kicker: "Brand Design Lead",
      name: "**BHC** BX Development",
      body: {
        ko: [
          "분사 이후 BHC는 경쟁이 치열한 치킨 프랜차이즈 시장에서 독자적인 브랜드 입지를 구축하고 인지도를 높여야 하는 과제를 안고 있었습니다.",
          "당시 BHC 마케팅팀에 합류해 신설된 디자인 파트를 이끌며, 복잡한 도심 상권에서도 직관적으로 인지될 수 있는 Yellow & Black의 컬러 아이덴티티를 정립하였습니다. 이를 중심으로 브랜드의 시각적 체계를 구축하고, 매장 외관과 사이니지를 비롯한 다양한 고객 접점에 일관된 Look & Feel을 전개하여 BHC의 시각적 정체성을 형성하였습니다.",
        ],
        en: [
          "After its spin-off, BHC faced the challenge of establishing its own brand position and raising awareness in the highly competitive chicken franchise market.",
          "I joined BHC's marketing team to lead its newly formed design part, defining a Yellow & Black color identity that could be recognized instantly even in crowded urban districts. Building the brand's visual system around it, I rolled out a consistent look and feel across customer touchpoints, from storefronts to signage, shaping BHC's visual identity.",
        ],
      },
    },
    thumbs: ["thmb.jpg", "03.jpg", "02.jpg"], // thmb.jpg = 01.png에서 도로를 줄여 자른 썸네일 전용
    images: ["01.png", "02.jpg", "03.jpg", "04.jpg", "05.jpg"],
  },
  {
    slug: "dubgeop-bonbon",
    category: "product",
    year: "2023",
    client: { ko: "하이트진로", en: "HiteJinro" },
    title: {
      ko: "Bonbon Chocolate _HiteJinro",
      en: "Dubgeop Bonbon Chocolate",
    },
    role: "Product Planning & Design",
    scope: {
      ko: ["제품 컨셉 기획", "식용 프린팅 활용", "패키지 기획·디자인", "상세페이지", "촬영 아트디렉션"],
      en: ["Product Concept", "Edible Printing", "Package Planning & Design", "Product Detail Page", "Photo Art Direction"],
    },
    summary: {
      ko: "하이트진로의 두꺼비 캐릭터를 명화로 패러디하고 식용 프린팅으로 구현한 봉봉 초콜릿. 루브르 박물관을 비튼 '진-로브르'를 컨셉으로 기획했습니다.",
      en: "Bonbon chocolates printed with famous-painting parodies of HiteJinro's toad character, conceived as 'Jin-louvre', a play on the Louvre.",
    },
    thumbs: ["01.jpg", "02.jpg", "03.jpg"],
    images: ["01.jpg", "02.jpg", "03.jpg"],
  },
  // TODO: 임시 등록 — 내용 채우기
  {
    slug: "sogonsogon",
    category: "product", // TODO: branding / product / goods / space
    year: "",
    client: { ko: "", en: "" },
    title: { ko: "Sogonsogon", en: "Sogonsogon" },
    role: "",
    scope: {
      ko: ["촬영 아트디렉션"],
      en: ["Photo Art Direction"],
    },
    summary: { ko: "", en: "" },
    thumbs: ["01.jpg", "02.jpg", "03.jpg"],
    images: ["01.jpg", "02.jpg", "03.jpg", "04.mp4"],
  },
  {
    slug: "himiel_promotion",
    category: "branding",
    year: "2021–2022",
    client: { ko: "하이미엘", en: "HIMIEL" },
    title: { ko: "HIMIEL Seasonal Promotion", en: "HIMIEL Seasonal Promotion" },
    role: "Creative Director",
    scope: {
      ko: ["시즈널 패키지", "프로모션 기획", "촬영 아트디렉션"],
      en: ["Seasonal Package", "Promotion Planning", "Photo Art Direction"],
    },
    summary: {
      ko: "발렌타인, 크리스마스 등 시즌별 마카롱 패키지와 프로모션 비주얼, 컨셉 촬영.",
      en: "Seasonal macaron packaging, promotion visuals and concept shoots for Valentine's Day and Christmas.",
    },
    thumbs: ["02.jpg"], // 목록 썸네일
    images: [
      "01.jpg",
      "02.jpg",
      "03.jpg",
      "04.jpg",
      "08.jpg",
      "09.jpg",
      "10.jpg",
      "10-1.jpg",
      "11.png",
      "12.jpg",
    ],
  },
  {
    slug: "himiel",
    category: "branding",
    year: "2021–2022",
    client: { ko: "하이미엘", en: "HIMIEL" },
    title: {
      ko: "HIMIEL",
      en: "HIMIEL",
    },
    role: "Brand Development",
    scope: {
      ko: [
        "브랜드 컨셉 빌딩",
        "네이밍",
        "아이덴티티·캐릭터",
        "제품·패키지 기획",
        "3D 프린팅 전용 몰드",
        "식용 프린팅 가니쉬",
        "연출 촬영",
        "상세페이지",
      ],
      en: [
        "Brand Concept",
        "Naming",
        "Identity & Character",
        "Product & Package Planning",
        "3D-Printed Molds",
        "Edible-Print Garnish",
        "Photo Direction",
        "Product Detail Page",
      ],
    },
    summary: {
      ko: "꿀을 컨셉으로 한 디저트 부티크. 벌집의 육각 구조를 패키지 지기구조로 풀고, 3D 프린팅으로 전용 몰드를 제작해 슈가 반죽·초콜릿·식용 프린팅으로 마카롱 가니쉬를 개발했습니다. 시즈널 패키지와 컨셉 촬영까지 직접 디렉팅했습니다.",
      en: "A honey-themed dessert boutique. The hive's hexagon became the package structure; custom molds made with 3D printing produced macaron garnishes in sugar paste, chocolate and edible print. Seasonal packaging and concept shoots were directed in-house.",
    },
    thumbs: ["01.jpg", "03.jpg", "04.jpg"],
    images: [
      "01.jpg",
      "02.png",
      "03.jpg",
      "04.jpg",
      "05.jpg",
      "06.png",
      "07.png",
      "08.jpg",
    ],
  },
  {
    slug: "dove",
    category: "product",
    year: "2025",
    client: { ko: "UNILEVER", en: "UNILEVER" },
    title: { ko: "Dove", en: "Dove" },
    role: "Visual Design",
    scope: {
      ko: ["프로모션 비주얼", "촬영 아트디렉션"],
      en: ["Promotion Visual", "Photo Art Direction"],
    },
    summary: {
      ko: "도브 데오도란트와 바디 스크럽의 온라인 프로모션 비주얼과 제품 연출 이미지.",
      en: "Online promotion visuals and styled product images for Dove deodorant and body scrub.",
    },
    thumbs: ["01.jpg", "03.jpg", "02.jpg"],
    images: ["01.jpg", "02.jpg", "03.jpg", "04.jpg"],
  },
  {
    slug: "jamboree",
    category: "space",
    year: "2023",
    client: {
      ko: "제25회 세계스카우트잼버리",
      en: "25th World Scout Jamboree",
    },
    title: {
      ko: "새만금 세계스카우트잼버리 사이니지",
      en: "World Scout Jamboree Signage",
    },
    role: "Signage Planning & Design",
    scope: {
      ko: ["Signage Planning & Design"],
      en: ["Signage Planning & Design"],
    },
    summary: {
      ko: "행사 전반의 사인 체계를 계획하고 무대, 입구, 안내 사인과 현장 소품까지 디자인했습니다.",
      en: "Planned the event's full sign system and designed the stage, entrance, wayfinding and on-site props.",
    },
    intro: {
      name: "**Signage Design Guide**",
      body: {
        ko: [
          "2023년 새만금에서 열린 제25회 세계스카우트잼버리의 사이니지 디자인 가이드를 제작했습니다. 새만금의 자연경관과 캠핑 요소를 그래픽 모티프로 활용하고, 색상·서체·레이아웃의 적용 기준을 정리했습니다. 다양한 국가의 참가자들이 안내 정보를 쉽게 파악할 수 있도록 일관된 시각 체계를 구축했습니다.",
        ],
        en: [
          "I developed the signage design guidelines for the 25th World Scout Jamboree, held in Saemangeum in 2023. Drawing on the region’s natural landscape and camping imagery, I created graphic motifs and defined standards for color, typography, and layout. The guidelines established a consistent visual system to help participants from around the world easily understand signage and wayfinding information.",
        ],
      },
    },
    thumbs: ["thmb03.jpg"], // 목록 썸네일
    // 상세페이지 — 피그마(scout_page.pdf) 배치. figma-*.jpg는 PDF에서 섹션별로 잘라낸 이미지
    rowGap: 0,
    rows: [
      "figma-hero.jpg",
      {
        stack: [
          "figma-guide-1.jpg",
          "figma-guide-2.jpg",
          "figma-guide-3.jpg",
          "figma-guide-4.jpg",
          "figma-guide-5.jpg",
        ],
        bg: "#fff",
        inset: 12,
        pad: 3,
      },
      "figma-signage.jpg",
      {
        stack: [
          "figma-site-1.jpg",
          "figma-site-2.jpg",
          "figma-site-3.jpg",
          "figma-site-4.jpg",
        ],
        bg: "#fff",
        inset: 4.3,
        pad: 3,
      },
    ],
    images: [
      "01.png",
      "02.png",
      "04.png",
      "05.jpg",
      "06.jpg",
      "08.png",
      "news.png",
      "paper1.png",
      "paper2.png",
      "paper3.png",
    ],
  },
  {
    slug: "nexis-design-group",
    category: "branding",
    year: "2026",
    client: { ko: "넥시스디자인그룹", en: "Nexis design group" },
    title: { ko: "klant", en: "klant" },
    role: "Art Director & Designer",
    scope: {
      ko: ["편집 디자인"],
      en: ["Editorial Design"],
    },
    summary: {
      ko: "해외 하이엔드 가구 브랜드를 선보이는 넥시스디자인그룹의 klant 카탈로그 기획·편집 디자인·제작.",
      en: "Concept, editorial design and production of the klant catalog for Nexis Design Group.",
    },
    intro: {
      kicker: "High-end Furniture Brand",
      name: "**klant** catalog",
      body: {
        ko: [
          "해외 하이엔드 가구 브랜드를 선보이는 넥시스디자인그룹의 klant 카탈로그를 기획하고, 편집 디자인과 인쇄·제작을 담당했습니다. 제품 하나하나를 전시 작품처럼 감상할 수 있도록, 전시 도록의 분위기를 담아 구성했습니다. 절제된 타이포그래피와 여백을 활용해 제품의 조형미와 소재의 질감이 돋보이도록 연출했습니다.",
        ],
        en: [
          "I developed the concept and editorial design for the klant catalog for Nexis Design Group, which showcases international high-end furniture brands, and oversaw its printing and production. Inspired by exhibition catalogs, I presented each product as an individual work of art. Restrained typography and generous white space highlighted the products’ forms and material textures.",
        ],
      },
    },
    // 썸네일 전용 (목록 화면) — 기존 섬네일 이미지
    thumbs: ["thmb.jpg"],
    // 상세페이지 — 피그마(nexis_page.pdf) 순서대로 1열
    images: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg"],
  },
  {
    slug: "healthyjelly",
    category: "product",
    year: "2024",
    client: { ko: "BLESSING LAB+", en: "BLESSING LAB+" },
    title: { ko: "Blessing Lab+ Healthy Jelly", en: "Blessing Lab+ Healthy Jelly" },
    role: "Product Page Design",
    scope: {
      ko: ["Content Planning & Copywriting", "Product Page Design", "Character Design", "Photo Art Direction"],
      en: ["Content Planning & Copywriting", "Product Page Design", "Character Design", "Photo Art Direction"],
    },
    // ▼ 소개 문구는 초안입니다 — 직접 수정해 주세요
    intro: {
      kicker: "Inner Beauty Brand",
      name: "**BLESSING LAB+** Healthy Jelly",
      body: {
        ko: [
          "이너뷰티 브랜드 블레싱랩플러스의 헬시젤리 3종(히알겐젤리·이뮨부스터 알로에젤리·파미에 락토바이오 미) 상세페이지를 기획하고 디자인했습니다. 제품마다 고유한 컬러로 효능을 구분하면서도, 하나의 브랜드 시리즈로 읽히도록 레이아웃과 정보 구조를 통일했습니다.",
        ],
        en: [
          "I planned and designed the product detail pages for Blessing Lab+'s Healthy Jelly line: Hyalgen Jelly, Immun-Booster Aloe Jelly and Famille Lacto-Biome. Each product carries its own color to signal its benefit, while a shared layout and information structure keeps the three reading as one brand series.",
        ],
      },
    },
    // 썸네일 전용 (목록 화면)
    thumbs: ["thmb.png"],
    // 상세: 맨 위 3종 목업 → 3열(제품별 상세) · 모바일은 탭 · 처음엔 접힌 상태
    cover: "thmb.png",
    colLabels: ["Hyalgen Jelly", "Aloe Jelly", "Lacto-Biome"],
    colGap: 0,
    collapse: true,
    // { src, video, size, box } = 상세 이미지의 box 위치(px)에 영상(GIF 대신 mp4)을 겹쳐 재생
    columns: [
      [
        "web/hyal-01.jpg",
        "web/hyal-02.jpg",
        "web/hyal-03.jpg",
        "web/hyal-04.jpg",
        "web/hyal-05.jpg",
        "web/hyal-06.jpg",
        "web/hyal-07.jpg",
        "web/hyal-08.jpg",
        "web/hyal-09.jpg",
        "web/hyal-10.jpg",
        "web/hyal-11.jpg",
        { src: "web/hyal-12.jpg", video: "web/hyal-video.mp4", size: [1000, 2465], box: [86, 421, 831, 473] },
      ],
      [
        "web/aloe-01.jpg",
        "web/aloe-02.jpg",
        "web/aloe-03.jpg",
        "web/aloe-04.jpg",
        "web/aloe-05.jpg",
        "web/aloe-06.jpg",
        "web/aloe-07.jpg",
        "web/aloe-08.jpg",
        { src: "web/aloe-09.jpg", video: "web/aloe-video.mp4", size: [1000, 3000], box: [85, 1097, 830, 473] },
        "web/aloe-10.jpg",
        "web/aloe-11.jpg",
      ],
      [
        "web/lacto-01.jpg",
        "web/lacto-02.jpg",
        "web/lacto-03.jpg",
        "web/lacto-04.jpg",
        "web/lacto-05.jpg",
        "web/lacto-06.jpg",
        "web/lacto-07.jpg",
        { src: "web/lacto-08.jpg", video: "web/lacto-video.mp4", size: [1000, 3000], box: [96, 1131, 809, 488] },
        "web/lacto-09.jpg",
      ],
    ],
    images: ["thmb.png"],
  },
  // TODO: 임시 등록 — 내용 채우기
  {
    slug: "aearo",
    layout: "2",
    category: "product",
    year: "2024",
    client: { ko: "THE EL GROUP", en: "The El group" },
    title: { ko: "Aearo", en: "Aearo" },
    role: "Planning & Design Lead",
    scope: {
      ko: ["Content Planning & Copywriting", "Product Page Design", "Character Design", "Photo Art Direction"],
      en: ["Content Planning & Copywriting", "Product Page Design", "Character Design", "Photo Art Direction"],
    },
    summary: {
      ko: "아로마테라피를 기반으로 데일리 리추얼을 제안하는 K-웰니스 라이프스타일 브랜드의 페이셜 오일 상세페이지.",
      en: "A facial oil detail page for a K-wellness lifestyle brand rooted in aromatherapy and daily rituals.",
    },
    intro: {
      kicker: "K-wellness lifestyle brand",
      name: "**aearo** Facially oil",
      body: {
        ko: [
          "아이아로(aeAro)는 아로마테라피를 기반으로 데일리 리추얼을 제안하는 K-웰니스 라이프스타일 브랜드입니다. 페이셜 오일의 카피라이팅과 콘텐츠 구성, 상세페이지 디자인을 담당했습니다. 제품의 주요 특징부터 성분과 사용법까지 정보의 흐름을 설계하고, 절제된 색감과 타이포그래피로 브랜드의 정체성을 표현했습니다.",
        ],
        en: [
          "aeAro is a K-wellness lifestyle brand that introduces daily rituals rooted in aromatherapy. I was responsible for copywriting, content structure, and product detail page design for its facial oil. I organized the content to guide readers from key product features to ingredients and usage, expressing the brand’s identity through a restrained color palette and typography.",
        ],
      },
    },
    thumbs: ["thmb-web.jpg"], // 목록 썸네일 (thmb.jpg 3000px 원본을 1600px로 줄인 웹용)
    // 상세페이지 — 피그마(aearo_page.pdf) 배치: 왼쪽 02·03 / 오른쪽 04
    columns: [["02.jpg", "03.jpg"], ["04.jpg"]],
    images: ["01.png", "02.jpg", "03.jpg", "04.jpg"],
  },
  {
    slug: "mozart-10th",
    category: "goods",
    year: "2020",
    client: { ko: "EMK 뮤지컬컴퍼니", en: "EMK Musical Company" },
    title: {
      ko: "뮤지컬 모차르트 10주년 굿즈",
      en: "Musical Mozart! 10th Anniversary Goods",
    },
    role: "Product Planning & Design",
    scope: {
      ko: ["상품 기획", "AR 포토카드 기획", "패키지 기획·디자인", "상세페이지"],
      en: [
        "Product Planning",
        "AR Photo Card",
        "Package Planning & Design",
        "Product Detail Page",
      ],
    },
    summary: {
      ko: "인쇄물에 증강현실(AR)을 적용한 포토카드를 기획했습니다. CJ ENM과 네오위즈가 공동 개발한 '모잉'과 협업했습니다.",
      en: "Planned an AR-enabled printed photo card in collaboration with 'Moing', co-developed by CJ ENM and Neowiz.",
    },
    thumbs: ["01.jpg", "02.jpg"],
    images: ["01.jpg", "02.jpg"],
  },
  {
    slug: "snack",
    category: "product",
    year: "",
    client: { ko: "BLESSING LAB+", en: "BLESSING LAB+" },
    title: { ko: "Chocolate Rice Snack", en: "Chocolate Rice Snack" },
    role: "Planning & Design Lead",
    scope: {
      ko: ["Content Planning & Copywriting", "Product Page Design", "Character Design", "Photo Art Direction"],
      en: ["Content Planning & Copywriting", "Product Page Design", "Character Design", "Photo Art Direction"],
    },
    // ▼ 소개 문구·연도는 초안입니다 — 직접 수정해 주세요
    intro: {
      kicker: "Healthy Snack",
      name: "**CHOCO RICE** Snack",
      body: {
        ko: [
          "도담쌀과 식물성 단백질로 만든 저칼로리 영양 간식, 쇼콜라이스 스낵의 상세페이지를 기획하고 디자인했습니다. '착한 탄·단·당'을 핵심 메시지로 원료와 영양 정보를 정리하고, 혈당·인슐린 비교 그래프를 움직이는 차트로 구성해 기능성을 직관적으로 전달했습니다.",
        ],
        en: [
          "I planned and designed the product detail page for Choco Rice Snack, a low-calorie nutritious snack made with Dodam rice and plant protein. Built around the message of 'good carbs, protein and sugar', the page organizes ingredient and nutrition information, and animated blood-sugar and insulin charts make the functional benefits easy to grasp.",
        ],
      },
    },
    // 썸네일 전용 (목록 화면)
    thumbs: ["thmb.jpg"],
    // 상세: 긴 상세페이지 1개를 3열로 나눠 배치 (왼쪽 → 가운데 → 오른쪽 순서) · 처음엔 접힌 상태
    // 3열 = 상세페이지 순서대로 ①인트로·KEY POINT ②01 착한 탄·단·당(그래프 GIF 포함) ③02 퍼핑기법~04 3無원칙
    // (chocola_snack4: 추천·INFORMATION 부분은 제외)
    colGap: 0,
    collapse: true,
    columns: [
      ["web/c1-01.jpg", "web/c1-02.jpg"],
      ["web/c2-01.jpg", "GIF/insulin-glucose.gif", "web/c2-02.jpg", "web/c2-03.jpg"],
      ["web/c3-01.jpg", "web/c3-02.jpg"],
    ],
    images: ["thmb.jpg"],
  },
  {
    slug: "seed-green",
    category: "product",
    year: "2023",
    client: { ko: "곤지암리조트 화담숲", en: "Hwadam Forest, Konjiam Resort" },
    title: {
      ko: "SEED GREEN (in Hwadam Forest)",
      en: "Cafe Seed Green Products",
    },
    role: "Product Planning & Design",
    scope: {
      ko: ["제품 기획·디자인", "쿠키 형태 디자인", "패키지 기획·디자인"],
      en: [
        "Product Planning & Design",
        "Cookie Shape Design",
        "Package Planning & Design",
      ],
    },
    summary: {
      ko: "화담숲을 대표하는 아기단풍과 숲의 꽃·동물을 테마로 개발한 버터쿠키와 틴 케이스 패키지.",
      en: "Butter cookies and tin packaging themed on Hwadam Forest's signature baby maple leaves and its flowers and animals.",
    },
    thumbs: ["01.jpg", "02.jpg"],
    images: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg"],
  },
  {
    slug: "vixx",
    category: "goods",
    year: "",
    client: { ko: "빅스(VIXX) 혁", en: "VIXX Hyuk" },
    title: { ko: "빅스 혁 시즈널 굿즈", en: "VIXX Hyuk Seasonal Goods" },
    role: "Product Planning & Design",
    scope: {
      ko: ["상품 기획", "패키지 기획·디자인", "상세페이지"],
      en: [
        "Product Planning",
        "Package Planning & Design",
        "Product Detail Page",
      ],
    },
    summary: {
      ko: "아웃박스, 스케줄러, 포토북, 탁상 캘린더로 구성한 시즈널 굿즈 세트.",
      en: "A seasonal goods set of outbox, scheduler, photobook and desk calendar.",
    },
    thumbs: ["01.jpg", "02.jpg"],
    images: ["01.jpg", "02.jpg"],
  },
  {
    slug: "verivery",
    category: "goods",
    year: "2020",
    client: { ko: "젤리피쉬 엔터테인먼트", en: "Jellyfish Entertainment" },
    title: { ko: "베리베리 팬미팅 굿즈", en: "VERIVERY Fan Meeting Goods" },
    role: "Product Planning & Design",
    scope: {
      ko: ["상품 기획", "패키지 기획·디자인", "상세페이지"],
      en: [
        "Product Planning",
        "Package Planning & Design",
        "Product Detail Page",
      ],
    },
    summary: {
      ko: "아이돌 그룹 베리베리의 첫 온라인 팬미팅 공식 굿즈 개발과 판매 페이지 디자인.",
      en: "Official goods and sales pages for the idol group VERIVERY's first online fan meeting.",
    },
    thumbs: ["01.jpg", "02.jpg"],
    images: ["01.jpg", "01-1.jpg", "02.jpg"],
  },
  {
    slug: "gicb-2015",
    category: "space",
    year: "2015",
    client: {
      ko: "경기세계도자비엔날레",
      en: "Gyeonggi International Ceramic Biennale",
    },
    title: {
      ko: "경기세계도자비엔날레 전시 그래픽",
      en: "GICB 2015 Exhibition Graphics",
    },
    role: "Exhibition Graphic Design",
    scope: {
      ko: ["전시 공간 그래픽", "홍보물", "사인 디자인"],
      en: ["Exhibition Graphics", "Promotional Materials", "Signage"],
    },
    summary: {
      ko: "비엔날레 전반의 전시 공간 그래픽과 홍보물, 사인을 디자인했습니다.",
      en: "Exhibition-space graphics, promotional materials and signage across the biennale.",
    },
    thumbs: ["thmb.jpg"], // 목록 썸네일
    images: [
      "01.png",
      "02.png",
      "03.png",
      "04.png",
      "05.png",
      "06.png",
      "07.png",
      "08.png",
      "09.png",
      "10.png",
    ],
  },
  // ▼ 목록에서 숨김 (hidden: true) — 보이게 하려면 hidden 줄을 지우고 위 순서 안으로 옮기세요
  {
    slug: "RRB",
    hidden: true,
    category: "branding",
    year: "2023",
    client: { ko: "RRB", en: "RRB" },
    title: { ko: "RRB", en: "RRB" },
    role: "Brand Design",
    scope: {
      ko: [
        "로고·아이덴티티",
        "그래픽 시스템",
        "브랜드북",
        "패키지·스티커",
        "온라인 스토어",
      ],
      en: [
        "Logo & Identity",
        "Graphic System",
        "Brand Book",
        "Package & Sticker",
        "Online Store",
      ],
    },
    summary: {
      ko: "키즈 의류 브랜드 RRB의 로고와 그래픽 시스템, 브랜드북, 패키지와 스티커, 온라인 스토어 디자인.",
      en: "Logo, graphic system, brand book, packaging, stickers and online store design for the kids' apparel brand RRB.",
    },
    thumbs: ["07.jpg", "01.jpg", "02.jpg"],
    images: [
      "01.jpg",
      "02.jpg",
      "03.jpg",
      "04.jpg",
      "05.jpg",
      "06.jpg",
      "07.jpg",
      "08.jpg",
      "09.jpg",
    ],
  },
  // TODO: 임시 등록 — 내용 채우기
  {
    slug: "bestair",
    hidden: true,
    category: "product", // TODO: branding / product / goods / space
    year: "",
    client: { ko: "", en: "" },
    title: { ko: "Bestair", en: "Bestair" },
    role: "",
    scope: { ko: [], en: [] },
    summary: { ko: "", en: "" },
    thumbs: ["01.jpg", "02.jpg", "03.jpg"],
    images: [
      "01.jpg",
      "02.jpg",
      "03.jpg",
      "04.jpg",
      "05.jpg",
      "06.jpg",
      "07.jpg",
      "08.jpg",
      "09.jpg",
    ],
  },
  // TODO: 임시 등록 — 내용 채우기
  {
    slug: "ponz",
    hidden: true,
    category: "product", // TODO: branding / product / goods / space
    year: "",
    client: { ko: "", en: "" },
    title: { ko: "Ponz", en: "Ponz" },
    role: "",
    scope: { ko: [], en: [] },
    summary: { ko: "", en: "" },
    thumbs: ["01.jpg", "02.jpg"],
    images: ["01.jpg", "02.jpg"],
  },
  // TODO: 임시 등록 — 내용 채우기
  {
    slug: "willys",
    hidden: true,
    category: "product", // TODO: branding / product / goods / space
    year: "",
    client: { ko: "", en: "" },
    title: { ko: "Willys", en: "Willys" },
    role: "",
    scope: { ko: [], en: [] },
    summary: { ko: "", en: "" },
    thumbs: ["01.png", "02.png", "03.png"],
    images: ["01.png", "02.png", "03.png", "04.png", "05.png"],
  },
];

/* About — 경력·학력 */
const PROFILE = {
  /* About > Brand Director
     - name: **굵게** / 나머지 레귤러
     - groups: 빈 줄로 나뉘는 묶음 (경력 / 학력 / 어학) */
  director: {
    name: { ko: "**조은희** CEH", en: "**Eunhee Cho** CEH" },
    groups: [
      {
        ko: ["디자인 크리에이티브 전략, 실행 15년 경력"],
        en: ["15 years in design, creative strategy and execution"],
      },
      {
        ko: [
          "전 STUDIO DIP 운영",
          "전 BHC Chicken(현 다이닝브랜즈그룹) 디자인 팀장",
          "전 SM F&B Development(SM엔터테인먼트 외식사업본부) 브랜딩 담당",
        ],
        en: [
          "Former Director, STUDIO DIP",
          "Former Design Team Lead, BHC Chicken (now Dining Brands Group)",
          "Former Branding, SM F&B Development (SM Entertainment F&B Division)",
        ],
      },
      {
        ko: ["경희대학교 경영대학원 브랜드 MBA", "서울예술대학교 미디어창작학부"],
        en: [
          "Brand MBA, Kyung Hee University Graduate School of Business",
          "Media Creation, Seoul Institute of the Arts",
        ],
      },
      {
        ko: ["JLPT N1, BJT J2"],
        en: ["JLPT N1, BJT J2"],
      },
    ],
  },

  capabilities: [
    {
      title: { ko: "컨셉 플랜", en: "Concept Planning" },
      body: {
        ko: "브랜드와 상품의 컨셉 빌딩, 브랜드 아이덴티티 개발",
        en: "Concept building for brands and products; brand identity development",
      },
    },
    {
      title: { ko: "기획", en: "Product Planning" },
      body: {
        ko: "상품 구성 기획, 메뉴·상품 개발, 비주얼 컨셉 개발",
        en: "Product composition, menu and product development, visual concept",
      },
    },
    {
      title: { ko: "비주얼 기획·디자인", en: "Visual Planning & Design" },
      body: {
        ko: "패키지, 매체별 그래픽, 제품 촬영 연출·디렉팅, 상세페이지, 제작 관리",
        en: "Packaging, graphics across media, photo direction, product detail pages, production management",
      },
    },
  ],

  experience: [
    {
      period: "2025–2026",
      ko: "(주)바스코 뉴핸즈 신규사업부장",
      en: "Head of New Business, BASCO Newhands",
    },
    {
      period: "2016–2025",
      ko: "디자인스튜디오 DIP 운영",
      en: "Founder, Design Studio DIP",
    },
    {
      period: "2013",
      ko: "BHC 치킨 (현 다이닝브랜즈그룹) 브랜드디자인 파트장",
      en: "Brand Design Lead, BHC Chicken (now Dining Brands Group)",
    },
    {
      period: "2011–2013",
      ko: "SM F&B Development (SM엔터테인먼트 외식사업본부) 브랜딩",
      en: "Branding, SM F&B Development (SM Entertainment F&B)",
    },
    {
      period: "2010–2011",
      ko: "로컴 주식회사 (BTL 대행사) 선임디자이너",
      en: "Senior Designer, Locom (BTL agency)",
    },
  ],
  
  projects: [
    {
      year: "2026",
      ko: "유니레버 스너글 스파클플러스 디자인 리뉴얼 총괄",
      en: "Unilever Snuggle Sparkle Plus — design renewal lead",
    },
    {
      year: "2026",
      ko: "글로벌 디저트 브랜드 KAMAKURA 도산점 총괄 기획·운영",
      en: "KAMAKURA Dosan (global dessert brand) — planning & operations lead",
    },
    {
      year: "2025",
      ko: "말차 전문 카페 OTANDARD 런칭",
      en: "OTANDARD matcha café — launch",
    },
    {
      year: "2025",
      ko: "베이프치킨 브랜드 런칭 (브랜딩 기획·디자인 전반)",
      en: "Vape Chicken — brand launch",
    },
    {
      year: "2025",
      ko: "유니레버 더말로지카 온라인 광고 PDP",
      en: "Unilever Dermalogica — online ad PDP",
    },
    {
      year: "2025",
      ko: "삼육대학교 아트앤디자인과 특강",
      en: "Sahmyook University, Dept. of Art & Design — special lecture",
    },
    {
      year: "2024",
      ko: "이너뷰티 브랜드 블레싱랩·아이아로 제품 8종 런칭 PDP",
      en: "Blessing Lab, Iaro — 8 product launch PDPs",
    },
    {
      year: "2024",
      ko: "홍익대학교 산학협력 프로젝트 홍보·제작물 디자인",
      en: "Hongik University industry-academic project — promotion design",
    },
    {
      year: "2023",
      ko: "새만금 제25회 세계스카우트잼버리 사이니지",
      en: "25th World Scout Jamboree — signage",
    },
    {
      year: "2023",
      ko: "화담숲 씨드그린 상품 기획·디자인",
      en: "Hwadam Forest Seed Green — products",
    },
    {
      year: "2023",
      ko: "하이트진로 디저트 상품 기획·디자인",
      en: "HiteJinro — dessert products",
    },
    { year: "2022", ko: "빨간모자피자 BI 개발", en: "Red Hat Pizza — BI" },
    {
      year: "2021",
      ko: "디저트 브랜드 달콤한숲·하이미엘 런칭",
      en: "Dalcomhan Soop, HIMIEL — brand launch",
    },
  ],
  education: [
    {
      period: "2019",
      ko: "경희대학교 경영대학원 브랜드 MBA",
      en: "Brand MBA (incomplete), Kyung Hee University Graduate School of Business",
    },
    {
      period: "2013",
      ko: "서울예술대학교 미디어창작학부 졸업",
      en: "Media Creation, Seoul Institute of the Arts",
    },
    {
      period: "2010",
      ko: "Shinjuku Japanese Language Institute 수료",
      en: "Shinjuku Japanese Language Institute",
    },
    {
      period: "2004",
      ko: "서울예술대학교 시각디자인과 졸업",
      en: "Visual Design, Seoul Institute of the Arts",
    },
  ],
  languages: [
    { ko: "JLPT 1급", en: "JLPT N1" },
    { ko: "BJT 비즈니스 일본어 2급", en: "BJT Business Japanese, Level 2" },
  ],
};

/* 회사별 큐레이션
   - 주소 끝에 ?v=코드 를 붙이면 해당 구성으로 보입니다. 예: https://아이디.github.io/?v=f3t1
   - 코드에는 회사 이름을 쓰지 말고, 대응표는 본인 메모에만 보관하세요.
*/
const CURATIONS = {
  f3t1: {
    projects: [
      "himiel",
      "seed-green",
      "dubgeop-bonbon",
      "dalcomhan-soop",
      "bhc",
    ],
    intro: {
      ko: "F&B 브랜드 런칭과 상품·메뉴 개발, 3D 프린팅·식용 프린팅을 활용한 상품 기획 경험을 중심으로 정리했습니다.",
      en: "Focused on F&B brand launches, product and menu development, and products using 3D printing and edible printing.",
    },
  },
};
