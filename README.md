# 서아 · 건우 보관함 (v1.0)

서아·건우의 학교·유치원·체스대회 영상을 모아 보는 **가족 전용 영상 앨범 웹앱**.
GitHub Pages: https://sunghobaek81-spec.github.io/seoa-geonwoo/

- 시안 A · 밝은 포토앨범형 (크림 `#FFFDF8` · 산호 `#FF7A59` · 먹색 `#1E1B18` · 보더 `#F0EAE0`)
- 홈 화면 추가(iOS): Safari 공유 → **홈 화면에 추가** → `서아건우 보관함` 아이콘
- 최신 영상 = `최신 올라온 이야기` 히어로 카드, 나머지 = 2열 앨범 그리드 (`최신순/오래된순` 토글)
- 검색: 제목·대상·태그·연도·메모를 실시간 검색
- 필터 칩: `전체` · `서아` · `건우` · `학교·유치원` · `체스대회` (개수 자동 표시)
- 카드 탭 → 재생창(유튜브는 임베드, 드라이브는 미리보기) + 원본 열기 링크

## 프라이버시

- `<meta name="robots" content="noindex, nofollow">`, `robots.txt` (`Disallow: /`) 로 검색엔진 색인을 막는다.
- `서아건우` 유튜브 채널 영상은 **일부 공개(링크를 아는 사람만)** 로만 올린다.
- 헤더의 `🔒 가족 전용` 배지를 누르면 안내가 열린다.
- 주소를 아는 사람은 누구나 볼 수 있으니 가족 밖에 공유하지 않는다.

## 파일

| 파일 | 역할 |
| --- | --- |
| `index.html` | 화면 구조 · 스타일 · 동작 (전부 여기) |
| `videos.js` | **영상 목록 데이터** — 새 영상은 여기만 고치면 된다 |
| `manifest.webmanifest`, `assets/` | 홈 화면 아이콘·앱 정보 |
| `robots.txt` | 검색엔진 차단 |
| `tools/make_icons.py` | 아이콘 다시 만들기 (PIL) |

## 새 영상 추가하기

1. `videos.js` 의 `videos` 배열 맨 앞에 항목 하나를 추가한다.

```js
{
  id: "seoa-chess-2027-01",              // 겹치지 않는 영문 키
  title: "서아의 연수체스대회 이야기",
  date: "2027-01-10",                    // YYYY-MM-DD
  who: "서아",                            // "서아" | "건우"
  tags: ["서아", "체스대회"],              // 필터 칩 이름
  format: "youtube",                      // "youtube" | "drive"
  kind: "Shorts",                         // 또는 "드라이브 대기"
  youtubeId: "XXXXXXXXXXX",               // 유튜브 ID
  link: "https://youtube.com/shorts/XXXXXXXXXXX",
  thumb: "https://i.ytimg.com/vi/XXXXXXXXXXX/hqdefault.jpg",
  theme: "coral",                         // 썸네일 실패 시 그라데이션: coral|blue|yellow|mint|purple
  heroBadge: "서아 · 체스대회",
  heroCaption: "대회 당일의 기록",
  meta: "체스대회",
  memo: "",
  isNew: true
}
```

2. `version` 을 `0.1` 올린다 (예: `1.0` → `1.1`).
3. `git commit -am "v1.1 — …" && git push` → 1~2분 뒤 Pages에 반영.

> 드라이브에 있는 영상은 `format: "drive"`, `driveId: "<파일 ID>"`, `link: "<공유 주소>"`, `thumb: null` 로 넣으면
> 그라데이션 썸네일로 카드가 생기고, 탭하면 드라이브 미리보기 재생창이 열린다.

## 배포

```bash
cd work/seoa-geonwoo
git push origin main
gh api repos/sunghobaek81-spec/seoa-geonwoo/pages --jq '.html_url, .status'
```
