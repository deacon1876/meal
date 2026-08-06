/**
 * data.js
 * 삼성본관 도보권 "룸 있는 식당" 지도 — 비즈니스 회식·접대 가이드 데이터
 *
 * 출처: 삼성본관(서울 중구 세종대로 55) 도보권 프라이빗 룸 식당 리서치 리포트
 * 좌표는 도로명 주소 기준 추정치이며, 일부 항목은 건물 단위의 근사 좌표를 사용했습니다.
 * 방문 전 반드시 전화로 룸 보유 여부·예약을 재확인하세요.
 */

// 지도 기준점 — 삼성본관
const HQ = {
  name: "삼성본관",
  lat: 37.5623686,
  lng: 126.9755254,
  address: "서울 중구 세종대로 55 (태평로2가 250)"
};

// 카테고리별 색상 (지도 마커 & UI 배지에 공통 사용) — 클래식 퍼플 팔레트
const CATEGORY_COLORS = {
  "한우/고기": "#7A2E4D",
  "한정식": "#5B3A8E",
  "중식": "#A6752E",
  "일식": "#3F4E7A",
  "기타": "#6E5A7E"
};

// 룸 확실도 색상
const ROOM_LEVEL_COLORS = {
  certain: "#3F6B4C",
  partial: "#B8860B",
  unclear: "#8A8A8A"
};
const ROOM_LEVEL_LABELS = {
  certain: "룸 확실",
  partial: "룸 부분적",
  unclear: "룸 불명확"
};

class Restaurant {
  constructor({
    id, name, category, address, lat, lng,
    phone = "", menu = "", room = "", roomLevel = "certain",
    hours = "", website = null, reviewLink = null, distanceMeters = null
  }) {
    this.id = id;
    this.name = name;
    this.category = category;
    this.address = address;
    this.lat = lat;
    this.lng = lng;
    this.phone = phone || "";
    this.menu = menu || "";
    this.room = room || "";           // 룸 관련 상세 설명
    this.roomLevel = roomLevel;        // "certain" | "partial" | "unclear"
    this.hours = hours || "";
    this.website = website || null;
    this.reviewLink = reviewLink || null;
    this.distanceMeters = distanceMeters;
  }

  // 도보 소요 시간(분). 실측 거리(m)가 있으면 그 값을 우선 사용하고,
  // 없으면 삼성본관 좌표 기준 Haversine 직선거리로 계산합니다(67m/분 기준).
  get walkMinutes() {
    if (this.distanceMeters != null) {
      return Math.max(1, Math.round(this.distanceMeters / 67));
    }
    const R = 6371000;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(this.lat - HQ.lat);
    const dLng = toRad(this.lng - HQ.lng);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(HQ.lat)) * Math.cos(toRad(this.lat)) * Math.sin(dLng / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.max(1, Math.round((R * c) / 67));
  }
}

const restaurants = [
  new Restaurant({
    id: 1, name: "태산1970 서울시청본점", category: "한우/고기",
    address: "서울 중구 세종대로11길 47 (위치 추정)", lat: 37.5621, lng: 126.9737,
    phone: "050-71432-1970",
    room: "확실 — 2층 전 좌석이 프라이빗 룸. 1층은 넓은 홀.", roomLevel: "certain",
    menu: "한우 1+ 살치살·갈비살·등심·차돌 세트, 우대갈비, 육회비빔밥",
    hours: "매일 11:00~22:00(LO 21:00), 일요일 휴무",
    reviewLink: "https://www.diningcode.com/profile.php?rid=gsye9aLu80p1"
  }),
  new Restaurant({
    id: 2, name: "대보정 서울시청역점", category: "한우/고기",
    address: "서울 중구 세종대로9길 41 (퍼시픽타워)", lat: 37.5613397, lng: 126.9730201,
    room: "확실 — 전체가 룸으로 구성, 사실상 예약 필수.", roomLevel: "certain",
    menu: "대 세트 199,000원 · 보 세트 129,000원 · 정 세트 109,000원, 평일 한우 샤브샤브·불고기 세트 39,000원",
    hours: "매일 11:00~22:00",
    reviewLink: "https://www.diningcode.com/profile.php?rid=P8UsgaK2pFo5"
  }),
  new Restaurant({
    id: 3, name: "창고43 시청점", category: "한우/고기",
    address: "서울 중구 서소문로 120 (ENA빌딩 1층, 위치 추정)", lat: 37.5628, lng: 126.9750,
    room: "확실 — 홀+룸, 룸 예약 시 옷장 완비. 콜키지 프리.", roomLevel: "certain",
    menu: "창고스페셜(안심+등심) 150g 39,000원, 설화등심",
    hours: "런치 11:30~14:00 / 디너 17:30~22:00, 일요일 휴무",
    reviewLink: "https://www.diningcode.com/profile.php?rid=nZQ0muf7jQay"
  }),
  new Restaurant({
    id: 4, name: "고우가 광화문점", category: "한우/고기",
    address: "서울 중구 세종대로 136 (SFC몰 지하2층, 위치 추정)", lat: 37.5665, lng: 126.9767,
    room: "확실(추정 강함) — 룸식당으로 프라이빗 코스 제공.", roomLevel: "certain",
    menu: "스페셜 코스 120g 99,000원 / 150g 109,000원, A코스 39,000원, 트러플수프·비장탄 한우구이",
    hours: "11:30~22:00(브레이크 15:00~17:00)",
    reviewLink: "https://www.diningcode.com/profile.php?rid=NjpmGBVfAKTA"
  }),
  new Restaurant({
    id: 5, name: "남촌회관", category: "한우/고기",
    address: "서울 중구 세종대로20길 19 (유성빌딩, 위치 추정)", lat: 37.5645, lng: 126.9778,
    phone: "0507-1352-7479",
    room: "부분적 — 프라이빗 룸 1개뿐, 조기 예약 필요.", roomLevel: "partial",
    menu: "남촌 생갈비 250g 23,000원, 숙성특목살 18,000원, 암소투뿔등심 39,000원",
    hours: "평일 11:30~22:00(브레이크 14:00~17:00), 주말 15:00~22:00",
    reviewLink: "https://www.diningcode.com/profile.php?rid=jOXvjBxcqCT9"
  }),
  new Restaurant({
    id: 6, name: "서경한우 남대문점", category: "한우/고기",
    address: "서울 중구 남대문로 인근 (위치 추정)", lat: 37.5600, lng: 126.9772,
    room: "불명확 — 룸 여부 명시 확인 필요. 상차림비 별도.", roomLevel: "unclear",
    menu: "한우/소고기 전문"
  }),
  new Restaurant({
    id: 7, name: "아리연", category: "한정식",
    address: "서울 중구 세종대로12길 12 (호텔 그레이스리 지하1층, 위치 추정)", lat: 37.5643, lng: 126.9742,
    phone: "02-757-1994",
    room: "확실 — 전 공간 개별룸(100석+), 대형 연회장(빔프로젝터·마이크) 별도.", roomLevel: "certain",
    menu: "남도 해산물·생선회·세꼬시·해초 코스",
    hours: "11:30~22:00(브레이크 14:30~17:30), 일요일 휴무",
    reviewLink: "https://www.diningcode.com/profile.php?rid=kKHXmQQDp8Wj"
  }),
  new Restaurant({
    id: 8, name: "서라벌한정식", category: "한정식",
    address: "서울 중구 서소문로 101-1 (대건빌딩, 위치 추정)", lat: 37.5625, lng: 126.9748,
    phone: "02-775-6797",
    room: "확실 — 위층에 룸 구비.", roomLevel: "certain",
    menu: "한정식 코스(1인 25,000원대), 생오리주물럭·육전·새우구이",
    hours: "11:30~21:30(브레이크 14:30~17:00)",
    reviewLink: "https://www.diningcode.com/profile.php?rid=aigQiqSA3jCs"
  }),
  new Restaurant({
    id: 9, name: "해담채 시청점", category: "한정식",
    address: "서울 중구 칠패로 37 (위치 추정)", lat: 37.5590, lng: 126.9722,
    phone: "02-318-4997",
    room: "확실 — 전 좌석 룸(대형룸+프라이빗룸).", roomLevel: "certain",
    menu: "해담채 정식(세꼬시), 주방장 특선 세트 약 31,000원",
    hours: "11:00~22:00(브레이크 14:30~17:30), 일요일 휴무",
    reviewLink: "https://www.diningcode.com/profile.php?rid=prb1xyLZg9i9"
  }),
  new Restaurant({
    id: 10, name: "한가람", category: "한정식",
    address: "서울 중구 북창동 93-35 일대 (위치 추정)", lat: 37.5635, lng: 126.9779,
    room: "확실(리뷰상 룸 보유) — 조용한 분위기, 저염·건강식.", roomLevel: "certain",
    menu: "전복비빔밥 13,000원, 보리굴비정식 25,000원, 불고기정식 30,000원"
  }),
  new Restaurant({
    id: 11, name: "무궁화 (롯데호텔서울 38층)", category: "한정식",
    address: "서울 중구 을지로 30 (롯데호텔서울 본관 38층)", lat: 37.5648, lng: 126.9816,
    phone: "02-317-7061",
    room: "확실 — 별실 다수(약 7실, 2~30석), 로비 전용 엘리베이터. 남산 시티뷰.", roomLevel: "certain",
    menu: "코스 1인 19만~35만원대(방문 전 확인). ※메인타워 7~25층 개조공사 중이므로 동선 사전 확인 권장(~2026.8.13)",
    reviewLink: "https://www.diningcode.com/profile.php?rid=k0h6CyPxceoZ"
  }),
  new Restaurant({
    id: 12, name: "도원 (더플라자 호텔 3층)", category: "중식",
    address: "서울 중구 소공로 119 (더플라자 호텔 3층)", lat: 37.5646, lng: 126.9784,
    phone: "02-310-7300",
    room: "확실 — 룸 10실, 전 룸 서울광장 뷰. 별실 80석+홀 72석.", roomLevel: "certain",
    menu: "탕수육(1976년 개업, tvN 수요미식회 소개), 무릉 코스 등 정식 12종",
    hours: "11:30~22:00(브레이크 14:30~18:00)",
    reviewLink: "https://www.diningcode.com/profile.php?rid=Go7so1Kp5CWR"
  }),
  new Restaurant({
    id: 13, name: "홍연 (웨스틴조선 서울 LL층)", category: "중식",
    address: "서울 중구 소공로 106 (웨스틴 조선 서울 LL층)", lat: 37.5641, lng: 126.9789,
    phone: "02-317-0494",
    room: "확실 — 별실(자스민·우롱 룸 등), 룸 전용 입구. 미쉐린 가이드 서울 2023 선정.", roomLevel: "certain",
    menu: "광둥식 코스, 북경오리, 딤섬. 주말특선 10코스 135,000원",
    hours: "매일 12:00~22:00(브레이크 15:00~18:00, LO 21:00)",
    reviewLink: "https://www.diningcode.com/profile.php?rid=1ZopVGgjNEZk"
  }),
  new Restaurant({
    id: 14, name: "도림 (롯데호텔 서울 37층)", category: "중식",
    address: "서울 중구 을지로 30 (롯데호텔 서울 메인타워 37층)", lat: 37.5648, lng: 126.9816,
    phone: "02-317-7101",
    room: "확실 — 다양한 규모의 별실. 37층 시티뷰. 미쉐린 가이드 서울 2024 선정.", roomLevel: "certain",
    menu: "런치 코스 약 9만원~, 디너 코스 약 10만원~, 북경오리",
    hours: "런치 11:30~14:30 / 디너 18:00~22:00",
    reviewLink: "https://www.diningcode.com/profile.php?rid=3HExZ5KGowQ0"
  }),
  new Restaurant({
    id: 15, name: "VIP참치 북창점", category: "일식",
    address: "서울 중구 남대문로1길 6 (은성빌딩 2층)", lat: 37.5628, lng: 126.9781,
    phone: "02-777-0081",
    room: "확실 — 전 좌석 룸(2인룸 포함). 봉사료 없음.", roomLevel: "certain",
    menu: "참치 특선 코스(해체쇼), 참다랑어(혼마구로) 전문",
    hours: "평일 11:30~22:00(브레이크 15:00~17:00), 주말 휴무",
    reviewLink: "https://www.diningcode.com/profile.php?rid=J00ViHHpGS95"
  }),
  new Restaurant({
    id: 16, name: "하나노마이 (남대문)", category: "일식",
    address: "서울 중구 남대문로 7 (위치 추정)", lat: 37.5600, lng: 126.9773,
    room: "확실 — 개별룸 10개 + 단체석 50석, 조용한 접대 적합.", roomLevel: "certain",
    menu: "사시미 모둠, 스키야키 정식(런치), 해물짬뽕",
    hours: "저녁 위주, 일요일 휴무(지점 방문 전 확인 권장)",
    reviewLink: "https://www.diningcode.com/profile.php?rid=KPGD90lMxpQI"
  }),
  new Restaurant({
    id: 17, name: "스시조 (웨스틴조선 서울 20층)", category: "일식",
    address: "서울 중구 소공로 106 (웨스틴조선호텔 20층)", lat: 37.5641, lng: 126.9789,
    room: "확실 — 1팀 전용 룸형 스시 오마카세(약 20㎡, 최대 5인). 미쉐린 플레이트.", roomLevel: "certain",
    menu: "스시 오마카세(전복·성게 등), 디너 1인 35만원(리뷰 기준)",
    reviewLink: "https://www.diningcode.com/profile.php?rid=BFAihbIfBBJV"
  }),
  new Restaurant({
    id: 18, name: "모모야마 (롯데호텔 서울 38층)", category: "일식",
    address: "서울 중구 을지로 30 (롯데호텔 서울 38층)", lat: 37.5648, lng: 126.9816,
    room: "확실(추정) — 일식 코스, 북한산·도심 뷰.", roomLevel: "certain",
    menu: "런치·디너 가이세키 코스",
    reviewLink: "https://www.diningcode.com/profile.php?rid=2xXJhEMzq2cU"
  }),
  new Restaurant({
    id: 19, name: "쿠로야", category: "일식",
    address: "서울 중구 서소문로 116 (유원빌딩, 위치 추정)", lat: 37.5628, lng: 126.9747,
    phone: "02-756-0022",
    room: "부분적 — 룸 또는 테이블별 칸막이. 5~6명 소규모 회식.", roomLevel: "partial",
    menu: "스키야키 1인 15,000원, 와규모둠 2인 47,200원"
  }),
  new Restaurant({
    id: 20, name: "손가 황구네", category: "기타",
    address: "서울 중구 다동길 24-4 (위치 추정)", lat: 37.5667, lng: 126.9800,
    phone: "02-775-0933",
    room: "확실(칸막이 개별룸) — 대부분 테이블이 칸막이 개별룸.", roomLevel: "certain",
    menu: "닭볶음탕 3만원부터",
    reviewLink: "https://www.traveltimes.co.kr/news/articleView.html?idxno=90060"
  }),
  new Restaurant({
    id: 21, name: "소공소공", category: "기타",
    address: "서울 중구 북창동 11-4, 2층 (위치 추정)", lat: 37.5631, lng: 126.9780,
    room: "불명확 — 단독룸 표기하나 컨셉이 와인바/요리주점과 상이. 전화 확인 필요.", roomLevel: "unclear",
    menu: "요리주점/해초바다요리, 튀김수육 32,000원",
    hours: "17:00~24:00, 일요일 휴무",
    reviewLink: "https://www.diningcode.com/profile.php?rid=McED6eo4yXMS"
  }),
  new Restaurant({
    id: 22, name: "월가갈비 북창동", category: "한우/고기",
    address: "서울 중구 세종대로18길 22, 1·2·3층 (위치 추정)", lat: 37.5637, lng: 126.9776,
    phone: "0507-1368-9414",
    room: "추정 있음 — 다이닝코드 개별룸 리스트 등재, 개수·수용인원 미확인.", roomLevel: "partial",
    menu: "월가 생갈비 220g 26,000원, 양념돼지갈비 260g 25,000원, 벽돌갈비 32,500원",
    hours: "매일 11:00~22:30(브레이크 14:30~16:30)"
  })
];

// ── 가맹점 추가/삭제/검색 유틸 함수 ─────────────────────────────

function addRestaurant(restaurant) {
  restaurants.push(restaurant);
  return restaurants;
}

function removeRestaurant(id) {
  const idx = restaurants.findIndex((r) => r.id === id);
  if (idx > -1) restaurants.splice(idx, 1);
  return restaurants;
}

// 이름/주소/카테고리/메뉴 텍스트를 대상으로 검색
function searchRestaurants(query) {
  const q = (query || "").trim().toLowerCase();
  if (!q) return restaurants;
  return restaurants.filter((r) =>
    [r.name, r.address, r.category, r.menu, r.room].join(" ").toLowerCase().includes(q)
  );
}

function filterByCategory(list, category) {
  if (!category || category === "전체") return list;
  return list.filter((r) => r.category === category);
}

function filterByWalkMinutes(list, maxMinutes) {
  if (!maxMinutes) return list;
  return list.filter((r) => r.walkMinutes <= maxMinutes);
}

// level: "certain" | "partial" | "unclear" | null(전체)
function filterByRoomLevel(list, level) {
  if (!level) return list;
  return list.filter((r) => r.roomLevel === level);
}
