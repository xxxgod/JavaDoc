/* 侧边栏多级分组折叠 + 一键全部展开/收起（docsify 原生不支持）
 * DOM 两种形态都兼容：
 *   A. <li><p>分组名</p><ul>子项</ul></li>      —— 顶层分组
 *   B. <li>分组名<ul>子项</ul></li>              —— 嵌套分组（裸文本节点）
 * 状态按「父分组/子分组」路径存 localStorage；当前页所在分组及祖先自动展开
 */
(function () {
  var KEY = 'javadoc-sidebar-collapsed';
  var collapsed = {};
  try { collapsed = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { collapsed = {}; }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(collapsed)); } catch (e) {}
  }

  function label(el) {
    return (el.textContent || '').replace(/[▾▸]/g, '').trim();
  }

  function syncArrow(li, el) {
    var a = el.querySelector('.sb-arrow');
    if (!a) return;
    var want = li.classList.contains('collapsed') ? '▶' : '▼';
    if (a.textContent !== want) a.textContent = want;
  }

  function ensureTitle(li) {
    var p = li.querySelector(':scope > p');
    if (p) return p;
    if (!li.querySelector(':scope > ul')) return null;
    var txt = '';
    var remove = [];
    Array.prototype.forEach.call(li.childNodes, function (n) {
      if (n.nodeType === 3 && n.textContent.trim()) {
        txt += n.textContent.trim();
        remove.push(n);
      }
    });
    if (!txt) return null;
    remove.forEach(function (n) { li.removeChild(n); });
    p = document.createElement('p');
    p.textContent = txt;
    li.insertBefore(p, li.firstChild);
    return p;
  }

  function keyOf(li) {
    var parts = [];
    var cur = li;
    while (cur && cur.tagName === 'LI') {
      var p = cur.querySelector(':scope > p');
      if (p) parts.unshift(label(p));
      var ul = cur.parentElement;
      cur = ul ? ul.closest('li') : null;
    }
    return parts.join('/');
  }

  function groups() {
    return [].slice.call(document.querySelectorAll('.sidebar-nav li[data-sb="1"]'));
  }

  function setState(li, isCollapsed) {
    var p = li.querySelector(':scope > p');
    if (isCollapsed) {
      li.classList.add('collapsed');
      collapsed[keyOf(li)] = 1;
    } else {
      li.classList.remove('collapsed');
      delete collapsed[keyOf(li)];
    }
    if (p) syncArrow(li, p);
  }

  function allCollapsed() {
    var g = groups();
    return g.length > 0 && g.every(function (li) { return li.classList.contains('collapsed'); });
  }

  function toggleAll() {
    var toCollapse = !allCollapsed();
    groups().forEach(function (li) { setState(li, toCollapse); });
    save();
    updateAllBtn();
  }

  /* 底部"全部收起/展开"条，贴在 docsify 自带 toggle 上方 */
  function ensureAllBtn() {
    var host = document.querySelector('main') || document.body;
    var b = host.querySelector('.sb-toggle-all');
    if (!b) {
      b = document.createElement('div');
      b.className = 'sb-toggle-all';
      b.innerHTML = '<span class="sb-all-icon">⊟</span><span class="sb-all-text">全部收起</span>';
      b.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        toggleAll();
      });
      host.appendChild(b);
    }
    return b;
  }

  function updateAllBtn() {
    var b = ensureAllBtn();
    if (!b) return;
    var icon = b.querySelector('.sb-all-icon');
    var text = b.querySelector('.sb-all-text');
    var closed = allCollapsed();
    if (icon) icon.textContent = closed ? '⊞' : '⊟';
    if (text) text.textContent = closed ? '全部展开' : '全部收起';
  }

  function init() {
    var nav = document.querySelector('.sidebar-nav');
    if (!nav) return;

    Array.prototype.forEach.call(nav.querySelectorAll('li'), function (li) {
      if (!li.querySelector(':scope > ul')) return;

      var title = ensureTitle(li);
      if (!title) return;

      if (li.getAttribute('data-sb') !== '1') {
        li.setAttribute('data-sb', '1');
        li.classList.add('sb-group');
        var arrow = document.createElement('span');
        arrow.className = 'sb-arrow';
        title.insertBefore(arrow, title.firstChild);
        title.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          var k = keyOf(li);
          if (li.classList.contains('collapsed')) {
            li.classList.remove('collapsed');
            delete collapsed[k];
          } else {
            li.classList.add('collapsed');
            collapsed[k] = 1;
          }
          syncArrow(li, title);
          save();
          updateAllBtn();
        });
      }

      var key = keyOf(li);
      if (li.querySelector('a.active')) {
        li.classList.remove('collapsed');
        delete collapsed[key];
      } else if (collapsed[key]) {
        li.classList.add('collapsed');
      }
      syncArrow(li, title);
    });

    ensureAllBtn();
    updateAllBtn();
  }

  function boot() {
    var nav = document.querySelector('.sidebar-nav');
    if (!nav) { setTimeout(boot, 200); return; }
    init();
    // 首屏：折叠态已应用，放出侧栏（配合 CSS 的 1.5s 兜底）
    if (nav.children.length) document.documentElement.classList.add('sb-ready');

    var savedScroll = 0;
    var restoring = false;

    /* 路由切换前先记住侧栏滚动位置 */
    window.addEventListener('hashchange', function () {
      var sb = document.querySelector('.sidebar');
      savedScroll = sb ? sb.scrollTop : 0;
      restoring = true;
      // 同帧兜底（重建可能不触发 nav 的 childList）
      init();
    });

    /* 重建后在同一帧内立刻恢复折叠态，避免"先展开再收起"的闪烁 */
    var raf = null;
    function applyNow() {
      init();
      if (nav.children.length) document.documentElement.classList.add('sb-ready');
      if (restoring) {
        var sb = document.querySelector('.sidebar');
        if (sb) sb.scrollTop = savedScroll;
        restoring = false;
      }
      if (raf) { cancelAnimationFrame(raf); raf = null; }
      // 一帧后再兜一次，覆盖 docsify 分批插入节点的情况
      raf = requestAnimationFrame(function () { init(); raf = null; });
    }

    new MutationObserver(applyNow).observe(nav, { childList: true, subtree: true });
    // sidebar 节点整体被替换时（部分主题/插件行为）重新挂观察
    new MutationObserver(function () {
      var cur = document.querySelector('.sidebar-nav');
      if (cur && cur !== nav) { nav = cur; applyNow(); }
    }).observe(document.querySelector('.sidebar') || document.body, { childList: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();