/* ============================================================
   백이안 · BAEK IAN — 작가 공식 홈페이지 스크립트
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 내비게이션: 스크롤 상태 / 모바일 메뉴 / 현재 섹션 ---------- */

  var nav = document.getElementById('nav');
  var toggle = nav.querySelector('.nav-toggle');
  var menu = document.getElementById('nav-menu');
  var toTop = document.querySelector('.to-top');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    nav.classList.toggle('scrolled', y > 24);
    toTop.classList.toggle('show', y > 700);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function closeMenu() {
    nav.classList.remove('menu-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', '메뉴 열기');
  }

  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('menu-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  });

  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* 현재 보고 있는 섹션 표시 */
  var navLinks = Array.prototype.slice.call(menu.querySelectorAll('a'));
  if ('IntersectionObserver' in window) {
    var byId = {};
    navLinks.forEach(function (a) {
      var id = a.getAttribute('href').slice(1);
      var el = document.getElementById(id);
      if (el) byId[id] = a;
    });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (a) { a.classList.remove('active'); });
          var link = byId[entry.target.id];
          if (link) link.classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    Object.keys(byId).forEach(function (id) {
      observer.observe(document.getElementById(id));
    });
  }

  /* ---------- THE COLLECTION 갈래별 필터 ---------- */

  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.filter'));
  var books = Array.prototype.slice.call(document.querySelectorAll('.book'));
  var statusEl = document.getElementById('filter-status');
  var total = books.length;
  var current = 'all';

  var FILTER_TEXT = {
    all: '열아홉 권 모두 보기',
    '소설': '소설 · 8권',
    '수필': '수필 · 2권',
    '동화': '동화 · 2권',
    '툰': '툰 · 1권',
    '시': '시 · 1권',
    '서평': '서평 · 5권'
  };

  function applyFilter(value) {
    current = value;
    filterBtns.forEach(function (b) {
      var on = b.getAttribute('data-filter') === value;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var shown = 0;
    books.forEach(function (book) {
      var match = value === 'all' || book.getAttribute('data-genre') === value;
      book.hidden = !match;
      if (match) shown++;
    });
    if (statusEl) {
      statusEl.textContent = (value === 'all')
        ? FILTER_TEXT.all
        : (FILTER_TEXT[value] || value + ' · ' + shown + '권');
    }
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyFilter(btn.getAttribute('data-filter'));
    });
  });

  /* ---------- 구매 링크 슬롯 ------------------------------------------
     유통이 열리면 각 카드의 data-upaper / data-yes24 / data-kyobo /
     data-aladin / data-ridi 속성에 주소만 넣으면 버튼이 자동으로 생깁니다.
     예) data-upaper="https://www.upaper.kr/book/1236462"
  -------------------------------------------------------------------- */

  var STORES = [
    ['upaper', '유페이퍼'],
    ['yes24', '예스24'],
    ['kyobo', '교보문고'],
    ['aladin', '알라딘'],
    ['ridi', '리디북스']
  ];

  Array.prototype.forEach.call(document.querySelectorAll('[data-book-id]'), function (card) {
    var slot = card.querySelector('.book-links');
    if (!slot) return;
    STORES.forEach(function (pair) {
      var url = (card.getAttribute('data-' + pair[0]) || '').trim();
      if (!url) return;
      var a = document.createElement('a');
      a.className = 'buy-link';
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = pair[1];
      slot.appendChild(a);
    });
  });

  /* ---------- POETRY FILM 모달 ---------- */

  var dialog = document.getElementById('film-dialog');
  var video = document.getElementById('film-video');
  var caption = document.getElementById('film-dialog-caption');
  var closeBtn = dialog ? dialog.querySelector('.film-close') : null;

  function openFilm(card) {
    if (!dialog) return;
    var posterImg = card.querySelector('img');
    video.pause();
    video.setAttribute('poster', posterImg ? posterImg.getAttribute('src') : '');
    video.src = card.getAttribute('data-video');
    caption.textContent = '「' + card.getAttribute('data-title') + '」  ' + card.getAttribute('data-meta');
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    document.body.classList.add('no-scroll');
    var played = video.play();
    if (played && typeof played.catch === 'function') played.catch(function () { /* 사용자가 직접 누르게 둠 */ });
  }

  function stopVideo() {
    if (!video) return;
    video.pause();
    video.removeAttribute('src');
    video.load();
  }

  function closeFilm() {
    stopVideo();
    if (dialog.open) dialog.close();
  }

  Array.prototype.forEach.call(document.querySelectorAll('.film-card'), function (card) {
    card.addEventListener('click', function () { openFilm(card); });
  });

  if (dialog) {
    if (closeBtn) closeBtn.addEventListener('click', closeFilm);
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) closeFilm();
    });
    dialog.addEventListener('close', function () {
      stopVideo();
      document.body.classList.remove('no-scroll');
    });
  }

  /* ---------- 필터 상태 초기값 (aria 동기화) ---------- */
  applyFilter(current);

  /* ---------- 해시로 들어온 경우 내비 메뉴 닫기 ---------- */
  window.addEventListener('hashchange', closeMenu);
})();
