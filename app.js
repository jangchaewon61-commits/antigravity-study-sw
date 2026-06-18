// Chugumi.me - 애플리케이션 코어 로직 (app.js)

// 1. 애플리케이션 상태 관리 객체
const state = {
  currentQuestionIndex: 0,
  scores: {
    Pure_Minimal: 0,
    Y2K_Cyber: 0,
    Glow_Highteen: 0,
    Dark_Aesthetic: 0,
    Old_Money: 0,
    Street_Grunge: 0,
    Romantic_Coquette: 0,
    City_Boy: 0
  },
  mainChugumi: null,
  subChugumi: null,
  personalColor: "Warm", // 기본값 Warm
  currentCuration: {
    outer: null,
    top: null,
    bottom: null,
    lip: null,
    eye: null,
    blush: null
  }
};

// 2. DOM 요소 참조
const screens = {
  home: document.getElementById("home-screen"),
  quiz: document.getElementById("quiz-screen"),
  result: document.getElementById("result-screen")
};

const btnStart = document.getElementById("btn-start");
const btnShuffle = document.getElementById("btn-shuffle");
const btnSaveImage = document.getElementById("btn-save-image");
const btnShareLink = document.getElementById("btn-share-link");
const btnRestart = document.getElementById("btn-restart");
const logoButton = document.getElementById("logo-button");

// 퀴즈 관련 DOM
const quizStepText = document.getElementById("quiz-step-text");
const quizStepPercent = document.getElementById("quiz-step-percent");
const quizProgressFill = document.getElementById("quiz-progress-fill");
const quizQuestionTitle = document.getElementById("quiz-question-title");
const quizCardA = document.getElementById("quiz-card-a");
const quizCardB = document.getElementById("quiz-card-b");
const quizImgA = document.getElementById("quiz-img-a");
const quizImgB = document.getElementById("quiz-img-b");
const quizLabelA = document.getElementById("quiz-label-a");
const quizLabelB = document.getElementById("quiz-label-b");

// 결과 관련 DOM
const resultProfileSubtitle = document.getElementById("result-profile-subtitle");
const resultProfileTitle = document.getElementById("result-profile-title");
const resultProfileDesc = document.getElementById("result-profile-desc");
const resultTagsList = document.getElementById("result-tags-list");
const moodImg1 = document.getElementById("mood-img-1");
const moodImg2 = document.getElementById("mood-img-2");
const moodImg3 = document.getElementById("mood-img-3");

// 필터 및 큐레이션 DOM
const toneToggleSelector = document.getElementById("tone-toggle-selector");
const btnWarmTone = document.getElementById("btn-warm-tone");
const btnCoolTone = document.getElementById("btn-cool-tone");
const lookbookCardsContainer = document.getElementById("lookbook-cards-container");

// 모달 & 토스트 DOM
const alternativeModal = document.getElementById("alternative-modal");
const btnModalClose = document.getElementById("btn-modal-close");
const modalItemTitle = document.getElementById("modal-item-title");
const modalAlternativeList = document.getElementById("modal-alternative-list");
const toastMessage = document.getElementById("toast-message");

// 3. 네비게이션 및 라우팅 함수
function goToScreen(screenId) {
  Object.values(screens).forEach(screen => screen.classList.remove("active"));
  screens[screenId].classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// 4. 초기화 및 이벤트 리스너 설정
document.addEventListener("DOMContentLoaded", () => {
  initEventListeners();
  checkSharedResult(); // 공유 링크로 진입했는지 확인
});

function initEventListeners() {
  btnStart.addEventListener("click", startQuiz);
  
  quizCardA.addEventListener("click", () => handleQuizSelection("A"));
  quizCardB.addEventListener("click", () => handleQuizSelection("B"));
  
  // 퍼스널컬러 웜/쿨 필터 토글 클릭
  btnWarmTone.addEventListener("click", () => setPersonalColor("Warm"));
  btnCoolTone.addEventListener("click", () => setPersonalColor("Cool"));
  
  btnShuffle.addEventListener("click", () => {
    // 셔플 애니메이션 클래스 부여
    lookbookCardsContainer.style.opacity = "0.3";
    lookbookCardsContainer.style.transform = "scale(0.98)";
    
    setTimeout(() => {
      renderCuration(true); // 강제 셔플 재생성
      lookbookCardsContainer.style.opacity = "1";
      lookbookCardsContainer.style.transform = "scale(1)";
    }, 300);
  });
  
  btnSaveImage.addEventListener("click", saveResultAsImage);
  btnShareLink.addEventListener("click", shareResultLink);
  btnRestart.addEventListener("click", restartService);
  logoButton.addEventListener("click", restartService);
  
  btnModalClose.addEventListener("click", () => {
    alternativeModal.classList.remove("active");
  });
  
  // 모달 영역 외 클릭 시 닫기
  alternativeModal.addEventListener("click", (e) => {
    if (e.target === alternativeModal) {
      alternativeModal.classList.remove("active");
    }
  });
}

// 5. 공유 링크 진입 제어
function checkSharedResult() {
  const urlParams = new URLSearchParams(window.location.search);
  const sharedMain = urlParams.get("main");
  const sharedSub = urlParams.get("sub");
  const sharedColor = urlParams.get("color");
  
  if (sharedMain && CHUGUMI_TYPES[sharedMain]) {
    state.mainChugumi = sharedMain;
    state.subChugumi = sharedSub && CHUGUMI_TYPES[sharedSub] ? sharedSub : "Pure_Minimal";
    state.personalColor = sharedColor === "Cool" ? "Cool" : "Warm";
    
    showResult();
  } else {
    // 로컬 스토리지에 기존 결과가 있는지 검사하여 자동 복원
    const cached = localStorage.getItem("chugumi_cached_v1");
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        state.scores = parsed.scores;
        state.mainChugumi = parsed.mainChugumi;
        state.subChugumi = parsed.subChugumi;
        state.personalColor = parsed.personalColor;
        
        showResult();
      } catch (e) {
        localStorage.removeItem("chugumi_cached_v1");
      }
    }
  }
}

// 6. 퀴즈 시작 및 제어 로직
function startQuiz() {
  state.currentQuestionIndex = 0;
  // 스코어 초기화
  Object.keys(state.scores).forEach(key => state.scores[key] = 0);
  goToScreen("quiz");
  showQuestion();
}

function showQuestion() {
  const currentQuestion = QUESTIONS[state.currentQuestionIndex];
  
  // 프로그레스 바 & 스텝 텍스트 업데이트
  const currentStepNum = state.currentQuestionIndex + 1;
  const progressPercent = (currentStepNum / QUESTIONS.length) * 100;
  
  quizStepText.textContent = `Question ${currentStepNum}/${QUESTIONS.length}`;
  quizStepPercent.textContent = `${Math.round(progressPercent)}%`;
  quizProgressFill.style.width = `${progressPercent}%`;
  
  quizQuestionTitle.textContent = currentQuestion.title;
  
  // 이미지 로딩 및 캡션 설정
  quizImgA.src = currentQuestion.optionA.image;
  quizImgB.src = currentQuestion.optionB.image;
  
  quizLabelA.textContent = currentQuestion.optionA.label;
  quizLabelB.textContent = currentQuestion.optionB.label;
  
  // 선택 클래스 초기화
  quizCardA.classList.remove("selected");
  quizCardB.classList.remove("selected");
}

function handleQuizSelection(option) {
  const currentQuestion = QUESTIONS[state.currentQuestionIndex];
  const selectedOptionData = option === "A" ? currentQuestion.optionA : currentQuestion.optionB;
  const selectedCard = option === "A" ? quizCardA : quizCardB;
  
  // 클릭 애니메이션 클래스 지정
  selectedCard.classList.add("selected");
  
  // 가중치 누적
  Object.entries(selectedOptionData.weights).forEach(([type, weight]) => {
    if (state.scores[type] !== undefined) {
      state.scores[type] += weight;
    }
  });
  
  // 약간의 딜레이를 줘서 클릭 피드백을 눈으로 인지하게 함
  setTimeout(() => {
    state.currentQuestionIndex++;
    
    if (state.currentQuestionIndex < QUESTIONS.length) {
      showQuestion();
    } else {
      calculateResult();
    }
  }, 400);
}

// 7. 결과 분석 및 추천 매칭 로직
function calculateResult() {
  // 점수가 가장 높은 두 개 유형 판별
  const sortedTypes = Object.entries(state.scores)
    .sort((a, b) => b[1] - a[1]); // 내림차순 정렬
  
  state.mainChugumi = sortedTypes[0][0];
  state.subChugumi = sortedTypes[1][0];
  
  // 로컬 스토리지에 캐싱
  localStorage.setItem("chugumi_cached_v1", JSON.stringify({
    scores: state.scores,
    mainChugumi: state.mainChugumi,
    subChugumi: state.subChugumi,
    personalColor: state.personalColor
  }));
  
  showResult();
}

function showResult() {
  const mainData = CHUGUMI_TYPES[state.mainChugumi];
  const subData = CHUGUMI_TYPES[state.subChugumi];
  
  // 결과 상단 프로필 매핑
  resultProfileSubtitle.textContent = `당신의 서브 무드는 ${subData.name.split(" (")[0]}`;
  resultProfileTitle.textContent = mainData.name.split(" (")[0];
  resultProfileDesc.textContent = `${mainData.description} 아울러 서브 분위기인 '${subData.name.split(" (")[0]}' 무드를 블렌딩하여 더욱 특색있고 완성도 높은 개성을 드러내 보세요.`;
  
  // 해시태그 합치기 (중복제거)
  const allTags = Array.from(new Set([...mainData.hashtags, ...subData.hashtags])).slice(0, 5);
  resultTagsList.innerHTML = "";
  allTags.forEach(tag => {
    const span = document.createElement("span");
    span.className = "result-tag";
    span.textContent = tag;
    resultTagsList.appendChild(span);
  });
  
  // 핀터레스트 무드보드 콜라주 이미지 매핑 (다양하고 특색있는 무드를 위해 main과 sub 믹스)
  moodImg1.src = mainData.moodImages[0];
  moodImg2.src = subData.moodImages[1] || mainData.moodImages[1];
  moodImg3.src = mainData.moodImages[2] || subData.moodImages[2];
  
  // 퍼스널컬러 필터 스위치 위치 세팅
  updateToneFilterUI();
  
  // 큐레이션 패션/뷰티 아이템 렌더링
  renderCuration(false);
  
  goToScreen("result");
}

// 8. 웜/쿨 퍼스널컬러 필터 및 큐레이션 렌더러
function setPersonalColor(color) {
  if (state.personalColor === color) return;
  
  state.personalColor = color;
  updateToneFilterUI();
  
  // 뷰티 아이템 카드들만 스무스하게 갱신
  renderCuration(false);
}

function updateToneFilterUI() {
  if (state.personalColor === "Warm") {
    toneToggleSelector.classList.remove("cool");
    btnWarmTone.classList.add("active");
    btnCoolTone.classList.remove("active");
    document.body.classList.remove("cool-active");
  } else {
    toneToggleSelector.classList.add("cool");
    btnWarmTone.classList.remove("active");
    btnCoolTone.classList.add("active");
    document.body.classList.add("cool-active");
  }
}

// 큐레이션 추천 아이템 빌더
function renderCuration(forceShuffle = false) {
  lookbookCardsContainer.innerHTML = "";
  
  const categories = ["outer", "top", "bottom", "lip", "eye", "blush"];
  
  categories.forEach(category => {
    let matchedItem = null;
    
    if (!forceShuffle && state.currentCuration[category] && isMatchingFilters(state.currentCuration[category], category)) {
      // 기존 매칭 상품이 필터 조건(웜/쿨)에 부합하면 재활용
      matchedItem = state.currentCuration[category];
    } else {
      // 신규 검색 및 랜덤 셔플
      const candidates = fetchProductCandidates(category);
      if (candidates.length > 0) {
        matchedItem = candidates[Math.floor(Math.random() * candidates.length)];
      } else {
        // Fallback: Basic 카테고리 상품 매치 (예외 처리)
        matchedItem = PRODUCTS.find(p => p.category === (category === "lip" || category === "eye" || category === "blush" ? "beauty" : category) && p.chugumiTags.includes("Basic"));
      }
      state.currentCuration[category] = matchedItem;
    }
    
    if (matchedItem) {
      createProductCard(matchedItem, category);
    }
  });
}

// 카테고리별 후보군 상품 필터링 엔진
function fetchProductCandidates(category) {
  const isBeauty = ["lip", "eye", "blush"].includes(category);
  
  return PRODUCTS.filter(p => {
    // 1. 카테고리 체크
    if (isBeauty) {
      if (p.category !== "beauty" || p.subCategory !== category) return false;
    } else {
      if (p.category !== category) return false;
    }
    
    // 2. 추구미 태그 체크 (Main 또는 Sub 태그를 포함해야 함)
    const hasTag = p.chugumiTags.some(t => t === state.mainChugumi || t === state.subChugumi);
    if (!hasTag) return false;
    
    // 3. 퍼스널컬러 필터 체크 (뷰티 제품의 경우만 웜/쿨 필터링을 강하게 적용)
    if (isBeauty) {
      if (p.personalColor !== "Neutral" && p.personalColor !== state.personalColor) return false;
    }
    
    return true;
  });
}

// 상품 필터 일치 여부 판정기
function isMatchingFilters(item, category) {
  const isBeauty = ["lip", "eye", "blush"].includes(category);
  if (isBeauty) {
    if (item.personalColor !== "Neutral" && item.personalColor !== state.personalColor) return false;
  }
  return item.chugumiTags.some(t => t === state.mainChugumi || t === state.subChugumi);
}

// 개별 상품 카드 그리기
function createProductCard(product, category) {
  const card = document.createElement("div");
  card.className = "item-card";
  
  // 카테고리명 한글 치환
  const categoryLabels = {
    outer: "아우터",
    top: "상의",
    bottom: "하의",
    lip: "메이크업 립",
    eye: "메이크업 아이",
    blush: "메이크업 치크"
  };
  
  card.innerHTML = `
    <div class="item-card-img-wrapper">
      <img src="${product.imageUrl}" alt="${product.name}" loading="lazy">
    </div>
    <div class="item-card-info">
      <div class="item-card-header">
        <span class="item-brand">${product.brand}</span>
        <span class="item-category-tag">${categoryLabels[category]}</span>
      </div>
      <h4 class="item-name">${product.name}</h4>
      <div class="item-card-footer">
        <p class="item-desc">${product.desc || '매칭된 룩에 어울리는 추천 소품'}</p>
        <div>
          <button class="btn-alternative-trigger" data-id="${product.id}">품절대비</button>
          <a href="${product.shopUrl}" target="_blank" class="btn-buy">구매하기</a>
        </div>
      </div>
    </div>
  `;
  
  // 대체 상품 팝업 바인딩
  const btnAlt = card.querySelector(".btn-alternative-trigger");
  btnAlt.addEventListener("click", () => openAlternativeModal(product));
  
  lookbookCardsContainer.appendChild(card);
}

// 9. 대체 상품 모달 팝업 제어
function openAlternativeModal(product) {
  modalItemTitle.textContent = `${product.name} 대체 추천`;
  modalAlternativeList.innerHTML = "";
  
  const alts = ALTERNATIVE_PRODUCTS[product.id] || [
    { name: "에센셜 베이직 코디 의류", brand: "자라(ZARA)" },
    { name: "데일리 스탠다드 아웃핏 제품", brand: "코스(COS)" },
    { name: "내추럴 매칭 뷰티 코스메틱", brand: "롬앤" }
  ];
  
  alts.forEach(alt => {
    const div = document.createElement("div");
    div.className = "alternative-item";
    div.innerHTML = `
      <div>
        <span class="alt-brand">${alt.brand}</span>
        <div class="alt-name">${alt.name}</div>
      </div>
      <a href="https://www.google.com/search?q=${encodeURIComponent(alt.brand + ' ' + alt.name)}" target="_blank" class="btn-buy" style="font-size: 0.7rem;">검색</a>
    `;
    modalAlternativeList.appendChild(div);
  });
  
  alternativeModal.classList.add("active");
}

// 10. 이미지 저장 (Canvas API 기반 룩북 처방전 생성)
function saveResultAsImage() {
  btnSaveImage.disabled = true;
  btnSaveImage.innerHTML = `
    <svg class="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
      <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
      <path d="M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4z" fill="currentColor"></path>
    </svg>
    이미지 생성 중...
  `;
  
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  
  // 모바일 캡처 카드 사이즈 설정
  canvas.width = 450;
  canvas.height = 800;
  
  // 1) 배경 그리기 (크림슨 그라데이션 바탕)
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, "#1c040d");
  grad.addColorStop(0.5, "#0b0b0d");
  grad.addColorStop(1, "#080809");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // 2) 데코 그리드/도트 장식
  ctx.fillStyle = "rgba(138, 21, 56, 0.1)";
  ctx.beginPath();
  ctx.arc(canvas.width, 0, 180, 0, Math.PI * 2);
  ctx.fill();
  
  // 3) 헤더 타이틀 및 고대 브랜딩 텍스트
  ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
  ctx.font = "bold 10px 'Pretendard'";
  ctx.fillText("CHUGUMI.ME DIAGNOSIS RESULTS", 30, 45);
  
  ctx.fillStyle = "#8A1538";
  ctx.fillRect(30, 55, 30, 3);
  
  // 4) 메인 추구미 결과 타이틀
  const mainName = CHUGUMI_TYPES[state.mainChugumi].name.split(" (")[0];
  const subName = CHUGUMI_TYPES[state.subChugumi].name.split(" (")[0];
  
  ctx.fillStyle = "#ff8fa3";
  ctx.font = "600 13px 'Pretendard'";
  ctx.fillText(`SUB MOOD: ${subName}`, 30, 85);
  
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 32px 'Pretendard'";
  ctx.fillText(mainName, 30, 125);
  
  // 5) 설명 상자 (글래스모피즘 분위기 박스)
  ctx.fillStyle = "rgba(255, 255, 255, 0.03)";
  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.beginPath();
  ctx.roundRect(30, 150, 390, 110, 16);
  ctx.fill();
  ctx.stroke();
  
  // 설명 텍스트 (자동 줄바꿈 처리)
  ctx.fillStyle = "#d4d4d8";
  ctx.font = "400 13px 'Pretendard'";
  const descText = CHUGUMI_TYPES[state.mainChugumi].description;
  wrapText(ctx, descText, 45, 185, 360, 20);
  
  // 6) 매칭 룩북 상품 목록 그리기
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 15px 'Pretendard'";
  ctx.fillText("My Curation Palette", 30, 290);
  
  const selectedProductList = [
    { label: "Outer", item: state.currentCuration.outer },
    { label: "Top", item: state.currentCuration.top },
    { label: "Bottom", item: state.currentCuration.bottom },
    { label: "Beauty", item: state.currentCuration.lip } // 대표로 Lip 매칭
  ];
  
  let imgLoadedCount = 0;
  const totalImgs = selectedProductList.length;
  
  selectedProductList.forEach((entry, idx) => {
    const yPos = 310 + (idx * 105);
    
    // 상품 배경 카드
    ctx.fillStyle = "rgba(255, 255, 255, 0.02)";
    ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
    ctx.beginPath();
    ctx.roundRect(30, yPos, 390, 90, 12);
    ctx.fill();
    ctx.stroke();
    
    // 텍스트 기입
    ctx.fillStyle = "#8A1538";
    ctx.font = "bold 10px 'Pretendard'";
    ctx.fillText(entry.label.toUpperCase(), 130, yPos + 25);
    
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 14px 'Pretendard'";
    // 상품명 생략 처리
    let nameText = entry.item ? entry.item.name : "기본 아이템";
    if (nameText.length > 20) nameText = nameText.substring(0, 18) + "...";
    ctx.fillText(nameText, 130, yPos + 48);
    
    ctx.fillStyle = "#a1a1aa";
    ctx.font = "400 11px 'Pretendard'";
    ctx.fillText(entry.item ? entry.item.brand : "에센셜 스토어", 130, yPos + 68);
    
    // 이미지 비동기 로딩 후 그리기 (CORS 회피용 crossOrigin 적용)
    const img = new Image();
    img.crossOrigin = "anonymous";
    
    // Unsplash의 경우 캐싱에 의해 CORS 거부가 뜨는 현상을 피하기 위해 타임스탬프 쿼리스트링 첨부
    img.src = entry.item ? `${entry.item.imageUrl}&t=${Date.now()}` : "";
    
    img.onload = function() {
      // 둥근 사각형으로 이미지 크롭 클리핑
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(42, yPos + 10, 70, 70, 8);
      ctx.clip();
      ctx.drawImage(img, 42, yPos + 10, 70, 70);
      ctx.restore();
      
      checkDrawComplete();
    };
    
    img.onerror = function() {
      // 대체 회색박스
      ctx.fillStyle = "#333333";
      ctx.beginPath();
      ctx.roundRect(42, yPos + 10, 70, 70, 8);
      ctx.fill();
      
      checkDrawComplete();
    };
  });
  
  function checkDrawComplete() {
    imgLoadedCount++;
    if (imgLoadedCount === totalImgs) {
      // 7) 하단 웹사이트 워터마크 로고
      ctx.fillStyle = "rgba(255, 255, 255, 0.2)";
      ctx.font = "italic bold 12px 'Pretendard'";
      ctx.fillText("Chugumi.me", 30, 765);
      
      ctx.font = "400 10px 'Pretendard'";
      ctx.fillText("KU Season 1. All Rights Reserved.", 340, 765);
      
      // 파일 다운로드 트리거
      const link = document.createElement("a");
      link.download = `Chugumi_${state.mainChugumi}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      
      // 버튼 상태 원상복구
      btnSaveImage.disabled = false;
      btnSaveImage.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="7 10 12 15 17 10"></polyline>
          <line x1="12" y1="15" x2="12" y2="3"></line>
        </svg>
        결과 룩북 이미지 저장
      `;
    }
  }
}

// Canvas 텍스트 한글 자동 줄바꿈 유틸리티 함수
function wrapText(context, text, x, y, maxWidth, lineHeight) {
  const words = text.split("");
  let line = "";
  
  for (let n = 0; n < words.length; n++) {
    let testLine = line + words[n];
    let metrics = context.measureText(testLine);
    let testWidth = metrics.width;
    if (testWidth > maxWidth && n > 0) {
      context.fillText(line, x, y);
      line = words[n];
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  context.fillText(line, x, y);
}

// 11. 링크 카카오톡/클립보드 공유 기능
function shareResultLink() {
  // 현재 도메인 + 공유 결과 파라미터 조합
  const shareUrl = `${window.location.origin}${window.location.pathname}?main=${state.mainChugumi}&sub=${state.subChugumi}&color=${state.personalColor}`;
  
  // 클립보드 복사
  navigator.clipboard.writeText(shareUrl).then(() => {
    showToast();
  }).catch(() => {
    // 대체 얼럿
    alert("공유 링크 주소: " + shareUrl);
  });
}

function showToast() {
  toastMessage.classList.add("active");
  setTimeout(() => {
    toastMessage.classList.remove("active");
  }, 2500);
}

// 12. 서비스 초기화 및 다시 시작
function restartService() {
  // 로컬 스토리지 클리어
  localStorage.removeItem("chugumi_cached_v1");
  // 쿼리 스트링 리셋
  if (window.location.search) {
    window.history.replaceState({}, document.title, window.location.pathname);
  }
  
  state.currentQuestionIndex = 0;
  state.mainChugumi = null;
  state.subChugumi = null;
  state.personalColor = "Warm";
  
  // 홈 스크린으로 회귀
  goToScreen("home");
}
