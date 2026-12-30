/* Qualidade Sup — extensão: lê o Cubiscan e o EOS Returns From Buyer em segundo plano (só leitura). */
const CUB_URL = 'https://script.google.com/a/shopee.com/macros/s/AKfycbzfv3G8biAdsTp5DMWptXOwDgrMFwCCbAb50LQ72Hogbvj0A1wXpQB1uzYbN5M1gTEk/exec?page=cubscan';
const EOS_URL = 'https://script.google.com/a/macros/shopee.com/s/AKfycbz5FswTU34sEJjI4ZRozlVOP5nBcJsoo6UpUlmZBPEEqiXb9TfrdQQSZswAYnRT1iwm/exec';
const WMS_URL = 'https://wms.ssc.shopee.com.br/';
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

// Roda dentro de cada quadro da página do Cubiscan: usa a mesma função do botão "Backlog" do site.
async function cubiscanNoQuadro(whs, comCriados) {
  if (!(window.google && google.script && google.script.run)) return { info: 'app do Cubiscan carregando' };
  const chama = (nb) => new Promise((ok, erro) => google.script.run.withSuccessHandler(ok)
    .withFailureHandler((e) => erro(new Error(String((e && e.message) || e)))).getCubbingItemsClient({ nb: nb, whs: whs }));
  let criados = null;
  if (!window.__criadoOk || comCriados) { try { const c = await chama('created'), dc = typeof c === 'string' ? JSON.parse(c) : c; criados = dc && dc.rows ? dc.rows : null; } catch (e) {} window.__criadoOk = 1; }
  const b = await chama('backlog'), d = typeof b === 'string' ? JSON.parse(b) : b;
  if (d && d.rows && d.rows.length) return { ok: true, dados: { rows: d.rows, lastUpdate: d.lastUpdate || '', criados: comCriados ? criados : null } };
  return { info: 'Cubiscan respondeu sem linhas' };
}

// Produtividade do Cubiscan por dia: a mesma função da aba "Produtividade" (filtro De/Até), um dia por vez.
async function cubProdNoQuadro(whs, dias) {
  if (!(window.google && google.script && google.script.run)) return { info: 'app do Cubiscan carregando' };
  const chama = (d) => new Promise((ok, erro) => google.script.run.withSuccessHandler(ok)
    .withFailureHandler((e) => erro(new Error(String((e && e.message) || e)))).getCubbingProdClient({ from: d, to: d, whs: whs }));
  const out = {};
  for (const d of dias || []) { try { const r = await chama(d); out[d] = typeof r === 'string' ? JSON.parse(r) : r; } catch (e) { out[d] = { erro: String(e.message || e) }; } }
  return { ok: true, dados: { dias: out } };
}

// Roda dentro de cada quadro do EOS: lê a lista "LH recebida" com o saldo.
function eosNoQuadro() {
  const ops = [...document.querySelectorAll('option')].map((o) => o.textContent.replace(/\s+/g, ' ').trim()).filter((t) => /saldo\s*:/i.test(t));
  if (!ops.length) {
    const b = [...document.querySelectorAll('button,a,li,div,span')].find((e) => /registro de tratativas/i.test(e.textContent || '') && e.children.length < 3);
    if (b) b.click();
    return document.querySelector('select') ? { info: 'lista de LH carregando' } : null;
  }
  const lhs = ops.map((t) => { const m = t.match(/^(\S+).*?saldo\s*:\s*(-?[\d.,]+)/i); return m ? { lh: m[1], saldo: Number(m[2].replace(/\./g, '').replace(',', '.')), texto: t } : null; }).filter(Boolean);
  return { ok: true, dados: { lhs: lhs } };
}

async function rodarEmSite(url, func, args, segundos) {
  const janela = await chrome.windows.create({ url: url, focused: false, state: 'minimized', type: 'popup' });
  const tabId = janela.tabs[0].id;
  let manter = false;
  try {
    const inicio = Date.now(); let logins = 0, ultimo = 'página carregando', mostrou = false;
    while (Date.now() - inicio < segundos * 1000) {
      await esperar(1500);
      let aba; try { aba = await chrome.tabs.get(tabId); } catch (e) { throw new Error('A janela do site foi fechada.'); }
      if (/^https:\/\/accounts\.google\./.test(aba.url || aba.pendingUrl || '')) {
        if (++logins >= 5) {
          manter = true;
          await chrome.windows.update(janela.id, { state: 'normal', focused: true });
          throw new Error('Faça login na sua conta Google da Shopee na janela que abriu e tente de novo.');
        }
        continue;
      }
      logins = 0;
      // Se o Chrome segurar a janela minimizada, mostra ela pequena (sem tirar o foco)
      if (!mostrou && Date.now() - inicio > 20000) { mostrou = true; try { await chrome.windows.update(janela.id, { state: 'normal', width: 420, height: 300, left: 0, top: 0, focused: false }); } catch (e) {} }
      let res;
      try { res = await chrome.scripting.executeScript({ target: { tabId: tabId, allFrames: true }, world: 'MAIN', func: func, args: args }); }
      catch (e) { ultimo = e.message; continue; }
      for (const f of res) { const r = f.result; if (r && r.ok) return r.dados; if (r && r.info) ultimo = r.info; }
    }
    throw new Error('O site não respondeu a tempo (' + ultimo + ').');
  } finally {
    if (!manter) { try { await chrome.windows.remove(janela.id); } catch (e) {} }
  }
}

// Produtividade: manda os dados para o app (Apps Script) da planilha da pessoa e devolve a resposta
async function enviarPlanilha(url, corpo) {
  if (!/^https:\/\/script\.google\.com\/[^\s]+\/exec$/.test(String(url || ''))) throw new Error('Link da planilha inválido (tem que ser https://script.google.com/…/exec).');
  const r = await fetch(url, { method: 'POST', body: String(corpo || ''), headers: { 'content-type': 'text/plain;charset=utf-8' }, credentials: 'include', redirect: 'follow' });
  return { status: r.status, texto: await r.text() };
}

// Alerta de idle: manda para o bot Qualito (só no domínio dpaixao.site, com o token no cabeçalho)
async function enviarQualito(url, corpo, token) {
  if (!/^https:\/\/(([a-z0-9-]+\.)*dpaixao\.site|136-248-106-228\.sslip\.io)\/[^\s]*$/i.test(String(url || ''))) throw new Error('Link do Qualito inválido.');
  const r = await fetch(url, { method: 'POST', body: String(corpo || ''), headers: { 'content-type': 'application/json', 'x-qualito-token': String(token || '') }, credentials: 'omit' });
  return { status: r.status, texto: await r.text() };
}

chrome.runtime.onMessage.addListener((msg, sender, responder) => {
  (async () => {
    try {
      let dados;
      if (msg.acao === 'ping') dados = { versao: chrome.runtime.getManifest().version };
      else if (msg.acao === 'cubiscan') dados = await rodarEmSite(CUB_URL, cubiscanNoQuadro, [msg.whs || 'BRFPE1', !!msg.criados], 150);
      else if (msg.acao === 'cubProd') dados = await rodarEmSite(CUB_URL, cubProdNoQuadro, [msg.whs || 'BRFPE1', (msg.dias || []).slice(0, 21)], 180);
      else if (msg.acao === 'eosBacklog') dados = await rodarEmSite(EOS_URL, eosNoQuadro, [], 90);
      else if (msg.acao === 'planilha') dados = await enviarPlanilha(msg.url, msg.corpo);
      else if (msg.acao === 'qualito') dados = await enviarQualito(msg.url, msg.corpo, msg.token);
      else throw new Error('Ação desconhecida: ' + msg.acao);
      responder({ ok: true, dados: dados });
    } catch (e) { responder({ ok: false, erro: String((e && e.message) || e) }); }
  })();
  return true;
});

// Clique no ícone: no WMS mostra/esconde o painel; fora dele abre o WMS.
chrome.action.onClicked.addListener(async (aba) => {
  if (aba && /^https:\/\/wms\.ssc\.shopee\.com\.br\//.test(aba.url || '')) {
    try { await chrome.scripting.executeScript({ target: { tabId: aba.id }, world: 'MAIN', func: () => window.__painelSup && window.__painelSup.alternar() }); } catch (e) {}
  } else chrome.tabs.create({ url: WMS_URL });
});
