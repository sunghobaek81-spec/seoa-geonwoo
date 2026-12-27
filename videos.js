/* ============================================================
   서아 · 건우 보관함 — 영상 목록 (v1.0 · 2026-12-27)
   ------------------------------------------------------------
   새 영상은 아래 videos 배열 맨 앞에 덩어리 하나만 추가하고
   version을 0.1 올리면 끝. 카드·히어로·칩 개수는 자동 계산됩니다.

   꼭 필요한 값
     id       : 겹치지 않는 영문 키
     title    : 영상 제목 (검색·카드에 그대로 표시)
     date     : "YYYY-MM-DD"
     who      : "서아" | "건우"
     tags     : 필터 칩 이름 배열. 예) ["건우", "학교·유치원", "쇼츠"]
                (칩: 전체 / 서아 / 건우 / 학교·유치원 / 체스대회)
     format   : "youtube" | "drive"
     kind     : "Shorts" | "드라이브 대기" 등 사람이 읽는 구분

   유튜브 영상
     youtubeId : 유튜브 영상 ID (주소의 watch?v= / shorts/ 뒤 값)
     link      : 유튜브 주소
     thumb     : "https://i.ytimg.com/vi/{youtubeId}/hqdefault.jpg"
   드라이브 영상
     driveId   : 드라이브 파일 ID (주소의 /d/ 뒤 값)
     link      : 드라이브 공유 주소

   선택 값
     thumb     : 썸네일 주소. null 이면 theme 그라데이션이 썸네일이 됩니다.
     theme     : "coral" | "blue" | "yellow" | "mint" | "purple"
     heroBadge : 히어로 카드 왼쪽 위 글자 (예: "서아 · 송명초")
     heroCaption: 히어로 썸네일 아래 문구
     meta      : 카드 아래 작은 글자 (예: "유치원", "건우")
     memo      : 카드·재생창에 함께 보여 줄 메모
     isNew     : true 면 NEW 배지 표시
   ============================================================ */
window.SG_DATA = {
  version: "1.0",
  updated: "2026-12-27",
  chips: ["전체", "서아", "건우", "학교·유치원", "체스대회"],
  videos: [
    {
      id: "seoa-songmyeong-4-3",
      title: "서아의 송명초 4학년 3반 이야기",
      date: "2026-12-26",
      who: "서아",
      tags: ["서아", "학교·유치원"],
      format: "drive",
      kind: "드라이브 대기",
      driveId: "1YvnjU_Sd62c6gpB8EYIqNTqmFs-5ZfdR",
      link: "https://drive.google.com/file/d/1YvnjU_Sd62c6gpB8EYIqNTqmFs-5ZfdR/view?usp=drivesdk",
      thumb: null,
      theme: "coral",
      heroBadge: "서아 · 송명초",
      heroCaption: "4학년 3반의 소중한 기록",
      meta: "송명초",
      memo: "유튜브 업로드 후 링크·썸네일 교체 예정",
      isNew: true
    },
    {
      id: "geonwoo-kkumnarae-5",
      title: "건우의 꿈유치원 꿈나래 5반 이야기",
      date: "2026-12-26",
      who: "건우",
      tags: ["건우", "학교·유치원"],
      format: "drive",
      kind: "드라이브 대기",
      driveId: "1sdBjJkuXpQ359dPryPkwdaIEMtrvtFcS",
      link: "https://drive.google.com/file/d/1sdBjJkuXpQ359dPryPkwdaIEMtrvtFcS/view?usp=drivesdk",
      thumb: null,
      theme: "blue",
      heroBadge: "건우 · 꿈유치원",
      heroCaption: "꿈나래 5반의 하루",
      meta: "유치원",
      memo: "유튜브 업로드 후 링크·썸네일 교체 예정",
      isNew: true
    },
    {
      id: "geonwoo-bubble-comic",
      title: "건우꿈유치원 말풍선 코믹형",
      date: "2026-12-23",
      who: "건우",
      tags: ["건우", "학교·유치원", "쇼츠"],
      format: "youtube",
      kind: "Shorts",
      youtubeId: "wUTawlvdNyQ",
      link: "https://youtube.com/shorts/wUTawlvdNyQ",
      thumb: "https://i.ytimg.com/vi/wUTawlvdNyQ/hqdefault.jpg",
      theme: "yellow",
      heroBadge: "건우 · 꿈유치원",
      heroCaption: "말풍선 코믹형 쇼츠",
      meta: "건우",
      memo: "",
      isNew: false
    },
    {
      id: "geonwoo-timestamp-diary",
      title: "건우꿈유치원 감성 타임스탬프 일기형",
      date: "2026-12-23",
      who: "건우",
      tags: ["건우", "학교·유치원", "쇼츠"],
      format: "youtube",
      kind: "Shorts",
      youtubeId: "xGIiTJP0ATM",
      link: "https://youtube.com/shorts/xGIiTJP0ATM",
      thumb: "https://i.ytimg.com/vi/xGIiTJP0ATM/hqdefault.jpg",
      theme: "mint",
      heroBadge: "건우 · 꿈유치원",
      heroCaption: "감성 타임스탬프 일기형 쇼츠",
      meta: "건우",
      memo: "",
      isNew: false
    }
  ],
  /* 아직 영상이 없는 칸에 보여 주는 ‘예정’ 카드 (체스대회·가족 여행 등) */
  placeholder: {
    tag: "예정",
    badge: "추가 가능",
    title: "체스대회·가족 여행 기록",
    meta: "링크 주시면 자동 추가",
    theme: "purple"
  }
};
