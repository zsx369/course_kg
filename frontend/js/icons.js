/**
 * Lucide icon loader — linear/broken style icons
 * 固定版本 + 防抖 MutationObserver + 性能优化
 */
(function(){
  'use strict';

  if (window.__lucideLoaded) return;
  window.__lucideLoaded = true;

  function renderIcons() {
    if (!window.lucide) return;
    lucide.createIcons({
      attrs: { 'stroke-width': '1.5' }
    });
  }

  // 固定 Lucide 版本，避免 CDN 缓存问题
  var script = document.createElement('script');
  script.src = 'https://unpkg.com/lucide@0.344.0';
  script.onload = renderIcons;

  document.head.appendChild(script);

  // ---- 防抖 MutationObserver ----
  // 监控动态插入的 [data-lucide] 元素，自动渲染
  // 使用 300ms 防抖避免频繁触发
  var observerTimer = null;

  function debouncedRender() {
    if (observerTimer) return;
    observerTimer = setTimeout(function() {
      observerTimer = null;
      renderIcons();
    }, 300);
  }

  if (window.MutationObserver) {
    var observer = new MutationObserver(function(mutations) {
      var needsRender = false;
      for (var i = 0; i < mutations.length; i++) {
        var added = mutations[i].addedNodes;
        if (added && added.length > 0) {
          for (var j = 0; j < added.length; j++) {
            var node = added[j];
            // 检查新节点本身或子节点是否有 data-lucide 属性
            if (node.nodeType === 1) {
              if (node.hasAttribute && node.hasAttribute('data-lucide')) {
                needsRender = true;
                break;
              }
              if (node.querySelectorAll && node.querySelectorAll('[data-lucide]').length > 0) {
                needsRender = true;
                break;
              }
            }
          }
        }
        if (needsRender) break;
      }
      if (needsRender) debouncedRender();
    });
    // 只监听子节点添加/移除，不监听属性变化
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: false,
      characterData: false
    });
  }

  // ---- 全局刷新方法 ----
  // 动态渲染完成后手动调用
  window.refreshIcons = function() {
    if (window.lucide) {
      lucide.createIcons({
        attrs: { 'stroke-width': '1.5' }
      });
    }
  };
})();
