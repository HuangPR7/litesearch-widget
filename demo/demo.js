// Demo.js - Static demo (no search logic)
// This file keeps i18n and language switching only

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    // Initialize language support only
    initLanguageSupport();
});

// 移除了所有与搜索逻辑相关的代码与 mock

// Language support
const translations = {
    en: {
        heroTitle: "Supercharge Your Website with Instant Search",
        heroSubtitle: "Give your visitors a lightning-fast, beautiful search experience without any technical setup",
        demoTitle: "Try It Yourself",
        demoSubtitle: "Search anything to see the widget in action",
        searchDemoTitle: "Search Demo",
        searchPlaceholder: "Search...",
        searchHints: "Try searching for:",
        featuresTitle: "Why Choose Our Search Widget?",
        feature1Title: "Instant Results for Your Visitors",
        feature1Desc: "Keep your audience engaged with search results delivered in milliseconds, no more waiting.",
        feature2Title: "Matches Your Website's Style",
        feature2Desc: "A clean, modern design that seamlessly integrates with your website's existing aesthetics.",
        feature3Title: "Find What They're Looking For",
        feature3Desc: "Smart fuzzy search finds relevant results even with typos, with clear highlighting of matches.",
        feature4Title: "No Technical Skills Required",
        feature4Desc: "Copy and paste a single script tag to add powerful search to your website in seconds.",
        feature5Title: "Speak Their Language",
        feature5Desc: "Built-in support for multiple languages to serve your global audience.",
        feature6Title: "Works Everywhere",
        feature6Desc: "Perfectly optimized for desktop, tablet, and mobile devices - your search works for everyone.",
        customersTitle: "Perfect for Every Website",
        customer1Title: "Bloggers & Content Creators",
        customer1Desc: "Help your readers find content quickly with powerful search capabilities.",
        customer2Title: "Small Business Owners",
        customer2Desc: "Add professional search functionality to your company website without coding.",
        customer3Title: "SaaS Developers",
        customer3Desc: "Enhance your product with a fast, reliable search experience for users.",
        customer4Title: "Theme & Template Authors",
        customer4Desc: "Include a premium search feature in your themes and templates.",
        howToUseTitle: "Get Started in 60 Seconds",
        codeTitle1: "1. Add the Script and CSS",
        codeTitle2: "2. Add the Widget Container",
        codeTitle3: "3. Configure Options (Optional)",
        footerText: "LiteSearch Widget - Simple, powerful search for every website",
        customerGroupTitle: "My Target Customers",
        customerGroup1: "Bloggers & Personal Website Owners",
        customerGroup2: "Small & Medium Business Website Maintainers",
        customerGroup3: "SaaS & Small Tool Developers",
        customerGroup4: "Template/Theme Authors (ThemeForest, Shopify, etc.)",
        customerNeed: "Their Needs:",
        customerNeed1: "Website lacks search functionality",
        customerNeed2: "No backend expertise",
        customerNeed3: "Don't know how to deploy Meilisearch",
        customerNeed4: "Want 'copy a script tag → search works'",
        productSellingPoints: "My Product's Selling Points:",
        sellingPoint1: "No server required",
        sellingPoint2: "No backend needed",
        sellingPoint3: "No database deployment",
        onlyNeed: "Add Search to Your Website in 2 Simple Steps",
        copyScript: "No servers, no databases, no technical expertise required"
    },
    zh: {
        heroTitle: "用即时搜索为您的网站赋能",
        heroSubtitle: "为您的访客提供闪电般快速、美观的搜索体验，无需任何技术设置",
        demoTitle: "亲自体验",
        demoSubtitle: "搜索任何内容，查看插件的实际效果",
        searchDemoTitle: "搜索演示",
        searchPlaceholder: "搜索...",
        searchHints: "尝试搜索：",
        featuresTitle: "为什么选择我们的搜索插件？",
        feature1Title: "为您的访客提供即时结果",
        feature1Desc: "让您的受众保持参与，搜索结果以毫秒级返回，不再等待。",
        feature2Title: "匹配您网站的风格",
        feature2Desc: "简洁现代的设计，与您网站现有的美学风格无缝融合。",
        feature3Title: "找到他们想要的内容",
        feature3Desc: "智能模糊搜索即使有拼写错误也能找到相关结果，并清晰高亮显示匹配项。",
        feature4Title: "无需技术技能",
        feature4Desc: "只需复制粘贴一个脚本标签，即可在几秒钟内为您的网站添加强大的搜索功能。",
        feature5Title: "使用他们的语言",
        feature5Desc: "内置对多种语言的支持，为您的全球受众服务。",
        feature6Title: "在任何地方都能工作",
        feature6Desc: "完美优化，适用于桌面、平板和移动设备 - 您的搜索功能对每个人都适用。",
        customersTitle: "适合各种网站",
        customer1Title: "博客作者和内容创作者",
        customer1Desc: "帮助您的读者快速找到内容，提供强大的搜索功能。",
        customer2Title: "中小企业主",
        customer2Desc: "无需编码即可为您的公司网站添加专业搜索功能。",
        customer3Title: "SaaS 开发者",
        customer3Desc: "为您的产品增添快速、可靠的用户搜索体验。",
        customer4Title: "模板和主题作者",
        customer4Desc: "在您的主题和模板中包含高级搜索功能。",
        howToUseTitle: "60秒内开始使用",
        codeTitle1: "1. 添加脚本和样式",
        codeTitle2: "2. 添加插件容器",
        codeTitle3: "3. 配置选项（可选）",
        footerText: "LiteSearch 插件 - 为每个网站提供简单、强大的搜索功能",
        customerGroupTitle: "我的目标客户",
        customerGroup1: "博客站长/个人网站主",
        customerGroup2: "中小型企业官网维护人员",
        customerGroup3: "SaaS、小型工具开发者",
        customerGroup4: "模板/主题作者（ThemeForest、Shopify 等）",
        customerNeed: "他们的需求：",
        customerNeed1: "网站没有搜索能力",
        customerNeed2: "不懂后端",
        customerNeed3: "不会部署 Meilisearch",
        customerNeed4: "希望\"复制一段 script 标签 → 搜索可用\"",
        productSellingPoints: "我产品的卖点：",
        sellingPoint1: "不需要服务器",
        sellingPoint2: "不需要后端",
        sellingPoint3: "不需要部署数据库",
        onlyNeed: "只需2个简单步骤即可为您的网站添加搜索功能",
        copyScript: "无需服务器、数据库或技术专业知识"
    },
    ja: {
        heroTitle: "瞬時検索でウェブサイトを強化",
        heroSubtitle: "技術的な設定なしで、訪問者に高速で美しい検索体験を提供",
        demoTitle: "自分で試してみる",
        demoSubtitle: "何でも検索して、ウィジェットの動作を確認してください",
        searchDemoTitle: "検索デモ",
        searchPlaceholder: "検索...",
        searchHints: "検索例：",
        featuresTitle: "なぜ私たちの検索ウィジェットを選ぶのか？",
        feature1Title: "訪問者に瞬時の結果を提供",
        feature1Desc: "訪問者を引き付け続けるため、検索結果はミリ秒単位で返され、待ち時間はありません。",
        feature2Title: "ウェブサイトのスタイルに一致",
        feature2Desc: "クリーンで現代的なデザインが、ウェブサイトの既存の美学とシームレスに統合されます。",
        feature3Title: "彼らが探しているものを見つける",
        feature3Desc: "スマートなファジー検索はタイプミスでも関連する結果を見つけ、一致する部分を明確に強調表示します。",
        feature4Title: "技術スキルは不要",
        feature4Desc: "1つのスクリプトタグをコピーして貼り付けるだけで、数秒でウェブサイトに強力な検索機能を追加できます。",
        feature5Title: "彼らの言語で話す",
        feature5Desc: "複数の言語をサポートし、グローバルなオーディエンスに対応します。",
        feature6Title: "どこでも動作",
        feature6Desc: "デスクトップ、タブレット、モバイルデバイスに最適化されています - あなたの検索機能は誰にでも役立ちます。",
        customersTitle: "あらゆるウェブサイトに最適",
        customer1Title: "ブロガーとコンテンツクリエイター",
        customer1Desc: "読者がコンテンツをすばやく見つけられるように、強力な検索機能を提供します。",
        customer2Title: "中小企業主",
        customer2Desc: "コーディングなしで、会社のウェブサイトに専門的な検索機能を追加します。",
        customer3Title: "SaaS 開発者",
        customer3Desc: "製品に高速で信頼性の高いユーザー検索エクスペリエンスを追加します。",
        customer4Title: "テーマとテンプレート作成者",
        customer4Desc: "テーマやテンプレートにプレミアム検索機能を含めます。",
        howToUseTitle: "60秒で始められます",
        codeTitle1: "1. スクリプトと CSS を追加",
        codeTitle2: "2. ウィジェットコンテナを追加",
        codeTitle3: "3. オプションの設定（任意）",
        footerText: "LiteSearch ウィジェット - あらゆるウェブサイトに簡単で強力な検索",
        customerGroupTitle: "ターゲット顧客",
        customerGroup1: "ブロガー & 個人ウェブサイト所有者",
        customerGroup2: "中小企業ウェブサイト管理者",
        customerGroup3: "SaaS & 小型ツール開発者",
        customerGroup4: "テンプレート/テーマ作成者 (ThemeForest、Shopify など)",
        customerNeed: "彼らのニーズ：",
        customerNeed1: "ウェブサイトに検索機能がない",
        customerNeed2: "バックエンドの専門知識がない",
        customerNeed3: "Meilisearch のデプロイ方法がわからない",
        customerNeed4: "'スクリプトタグをコピー → 検索が動く' を望んでいる",
        productSellingPoints: "製品の販売ポイント：",
        sellingPoint1: "サーバーは不要",
        sellingPoint2: "バックエンドは不要",
        sellingPoint3: "データベースのデプロイは不要",
        onlyNeed: "2つの簡単なステップでウェブサイトに検索機能を追加",
        copyScript: "サーバー、データベース、技術的な専門知識は不要"
    },
    ko: {
        heroTitle: "즉각적인 검색으로 웹사이트 강화",
        heroSubtitle: "기술 설정 없이 방문자에게 빠르고 아름다운 검색 경험 제공",
        demoTitle: "직접 체험해보세요",
        demoSubtitle: "무엇이든 검색하여 위젯의 작동을 확인하세요",
        searchDemoTitle: "검색 데모",
        searchPlaceholder: "검색...",
        searchHints: "검색 예시：",
        featuresTitle: "왜 우리의 검색 위젯을 선택하나요?",
        feature1Title: "방문자에게 즉각적인 결과 제공",
        feature1Desc: "방문자를 지속적으로 참여시킬 수 있는 검색 결과를 밀리초 단위로 반환합니다. 더 이상 기다릴 필요가 없습니다.",
        feature2Title: "웹사이트 스타일에 맞춤",
        feature2Desc: "웹사이트 기존의 미학과 완벽히 어울리는 깨끗하고 현대적인 디자인입니다.",
        feature3Title: "그들이 찾는 것을 찾아줍니다",
        feature3Desc: "스마트 퍼지 검색은 오타가 있어도 관련 결과를 찾아내고 일치하는 부분을 명확히 강조합니다.",
        feature4Title: "기술 스킬이 필요 없습니다",
        feature4Desc: "하나의 스크립트 태그를 복사 붙여넣기만 하면 몇 초 만에 웹사이트에 강력한 검색 기능을 추가할 수 있습니다.",
        feature5Title: "그들의 언어로 이야기합니다",
        feature5Desc: "전 세계 청중을 대상으로 다국어를 기본 지원합니다.",
        feature6Title: "어디서나 작동합니다",
        feature6Desc: "데스크톱, 태블릿, 모바일 기기에서 완벽하게 최적화되어 있습니다 - 당신의 검색 기능은 모든 사람에게 유용합니다.",
        customersTitle: "모든 웹사이트에 적합",
        customer1Title: "블로거 및 콘텐츠 크리에이터",
        customer1Desc: "독자가 콘텐츠를 빠르게 찾을 수 있도록 강력한 검색 기능을 제공합니다.",
        customer2Title: "중소기업 주인",
        customer2Desc: "코딩 없이 기업 웹사이트에 전문적인 검색 기능을 추가합니다.",
        customer3Title: "SaaS 개발자",
        customer3Desc: "제품에 빠르고 신뢰할 수 있는 사용자 검색 경험을 추가합니다.",
        customer4Title: "테마 및 템플릿 작성자",
        customer4Desc: "테마와 템플릿에 프리미엄 검색 기능을 포함합니다.",
        howToUseTitle: "60초 만에 시작하세요",
        codeTitle1: "1. 스크립트와 CSS 추가",
        codeTitle2: "2. 위젯 컨테이너 추가",
        codeTitle3: "3. 옵션 구성（선택 사항）",
        footerText: "LiteSearch 위젯 - 모든 웹사이트에 간단하고 강력한 검색",
        customerGroupTitle: "타겟 고객",
        customerGroup1: "블로거 & 개인 웹사이트 소유자",
        customerGroup2: "중소기업 웹사이트 관리자",
        customerGroup3: "SaaS & 소형 도구 개발자",
        customerGroup4: "템플릿/테마 작성자 (ThemeForest、Shopify など)",
        customerNeed: "그들의 요구 사항：",
        customerNeed1: "웹사이트에 검색 기능이 없음",
        customerNeed2: "백엔드 전문 지식이 없음",
        customerNeed3: "Meilisearch 배포 방법을 몰라요",
        customerNeed4: "'스크립트 태그 복사 → 검색 작동'을 원해요",
        productSellingPoints: "제품의 판매 포인트：",
        sellingPoint1: "서버가 필요 없습니다",
        sellingPoint2: "백엔드가 필요 없습니다",
        sellingPoint3: "데이터베이스 배포가 필요 없습니다",
        onlyNeed: "2가지 간단한 단계로 웹사이트에 검색 기능 추가",
        copyScript: "서버, 데이터베이스 또는 기술 전문 지식이 필요 없습니다"
    },
    fr: {
        heroTitle: "Boostez votre site avec une recherche instantanée",
        heroSubtitle: "Offrez à vos visiteurs une expérience de recherche rapide et élégante sans aucune configuration technique",
        demoTitle: "Essayez-le vous-même",
        demoSubtitle: "Recherchez n'importe quoi pour voir le widget en action",
        searchDemoTitle: "Démo de recherche",
        searchPlaceholder: "Rechercher...",
        searchHints: "Essayez de rechercher :",
        featuresTitle: "Pourquoi choisir notre widget ?",
        feature1Title: "Résultats instantanés",
        feature1Desc: "Gardez votre audience engagée avec des résultats livrés en millisecondes.",
        feature2Title: "S'adapte à votre style",
        feature2Desc: "Un design propre et moderne qui s'intègre parfaitement à l'esthétique de votre site.",
        feature3Title: "Trouvez ce qu'ils cherchent",
        feature3Desc: "La recherche floue intelligente trouve des résultats pertinents même avec des fautes de frappe.",
        feature4Title: "Aucune compétence technique requise",
        feature4Desc: "Copiez-collez une seule balise de script pour ajouter une recherche puissante en quelques secondes.",
        feature5Title: "Parlez leur langue",
        feature5Desc: "Support intégré de plusieurs langues pour servir votre audience mondiale.",
        feature6Title: "Fonctionne partout",
        feature6Desc: "Parfaitement optimisé pour ordinateur, tablette et mobile.",
        customersTitle: "Parfait pour chaque site web",
        customer1Title: "Blogueurs & Créateurs",
        customer1Desc: "Aidez vos lecteurs à trouver du contenu rapidement.",
        customer2Title: "PME & Indépendants",
        customer2Desc: "Ajoutez une recherche professionnelle sans coder.",
        customer3Title: "Développeurs SaaS",
        customer3Desc: "Améliorez votre produit avec une expérience de recherche fiable.",
        customer4Title: "Auteurs de thèmes",
        customer4Desc: "Incluez une fonctionnalité de recherche premium dans vos thèmes.",
        howToUseTitle: "Commencez en 60 secondes",
        codeTitle1: "1. Ajoutez le script et le CSS",
        codeTitle2: "2. Ajoutez le conteneur du widget",
        codeTitle3: "3. Configurez les options (Facultatif)",
        footerText: "Widget LiteSearch - Recherche simple et puissante pour tous les sites",
        customerGroupTitle: "Clients cibles",
        customerGroup1: "Blogueurs & Sites personnels",
        customerGroup2: "Responsables de sites PME",
        customerGroup3: "Développeurs SaaS & Outils",
        customerGroup4: "Auteurs de thèmes (ThemeForest, Shopify, etc.)",
        customerNeed: "Leurs besoins :",
        customerNeed1: "Le site manque de fonctionnalité de recherche",
        customerNeed2: "Aucune expertise backend",
        customerNeed3: "Ne savent pas déployer Meilisearch",
        customerNeed4: "Veulent 'copier un script → la recherche fonctionne'",
        productSellingPoints: "Points forts du produit :",
        sellingPoint1: "Aucun serveur requis",
        sellingPoint2: "Aucun backend nécessaire",
        sellingPoint3: "Aucun déploiement de base de données",
        onlyNeed: "Ajoutez la recherche à votre site en 2 étapes simples",
        copyScript: "Pas de serveurs, pas de bases de données, pas d'expertise technique requise"
    },
    de: {
        heroTitle: "Verbessern Sie Ihre Website mit Sofortsuche",
        heroSubtitle: "Bieten Sie Ihren Besuchern ein blitzschnelles, schönes Sucherlebnis ohne technische Einrichtung",
        demoTitle: "Probieren Sie es selbst aus",
        demoSubtitle: "Suchen Sie nach etwas, um das Widget in Aktion zu sehen",
        searchDemoTitle: "Such-Demo",
        searchPlaceholder: "Suchen...",
        searchHints: "Versuchen Sie zu suchen:",
        featuresTitle: "Warum unser Such-Widget wählen?",
        feature1Title: "Sofortige Ergebnisse",
        feature1Desc: "Halten Sie Ihr Publikum mit Ergebnissen in Millisekunden engagiert.",
        feature2Title: "Passt zu Ihrem Stil",
        feature2Desc: "Ein sauberes, modernes Design, das sich nahtlos in Ihre Website integriert.",
        feature3Title: "Finden, was sie suchen",
        feature3Desc: "Intelligente unscharfe Suche findet relevante Ergebnisse auch bei Tippfehlern.",
        feature4Title: "Keine technischen Kenntnisse erforderlich",
        feature4Desc: "Kopieren Sie einfach ein Skript-Tag, um in Sekunden eine leistungsstarke Suche hinzuzufügen.",
        feature5Title: "Sprechen Sie ihre Sprache",
        feature5Desc: "Integrierte Unterstützung für mehrere Sprachen für Ihr globales Publikum.",
        feature6Title: "Funktioniert überall",
        feature6Desc: "Perfekt optimiert für Desktop, Tablet und Mobilgeräte.",
        customersTitle: "Perfekt für jede Website",
        customer1Title: "Blogger & Content-Ersteller",
        customer1Desc: "Helfen Sie Ihren Lesern, Inhalte schnell zu finden.",
        customer2Title: "Kleinunternehmer",
        customer2Desc: "Fügen Sie Ihrer Firmenwebsite ohne Programmierung eine professionelle Suche hinzu.",
        customer3Title: "SaaS-Entwickler",
        customer3Desc: "Erweitern Sie Ihr Produkt um ein schnelles, zuverlässiges Sucherlebnis.",
        customer4Title: "Theme- & Template-Autoren",
        customer4Desc: "Integrieren Sie eine Premium-Suchfunktion in Ihre Themes.",
        howToUseTitle: "In 60 Sekunden loslegen",
        codeTitle1: "1. Skript und CSS hinzufügen",
        codeTitle2: "2. Widget-Container hinzufügen",
        codeTitle3: "3. Optionen konfigurieren (Optional)",
        footerText: "LiteSearch Widget - Einfache, leistungsstarke Suche für jede Website",
        customerGroupTitle: "Zielkunden",
        customerGroup1: "Blogger & Persönliche Websites",
        customerGroup2: "KMU-Website-Betreuer",
        customerGroup3: "SaaS- & Tool-Entwickler",
        customerGroup4: "Theme-Autoren (ThemeForest, Shopify, etc.)",
        customerNeed: "Ihre Bedürfnisse:",
        customerNeed1: "Website fehlt Suchfunktion",
        customerNeed2: "Keine Backend-Expertise",
        customerNeed3: "Wissen nicht, wie man Meilisearch bereitstellt",
        customerNeed4: "Wollen 'Skript kopieren → Suche funktioniert'",
        productSellingPoints: "Produkt-Verkaufsargumente:",
        sellingPoint1: "Kein Server erforderlich",
        sellingPoint2: "Kein Backend nötig",
        sellingPoint3: "Keine Datenbank-Bereitstellung",
        onlyNeed: "Fügen Sie Ihrer Website in 2 einfachen Schritten eine Suche hinzu",
        copyScript: "Keine Server, keine Datenbanken, keine technische Expertise erforderlich"
    }
};

// Current language
let currentLanguage = 'en';
const languageStore = {
  current: currentLanguage,
  observers: new Set(),
  setLanguage(lang) {
    if (!lang) return;
    this.current = lang;
    this.observers.forEach((fn) => { try { fn(lang); } catch {} });
  },
  subscribe(fn) { this.observers.add(fn); return () => this.observers.delete(fn); }
};

// Initialize language support
function initLanguageSupport() {
  // Get language buttons
  const languageButtons = document.querySelectorAll('.language-button');
  
  // Add click event listeners for language buttons
  languageButtons.forEach(button => {
    button.addEventListener('click', () => {
      languageButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      languageStore.setLanguage(button.dataset.lang);
    });
  });
  
  // Get language selector dropdown
  const languageSelector = document.getElementById('language-selector');
  
  // Add change event listener for dropdown
  if (languageSelector) {
    languageSelector.addEventListener('change', (e) => {
      const val = e.target.value;
      languageButtons.forEach(btn => { btn.classList.toggle('active', btn.dataset.lang === val); });
      languageStore.setLanguage(val);
    });
  }
  
  // Set initial language
  languageStore.subscribe((lang) => updateLanguage(lang));
  languageStore.subscribe(() => syncSelectWithActive());
  languageStore.setLanguage(currentLanguage);
  bindMutationObservers();
}

// Update all text elements with translations
function updateLanguage(lang) {
  const langData = translations[lang] || translations.en;
  
  // Update all elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.dataset.i18n;
    if (langData[key]) {
      if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
        element.placeholder = langData[key];
      } else {
        element.textContent = langData[key];
      }
    }
  });
  const staticInput = document.querySelector('.static-search-input');
  if (staticInput) { staticInput.placeholder = langData.searchPlaceholder; }
}

function syncSelectWithActive() {
  const select = document.getElementById('language-selector');
  if (!select) return;
  select.value = languageStore.current;
  const activeBtn = document.querySelector(`.language-button.active`);
  if (activeBtn) applyStylesToSelect(activeBtn);
}

function applyStylesToSelect(sourceBtn) {
  const select = document.getElementById('language-selector');
  if (!select || !sourceBtn) return;
  const cs = getComputedStyle(sourceBtn);
  select.style.color = cs.color;
  select.style.borderRadius = cs.borderRadius || '20px';
  select.style.fontSize = cs.fontSize;
}

function bindMutationObservers() {
  const buttons = document.querySelectorAll('.language-button');
  const container = document.querySelector('.language-buttons');
  if (!container || buttons.length === 0) return;
  const obs = new MutationObserver((mutations) => {
    for (const m of mutations) {
      const t = m.target;
      if (!(t instanceof HTMLElement)) continue;
      const lang = t.dataset ? t.dataset.lang : undefined;
      if (m.attributeName === 'class' && t.classList.contains('active') && lang) {
        languageStore.setLanguage(lang);
      }
      if (m.attributeName === 'disabled' && lang) {
        const opt = document.querySelector(`#language-selector option[value="${lang}"]`);
        if (opt) opt.disabled = t.hasAttribute('disabled');
      }
      if (m.attributeName === 'style' && t.classList.contains('language-button')) {
        const activeBtn = document.querySelector('.language-button.active') || t;
        applyStylesToSelect(activeBtn);
      }
    }
  });
  const config = { attributes: true, attributeFilter: ['class','style','disabled'], subtree: true, childList: false };
  obs.observe(container, config);
}

// 不再需要重新初始化任何组件（静态 UI）

// 不需要提示词点击交互（静态 UI）

// Parse data attributes from an element to extract configuration options
function parseDataAttributes(element) {
    const options = {};
    
    // Iterate through all attributes
    for (let i = 0; i < element.attributes.length; i++) {
        const attr = element.attributes[i];
        
        // Check if attribute starts with data-meili-
        if (attr.name.startsWith('data-meili-')) {
            // Convert kebab-case to camelCase
            const optionName = attr.name.replace(/^data-meili-/, '')
                .replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
            
            // Convert string values to appropriate types
            let value = attr.value;
            if (value === 'true') value = true;
            if (value === 'false') value = false;
            if (!isNaN(value) && value !== '') value = Number(value);
            
            options[optionName] = value;
        }
    }
    
    // Special handling for index-name -> indexName
    if (options.indexName) {
        options.indexName = options.indexName;
    }
    
    return options;
}

// 不需要初始化任何搜索组件（静态 UI）

// 简化：无需启动日志
