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
  return { dias: ler('Dias'), eventos: ler('Eventos'), em: new Date().toISOString() };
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
