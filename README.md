# BAEK IAN · 백이안 — 작가 공식 홈페이지

- 배포 주소: https://author-baekian.github.io/
- 저장소: https://github.com/author-baekian/author-baekian.github.io (GitHub Pages · `main` 루트)
- 2026-12-30: 선정님이 받은 클로드 홈페이지 원본 ZIP(`baekian-homepage-29338debbcee4dcc80a73ac107eec5be.zip`)을 **수정 없이 그대로** 올린 배포본. `index.html`·`covers/`·`photos/`·`films/`·`music/`·`안내.txt`가 ZIP과 바이트 단위로 같습니다. (`.nojekyll`·`robots.txt`·이 README만 호스팅용으로 덧붙임)
- 문구·디자인·애니메이션·파일을 임의로 고치지 말 것. 고칠 때는 원본 ZIP/아티팩트에서 고친 뒤 통째로 교체한다.

## 구성 (ZIP 원본 그대로)

```
index.html     홈페이지 전체 (CSS·JS·폰트 링크 포함 한 장, 35,547바이트)
covers/        책 표지 19장
photos/        portrait.jpg (히어로) · cafe2.jpg (THE AUTHOR)
films/         시 영화 4편(fire·rings·f1·f3 mp4)과 포스터 jpg 4장
music/         gymnopedie.mp3 (배경음악, 사티 짐노페디 1번)
안내.txt       제작 안내 (원본 ZIP에 동봉)
```

자세한 구성·문구·링크는 `안내.txt` 참고. 모든 파일 경로는 상대경로라 사이트 루트(`/`)에서 그대로 열립니다.

## 수정 후 배포

```bash
git add -A && git commit -m "설명" && git push
```

GitHub Pages가 `main` 루트를 1분 안팎으로 다시 배포합니다.
