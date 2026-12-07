/* 漫库官网交互：主题切换 / 顶栏 / 滚动出现 / 年份 */
(function () {
  'use strict';

  var root = document.documentElement;
  var STORE_KEY = 'manku-theme';
  var mq = window.matchMedia('(prefers-color-scheme: dark)');

  function applyTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    var btn = document.getElementById('themeBtn');
    if (btn) btn.setAttribute('aria-pressed', String(theme === 'dark'));
    var stage = document.querySelector('.mk-stage');
    if (stage) stage.classList.toggle('mk-dark', theme === 'dark');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#14181C' : '#FBF8F4');
    if (persist) {
      try { localStorage.setItem(STORE_KEY, theme); } catch (e) {}
    }
  }

  var saved = null;
  try { saved = localStorage.getItem(STORE_KEY); } catch (e) {}
  applyTheme(saved || (mq.matches ? 'dark' : 'light'), false);

  var themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
    });
  }

  // 系统主题变化时，仅在用户没有手动选择过时跟随
  mq.addEventListener('change', function (e) {
    var manual = null;
    try { manual = localStorage.getItem(STORE_KEY); } catch (err) {}
    if (!manual) applyTheme(e.matches ? 'dark' : 'light', false);
  });

  // 顶栏滚动态
  var nav = document.getElementById('nav');
  var onScroll = function () {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // 滚动出现
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // 年份
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
