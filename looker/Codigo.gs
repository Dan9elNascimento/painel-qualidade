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
    var chave = PropertiesService.getScriptProperties().getProperty('CHAVE');
    if (!chave || d.token !== chave) return saida({ ok: false, erro: 'chave inválida' });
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
