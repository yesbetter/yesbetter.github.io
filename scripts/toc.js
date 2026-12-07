// 文章大纲滚动高亮（与上游同款行为）：先给正文标题补 id，再把目录链接对上号
(function () {
  var content = document.querySelector('.post-page .content');
  if (!content) return;
  var headings = Array.prototype.slice.call(content.querySelectorAll('h2, h3, h4'));
  var links = Array.prototype.slice.call(document.querySelectorAll('.toc-sidebar .toc-link, .toc-inline .toc-link'));
  if (!headings.length || !links.length) return;
  // 按顺序给标题编号并修正目录链接，保证点击能跳到对应位置
  var perList = headings.length;
  links.forEach(function (link, i) {
    var h = headings[i % perList];
    if (!h) return;
    if (!h.id) h.id = 'toc-heading-' + (i % perList);
    link.setAttribute('href', '#' + h.id);
  });
  // 滚动高亮（只高亮宽屏侧边栏）
  var sidebarLinks = Array.prototype.slice.call(document.querySelectorAll('.toc-sidebar .toc-link'));
  var items = sidebarLinks.map(function (link) {
    var id = decodeURIComponent(link.getAttribute('href').slice(1));
    var heading = id ? document.getElementById(id) : null;
    return heading ? { link: link, heading: heading } : null;
  }).filter(function (x) { return x !== null; });
  if (!items.length) return;
  var sidebar = document.querySelector('.toc-sidebar');
  var current = null, ticking = false;
  function update() {
    ticking = false;
    var active = items[0].link;
    for (var i = 0; i < items.length; i++) {
      if (items[i].heading.getBoundingClientRect().top <= 120) active = items[i].link;
      else break;
    }
    if (active !== current) {
      if (current) current.classList.remove('active');
      active.classList.add('active');
      current = active;
      if (sidebar && sidebar.scrollHeight > sidebar.clientHeight) {
        sidebar.scrollTo({ top: active.offsetTop - sidebar.clientHeight / 2 });
      }
    }
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
})();
