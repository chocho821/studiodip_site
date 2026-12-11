/* =========================================================
   포트폴리오 데이터
   - 작업물을 추가/수정할 때는 이 파일만 고치면 됩니다.
   - ko / en 두 언어를 함께 적습니다.
   ========================================================= */

const SITE = {
  name: { ko: "CHO.EH", en: "CHO.EH" }, // ← 로고·푸터 이름
  email: "studio_dip@naver.com", // ← Contact 이메일 (COPY 버튼)
  phone: "+82 10 2632 1749", // ← Contact 전화번호
  links: [],
  title: "Brand Director",
  scope: "Brand Development · Creative Direction · Product Planning & Design",
  // About 맨 위 큰 제목 — 비워 두면 표시 안 함 (이전 문구: be Creative / in Essence / from Heritage)
  motto: "",
  // About 큰 제목 아래 가치관 본문 — 여러 줄은 백틱(`)으로 감쌉니다. 큰따옴표(")는 한 줄만 가능
  // About 맨 위 소개문 — 2026-12-10 삭제 (비워 두면 표시 안 함). 이전 문구는 아래 주석
  intro: { ko: "", en: "" },
  //   intro: {
  //     ko: `새로운 시각으로 바라보고, 깊이 있는 탐구로 본질을 짚어냅니다. 브랜드가 지닌 고유한 가치를 발견하고, 새로운 경험으로 완성합니다.
  // 각 분야의 전문성을 갖춘 파트너들과 함께 사고와 기술, 전략과 디자인의 경계를 연결하며 브랜드의 가능성을 확장합니다.`,
  //     en: `We look at things from a fresh perspective and get to the heart of them through in-depth exploration. We uncover the unique value each brand holds and shape it into new experiences.
  // Together with partners who bring expertise in their own fields, we bridge thinking and craft, strategy and design, to expand what a brand can become.`,
  //   },
};

/* 카테고리 (필터에 표시되는 순서) */
const CATEGORIES = [
  { id: "all", ko: "All", en: "All" },
  { id: "highlights", ko: "Highlights", en: "Highlights" },
  { id: "brand", ko: "Brand Development", en: "Brand Development" },
  { id: "product", ko: "Product & Packaging", en: "Product & Packaging" },
  { id: "ecommerce", ko: "E-commerce Content", en: "E-commerce Content" },
  { id: "campaign", ko: "Campaign & Art Direction", en: "Campaign & Art Direction" },
  { id: "exhibition", ko: "Exhibition & Signage", en: "Exhibition & Signage" },
];
// 프로젝트의 category: 카테고리 id 배열 (여러 개 가능, 첫 번째가 상세 상단에 표시). [] = All에서만 노출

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
    card: { name: "SNUGGLE : SPARKLE PLUS", sub: "UNILEVER" }, // 목록 섬네일 아래 제목(굵게)·서브제목 (모든 언어 공통)
    category: ["product", "ecommerce"],
    year: "2026",
    client: { ko: "UNILEVER", en: "UNILEVER" },
    title: { ko: "Snuggle Sparkle Plus", en: "Snuggle Sparkle Plus" },
    role: "Design Renewal Lead",
    scope: {
      ko: ["Visual Concept Development", "Label Design Renewal", "Packaging Design Rollout"],
      en: ["Visual Concept Development", "Label Design Renewal", "Packaging Design Rollout"],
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
    thumbs: ["thumb-web/01.jpg", "thumb-web/02.jpg"],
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
    card: { name: "DALCOMHAN SOOP", sub: "The Lolly Collective (In-house)" }, // 목록 섬네일 아래 제목(굵게)·서브제목 (모든 언어 공통)
    category: ["brand", "product"],
    year: "2021–2022",
    clientLabel: "Brand", // 정보 표의 CLIENT 대신 BRAND로 표시
    client: { ko: "Dalcomhan Soop (In-house)", en: "Dalcomhan Soop (In-house)" },
    title: { ko: "Dalcomhan Soop", en: "Dalcomhan Soop" },
    role: "Brand Lead & Creative Director",

    //  role: "Brand Look Development, Brand Concept and Graphic Design, Package Planning and design, Promotion planning, Photo Direction ",

    scope: {
      ko: ["Brand Concept & Identity Development", "Package Planning & Design", "Seasonal Campaign Planning", "Photo Art Direction", "E-commerce Operations & Store Management"],
      en: ["Brand Concept & Identity Development", "Package Planning & Design", "Seasonal Campaign Planning", "Photo Art Direction", "E-commerce Operations & Store Management"],
    },
    summary: {
      ko: [
        "‘몽환의 숲’을 콘셉트로 한 온라인 디저트 브랜드 달콤한숲의 브랜드 구축, 비주얼 디렉션 및 스토어 운영 전반을 담당했습니다.",
        "브랜드 콘셉트와 비주얼 아이덴티티를 개발하고, 숲을 상징하는 삼각형을 모티브로 패키지 구조를 설계했습니다. 시즌별 한정 에디션의 상품 구성과 패키지 기획, 촬영 연출까지 총괄했습니다.",
        "카카오톡 선물하기에서 최상위 노출을 기록했으며, 채널 담당팀으로부터 지속적으로 긍정적인 평가를 받으며 후속 상품에 대한 기대감을 형성했습니다.",
      ],
      en: [
        "I led brand development, visual direction, and store operations for Dalcomhan Soop, an online dessert brand inspired by a dreamlike forest.",
        "I developed the brand concept and visual identity, designing the packaging structure around a triangular motif representing the forest. I also oversaw seasonal limited editions, from product assortment and packaging development to photography direction.",
        "The brand secured top-tier placement on KakaoTalk Gift and consistently received positive feedback from the platform’s team, with strong interest in future product releases.",
      ],
    },
    intro: {
      kicker: "Brand Development",
      name: "Dalcomhan Soop",
      roles: {
        ko: ["Brand Building & Development", "E-commerce Operations & Store Management", "Visual Direction & Design", "Product Photography Direction"],
        en: ["Brand Building & Development", "E-commerce Operations & Store Management", "Visual Direction & Design", "Product Photography Direction"],
      },
      body: {
        ko: [
          "‘몽환의 숲’을 콘셉트로 한 온라인 디저트 브랜드 달콤한숲의 브랜드 구축, 비주얼 디렉션 및 스토어 운영 전반을 담당했습니다.",
          "브랜드 콘셉트와 비주얼 아이덴티티를 개발하고, 숲을 상징하는 삼각형을 모티브로 패키지 구조를 설계했습니다. 시즌별 한정 에디션의 상품 구성과 패키지 기획, 촬영 연출까지 총괄했습니다.",
          "카카오톡 선물하기에서 최상위 노출을 기록했으며, 채널 담당팀으로부터 지속적으로 긍정적인 평가를 받으며 후속 상품에 대한 기대감을 형성했습니다.",
        ],
        en: [
          "I led brand development, visual direction, and store operations for Dalcomhan Soop, an online dessert brand inspired by a dreamlike forest.",
          "I developed the brand concept and visual identity, designing the packaging structure around a triangular motif representing the forest. I also oversaw seasonal limited editions, from product assortment and packaging development to photography direction.",
          "The brand secured top-tier placement on KakaoTalk Gift and consistently received positive feedback from the platform’s team, with strong interest in future product releases.",
        ],
      },
    },
    // 브랜드 컨셉 섹션 — 정보 표와 상세 이미지 사이에 표시 (파일은 images/dalcomhan-soop/concept/)
    concept: {
      logo: "concept/logo.svg",
      hero: "concept/hero.webp",
      title: "Visual Concept",
      body: {
        ko: [
          "몽환적이고 동화적인 무드의 롤리 상점 달콤한 숲은",
          "달콤한 상상의 세계를 여는 문이 되어 당신을 신비로운 과자 세상으로 안내합니다.",
          "꿈같은 달콤함을 선사하는 상상의 숲에서 당신을 기다립니다.",
        ],
        en: [
          "Dalcomhan Soop, a lolly shop with a dreamlike, fairy-tale mood,",
          "becomes a door to a sweet world of imagination, guiding you into a mysterious land of confections.",
          "It awaits you in an imaginary forest of dreamlike sweetness.",
        ],
      },
      tags: {
        ko: ["# 시간, 비밀의 공간, 차원의 시공간 이야기, 상상의 숲,", "과자 세상, 몽환적인, 신비로운, 동화적인, 유니크"],
        en: ["# Time, Secret Space, A Tale Across Dimensions, Imaginary Forest,", "Confectionery World, Dreamlike, Mysterious, Fairy-tale, Unique"],
      },
      colors: [
        { name: "Mystical violet", hex: "#c0abd2" },
        { name: "Forest green", hex: "#2b5539" },
        { name: "Hologram Gradation", image: "concept/chip-hologram.webp" },
      ],
    },
    thumbs: ["thumb-web/thumb.jpg"],
    // 상세 배치 — 가이드(dalsoop_guide) 기준. 웹용 이미지는 web/ 폴더 (원본은 .gitignore)
    rows: [
      "web/main.jpg",
      "web/package.jpg",
      { cols: ["web/flavor1.jpg"], inset: 10.8 },
      { cols: ["web/flavor2.jpg", "web/flavor3.jpg"], inset: 10.8 },
      // ▼ 'Everything is Possible' 패키지 사진(로고 포함)이 들어갈 자리 — 파일을 받으면 추가
      { cols: ["web/macaron.jpg", "web/minipac.jpg"], ratio: 1 },
      {
        space: 80,
        text: {
          title: "Seasonal Editions",
          roles: ["Promotion & Product Planning", "Art & Photo Direction", "Packaging & Graphic Design"],
          body: {
            ko: [
              "시즌별 테마를 반영한 한정 에디션을 기획하였습니다.",
              "홀리데이 에디션은 기존 상품 패키지 2세트를 활용해 시즌 전용 커버 패키지와 데코픽을 개발하고, 마카롱을 홀리데이 케이크처럼 즐길 수 있도록 새로운 브랜드 경험을 연출하였습니다.",
            ],
            en: [
              "I planned limited editions that reflect each season's theme.",
              "For the Holiday Edition, I developed a seasonal cover package and decorative picks built around two existing product sets, creating a new brand experience that lets customers enjoy macarons like a holiday cake.",
            ],
          },
        },
      },
      "web/holiday.jpg",
      "web/holiday1.jpg",
      "web/holiday2.jpg",
      { cols: ["web/luckyedition.jpg"], space: 80 },
      { cols: ["web/mark.svg"], inset: 38.8, space: 240 },
    ],
    images: ["web/main.jpg", "web/package.jpg", "web/flavor1.jpg", "web/flavor2.jpg", "web/flavor3.jpg", "web/macaron.jpg", "web/minipac.jpg", "web/holiday.jpg", "web/holiday1.jpg", "web/holiday2.jpg", "web/luckyedition.jpg"],
  },
  {
    slug: "kamakura",
    card: { name: "KAMAKURA DOSAN", sub: "KAMAKURA KOREA (In-house)" }, // 목록 섬네일 아래 제목(굵게)·서브제목 (모든 언어 공통)
    category: ["brand", "campaign"],
    year: "2026",
    clientLabel: "Brand",
    client: { ko: "KAMAKURA KOREA (In-house)", en: "KAMAKURA KOREA (In-house)" },
    title: { ko: "KAMAKURA Dosan", en: "KAMAKURA Dosan" },
    role: "Head of New Business Dept.",
    scope: {
      ko: ["Brand Localization", "Brand Marketing & Promotion", "Menu & Product Development", "VMD", "Store & Pop-up Operations"],
      en: ["Brand Localization", "Brand Marketing & Promotion", "Menu & Product Development", "VMD", "Store & Pop-up Operations"],
    },
    summary: {
      ko: "전 세계 16개국에 진출해 있는 글로벌 디저트 브랜드 KAMAKURA의 서울 도산점 운영과 브랜드 마케팅을 총괄했습니다.",
      en: "Led store operations and brand marketing for the Seoul Dosan store of KAMAKURA, a global dessert brand present in 16 countries.",
    },
    intro: {
      kicker: "Global Dessert Brand",
      name: "**KAMAKURA** Dosan",
      body: {
        ko: [
          "전 세계 16개국에 진출해 있는 글로벌 디저트 브랜드 KAMAKURA의 서울 도산점 운영과 브랜드 마케팅을 총괄하는 역할을 수행하였습니다.",
          "브랜드의 현지화를 위한 핵심 메뉴의 기획과 플레이팅, 그리고 한국 한정판 디저트를 개발하였고 기획상품 구성, 공간 VMD, 프로모션을 총괄하였습니다.",
          "현대백화점 무역센터점, 판교점의 팝업스토어를 성공적으로 운영하였습니다.",
        ],
        en: [
          "I led store operations and brand marketing for the Seoul Dosan store of KAMAKURA, a global dessert brand present in 16 countries.",
          "To localize the brand, I planned the core menu and its plating and developed Korea-exclusive limited-edition desserts, while overseeing merchandise planning, space VMD and promotions.",
          "I also successfully ran pop-up stores at Hyundai Department Store's Trade Center and Pangyo locations.",
        ],
      },
    },
    thumbs: ["thumb-web/main.jpg"],
    // 상세 배치 — 가이드(kamakura.jpg) 기준. 웹용 이미지는 web/ 폴더 (원본은 .gitignore)
    rows: [
      "web/main.jpg",
      { cols: ["web/cutting.jpg", "web/store2.jpg"] },
      { cols: ["web/gimono.jpg"], inset: 6 },
      {
        space: 80,
        inset: 6, // 위 기모노 이미지와 같은 폭
        text: {
          title: "Brand Marketing\nMenu R&D", // \n = 줄바꿈
          body: {
            ko: [
              "아이템의 선정부터 소재의 레이어드와 조합을 직접 구상하였고, 여러번에 걸친 연구개발로 식감과 플레이버를 도출하고, 메뉴의 플레이팅과 연출, 이미지 촬영 등 메뉴 론칭의 전반적인 업무를 수행하였습니다.",
            ],
            en: [
              "From selecting each item to designing the layers and combinations of ingredients, I developed the menu myself. Through repeated R&D I refined its texture and flavor, and handled every stage of the menu launch, including plating, styling and photography.",
            ],
          },
        },
      },
      { cols: ["web/matchaposter.jpg"], inset: 6 },
      { cols: ["web/poster1.jpg", "web/poster2.jpg", "web/poster3.jpg"] },
      { cols: ["web/window.jpg", "web/thmb.jpg"], fr: [0.75, 1] },
      { cols: ["web/bluebox.jpg"], space: 110 },
      { cols: ["web/woodbox.jpg", "web/kinakobox.jpg"], fr: [0.81, 1] },
      { cols: ["web/store1.jpg"], ratio: 1.45 },
      "web/store.jpg",
    ],
    images: ["web/main.jpg", "web/cutting.jpg", "web/store2.jpg", "web/gimono.jpg", "web/matchaposter.jpg", "web/poster1.jpg", "web/poster2.jpg", "web/poster3.jpg", "web/window.jpg", "web/thmb.jpg", "web/bluebox.jpg", "web/woodbox.jpg", "web/kinakobox.jpg", "web/store1.jpg", "web/store.jpg"],
  },
  {
    slug: "dermalogica",
    card: { name: "DERMALOGICA", sub: "UNILEVER" }, // 목록 섬네일 아래 제목(굵게)·서브제목 (모든 언어 공통)
    layout: "2",
    category: ["ecommerce"],
    year: "2025",
    client: { ko: "UNILEVER", en: "UNILEVER" },
    title: { ko: "Dermalogica", en: "Dermalogica" },
    role: "Art Direction & PDP Design",
    scope: {
      ko: ["Art Direction", "Product Page Design"],
      en: ["Art Direction", "Product Page Design"],
    },
    summary: {
      ko: "유니레버 코리아가 국내에 선보인 미국의 전문 스킨케어 브랜드 더말로지카의 제품 상세페이지 디자인 프로젝트입니다. 브랜드 특유의 정제되고 모던한 비주얼을 바탕으로 촬영 콘셉트 기획과 현장 아트디렉션, 상세페이지 디자인을 담당했습니다. 제품별 특성과 브랜드의 전문성이 일관된 시각적 언어로 전달되도록 구성했습니다.",
      en: "A product detail page design project for Dermalogica, an American professional skincare brand introduced to the Korean market by Unilever Korea. I developed the photography concepts, directed the shoots on set, and designed the product detail pages. The imagery and graphics were coordinated to communicate each product’s distinctive features and the brand’s professional expertise.",
    },
    intro: {
      kicker: "Global Beauty Brand",
      name: "**dermalogica**",
      body: {
        ko: ["유니레버 코리아가 국내에 선보인 미국의 전문 스킨케어 브랜드 더말로지카의 제품 상세페이지 디자인 프로젝트입니다. 브랜드 특유의 정제되고 모던한 비주얼을 바탕으로 촬영 콘셉트 기획과 현장 아트디렉션, 상세페이지 디자인을 담당했습니다. 제품별 특성과 브랜드의 전문성이 일관된 시각적 언어로 전달되도록 구성했습니다."],
        en: ["A product detail page design project for Dermalogica, an American professional skincare brand introduced to the Korean market by Unilever Korea. I developed the photography concepts, directed the shoots on set, and designed the product detail pages. The imagery and graphics were coordinated to communicate each product’s distinctive features and the brand’s professional expertise."],
      },
    },
    // 썸네일 전용 (목록 화면)
    thumbs: ["thumb-web/thmb.jpg"],
    // 상세페이지 전용 — 왼쪽 열 / 오른쪽 열
    columns: [
      ["01.jpg", "02-1.jpg", "03.jpg", "04.jpg"],
      ["02.jpg", "05.jpg"],
    ],
    images: ["01.jpg", "02.jpg", "02-1.jpg", "03.jpg", "04.jpg", "05.jpg"],
  },
  {
    slug: "bhc",
    card: { name: "BHC", sub: "BHC Group (In-house)" }, // 목록 섬네일 아래 제목(굵게)·서브제목 (모든 언어 공통)
    category: ["brand"],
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
    thumbs: ["thumb-web/thmb.jpg", "thumb-web/etc-03.jpg", "thumb-web/etc-02.jpg"], // 썸네일은 게시 버전 유지 (예전 02·03은 etc/ 폴더로 이동됨) // thmb.jpg = 01.png에서 도로를 줄여 자른 썸네일 전용
    images: ["web/01.jpg", "web/02.jpg", "web/03.jpg", "web/04.jpg", "web/05.jpg"], // web/05.jpg = 스크린샷 2025-02-23 (한글 파일명이라 웹용으로 복사)
  },
  {
    slug: "dubgeop-bonbon",
    card: { name: "TOAD BONBON", sub: "HiteJinro" }, // 목록 섬네일 아래 제목(굵게)·서브제목 (모든 언어 공통)
    category: ["brand", "product", "ecommerce"],
    year: "2023",
    client: { ko: "HiteJinro", en: "HiteJinro" },
    title: { ko: "TOAD BONBON Chocolate", en: "TOAD BONBON Chocolate" },
    role: "Product Branding & Design",
    scope: {
      ko: ["Visual Concept Development", "Package Planning & Design", "Art Direction", "Product Page Design"],
      en: ["Visual Concept Development", "Package Planning & Design", "Art Direction", "Product Page Design"],
    },
    summary: {
      ko: "하이트진로의 대표 캐릭터인 두꺼비(Toad)를 활용한 봉봉 초콜릿 브랜딩 프로젝트입니다. 루브르 박물관에서 착안한 ‘진로브르(JIN-LOUVRE)’를 콘셉트로, 명화를 재해석한 두꺼비 아트워크의 위트와 캐릭터의 개성을 살렸습니다. 작은 미술관을 경험하는 듯한 즐거움을 전달할 수 있도록 패키지를 기획하고, 촬영 연출부터 상세페이지 디자인까지 일관된 비주얼로 전개했습니다.",
      en: "A product branding project for bonbon chocolates featuring HiteJinro’s iconic toad mascot. Inspired by the Louvre, the concept of JIN-LOUVRE celebrates the wit and personality of the character through artwork that playfully reinterprets famous paintings. I conceived the packaging to evoke the experience of visiting a miniature art gallery and extended a cohesive visual concept across photography direction and product detail page design.",
    },
    intro: {
      name: "**TOAD BONBON** Chocolate", // 상세 제목: 앞 굵게 / 뒤 보통
      body: {
        ko: ["하이트진로의 대표 캐릭터인 두꺼비(Toad)를 활용한 봉봉 초콜릿 브랜딩 프로젝트입니다. 루브르 박물관에서 착안한 ‘진로브르(JIN-LOUVRE)’를 콘셉트로, 명화를 재해석한 두꺼비 아트워크의 위트와 캐릭터의 개성을 살렸습니다. 작은 미술관을 경험하는 듯한 즐거움을 전달할 수 있도록 패키지를 기획하고, 촬영 연출부터 상세페이지 디자인까지 일관된 비주얼로 전개했습니다."],
        en: ["A product branding project for bonbon chocolates featuring HiteJinro’s iconic toad mascot. Inspired by the Louvre, the concept of JIN-LOUVRE celebrates the wit and personality of the character through artwork that playfully reinterprets famous paintings. I conceived the packaging to evoke the experience of visiting a miniature art gallery and extended a cohesive visual concept across photography direction and product detail page design."],
      },
    },
    thumbs: ["thumb-web/thumb.jpg"],
    images: ["web/bonbon-left.jpg", "web/bonbon-right.jpg"],
    // 상세페이지(세로로 긴 이미지, 3000px씩 4조각으로 이어 붙임) — 원본 폭 694px이라 좌우 여백을 두고 표시
    columns: [["web/bonbon-left.jpg"], ["web/bonbon-right.jpg"]], // 더말로지카처럼 2열로 페이지 폭 채움 (긴 상세페이지를 섹션 경계에서 둘로 나눔)
  },
  // TODO: 임시 등록 — 내용 채우기
  {
    slug: "sogonsogon",
    card: { name: "DERMALOGICA × SOGONSOGON", sub: "UNILEVER" }, // 목록 섬네일 아래 제목(굵게)·서브제목 (모든 언어 공통)
    category: ["ecommerce"],
    year: "2025",
    client: { ko: "UNILEVER", en: "UNILEVER" },
    title: { ko: "Dermalogica x sogonsogon", en: "Dermalogica x sogonsogon" },
    role: "Art Direction & PDP Design",
    scope: {
      ko: ["Photo Art Direction", "Product Page Design"],
      en: ["Photo Art Direction", "Product Page Design"],
    },
    summary: {
      ko: "글로벌 스킨케어 브랜드 더말로지카와 패브릭 에이전시 소곤소곤의 협업 프로젝트입니다. 두 브랜드의 감성을 조화롭게 담아낼 수 있도록 제품 촬영을 연출하고, 촬영 이미지와 그래픽을 활용해 상품 상세페이지를 디자인했습니다.",
      en: "A collaboration between the global skincare brand Dermalogica and the fabric agency Sogonsogon. I directed the product photography and designed the product detail page, bringing the visual sensibilities of both brands together through cohesive imagery and graphics.",
    },
    thumbs: ["thumb-web/01.jpg", "thumb-web/02.jpg", "thumb-web/03.jpg"],
    images: ["01.jpg", "02.jpg", "03.jpg", "04.mp4"],
  },
  {
    slug: "himiel_promotion",
    card: { name: "HIMIEL", sub: "HIMIEL" }, // 목록 섬네일 아래 제목(굵게)·서브제목 (모든 언어 공통)
    category: ["ecommerce", "campaign"],
    year: "2021–2022",
    client: { ko: "HIMIEL", en: "HIMIEL" },
    title: { ko: "HIMIEL Seasonal Promotion", en: "HIMIEL Seasonal Promotion" },
    role: "Creative Director",
    scope: {
      ko: ["Seasonal Campaign Planning", "Package Planning & Design", "Photo Art Direction", "Promotional Visual Design", "Production Management"],
      en: ["Seasonal Campaign Planning", "Package Planning & Design", "Photo Art Direction", "Promotional Visual Design", "Production Management"],
    },
    summary: {
      ko: [
        "디저트 부티크 하이미엘의 시즌별 캠페인 기획과 비주얼 전반을 총괄했습니다. 밸런타인데이와 크리스마스 등 시즌별 콘셉트에 맞춰 마카롱 상품 구성과 패키지 기획·디자인, 제작을 진행하고, 촬영 연출과 프로모션 콘텐츠까지 일관된 콘셉트로 전개했습니다.",
        "시즌 한정 상품은 카카오톡 선물하기에서 최상위 노출을 기록했으며, 차별화된 상품 기획과 디자인에 대해 채널 담당팀으로부터 높은 평가를 받았습니다. 새로운 시즌 캠페인에 대한 지속적인 기대와 관심을 이끌어냈습니다.",
      ],
      en: [
        "I led the seasonal campaigns and visual direction for HIMIEL, a dessert boutique. For occasions such as Valentine’s Day and Christmas, I developed macaron assortments, planned and designed the packaging, and oversaw production, extending each seasonal concept across photography and promotional content.",
        "The seasonal collections achieved top-tier placement on KakaoTalk Gift, earning positive recognition from the platform’s team for their distinctive product concepts and design, as well as continued anticipation for upcoming campaigns.",
      ],
    },
    thumbs: ["thumb-web/02.jpg"], // 목록 썸네일
    images: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "web/05.jpg", "web/06.jpg", "07.jpg", "web/08.jpg"], // 번호 순서. 05·06·08은 web/ 축소본, no.jpg는 사용 안 함
  },
  {
    slug: "himiel",
    card: { name: "HIMIEL", sub: "HIMIEL" }, // 목록 섬네일 아래 제목(굵게)·서브제목 (모든 언어 공통)
    category: ["brand", "product"],
    year: "2021–2022",
    client: { ko: "HIMIEL", en: "HIMIEL" },
    title: {
      ko: "HIMIEL",
      en: "HIMIEL",
    },
    role: "Brand Lead & Creative Director",
    scope: {
      ko: ["Brand Concept & Naming", "Identity & Character Design", "Product & Package Development", "Photo Art Direction", "Product Page Design"],
      en: ["Brand Concept & Naming", "Identity & Character Design", "Product & Package Development", "Photo Art Direction", "Product Page Design"],
    },
    summary: {
      ko: "꿀을 컨셉으로 한 디저트 부티크 하이미엘의 브랜드 개발을 담당했습니다. 벌집의 육각 구조를 패키지 지기구조로 풀어내고, 3D 프린팅으로 전용 몰드를 제작해 슈가 반죽·초콜릿·식용 프린팅을 활용한 마카롱 가니쉬를 개발했습니다. 시즈널 패키지 기획부터 컨셉 촬영 연출까지 브랜드의 비주얼 전반을 총괄했습니다.",
      en: "I led brand development for HIMIEL, a honey-themed dessert boutique. I translated the hexagonal structure of a honeycomb into the packaging's paper structure and created custom molds with 3D printing to develop macaron garnishes made with sugar paste, chocolate and edible printing. I also oversaw the brand's overall visuals, from seasonal packaging to concept photography.",
    },
    thumbs: ["thumb-web/01.jpg", "thumb-web/03.jpg", "thumb-web/04.jpg"],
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
    card: { name: "DOVE & POND’S", sub: "UNILEVER" }, // 목록 섬네일 아래 제목(굵게)·서브제목 (모든 언어 공통)
    category: ["campaign"],
    year: "2025",
    client: { ko: "UNILEVER", en: "UNILEVER" },
    title: { ko: "Dove Promotion Visuals", en: "Dove Promotion Visuals" },
    role: "Art Direction",
    scope: {
      ko: ["Art Direction", "Product Styling & Photography"],
      en: ["Art Direction", "Product Styling & Photography"],
    },
    summary: {
      ko: "유니레버의 퍼스널 케어 브랜드 도브(DOVE)와 폰즈(POND’S)의 제품 촬영 프로젝트입니다. 각 브랜드의 이미지와 제품 특성에 맞춰 비주얼 콘셉트를 설정하고, 제품 스타일링과 촬영 연출을 진행했습니다. 제품의 매력과 브랜드의 개성이 전달되는 프로모션 이미지를 구현했습니다.",
      en: "Product photography projects for Unilever’s personal care brands Dove and Pond’s. I developed visual concepts tailored to each brand and its products, directing the styling and photography to create promotional imagery that reflects their distinct identities.",
    },
    thumbs: ["thumb-web/01.jpg", "thumb-web/03.jpg", "thumb-web/02.jpg"],
    images: ["01.jpg", "02.jpg", "03.jpg", "web/04-1.jpg", "web/05-1.jpg", "04.jpg", "web/05.jpg", "web/06.jpg"],
    rows: [
      "01.jpg",
      "02.jpg",
      { cols: ["03.jpg", "web/04-1.jpg", "web/05-1.jpg"] }, // 바디 스크럽 석류·라벤더·슈가 가로 나열
      "04.jpg",
      "web/05.jpg", // 폰즈
      "web/06.jpg", // 폰즈
    ],
  },
  {
    slug: "jamboree",
    card: { name: "WORLD SCOUT JAMBOREE", sub: "25th World Scout Jamboree Organizing Committee" }, // 목록 섬네일 아래 제목(굵게)·서브제목 (모든 언어 공통)
    category: ["exhibition"],
    year: "2023",
    client: {
      ko: "25th World Scout Jamboree Organizing Committee",
      en: "25th World Scout Jamboree Organizing Committee",
    },
    title: {
      ko: "새만금 세계스카우트잼버리 사이니지",
      en: "World Scout Jamboree Signage",
    },
    role: "Graphic Designer",
    scope: {
      ko: ["Signage Design Guidebook"],
      en: ["Signage Design Guidebook"],
    },
    summary: {
      ko: "2023년 새만금에서 개최된 제25회 세계스카우트잼버리의 사이니지 디자인 가이드북을 제작했습니다. 새만금의 자연경관과 캠핑 요소를 바탕으로 그래픽 표현과 색상, 서체, 레이아웃의 적용 기준을 정리하여 일관된 안내 체계를 구현할 수 있도록 디자인 가이드를 구성했습니다.",
      en: "I designed the signage guidebook for the 25th World Scout Jamboree, held in Saemangeum in 2023. Drawing inspiration from the local landscape and camping imagery, the guidebook established standards for graphics, color, typography, and layout to support a consistent signage system.",
    },
    intro: {
      name: "**Signage Design Guide**",
      body: {
        ko: ["2023년 새만금에서 개최된 제25회 세계스카우트잼버리의 사이니지 디자인 가이드북을 제작했습니다. 새만금의 자연경관과 캠핑 요소를 바탕으로 그래픽 표현과 색상, 서체, 레이아웃의 적용 기준을 정리하여 일관된 안내 체계를 구현할 수 있도록 디자인 가이드를 구성했습니다."],
        en: ["I designed the signage guidebook for the 25th World Scout Jamboree, held in Saemangeum in 2023. Drawing inspiration from the local landscape and camping imagery, the guidebook established standards for graphics, color, typography, and layout to support a consistent signage system."],
      },
    },
    thumbs: ["thumb-web/thmb03.jpg"], // 목록 썸네일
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
    card: { name: "klant", sub: "Nexis Design Group" }, // 목록 섬네일 아래 제목(굵게)·서브제목 (모든 언어 공통)
    category: [],
    year: "2026",
    client: { ko: "Nexis design group", en: "Nexis design group" },
    title: { ko: "klant", en: "klant" },
    role: "Art Director & Designer",
    scope: {
      ko: ["Catalog Planning & Design", "Production Management"],
      en: ["Catalog Planning & Design", "Production Management"],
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
    thumbs: ["thumb-web/thmb.jpg"],
    // 상세페이지 — 피그마(nexis_page.pdf) 순서대로 1열
    images: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg"],
  },
  {
    slug: "healthyjelly",
    card: { name: "Healthy Jelly Series", sub: "BLESSING LAB+" }, // 목록 섬네일 아래 제목(굵게)·서브제목 (모든 언어 공통)
    category: ["ecommerce"],
    year: "2024",
    client: { ko: "BLESSING LAB+", en: "BLESSING LAB+" },
    title: { ko: "Blessing Lab+ Healthy Jelly", en: "Blessing Lab+ Healthy Jelly" },
    role: "Content Planning & Design",
    scope: {
      ko: ["Content Planning & Copywriting", "Photo Art Direction", "Product Page Design"],
      en: ["Content Planning & Copywriting", "Photo Art Direction", "Product Page Design"],
    },
    // ▼ 소개 문구는 초안입니다 — 직접 수정해 주세요
    intro: {
      kicker: "Inner Beauty Brand",
      name: "**BLESSING LAB+** Healthy Jelly",
      body: {
        ko: ["이너뷰티 브랜드 블레싱랩플러스의 헬시젤리 3종을 위한 콘텐츠 기획 및 디자인 프로젝트입니다. 제품별 특성에 맞춰 콘텐츠 구성과 카피라이팅, 촬영 연출, 상세페이지 디자인을 진행했습니다. 각 제품의 특징을 컬러로 구분하면서도 정보 구조와 레이아웃을 통일하여 하나의 브랜드 시리즈로서 일관성을 유지했습니다."],
        en: ["An e-commerce content project for three products in Blessing Lab+’s Healthy Jelly collection. I handled content planning, copywriting, photography direction, and product detail page design. Distinct color palettes differentiated the products, while a consistent information structure and layout brought them together as a cohesive brand collection."],
      },
    },
    // 썸네일 전용 (목록 화면)
    thumbs: ["thumb-web/thmb.jpg"],
    // 상세: 맨 위 3종 목업 → 3열(제품별 상세) · 모바일은 탭 · 처음엔 접힌 상태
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
    card: { name: "AEARO : FACIALLY OIL", sub: "The EL group" }, // 목록 섬네일 아래 제목(굵게)·서브제목 (모든 언어 공통)
    layout: "2",
    category: ["ecommerce"],
    year: "2024",
    client: { ko: "The El group", en: "The El group" },
    title: { ko: "Aearo", en: "Aearo" },
    role: "Content Planning & Design",
    scope: {
      ko: ["Content Planning & Copywriting", "Product Page Design"],
      en: ["Content Planning & Copywriting", "Product Page Design"],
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
    thumbs: ["thumb-web/thmb-web.jpg"], // 목록 썸네일 (thmb.jpg 3000px 원본을 1600px로 줄인 웹용)
    // 상세페이지 — 피그마(aearo_page.pdf) 배치: 왼쪽 02·03 / 오른쪽 04
    columns: [["02.jpg", "03.jpg"], ["04.jpg"]],
    images: ["01.png", "02.jpg", "03.jpg", "04.jpg"],
  },
  {
    slug: "mozart-10th",
    card: { name: "Musical Mozart! 10th Anniversary", sub: "EMK Musical Company" }, // 목록 섬네일 아래 제목(굵게)·서브제목 (모든 언어 공통)
    category: ["product", "ecommerce"],
    year: "2020",
    client: { ko: "EMK Musical Company", en: "EMK Musical Company" },
    title: {
      ko: "뮤지컬 모차르트 10주년 굿즈",
      en: "Musical Mozart! 10th Anniversary Goods",
    },
    role: "Merchandise Development",
    scope: {
      ko: ["Product & Package Design", "AR Content Planning", "PDP Design", "Production Management"],
      en: ["Product & Package Design", "AR Content Planning", "PDP Design", "Production Management"],
    },
    summary: {
      ko: "뮤지컬 모차르트의 10주년 기념 굿즈 프로젝트로, CJ ENM과 네오위즈가 공동 개발한 '모잉'과 협업하여 증강현실(AR)을 적용한 포토카드 & 티켓 세트의 기획과 디자인, 제작을 진행했습니다.",
      en: "A 10th-anniversary merchandise project for the musical Mozart! In collaboration with 'Moing', co-developed by CJ ENM and Neowiz, I handled the planning, design and production of an AR-enabled photo card & ticket set.",
    },
    thumbs: ["thumb-web/01.jpg", "thumb-web/02.jpg"],
    images: ["02.jpg"], // 01.jpg(로고)는 썸네일 전용
  },
  {
    slug: "snack",
    card: { name: "CHOCO-RICE SNACK", sub: "BLESSING LAB+" }, // 목록 섬네일 아래 제목(굵게)·서브제목 (모든 언어 공통)
    category: ["ecommerce"],
    year: "",
    client: { ko: "BLESSING LAB+", en: "BLESSING LAB+" },
    title: { ko: "Chocolate Rice Snack", en: "Chocolate Rice Snack" },
    role: "Content Planning & Design",
    scope: {
      ko: ["Content Planning & Copywriting", "Character Design", "Photo Art Direction", "Product Page Design"],
      en: ["Content Planning & Copywriting", "Character Design", "Photo Art Direction", "Product Page Design"],
    },
    // ▼ 소개 문구·연도는 초안입니다 — 직접 수정해 주세요
    intro: {
      kicker: "Healthy Snack",
      name: "**CHOCO RICE** Snack",
      body: {
        ko: ["도담쌀과 식물성 단백질을 활용한 쇼콜라이스 스낵의 콘텐츠 기획 및 디자인 프로젝트입니다. ‘착한 탄·단·당’을 핵심 메시지로 카피라이팅과 정보 구조를 설계하고, 캐릭터 디자인과 제품 촬영 연출을 진행했습니다. 원료와 영양 정보, 비교 데이터를 그래픽과 모션 차트로 시각화하여 제품의 특징을 직관적으로 전달할 수 있도록 상세페이지를 구성했습니다."],
        en: ["An e-commerce content project for Choco-Rice Snack, made with Dodam rice and plant protein. Centered on the message of balanced carbohydrates, protein, and sugar, I developed the content structure and copy, designed characters, and directed product photography. Ingredient information, nutritional details, and comparative data were presented through graphics and animated charts to make the product’s features easy to understand."],
      },
    },
    // 썸네일 전용 (목록 화면)
    thumbs: ["thumb-web/thmb.jpg"],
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
    card: { name: "SEEDGREEN", sub: "Hwadam Forest" }, // 목록 섬네일 아래 제목(굵게)·서브제목 (모든 언어 공통)
    category: ["product"],
    year: "2023",
    client: { ko: "Hwadam Forest, Konjiam Resort", en: "Hwadam Forest, Konjiam Resort" },
    title: { ko: "SEEDGREEN Cookie Collection", en: "SEEDGREEN Cookie Collection" },
    role: "Product Planning & Design",
    scope: {
      ko: ["Product Concept & Planning", "Cookie Shape Design", "Package Planning & Design"],
      en: ["Product Concept & Planning", "Cookie Shape Design", "Package Planning & Design"],
    },
    summary: {
      ko: "화담숲 내 카페 씨드그린(SEEDGREEN)의 상품 기획 및 디자인 프로젝트입니다. 화담숲을 상징하는 아기단풍과 숲의 꽃, 동물을 모티브로 버터쿠키의 형태와 틴 케이스 패키지를 디자인했습니다. 화담숲에서의 경험을 일상에서도 간직할 수 있는 기념 상품으로 기획했습니다.",
      en: "I planned and designed a cookie collection for SEEDGREEN, a café in Hwadam Forest. Inspired by the forest’s signature maple leaves, flowers, and wildlife, I designed the butter cookie shapes and tin packaging. The collection was conceived as a souvenir that extends the experience of Hwadam Forest into everyday life.",
    },
    intro: {
      name: "**SEEDGREEN** Cookie Collection",
      body: {
        ko: ["화담숲 내 카페 씨드그린(SEEDGREEN)의 상품 기획 및 디자인 프로젝트입니다. 화담숲을 상징하는 아기단풍과 숲의 꽃, 동물을 모티브로 버터쿠키의 형태와 틴 케이스 패키지를 디자인했습니다. 화담숲에서의 경험을 일상에서도 간직할 수 있는 기념 상품으로 기획했습니다."],
        en: ["I planned and designed a cookie collection for SEEDGREEN, a café in Hwadam Forest. Inspired by the forest’s signature maple leaves, flowers, and wildlife, I designed the butter cookie shapes and tin packaging. The collection was conceived as a souvenir that extends the experience of Hwadam Forest into everyday life."],
      },
    },
    thumbs: ["thumb-web/01.jpg", "thumb-web/02.jpg"],
    images: ["web/01.jpg", "web/02.jpg", "web/03.jpg", "web/04.jpg", "web/05.jpg", "web/06.jpg", "web/07.jpg"],
    rowGap: 0, // 이미지 사이 간격 없이
    rows: [
      { stack: ["web/01.jpg", "web/02.jpg", "web/03.jpg"] },
      { cols: [{ stack: ["web/04.jpg", "web/05.jpg"], bg: "#000", inset: 15 }, { stack: ["web/06.jpg", "web/07.jpg"] }] },
    ],
  },
  {
    slug: "gicb-2015",
    card: { name: "GICB 2015 Exhibition", sub: "Gyeonggi International Ceramic Biennale" }, // 목록 섬네일 아래 제목(굵게)·서브제목 (모든 언어 공통)
    category: ["exhibition"],
    year: "2015",
    client: {
      ko: "Gyeonggi International Ceramic Biennale",
      en: "Gyeonggi International Ceramic Biennale",
    },
    title: {
      ko: "경기세계도자비엔날레 전시 그래픽",
      en: "GICB 2015 Exhibition Graphics",
    },
    role: "Exhibition Graphic Designer",
    scope: {
      ko: ["Exhibition Graphic Design", "Signage Design", "Promotional Graphic Design"],
      en: ["Exhibition Graphic Design", "Signage Design", "Promotional Graphic Design"],
    },
    summary: {
      ko: "2015 경기세계도자비엔날레의 시각 아이덴티티를 기반으로 전시 공간 그래픽과 사이니지, 홍보물을 디자인하였습니다. 비엔날레의 그래픽 모티브와 컬러를 공간의 특성과 관람 동선에 맞춰 전개하여 일관된 전시 환경을 구현했습니다.",
      en: "Developed exhibition graphics, signage, and promotional materials for GICB 2015, extending its visual identity across exhibition spaces to create a cohesive visitor experience.",
    },
    thumbs: ["thumb-web/thmb.jpg"], // 목록 썸네일
    images: ["web/01.jpg", "web/02.jpg", "web/03.jpg", "web/04.jpg", "web/05.jpg", "web/06.jpg", "web/07.jpg", "web/08.jpg", "web/09.jpg", "web/10.jpg", "web/11.jpg", "web/12.jpg"],
    // 상세 배치 — GICB_layout.pdf 기준 (03·04 배너는 따로 나란히)
    rows: [
      { stack: ["web/01.jpg", "web/02.jpg"] }, // 간격 없이 이어 붙이기
      { cols: [{ side: ["web/03.jpg", "web/04.jpg"] }, { stack: ["web/05.jpg", "web/06.jpg"] }], fr: [0.56, 1], gap: 9, inset: 8.5, space: 80 },
      { cols: ["web/07.jpg", "web/08.jpg"], ratio: 1.68, inset: 8.5, space: 100 },
      { cols: ["web/09.jpg", "web/10.jpg"], ratio: 1.68, inset: 8.5 },
      { cols: ["web/11.jpg", "web/12.jpg"], ratio: 1.68, inset: 8.5 },
    ],
  },  {
    slug: "vixx",
    hidden: true, // 2026-12-10 우선 숨김
    category: ["product"],
    year: "",
    client: { ko: "VIXX Hyuk", en: "VIXX Hyuk" },
    title: { ko: "빅스 혁 시즈널 굿즈", en: "VIXX Hyuk Seasonal Goods" },
    role: "Product Planning & Design",
    scope: {
      ko: [
        "Product Planning",
        "Package Planning & Design",
        "Product Detail Page",
      ],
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
    card: { name: "VERIVERY", sub: "Jellyfish Entertainment" }, // 목록 섬네일 아래 제목(굵게)·서브제목 (모든 언어 공통)
    category: ["product", "ecommerce"],
    year: "2020",
    client: { ko: "Jellyfish Entertainment", en: "Jellyfish Entertainment" },
    title: { ko: "베리베리 팬미팅 굿즈", en: "VERIVERY Fan Meeting Goods" },
    role: "Merchandise Development",
    scope: {
      ko: ["Product & Package Design", "PDP Design"],
      en: ["Product & Package Design", "PDP Design"],
    },
    summary: {
      ko: "아이돌 그룹 베리베리(VERIVERY)의 첫 온라인 팬미팅을 위한 공식 굿즈 프로젝트입니다. 팬미팅을 기념하고 팬들이 소장할 수 있는 상품의 구성과 디자인, 패키지 기획을 담당했습니다. 상품의 콘셉트가 구매 과정에서도 일관되게 전달되도록 판매 상세페이지까지 디자인했습니다.",
      en: "An official merchandise project for VERIVERY’s first online fan meeting. I planned and designed the commemorative merchandise and packaging, extending the visual concept to the product detail pages to maintain a cohesive experience across the collection and its online presentation.",
    },
    thumbs: ["thumb-web/01.jpg", "thumb-web/02.jpg"],
    images: ["01-1.jpg", "02.jpg"], // 썸네일 01.jpg는 상세에서 제외
  },

  // ▼ 목록에서 숨김 (hidden: true) — 보이게 하려면 hidden 줄을 지우고 위 순서 안으로 옮기세요
  {
    slug: "RRB",
    hidden: true,
    category: ["brand"],
    year: "2023",
    client: { ko: "RRB", en: "RRB" },
    title: { ko: "RRB", en: "RRB" },
    role: "Brand Design",
    scope: {
      ko: [
        "Logo & Identity",
        "Graphic System",
        "Brand Book",
        "Package & Sticker",
        "Online Store",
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
    category: ["product"], // TODO: branding / product / goods / space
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
    category: ["product"], // TODO: branding / product / goods / space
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
    category: ["product"], // TODO: branding / product / goods / space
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
    name: { ko: "**조은희**", en: "**Eunhee Cho**" },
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

  // Capabilities — 우선 숨김 (true로 바꾸면 다시 표시). 내용은 그대로 보관
  showCapabilities: false,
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
      ko: "글로벌 디저트 브랜드 KAMAKURA 도산점 운영·브랜드 마케팅 총괄",
      en: "KAMAKURA Dosan (global dessert brand) — store operations & brand marketing lead",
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
