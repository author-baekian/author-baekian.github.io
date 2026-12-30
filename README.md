# BAEK IAN · 백이안 — 작가 공식 홈페이지

- 배포 주소: https://author-baekian.github.io/
- 저장소: https://github.com/author-baekian/author-baekian.github.io (GitHub Pages · `main` 브랜치 루트)
- 정적 HTML 한 장(`index.html`) + `assets/` (CSS·JS·표지·시 영화·포스터).

## 구조

```
index.html               모든 섹션(히어로·작가·신간·서가·시 영화·라운지·컨택트)
assets/css/style.css     다크 묵녹/차콜/골드 테마 (Noto Serif KR · Gowun Batang · Cormorant Garamond)
assets/js/app.js         내비게이션, 갈래 필터, 구매 링크 슬롯, 영상 모달
assets/covers/*.jpg      19권 표지 (600×900, 2:3)
assets/film/*.jpg        시 영화 포스터 (960×540)
assets/video/*.mp4       시 영화 4편 (720p 웹 경량판)
assets/img/hero.jpg      첫 화면 배경
assets/img/deep-green.jpg 라운지 배경 텍스처
favicon.svg / robots.txt / .nojekyll
```

## 책 카드에 구매 링크 붙이기

`index.html`의 각 책 카드(`<article class="book" data-book-id="...">`)와 NEW RELEASE 카드에
비어 있는 속성이 있습니다. 유통이 열리면 주소만 넣으면 카드 아래에 그 서점 버튼이 자동으로 생깁니다.

```html
<article class="book" data-genre="소설" data-book-id="doorframe"
         data-upaper="https://www.upaper.kr/..." data-yes24="" data-kyobo=""
         data-aladin="" data-ridi="">
```

지원하는 속성: `data-upaper`(유페이퍼) · `data-yes24` · `data-kyobo` · `data-aladin` · `data-ridi`.
빈 값이면 버튼이 나오지 않습니다.

## 수정 후 배포

```bash
git add -A && git commit -m "설명" && git push
```

GitHub Pages가 `main` 루트를 1분 안팎으로 다시 배포합니다.
