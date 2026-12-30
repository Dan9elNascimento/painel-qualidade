// Base de Idle da Qualidade — recebe os dados do painel Qualidade Sup e guarda nas abas Semanas, Dias e Eventos.
// O Looker Studio lê estas abas. Não edite as abas na mão: o painel reescreve as semanas que manda.

// colunas de cada aba: qual é data e quais são números (o resto fica como texto)
var TIPOS = {
  Semanas: { data: [3], num: [9, 10, 11, 12, 13, 15, 16] },
  Dias:    { data: [1], num: [11, 12, 13, 14, 15, 16, 17, 18, 19] },
  Eventos: { data: [1], num: [11] }
};
var ORDEM = ['Semanas', 'Dias', 'Eventos'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var d = JSON.parse(e.postData.contents);
    // qualquer extensão (Sup ou normal) alimenta a Análise sem chave: só números agregados, campos fixos e dias recentes
    if (d.acao === 'alim_quando') return saida({ ok: true, em: Number(PropertiesService.getScriptProperties().getProperty('AN_ALIM_EM') || 0) });
    if (d.acao === 'alim_analise') return saida(anAlimentar(d.itens || []));
    var chave = PropertiesService.getScriptProperties().getProperty('CHAVE');
    if (!chave || d.token !== chave) return saida({ ok: false, erro: 'chave inválida' });
    if (d.acao === 'base_analise') { PropertiesService.getScriptProperties().setProperty('AN_ALIM_EM', String(Date.now())); return saida({ ok: true, gravados: anGravar(anRetPes(d.itens || []), 'painel') }); }
    if (d.acao !== 'base_idle') return saida({ ok: false, erro: 'ação desconhecida' });
    var ss = SpreadsheetApp.getActive(), total = {};
    ORDEM.forEach(function (nome) {
      var a = d.abas && d.abas[nome], cab = d.cab && d.cab[nome];
      if (!a || !cab) return;
      total[nome] = gravarAba(ss, nome, cab, a.grupos || [], a.linhas || []);
    });
    return saida({ ok: true, linhas: total });
  } catch (err) {
    return saida({ ok: false, erro: String(err && err.message || err) });
  } finally {
    lock.releaseLock();
  }
}

// Dashboard (página) — abre com conta Shopee; se a propriedade LEITORES tiver e-mails, só eles (e o dono) abrem
function doGet(e) {
  if (e && e.parameter && e.parameter.ping) return saida({ ok: true, app: 'base-idle-qualidade' });
  if (!podeVer()) return HtmlService.createHtmlOutput('<p style="font-family:sans-serif;padding:40px">Você não tem acesso a este painel. Fale com o Daniel.</p>');
  if (e && e.parameter && e.parameter.p === 'analise') return HtmlService.createTemplateFromFile('Analise').evaluate().setTitle('Análise da Qualidade · BRFPE1').addMetaTag('viewport', 'width=device-width, initial-scale=1');
  return HtmlService.createTemplateFromFile('Painel').evaluate().setTitle('Idle da Qualidade · BRFPE1').addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// usado pela página para embutir o logo (arquivo Logo.html, só com o data URI da imagem)
function include(nome) { return HtmlService.createHtmlOutputFromFile(nome).getContent().trim(); }

function podeVer() {
  var l = String(PropertiesService.getScriptProperties().getProperty('LEITORES') || '').toLowerCase().split(/[,;\s]+/).filter(String);
  if (!l.length) return true;
  var em = String(Session.getActiveUser().getEmail() || '').toLowerCase();
  return l.indexOf(em) >= 0 || em === String(Session.getEffectiveUser().getEmail() || '').toLowerCase();
}

function dados() {
  if (!podeVer()) throw new Error('sem acesso');
  var ss = SpreadsheetApp.getActive(), tz = Session.getScriptTimeZone();
  function ler(nome) {
    var sh = ss.getSheetByName(nome);
    if (!sh || sh.getLastRow() < 2) return [];
    return sh.getRange(2, 1, sh.getLastRow() - 1, sh.getLastColumn()).getValues().map(function (r) {
      return r.map(function (v) { return v instanceof Date ? Utilities.formatDate(v, tz, 'yyyy-MM-dd') : v; });
    });
  }
  var pr = PropertiesService.getScriptProperties(), hc = {};
  try { hc = JSON.parse(pr.getProperty('HC_MAPA') || '{}'); } catch (e) {}
  aplicarExcecoes(hc);
  return { dias: ler('Dias'), eventos: ler('Eventos'), hc: hc, hcEm: pr.getProperty('HC_EM') || '', em: new Date().toISOString() };
}

// A LISTA DE HC é pesada (demora ~1 min pra abrir). Por isso a página carrega com o turno
// guardado e chama atualizarHc() em segundo plano, que relê a lista e guarda só o pessoal do dash.
function atualizarHc() {
  if (!podeVer()) throw new Error('sem acesso');
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return null;
  try {
    var ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName('Dias'), quem = {};
    if (sh && sh.getLastRow() > 1) sh.getRange(2, 7, sh.getLastRow() - 1, 1).getValues().forEach(function (r) { var lg = String(r[0]).trim().toLowerCase().split('@')[0]; if (lg) quem[lg] = 1; });
    var tudo = listaHc(), m = {};
    Object.keys(quem).forEach(function (lg) { if (tudo[lg]) m[lg] = { t: tudo[lg].t, s: tudo[lg].s }; });
    var pr = PropertiesService.getScriptProperties();
    pr.setProperty('HC_MAPA', JSON.stringify(m));
    pr.setProperty('HC_EM', new Date().toISOString());
    aplicarExcecoes(m);
    return m;
  } finally { lock.releaseLock(); }
}

function aplicarExcecoes(m) { Object.keys(HC_EXCECOES).forEach(function (lg) { var x = m[lg] = m[lg] || {}; var e = HC_EXCECOES[lg]; for (var q in e) x[q] = e[q]; }); return m; }

// Turno e setor vêm da LISTA DE HC (só leitura). Lê apenas as colunas de turno, setor,
// processo e login — nada de CPF ou outros dados pessoais.
var HC_ID = '__HC_ID__', HC_GID = 602516479; // o ID real fica só no editor do Apps Script
// Exceções combinadas com a qualidade (o HC ainda não foi atualizado)
var HC_EXCECOES = {}; // preenchido só no editor (login: { s: 'QUALIDADE' })

function listaHc() {
  var ss = SpreadsheetApp.openById(HC_ID), sh = null;
  ss.getSheets().forEach(function (x) { if (x.getSheetId() === HC_GID) sh = x; });
  if (!sh) sh = ss.getSheetByName('LISTA');
  var nc = sh.getLastColumn(), nl = sh.getLastRow(), lin = 0, cab = null;
  var topo = sh.getRange(1, 1, Math.min(5, nl), nc).getDisplayValues();
  for (var i = 0; i < topo.length; i++) if (topo[i].indexOf('Turno') >= 0 && topo[i].indexOf('WMS Account/Email') >= 0) { lin = i + 1; cab = topo[i]; break; }
  if (!cab) throw new Error('cabeçalho da LISTA não encontrado');
  function col(nome) { var j = cab.indexOf(nome); return j < 0 ? null : sh.getRange(lin + 1, j + 1, nl - lin, 1).getDisplayValues(); }
  var turno = col('Turno'), setor = col('Setor'), proc = col('Processo'), status = col('Status'), wms = col('WMS Account/Email'), mail = col('E-mail Shopee');
  var m = {};
  for (var k = 0; k < turno.length; k++) {
    var ativo = !status || /ATIVO/i.test(status[k][0]);
    [wms && wms[k][0], mail && mail[k][0]].forEach(function (e) {
      var lg = String(e || '').trim().toLowerCase().split('@')[0];
      if (!lg || (m[lg] && m[lg].a && !ativo)) return;
      m[lg] = { t: String(turno[k][0]).trim().toUpperCase(), s: String(setor ? setor[k][0] : '').trim().toUpperCase(), pr: String(proc ? proc[k][0] : '').trim().toUpperCase(), a: ativo };
    });
  }
  return m;
}

function gravarAba(ss, nome, cab, grupos, linhas) {
  var sh = ss.getSheetByName(nome) || ss.insertSheet(nome), nc = cab.length, t = TIPOS[nome];
  var ult = sh.getLastRow(), velhas = ult > 1 ? sh.getRange(2, 1, ult - 1, nc).getValues() : [];
  var tira = {};
  grupos.forEach(function (g) { tira[String(g)] = 1; });
  var fica = velhas.filter(function (r) { return r[0] !== '' && !tira[texto(r[0])]; }).map(function (r) {
    return r.map(function (v, j) { return t.data.indexOf(j) >= 0 ? v : (t.num.indexOf(j) >= 0 ? v : texto(v)); });
  });
  var novas = linhas.map(function (r) {
    var x = [];
    for (var j = 0; j < nc; j++) {
      var v = r[j] === undefined || r[j] === null ? '' : r[j];
      if (t.data.indexOf(j) >= 0 && v) { var p = String(v).split('-'); v = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2])); }
      else if (t.num.indexOf(j) >= 0) v = v === '' ? '' : Number(v);
      else v = String(v);
      x.push(v);
    }
    return x;
  });
  var todas = fica.concat(novas);
  todas.sort(function (a, b) { return a[0] < b[0] ? 1 : a[0] > b[0] ? -1 : (String(a[5]) < String(b[5]) ? -1 : 1); });
  sh.clear();
  sh.getRange(1, 1, 1, nc).setValues([cab]).setFontWeight('bold').setBackground('#EE4D2D').setFontColor('#FFFFFF');
  sh.setFrozenRows(1);
  if (todas.length) {
    for (var j = 0; j < nc; j++) {
      var col = sh.getRange(2, j + 1, todas.length, 1);
      if (t.data.indexOf(j) >= 0) col.setNumberFormat('dd/mm/yyyy');
      else if (t.num.indexOf(j) >= 0) col.setNumberFormat(/%|Aproveitamento/.test(cab[j]) ? '0.0%' : '0.0');
      else col.setNumberFormat('@');
    }
    sh.getRange(2, 1, todas.length, nc).setValues(todas);
  }
  return todas.length;
}

function texto(v) {
  if (v instanceof Date) return Utilities.formatDate(v, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  return String(v);
}

function saida(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

// ======================================================================
// ANÁLISE DA QUALIDADE (página ?p=analise) — apresentação diária da supervisora
// Fontes (só leitura): RRs Cliente (OB_ALL + RR_BASE), Onboarding PE (Onboarding - Dados,
// HORAS EM TREINAMENTO) e LISTA DE HC (LC). Cubagem e Returns chegam do painel Sup (doPost
// 'base_analise'). Tudo fica guardado na aba "Analise" (data · campo · valor) pra ter histórico.
// Os IDs reais ficam só no editor do Apps Script.
// ======================================================================
var AN_RR_ID = '__RR_ID__', AN_ONB_ID = '__ONB_ID__';
var AN_CARGOS = ['AUXILIAR DE LOGISTICA I', 'REPRESENTANTE I', 'REPRESENTANTE II', 'FACILITADOR I', 'FACILITADOR II', 'OPERADOR DE EMPILHADEIRA', 'OPERADOR DE SELECIONADORA'];
var AN_STATUS = ['ATIVO', 'FERIAS', 'FÉRIAS', 'AFASTADO'];
var AN_CAB = ['Data', 'Campo', 'Valor', 'Fonte', 'Atualizado em'];

function anAba() {
  var ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName('Analise');
  if (!sh) {
    sh = ss.insertSheet('Analise');
    sh.getRange(1, 1, 1, AN_CAB.length).setValues([AN_CAB]).setFontWeight('bold').setBackground('#EE4D2D').setFontColor('#FFFFFF');
    sh.setFrozenRows(1);
    sh.getRange('A:C').setNumberFormat('@');
  }
  return sh;
}

// grava [[data, campo, valor]]; o que a supervisora editou na mão (fonte "manual") não é sobrescrito pelo automático
function anGravar(itens, fonte) {
  if (!itens || !itens.length) return 0;
  var sh = anAba(), ult = sh.getLastRow(), velhas = ult > 1 ? sh.getRange(2, 1, ult - 1, 5).getDisplayValues() : [];
  var idx = {}, agora = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm');
  velhas.forEach(function (r, i) { idx[r[0] + '|' + r[1]] = i; });
  var novas = [], mudou = false;
  itens.forEach(function (it) {
    var k = it[0] + '|' + it[1], v = typeof it[2] === 'string' ? it[2] : JSON.stringify(it[2]);
    if (idx[k] != null) {
      var r = velhas[idx[k]];
      if (r[3] === 'manual' && fonte !== 'manual') return;
      if (r[2] === v) return;
      velhas[idx[k]] = [it[0], it[1], v, fonte, agora]; mudou = true;
    } else { idx[k] = velhas.length; velhas.push([it[0], it[1], v, fonte, agora]); novas.push(1); mudou = true; }
  });
  if (!mudou) return 0;
  velhas = velhas.filter(function (r) { return r[2] !== '__apagar__'; });
  velhas.sort(function (a, b) { return a[0] < b[0] ? 1 : a[0] > b[0] ? -1 : (a[1] < b[1] ? -1 : 1); });
  sh.getRange(2, 1, Math.max(ult - 1, 1), 5).clearContent();
  if (velhas.length) sh.getRange(2, 1, velhas.length, 5).setValues(velhas);
  CacheService.getScriptCache().remove('an_kv');
  return itens.length;
}

// alimentação aberta (extensões do time): aceita só backlog de cubagem/Returns de hoje e Returns processados dos últimos 7 dias
var AN_ALIM_CAMPOS = { cub_back: 0, ret_back: 0, ret_proc: 7 };
function anAlimentar(itens) {
  var em = String(Session.getActiveUser().getEmail() || '').toLowerCase();
  if (em && !/@shopee\.com$/.test(em)) return { ok: false, erro: 'só conta Shopee' };
  var tz = Session.getScriptTimeZone(), hoje = new Date(), ok = [];
  var dia = function (n) { return Utilities.formatDate(new Date(hoje.getTime() - n * 86400000), tz, 'yyyy-MM-dd'); };
  (Array.isArray(itens) ? itens : []).slice(0, 20).forEach(function (it) {
    if (!Array.isArray(it) || !(it[1] in AN_ALIM_CAMPOS)) return;
    var d = String(it[0] || ''), v = Number(it[2]), max = AN_ALIM_CAMPOS[it[1]];
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || d > dia(0) || d < dia(max)) return;
    if (!isFinite(v) || v < 0 || v > 50000 || Math.floor(v) !== v) return;
    ok.push([d, it[1], v]);
  });
  if (!ok.length) return { ok: false, erro: 'nada válido' };
  PropertiesService.getScriptProperties().setProperty('AN_ALIM_EM', String(Date.now()));
  return { ok: true, gravados: anGravar(ok, 'extensao') };
}

// Returns por pessoa: o painel manda {login: n}; aqui vira {login: [turno, n]} pelo turno da lista de HC (fora do time = "Outros")
function anRetPes(itens) {
  var timeQ = null;
  return itens.map(function (it) {
    if (!it || it[1] !== 'ret_pes' || !it[2] || typeof it[2] !== 'object') return it;
    if (!timeQ) {
      timeQ = JSON.parse(PropertiesService.getScriptProperties().getProperty('AN_TIME') || '{}');
      Object.keys(HC_EXCECOES).forEach(function (lg) { if (HC_EXCECOES[lg].s === 'QUALIDADE' && !timeQ[lg]) timeQ[lg] = anTurno(HC_EXCECOES[lg].t) || 'T2'; });
    }
    var o = {};
    Object.keys(it[2]).forEach(function (lg) { var n = Number(it[2][lg]) || 0, k = String(lg).toLowerCase().split('@')[0]; if (n > 0) o[k] = [timeQ[k] || 'Outros', n]; });
    return [it[0], 'ret_pes', o];
  });
}

function anIso(v) {
  if (v instanceof Date) return Utilities.formatDate(v, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  var s = String(v || '').trim(), m;
  if ((m = s.match(/^(\d{4})-(\d{2})-(\d{2})/))) return m[1] + '-' + m[2] + '-' + m[3];
  if ((m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/))) return m[3] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[1]).slice(-2);
  return '';
}
function anTurno(t) { var m = String(t || '').match(/([123])/); return m ? 'T' + m[1] : ''; }
function anNum(s) { var n = Number(String(s).replace(/[%\s]/g, '').replace(/,/g, '')); return isNaN(n) ? null : n; }

// lê o que mudou nas planilhas de origem e guarda (RR dos últimos 7 dias + semanas, SKUs ofensores)
function anColetarRR() {
  var ss = SpreadsheetApp.openById(AN_RR_ID), ob = ss.getSheetByName('OB_ALL');
  var g = ob.getRange('M4:AA15').getDisplayValues(), itens = [];
  // colunas U..AA (índice 8..14) = dias; Q..T (4..7) = semanas
  var motivos = {};
  for (var l = 5; l < g.length; l++) if (/RETURN_REASON_/.test(g[l][0])) motivos[l] = g[l][0].replace('RETURN_REASON_', '').replace(/_/g, ' ');
  function bloco(j) {
    var o = { ord: anNum(g[2][j]), rr: anNum(g[3][j]), rate: anNum(g[4][j]), mot: {} };
    Object.keys(motivos).forEach(function (l) { var v = anNum(g[l][j]); if (v != null && o.rate) o.mot[motivos[l]] = v / o.rate; });
    return o;
  }
  for (var j = 8; j <= 14; j++) { var d = anIso(g[1][j]); if (d && anNum(g[2][j])) itens.push([d, 'rr', bloco(j)]); }
  for (var k = 4; k <= 7; k++) { var w = anIso(g[1][k]); if (w && anNum(g[2][k])) itens.push([w, 'rr_sem', bloco(k)]); }
  // SKUs ofensores por dia (RR_BASE, últimas linhas)
  var base = ss.getSheetByName('RR_BASE'), ult = base.getLastRow(), n = Math.min(9000, ult - 2);
  if (n > 0) {
    var v = base.getRange(ult - n + 1, 1, n, 10).getValues(), dias = {}, lim = itens.map(function (x) { return x[0]; });
    v.forEach(function (r) {
      var d = anIso(r[0]); if (!d || String(r[1]) !== 'BRFPE1') return;
      var o = dias[d] = dias[d] || { t: 0, sku: {} };
      o.t++; var s = String(r[8]); var x = o.sku[s] = o.sku[s] || { s: s, n: String(r[9]).slice(0, 90), l: String(r[7]).slice(0, 40), q: 0, m: {} };
      x.q++; var mo = String(r[2]).replace('RETURN_REASON_', '').replace(/_/g, ' '); x.m[mo] = (x.m[mo] || 0) + 1;
    });
    Object.keys(dias).forEach(function (d) {
      if (lim.indexOf(d) < 0 && d < lim.sort()[0]) return;
      var top = Object.keys(dias[d].sku).map(function (k) { return dias[d].sku[k]; }).sort(function (a, b) { return b.q - a.q; }).slice(0, 5)
        .map(function (x) { var mm = Object.keys(x.m).sort(function (a, b) { return x.m[b] - x.m[a]; })[0]; return { s: x.s, n: x.n, l: x.l, q: x.q, m: mm }; });
      itens.push([d, 'rr_skus', { total: dias[d].t, top: top }]);
    });
  }
  return itens;
}

// SSSQ do BRFPE1 (OPS - Health Check Fullfilment · aba "Daily Orders - Order Type", só leitura):
// % de pedidos SSSQ = SSSQ ÷ Created Orders, por dia. A planilha só mostra ~11 dias; o histórico fica na aba Analise.
var AN_OPS_ID = '__OPS_ID__';
function anColetarSSSQ() {
  var sh = SpreadsheetApp.openById(AN_OPS_ID).getSheetByName('Daily Orders - Order Type');
  var g = sh.getRange(1, 1, Math.min(sh.getLastRow(), 200), Math.min(sh.getLastColumn(), 60)).getDisplayValues(), itens = [];
  var lin = -1; for (var i = 0; i < g.length; i++) if (String(g[i][0]).trim() === 'BRFPE1') { lin = i; break; }
  if (lin < 0) throw new Error('bloco BRFPE1 não encontrado');
  var rCri = -1, rS = -1;
  for (var k = lin + 1; k < Math.min(g.length, lin + 14); k++) {
    var t = String(g[k][0]).trim();
    if (t === 'Created Orders' && rCri < 0) rCri = k;
    else if (t === 'SSSQ' && rS < 0) rS = k;
  }
  if (rCri < 0 || rS < 0) throw new Error('linhas Created Orders/SSSQ não encontradas');
  for (var c = 1; c < g[0].length; c++) {
    if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)/i.test(String(g[1][c]))) continue;   // só as colunas diárias
    var d = anIso(g[2][c]), ped = anNum(g[rCri][c]), ss = anNum(g[rS][c]);
    if (d && ped) itens.push([d, 'sssq', { pct: ss / ped * 100, sssq: ss, ped: ped }]);
  }
  return itens;
}

// onboarding e treinamento: contados direto da planilha (todo o histórico)
function anOnbTrein() {
  var c = CacheService.getScriptCache(), x = c.get('an_onb');
  if (x) return JSON.parse(x);
  var ss = SpreadsheetApp.openById(AN_ONB_ID), onb = {}, tre = {};
  var sh = ss.getSheetByName('Onboarding - Dados'), n = sh.getLastRow() - 1;
  if (n > 0) {
    var cab = sh.getRange(1, 1, 1, sh.getLastColumn()).getDisplayValues()[0];
    var cT = cab.indexOf('Turno'), cD = cab.indexOf('Data de Admissão'), cP = cab.indexOf('PRESENÇA ONBOARDING');
    var tt = sh.getRange(2, cT + 1, n, 1).getDisplayValues(), dd = sh.getRange(2, cD + 1, n, 1).getDisplayValues(), pp = cP >= 0 ? sh.getRange(2, cP + 1, n, 1).getDisplayValues() : null;
    for (var i = 0; i < n; i++) {
      var d = anIso(dd[i][0]); if (!d) continue;
      if (pp && /ausente/i.test(pp[i][0])) continue;
      var o = onb[d] = onb[d] || { T1: 0, T2: 0, T3: 0, tot: 0 }, t = anTurno(tt[i][0]); if (t) o[t]++; o.tot++;
    }
  }
  var st = ss.getSheetByName('HORAS EM TREINAMENTO'), m = st.getLastRow() - 1;
  if (m > 0) {
    var v = st.getRange(2, 2, m, 9).getDisplayValues(); // B..J: data, staff, nome, wms, setor, sub, líder, turno, tipo
    v.forEach(function (r) {
      var d = anIso(r[0]); if (!d || !r[1]) return;
      var o = tre[d] = tre[d] || { T1: 0, T2: 0, T3: 0, tot: 0, tipos: {} }, t = anTurno(r[7]); if (t) o[t]++; o.tot++;
      var tp = String(r[8] || 'Outro').trim(); o.tipos[tp] = (o.tipos[tp] || 0) + 1;
    });
  }
  var res = { onb: onb, tre: tre };
  try { c.put('an_onb', JSON.stringify(res), 600); } catch (e) {}
  return res;
}

// HC por Learning Curve (LISTA DE HC) — lento, roda em segundo plano
function anColetarHc() {
  var ss = SpreadsheetApp.openById(HC_ID), sh = null;
  ss.getSheets().forEach(function (x) { if (x.getSheetId() === HC_GID) sh = x; });
  if (!sh) sh = ss.getSheetByName('LISTA');
  var nc = sh.getLastColumn(), nl = sh.getLastRow(), topo = sh.getRange(1, 1, 4, nc).getDisplayValues(), lin = 0, cab = null;
  for (var i = 0; i < topo.length; i++) if (topo[i].indexOf('Cargo') >= 0 && topo[i].indexOf('LC') >= 0) { lin = i + 1; cab = topo[i]; break; }
  if (!cab) throw new Error('colunas Cargo/LC não encontradas na LISTA');
  function col(nome) { var j = cab.indexOf(nome); return j < 0 ? null : sh.getRange(lin + 1, j + 1, nl - lin, 1).getDisplayValues(); }
  var cargo = col('Cargo'), status = col('Status'), lc = col('LC'), turno = col('Turno');
  // time da qualidade (pra contar a cubagem só de quem é nosso): setor, processo ou subprocesso = Qualidade
  var setor = col('Setor'), proc = col('Processo'), sub = col('Sub-processo'), wms = col('WMS Account/Email'), mail = col('E-mail Shopee'), timeQ = {};
  for (var q = 0; q < cargo.length; q++) {
    var ehQ = /QUALIDADE/i.test([setor && setor[q][0], proc && proc[q][0], sub && sub[q][0]].join('|'));
    if (!ehQ) continue;
    [wms && wms[q][0], mail && mail[q][0]].forEach(function (e) { var lg = String(e || '').trim().toLowerCase().split('@')[0]; if (lg) timeQ[lg] = anTurno(turno[q][0]) || ''; });
  }
  Object.keys(HC_EXCECOES).forEach(function (lg) { if (HC_EXCECOES[lg].s === 'QUALIDADE') timeQ[lg] = timeQ[lg] || (anTurno(HC_EXCECOES[lg].t) || 'T2'); });
  // turno de quem é exceção vem do HC mesmo que o setor esteja errado
  for (var q2 = 0; q2 < cargo.length; q2++) [wms && wms[q2][0], mail && mail[q2][0]].forEach(function (e) { var lg = String(e || '').trim().toLowerCase().split('@')[0]; if (lg && HC_EXCECOES[lg] && anTurno(turno[q2][0])) timeQ[lg] = anTurno(turno[q2][0]); });
  PropertiesService.getScriptProperties().setProperty('AN_TIME', JSON.stringify(timeQ));
  var o = { LC0: 0, LC1: 0, LC2: 0, LC3: 0, LC4: 0, LC5: 0, tot: 0, turno: {} };
  for (var k = 0; k < cargo.length; k++) {
    if (AN_CARGOS.indexOf(String(cargo[k][0]).trim().toUpperCase()) < 0) continue;
    if (AN_STATUS.indexOf(String(status[k][0]).trim().toUpperCase()) < 0) continue;
    var l = String(lc[k][0]).trim().toUpperCase(); if (!/^LC[0-5]$/.test(l)) l = 'LC5';
    o[l]++; o.tot++;
    var t = anTurno(turno[k][0]) || 'Outro', ot = o.turno[t] = o.turno[t] || { LC0: 0, LC1: 0, LC2: 0, LC3: 0, LC4: 0, LC5: 0, tot: 0 }; ot[l]++; ot.tot++;
  }
  return o;
}

function anKv() {
  var c = CacheService.getScriptCache(), x = c.get('an_kv');
  if (x) return JSON.parse(x);
  var sh = anAba(), ult = sh.getLastRow(), kv = {};
  if (ult > 1) sh.getRange(2, 1, ult - 1, 5).getDisplayValues().forEach(function (r) {
    if (!r[0]) return; var o = kv[r[0]] = kv[r[0]] || {};
    try { o[r[1]] = /^[\[{]/.test(r[2]) ? JSON.parse(r[2]) : (r[2] === '' ? '' : isNaN(Number(r[2])) ? r[2] : Number(r[2])); } catch (e) { o[r[1]] = r[2]; }
    if (r[3] === 'manual') (o._man = o._man || {})[r[1]] = 1;
  });
  try { c.put('an_kv', JSON.stringify(kv), 300); } catch (e) {}
  return kv;
}

// chamado pela página
function analiseDados() {
  if (!podeVer()) throw new Error('sem acesso');
  var pr = PropertiesService.getScriptProperties(), erros = {};
  // RR: no máximo a cada 30 min relê as planilhas de origem
  var rrEm = Number(pr.getProperty('AN_RR_EM3') || 0);
  if (Date.now() - rrEm > 30 * 60000) {
    try { anGravar(anColetarRR(), 'auto'); pr.setProperty('AN_RR_EM3', String(Date.now())); } catch (e) { erros.rr = String(e.message || e); }
    try { anGravar(anColetarSSSQ(), 'auto'); } catch (e) { erros.sssq = String(e.message || e); }
  }
  var ot = {};
  try { ot = anOnbTrein(); } catch (e) { erros.onb = String(e.message || e); }
  var kv = anKv();
  try { anReturnsAba(kv); } catch (e) { erros.ret = String(e.message || e); }
  return { kv: kv, onb: ot.onb || {}, tre: ot.tre || {}, hcEm: Number(pr.getProperty('AN_HC_EM') || 0), cubEm: Number(pr.getProperty('AN_CUB_EM2') || 0), erros: erros, em: new Date().toISOString(), hoje: Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd') };
}

// aba "Returns" (preenchida à mão / colada do painel): Data · Processamento · Putaway · Backlog · Observação
// vale mais que o automático; só o "Editar" da página vale mais que ela
function anReturnsAba(kv) {
  var sh = SpreadsheetApp.getActive().getSheetByName('Returns');
  if (!sh || sh.getLastRow() < 2) return;
  sh.getRange(2, 1, sh.getLastRow() - 1, 5).getValues().forEach(function (r) {
    var d = anIso(r[0]); if (!d) return;
    var o = kv[d] = kv[d] || {}, man = o._man || {};
    [['ret_proc', r[1]], ['ret_put', r[2]], ['ret_back', r[3]]].forEach(function (x) {
      if (x[1] === '' || x[1] == null || man[x[0]]) return;
      var n = Number(String(x[1]).replace(/\./g, '').replace(',', '.')); if (!isNaN(n)) { o[x[0]] = n; (o._pl = o._pl || {})[x[0]] = 1; }
    });
    if (r[4] !== '' && r[4] != null && !man.obs) o.ret_obs = String(r[4]);
  });
}

// a página chama em segundo plano quando o HC por LC tem mais de 6h
function analiseHc() {
  if (!podeVer()) throw new Error('sem acesso');
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return null;
  try {
    var o = anColetarHc(), hoje = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
    anGravar([[hoje, 'hc_lc', o]], 'auto');
    PropertiesService.getScriptProperties().setProperty('AN_HC_EM', String(Date.now()));
    return { data: hoje, hc: o };
  } finally { lock.releaseLock(); }
}

// Cubagem por turno (produtividade): DB - Cubbing · Base_concluidos (só leitura), contando só o time da qualidade
// (lista de HC + exceções). Data = data de conclusão, turno = turno da pessoa no HC — igual à aba Produtividade do Cubiscan.
var AN_CUB_ID = '__CUB_ID__';
function analiseCub() {
  if (!podeVer()) throw new Error('sem acesso');
  var pr = PropertiesService.getScriptProperties(), timeQ = JSON.parse(pr.getProperty('AN_TIME') || 'null');
  if (!timeQ) { anColetarHc(); timeQ = JSON.parse(pr.getProperty('AN_TIME') || '{}'); }
  Object.keys(HC_EXCECOES).forEach(function (lg) { if (HC_EXCECOES[lg].s === 'QUALIDADE' && timeQ[lg] === undefined) timeQ[lg] = anTurno(HC_EXCECOES[lg].t) || 'T2'; });
  var sh = SpreadsheetApp.openById(AN_CUB_ID).getSheetByName('Base_concluidos'), tz = Session.getScriptTimeZone();
  var limite = Utilities.formatDate(new Date(Date.now() - 22 * 864e5), tz, 'yyyy-MM-dd'), por = {}, ult = sh.getLastRow(), lido = 0, fim = false;
  while (!fim && lido < ult - 1) {
    var n = Math.min(10000, ult - 1 - lido);
    var whs = sh.getRange(2 + lido, 2, n, 1).getValues(), op = sh.getRange(2 + lido, 9, n, 1).getValues(), dc = sh.getRange(2 + lido, 12, n, 1).getValues();
    for (var i = 0; i < n; i++) {
      var d = anIso(dc[i][0]); if (!d) continue;
      if (d < limite) { fim = true; break; }   // a base vem da conclusão mais nova pra mais antiga
      if (String(whs[i][0]) !== 'BRFPE1') continue;
      var lg = String(op[i][0]).trim().toLowerCase().split('@')[0], t = timeQ[lg];
      if (t === undefined) continue;
      var o = por[d] = por[d] || { T1: 0, T2: 0, T3: 0, p: {} }; if (o[t] != null) o[t]++;
      var pp = o.p[lg] = o.p[lg] || [t, 0]; pp[1]++;
    }
    lido += n;
  }
  var itens = [], hoje = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  for (var k = 0; k < 21; k++) { var dd = Utilities.formatDate(new Date(Date.now() - k * 864e5), tz, 'yyyy-MM-dd'), x = por[dd] || { T1: 0, T2: 0, T3: 0, p: {} }; ['T1', 'T2', 'T3'].forEach(function (t) { itens.push([dd, 'cub_' + t, x[t]]); }); itens.push([dd, 'cub_pes', x.p]); }
  anGravar(itens, 'cubiscan');
  pr.setProperty('AN_CUB_EM2', String(Date.now()));
  return por;
}

// botão "Editar" da página: valor vazio devolve o campo pro automático
var AN_EDITAVEIS = ['cub_T1', 'cub_T2', 'cub_T3', 'cub_back', 'ret_proc', 'ret_put', 'ret_back', 'obs', 'onb_man', 'tre_man'];
function analiseSalvar(data, campos) {
  if (!podeVer()) throw new Error('sem acesso');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(data))) throw new Error('data inválida');
  var sh = anAba(), ult = sh.getLastRow(), velhas = ult > 1 ? sh.getRange(2, 1, ult - 1, 5).getDisplayValues() : [], itens = [];
  Object.keys(campos || {}).forEach(function (k) {
    if (AN_EDITAVEIS.indexOf(k) < 0) return;
    var v = String(campos[k] == null ? '' : campos[k]).slice(0, 2000);
    if (v === '') { // volta pro automático: tira a marca de manual
      velhas.forEach(function (r) { if (r[0] === data && r[1] === k && r[3] === 'manual') r[3] = 'auto (editado antes)'; });
      return;
    }
    itens.push([data, k, v]);
  });
  if (velhas.length) sh.getRange(2, 1, velhas.length, 5).setValues(velhas);
  anGravar(itens, 'manual');
  CacheService.getScriptCache().remove('an_kv');
  return anKv()[data] || {};
}
