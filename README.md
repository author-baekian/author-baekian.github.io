# BAEK IAN · 백이안 — 작가 공식 홈페이지

- 배포 주소: https://author-baekian.github.io/
- 저장소: https://github.com/author-baekian/author-baekian.github.io (GitHub Pages · `main` 브랜치 루트)
- 2026-12-30, 클로드 아티팩트(`https://claude.ai/artifact/7Nhi3QvAKUDF89HREz2AQ2`)의 HTML·CSS·JS·이미지·영상·음원을 **원문 그대로** 옮긴 1:1 클론. 문구·색·폰트·여백·애니메이션(`.rise`, `.beam`, 음악 이퀄라이저 등)을 임의로 고치지 말 것. 디자인을 바꾸려면 아티팩트 원본을 먼저 고친다.

## 구조

```
index.html          아티팩트 원문 한 장 (head: 폰트 링크 + :root/.band/.wrap/.orn/.beam/.rise 스타일, body: 섹션·모달·스크립트)
photos/portrait.jpg 히어로 — 한옥 옥상 테라스 흑백 사진
photos/cafe2.jpg    THE AUTHOR — 창가 통화 흑백 사진
covers/*.jpg        19권 표지 (아티팩트와 동일 파일, 480×686 크롭)
films/*.mp4|jpg     시 영화 4편과 포스터 (fire=기억, rings=나이테, f1=토끼와 달팽이의 우체통, f3=빈손으로 내린 별)
music/gymnopedie.mp3 배경음악 (MUSIC 버튼)
favicon.svg / robots.txt / .nojekyll
```

## 문구·구성 메모 (아티팩트 그대로)

- 내비: `BAEK IAN` / AUTHOR · NEW · COLLECTION · FILM · LOUNGE · CONTACT / `MUSIC` (배경음악 토글)
- HERO: `NOVEL · ESSAY · FAIRY TALE · POETRY` / `BAEK IAN` (Bodoni Moda) / `백 이 안` / 골드 선+점 / `글로 빚는 고요, 사유가 머무는 여백.` / `나의 아타락시아, 그리고 슈필라움.` / `서가로 들어가기` · `브런치에서 읽기` / `SCROLL`
- THE AUTHOR: `나는 글을 사랑한다.` / `언젠가 사라질 나를, 사라지지 않을 문장에 새긴다.` / `백이안` / 白 비어 있음 · 異 다름 · 安 고요 / `비어 있고 저마다 다른 마음을, 문학이라는 고요 속으로 초대하는 사람.`
- NEW RELEASE: `2027년 1월, 첫 문이 열린다` — 1. 1 《슬픔이 머무는 문틀》 · 1. 2 《기억의 미식가 : 전시된 자아》
- THE COLLECTION: `열아홉 권의 밤` / 필터 전체·소설·수필·동화·툰·시·서평 / 19권 (제목·갈래·소개·출간 문구는 `index.html`의 `B` 배열)
- POETRY FILM: `시가 움직이는 밤` / `소리를 켜고, 한 편씩 천천히.` / FILM 01~04
- 2027: `19권` + 갈래별 막대 8줄
- READERS' LOUNGE: `밤의 서재` / `작가에게 편지 쓰기`(편지 모달 → 메일 applesjy@naver.com · 인스타그램) / `함께 나누는 이야기`(open.kakao.com/o/ptoeOu1i)
- CONTACT: `다음 페이지는, 당신과 함께.` / BRUNCH · INSTAGRAM / 푸터 `백이안 © 백이안`

## 구매 링크 준비

책 카드 `<div class="book" data-upaper-id="...">`와 NEW RELEASE 카드 `<article class="feat" data-upaper-id="...">`에
슬러그(`munteul`, `misikga`, `heundeullim` …)가 붙어 있습니다. 나중에 링크를 붙일 때 이 값을 쓴다.

## 수정 후 배포

```bash
git add -A && git commit -m "설명" && git push
```

GitHub Pages가 `main` 루트를 1분 안팎으로 다시 배포합니다.
