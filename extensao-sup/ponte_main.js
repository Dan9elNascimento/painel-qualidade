/* Qualidade Sup (gestão) — roda na página do WMS: carrega o painel (sempre a versão mais nova) e cria a "ponte" com a extensão. */
(function () {
  if (window.top !== window) return;
  var PAINEL_JS = 'https://dan9elnascimento.github.io/painel-qualidade/painel.js?modo=sup';
  window.__painelAppSup = 'ext-1.3.0';
  window.painelPonteSup = function (json) { window.postMessage({ __painelS: 'pedido', json: json }, location.origin); };
  window.addEventListener('message', function (e) {
    if (e.source !== window || !e.data || e.data.__painelS !== 'resposta') return;
    if (window.__painelRespostaSup) window.__painelRespostaSup(e.data.id, e.data.ok, e.data.json);
  });
  function carregar() {
    if (document.getElementById('painel-qualidade-sup-raiz') || document.getElementById('painel-qualidade-sup-js')) return;
    var s = document.createElement('script');
    s.id = 'painel-qualidade-sup-js'; s.charset = 'utf-8'; s.src = PAINEL_JS + '&v=' + Date.now();
    (document.head || document.documentElement).appendChild(s);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', carregar); else carregar();
})();
