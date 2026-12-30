/* Painel Qualidade — painel de automações do WMS (abre em tela cheia dentro do WMS)
   Tudo roda no navegador de quem clicou, com o login dessa pessoa. Nenhum dado sai do PC. */
(function () {
  'use strict';
  var VERSAO = '2.3.0';
  var ULTIMAS = { ext: '1.0.0', app: '1.4.0' };   // versões mais novas da extensão e do app (aviso de atualização)
  // Dois modos no mesmo código: operação (extensão "Painel Qualidade") e gestão (extensão "Qualidade Sup", carrega com ?modo=sup)
  var SCR = document.currentScript, SUP = /[?&]modo=sup\b/.test((SCR && SCR.src) || '') || window.__painelForcarSup === true;
  var G = SUP ? { raiz: 'painel-qualidade-sup-raiz', alt: '__painelSup', ponte: 'painelPonteSup', resp: '__painelRespostaSup', app: '__painelAppSup', chave: 'painelQualidadeSup_cfg' }
              : { raiz: 'painel-qualidade-raiz', alt: '__painelQualidade', ponte: 'painelPonte', resp: '__painelResposta', app: '__painelApp', chave: 'painelQualidade_cfg' };
  var NOME = SUP ? 'Qualidade Sup' : 'Painel Qualidade', ICONE = SUP ? '📊' : '⚙️', SITE = SUP ? 'https://dpaixao.site/qualidadesup' : 'https://dpaixao.site/qualidade';
  var ID = G.raiz;
  var LOGO_MARCA = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAAByCAMAAACSs4TgAAAAkFBMVEXrXi/ea0jvckX8YCf2Xyv639b7sZb7d0Xk4uH8j2eqUyz6jmf7yLX9bTf4rpP8eUidNC98PDvc2tn0jGf5xLK1YUhgVwzQNDT//wBqamr2tJz6+fkAAAB/AADy6+n8WyL8aDL1ZTL1ZDLPWTT9aTP5ZzPQZTb8ZS2zVzL/AAB/fwDo5+f82MyqVVS+Pj6qVQAXEO1zAAAAMHRSTlMiI1naW+HgparVB6vlpKXRBQRkca8IAwQBAn/6AALt05BQLg+sbw3RCQEC0usDBAPwfEQQAAAN9ElEQVR42q2ai2KjuA6GDeFSLgEyvc7phoQQCGGBvP/bnV+yDZhc2tmpd6fFTeBDki3LksU/X7btdtu2rTUM75moRdg0ZSnKt6Hv8dfLdvv1A/4R30Fc+qEuBT1ciMNBHGpRljX+H4bhWxTxDUY/DHUNISzLtgs027atg6jrMmyyzXco4gvC9rIZwtcGEAsAp7J9tKqqCuKU5dBk1vb8d5KwGCEeJvDIIkpc183z3HXjJCKB8EEYZpcvhXkIOROjEWVtFY6duJ/z5iZ7pyjwWUOUv1FXexleQ2jKsV/yz2XroqqCME04bEhjD8R5ANleMKoaiGE5yTWCpfGJIsKazE/tTyEwOWyOSWFZxcv03JzMMvUix8aAfs0UZPunkMvlMtRg2PZojM4L/OPxmAZep/+U7O1DWTbD5RFG3B27mIJAiIkRR3vZjsf9MYgnCuwiJ8w9yhVki/8IAjlC1pWrzYzHV9QkaB0orUV7af3L5Q8g3MgeWdgIq0jko7z93qkqDFqncBxnvQbH75RdKrssX+tByfI1RImMeZ5lJEgRKcZ6X8GhOA68l0ONKEdJ6fY8K7PhIr4piWa8NWFZHuxKPieGooAQsjlalrVUZeLY5J6zoVeyLEniNiNrsqYWtiOV1R33M4bEMEXKmfvFoazD7O4YE9cekcZuFtYsiKtsC3PMGKPG1t4oCsaxIMrlhsrE9Hw5A9t+A5s3AxhFFSllQRADojAwCw8xd18daOZDmLC/XDtMsTA5WTx7J4PUB3sfK0H2C4TCVPujFCWqLExJrGkZucurUSZMc5CmgLjQHYfCz7VF7kAqZRUP8x4KKxusY1gt2wVlJskGhOG9DK2mtrDawiLqCQzRGGcGKTAxO/keVXEQoobjb9gtmyoTkz+EJcILGZzFELCCdIyBgiwb5g0gUl/+nigHvhcD7R2jebbIjJDLJoRf53c8oBXkPlzpz+GryJ04ayiIH185lWpwYupFaCIVdCceQHrbXM6jyoS2xyYMoQLbrhAm2DApvJPPkG5NFHaL2j3qdlyvFcQ7YukH3JbNgjfL+rcF5G0DJwK3NN1PLp3tHh8fNg1Zj2yaU7ZowuxiQGCQLCxFgXW8c7upyfncPW7LL7l4RlIIq2w2Wl8S8nZpQiwd7udPNRcag8IMyGWDYSuePn+uvThW3fQXE4Jx9fyDjM+8svvX7LcB6Ruhl44farZdh+EcchZ941Q/DmlMCNTl/KwkOSaLFfYGBMFo8aM2cSsbUb8BeRtqQPKfhSDmNyFWiQBrAbnBdGPPC9A8r8u/hjQm5IzRZRfzuZjn/+aL57hecNqtVNutgnj5+bwTO1Zp9e3ZgIhriEnJvdNqdUJTEOBOwfwOBMmznofJWFoGpF1KQgyDAsSOm5ZEXnsTA9+fQRJIUvcLCHYIzovBeJpDvNVJMk5zCMTSweonv9QMUsBDtktJrBkEW7Z/n56eJggYMMckxyTKSolPN8wpESBX6rJoq3MNkXfFOynHahd4cdzREAOF7aOD+5sQQ11tO7zOIHh2/vT0NOkrVZCgmw21lFTnjQxS7yQ6gkqa8KYkBBn9ihTk16gvKchp55lDNk4nu0vJDYho3vt2a0KmCD5ns//69UtDPIasguut6edMEAPSQZL6vTUhtKmyo3xiSIi8K9gd14B4D9whQ56mAUbbiTprF5MRGx7lV3iGSIgSJd3t1jDAfYgcJ3MIvAqW37b9x4C81paK4XNmLCA0QYIvIdMAix3bavolBGNYQ/IlJJAzb+d9X5IXQMIlpK1nkHyhLml4/JgN4VuQ2RhOaAQPVxB4yOrl06AQhBWMaScpu9Trbhv+yRxdgNT1AtK2CONttdM1IPncc8FJrnbzVMHdIfwMSRo9F1WY2vb1qwlxCeLquwLtH6X3OqXLxURDPidIHW4MSUzIOBsnCCgzyIl/GgbKTUj+TGHEZiEJbIKk1rPhH43bPO15tZcnTGxAZtpyEavU4VJdbYg41X7+XFDm93n0eDUEpNbgMd2ZVWbacjkRNrQfcr8rI0i4Yc7V5HN9ScYs7xQHKWNOal2BOKd4Tvk0IHKebGeSDEbSSUJMhtwhYCXZreT6yEvjRJmvizF5lZCcMO8e1Cao3RDE+QoiBcJSoi0ESn4jWvEqy6oztskkyRk2Gae81tdthnSywbjM33Q2CCOs16E1Dc+rFqZ8PF+A7zPotQO1Wp7SG1+ixbeRE36SZNtyRrNKZu4of8TQbpNWevcmZOa6JnXRGF5CHgeiMoA5reJvQjDlG4JEnwblYVysV4Abi1nu2wKQfgn5DUlsOzL89/TS6a3XTZXl41vRtlX3OowYt9iwvFXaapW/Gks0lILlR3qVuWETmot9fdGDS9vkg2NI28/vMFaY3J7xYUwmoWF8Y1V+gg8uryCY8j05r1s7+Q4AMvAOUXzsjh5mx84FgnQ399cIty/nRQIHizxBihuQKdY+0aygPVBw2ulZsro3F5EquAe5lS/wdqcZRjqUMca/GcLQCt8Mv68hA9d6Xm7d451GDD9eX5Odbk4hmvDh8LaAbLcoYsDwRXLHh5ykix/XRxXj34lenmnJGtoFBCWfoazvQsgjnqYNkOSdgvjBHr6c1sXJrbQDclH2g6xE7gXpSm9TYH/PfZAiQiDc9B9zCOW9qT6GZPOd2TjKg+0Ptbj7anstMOM/ztOMl6nafkC6vbD9n0h5IRAWr/VcXVsNaThL+xMQTJO6NyBKkoGKroAkPwDBCEZKffKPDHmjvDYWLcrO77u/T9pVVOYaTAgYKGVgcJWUDo7+VmExUuo1Jjwg28kmlw2V+lhdByRtfe9vskU5FVIPcI8M0YlOStdCDsWAvpAPjoIg4qZ+0VUwu45mf44C1eRXUN4sqMxRcxV9BtlwIf9AVXBKnhu55TETLS+p+jdLcetPp44DxgHpNIKMFECGsKYiQ6Gy7/xI5MfVrarkt7gc+7IkyKl8TuIXKlmPLdAMgtUqREHGKuQT1saLM7aYmrP4rWoA9IuKDoIJVOGgxnU0qa4eg1dQKTxCxiTyCXM8+ikXASTgwDcfuKLA/1A6OdxoU/3GKiVkTBYMr1SyfFal8NyNoKsjkn8eQaTw+v6DBsmTEvynqwKRxRBS18AUjiDDEAmPeY6zi44UT1D5kss74/Pkw7VA1++vGZYljYK1Q8mCCB+LVS6jdY4T8uBIblJCCv0Y+WzxUEtzFAjNa11veN7jHIolaNGNeS0Kui5FvYUkOa2VURwhbWsY2ugr8SwcpLAkxEJeAO6+yUIqCoimsWhbklNkxXlMDF8J8fUAkxOIByvXlNRgp9pTpamqBkQHNoihGzzJG0FkNXyE0OhldeFyPRvJVLZWA46u6e8YipUjX4GKXChVVXSi5UDBAh1ucSj86t82rdCFkzg9mZAgRlUoDvh50BwdJ3FR90f1bB+7XYBADx8nXEGvnH0U0+eJ7+DRNpWUXBx0oNAIRbSebCKzabSI09uvTwzRJyFiiLPeR9149mLt+5/Tx52/X0O/OqZwozUEmr5tF4jyNmSTaanCvpOmiVqEVXLw6B+jaf8Aitpb5flI7XjTymMz8n0OFGTXtR1QcB4ES/tsFekCObpw4UuvH8gdGwTlICiW3dxLZR91SPqFbkqRfyeR1PVkphv5Oj4HYe+P0RiDeKuU1JXiDbnA53Gc6B1XqyM/LkglmgIw7gc8GKkbcFd+G9kej2IwqwkRIHGU4kP1K5X/CQgSr4hCz4spcO+gtKMsXXryj+lJ9wOOlrgRjl5J9ugVIuy5YHiqk/qkWbwKB+lxKucJGuNSHtF4iz2bgyEeQY/cj82A2DMDy0RYjQh7BI4+arDr9Qp6TEcIFVp9n2WiHyeS5ArCkhBkKmYGRtd9Jkloxid5DAyHuZ7Wh7fHmJcQ0nyenlLYyNM26VYkPPdZXRgdsvSRyu8c8dKYDCihI8kimld2XZglGD0yhg4kxB4hrHTYgE3g8iDCm0B/nhy05DGCVUo5MEgYsSvHO6CbUEGoEf2r3sPpPbXHA92rRsiK5w28NA+LyJd7VFf1k7Wf8Ft6bI3Y59MZ1O3kzq7ZwCaWbWx9cBNBYvIOHBvHa38WIid+ZGyEE/JZL/PjWP5+Zvon2L0XTY/yzLM+hua+RJV8fxwTIUpH0Zrv62DMjZxIvkOnzqtx/b4a7+d+pc+D4etWU/YCx5KQeEYB8DlJIjp7hlbgGl6HfDiuntmj2gnaM5X1pTYxqbwkcnDAjxoizyR5wVcL6pGHRO9/zw5W4suwFb83DWU88L2CzgTaNi9AOAFBhxDhoYUMGiw6SOTQ5wrik6PHKyEktej0In3sHOi6Zgyd3EC3CTf9Vrz18miSanS8saQefpQ130GRh0DQxO2gdkre2pfHIakIh2+phQrnRMhR1XrNwklJ7CAQ3L1tcKygwaG0usG8wRWf2EAXFeKMjojin/wbRbIasrf5EAmEHei4Jx3wLDG3y/f3BmdSSqyF+Blmm17vTzYUciMZBS6OnCKWGeqMIhq6yjhQw/cFB1NYW/nMjDoOgwOkuKOnu5EBqukaJ1aHAb0GG+CNLJkKdcD1rcdfeophkAFpe/llHB/kS244gAc/J2irlNPgY4aF8IpvGQa+B1n/M/618jajEqROlZwXrd2ePz5abh/oWRfrvQ5JFIwklkOE7738nJ+9bPePw119VbO3JBmdJ6xlbIWTKdAunRuannmm/87nPz7KO3H5RCEdPSlpxAk+msSB++K9/8N54YkkT01lJQ8R5E4k4vHjZfs/STlrG4eMGN8AAAAASUVORK5CYII=';
  var ZONAS_PADRAO = ['AV', 'D', 'DEM', 'EXZO', 'MI', 'MO', 'OS', 'RO', 'TS', 'RTS'];

  var antigo = document.getElementById(ID);
  if (antigo) { if (window[G.alt]) window[G.alt].alternar(); else antigo.style.display = antigo.style.display === 'none' ? '' : 'none'; return; }

  /* ===================== UTILIDADES ===================== */
  var enc = new TextEncoder();
  function esperar(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function fmt(n) { return Number(n).toLocaleString('pt-BR'); }
  function escH(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function carimbo() { var d = new Date(), p = function (n) { return String(n).padStart(2, '0'); }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + '_' + p(d.getHours()) + 'h' + p(d.getMinutes()); }
  function baixarBlob(blob, nome) { var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nome; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 5000); }

  /* ===================== CONFIG (por pessoa, neste navegador) ===================== */
  var CHAVE = G.chave;
  var cfg = { zonas: ZONAS_PADRAO.slice(), dup: true, cubMin: 150, cubMax: 230, ohLotes: true, ohMax: 230 };
  // a gestão começa com as configurações que já estavam no painel (token, listas, automáticos…)
  try { if (SUP && !localStorage.getItem(CHAVE) && localStorage.getItem('painelQualidade_cfg')) localStorage.setItem(CHAVE, localStorage.getItem('painelQualidade_cfg')); } catch (e) {}
  try { var salvo = JSON.parse(localStorage.getItem(CHAVE) || 'null'); if (salvo) for (var k in salvo) cfg[k] = salvo[k]; } catch (e) {}
  function salvarCfg() { try { localStorage.setItem(CHAVE, JSON.stringify(cfg)); } catch (e) {} }
  // link do app da planilha "Produtividade Hora a Hora PE" (só contas Shopee acessam). O token NÃO fica aqui: cada um cola uma vez e fica salvo no navegador.
  var PROD_URL_PADRAO = 'https://script.google.com/a/macros/shopee.com/s/AKfycbzTXzz0FrfyHDX8hthwBAzNt4PWUlFqAvyuMLliHy1OyRB8T25WZXqfmWoGxL0SFPDoMw/exec';
  if (!cfg.prodUrl) cfg.prodUrl = PROD_URL_PADRAO;

  /* ===================== ZIP (ler e escrever) ===================== */
  function inflar(u8) { return new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer().then(function (b) { return new Uint8Array(b); }); }
  function lerZip(buf) {
    var u8 = new Uint8Array(buf), dv = new DataView(buf), fim = -1;
    for (var i = u8.length - 22; i >= Math.max(0, u8.length - 70000); i--) if (dv.getUint32(i, true) === 0x06054b50) { fim = i; break; }
    if (fim < 0) return Promise.reject(new Error('Arquivo .zip inválido'));
    var qtd = dv.getUint16(fim + 10, true), pos = dv.getUint32(fim + 16, true), itens = [];
    for (var n = 0; n < qtd; n++) {
      var metodo = dv.getUint16(pos + 10, true), tamC = dv.getUint32(pos + 20, true);
      var lNome = dv.getUint16(pos + 28, true), lExtra = dv.getUint16(pos + 30, true), lCom = dv.getUint16(pos + 32, true), off = dv.getUint32(pos + 42, true);
      var nome = new TextDecoder().decode(u8.subarray(pos + 46, pos + 46 + lNome));
      var ini = off + 30 + dv.getUint16(off + 26, true) + dv.getUint16(off + 28, true);
      itens.push({ nome: nome, metodo: metodo, dados: u8.subarray(ini, ini + tamC) });
      pos += 46 + lNome + lExtra + lCom;
    }
    return Promise.all(itens.filter(function (x) { return !/\/$/.test(x.nome); }).map(function (x) {
      return (x.metodo === 8 ? inflar(x.dados) : Promise.resolve(x.dados)).then(function (d) { return { nome: x.nome, dados: d }; });
    }));
  }

  var CRC = (function () { var t = new Uint32Array(256); for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crcAtualiza(c, b) { for (var i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return c; }
  async function prepararEntrada(nome, blob) {
    var leitor = blob.stream().getReader(), c = 0xFFFFFFFF, r;
    while (!(r = await leitor.read()).done) c = crcAtualiza(c, r.value);
    var comp = new Uint8Array(await new Response(blob.stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());
    return { nome: enc.encode(nome), crc: (c ^ 0xFFFFFFFF) >>> 0, tam: blob.size, comp: comp };
  }
  function montarZip(entradas, tipo) {
    var partes = [], central = [], off = 0;
    entradas.forEach(function (e) {
      var h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 8, true);
      h.setUint16(12, 0x21, true); h.setUint32(14, e.crc, true); h.setUint32(18, e.comp.length, true); h.setUint32(22, e.tam, true); h.setUint16(26, e.nome.length, true);
      partes.push(h.buffer, e.nome, e.comp);
      var c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 8, true);
      c.setUint16(14, 0x21, true); c.setUint32(16, e.crc, true); c.setUint32(20, e.comp.length, true); c.setUint32(24, e.tam, true); c.setUint16(28, e.nome.length, true); c.setUint32(42, off, true);
      central.push(c.buffer, e.nome);
      off += 30 + e.nome.length + e.comp.length;
    });
    var tc = central.reduce(function (s, p) { return s + (p.byteLength !== undefined ? p.byteLength : p.length); }, 0);
    var f = new DataView(new ArrayBuffer(22));
    f.setUint32(0, 0x06054b50, true); f.setUint16(8, entradas.length, true); f.setUint16(10, entradas.length, true); f.setUint32(12, tc, true); f.setUint32(16, off, true);
    return new Blob(partes.concat(central, [f.buffer]), { type: tipo });
  }

  /* ===================== LEITURA CSV / XLSX ===================== */
  function lerCSV(txt) {
    txt = txt.replace(/^﻿/, '');
    var l0 = txt.slice(0, txt.indexOf('\n') > -1 ? txt.indexOf('\n') : txt.length), sep = ',', max = -1;
    [',', ';', '\t', '|'].forEach(function (s) { var n = l0.split(s).length; if (n > max) { max = n; sep = s; } });
    var linhas = [], i = 0, L = txt.length;
    while (i < L) {
      var fimL = txt.indexOf('\n', i); if (fimL < 0) fimL = L;
      var linha = txt.slice(i, fimL);
      if (linha.indexOf('"') < 0) { i = fimL + 1; linha = linha.replace(/\r$/, ''); if (linha) linhas.push(linha.split(sep)); continue; }
      var campos = [], campo = '', aspas = false, j = i;      // linha com aspas: parser completo
      for (; j < L; j++) {
        var ch = txt[j];
        if (aspas) { if (ch === '"') { if (txt[j + 1] === '"') { campo += '"'; j++; } else aspas = false; } else campo += ch; }
        else if (ch === '"' && campo === '') aspas = true;
        else if (ch === sep) { campos.push(campo); campo = ''; }
        else if (ch === '\n') break;
        else if (ch !== '\r') campo += ch;
      }
      campos.push(campo); linhas.push(campos); i = j + 1;
    }
    var cab = (linhas.shift() || []).map(function (h) { return h.trim(); });
    return { cab: cab, linhas: linhas };
  }
  async function lerXLSX(u8) {
    var arqs = await lerZip(u8.buffer.slice(u8.byteOffset, u8.byteOffset + u8.byteLength)), mapa = {};
    arqs.forEach(function (a) { mapa[a.nome] = a.dados; });
    var dec = new TextDecoder(), P = new DOMParser(), comp = [];
    if (mapa['xl/sharedStrings.xml']) [].forEach.call(P.parseFromString(dec.decode(mapa['xl/sharedStrings.xml']), 'text/xml').getElementsByTagName('si'), function (si) {
      comp.push([].map.call(si.getElementsByTagName('t'), function (t) { return t.textContent; }).join(''));
    });
    var aba = mapa['xl/worksheets/sheet1.xml'] || mapa[Object.keys(mapa).filter(function (k) { return /^xl\/worksheets\/sheet/.test(k); })[0]];
    var linhas = [];
    [].forEach.call(P.parseFromString(dec.decode(aba), 'text/xml').getElementsByTagName('row'), function (row) {
      var l = [];
      [].forEach.call(row.getElementsByTagName('c'), function (c) {
        var ref = c.getAttribute('r') || '', col = 0;
        for (var k = 0; k < ref.length && /[A-Z]/.test(ref[k]); k++) col = col * 26 + ref.charCodeAt(k) - 64;
        col = col ? col - 1 : l.length; while (l.length < col) l.push('');
        var t = c.getAttribute('t'), v = c.getElementsByTagName('v')[0];
        if (t === 's') l.push(comp[+v.textContent] || '');
        else if (t === 'inlineStr') l.push([].map.call(c.getElementsByTagName('t'), function (x) { return x.textContent; }).join(''));
        else l.push(v ? v.textContent.replace(/^(-?\d+)\.0$/, '$1') : '');
      });
      if (l.some(function (x) { return String(x).trim(); })) linhas.push(l);
    });
    var cab = (linhas.shift() || []).map(function (h) { return String(h).trim(); });
    return { cab: cab, linhas: linhas };
  }
  async function lerArquivo(nome, u8) {
    var n = nome.toLowerCase();
    if (/\.csv$/.test(n)) { var d = lerCSV(new TextDecoder('utf-8').decode(u8)); d.nome = nome.split('/').pop(); return [d]; }
    if (/\.xlsx$/.test(n)) { var x = await lerXLSX(u8); x.nome = nome.split('/').pop(); return [x]; }
    if (/\.zip$/.test(n)) {
      var itens = await lerZip(u8.buffer.slice(u8.byteOffset, u8.byteOffset + u8.byteLength)), saida = [];
      itens.sort(function (a, b) { return a.nome < b.nome ? -1 : 1; });
      for (var i = 0; i < itens.length; i++) if (/\.(csv|xlsx|zip)$/i.test(itens[i].nome) && !/(^|\/)[~.]/.test(itens[i].nome)) saida = saida.concat(await lerArquivo(itens[i].nome, itens[i].dados));
      return saida;
    }
    throw new Error('Formato não suportado: ' + nome);
  }

  /* ===================== TRATAMENTO ON-HAND ===================== */
  function unificar(arqs, remDup) {
    var cab = [], idx = {};
    arqs.forEach(function (a) { a.cab.forEach(function (h) { if (!(h in idx)) { idx[h] = cab.length; cab.push(h); } }); });
    var linhas = [], vistos = remDup ? new Set() : null, dup = 0;
    arqs.forEach(function (a) {
      var mapa = a.cab.map(function (h) { return idx[h]; }), mesma = mapa.every(function (v, i) { return v === i; }) && a.cab.length === cab.length;
      a.linhas.forEach(function (l) {
        var nova;
        if (mesma) nova = l; else { nova = new Array(cab.length).fill(''); for (var j = 0; j < mapa.length; j++) nova[mapa[j]] = l[j] !== undefined ? l[j] : ''; }
        if (vistos) { var k = nova.join('\u0001'); if (vistos.has(k)) { dup++; return; } vistos.add(k); }
        linhas.push(nova);
      });
    });
    return { cab: cab, linhas: linhas, dup: dup };
  }
  function acharColuna(cab) {
    var pad = [/^zone/i, /zone/i, /zona/i, /^location$/i, /location/i, /local/i];
    for (var p = 0; p < pad.length; p++) for (var i = 0; i < cab.length; i++) if (pad[p].test(cab[i])) return i;
    return -1;
  }
  function zonaDe(v) {
    v = String(v || '').trim().toUpperCase();
    var partes = v.split(/[-_ /.]/);
    if (partes.length > 1 || /^[A-Z]+$/.test(v)) return partes[0];
    var m = v.match(/^[A-Z]+/); return m ? m[0] : v;
  }
  function filtrarZonas(dados, zonas) {
    var regras = new Set(zonas.map(function (z) { return z.trim().toUpperCase(); }).filter(Boolean));
    var col = acharColuna(dados.cab), porZona = {}, manter = [];
    if (col < 0 || !regras.size) return { linhas: dados.linhas, porZona: porZona, coluna: col < 0 ? '(não achei a coluna de zona)' : dados.cab[col] };
    var usaLocal = !/zone|zona/i.test(dados.cab[col]);
    dados.linhas.forEach(function (l) {
      var v = l[col], z = usaLocal ? zonaDe(v) : String(v || '').trim().toUpperCase();
      if (regras.has(z)) porZona[z] = (porZona[z] || 0) + 1; else manter.push(l);
    });
    return { linhas: manter, porZona: porZona, coluna: dados.cab[col] };
  }

  /* ===================== GERAR XLSX ===================== */
  function escX(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, ''); }
  function letra(n) { var s = ''; n++; while (n > 0) { var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; }
  var NUM = /^-?(0|[1-9]\d{0,11})(\.\d+)?$/;
  var CORES_LOTE = ['C6EFCE', 'BDD7EE', 'FFEB9C', 'F8CBAD', 'D9C3E9', 'B4E5E1']; // estilos 2..7
  function abaXML(cab, linhas, op) {
    op = op || {};
    var larg = cab.map(function (h) { return Math.max(8, Math.min(45, String(h).length + 2)); });
    linhas.slice(0, 300).forEach(function (l) { l.forEach(function (v, j) { if (j < larg.length) larg[j] = Math.max(larg[j], Math.min(45, String(v).length + 2)); }); });
    var L = cab.map(function (_, j) { return letra(j); });
    var partes = ['<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>' +
      larg.map(function (w, j) { return '<col min="' + (j + 1) + '" max="' + (j + 1) + '" width="' + w + '" customWidth="1"/>'; }).join('') + '</cols><sheetData>'];
    partes.push('<row r="1">' + cab.map(function (h, j) { return '<c r="' + L[j] + '1" t="inlineStr" s="1"><is><t>' + escX(h) + '</t></is></c>'; }).join('') + '</row>');
    var buf = [];
    for (var i = 0; i < linhas.length; i++) {
      var l = linhas[i], r = i + 2, s = '<row r="' + r + '">', st = op.estilo ? op.estilo(i) : 0, sa = st ? ' s="' + st + '"' : '';
      for (var j = 0; j < (st ? cab.length : l.length); j++) {
        if (l[j] && typeof l[j] === 'object' && l[j].f) { var sf = op.estiloCel ? (op.estiloCel(i, j) || sa) : sa; if (typeof sf === 'number') sf = ' s="' + sf + '"'; s += '<c r="' + L[j] + r + '"' + sf + ' t="str"><f>' + escX(l[j].f) + '</f><v>' + escX(l[j].v || '') + '</v></c>'; continue; }
        var v = l[j] == null ? '' : String(l[j]).trim();
        if (v === '') { if (st) s += '<c r="' + L[j] + r + '"' + sa + '/>'; continue; }
        var sj = op.estiloCel ? (op.estiloCel(i, j) || sa) : sa; if (typeof sj === 'number') sj = ' s="' + sj + '"';
        s += NUM.test(v) ? '<c r="' + L[j] + r + '"' + sj + '><v>' + v + '</v></c>' : '<c r="' + L[j] + r + '"' + sj + ' t="inlineStr"><is><t xml:space="preserve">' + escX(v) + '</t></is></c>';
      }
      buf.push(s + '</row>');
      if (buf.length === 5000) { partes.push(buf.join('')); buf = []; }
    }
    partes.push(buf.join(''));
    partes.push('</sheetData>' + (op.semFiltro ? '' : '<autoFilter ref="A1:' + L[cab.length - 1] + (linhas.length + 1) + '"/>') +
      (op.cf || '') + (op.links && op.links.length ? '<hyperlinks>' + op.links.map(function (k) { return '<hyperlink ref="' + k.ref + '" location="' + escX(k.alvo).replace(/"/g, '&quot;') + '" display="' + escX(k.texto || '') + '"/>'; }).join('') + '</hyperlinks>' : '') + '</worksheet>');
    return new Blob(partes);
  }
  async function gerarXLSX(abas) {
    var tipos = abas.map(function (_, i) { return '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'; }).join('');
    var piv = abas.map(function (a, i) { return a.pivot ? i : -1; }).filter(function (i) { return i >= 0; });
    piv.forEach(function (i, k) { var n = k + 1;
      tipos += '<Override PartName="/xl/pivotTables/pivotTable' + n + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.pivotTable+xml"/>' +
        '<Override PartName="/xl/pivotCache/pivotCacheDefinition' + n + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.pivotCacheDefinition+xml"/>' +
        '<Override PartName="/xl/pivotCache/pivotCacheRecords' + n + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.pivotCacheRecords+xml"/>'; });
    var R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/', CAB_REL = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">';
    var fixos = [
      ['[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' + tipos + '</Types>'],
      ['_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
      ['xl/workbook.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>' + abas.map(function (a, i) { return '<sheet name="' + escX(a.nome).slice(0, 31) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>'; }).join('') + '</sheets>' + (piv.length ? '<pivotCaches>' + piv.map(function (_, k) { return '<pivotCache cacheId="' + (k + 1) + '" r:id="rIdP' + (k + 1) + '"/>'; }).join('') + '</pivotCaches>' : '') + '</workbook>'],
      ['xl/_rels/workbook.xml.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + abas.map(function (_, i) { return '<Relationship Id="rId' + (i + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>'; }).join('') + '<Relationship Id="rId' + (abas.length + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' + piv.map(function (_, k) { return '<Relationship Id="rIdP' + (k + 1) + '" Type="' + R + 'pivotCacheDefinition" Target="pivotCache/pivotCacheDefinition' + (k + 1) + '.xml"/>'; }).join('') + '</Relationships>'],
      ['xl/styles.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
        '<numFmts count="1"><numFmt numFmtId="164" formatCode="dd/mm/yyyy hh:mm:ss"/></numFmts>' +
        '<fonts count="4"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font><font><u/><sz val="11"/><color rgb="FF1155CC"/><name val="Calibri"/></font></fonts>' +
        '<fills count="10"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFEE4D2D"/></patternFill></fill>' +
        CORES_LOTE.map(function (c) { return '<fill><patternFill patternType="solid"><fgColor rgb="FF' + c + '"/></patternFill></fill>'; }).join('') +
        '<fill><patternFill patternType="solid"><fgColor rgb="FFE5E7EB"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs>' +
        '<cellXfs count="14"><xf xfId="0"/><xf xfId="0" fontId="1" fillId="2" applyFont="1" applyFill="1"/>' +
        CORES_LOTE.map(function (_, i) { return '<xf xfId="0" fillId="' + (3 + i) + '" applyFill="1"/>'; }).join('') +
        '<xf xfId="0" fontId="2" applyFont="1"/><xf xfId="0" fontId="2" fillId="9" applyFont="1" applyFill="1"/><xf xfId="0" fontId="3" applyFont="1"/><xf xfId="0" fontId="2" fillId="2" applyFont="1" applyFill="1"/><xf xfId="0" numFmtId="164" applyNumberFormat="1"/><xf xfId="0" numFmtId="10" applyNumberFormat="1"/></cellXfs>' +
        '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles><dxfs count="' + CORES_LOTE.length + '">' + CORES_LOTE.map(function (c) { return '<dxf><fill><patternFill patternType="solid"><fgColor rgb="FF' + c + '"/><bgColor rgb="FF' + c + '"/></patternFill></fill></dxf>'; }).join('') + '</dxfs></styleSheet>']
    ];
    var entradas = [];
    for (var i = 0; i < fixos.length; i++) entradas.push(await prepararEntrada(fixos[i][0], new Blob([fixos[i][1]])));
    for (var a = 0; a < abas.length; a++) entradas.push(await prepararEntrada('xl/worksheets/sheet' + (a + 1) + '.xml', abaXML(abas[a].cab, abas[a].linhas, abas[a].op)));
    for (var k = 0; k < piv.length; k++) {
      var n = k + 1, pv = abas[piv[k]].pivot;
      entradas.push(await prepararEntrada('xl/worksheets/_rels/sheet' + (piv[k] + 1) + '.xml.rels', new Blob([CAB_REL + '<Relationship Id="rId1" Type="' + R + 'pivotTable" Target="../pivotTables/pivotTable' + n + '.xml"/></Relationships>'])));
      entradas.push(await prepararEntrada('xl/pivotTables/pivotTable' + n + '.xml', new Blob([pv.tabela.replace('cacheId="1"', 'cacheId="' + n + '"')])));
      entradas.push(await prepararEntrada('xl/pivotTables/_rels/pivotTable' + n + '.xml.rels', new Blob([CAB_REL + '<Relationship Id="rId1" Type="' + R + 'pivotCacheDefinition" Target="../pivotCache/pivotCacheDefinition' + n + '.xml"/></Relationships>'])));
      entradas.push(await prepararEntrada('xl/pivotCache/pivotCacheDefinition' + n + '.xml', new Blob([pv.definicao])));
      entradas.push(await prepararEntrada('xl/pivotCache/_rels/pivotCacheDefinition' + n + '.xml.rels', new Blob([CAB_REL + '<Relationship Id="rId1" Type="' + R + 'pivotCacheRecords" Target="pivotCacheRecords' + n + '.xml"/></Relationships>'])));
      entradas.push(await prepararEntrada('xl/pivotCache/pivotCacheRecords' + n + '.xml', new Blob(pv.registros)));
    }
    return montarZip(entradas, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  }

  /* ===================== API DO WMS (com o login de quem está usando) ===================== */
  var RC = '/api/v2/apps/basic/reportcenter/';
  function csrf() { var m = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/) || document.cookie.match(/(?:^|;\s*)[^=;]*csrf[^=;]*=([^;]+)/i); return m ? decodeURIComponent(m[1]) : ''; }
  async function wms(metodo, caminho, corpo) {
    var h = { 'accept': 'application/json, text/plain, */*', 'x-cctv-tenant-id': 'WMS', 'x-csrftoken': csrf() };
    if (corpo) h['content-type'] = 'application/json;charset=UTF-8';
    var r = await fetch(caminho, { method: metodo, credentials: 'include', headers: h, body: corpo ? JSON.stringify(corpo) : undefined });
    var j; try { j = await r.json(); } catch (e) { throw new Error('Sessão do WMS expirou. Atualize a página (F5), faça login e abra o painel de novo.'); }
    if (j.retcode !== 0) throw new Error('WMS: ' + (j.message || j.retcode));
    return j.data || {};
  }
  async function exportarRC(corpo, tipo, aviso) {
    var antes = new Set(((await wms('GET', RC + 'search_export_task?is_myself=1&pageno=1&count=20')).list || []).map(function (t) { return t.task_id; }));
    aviso('Pedindo a exportação ao WMS…', 5);
    await wms('POST', RC + 'create_export_task', corpo);
    var ini = Date.now();
    while (true) {
      await esperar(3000);
      var seg = Math.round((Date.now() - ini) / 1000);
      if (seg > 900) throw new Error('O WMS demorou mais de 15 min. Veja no Report Center.');
      var t = ((await wms('GET', RC + 'search_export_task?is_myself=1&pageno=1&count=20')).list || []).filter(function (x) { return x.task_type === tipo && !antes.has(x.task_id); })[0];
      if (!t) { aviso('Aguardando o WMS criar a tarefa… (' + seg + 's)', 8); continue; }
      if (t.task_status === 2 && t.download_link) {
        aviso('Baixando ' + t.export_file_name + '…', 55);
        var r = await fetch(t.download_link, { credentials: 'include' });
        if (!r.ok) throw new Error('Falha ao baixar o arquivo (' + r.status + ')');
        return { nome: t.export_file_name || 'export.zip', dados: new Uint8Array(await r.arrayBuffer()) };
      }
      if (t.task_status > 2) throw new Error('A exportação falhou no WMS (status ' + t.task_status + ')');
      var pct = t.processed_percentage || 0;
      aviso('Gerando no WMS: ' + pct + '% (' + seg + 's)', 10 + pct * 0.4);
    }
  }
  var ONHAND = { export_module: 3, task_type: 86, extra_data: JSON.stringify({ timeRange: 1, module: 3, taskType: 86, include_batch: 'N', export_angle: 1 }) };

  /* Tabela dinâmica de verdade (Lote > rua, COUNTA de SKU) a partir das linhas [SKU, location, rua, lote, ...] */
  function abaPivotLotes(procv, fonte) {
    // Tabela dinâmica de verdade: linhas = Lote > rua, valores = COUNTA de SKU.
    // 2 cliques no total do lote abre TODOS os SKUs do lote (todas as ruas juntas); na rua, só a rua.
    function ordem(a, b) { return a === b ? 0 : a < b ? -1 : 1; }
    var ruasU = Object.keys(procv.reduce(function (o, r) { o[r[2]] = 1; return o; }, {})).sort(ordem);
    var lotesU = Object.keys(procv.reduce(function (o, r) { o[r[3]] = 1; return o; }, {})).sort(ordem);
    var iRua = {}, iLote = {}; ruasU.forEach(function (u, k) { iRua[u] = k; }); lotesU.forEach(function (u, k) { iLote[u] = k; });
    var porLote = {}, porLoteRua = {};
    procv.forEach(function (r) { porLote[r[3]] = (porLote[r[3]] || 0) + 1; var k = r[3] + '\u0001' + r[2]; porLoteRua[k] = (porLoteRua[k] || 0) + 1; });
    var N = procv.length, esc = function (v) { return escX(v).replace(/"/g, '&quot;'); };
    var definicao = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><pivotCacheDefinition xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" r:id="rId1" refreshOnLoad="1" createdVersion="6" refreshedVersion="6" minRefreshableVersion="3" recordCount="' + N + '">' +
      '<cacheSource type="worksheet"><worksheetSource ref="A1:D' + (N + 1) + '" sheet="' + fonte + '"/></cacheSource><cacheFields count="4">' +
      '<cacheField name="SKU" numFmtId="0"><sharedItems/></cacheField><cacheField name="location" numFmtId="0"><sharedItems containsBlank="1"/></cacheField>' +
      '<cacheField name="rua" numFmtId="0"><sharedItems containsBlank="1" count="' + ruasU.length + '">' + ruasU.map(function (u) { return u ? '<s v="' + esc(u) + '"/>' : '<m/>'; }).join('') + '</sharedItems></cacheField>' +
      '<cacheField name="lote" numFmtId="0"><sharedItems count="' + lotesU.length + '">' + lotesU.map(function (u) { return '<s v="' + esc(u) + '"/>'; }).join('') + '</sharedItems></cacheField></cacheFields></pivotCacheDefinition>';
    var q = function (v) { return v ? '<s v="' + esc(v) + '"/>' : '<m/>'; };
    var registros = ['<?xml version="1.0" encoding="UTF-8" standalone="yes"?><pivotCacheRecords xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" count="' + N + '">'];
    procv.forEach(function (r) { registros.push('<r>' + q(r[0]) + q(r[1]) + '<x v="' + iRua[r[2]] + '"/><x v="' + iLote[r[3]] + '"/></r>'); });
    registros.push('</pivotCacheRecords>');
    var x = function (v) { return v ? '<x v="' + v + '"/>' : '<x/>'; };
    var itensLinha = [], linPiv = [], tipoLinha = [];
    lotesU.forEach(function (lt) {
      itensLinha.push('<i>' + x(iLote[lt]) + '</i>'); linPiv.push([lt, String(porLote[lt]), lt]); tipoLinha.push('lote');
      ruasU.filter(function (ru) { return porLoteRua[lt + '\u0001' + ru]; }).forEach(function (ru) {
        itensLinha.push('<i r="1">' + x(iRua[ru]) + '</i>'); linPiv.push([ru || '(vazio)', String(porLoteRua[lt + '\u0001' + ru]), lt]); tipoLinha.push('rua');
      });
    });
    itensLinha.push('<i t="grand"><x/></i>'); linPiv.push(['Grand Total', String(N), '']); tipoLinha.push('total');
    var L = linPiv.length;
    var tabela = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><pivotTableDefinition xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" name="TabelaDinamica1" cacheId="1" applyNumberFormats="0" applyBorderFormats="0" applyFontFormats="0" applyPatternFormats="0" applyAlignmentFormats="0" applyWidthHeightFormats="1" dataCaption="Valores" updatedVersion="6" minRefreshableVersion="3" useAutoFormatting="1" itemPrintTitles="1" createdVersion="6" indent="2" outline="1" outlineData="1" rowHeaderCaption="Lote / rua">' +
      '<location ref="A1:B' + (L + 1) + '" firstHeaderRow="1" firstDataRow="1" firstDataCol="1"/><pivotFields count="4"><pivotField dataField="1" showAll="0"/><pivotField showAll="0"/>' +
      '<pivotField axis="axisRow" showAll="0"><items count="' + (ruasU.length + 1) + '">' + ruasU.map(function (_, k) { return '<item x="' + k + '"/>'; }).join('') + '<item t="default"/></items></pivotField>' +
      '<pivotField axis="axisRow" showAll="0"><items count="' + (lotesU.length + 1) + '">' + lotesU.map(function (_, k) { return '<item x="' + k + '"/>'; }).join('') + '<item t="default"/></items></pivotField></pivotFields>' +
      '<rowFields count="2"><field x="3"/><field x="2"/></rowFields><rowItems count="' + itensLinha.length + '">' + itensLinha.join('') + '</rowItems>' +
      '<colItems count="1"><i/></colItems><dataFields count="1"><dataField name="COUNTA of SKU" fld="0" subtotal="count" baseField="0" baseItem="0"/></dataFields>' +
      '<pivotTableStyleInfo name="PivotStyleLight16" showRowHeaders="1" showColHeaders="1" showRowStripes="0" showColStripes="0" showLastColumn="1"/></pivotTableDefinition>';
    var cf = '<conditionalFormatting sqref="A2:C' + L + '">' + CORES_LOTE.map(function (_, c) {
      return '<cfRule type="expression" dxfId="' + c + '" priority="' + (c + 1) + '"><formula>AND(LEFT($C2,5)="Lote ",MOD(VALUE(MID($C2,6,3))-1,' + CORES_LOTE.length + ')=' + c + ')</formula></cfRule>';
    }).join('') + '</conditionalFormatting>';
    var abaPivot = { nome: 'Tabela dinâmica', cab: ['Lote / rua', 'COUNTA of SKU', 'Lote'], linhas: linPiv, pivot: { definicao: definicao, registros: registros, tabela: tabela },
      op: { semFiltro: true, cf: cf, estilo: function (k) { return tipoLinha[k] === 'total' ? 9 : tipoLinha[k] === 'lote' ? 8 : 0; } } };
    return abaPivot;
  }


  /* On-Hand -> lotes para Rack Transfer: 1 linha por SKU (posição com mais estoque), separado por zona, até `max` por lote */
  function lotesOnHand(cab, linhas, max) {
    function col(re) { for (var i = 0; i < cab.length; i++) if (re.test(cab[i])) return i; return -1; }
    var iSku = col(/^sku\s*id$/i); if (iSku < 0) iSku = col(/^sku/i);
    var iLoc = col(/^location$/i); if (iLoc < 0) iLoc = col(/location|local/i);
    var iZona = col(/^zone/i); if (iZona < 0) iZona = col(/zone|zona/i);
    var iQtd = col(/^available\s*qty$/i); if (iQtd < 0) iQtd = col(/on-?hand\s*qty/i);
    var iNome = col(/sku\s*name/i);
    if (iSku < 0 || iLoc < 0) throw new Error('Não achei as colunas SKU ID e Location no On-Hand.');
    // 1 linha por SKU: fica a posição com mais estoque disponível
    var melhor = {}, repetidos = 0;
    linhas.forEach(function (l) {
      var sku = String(l[iSku] || '').trim(), loc = String(l[iLoc] || '').trim(); if (!sku || !loc) return;
      var q = iQtd >= 0 ? Number(l[iQtd]) || 0 : 0, atual = melhor[sku];
      if (atual) { repetidos++; if (q <= atual.q) return; }
      melhor[sku] = { sku: sku, loc: loc, q: q, zona: iZona >= 0 ? String(l[iZona] || '').trim().toUpperCase() : areaDe(ruaDe(loc)), nome: iNome >= 0 ? l[iNome] : '' };
    });
    function chave(t) { return String(t).toUpperCase().replace(/\d+/g, function (n) { return ('000000' + n).slice(-7); }); }
    var porZona = {};
    Object.keys(melhor).forEach(function (k) { var x = melhor[k]; x.k = chave(x.loc); (porZona[x.zona] = porZona[x.zona] || []).push(x); });
    var zonas = Object.keys(porZona).sort(function (a, b) { var A = chave(a), B = chave(b); return A < B ? -1 : A > B ? 1 : 0; });
    var lotes = [];
    zonas.forEach(function (z) {
      var its = porZona[z].sort(function (a, b) { return a.k < b.k ? -1 : a.k > b.k ? 1 : 0; });
      var k = Math.max(1, Math.ceil(its.length / max)), tam = Math.ceil(its.length / k);   // lotes do mesmo tamanho (até `max`)
      for (var i = 0; i < its.length; i += tam) lotes.push({ zona: z, itens: its.slice(i, i + tam) });
    });
    var larg = Math.max(2, String(lotes.length).length);
    function nomeL(n) { return 'Lote ' + String(n).padStart(larg, '0'); }
    var itens = [];
    lotes.forEach(function (l, n) {
      l.nome = nomeL(n + 1);
      l.itens.forEach(function (x) { itens.push([x.sku, x.loc, ruaDe(x.loc), l.nome, x.zona, String(x.q), x.nome == null ? '' : String(x.nome)]); });
    });
    var abaLotes = { nome: 'Lotes', cab: ['Lote', 'Zona', 'SKUs', 'Da location', 'Até a location', 'Ruas'], linhas: lotes.map(function (l) {
      var ruas = []; l.itens.forEach(function (x) { var r = ruaDe(x.loc); if (ruas[ruas.length - 1] !== r) ruas.push(r); });
      return [l.nome, l.zona, String(l.itens.length), l.itens[0].loc, l.itens[l.itens.length - 1].loc, ruas.length > 6 ? ruas[0] + ' … ' + ruas[ruas.length - 1] + ' (' + ruas.length + ' ruas)' : ruas.join(', ')];
    }), op: { semFiltro: false, estilo: function (k) { return 2 + k % CORES_LOTE.length; } } };
    return { cab: ['SKU', 'location', 'rua', 'lote', 'zona', 'qtd disponível', 'SKU Name'], itens: itens, lotes: lotes, abaLotes: abaLotes, repetidos: repetidos };
  }

  async function processarOnHand(arqsBrutos, aviso) {
    var arqs = [];
    for (var i = 0; i < arqsBrutos.length; i++) {
      aviso('Abrindo ' + arqsBrutos[i].nome + '…', 62);
      arqs = arqs.concat(await lerArquivo(arqsBrutos[i].nome, arqsBrutos[i].dados));
    }
    if (!arqs.length) throw new Error('Não achei planilhas dentro do arquivo.');
    var lidas = arqs.reduce(function (s, a) { return s + a.linhas.length; }, 0);
    aviso('Juntando ' + arqs.length + ' planilhas (' + fmt(lidas) + ' linhas)…', 70);
    await esperar(30);
    var u = unificar(arqs, cfg.dup);
    aviso('Removendo zonas…', 76);
    var f = filtrarZonas(u, cfg.zonas);
    aviso('Gerando a planilha (' + fmt(f.linhas.length) + ' linhas)…', 82);
    await esperar(30);
    var resumo = [['Gerado em', new Date().toLocaleString('pt-BR')], ['Gerado por', 'Painel Qualidade v' + VERSAO],
      ['Arquivos juntados', arqs.length], ['Linhas lidas', lidas], ['Duplicadas removidas', u.dup],
      ['Removidas por zona', Object.keys(f.porZona).reduce(function (s, k) { return s + f.porZona[k]; }, 0)],
      ['Linhas na planilha', f.linhas.length], ['Coluna usada no filtro', f.coluna], ['', ''], ['Zona removida', 'Linhas']]
      .concat(cfg.zonas.map(function (z) { z = z.trim().toUpperCase(); return [z, f.porZona[z] || 0]; }))
      .concat([['', ''], ['Arquivos usados', '']], arqs.map(function (a) { return [a.nome, a.linhas.length]; }));
    var abas = [{ nome: 'On-Hand', cab: u.cab, linhas: f.linhas }, { nome: 'Resumo', cab: ['Item', 'Valor'], linhas: resumo.map(function (r) { return r.map(String); }) }];
    var infoLotes = null;
    if (cfg.ohLotes) {
      aviso('Separando em lotes para Rack Transfer…', 84); await esperar(30);
      infoLotes = lotesOnHand(u.cab, f.linhas, +cfg.ohMax || 230);
      resumo.push(['', ''], ['Lotes Rack Transfer', infoLotes.lotes.length], ['SKUs únicos nos lotes', infoLotes.itens.length], ['SKUs repetidos tirados', infoLotes.repetidos]);
      abas[1].linhas = resumo.map(function (r) { return r.map(String); });
    }
    aviso('Gerando a planilha…', 88);
    var blob = await gerarXLSX(abas), blobLotes = null;
    if (infoLotes) {   // arquivo separado, leve, só com os lotes (abre rápido no Google Sheets)
      aviso('Gerando a planilha dos lotes…', 94);
      blobLotes = await gerarXLSX([abaPivotLotes(infoLotes.itens, 'Itens Rack Transfer'), infoLotes.abaLotes,
        { nome: 'Itens Rack Transfer', cab: infoLotes.cab, linhas: infoLotes.itens }]);
    }
    var hj = new Date();
    return { blob: blob, blobLotes: blobLotes, nomeLotes: 'Rack Transfer Lotes PE ' + String(hj.getDate()).padStart(2, '0') + '-' + String(hj.getMonth() + 1).padStart(2, '0') + '.xlsx', nome: 'OnHand_unificado_' + carimbo() + '.xlsx', lotes: infoLotes ? infoLotes.lotes.length : 0, unicos: infoLotes ? infoLotes.itens.length : 0, lidas: lidas, dup: u.dup, porZona: f.porZona, final: f.linhas.length, arquivos: arqs.length, coluna: f.coluna };
  }


  /* ===================== PONTE COM O APP (Painel Qualidade.exe) ===================== */
  var temApp = typeof window[G.ponte] === 'function';
  var pendentes = {};
  window[G.resp] = function (id, ok, json) { var p = pendentes[id]; if (!p) return; delete pendentes[id]; var d = JSON.parse(json); ok ? p.ok(d) : p.erro(new Error(d.erro || 'erro no app')); };
  function ponte(acao, dados) {
    return new Promise(function (ok, erro) {
      var id = 'p' + Date.now() + Math.random().toString(36).slice(2, 6);
      pendentes[id] = { ok: ok, erro: erro };
      var pedido = dados || {}; pedido.id = id; pedido.acao = acao;
      window[G.ponte](JSON.stringify(pedido));
      setTimeout(function () { if (pendentes[id]) { delete pendentes[id]; erro(new Error('O app não respondeu a tempo.')); } }, 180000);
    });
  }

  /* ===================== CUBISCAN: backlog -> lotes de ruas ===================== */
  var CUB_URL = 'https://script.google.com/a/shopee.com/macros/s/AKfycbzfv3G8biAdsTp5DMWptXOwDgrMFwCCbAb50LQ72Hogbvj0A1wXpQB1uzYbN5M1gTEk/exec?page=cubscan';
  var CUB_CAB = ['Task ID', 'SKU', 'Caixa (ASN)', 'WH responsavel', 'WH fisico', 'Estoque', 'Posicao 1', 'Posicao 2', 'Operador', 'Turno', 'Tipo', 'Status', 'Criado em', 'Aging (dias)', 'Sem dimensao'];
  var CUB_MAPA = [1, 2, 3, 0, 10, 14, 15, 16, 11, 13, 5, 4, 17, 7, 8]; // posição de cada coluna na resposta do Cubiscan
  function naPaginaCubiscan() { return !!window.__CUB_FORCE__ || location.hostname === 'script.google.com' && /AKfycbzfv3G8biAdsTp5DMWptXOwDgrMFwCCbAb50LQ72Hogbvj0A1wXpQB1uzYbN5M1gTEk/.test(location.pathname); }
  function tokensCandidatos() {
    var html = document.documentElement.innerHTML, achados = [], m, res = [
      /token["']?\s*[:=,]\s*["']([A-Za-z0-9_\-:]{20,90})["']/g,
      /["'](AM[A-Za-z0-9_\-]{8,}:\d{10,})["']/g,
      /["'](A[A-Za-z0-9_\-]{30,50})["']/g];
    res.forEach(function (re) { while ((m = re.exec(html))) if (achados.indexOf(m[1]) < 0) achados.push(m[1]); });
    return achados.slice(0, 40);
  }
  async function buscarBacklogCubiscan(whs, aviso) {
    var base = location.pathname.replace(/\/(exec|dev)$/, '/callback');
    async function rpc(tok, nb) {   // mesma chamada que a página faz (google.script.run -> getCubbingItemsClient)
      var corpo = 'request=' + encodeURIComponent(JSON.stringify(['getCubbingItemsClient', JSON.stringify([{ nb: nb, whs: whs }]), null, [0], null, null, 1, 0]));
      var r = await fetch(base + '?nocache_id=' + (Date.now() % 100000) + '&token=' + encodeURIComponent(tok), {
        method: 'POST', credentials: 'include', body: corpo,
        headers: { 'content-type': 'application/x-www-form-urlencoded;charset=UTF-8', 'x-same-domain': '1' }
      });
      if (!r.ok) return null;
      var t = await r.text(); t = t.slice(t.indexOf('\n') + 1);
      var j = JSON.parse(t), bruto = j && j[0] && j[0][1] && j[0][1][1];
      return typeof bruto === 'string' ? JSON.parse(bruto) : null;
    }
    var cands = tokensCandidatos();
    if (window.__cubToken) cands.unshift(window.__cubToken);
    aviso('Puxando o backlog do Cubiscan…', 15);
    for (var i = 0; i < cands.length; i++) {
      try {
        // 1º os "Itens novos" (como o site faz ao abrir), depois o Backlog — o servidor prepara os dados nessa ordem
        var c = await rpc(cands[i], 'created');
        if (!c) continue;
        window.__cubToken = cands[i];
        for (var t = 0; t < 4; t++) {
          var d = await rpc(cands[i], 'backlog');
          if (d && d.rows && d.rows.length) return { linhas: d.rows.map(function (row) { return CUB_MAPA.map(function (k) { var v = row[k]; return v == null ? '' : String(v); }); }), atualizado: d.lastUpdate || '' };
          aviso('Esperando o Cubiscan preparar o backlog…', 20 + t * 5);
          await esperar(2500);
        }
        break;
      } catch (e) { }
    }
    throw new Error('Não consegui puxar do Cubiscan pelo favorito. Clique em "Backlog" no Cubiscan e tente de novo — ou use "Baixar CSV" e arraste o arquivo aqui. (Pelo app Painel Qualidade isso é automático.)');
  }
  function areaDe(rua) {   // BRFPE1-A2-04 -> A2 | BRFPE1-HS29-01 -> HS | BRFPE1-HV-03 -> HV
    var seg = String(rua).split('-')[1] || '', m = seg.match(/^([A-Z]{2,})\d+$/);
    return m ? m[1] : seg;
  }
  function ruaDe(loc) { var p = String(loc || '').trim().toUpperCase().split('-'); return p.length >= 3 ? p.slice(0, 3).join('-') : String(loc || '').trim().toUpperCase(); }
  function ordemNatural(a, b) {
    var x = a.split(/(\d+)/), y = b.split(/(\d+)/);
    for (var i = 0; i < Math.min(x.length, y.length); i++) {
      if (x[i] === y[i]) continue;
      var nx = /^\d+$/.test(x[i]), ny = /^\d+$/.test(y[i]);
      if (nx && ny) return +x[i] - +y[i];
      return x[i] < y[i] ? -1 : 1;
    }
    return x.length - y.length;
  }
  function montarLotes(ruas, min, max) {
    // ruas: [{rua, itens:[...]}] já em ordem. Junta ruas vizinhas até ficar entre min e max SKUs.
    var pedacos = [];
    ruas.forEach(function (r) {
      if (r.itens.length <= max) return pedacos.push(r);
      var n = Math.ceil(r.itens.length / max), tam = Math.ceil(r.itens.length / n);   // rua grande demais: divide
      for (var k = 0; k < n; k++) pedacos.push({ rua: r.rua, parte: (k + 1) + '/' + n, itens: r.itens.slice(k * tam, (k + 1) * tam) });
    });
    // Divide as ruas (em ordem) em k grupos vizinhos o mais equilibrados possível.
    // Começa com o menor k que cabe no máximo e aumenta até todos os lotes ficarem <= max.
    var tam = pedacos.map(function (p) { return p.itens.length; }), n = tam.length;
    var soma = tam.reduce(function (a, b) { return a + b; }, 0), pre = [0];
    tam.forEach(function (t, i) { pre.push(pre[i] + t); });
    function particionar(k) {   // programação dinâmica: minimiza o maior lote
      var INF = 1e15, dp = [], corte = [];
      for (var g = 0; g <= k; g++) { dp.push(new Array(n + 1).fill(INF)); corte.push(new Array(n + 1).fill(0)); }
      dp[0][0] = 0;
      for (g = 1; g <= k; g++) for (var i = 1; i <= n; i++) for (var j = g - 1; j < i; j++) {
        var v = Math.max(dp[g - 1][j], pre[i] - pre[j]);
        if (v < dp[g][i]) { dp[g][i] = v; corte[g][i] = j; }
      }
      var grupos = [], fim = n;
      for (g = k; g >= 1; g--) { var ini = corte[g][fim]; grupos.unshift(pedacos.slice(ini, fim)); fim = ini; }
      return { maior: dp[k][n], grupos: grupos };
    }
    var lotes = [];
    if (n) {
      var k = Math.max(1, Math.ceil(soma / max)), res = particionar(Math.min(k, n));
      while (res.maior > max && k < n) { k++; res = particionar(k); }
      lotes = res.grupos.filter(function (g) { return g.length; }).map(function (g) { return { pedacos: g }; });
    }
    function total(l) { return l.pedacos.reduce(function (s, p) { return s + p.itens.length; }, 0); }
    lotes.forEach(function (l, i) { l.n = i + 1; l.total = total(l); l.ok = l.total >= min && l.total <= max; });
    return lotes;
  }
  async function processarCubiscan(cab, linhas, aviso) {
    var iSku = cab.findIndex(function (h) { return /^sku/i.test(h); }), iPos = cab.findIndex(function (h) { return /posi[cç][aã]o\s*1|^location$/i.test(h); });
    var iTask = cab.findIndex(function (h) { return /task/i.test(h); }), iCx = cab.findIndex(function (h) { return /caixa|asn/i.test(h); }), iPos2 = cab.findIndex(function (h) { return /posi[cç][aã]o\s*2/i.test(h); });
    if (iSku < 0 || iPos < 0) throw new Error('Não achei as colunas SKU e Posição 1 no arquivo do Cubiscan.');
    var min = +cfg.cubMin || 150, max = +cfg.cubMax || 230;
    aviso('Montando a tabela de ruas…', 60);
    var porRua = {}, semPos = [];
    linhas.forEach(function (l, n) {
      var loc = String(l[iPos] || '').trim();
      var item = { i: n, sku: l[iSku], loc: loc, rua: ruaDe(loc), task: iTask >= 0 ? l[iTask] : '', cx: iCx >= 0 ? l[iCx] : '', pos2: iPos2 >= 0 ? l[iPos2] : '' };
      if (!loc) return semPos.push(item);
      (porRua[item.rua] = porRua[item.rua] || []).push(item);
    });
    var ruas = Object.keys(porRua).sort(ordemNatural).map(function (r) { return { rua: r, itens: porRua[r].sort(function (a, b) { return ordemNatural(a.loc, b.loc); }) }; });
    aviso('Juntando ruas em lotes de ' + min + ' a ' + max + ' SKUs…', 70);
    var porArea = {}, ordemAreas = [];
    ruas.forEach(function (r) { var a = areaDe(r.rua); if (!porArea[a]) { porArea[a] = []; ordemAreas.push(a); } porArea[a].push(r); });
    var lotes = [];
    ordemAreas.forEach(function (a) { montarLotes(porArea[a], min, max).forEach(function (l) { l.area = a; lotes.push(l); }); });
    lotes.forEach(function (l, i) { l.n = i + 1; });
    var loteDaRua = {};
    lotes.forEach(function (l) { l.pedacos.forEach(function (p) { (loteDaRua[p.rua] = loteDaRua[p.rua] || []).push(l.n); }); });
    function nomeLote(n) { return 'Lote ' + String(n).padStart(2, '0'); }
    var loteDaLinha = {};
    lotes.forEach(function (l) { l.pedacos.forEach(function (p) { p.itens.forEach(function (it) { loteDaLinha[it.i] = nomeLote(l.n); }); }); });
    // procv: SKU / location / rua / lote (todas as linhas, inclusive sem posição)
    var procv = linhas.map(function (l, n) {
      var loc = String(l[iPos] || '').trim();
      return [l[iSku], loc, loc ? ruaDe(loc) : '', loteDaLinha[n] || 'Sem posição'];
    });
    // Ordem: lote, depois rua, depois location (assim o detalhe dos 2 cliques já sai em ordem de rua)
    procv.sort(function (a, b) {
      if (a[3] !== b[3]) return a[3] < b[3] ? -1 : 1;
      return ordemNatural(a[2], b[2]) || ordemNatural(a[1], b[1]);
    });
    var abaPivot = abaPivotLotes(procv, 'procv');
    var resumoLotes = { nome: 'Lotes', cab: ['Lote', 'Área', 'SKUs', 'Ruas', 'Dentro da faixa?'], linhas: lotes.map(function (l) {
      return [nomeLote(l.n), l.area, String(l.total), l.pedacos.map(function (p) { return p.rua + (p.parte ? ' (parte ' + p.parte + ')' : ''); }).join(', '), l.ok ? 'Sim' : (l.total < min ? 'Abaixo de ' + min : 'Acima de ' + max)];
    }), op: { semFiltro: true, estilo: function (k) { return 2 + k % CORES_LOTE.length; } } };
    aviso('Gerando a planilha…', 85);
    var blob = await gerarXLSX([abaPivot, resumoLotes,
      { nome: 'procv', cab: ['SKU', 'location', 'rua', 'lote'], linhas: procv },
      { nome: 'Unificado', cab: cab, linhas: linhas }]);
    var hoje = new Date(), dd = String(hoje.getDate()).padStart(2, '0'), mm = String(hoje.getMonth() + 1).padStart(2, '0');
    return { blob: blob, nome: 'Gestão Cubagem PE ' + dd + '-' + mm + ' BACKLOG.xlsx', total: linhas.length, comPos: linhas.length - semPos.length, semPos: semPos.length, lotes: lotes, ruas: ruas.length };
  }

  /* ===================== INTERFACE ===================== */
  var host = document.createElement('div');
  host.id = ID;
  host.style.cssText = 'position:fixed;top:0;left:0;width:0;height:0;z-index:2147483646;';
  document.body.appendChild(host);
  var raiz = host.attachShadow({ mode: 'open' });
  raiz.innerHTML = '<style>' +
    ':host{all:initial}*{box-sizing:border-box;margin:0;font-family:"Segoe UI",Roboto,Arial,sans-serif}' +
    '.app{position:fixed;inset:0;display:flex;flex-direction:column;background:#f4f5f7;color:#1f2328;font-size:14px;overflow:hidden}' +'.app.janela{inset:auto;border-radius:12px;box-shadow:0 18px 60px rgba(0,0,0,.35);border:1px solid #2d333b}.app.oculto{display:none}' +'.barra-t{height:38px;flex:0 0 38px;background:#15181c;color:#e6e8eb;display:flex;align-items:center;gap:8px;padding:0 6px 0 14px;user-select:none;cursor:default}.app.janela .barra-t{cursor:move}' +'.barra-t b{font-size:13px;flex:1;font-weight:600}.barra-t b small{color:#8b929b;font-weight:400;margin-left:6px}' +'.wb{width:34px;height:28px;border:0;border-radius:7px;background:none;color:#cfd3da;cursor:pointer;font-size:15px;display:grid;place-items:center}.wb:hover{background:#2d333b;color:#fff}.wb.x:hover{background:#e5484d}' +'.corpo{flex:1;display:flex;min-height:0}' +'.alca{position:absolute;right:0;bottom:0;width:18px;height:18px;cursor:nwse-resize;display:none;background:linear-gradient(135deg,transparent 50%,#9aa1aa 50%,#9aa1aa 58%,transparent 58%,transparent 70%,#9aa1aa 70%,#9aa1aa 78%,transparent 78%)}.app.janela .alca{display:block}' +'.pilula{position:fixed;right:18px;top:45%;user-select:none;display:none;align-items:center;gap:10px;background:#1f2328;color:#fff;border:0;border-left:5px solid #EE4D2D;border-radius:12px;padding:11px 16px;font:600 13px Segoe UI,Arial,sans-serif;cursor:pointer;box-shadow:0 8px 28px rgba(0,0,0,.35);max-width:360px}.pilula.on{display:flex}.pilula:hover{background:#2d333b}.pilula small{font-weight:400;color:#cfd3da}' +
    'aside{width:230px;background:#1f2328;color:#cfd3da;display:flex;flex-direction:column;padding:18px 12px}' +
    '.logo{color:#fff;font-weight:700;font-size:16px;padding:2px 8px 20px;display:flex;gap:10px;align-items:center}.logo span{background:#EE4D2D;border-radius:9px;width:34px;height:34px;display:grid;place-items:center;font-size:18px}.logo small{display:block;font-weight:400;color:#8b929b;font-size:11px}' +
    '.sec{font-size:11px;text-transform:uppercase;letter-spacing:.07em;color:#7d8590;padding:12px 10px 6px}' +
    '.mi{display:flex;gap:10px;align-items:center;width:100%;padding:10px 12px;border-radius:9px;border:0;background:none;color:inherit;cursor:pointer;font-size:14px;text-align:left}.mi:hover{background:#2d333b}.mi.on{background:#EE4D2D;color:#fff;font-weight:600}.mi[disabled]{opacity:.4;cursor:default;background:none}' +
    '.rod{margin-top:auto;font-size:11px;color:#7d8590;padding:10px}.app.janela aside{width:200px}.voltar{margin-top:8px;background:#2d333b;color:#fff;border:0;border-radius:9px;padding:10px;cursor:pointer;font-weight:600;width:100%}.voltar:hover{background:#3a414a}' +
    'main{flex:1;overflow:auto;padding:28px 34px}h1{font-size:23px;margin-bottom:3px}.sub{color:#6b7280;margin-bottom:22px}' +
    '.view{display:none}.view.on{display:block}' +
    '.hero{background:linear-gradient(120deg,#EE4D2D,#ff7a45);color:#fff;border-radius:16px;padding:24px 26px;display:flex;gap:24px;align-items:center;box-shadow:0 10px 30px rgba(238,77,45,.25)}' +
    '.hero .txt{flex:1}.hero h2{font-size:19px;margin-bottom:6px}.hero p{opacity:.92;line-height:1.5;font-size:13.5px}' +
    '.go{background:#fff;color:#EE4D2D;border:0;border-radius:12px;padding:16px 26px;font-size:16px;font-weight:700;cursor:pointer;white-space:nowrap;box-shadow:0 4px 14px rgba(0,0,0,.12)}.go:disabled{opacity:.7;cursor:default}' +
    '.prog{margin-top:16px;display:none}.prog.on{display:block}.barra{height:8px;background:rgba(255,255,255,.3);border-radius:8px;overflow:hidden}.barra i{display:block;height:100%;width:0;background:#fff;transition:width .4s}.prog .st{font-size:13px;margin-top:7px;opacity:.95}' +
    '.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:18px}.k{background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:14px 16px}.k b{font-size:24px;display:block}.k span{font-size:12px;color:#6b7280}.k.d b{color:#EE4D2D}' +
    '.grid{display:grid;grid-template-columns:1.3fr 1fr;gap:16px;margin-top:18px}' +
    '.card{background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:18px}.card h3{font-size:14px;margin-bottom:12px}' +
    '.chips{display:flex;flex-wrap:wrap;gap:6px}.chip{background:#fdecea;color:#EE4D2D;border-radius:20px;padding:4px 11px;font-size:12px;font-weight:700}' +
    '.zona-res{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:4px}.zr{background:#fafafa;border-radius:8px;padding:7px;text-align:center;font-size:12px}.zr b{display:block;font-size:15px}' +
    '.drop{border:2px dashed #e5e7eb;border-radius:12px;padding:18px;text-align:center;color:#6b7280;cursor:pointer;font-size:13px}.drop.hv{border-color:#EE4D2D;background:#fff6f4;color:#EE4D2D}' +
    'label{display:block;font-weight:600;font-size:12px;margin:12px 0 5px;color:#374151}textarea{width:100%;height:110px;border:1px solid #e5e7eb;border-radius:9px;padding:9px;font:13px Consolas,monospace;resize:vertical}' +
    '.ck{display:flex;gap:8px;align-items:center;font-weight:400;font-size:13px}' +
    '.btn{border:0;border-radius:9px;padding:9px 14px;font-weight:600;cursor:pointer;background:#eef0f3;color:#1f2328;font-size:13px}.btn.l{background:#EE4D2D;color:#fff}' +
    '.log{margin-top:18px;background:#1f2328;color:#d1d5db;border-radius:14px;padding:12px 14px;font:12px Consolas,monospace;height:140px;overflow:auto;white-space:pre-wrap}.ok{color:#4ade80}.er{color:#f87171}' +
    'main{container-type:inline-size}@container (max-width:860px){.kpis{grid-template-columns:repeat(2,1fr)}.grid{grid-template-columns:1fr}.hero{flex-direction:column;align-items:stretch}.zona-res{grid-template-columns:repeat(3,1fr)}}' +
    '.ultimo{display:none;margin-top:12px}.ultimo.on{display:flex;gap:10px;align-items:center}' +
    '.eq{display:grid;grid-template-columns:1.25fr 1fr;gap:18px}.eq .card{border-radius:16px;padding:20px}.eq h4{font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:#6b7280;margin:18px 0 9px;display:flex;align-items:center;gap:8px}.eq h4:first-child{margin-top:0}.eq h4 .n{background:#EE4D2D;color:#fff;border-radius:50%;width:20px;height:20px;display:grid;place-items:center;font-size:11px}' +
    '.tipos{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:8px}.tipo{border:1.5px solid #e5e7eb;background:#fff;border-radius:12px;padding:12px 10px;cursor:pointer;text-align:left;transition:.15s}.tipo:hover{border-color:#f5a38f;background:#fff8f6}.tipo b{display:block;font-size:20px;margin-bottom:4px}.tipo span{font-size:12.5px;font-weight:600;color:#1f2328}.tipo.on{border-color:#EE4D2D;background:#fff1ed;box-shadow:0 0 0 3px rgba(238,77,45,.12)}.tipo.on span{color:#EE4D2D}' +
    '.mais{border:1.5px dashed #d1d5db;color:#6b7280;background:none}.mais span{color:#6b7280}' +
    '.tams{display:flex;flex-wrap:wrap;gap:8px}.tam{border:1.5px solid #e5e7eb;background:#fff;border-radius:12px;padding:10px 14px;cursor:pointer;display:flex;align-items:center;gap:10px;font-weight:600;font-size:13px}.tam i{display:block;border:2px solid #9ca3af;border-radius:3px;background:#f9fafb}.tam.on{border-color:#EE4D2D;background:#fff1ed;color:#EE4D2D}.tam.on i{border-color:#EE4D2D;background:#ffe3dc}' +
    '.ids{height:120px;font-size:14px;border-radius:12px;border:1.5px solid #e5e7eb;padding:12px}.ids:focus,.stp input:focus{outline:none;border-color:#EE4D2D}.idc{font-size:12px;color:#6b7280;margin-top:6px}' +
    '.linha{display:flex;gap:14px;align-items:flex-end;margin-top:4px}.stp{display:flex;border:1.5px solid #e5e7eb;border-radius:12px;overflow:hidden;background:#fff}.stp button{border:0;background:#f4f5f7;width:40px;font-size:18px;cursor:pointer}.stp input{width:64px;border:0;text-align:center;font-size:16px;font-weight:700;padding:10px 0}.stp button{padding:10px 0}' +
    '.imp{flex:1;background:linear-gradient(120deg,#EE4D2D,#ff7a45);color:#fff;border:0;border-radius:12px;padding:14px;font-size:16px;font-weight:700;cursor:pointer;box-shadow:0 8px 22px rgba(238,77,45,.28)}.imp:disabled{opacity:.6;cursor:default}' +
    '.est{margin-top:12px;border-radius:10px;padding:10px 12px;font-size:13px;display:none}.est.on{display:block}.est.ok{background:#ecfdf3;color:#067647}.est.er{background:#fef3f2;color:#b42318}.est.vai{background:#f4f5f7;color:#374151}' +
    '.prev{height:230px;border-radius:12px;background:repeating-conic-gradient(#f3f4f6 0 25%,#fff 0 50%) 0 0/16px 16px;border:1px solid #e5e7eb;display:grid;place-items:center;color:#9ca3af;font-size:13px;overflow:hidden}.prev iframe{width:100%;height:100%;border:0;background:#fff}' +
    '.hist{margin-top:14px;max-height:260px;overflow:auto}.hi{display:flex;align-items:center;gap:8px;padding:9px 10px;border-radius:10px;font-size:13px}.hi:nth-child(odd){background:#fafafa}.hi .t{flex:1;min-width:0}.hi .t b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hi .t small{color:#6b7280}.hi button{border:0;background:#eef0f3;border-radius:8px;padding:6px 9px;cursor:pointer;font-size:12px}.hi button:hover{background:#fde3dc}' +
    '@container (max-width:860px){.eq{grid-template-columns:1fr}}' +
    '.tb{width:100%;border-collapse:collapse;font-size:13px}.tb th{text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:#6b7280;padding:8px;border-bottom:1px solid #e5e7eb;position:sticky;top:0;background:#fff}.tb td{padding:8px;border-bottom:1px solid #f1f2f4}.tb td.n{text-align:right;font-weight:700;font-variant-numeric:tabular-nums}.tb tr.er td{color:#b42318}.tbw{max-height:340px;overflow:auto;margin-top:6px}' +
    '.campo{width:100%;box-sizing:border-box;border:1.5px solid #e5e7eb;border-radius:12px;padding:11px 12px;font-size:14px;background:#fff}.campo:focus{outline:none;border-color:#EE4D2D}.prl{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:10px}.prl select,.prl input{border:1.5px solid #e5e7eb;border-radius:10px;padding:9px 10px;font-size:13px;background:#fff}.imp.off{background:#1f2328;box-shadow:none}.dica{font-size:12px;color:#6b7280;line-height:1.55;margin-top:12px}' +
    '*{font-family:"Inter","Segoe UI Variable Text","Segoe UI",Roboto,system-ui,Arial,sans-serif}' +
    '.app{background:radial-gradient(900px 420px at 100% -10%,rgba(238,77,45,.07),transparent 60%),#f6f7fb;color:#111827}' +
    '.app.janela{border-radius:16px;border:1px solid rgba(255,255,255,.08);box-shadow:0 30px 80px rgba(0,0,0,.45)}' +
    '.barra-t{background:linear-gradient(90deg,#101217,#171a21);border-bottom:1px solid rgba(255,255,255,.05)}' +
    '.barra-t b{letter-spacing:.01em}.barra-t b small{background:rgba(255,255,255,.08);color:#c9ced6;border-radius:999px;padding:2px 8px;font-size:11px}' +
    '.wb{border-radius:9px;transition:background .15s,color .15s}' +
    'aside{width:244px;background:linear-gradient(180deg,#14161c 0%,#191c24 100%);border-right:1px solid rgba(255,255,255,.04);padding:20px 14px;gap:2px}' +
    '.logo{padding:4px 8px 22px;font-size:15px;letter-spacing:.01em}.logo span{width:40px;height:40px;border-radius:13px;background:linear-gradient(135deg,#EE4D2D,#ff8a50);box-shadow:0 8px 22px rgba(238,77,45,.45);font-size:19px}' +
    '.logo small{color:#8d95a1;margin-top:2px}' +
    '.sec{font-size:10.5px;letter-spacing:.12em;color:#6b7380;padding:14px 12px 8px;font-weight:600}' +
    '.mi{position:relative;padding:10px 12px;border-radius:12px;color:#c3c9d2;font-size:13.5px;transition:background .15s,color .15s,transform .15s}' +
    '.mi:hover{background:rgba(255,255,255,.06);color:#fff;transform:translateX(2px)}' +
    '.mi.on{background:linear-gradient(90deg,#EE4D2D,#ff7a45);color:#fff;box-shadow:0 8px 20px rgba(238,77,45,.35);transform:none}' +
    '.mi.on::before{content:"";position:absolute;left:-14px;top:8px;bottom:8px;width:4px;border-radius:0 4px 4px 0;background:#ff8a50}' +
    '.rod{color:#6b7380;border-top:1px solid rgba(255,255,255,.06);padding:14px 8px 4px;line-height:1.5}' +
    '.voltar{background:rgba(255,255,255,.07);border-radius:11px;transition:background .15s}.voltar:hover{background:rgba(255,255,255,.12)}' +
    '.trancar{margin-top:6px;background:none;border:1px solid rgba(255,255,255,.1);color:#c3c9d2;border-radius:11px;padding:9px;cursor:pointer;width:100%;font-weight:600;font-size:12.5px}.trancar:hover{border-color:#EE4D2D;color:#fff}' +
    'main{padding:30px 40px 40px}' +
    'main::-webkit-scrollbar{width:10px}main::-webkit-scrollbar-thumb{background:#d6d9e0;border-radius:10px;border:3px solid #f6f7fb}' +
    'h1{font-size:26px;font-weight:750;letter-spacing:-.02em;color:#0f172a}.sub{color:#6b7280;font-size:14px;max-width:880px;line-height:1.55}' +
    '.view.on{animation:entra .28s ease}@keyframes entra{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}' +
    '.card,.eq .card{background:#fff;border:1px solid rgba(15,23,42,.06);border-radius:18px;box-shadow:0 1px 2px rgba(16,24,40,.04),0 10px 30px rgba(16,24,40,.06)}' +
    '.card h3{font-size:14.5px;font-weight:700;color:#0f172a}' +
    '.k{background:#fff;border:1px solid rgba(15,23,42,.06);border-radius:16px;box-shadow:0 1px 2px rgba(16,24,40,.04),0 8px 22px rgba(16,24,40,.05);position:relative;overflow:hidden}' +
    '.k::after{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:transparent}.k.d::after{background:linear-gradient(180deg,#EE4D2D,#ff8a50)}' +
    '.k b{font-size:27px;font-weight:750;letter-spacing:-.02em;color:#0f172a}.k.d b{color:#EE4D2D}.k span{font-size:12px;color:#6b7280}' +
    '.hero{border-radius:22px;background:radial-gradient(500px 200px at 85% 0%,rgba(255,255,255,.22),transparent 60%),linear-gradient(120deg,#e8431f,#ff7a45);box-shadow:0 18px 40px rgba(238,77,45,.28)}' +
    '.go{border-radius:14px;transition:transform .15s,box-shadow .15s}.go:hover:not(:disabled){transform:translateY(-1px);box-shadow:0 10px 24px rgba(0,0,0,.18)}' +
    '.btn{border-radius:11px;background:#f1f3f6;transition:background .15s,transform .15s}.btn:hover{background:#e6e9ee;transform:translateY(-1px)}.btn.l{background:linear-gradient(120deg,#EE4D2D,#ff7a45);box-shadow:0 6px 16px rgba(238,77,45,.25)}' +
    '.imp{border-radius:14px;transition:transform .15s,box-shadow .15s}.imp:hover:not(:disabled){transform:translateY(-1px);box-shadow:0 12px 26px rgba(238,77,45,.35)}' +
    '.drop{border-radius:16px;border-color:#dfe3ea;background:#fbfcfd;transition:.15s}.drop:hover{border-color:#f5a38f;background:#fff8f6}' +
    '.campo,.prl select,.prl input,textarea,.ids{border-radius:12px;border-color:#e3e6ec;transition:border-color .15s,box-shadow .15s}' +
    '.campo:focus,.prl select:focus,.prl input:focus,textarea:focus,.ids:focus{outline:none;border-color:#EE4D2D;box-shadow:0 0 0 4px rgba(238,77,45,.12)}' +
    '.tipo,.tam{border-radius:14px}.chip{border-radius:999px}' +
    '.tb th{background:#fafbfc}.tb tr:hover td{background:#fafbfc}' +
    '.log{border-radius:16px;background:#12151b}' +
    '.pilula{border-radius:999px;border-left:0;background:linear-gradient(120deg,#16191f,#232733);box-shadow:0 10px 30px rgba(0,0,0,.35),inset 0 0 0 1px rgba(255,255,255,.06);padding:11px 18px}' +
    '.pilula::before{content:"";width:9px;height:9px;border-radius:50%;background:#EE4D2D;box-shadow:0 0 0 4px rgba(238,77,45,.25)}' +
    '.lock{position:absolute;inset:38px 0 0 0;z-index:20;display:none;place-items:center;background:radial-gradient(900px 500px at 15% 0%,rgba(238,77,45,.28),transparent 60%),radial-gradient(700px 420px at 100% 100%,rgba(255,138,80,.18),transparent 60%),#0e1015}' +
    '.lock.on{display:grid}' +
    '.lkbox{width:min(390px,90%);background:rgba(255,255,255,.06);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.12);border-radius:24px;padding:34px 30px 28px;color:#fff;text-align:center;box-shadow:0 30px 90px rgba(0,0,0,.5)}' +
    '.lkbox .ico{width:66px;height:66px;border-radius:20px;margin:0 auto 16px;display:grid;place-items:center;font-size:30px;background:linear-gradient(135deg,#EE4D2D,#ff8a50);box-shadow:0 14px 34px rgba(238,77,45,.5)}' +
    '.lkbox h2{font-size:21px;font-weight:750;letter-spacing:-.01em;margin-bottom:6px}.lkbox p{color:#aab1bc;font-size:13px;margin-bottom:22px;line-height:1.5}' +
    '.lkbox input{width:100%;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);border-radius:14px;padding:14px 16px;color:#fff;font-size:15px;letter-spacing:.04em;transition:border-color .15s,box-shadow .15s}' +
    '.lkbox input::placeholder{color:#7d8591;letter-spacing:0}.lkbox input:focus{outline:none;border-color:#ff7a45;box-shadow:0 0 0 4px rgba(238,77,45,.25)}' +
    '.lkbox button{margin-top:12px;width:100%;border:0;border-radius:14px;padding:14px;font-size:15px;font-weight:700;color:#fff;cursor:pointer;background:linear-gradient(120deg,#EE4D2D,#ff7a45);box-shadow:0 12px 28px rgba(238,77,45,.4);transition:transform .15s}.lkbox button:hover{transform:translateY(-1px)}' +
    '.lkerr{min-height:18px;margin-top:10px;font-size:12.5px;color:#ff8a80}.lkbox small{display:block;color:#6f7782;font-size:11.5px;margin-top:10px}' +
    '.lkbox.shake{animation:shake .4s}@keyframes shake{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}' +
    ':host{--lar:#EE4D2D;--lar2:#FF6A3D;--graf:#171923;--fundo:#F5F6F8;--txt:#101828;--suave:#667085;--borda:#E7E9EE}' +
    '*{font-family:"Inter","Segoe UI Variable Text","Segoe UI",Roboto,Arial,sans-serif}' +
    '.app{background:var(--fundo)}' +
    '.barra-t{background:#101218}' +
    'aside{width:236px;padding:0;background:var(--graf);border-right:0;position:relative;overflow:hidden;gap:0}' +
    '.app.janela aside{width:210px}' +
    '.sb-top{background:linear-gradient(160deg,#EE4D2D 0%,#FF6A3D 100%);padding:18px 16px 26px;display:flex;flex-direction:column;align-items:center;gap:6px;border-radius:0 0 26px 0;position:relative}' +
    '.sb-top::after{content:"";position:absolute;right:-30px;bottom:-30px;width:90px;height:90px;border-radius:50%;background:rgba(255,255,255,.1)}' +
    '.sb-logo{width:58px;height:auto;filter:drop-shadow(0 4px 8px rgba(120,30,0,.25))}' +
    '.sb-nome{color:#fff;font-weight:800;font-size:15px;text-align:center;line-height:1.2}' +
    '.sb-nome small{display:block;font-weight:500;font-size:11px;opacity:.9;margin-top:2px}' +
    '.sb-nav{flex:1;overflow:auto;padding:10px 12px}' +
    '.sb-nav::-webkit-scrollbar{width:6px}.sb-nav::-webkit-scrollbar-thumb{background:#2b2f3b;border-radius:6px}' +
    '.sec{font-size:10.5px;letter-spacing:.12em;color:#7c8394;padding:14px 10px 6px;font-weight:700;text-transform:uppercase}' +
    '.mi{display:flex;gap:11px;align-items:center;padding:9px 12px;border-radius:10px;color:#c8ccd6;font-size:13.5px;font-weight:500;transition:background .15s,color .15s}' +
    '.mi svg{width:18px;height:18px;flex:none;opacity:.9}' +
    '.mi:hover{background:rgba(255,255,255,.06);color:#fff;transform:none}' +
    '.mi.on{background:linear-gradient(90deg,#EE4D2D,#FF6A3D);color:#fff;font-weight:700;box-shadow:0 6px 16px rgba(238,77,45,.35)}' +
    '.mi.on::before{display:none}' +
    '.mi .tag-n{margin-left:auto;font-size:10px;background:rgba(255,255,255,.14);border-radius:999px;padding:1px 7px}' +
    '.rod{margin:0;padding:12px 14px 14px;border-top:1px solid rgba(255,255,255,.06);color:#8a91a1;font-size:11px}' +
    '.rod-v{background:rgba(255,255,255,.05);border-radius:9px;padding:8px 10px;text-align:center;line-height:1.4;margin-bottom:8px}' +
    '.voltar,.trancar{border-radius:10px}' +
    'main{padding:0 28px 84px;position:relative}' +
    '.topo{position:sticky;top:0;z-index:6;display:flex;align-items:center;gap:16px;padding:16px 0 14px;margin-bottom:6px;background:linear-gradient(var(--fundo) 80%,rgba(245,246,248,0))}' +
    '.topo-t{border-left:4px solid var(--lar);padding-left:12px}' +
    '.topo-t b{display:block;font-size:20px;font-weight:800;color:var(--txt);letter-spacing:-.01em}' +
    '.topo-t span{font-size:12.5px;color:var(--suave)}' +
    '.topo-d{margin-left:auto;display:flex;align-items:center;gap:10px}' +
    '.st-on{display:flex;align-items:center;gap:7px;background:#fff;border:1px solid var(--borda);border-radius:999px;padding:6px 12px;font-size:12px;color:var(--suave)}' +
    '.st-on i{width:8px;height:8px;border-radius:50%;background:#98A2B3}' +
    '.st-on.ok i{background:#12B76A;box-shadow:0 0 0 3px rgba(18,183,106,.18);animation:pulsaV 2s infinite}.st-on.ok b{color:#067647}' +
    '.st-on.er i{background:#F04438}.st-on.er b{color:#B42318}' +
    '@keyframes pulsaV{50%{box-shadow:0 0 0 6px rgba(18,183,106,0)}}' +
    '.chip-v{font-size:11.5px;font-weight:700;color:var(--suave);background:#fff;border:1px solid var(--borda);border-radius:999px;padding:6px 10px}' +
    '.avt{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#1f2433,#3a4152);color:#fff;font-weight:800;font-size:13px;display:grid;place-items:center;letter-spacing:.02em}' +
    '.vh{display:flex;align-items:center;gap:14px;margin:6px 0 18px}' +
    '.vh-ico{width:46px;height:46px;border-radius:14px;background:#FFF1EC;color:var(--lar);display:grid;place-items:center;flex:none}' +
    '.vh-ico svg{width:26px;height:26px}' +
    '.vh h1{font-size:23px;margin:0 0 2px;font-weight:800;letter-spacing:-.02em}' +
    '.vh .sub{margin:0;font-size:13.5px}' +
    '.hero{position:relative;overflow:hidden;border-radius:18px;padding:22px 26px;background:linear-gradient(110deg,#EE4D2D 0%,#FF6A3D 100%);box-shadow:0 12px 30px rgba(238,77,45,.25)}' +
    '.hero::after{content:"";position:absolute;right:210px;top:50%;width:120px;height:126px;margin-top:-58px;opacity:.16;pointer-events:none;background:no-repeat center/contain url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 80 84\'%3E%3Cpath d=\'M26 26c0-9 6-16 14-16s14 7 14 16\' fill=\'none\' stroke=\'%23fff\' stroke-width=\'6\' stroke-linecap=\'round\'/%3E%3Cpath d=\'M10 26h60l-5 50a6 6 0 0 1-6 5H21a6 6 0 0 1-6-5Z\' fill=\'%23fff\'/%3E%3C/svg%3E");transform:rotate(-8deg)}' +
    '.hero .txt{position:relative;z-index:1}.hero .go{position:relative;z-index:1}' +
    '.hero h2{font-size:18px;font-weight:800}' +
    '.go{border-radius:12px;padding:14px 24px;font-size:15px;display:flex;align-items:center;gap:8px}' +
    '.kpis{gap:14px}' +
    '.k{border-radius:14px;padding:16px 18px;display:flex;align-items:center;gap:14px;border:1px solid var(--borda);box-shadow:0 1px 2px rgba(16,24,40,.04)}' +
    '.k::after{display:none}' +
    '.k b{font-size:24px}' +
    '.k .k-ico{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;background:#FFF1EC;color:var(--lar);flex:none}' +
    '.k .k-ico svg{width:22px;height:22px}' +
    '.k .k-t{display:flex;flex-direction:column}' +
    '.card,.eq .card{border-radius:14px;border:1px solid var(--borda);box-shadow:0 1px 2px rgba(16,24,40,.04)}' +
    '.card h3{font-size:14.5px}' +
    '.tit-sec{font-size:15px;font-weight:800;color:var(--txt);margin:22px 0 10px}' +
    '.autos{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px}' +
    '.auto{background:#fff;border:1px solid var(--borda);border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px;transition:transform .15s,box-shadow .15s,border-color .15s;cursor:pointer}' +
    '.auto:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(16,24,40,.08);border-color:#F7B39E}' +
    '.auto .a-top{display:flex;align-items:center;gap:10px}' +
    '.auto .a-ico{width:38px;height:38px;border-radius:11px;background:#FFF1EC;color:var(--lar);display:grid;place-items:center}' +
    '.auto .a-ico svg{width:21px;height:21px}' +
    '.auto b{font-size:14px;color:var(--txt)}' +
    '.auto small{display:block;font-size:10.5px;color:var(--suave);text-transform:uppercase;letter-spacing:.06em;font-weight:700}' +
    '.auto p{font-size:12.5px;color:var(--suave);line-height:1.45;flex:1}' +
    '.auto .a-pe{display:flex;align-items:center;justify-content:space-between}' +
    '.badge{font-size:11px;font-weight:700;border-radius:999px;padding:3px 9px;white-space:nowrap}' +
    '.badge.ok{background:#ECFDF3;color:#067647}.badge.av{background:#FFFAEB;color:#B54708}.badge.er{background:#FEF3F2;color:#B42318}.badge.in{background:#F2F4F7;color:#475467}' +
    '.auto .a-go{border:0;background:var(--lar);color:#fff;font-weight:700;font-size:12px;border-radius:9px;padding:7px 12px;cursor:pointer}' +
    '.stl{display:flex;align-items:center;gap:10px;padding:9px 4px;border-bottom:1px solid #F2F4F7;font-size:13px}' +
    '.stl:last-child{border-bottom:0}' +
    '.stl i{width:9px;height:9px;border-radius:50%;flex:none}' +
    '.stl i.ok{background:#12B76A}.stl i.of{background:#D0D5DD}.stl i.er{background:#F04438}' +
    '.stl span{flex:1}.stl small{color:var(--suave)}' +
    '.rec{display:flex;gap:10px;padding:8px 4px;border-bottom:1px solid #F2F4F7;font-size:12.5px;align-items:flex-start}' +
    '.rec:last-child{border-bottom:0}' +
    '.rec time{color:var(--suave);font-variant-numeric:tabular-nums;flex:none;width:44px}' +
    '.rec .rm{flex:1;min-width:0}.rec .rm b{display:block;font-size:11px;color:var(--suave);font-weight:700}' +
    '.ajuda{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:14px}' +
    '.aj{background:#fff;border:1px solid var(--borda);border-radius:14px;padding:16px 18px}' +
    '.aj h4{display:flex;align-items:center;gap:8px;font-size:14px;margin-bottom:10px;color:var(--txt)}' +
    '.aj h4 svg{width:20px;height:20px;color:var(--lar)}' +
    '.aj ol{margin:0;padding-left:18px;font-size:13px;color:#344054;line-height:1.65}' +
    '.log{display:none!important}' +
    '.ca{position:fixed;z-index:8;bottom:0;background:#fff;border:1px solid var(--borda);border-bottom:0;border-radius:14px 14px 0 0;box-shadow:0 -8px 24px rgba(16,24,40,.08)}' +
    '.ca-bar{display:flex;align-items:center;gap:10px;padding:10px 14px;font-size:13px;cursor:pointer}' +
    '.ca-bar b{white-space:nowrap}' +
    '.ca-dot{width:9px;height:9px;border-radius:50%;background:#98A2B3;flex:none}' +
    '.ca-dot.ok{background:#12B76A}.ca-dot.er{background:#F04438}.ca-dot.av{background:#F79009}.ca-dot.in{background:#2E90FA}' +
    '.ca-ult{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--suave)}' +
    '.ca-cont{display:flex;gap:6px}' +
    '.ca-b{border:1px solid var(--borda);background:#fff;border-radius:8px;padding:5px 10px;font-size:12px;font-weight:600;cursor:pointer;color:#344054}' +
    '.ca-b:hover{border-color:var(--lar);color:var(--lar)}' +
    '.ca-lista{display:none;max-height:260px;overflow:auto;border-top:1px solid var(--borda)}' +
    '.ca.aberta .ca-lista{display:block}' +
    '.ca-lista td{font-size:12.5px;vertical-align:top}' +
    '.ca-lista td.h{color:var(--suave);font-variant-numeric:tabular-nums}' +
    '.ca-lista td.a{font-weight:600;color:#344054}' +
    '.sb-top{padding:14px 14px 18px!important}.sb-logo{width:50px!important}.sb-nome{font-size:14px}.sec{padding:10px 10px 4px}.mi{padding:7px 10px}.rod{padding:8px 14px 10px}.rod-v{margin-bottom:6px;padding:6px}.voltar,.trancar{padding:8px!important}' +
    '.app{background:radial-gradient(520px 260px at 96% -4%,rgba(238,77,45,.16),transparent 70%),radial-gradient(380px 220px at 72% 0%,rgba(255,106,61,.10),transparent 70%),var(--fundo)}' +
    'aside::after{content:"";position:absolute;left:-70px;bottom:-90px;width:260px;height:200px;border-radius:50%;background:radial-gradient(circle at 60% 40%,#FF6A3D,#EE4D2D);opacity:.9;pointer-events:none;z-index:0}' +
    'aside::before{content:"";position:absolute;left:-40px;bottom:-40px;width:150px;height:110px;border-radius:50%;background:rgba(255,255,255,.08);pointer-events:none;z-index:1}' +
    '.sb-nav,.rod{position:relative;z-index:2}' +
    '.rod{border-top:0}' +
    '.rod-v{background:rgba(23,25,35,.75)}' +
    '.voltar,.trancar{background:rgba(23,25,35,.8)!important;border:1px solid rgba(255,255,255,.08)!important}' +
    '.sb-top{padding:20px 16px 28px;border-radius:0 0 40px 0}' +
    '.sb-logo{width:68px}' +
    '.mi{padding:8px 10px;gap:12px}' +
    '.mi .mi-ic{width:26px;height:26px;border-radius:8px;display:grid;place-items:center;flex:none;background:linear-gradient(135deg,#FF7A45,#EE4D2D);color:#fff;box-shadow:0 3px 8px rgba(238,77,45,.3)}' +
    '.mi .mi-ic svg{width:15px;height:15px;opacity:1}' +
    '.mi.on{background:linear-gradient(90deg,#EE4D2D,#FF6A3D)}' +
    '.mi.on .mi-ic{background:#fff;color:#EE4D2D;box-shadow:none}' +
    '.vh-ico{width:44px;height:52px;background:transparent;color:var(--lar)}' +
    '.vh-ico svg{width:38px;height:38px;stroke-width:2.3}' +
    '.vh h1{font-size:26px}' +
    '.hero{display:flex;align-items:center;gap:20px;padding:24px 28px}' +
    '.hero::after{display:none}' +
    '.hero .h-ico{width:54px;height:54px;flex:none;display:grid;place-items:center;color:#fff;position:relative;z-index:1}' +
    '.hero .h-ico svg{width:46px;height:46px;stroke-width:2.4}' +
    '.hero .h-bag{position:absolute;right:230px;top:50%;width:120px;margin-top:-62px;opacity:.22;transform:rotate(-8deg);pointer-events:none;filter:grayscale(1) brightness(3)}' +
    '.go{background:#fff;color:#171923}' +
    '.go::first-letter{color:var(--lar)}' +
    '.k{padding:18px 18px}' +
    '.k .k-ico{width:52px;height:52px;border-radius:14px;color:#fff;background:linear-gradient(135deg,#FF8A4C,#EE4D2D);box-shadow:0 6px 14px rgba(238,77,45,.28)}' +
    '.k .k-ico svg{width:26px;height:26px;stroke-width:2.4}' +
    '.k .k-ico.ci-grafico,.k .k-ico.ci-lista{background:linear-gradient(135deg,#FF8A4C,#EE4D2D)}.k .k-ico.ci-lista{background:linear-gradient(135deg,#FDB022,#F79009);box-shadow:0 6px 14px rgba(247,144,9,.28)}' +
    '.k .k-ico.ci-ok{background:linear-gradient(135deg,#32D583,#12B76A);box-shadow:0 6px 14px rgba(18,183,106,.28)}' +
    '.k .k-ico.ci-erro{background:linear-gradient(135deg,#F97066,#F04438);box-shadow:0 6px 14px rgba(240,68,56,.28)}' +
    '.ca-on,.ca-cont,.ca-marca,.ca-b,.ca-dot{flex-shrink:0}.ca-cont .badge.ok{background:rgba(18,183,106,.16);color:#6CE9A6}.ca-cont .badge.av{background:rgba(247,144,9,.16);color:#FEC84B}.ca-cont .badge.er{background:rgba(240,68,56,.16);color:#FDA29B}' +
    '.hero .h-bag{opacity:.14}' +
    '.k b{font-size:28px;letter-spacing:-.02em}' +
    '.card h3,.tit-sec{color:#171923}' +
    '.ca{background:#171923;border-color:#171923;border-radius:14px;bottom:12px;box-shadow:0 10px 30px rgba(16,24,40,.25)}' +
    '.ca-bar{color:#E4E7EC}' +
    '.ca-bar b{color:#fff}' +
    '.ca-ult{color:#AEB4C2}' +
    '.ca-dot{width:20px;height:20px;display:grid;place-items:center;background:#475467}' +
    '.ca-dot::after{content:"";width:9px;height:5px;border-left:2px solid #fff;border-bottom:2px solid #fff;transform:rotate(-45deg) translate(1px,-1px)}' +
    '.ca-dot.er::after,.ca-dot.av::after{width:2px;height:8px;border:0;background:#fff;transform:none;border-radius:2px}' +
    '.ca-on{font-size:11.5px;font-weight:700;color:#32D583;background:rgba(18,183,106,.14);border-radius:999px;padding:3px 10px;white-space:nowrap}' +
    '.ca-on::before{content:"● ";}' +
    '.ca-on.of{color:#F97066;background:rgba(240,68,56,.14)}' +
    '.ca-marca{font-size:12px;color:#D0D5DD;white-space:nowrap;display:flex;align-items:center;gap:6px}' +
    '.ca-b{background:transparent;border-color:rgba(255,255,255,.16);color:#E4E7EC}' +
    '.ca-b:hover{border-color:#FF6A3D;color:#fff}' +
    '.ca-lista{background:#fff;border-radius:0 0 14px 14px}' +
    'main{padding-bottom:96px}' +
    '</style>' +
    '<button class="pilula" id="pilula" title="Abrir o painel">' + ICONE + ' ' + NOME + ' <small id="pilSt"></small></button>' +'<div class="app" id="app"><div class="barra-t" id="barraT"><b>' + ICONE + ' ' + NOME + '<small>v' + VERSAO + '</small></b>' +'<button class="wb" id="bMin" title="Minimizar">—</button><button class="wb" id="bMax" title="Modo janela">❐</button><button class="wb x" id="bFec" title="Fechar o painel">✕</button></div>' +'<div class="corpo"><aside>' +
      '<div class="sb-top"><img class="sb-logo" src="' + LOGO_MARCA + '" alt=""><div class="sb-nome">' + NOME + '<small>' + (SUP ? 'Gestão do time de qualidade' : 'Automações do WMS') + '</small></div></div>' +
      '<nav class="sb-nav" id="sbNav"></nav>' +
      '<div class="rod"><div class="rod-v" id="rodV">v' + VERSAO + (temApp ? (String(window[G.app]).indexOf('ext-') === 0 ? ' · extensão conectada' : ' · app conectado') : '') + '</div><button class="voltar" id="fechar">⟵ Minimizar</button><button class="trancar" id="trancar">🔒 Bloquear painel</button></div>' +
    '</aside><main id="mainQ">' +
      '<header class="topo"><div class="topo-t"><b>' + NOME + '</b><span>' + (SUP ? 'Gestão de time de qualidade · BRFPE1' : 'Automações do WMS · BRFPE1') + '</span></div>' +
        '<div class="topo-d"><span class="st-on" id="stOn" title="Situação da conexão com o WMS"><i></i><b id="stOnT">Verificando…</b></span><span class="chip-v">v' + VERSAO + '</span><span class="avt" id="avatar" title="">··</span></div></header>' +
      '<section class="view" id="v-inicio"><h1>Início</h1><p class="sub">Escolha uma automação aqui ou no menu ao lado. Tudo o que rodar aparece na Central de atividades, lá embaixo.</p>' +
        '<div class="hero"><div class="txt"><h2 id="inOla">Olá! 👋</h2><p id="inOlaT">Tudo pronto para começar.</p></div><button class="go" id="inAjuda">❓ Como usar</button></div>' +
        '<div class="kpis" id="inKpis"></div>' +
        '<div class="tit-sec">Central de automações</div><div class="autos" id="inAutos"></div>' +
        '<div class="grid"><div class="card"><h3>⚙️ Automações em segundo plano</h3><div id="inStatus"></div></div><div class="card"><h3>🕘 Atividades recentes</h3><div id="inRecentes"></div></div></div>' +
      '</section>' +
      '<section class="view" id="v-ajuda"><h1>Ajuda</h1><p class="sub">Como usar cada ferramenta, em poucos passos.</p><div class="ajuda" id="ajLista"></div>' +
        '<div class="card" style="margin-top:16px"><h3>ℹ️ Sobre esta versão</h3><div class="dica" style="margin-top:0" id="ajVersao"></div></div></section>' +

      '<section class="view" id="v-cub"><h1>Cubiscan — lotes por rua</h1><p class="sub">Puxa o backlog do Cubiscan, monta a tabela de ruas e junta as ruas vizinhas em lotes de <b id="cubFaixa"></b> SKUs. Tudo numa planilha só.</p>' +
        '<div class="hero"><div class="txt"><h2>📏 Montar lotes do Cubiscan</h2><p id="cubTxt"></p>' +
          '<div class="prog" id="cprog"><div class="barra"><i id="cbarra"></i></div><div class="st" id="cst"></div></div></div>' +
          '<button class="go" id="cgo">📏 Montar lotes</button></div>' +
        '<div class="ultimo" id="cult"><button class="btn l" id="cdenovo">⬇️ Baixar a planilha de novo</button><span id="cultNome" style="color:#6b7280;font-size:13px"></span></div>' +
        '<div class="kpis"><div class="k"><b id="c1">—</b><span>SKUs no backlog</span></div><div class="k"><b id="c2">—</b><span>com posição</span></div><div class="k"><b id="c3">—</b><span>sem posição</span></div><div class="k d"><b id="c4">—</b><span>lotes montados</span></div></div>' +
        '<div class="grid"><div class="card"><h3>📦 Lotes</h3><div id="clotes" style="font-size:13px;color:#6b7280">Os lotes aparecem aqui.</div></div>' +
          '<div class="card"><h3>📂 Ou use o CSV baixado</h3><div class="drop" id="cdrop">Arraste aqui o CSV do Cubiscan (Backlog → Baixar CSV)<br><small>ou clique para escolher</small></div><input type="file" id="carq" accept=".csv" hidden>' +
          '<label>Faixa de SKUs por lote</label><div style="display:flex;gap:8px;align-items:center"><input id="cmin" type="number" style="width:90px;border:1px solid #e5e7eb;border-radius:8px;padding:7px"> até <input id="cmax" type="number" style="width:90px;border:1px solid #e5e7eb;border-radius:8px;padding:7px"></div></div></div>' +
      '</section>' +
      '<section class="view" id="v-rt"><h1>Rack Transfer — ajustar quantidades</h1><p class="sub">Use na tela <b>Rack Transfer → Create</b> do WMS, com a lista de SKUs aberta.</p>' +
        '<div class="hero"><div class="txt"><h2>🔁 Colocar 1 unidade em todos</h2><p>Mostra 200 por página, coloca <b>1</b> em todo <b>Suggested Putaway Qty</b> e, se aparecer <b>“More than Suggested Pick Qty”</b>, remove esses SKUs (pede confirmação antes). Depois é só conferir e clicar em <b>Confirm Task</b>.</p>' +
          '<div class="prog" id="rprog"><div class="barra"><i id="rbarra"></i></div><div class="st" id="rst"></div></div></div>' +
          '<button class="go" id="rgo">🔁 Ajustar tudo</button></div>' +
        '<div class="kpis"><div class="k"><b id="r1">—</b><span>SKUs na lista</span></div><div class="k"><b id="r2">—</b><span>ajustados para 1</span></div><div class="k"><b id="r3">—</b><span>com aviso</span></div><div class="k d"><b id="r4">—</b><span>removidos</span></div></div>' +
        '<label class="ck" style="margin-top:14px"><input type="checkbox" id="rremover" checked> Remover os SKUs com “More than Suggested Pick Qty”</label>' +
      '</section>' +
      '<section class="view" id="v-etq"><h1>Imprimir etiqueta</h1><p class="sub">Pede a etiqueta ao WMS e imprime direto pelo Chrome — funciona mesmo quando o programa de impressão da Shopee trava.</p>' +
        '<div class="eq"><div class="card">' +
          '<h4><span class="n">1</span>O que imprimir</h4><div class="tipos" id="eTipos"></div>' +
          '<h4><span class="n">2</span>Tamanho</h4><div class="tams" id="eTams"></div>' +
          '<h4><span class="n">3</span><span id="eRot">IDs</span></h4><textarea class="ids" id="eIds" placeholder="Cole aqui — um por linha"></textarea><div class="idc" id="eIdc">Nenhum ID</div>' +
          '<div class="linha"><div><h4 style="margin:14px 0 8px">Quantidade de cada</h4><div class="stp"><button id="eMenos">−</button><input id="eQtd" type="number" min="1" value="1"><button id="eMais">+</button></div></div>' +
          '<button class="imp" id="eGo">🖨️ Imprimir</button></div>' +
          '<div class="est" id="eSt"></div></div>' +
        '<div class="card"><h4>Prévia</h4><div class="prev" id="ePrev">A última etiqueta aparece aqui</div>' +
          '<h4>Impressas agora</h4><div class="hist" id="eLista"><div style="color:#9ca3af;font-size:13px">Nenhuma ainda.</div></div>' +
          '<div style="font-size:12px;color:#6b7280;margin-top:12px;line-height:1.5">💡 Na janela de impressão escolha a impressora de etiquetas. Saiu cortada? Em <b>Mais configurações</b>: <b>Escala Padrão</b> e <b>Margens Nenhuma</b>.</div></div></div>' +
      '</section>' +
      '<section class="view" id="v-nw"><h1>Net Weight dos SKUs</h1><p class="sub">Busca no WMS o Net Weight (o mesmo do SKU Info do Inventory Map) de uma lista de SKUs e devolve a planilha preenchida.</p>' +
        '<div class="eq"><div class="card">' +
          '<h4><span class="n">1</span>Planilha com os SKUs</h4><div class="drop" id="nwDrop">Arraste aqui a planilha (.xlsx ou .csv) com a coluna <b>SKU</b><br><small>ou clique para escolher</small></div><input type="file" id="nwArq" accept=".xlsx,.csv" hidden>' +
          '<h4><span class="n">2</span>Ou cole os SKUs</h4><textarea class="ids" id="nwIds" placeholder="Um SKU por linha"></textarea><div class="idc" id="nwIdc">Nenhum SKU</div>' +
          '<div class="linha"><button class="imp" id="nwGo">⚖️ Buscar Net Weight</button></div>' +
          '<div class="prog" id="nwProg" style="margin-top:14px"><div class="barra" style="background:#f1f2f4"><i id="nwBarra" style="background:#EE4D2D"></i></div><div class="st" id="nwSt" style="color:#374151"></div></div>' +
          '<div class="est" id="nwRes"></div></div>' +
        '<div class="card"><h4>Resultado</h4><div class="kpis" style="grid-template-columns:repeat(3,1fr);margin-top:0"><div class="k"><b id="nwK1">0</b><span>SKUs</span></div><div class="k"><b id="nwK2">0</b><span>Com Net Weight</span></div><div class="k d"><b id="nwK3">0</b><span>Sem valor / erro</span></div></div>' +
          '<div class="tbw"><table class="tb"><thead><tr><th>SKU</th><th style="text-align:right">Net Weight (kg)</th></tr></thead><tbody id="nwTb"><tr><td colspan="2" style="color:#9ca3af">Nada ainda.</td></tr></tbody></table></div>' +
          '<button class="btn l" id="nwBaixar" style="margin-top:12px;width:100%;display:none">⬇️ Baixar planilha preenchida</button></div></div>' +
      '</section>' +
      '<section class="view" id="v-ret"><h1>Avaliados Returns (RFB)</h1><p class="sub">Puxa do WMS todas as avaliações de devolução (QC) do período — pela <b>data real da avaliação</b> — com BR, SKU, quantidade, quem avaliou e a decisão. Entrega a planilha nas colunas da base RFB e o resumo por semana.</p>' +
        '<div class="eq"><div class="card">' +
          '<h4><span class="n">1</span>Período</h4>' +
          '<div class="prl"><input type="date" id="retDe"> até <input type="date" id="retAte"></div>' +
          '<div class="prl"><button class="btn" data-ret="sem">Esta semana</button><button class="btn" data-ret="semp">Semana passada</button><button class="btn" data-ret="mes">Este mês</button></div>' +
          '<div class="prl">das <input type="time" id="retHi" value="00:00"> às <input type="time" id="retHf" value="23:59"><button class="btn" data-reth="00:00|23:59">Dia todo</button><button class="btn" data-reth="06:00|15:30">T1</button><button class="btn" data-reth="12:12|21:36">T2</button><button class="btn" data-reth="21:37|06:00">T3</button></div>' +
          '<div class="dica" style="margin-top:6px">O horário vale para cada dia do período. Se o fim for menor que o início (ex.: 22:00 → 05:59), vai até o dia seguinte.</div>' +
          '<h4><span class="n">2</span>Puxar</h4>' +
          '<div class="linha"><button class="imp" id="retGo">↩️ Puxar avaliados Returns</button></div>' +
          '<div class="prl" style="margin-top:10px"><label class="ck"><input type="checkbox" id="retAuto"> 🔄 Automático: puxar <b>hoje</b> nesse horário a cada <input type="number" id="retAutoMin" min="3" max="60" value="10" style="width:56px"> min</label></div>' +
          '<div class="dica" id="retAutoSt">Deixe o WMS aberto. A cada ciclo ele puxa de novo e o botão <b>Copiar só as novas</b> mostra quantas linhas ainda não foram coladas.</div>' +
          '<div class="prog" id="retProg" style="margin-top:14px"><div class="barra" style="background:#f1f2f4"><i id="retBarra" style="background:#EE4D2D"></i></div><div class="st" id="retSt" style="color:#374151"></div></div>' +
          '<div class="kpis"><div class="k"><b id="retK1">—</b><span id="retK1l">Avaliações (QC concluídas)</span></div><div class="k"><b id="retK2">—</b><span>Linhas na base</span></div><div class="k d"><b id="retK3">—</b><span>% Retorno ao estoque</span></div><div class="k"><b id="retK4">—</b><span>Liquidate (salvados + descarte)</span></div></div>' +
          '<div id="retRes" style="display:none;margin-top:16px">' +
          '<h4>📋 Colar na planilha</h4>' +
          '<div class="prl"><button class="imp" id="retCopNovas">📋 Copiar só as novas</button><button class="btn" id="retCopTudo">📋 Copiar tudo</button><button class="btn" id="retMarcar" title="Marca tudo que está na tela como já colado">✔️ Marcar tudo como colado</button></div>' +
          '<div class="prl"><label class="ck"><input type="checkbox" id="retCab"> com cabeçalho</label><label class="ck"><input type="checkbox" id="retExtra"> incluir RI, QC TASK e CONFERIR</label></div>' +
          '<div class="dica" id="retCopSt">Clique em copiar, vá na planilha, clique na primeira linha vazia da coluna DATA e aperte <b>Ctrl+V</b>.</div>' +
          '<div style="max-height:260px;overflow:auto;margin:8px 0 14px" id="retPrev"></div>' +
          '<div style="max-height:260px;overflow:auto" id="retTab"></div><h4 style="margin-top:14px">Por pessoa</h4><div style="max-height:300px;overflow:auto" id="retPess"></div><h4 style="margin-top:14px">Por hora</h4><div style="max-height:260px;overflow:auto" id="retHora"></div><h4 style="margin-top:14px">Avaliadores</h4><div class="chips" id="retAval"></div>' +
          '<div class="prl"><button class="btn" id="retBaixar">⬇️ Baixar .xlsx (com resumos)</button></div></div></div>' +
        '<div class="card"><h4>👥 Pessoal por turno</h4>' +
          '<div class="prl"><label>Separar por turno: <select id="retTurno"><option value="">Todos (sem separar)</option><option>T1</option><option>T2</option><option>T3</option></select></label></div>' +
          '<div class="dica" id="retCfgSt">Carregando a lista de quem é de qual turno…</div>' +
          '<div class="prl"><button class="btn" id="retCfgEdit" style="display:none">✏️ Editar pessoal (só você)</button></div>' +
          '<div id="retCfgEd" style="display:none"><div class="dica">Um e-mail por linha. Se quiser, coloque o nome depois de ponto e vírgula: <b>fulano@shopee.com ; Fulano</b></div>' +
            '<label>T1</label><textarea id="retEdT1" style="min-height:90px"></textarea><label>T2</label><textarea id="retEdT2" style="min-height:90px"></textarea><label>T3</label><textarea id="retEdT3" style="min-height:90px"></textarea>' +
            '<div class="prl"><button class="btn l" id="retCfgSalvar">💾 Salvar</button><button class="btn" id="retCfgCancelar">Cancelar</button></div></div>' +
          '<h4 style="margin-top:18px">Salvados x Descarte (opcional)</h4>' +
          '<div class="drop" id="retDrop">Arraste aqui o <b>RI ORDER REPORT</b> (.xlsx do Report Center)<br><small>ou clique para escolher</small></div><input type="file" id="retArq" accept=".xlsx,.csv,.zip" hidden>' +
          '<div class="dica">A % de avaria só vem nesse relatório (coluna <b>Damage Percentage</b>). Com ele, cada Liquidate vira <b>Descarte</b> (avaria acima de 81%) ou <b>Salvados</b>. Exporte com data de criação desde o dia 1 do mês passado até hoje. Sem ele, os Liquidate saem como “Liquidate (sem %)”.</div>' +
          '<div class="dica">📌 Colunas: DATA (data real, dd/mm/aaaa hh:mm:ss) · ORIGEM · BR · SKU · QUANTIDADE · REP · CONDIÇÃO · HANDOVER · SEMANA (ISO = WEEKNUM(data;21)) · % AVARIA · RI · QC TASK · CONFERIR. % Retorno = linhas Retorno ao estoque ÷ todas as linhas.</div></div></div>' +
      '</section>' +
      '<section class="view" id="v-retme"><h1>Avaliados Returns</h1><p class="sub">Puxa sozinho as <b>suas</b> avaliações de devolução (QC) do dia no WMS. Para ver as de outra pessoa, pesquise pelo e-mail ou login.</p>' +
        '<div class="card">' +
          '<div class="prl"><input id="rmBusca" placeholder="🔍 Pesquisar outra pessoa (e-mail ou login)" style="flex:1;min-width:240px"><button class="imp" id="rmIr" style="flex:0 0 auto;width:auto;padding:10px 22px">Pesquisar</button><button class="btn" id="rmEu">👤 Eu</button><button class="btn" id="rmSou" title="Guarda o e-mail da barra como sendo o seu">💾 Sou eu</button></div>' +
          '<div class="prl">Dia <input type="date" id="rmDia"><button class="btn" data-rmd="0">Hoje</button><button class="btn" data-rmd="1">Ontem</button><label class="ck"><input type="checkbox" id="rmAuto" checked> 🔄 atualizar sozinho a cada 5 min</label></div>' +
          '<div class="dica" id="rmQuem" style="font-size:13px"></div>' +
          '<div class="prog" id="rmProg" style="margin-top:10px"><div class="barra" style="background:#f1f2f4"><i id="rmBarra" style="background:#EE4D2D"></i></div><div class="st" id="rmSt" style="color:#374151"></div></div>' +
          '<div id="rmRes" style="display:none;margin-top:14px">' +
            '<div class="kpis"><div class="k"><b id="rmK1">—</b><span>Avaliações (QC)</span></div><div class="k"><b id="rmK2">—</b><span>Linhas (SKU × decisão)</span></div><div class="k"><b id="rmK3">—</b><span id="rmK3l">Voltou pro estoque</span></div><div class="k d"><b id="rmK4">—</b><span>Salvados / Descarte</span></div></div>' +
            '<h4 style="margin-top:14px">Por hora</h4><div class="tbw" id="rmHora"></div>' +
            '<h4 style="margin-top:14px">📋 Colar na planilha</h4>' +
            '<div class="prl"><button class="imp" id="rmCopNovas" style="flex:0 0 auto;width:auto;padding:10px 20px">📋 Copiar só as novas</button><button class="btn" id="rmCopTudo">📋 Copiar tudo</button><label class="ck"><input type="checkbox" id="rmCab"> com cabeçalho</label></div>' +
            '<div class="dica" id="rmCopSt">Clique em copiar, vá na planilha, clique na primeira linha vazia da coluna DATA e aperte <b>Ctrl+V</b>.</div>' +
            '<div class="tbw" id="rmPrev" style="max-height:320px;margin-top:8px"></div>' +
          '</div>' +
        '</div>' +
      '</section>' +
      '<section class="view" id="v-aloc"><h1>Alocação do meu pessoal</h1><p class="sub">Onde cada pessoa da sua lista está agora no WMS (Staff Allocation), quem está em idle, em break ou já deu scan out — e o idle calculado de cada um no turno.</p>' +
        '<div class="eq"><div class="card">' +
          '<h4><span class="n">1</span>Tempo real</h4>' +
          '<div class="prl"><button class="imp" id="alTR">▶️ Ativar tempo real</button> a cada <input type="number" id="alSeg" min="20" max="600" value="60" style="width:70px"> s <button class="btn" id="alAgora">🔄 Atualizar agora</button></div>' +
          '<div class="dica" id="alTRSt">Tempo real desligado.</div>' +
          '<div class="kpis"><div class="k"><b id="alK1">—</b><span>🟢 Trabalhando</span></div><div class="k d"><b id="alK2">—</b><span>🟡 Idle agora</span></div><div class="k"><b id="alK3">—</b><span>☕ Break</span></div><div class="k"><b id="alK4">—</b><span>⚫ Fora / scan out</span></div></div>' +
          '<div class="tbw" id="alTab" style="max-height:440px"></div>' +
          '<h4><span class="n">2</span>Idle calculado (só de quem fez Returns)</h4>' +
          '<div class="prl"><input type="date" id="alDe"> até <input type="date" id="alAte"><button class="btn" data-ald="0">Hoje</button><button class="btn" data-ald="1">Ontem</button><button class="btn" data-ald="7">Últimos 7 dias</button><button class="btn" data-ald="sem">Esta semana</button></div>' +
          '<div class="prl">todo dia das <input type="time" id="alHi" value="06:00"> às <input type="time" id="alHf" value="15:30"></div>' +
          '<div class="prl"><button class="btn" data-alh="06:00|15:30">T1</button><button class="btn" data-alh="12:12|21:36">T2</button><button class="btn" data-alh="21:37|06:00">T3</button><button class="btn" data-alh="00:00|23:59">Dia todo</button></div>' +
          '<div class="prl">Quem entra: <select id="alQuem"><option value="lista">Meu pessoal que fez Returns</option><option value="todos">Todo mundo que fez Returns</option></select></div>' +
          '<div class="prl"><button class="imp" id="alIdle">⏱️ Ver idle calculado</button><button class="btn" id="alXlsx" style="display:none">⬇️ Baixar .xlsx</button></div>' +
          '<div class="prog" id="alProg" style="margin-top:12px"><div class="barra" style="background:#f1f2f4"><i id="alBarra" style="background:#EE4D2D"></i></div><div class="st" id="alIdleSt" style="color:#374151"></div></div>' +
          '<div id="alIdleRes"></div>' +
          '<h4><span class="n">3</span>Relatório para apresentar</h4>' +
          '<div class="prl"><button class="imp" id="alRel" style="background:#1f2328">📊 Relatório de alocação (todo o meu pessoal)</button></div>' +
          '<h4><span class="n">4</span>🚨 Alerta de idle no Qualito</h4>' +
          '<div class="prl"><label class="ck"><input type="checkbox" id="qiOn"> Ligado (funciona junto com o tempo real do item 1)</label> tolerância <input type="number" id="qiTol" min="1" max="60" value="3" style="width:60px"> min</div>' +
          '<div class="prl"><input id="qiUrl" placeholder="https://136-248-106-228.sslip.io/idle" style="flex:1;min-width:260px"></div>' +
          '<div class="prl"><input id="qiTok" type="password" autocomplete="off" placeholder="Token do Qualito" style="flex:1;min-width:200px"><button class="btn l" id="qiSalvar">💾 Salvar</button><button class="btn" id="qiTeste">📨 Enviar teste (só pra você)</button></div>' +
          '<div class="dica" id="qiSt">Quem da sua lista ficar em IDLE mais que a tolerância é avisado no grupo da qualidade e no privado (uma vez por evento). O token fica guardado só neste navegador.</div>' +
          '<h4><span class="n">5</span>🖼️ Fechamento diário de idle (imagem)</h4>' +
          '<div class="prl">Dia <input type="date" id="irDia"><button class="btn" id="irVer">🖼️ Gerar e baixar a imagem</button><button class="btn l" id="irMandar">📨 Mandar pro grupo agora</button></div>' +
          '<div class="prl"><label class="ck"><input type="checkbox" id="irAuto"> Mandar sozinho todo dia às 00:00 (o fechamento do dia anterior, pelo Qualito)</label></div>' +
          '<div class="dica" id="irSt">Imagem no estilo dashboard com o idle do seu pessoal: idle × meta, idle hora a hora, eventos longos e o mapa de calor por pessoa e hora.</div>' +
          '<h4><span class="n">6</span>📋 Relatório diário da Qualidade (imagem)</h4>' +
          '<div class="prl"><button class="btn" id="qrVer">🖼️ Gerar (00:00 → agora) e baixar</button><button class="btn l" id="qrMandar">📨 Gerar e mandar pro grupo</button></div>' +
          '<div class="prl"><label class="ck"><input type="checkbox" id="qrAuto"> Mandar sozinho às 00:00 o fechamento do dia anterior</label></div>' +
          '<div class="dica" id="qrSt">Idle, Returns avaliados (WMS), backlog de Returns (EOS · LHs com saldo &gt; 0), backlog de Cubagem (Cubiscan BRFPE1) e a tabela por pessoa da sua lista.</div>' +
          '<h4><span class="n">7</span>🗓️ Idle semanal (imagem + planilha de evidência)</h4>' +
          '<div class="prl">Semana <select id="isSem" style="min-width:240px"></select></div>' +
          '<div class="prl"><button class="btn" id="isVer">🖼️ Gerar e baixar</button><button class="btn l" id="isMandar">📨 Gerar e mandar pro grupo</button><button class="btn" id="isXls" style="display:none">⬇️ Planilha com todos os eventos</button></div>' +
          '<div class="prl"><b style="min-width:120px">Só Returns:</b><button class="btn" id="isVerR">🖼️ Gerar e baixar</button><button class="btn l" id="isMandarR">📨 Gerar e mandar pro grupo</button><button class="btn" id="isXlsR" style="display:none">⬇️ Planilha com os eventos</button></div>' +
          '<div class="prl"><label class="ck"><input type="checkbox" id="isAuto"> Mandar sozinho todo domingo 00:00 a semana que fechou (geral)</label><label class="ck"><input type="checkbox" id="isAutoR"> e também a de Returns</label></div>' +
          '<div class="dica" id="isSt">Domingo a sábado (W52 = 20/12 a 26/12). Por pessoa: tempo e % de idle, comparação com a semana anterior, eventos longos, maior idle e de qual atividade caiu em idle. Os dias já fechados ficam guardados, então da segunda vez é rápido. <b>Só Returns</b>: conta cada pessoa só nos dias em que ela fez atividade de Returns, ou seja, qualquer atividade que começa com <b>RI</b>, com a mesma meta de 92%.</div>' +
          '<h4><span class="n">8</span>📊 Base do Looker Studio (Geral e Returns)</h4>' +
          '<div class="prl"><input id="lkUrl" placeholder="Link do app da planilha (https://script.google.com/…/exec)" style="flex:1;min-width:260px"><input id="lkTok" type="password" placeholder="Chave da planilha" style="width:170px"></div>' +
          '<div class="prl"><input id="lkDash" placeholder="Link do dashboard (página do idle)" style="flex:1;min-width:260px"><button class="btn" id="lkAbrir">🔗 Abrir dashboard</button><button class="btn" id="anAbrir">📊 Abrir Análise da Qualidade</button></div>' +
          '<div class="prl"><button class="btn l" id="lkEnviar">⬆️ Atualizar agora (últimas 4 semanas)</button><button class="btn" id="anEnviarB">📊 Atualizar Análise (cubagem e Returns)</button><label class="ck"><input type="checkbox" id="lkAuto"> Atualizar sozinho a cada 1 hora (idle e Análise)</label></div>' +
          '<div class="dica" id="lkSt">O painel joga na planilha uma linha por pessoa por dia, cada evento de idle e o resumo da semana (Geral e Returns). O Looker lê a planilha: escolhe a semana e vê os dias dela.</div>' +
          '<div class="dica" style="margin-top:6px">Usa o mesmo período e horário do item 2, com <b>todo</b> o pessoal da lista (não só Returns). Baixa uma planilha pronta pra apresentar: <b>Dashboard</b> com indicadores e 4 gráficos, Por pessoa, Por dia, Atividades (em que cada um passou o tempo) e Detalhe com scan in / scan out.</div>' +
          '<div class="dica">Idle calculado = tempo em IDLE ÷ (tempo no CD − break), contando <b>só as pessoas nos dias em que fizeram avaliação de Returns (QC)</b> dentro do horário. Meta: idle até 8% (aproveitamento ≥ 92%). Scan in / scan out e alocação vêm do Staff Tracking do WMS.</div>' +
        '</div>' +
        '<div class="card"><h4>👥 Meu pessoal</h4>' +
          '<div class="dica" id="alPessSt" style="margin-top:0"></div>' +
          '<div id="alEdArea" style="display:none"><div class="dica">Um e-mail por linha. Nome opcional depois de ponto e vírgula: <b>fulano@shopee.com ; Fulano</b></div>' +
            '<textarea id="alLista" style="min-height:240px"></textarea>' +
            '<div class="prl"><button class="btn l" id="alSalvar">💾 Salvar lista</button><button class="btn" id="alPuxRet" title="Usa o dia e o horário do item 2">↩️ Puxar quem fez Returns</button></div>' +
            '<div class="dica" id="alEdSt"></div></div>' +
          '<div class="dica" id="alSoDono" style="display:none">Só o dono do painel pode mudar essa lista.</div>' +
          '<div class="chips" id="alChips" style="margin-top:12px"></div>' +
          '<h4 style="margin-top:20px">🤝 Coleta do time</h4>' +
          '<div class="dica" id="ctSt" style="margin-top:0">Quem estiver com o Qualidade Sup aberto ajuda a coletar: alertas de idle, fechamento das 00:00 e produtividade. Assim não depende de um notebook só.</div>' +
          '<div class="prl"><input id="ctChave" type="password" autocomplete="off" placeholder="Chave do time (peça pro Daniel)" style="flex:1;min-width:180px"><button class="btn l" id="ctConectar">🔗 Conectar</button></div>' +
          '<div class="prl"><label class="ck"><input type="checkbox" id="ctOn"> Este painel ajuda a coletar</label><button class="btn" id="ctAtualizar">🔄 Puxar configuração</button></div>' +
          '<div id="ctDono" style="display:none;margin-top:6px"><div class="prl"><input id="ctAdmin" type="password" autocomplete="off" placeholder="Chave de admin (só você)" style="flex:1;min-width:180px"><button class="btn" id="ctPublicar">📤 Publicar configuração pro time</button></div>' +
            '<div class="dica">Publica a lista do pessoal, a lista de turnos do Returns, a tolerância e o que está ligado (alertas, fechamento, produtividade). Depois de salvar, publica sozinho.</div></div>' +
        '</div></div>' +
      '</section>' +
      '<section class="view" id="v-config"><h1>Configurações</h1><p class="sub">Ficam salvas neste navegador.</p>' +
      '<div class="card" id="cfgTime" style="max-width:560px;margin-top:16px;display:none"><h3>🤝 Coleta automática do time</h3>' +
        '<div class="dica" style="margin-top:0">Coloque a chave do time uma vez. Depois disso este painel coleta sozinho (alertas de idle, relatório das 00:00, produtividade) sempre que o WMS estiver aberto. Não precisa clicar em nada.</div>' +
        '<div class="prl"><input id="ctChave2" type="password" autocomplete="off" placeholder="Chave do time (peça pro Daniel)" style="flex:1;min-width:180px"><button class="btn l" id="ctConectar2">🔗 Conectar</button></div>' +
        '<div class="dica" id="ctSt2"></div>' +
      '</div></section>' +
      '<div class="ca" id="ca"><div class="ca-bar" id="caBar"><span class="ca-dot" id="caDot"></span><b>Central de atividades</b><span class="ca-ult" id="caUlt">Nenhuma atividade ainda</span><span class="ca-on of" id="caOn">Offline</span><span class="ca-cont" id="caCont"></span><span class="ca-marca">▮▮ Qualidade Shopee • BRFPE1</span><button class="ca-b" id="caLimpar" title="Limpa só a lista da tela">Limpar</button><button class="ca-b" id="caTog">Expandir ▲</button></div>' +
        '<div class="ca-lista" id="caLista"><table class="tb"><thead><tr><th style="width:88px">Horário</th><th style="width:170px">Automação</th><th>Mensagem</th><th style="width:96px">Status</th></tr></thead><tbody id="caTb"></tbody></table></div></div>' +
    '</main></div><div class="alca" id="alca" title="Arraste para mudar o tamanho"></div>' +
    '<div class="lock" id="lock"><form class="lkbox" id="lkBox" autocomplete="off"><div class="ico">🔒</div><h2>' + NOME + '</h2><p>Área restrita do time de qualidade.<br>Digite a senha para entrar.</p>' +
      '<input type="password" id="lkSenha" placeholder="Senha" autocomplete="off"><button type="submit">Entrar</button><div class="lkerr" id="lkErr"></div><small>Fica liberado por 12 horas neste navegador.</small></form></div>' +
    '</div>';

  var $ = function (id) { return raiz.getElementById(id); };

  /* ---------- Senha (só a tela; fica liberado 12 h neste navegador) ---------- */
  var SENHA_SHA256 = 'ef350505d55cf30f948c9a0c36b480fa38325abe388c91d10960038d1b5b61e4', LIB_KEY = CHAVE + '_lib';
  function liberado() { try { return Date.now() - (Number(localStorage.getItem(LIB_KEY)) || 0) < 12 * 3600000; } catch (e) { return false; } }
  async function sha256(t) { var b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)); return Array.from(new Uint8Array(b)).map(function (x) { return x.toString(16).padStart(2, '0'); }).join(''); }
  function trancar() { try { localStorage.removeItem(LIB_KEY); } catch (e) {} $('lock').classList.add('on'); setTimeout(function () { $('lkSenha').focus(); }, 60); }
  if (!liberado()) trancar();
  ['keydown', 'keyup', 'keypress'].forEach(function (ev) { $('lkSenha').addEventListener(ev, function (e) { e.stopPropagation(); }); });
  $('lkBox').onsubmit = async function (e) {
    e.preventDefault();
    var ok = (await sha256($('lkSenha').value)) === SENHA_SHA256;
    if (ok) { try { localStorage.setItem(LIB_KEY, String(Date.now())); } catch (x) {} $('lock').classList.remove('on'); $('lkSenha').value = ''; $('lkErr').textContent = ''; return; }
    $('lkErr').textContent = 'Senha incorreta. Tente de novo.'; $('lkSenha').select();
    var bx = $('lkBox'); bx.classList.remove('shake'); void bx.offsetWidth; bx.classList.add('shake');
  };
  $('trancar').onclick = trancar;
  /* ---------- Central de atividades (substitui a caixa preta de log) ---------- */
  var ATV_KEY = CHAVE + '_atv', ATV = [], atvUlt = { t: '', em: 0 };
  try { ATV = JSON.parse(localStorage.getItem(ATV_KEY) || '[]'); } catch (e) { ATV = []; }
  var ST_NOME = { ok: 'Concluído', er: 'Erro', av: 'Atenção', in: 'Informação' };
  function log(t, c, quem) {
    t = String(t); if (t === atvUlt.t && Date.now() - atvUlt.em < 4000) return; atvUlt = { t: t, em: Date.now() };
    var st = c === 'ok' ? 'ok' : c === 'er' ? (/^⚠️/.test(t) ? 'av' : 'er') : /^✅/.test(t) ? 'ok' : /^❌/.test(t) ? 'er' : /^⚠️|^⏱|^⏹/.test(t) ? 'av' : 'in';
    var item = { h: Date.now(), a: quem || (typeof vistaAtual !== 'undefined' ? nomeVista(vistaAtual) : NOME), m: t, s: st };
    ATV.unshift(item); if (ATV.length > 200) ATV.length = 200;
    try { localStorage.setItem(ATV_KEY, JSON.stringify(ATV)); } catch (e) {}
    try { console.debug('[' + NOME + '] ' + item.a + ' · ' + t); } catch (e) {}   // registro técnico pra depuração
    caPintar();
  }
  function caPintar() {
    if (!$('caTb')) return;
    var vis = ATV.filter(function (x) { return !caLimpoEm || x.h > caLimpoEm; }), u = vis[0];
    $('caUlt').textContent = u ? new Date(u.h).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) + ' · ' + u.a + ' — ' + u.m : 'Nenhuma atividade ainda';
    $('caDot').className = 'ca-dot ' + (u ? u.s : '');
    var hoje = new Date().toDateString(), cnt = { ok: 0, er: 0, av: 0 };
    vis.forEach(function (x) { if (new Date(x.h).toDateString() === hoje && cnt[x.s] != null) cnt[x.s]++; });
    $('caCont').innerHTML = (cnt.ok ? '<span class="badge ok">' + cnt.ok + ' ok</span>' : '') + (cnt.av ? '<span class="badge av">' + cnt.av + ' atenção</span>' : '') + (cnt.er ? '<span class="badge er">' + cnt.er + ' erro</span>' : '');
    $('caTb').innerHTML = vis.slice(0, 120).map(function (x) {
      return '<tr><td class="h">' + new Date(x.h).toLocaleTimeString('pt-BR') + '</td><td class="a">' + escH(x.a) + '</td><td>' + escH(x.m) + '</td><td><span class="badge ' + x.s + '">' + ST_NOME[x.s] + '</span></td></tr>';
    }).join('') || '<tr><td colspan="4" style="color:#667085">Nada por aqui ainda.</td></tr>';
    if (typeof inPintar === 'function' && vistaAtual === 'inicio') inPintar();
  }
  var caLimpoEm = 0;
  try { caLimpoEm = Number(localStorage.getItem(ATV_KEY + '_limpo')) || 0; } catch (e) {}
  function aviso(t, pct) { $('pilSt').textContent = '· ' + t; }
  var ultimo = null;

  /* ---------- Navegação ---------- */
  var SVG = {
    casa: '<path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    regua: '<rect x="2" y="7" width="20" height="10" rx="2"/><path d="M6 7v4M10 7v3M14 7v4M18 7v3"/>',
    setas: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
    balanca: '<path d="M12 3v18M7 21h10M5 7h14"/><path d="m5 7-3 7a3 3 0 0 0 6 0L5 7ZM19 7l-3 7a3 3 0 0 0 6 0l-3-7Z"/>',
    pessoas: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M21.5 20a6.5 6.5 0 0 0-4-6"/>',
    check: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="m9 12 2 2 4-4"/>',
    etiqueta: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    engrenagem: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
    ajuda: '<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
    grafico: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    subindo: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/><path d="M4 21v-2M9 21v-5M14 21v-3M19 21v-6"/>',
    ok: '<path d="M20 6 9 17l-5-5"/>', erro: '<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>', lista: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'
  };
  function svg(n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (SVG[n] || '') + '</svg>'; }
  var MENU = [
    { sec: 'Visão geral', itens: [{ v: 'inicio', n: 'Início', i: 'casa' }] },
    { sec: 'Gestão de estoque', itens: [
      { v: 'cub', n: 'Cubiscan', i: 'regua', d: 'Puxa o backlog do Cubiscan, junta as ruas em lotes e baixa a planilha pronta.' },
      { v: 'rt', n: 'Rack Transfer', i: 'setas', d: 'Coloca 1 unidade em todos os SKUs da tarefa e tira os que dão aviso.' },
      { v: 'nw', n: 'Net Weight', i: 'balanca', d: 'Busca no WMS o Net Weight de uma lista de SKUs e monta a planilha.' }] },
    { sec: 'Gestão operacional', itens: [{ v: 'aloc', n: 'Alocação', i: 'pessoas', d: 'Onde está o seu pessoal agora, idle calculado e relatórios do time.' }] },
    { sec: 'Qualidade e Returns', itens: [
      { v: 'ret', n: 'Avaliados Returns', i: 'check', d: 'Puxa as avaliações de devolução do período, pronto pra colar na base.' },
      { v: 'retme', n: 'Avaliados Returns', i: 'check', d: 'As suas avaliações de devolução do dia, prontas pra copiar.' },
      { v: 'etq', n: 'Imprimir etiqueta', i: 'etiqueta', d: 'Pede a etiqueta ao WMS e imprime direto pelo Chrome.' }] },
    { sec: 'Sistema', itens: [{ v: 'config', n: 'Configurações', i: 'engrenagem' }, { v: 'ajuda', n: 'Ajuda', i: 'ajuda' }] }
  ];
  var CAT = {}; MENU.forEach(function (g) { g.itens.forEach(function (it) { CAT[it.v] = { sec: g.sec, it: it }; }); });
  // operação: Cubiscan, Rack Transfer, Imprimir etiqueta e Avaliados Returns (da pessoa). Gestão: tudo.
  var VISTAS = SUP ? ['inicio', 'cub', 'rt', 'nw', 'aloc', 'ret', 'etq', 'config', 'ajuda'] : ['inicio', 'cub', 'rt', 'etq', 'retme', 'ajuda'];
  $('sbNav').innerHTML = MENU.map(function (g) {
    var vis = g.itens.filter(function (it) { return VISTAS.indexOf(it.v) >= 0; });
    return '<div class="sec"' + (vis.length ? '' : ' style="display:none"') + '>' + g.sec + '</div>' + g.itens.map(function (it) {
      return '<button class="mi" data-v="' + it.v + '" title="' + escH(it.d || it.n) + '"' + (VISTAS.indexOf(it.v) < 0 ? ' style="display:none"' : '') + '><span class="mi-ic">' + svg(it.i) + '</span><span>' + it.n + '</span></button>';
    }).join('');
  }).join('');
  function secoes() { raiz.querySelectorAll('#sbNav .sec').forEach(function (sc) { var n = sc.nextElementSibling, tem = false; while (n && !n.classList.contains('sec')) { if (n.style.display !== 'none') tem = true; n = n.nextElementSibling; } sc.style.display = tem ? '' : 'none'; }); }
  function nomeVista(v) { return CAT[v] ? CAT[v].it.n : v; }
  var vistaAtual = 'inicio';
  function irPara(v) { var b = raiz.querySelector('.mi[data-v="' + v + '"]'); if (b) b.click(); }
  raiz.querySelectorAll('.mi[data-v]').forEach(function (b) {
    b.onclick = function () {
      raiz.querySelectorAll('.mi').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on');
      raiz.querySelectorAll('.view').forEach(function (v) { v.classList.remove('on'); }); $('v-' + b.dataset.v).classList.add('on');
      vistaAtual = b.dataset.v; if (vistaAtual === 'inicio') inPintar(); $('mainQ').scrollTop = 0;
    };
  });
  // cabeçalho padrão de cada tela: ícone + título + descrição
  raiz.querySelectorAll('.view').forEach(function (sec) {
    var v = sec.id.replace('v-', ''), h1 = sec.querySelector(':scope > h1'), sub = sec.querySelector(':scope > .sub');
    if (!h1) return;
    var vh = document.createElement('div'); vh.className = 'vh';
    vh.innerHTML = '<span class="vh-ico">' + svg(CAT[v] ? CAT[v].it.i : 'lista') + '</span><div></div>';
    sec.insertBefore(vh, h1); vh.lastChild.appendChild(h1); if (sub) vh.lastChild.appendChild(sub);
  });
  // faixa laranja: ícone à esquerda e a sacola do logo ao fundo
  raiz.querySelectorAll('.view .hero').forEach(function (h) {
    var ic = document.createElement('span'); ic.className = 'h-ico'; ic.innerHTML = svg('subindo'); h.insertBefore(ic, h.firstChild);
    var bg = document.createElement('img'); bg.className = 'h-bag'; bg.src = LOGO_MARCA; bg.alt = ''; h.appendChild(bg);
  });
  // KPIs: ícone em cada cartão
  raiz.querySelectorAll('.view .kpis .k').forEach(function (k, n) {
    if (k.querySelector('.k-ico')) return;
    var nIc = ['lista', 'ok', 'erro', 'grafico'][n % 4], ic = document.createElement('span'); ic.className = 'k-ico ci-' + nIc; ic.innerHTML = svg(nIc);
    var t = document.createElement('div'); t.className = 'k-t'; while (k.firstChild) t.appendChild(k.firstChild);
    k.appendChild(ic); k.appendChild(t);
  });
  if (SUP) { var pl0 = $('pilula'); pl0.style.borderLeftColor = '#2563EB'; pl0.style.top = '58%'; $('cfgTime').style.display = 'block'; }
  // Alocação (configuração do time, relatórios, alertas) aparece só para o dono; a coleta roda em segundo plano para todos
  if (SUP) { var miAl = raiz.querySelector('.mi[data-v="aloc"]'); miAl.style.display = 'none'; secoes(); retSouDono().then(function (d) { if (d) { miAl.style.display = ''; secoes(); inPintar(); } }); }

  /* ---------- Janela: maximizado / janela / minimizado, mover e redimensionar ---------- */
  var app = $('app'), pil = $('pilula');
  var jan = cfg.janela || { x: 60, y: 40, w: Math.min(1100, window.innerWidth - 120), h: Math.min(720, window.innerHeight - 80) };
  var modo = cfg.modo === 'janela' ? 'janela' : 'max', minimizado = false;
  function limitar() {
    var vw = window.innerWidth, vh = window.innerHeight;
    jan.w = Math.max(Math.min(640, vw), Math.min(jan.w, vw)); jan.h = Math.max(Math.min(420, vh), Math.min(jan.h, vh));
    jan.x = Math.max(0, Math.min(jan.x, vw - jan.w)); jan.y = Math.max(0, Math.min(jan.y, vh - jan.h));
  }
  function aplicar() {
    app.classList.toggle('oculto', minimizado); pil.classList.toggle('on', minimizado);
    app.classList.toggle('janela', modo === 'janela');
    if (modo === 'janela') { limitar(); app.style.left = jan.x + 'px'; app.style.top = jan.y + 'px'; app.style.width = jan.w + 'px'; app.style.height = jan.h + 'px'; }
    else { app.style.left = app.style.top = app.style.width = app.style.height = ''; }
    $('bMax').textContent = modo === 'janela' ? '☐' : '❐'; $('bMax').title = modo === 'janela' ? 'Tela cheia' : 'Modo janela';
    if (!minimizado) $('pilSt').textContent = '';
  }
  function guardarJanela() { cfg.janela = jan; cfg.modo = modo; salvarCfg(); }
  function minimizar() { minimizado = true; aplicar(); }
  function restaurar() { minimizado = false; aplicar(); try { window.dispatchEvent(new CustomEvent('painelQualidadeAbriu', { detail: ID })); } catch (e) {} }
  // as duas extensões (operação e gestão) podem estar no mesmo WMS: abrir uma minimiza a outra
  window.addEventListener('painelQualidadeAbriu', function (e) { if (e.detail !== ID && !minimizado && host.isConnected) minimizar(); });
  $('bMin').onclick = minimizar; $('fechar').onclick = minimizar;
  // Botão minimizado: clique abre o painel; arrastar muda o lugar (fica salvo)
  if (cfg.pil) { pil.style.left = cfg.pil.x + 'px'; pil.style.top = cfg.pil.y + 'px'; pil.style.right = 'auto'; }
  var arrastou = false;
  pil.addEventListener('mousedown', function (e) {
    if (e.button !== 0) return;
    var r = pil.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top, sx = e.clientX, sy = e.clientY; arrastou = false;
    function mov(ev) {
      if (!arrastou && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 6) return;
      arrastou = true;
      var x = Math.max(0, Math.min(window.innerWidth - r.width, ev.clientX - dx)), y = Math.max(0, Math.min(window.innerHeight - r.height, ev.clientY - dy));
      pil.style.left = x + 'px'; pil.style.top = y + 'px'; pil.style.right = 'auto'; cfg.pil = { x: x, y: y };
    }
    function sol() { document.removeEventListener('mousemove', mov); document.removeEventListener('mouseup', sol); if (arrastou) salvarCfg(); }
    document.addEventListener('mousemove', mov); document.addEventListener('mouseup', sol); e.preventDefault();
  });
  pil.onclick = function () { if (arrastou) { arrastou = false; return; } restaurar(); };
  $('bMax').onclick = function () { modo = modo === 'janela' ? 'max' : 'janela'; aplicar(); guardarJanela(); };
  $('barraT').addEventListener('dblclick', function (e) { if (e.target.tagName !== 'BUTTON') $('bMax').onclick(); });
  $('bFec').onclick = function () {
    if (raiz.querySelector('.go:disabled,.imp:disabled') && !confirm('Tem uma automação rodando. Fechar mesmo assim?')) return;
    host.remove(); delete window[G.alt];
  };
  function arrastar(el, aoMover) {
    el.addEventListener('mousedown', function (e) {
      if (modo !== 'janela' || e.button !== 0 || e.target.tagName === 'BUTTON') return;
      e.preventDefault(); var sx = e.clientX, sy = e.clientY, ini = { x: jan.x, y: jan.y, w: jan.w, h: jan.h };
      function mov(ev) { aoMover(ini, ev.clientX - sx, ev.clientY - sy); aplicar(); }
      function sol() { document.removeEventListener('mousemove', mov); document.removeEventListener('mouseup', sol); guardarJanela(); }
      document.addEventListener('mousemove', mov); document.addEventListener('mouseup', sol);
    });
  }
  arrastar($('barraT'), function (i, dx, dy) { jan.x = i.x + dx; jan.y = i.y + dy; });
  arrastar($('alca'), function (i, dx, dy) { jan.w = i.w + dx; jan.h = i.h + dy; });
  window.addEventListener('resize', function () { if (modo === 'janela') aplicar(); });
  window[G.alt] = { alternar: function () { minimizado ? restaurar() : minimizar(); } };
  if (window[G.app]) minimizado = true;
  (function avisoAtualizacao() {   // extensão/app mais antigo que o atual → aviso com link
    var v = String(window[G.app] || ''); if (!v) return;
    var tipo = v.indexOf('ext-') === 0 ? 'ext' : 'app', atual = v.replace(/^ext-/, '');
    function menor(a, b) { a = a.split('.').map(Number); b = b.split('.').map(Number); for (var i = 0; i < 3; i++) { if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) < (b[i] || 0); } return false; }
    if (!menor(atual, ULTIMAS[tipo])) return;
    var d = document.createElement('div');
    d.style.cssText = 'margin:8px 0 0;background:#EE4D2D;color:#fff;border-radius:8px;padding:8px;font-size:12px;line-height:1.4';
    d.innerHTML = '⚠️ Tem ' + (tipo === 'ext' ? 'atualização da extensão' : 'versão nova do app') + ' (' + ULTIMAS[tipo] + '). <a href="' + SITE + '" target="_blank" style="color:#fff;font-weight:700">Baixar</a>';
    raiz.querySelector('.rod').appendChild(d);
    $('pilSt').textContent = '· atualização disponível';
  })();
  aplicar();

  /* ---------- Central de atividades: abrir/fechar, limpar, posição ---------- */
  function caPos() { var m = $('mainQ'), r = m.getBoundingClientRect(); $('ca').style.left = (r.left + 20) + 'px'; $('ca').style.width = Math.max(300, r.width - 40) + 'px'; }
  $('caBar').onclick = function (e) { if (e.target.id === 'caLimpar') return; $('ca').classList.toggle('aberta'); $('caTog').textContent = $('ca').classList.contains('aberta') ? 'Minimizar ▼' : 'Expandir ▲'; };
  $('caLimpar').onclick = function () { if (!confirm('Limpar a lista da Central de atividades? (os registros técnicos continuam no console)')) return; caLimpoEm = Date.now(); try { localStorage.setItem(ATV_KEY + '_limpo', String(caLimpoEm)); } catch (e) {} caPintar(); };
  window.addEventListener('resize', caPos); new ResizeObserver(caPos).observe($('mainQ')); setTimeout(caPos, 50);
  caPintar();

  /* ---------- Resultados das automações caem na Central sozinhos ---------- */
  (function () {
    var vistos = new WeakMap();
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        var el = m.target.nodeType === 3 ? m.target.parentElement : m.target; if (!el || !el.closest || el.closest('#ca') || el.closest('#v-inicio')) return;
        var alvo = el.closest('.st,.est,.dica,[id$="St"],[id$="st"]'); if (!alvo) return;
        var t = (alvo.textContent || '').trim(); if (!/^(✅|❌|⚠️|⏹|⏱|📤)/.test(t) || vistos.get(alvo) === t) return;
        vistos.set(alvo, t); var sec = alvo.closest('.view'); log(t.slice(0, 300), null, sec ? nomeVista(sec.id.replace('v-', '')) : NOME);
      });
    }).observe($('mainQ'), { subtree: true, childList: true, characterData: true });
  })();

  /* ---------- Conexão e usuário ---------- */
  async function checarConexao() {
    var ok = false;
    try { var r = await fetch('/api/v2/apps/dashboard/labor/dsstaff/search_staff_no?key=a', { credentials: 'include' }); var j = await r.json(); ok = j && j.retcode === 0; } catch (e) { ok = false; }
    var naWms = location.hostname.indexOf('wms.') === 0;
    $('caOn').className = 'ca-on' + (ok ? '' : ' of'); $('caOn').textContent = ok ? 'Online' : 'Offline';
    $('stOn').className = 'st-on ' + (ok ? 'ok' : 'er'); $('stOnT').textContent = ok ? 'Online no WMS' : naWms ? 'Sessão do WMS expirou' : 'Fora do WMS';
    $('stOn').title = ok ? 'Conectado ao WMS com o seu login' : 'Abra o WMS e faça login para as automações funcionarem';
  }
  checarConexao(); setInterval(checarConexao, 120000);
  (function () {
    var em = ''; try { em = meuEmailWms() || prEmailAuto() || ''; } catch (e) { em = ''; }
    var nm = String(em).split('@')[0].replace(/[._-]+/g, ' ').trim(), ini = nm.split(' ').filter(Boolean).map(function (x) { return x[0]; }).join('').slice(0, 2).toUpperCase() || 'QS';
    $('avatar').textContent = ini; $('avatar').title = em || 'Usuário do WMS';
    var pn = nm ? nm.split(' ')[0] : ''; pn = pn ? pn[0].toUpperCase() + pn.slice(1) : '';
    var h = new Date().getHours(); $('inOla').textContent = (h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite') + (pn ? ', ' + pn : '') + '! 👋';
  })();

  /* ---------- Início ---------- */
  function inPintar() {
    if (!$('inAutos')) return;
    var autos = []; MENU.forEach(function (g) { g.itens.forEach(function (it) { var b = raiz.querySelector('.mi[data-v="' + it.v + '"]'); if (it.d && VISTAS.indexOf(it.v) >= 0 && b && b.style.display !== 'none') autos.push({ it: it, sec: g.sec }); }); });
    var hoje = new Date().toDateString(), hj = ATV.filter(function (x) { return new Date(x.h).toDateString() === hoje && (!caLimpoEm || x.h > caLimpoEm); });
    var c = { ok: 0, er: 0 }; hj.forEach(function (x) { if (x.s === 'ok') c.ok++; if (x.s === 'er') c.er++; });
    function kp(ic, v, l, d) { return '<div class="k' + (d ? ' d' : '') + '"><span class="k-ico ci-' + ic + '">' + svg(ic) + '</span><div class="k-t"><b>' + v + '</b><span>' + l + '</span></div></div>'; }
    $('inKpis').innerHTML = kp('grafico', autos.length, 'automações disponíveis') + kp('lista', hj.length, 'atividades hoje') + kp('ok', c.ok, 'concluídas hoje') + kp('erro', c.er, 'com erro hoje', c.er > 0);
    $('inOlaT').textContent = autos.length + ' automações prontas pra usar' + (c.ok ? ' · ' + c.ok + ' concluída(s) hoje' : '') + '. Clique em uma pra começar.';
    $('inAutos').innerHTML = autos.map(function (a) {
      var ult = ATV.filter(function (x) { return x.a === a.it.n && x.s !== 'in'; })[0];
      var bd = ult ? '<span class="badge ' + ult.s + '" title="' + escH(ult.m) + '">' + ST_NOME[ult.s] + ' · ' + new Date(ult.h).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) + '</span>' : '<span class="badge in">Disponível</span>';
      return '<div class="auto" data-ir="' + a.it.v + '"><div class="a-top"><span class="a-ico">' + svg(a.it.i) + '</span><div><small>' + a.sec + '</small><b>' + a.it.n + '</b></div></div><p>' + a.it.d + '</p><div class="a-pe">' + bd + '<button class="a-go">Abrir →</button></div></div>';
    }).join('');
    [].forEach.call($('inAutos').querySelectorAll('[data-ir]'), function (el) { el.onclick = function () { irPara(el.dataset.ir); }; });
    var stl = function (on, nome, info) { return '<div class="stl"><i class="' + (on ? 'ok' : 'of') + '"></i><span>' + nome + '</span><small>' + (info || (on ? 'Ligado' : 'Desligado')) + '</small></div>'; };
    var quando = function (t) { return t ? 'Ligado · ' + new Date(t).toLocaleString('pt-BR').slice(0, 17) : 'Ligado'; };
    $('inStatus').innerHTML = SUP ? (
      stl(cfg.ctOn, 'Coleta automática do time', cfg.ctOn ? (cfg.ctEm ? 'Conectada · ' + new Date(cfg.ctEm).toLocaleString('pt-BR').slice(0, 17) : 'Conectada') : 'Não conectada (Configurações)') +
      stl(cfg.qiOn, 'Alerta de idle no Qualito') + stl(cfg.qrAuto, 'Relatório da Qualidade 00:00') + stl(cfg.irAuto, 'Fechamento de idle 00:00') +
      stl(cfg.isAuto || cfg.isAutoR, 'Idle semanal (domingo)', cfg.isAuto || cfg.isAutoR ? (cfg.isAuto ? 'Geral' : '') + (cfg.isAuto && cfg.isAutoR ? ' + ' : '') + (cfg.isAutoR ? 'Returns' : '') : '') +
      stl(cfg.lkAuto, 'Dashboard de idle (planilha)', cfg.lkAuto ? quando(cfg.lkEm) : '') + stl(cfg.prodAuto, 'Produtividade → planilha', cfg.prodAuto ? (cfg.prodUlt ? 'Ligado · última ' + cfg.prodUlt : 'Ligado') : '')
    ) : '<div class="dica" style="margin-top:0">Este painel não roda nada sozinho: tudo acontece quando você clica.</div>';
    var rec = ATV.filter(function (x) { return !caLimpoEm || x.h > caLimpoEm; }).slice(0, 8);
    $('inRecentes').innerHTML = rec.length ? rec.map(function (x) { return '<div class="rec"><time>' + new Date(x.h).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) + '</time><div class="rm"><b>' + escH(x.a) + '</b>' + escH(x.m) + '</div><span class="badge ' + x.s + '">' + ST_NOME[x.s] + '</span></div>'; }).join('') : '<div class="dica" style="margin-top:0">Nada ainda hoje. O que você rodar aparece aqui.</div>';
  }
  $('inAjuda').onclick = function () { irPara('ajuda'); };

  /* ---------- Ajuda ---------- */
  var AJUDA = {
    cub: ['Abra o painel com o WMS aberto.', 'Clique em “Montar lotes”: o painel puxa o backlog do BRFPE1 no Cubiscan.', 'A planilha baixa sozinha, com as ruas separadas por cor.', 'Se preferir, arraste o CSV do Cubiscan no quadro “Ou use o CSV baixado”.'],
    rt: ['No WMS, abra Rack Transfer → Create e carregue a lista de SKUs.', 'Clique em “Ajustar tudo”: todos ficam com 1 unidade.', 'Se algum SKU der aviso, o painel pergunta antes de remover.', 'Confira e clique em Confirm Task no WMS.'],
    nw: ['Cole os SKUs (um por linha) ou arraste uma planilha.', 'Clique em Buscar: o painel consulta o Net Weight no WMS.', 'Baixe a planilha com os pesos.'],
    aloc: ['Cadastre o seu pessoal em “Meu pessoal”.', 'Ligue o tempo real para ver onde cada pessoa está.', 'Use Idle calculado, Idle semanal e os relatórios para acompanhar o time.', 'Os envios automáticos (Qualito e dashboard) ficam no fim da tela.'],
    ret: ['Escolha o período.', 'Clique para puxar as avaliações de devolução do WMS.', 'Copie as linhas novas e cole na base.'],
    retme: ['Abra a tela: as suas avaliações de hoje aparecem sozinhas.', 'Use a busca para ver as de outra pessoa.', 'Copie e cole na planilha.'],
    etq: ['Escolha o tipo e o tamanho da etiqueta.', 'Digite os códigos (um por linha) e a quantidade.', 'Clique em Imprimir: abre a impressão do Chrome.'],
    config: ['Cole a chave do time e clique em Conectar (uma vez só).', 'Depois disso o painel coleta sozinho enquanto o WMS estiver aberto.']
  };
  $('ajLista').innerHTML = VISTAS.filter(function (v) { return AJUDA[v] && v !== 'ajuda'; }).map(function (v) {
    return '<div class="aj"><h4>' + svg(CAT[v].it.i) + nomeVista(v) + '</h4><ol>' + AJUDA[v].map(function (p) { return '<li>' + escH(p) + '</li>'; }).join('') + '</ol></div>';
  }).join('') + '<div class="aj"><h4>' + svg('lista') + 'Central de atividades</h4><ol><li>Fica no rodapé de todas as telas.</li><li>Verde = concluído, amarelo = atenção, vermelho = erro.</li><li>Clique na barra para ver o histórico completo.</li></ol></div>';
  $('ajVersao').innerHTML = '<b>' + NOME + ' v' + VERSAO + '</b>' + (temApp ? ' · ' + (String(window[G.app]).indexOf('ext-') === 0 ? 'extensão ' + String(window[G.app]).slice(4) : 'app conectado') : ' · sem extensão') + '<br>Roda com o seu login do WMS. Atualizações: <a href="' + SITE + '" target="_blank">' + SITE.replace('https://', '') + '</a>';

  irPara('inicio');


  function isoDia(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function diaLocal(iso, fim) { var p = iso.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2], fim ? 23 : 0, fim ? 59 : 0, fim ? 59 : 0); }
  function ddmm(iso) { var p = iso.split('-'); return p[2] + '-' + p[1]; }

  /* ===================== NET WEIGHT (sku_detail do WMS) ===================== */
  var nwBlob = null, nwNome = '';
  function nwSkus() { return $('nwIds').value.split(/[\s,;]+/).map(function (x) { return x.trim(); }).filter(function (x) { return /^\d+_\d+$/.test(x) || /^\d{6,}$/.test(x); }); }
  function nwContar() { var n = nwSkus().length; $('nwIdc').textContent = n ? n + ' SKU' + (n > 1 ? 's' : '') + ' na lista' : 'Nenhum SKU'; }
  $('nwIds').oninput = nwContar;
  async function nwCarregar(f) {
    if (!f) return;
    try {
      var tabs = await lerArquivo(f.name, new Uint8Array(await f.arrayBuffer())), t = tabs[0];
      var ci = t.cab.findIndex(function (c) { return /^(sku|sku_id|sku id)$/i.test(String(c).trim()); }); if (ci < 0) ci = 0;
      var lista = t.linhas.map(function (l) { return String(l[ci] == null ? '' : l[ci]).trim(); }).filter(Boolean);
      $('nwIds').value = lista.join('\n'); nwContar();
      $('nwDrop').innerHTML = '✅ <b>' + escH(f.name) + '</b> — ' + fmt(lista.length) + ' SKUs carregados<br><small>clique para trocar</small>';
    } catch (e) { $('nwDrop').innerHTML = '❌ ' + escH(e.message) + '<br><small>clique para tentar outro arquivo</small>'; }
  }
  $('nwDrop').onclick = function () { $('nwArq').click(); };
  $('nwArq').onchange = function () { nwCarregar(this.files[0]); this.value = ''; };
  $('nwDrop').addEventListener('dragover', function (e) { e.preventDefault(); this.classList.add('hv'); });
  $('nwDrop').addEventListener('dragleave', function () { this.classList.remove('hv'); });
  $('nwDrop').addEventListener('drop', function (e) { e.preventDefault(); this.classList.remove('hv'); nwCarregar(e.dataTransfer.files[0]); });
  $('nwGo').onclick = async function () {
    var skus = nwSkus();
    if (!skus.length) { var r0 = $('nwRes'); r0.className = 'est on er'; r0.textContent = 'Carregue a planilha ou cole os SKUs.'; return; }
    var b = $('nwGo'); b.disabled = true; b.textContent = '⏳ Buscando…'; $('nwBaixar').style.display = 'none'; $('nwRes').className = 'est';
    $('nwProg').classList.add('on');
    var unicos = Array.from(new Set(skus)), res = {}, feitos = 0, idx = 0;
    async function trabalhador() {
      while (idx < unicos.length) {
        var sku = unicos[idx++], tent = 0;
        while (true) {
          try {
            var d = await wms('GET', '/api/v2/apps/basic/sku/sku_detail?sku_id=' + encodeURIComponent(sku));
            res[sku] = { nw: d.net_weight, nome: d.sku_name || '', c: d.length, l: d.width, a: d.height, gw: d.gross_weight };
            break;
          } catch (e) {
            if (/Sessão/.test(e.message)) throw e;
            if (++tent >= 3 || /WMS:/.test(e.message)) { res[sku] = { erro: e.message.replace(/^WMS: /, '') }; break; }
            await esperar(1500 * tent);
          }
        }
        feitos++;
        if (feitos % 5 === 0 || feitos === unicos.length) { $('nwBarra').style.width = Math.round(100 * feitos / unicos.length) + '%'; $('nwSt').textContent = 'Consultando ' + fmt(feitos) + ' de ' + fmt(unicos.length) + '…'; $('pilSt').textContent = '· Net Weight ' + feitos + '/' + unicos.length; }
      }
    }
    try {
      await Promise.all([trabalhador(), trabalhador(), trabalhador(), trabalhador()]);
    } catch (e) {
      $('nwRes').className = 'est on er'; $('nwRes').textContent = '❌ ' + e.message; b.disabled = false; b.textContent = '⚖️ Buscar Net Weight'; return;
    }
    var linhas = skus.map(function (s) {
      var r = res[s] || {}, tem = r.nw !== undefined && r.nw !== null && r.nw !== '';
      // WMS guarda peso em gramas e medidas em mm; o SKU Info mostra kg e cm
      function kg(v) { return Math.round(Number(v) / 1000 * 10000) / 10000; }
      function cm(v) { return v === undefined || v === null || v === '' ? '' : Math.round(Number(v) / 10 * 100) / 100; }
      return [s, tem ? kg(r.nw) : '', r.nome || '', cm(r.c), cm(r.l), cm(r.a), r.erro ? 'Erro: ' + r.erro : (tem && Number(r.nw) > 0 ? 'OK' : 'Sem Net Weight no WMS')];
    });
    var ok = linhas.filter(function (l) { return l[6] === 'OK'; }).length;
    $('nwK1').textContent = fmt(linhas.length); $('nwK2').textContent = fmt(ok); $('nwK3').textContent = fmt(linhas.length - ok);
    $('nwTb').innerHTML = linhas.slice(0, 300).map(function (l) { return '<tr' + (l[6] === 'OK' ? '' : ' class="er"') + '><td>' + escH(l[0]) + '</td><td class="n">' + (l[6] === 'OK' ? fmt(l[1]) : escH(l[6].replace(/^Erro: /, ''))) + '</td></tr>'; }).join('') +
      (linhas.length > 300 ? '<tr><td colspan="2" style="color:#9ca3af">… e mais ' + fmt(linhas.length - 300) + ' na planilha</td></tr>' : '');
    var hoje = new Date();
    nwNome = 'Net Weight PE ' + String(hoje.getDate()).padStart(2, '0') + '-' + String(hoje.getMonth() + 1).padStart(2, '0') + '.xlsx';
    nwBlob = await gerarXLSX([{ nome: 'Net Weight', cab: ['SKU', 'Net Weight', 'Nome do SKU', 'Comprimento (cm)', 'Largura (cm)', 'Altura (cm)', 'Status'], linhas: linhas }]);
    baixarBlob(nwBlob, nwNome);
    $('nwBaixar').style.display = 'block';
    $('nwRes').className = 'est on ' + (ok === linhas.length ? 'ok' : 'er');
    $('nwRes').textContent = (ok === linhas.length ? '✅ ' : '⚠️ ') + fmt(ok) + ' de ' + fmt(linhas.length) + ' SKUs com Net Weight. Planilha "' + nwNome + '" baixada.';
    log('⚖️ Net Weight: ' + ok + '/' + linhas.length + ' → ' + nwNome, 'ok');
    b.disabled = false; b.textContent = '⚖️ Buscar Net Weight';
  };
  $('nwBaixar').onclick = function () { if (nwBlob) baixarBlob(nwBlob, nwNome); };

  /* ===================== PRODUTIVIDADE HORA A HORA (dashboard do WMS -> Google Sheets) ===================== */
  var PROD_API = '/mgmt/api/wms_pc/forward_wms_be/api/v2/openapi/mgmt/workspace/pc/data_wms__warehouse_operation_whs__outbound_productivity_info_ri';
  var PROD_TIPOS = [{ t: 40, nome: 'Picking' }, { t: 41, nome: 'Checking' }];
  var H = 3600000, prRodando = false, prProx = 0;
  function p2(n) { return String(n).padStart(2, '0'); }
  function diaTxt(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function prEmailAuto() {
    if (cfg.prodEmail) return cfg.prodEmail;
    var achou = '';
    [localStorage, sessionStorage].forEach(function (st) { try { for (var i = 0; i < st.length && !achou; i++) { var k = st.key(i); if (k === CHAVE) continue; var m = String(st.getItem(k) || '').match(/[a-z0-9._-]+@shopee\.com/i); if (m) achou = m[0].toLowerCase(); } } catch (e) {} });
    return achou;
  }
  async function prApi(corpo) {
    var r = await fetch(PROD_API, { method: 'POST', credentials: 'include', headers: { 'accept': 'application/json, text/plain, */*', 'content-type': 'application/json', 'x-csrftoken': csrf(), 'x-sbs-offline-upgrade': '1' }, body: JSON.stringify(corpo) });
    var j; try { j = await r.json(); } catch (e) { throw new Error('Sessão do WMS expirou. Atualize a página (F5) e faça login — o automático volta sozinho.'); }
    if (j.retcode !== 0) throw new Error('WMS: ' + (j.message || j.retcode));
    return j.data || {};
  }
  // todas as pessoas de 1 processo em 1 hora (o WMS devolve de 20 em 20)
  async function prHora(tipo, ini) {
    var vistos = {}, lista = [], pag = 1, total = 1;
    while (lista.length < total && pag <= 40) {
      var d, tent = 0;
      while (true) {
        try { d = await prApi({ from_time: ini / 1000, to_time: ini / 1000 + 3599, task_type: tipo.t, dim_type: 'individual', query_column: 'item_count', order_by_column_key: '', order_type: 'desc', staff_email: '', time_interval: 3600, pageno: pag, count: 20, department_id_list: '', user_email: prEmailAuto() }); break; }
        catch (e) { if (/Sessão/.test(e.message) || ++tent >= 3) throw e; await esperar(2000 * tent); }
      }
      var l = d.list || []; total = d.total || 0;
      l.forEach(function (p) { var em = String(p.staff_email || '').toLowerCase(); if (em && !vistos[em]) { vistos[em] = 1; lista.push(p); } });
      if (!l.length) break; pag++;
    }
    return lista;
  }
  async function prEnviar(obj) {
    obj.token = cfg.prodTok; obj.quem = prEmailAuto();
    var corpo = JSON.stringify(obj), app = String(window[G.app] || '');
    if (temApp && /^ext-/.test(app) && !menorV(app.slice(4), '1.1.0')) {   // extensão nova: envia e confirma a resposta
      var r = await ponte('planilha', { url: cfg.prodUrl, corpo: corpo }), j;
      try { j = JSON.parse(r.texto); } catch (e) { throw new Error('A planilha não respondeu como esperado (HTTP ' + r.status + '). Confira o link e se o app foi implantado com "Executar como: eu".'); }
      if (!j.ok) throw new Error('Planilha: ' + j.erro);
      return true;
    }
    await fetch(cfg.prodUrl, { method: 'POST', mode: 'no-cors', credentials: 'include', headers: { 'content-type': 'text/plain;charset=utf-8' }, body: corpo });
    return false;   // sem a extensão nova não dá pra ler a resposta (enviado "às cegas")
  }
  // QC tasks concluídas (avaliações de devolução): últimas 30 h, ou o dia escolhido até 06:30 do dia seguinte (T3)
  async function prReturnsQC(dia) {
    var fim = Math.floor(Date.now() / 1000), ini = fim - 30 * 3600;
    if (dia) { var pz = dia.split('-').map(Number); ini = Math.floor(new Date(pz[0], pz[1] - 1, pz[2]).getTime() / 1000); fim = Math.min(fim, ini + 30.5 * 3600); }
    var out = {}, RTQ = '/api/apps/process/returninbound/taskcenter/qctask/search_qc_task';
    for (var a = ini; a < fim; a += 86400) {
      var b = Math.min(a + 86399, fim), pag = 1, total = 1, vistos = 0;
      while (vistos < total && pag <= 50) {
        var d = await wms('GET', RTQ + '?ctime_from=' + a + '&ctime_to=' + b + '&pageno=' + pag + '&count=200&task_type=2');
        var l = d.list || []; total = d.total || 0; vistos += l.length;
        l.forEach(function (x) { if (x.task_status === 80) out[x.task_id] = [x.task_id, String(x.operator || x.created_by || '').toLowerCase(), x.ctime, x.associated_order || '']; });
        if (!l.length) break; pag++;
      }
    }
    return Object.keys(out).map(function (k) { return out[k]; });
  }
  function menorV(a, b) { a = a.split('.').map(Number); b = b.split('.').map(Number); for (var i = 0; i < 3; i++) { if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) < (b[i] || 0); } return false; }

  var PR_NADA = document.createElement('div'); function prE(id) { return $(id) || PR_NADA; }
  function prNota(t, tipo) { log(t, tipo === 'er' ? 'er' : 'ok'); }
  // a tela de Produtividade saiu; o envio automático pra planilha (ligado pela configuração do time) continua
  async function prCiclo(dia) {
    if (prRodando) return; prRodando = true;
    
    try {
      if (!cfg.prodUrl || !cfg.prodTok) throw new Error('Preencha o link do app da planilha e o token (quadro da direita) e clique Salvar.');
      var agora = Date.now(), feitas = cfg.prodFeitas || {}, inicios = [];
      if (dia) { var pz = dia.split('-').map(Number); for (var h = 0; h < 24; h++) { var t = new Date(pz[0], pz[1] - 1, pz[2], h).getTime(); if (t <= agora) inicios.push(t); } }
      else {
        var atual = new Date(); atual.setMinutes(0, 0, 0);
        for (var k = 23; k >= 0; k--) { var t2 = atual.getTime() - k * H, d2 = new Date(t2); if (!feitas[diaTxt(d2) + ' ' + d2.getHours()]) inicios.push(t2); }
      }
      var jobs = []; inicios.forEach(function (t) { PROD_TIPOS.forEach(function (tp) { jobs.push({ t: t, tipo: tp }); }); });
      var linhas = [], horas = [], feitos = 0, ix = 0, contAtual = {};
      prE('prProg').classList.add('on');
      async function trab() {
        while (ix < jobs.length) {
          var jb = jobs[ix++], d = new Date(jb.t), dTxt = diaTxt(d), hr = d.getHours();
          var pessoas = await prHora(jb.tipo, jb.t);
          horas.push({ data: dTxt, hora: hr, processo: jb.tipo.nome });
          pessoas.forEach(function (p) { linhas.push([dTxt, hr, jb.tipo.nome, String(p.staff_email || '').toLowerCase(), p.local_staff_name || p.staff_name || '', Number(p.sum_count) || 0, Number(p.man_hour) || 0]); });
          if (agora - jb.t < H) contAtual[jb.tipo.nome] = pessoas.length;
          feitos++;
          prE('prBarra').style.width = Math.round(100 * feitos / jobs.length) + '%';
          prE('prSt').textContent = 'Lendo o WMS: ' + feitos + ' de ' + jobs.length + ' (hora × processo)…';
        }
      }
      await Promise.all([trab(), trab(), trab()]);
      prE('prSt').textContent = 'Mandando ' + fmt(linhas.length) + ' linhas pra planilha…';
      var conf = await prEnviar({ horas: horas, linhas: linhas });
      // hora fechada há mais de 15 min não precisa puxar de novo
      inicios.forEach(function (t) { if (agora >= t + H + 15 * 60000) { var d = new Date(t); feitas[diaTxt(d) + ' ' + d.getHours()] = 1; } });
      Object.keys(feitas).forEach(function (k) { if (k < diaTxt(new Date(agora - 3 * 86400000))) delete feitas[k]; });
      cfg.prodFeitas = feitas; cfg.prodUlt = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); salvarCfg();
      if (contAtual.Picking !== undefined) prE('prK1').textContent = fmt(contAtual.Picking);
      if (contAtual.Checking !== undefined) prE('prK2').textContent = fmt(contAtual.Checking);
      prE('prK3').textContent = cfg.prodUlt;
      prNota( (conf ? '✅ ' : '📤 ') + (dia ? 'Dia ' + dia.split('-').reverse().join('/') + ': ' : '') + fmt(inicios.length) + ' hora(s) × Picking/Checking, ' + fmt(linhas.length) + ' linhas ' + (conf ? 'gravadas na planilha.' : 'enviadas (confira a aba Log da planilha).'), conf ? 'ok' : 'vai');
      $('pilSt').textContent = cfg.prodAuto ? '· produtividade ' + cfg.prodUlt : '';
      log('📈 Produtividade: ' + inicios.length + ' h, ' + linhas.length + ' linhas → planilha', 'ok');
      if (cfg.prodRet !== false) {   // avaliações de Returns (QC) → aba Returns da planilha (por turno)
        try {
          prE('prSt').textContent = 'Lendo as avaliações de Returns…';
          var qcs = await prReturnsQC(dia);
          if (qcs.length) { await prEnviar({ returns: qcs }); log('↩️ Returns: ' + qcs.length + ' avaliações → planilha', 'ok'); }
        } catch (e2) { log('↩️ Returns: ' + e2.message, 'er'); }
      }
    } catch (e) {
      prNota( '❌ ' + e.message, 'er'); $('pilSt').textContent = '· produtividade: erro'; log('📈 Produtividade: ' + e.message, 'er');
    } finally {
      prRodando = false; 
      prE('prProg').classList.remove('on'); prE('prBarra').style.width = '0';
    }
  }
  function prTique() { if (SUP && cfg.prodAuto && !prRodando && Date.now() >= prProx && (location.hostname.indexOf('wms.') === 0 || window.__PAINEL_TESTE__)) { prProx = Date.now() + (cfg.prodMin || 10) * 60000; prCiclo(); } }
  setInterval(prTique, 30000);
  if (SUP && cfg.prodAuto) setTimeout(prTique, 15000);

  /* ===================== AVALIADOS RETURNS (QC de devolução → base RFB) ===================== */
  // Fonte: API do WMS com o login de quem usa. 1) QC tasks do período (data REAL da avaliação)
  // 2) BR (return_tn) de cada RI  3) SKU / qtd / decisão (follow_up 4 = Receive, 8 = Liquidate)
  // % de avaria só vem no RI ORDER REPORT do Report Center → arquivo opcional, cruzado por BR + SKU.
  var RT = '/api/apps/process/returninbound/';
  var DESCARTE_ACIMA = 81;   // Liquidate com % de avaria acima disso = Descarte; senão Salvados
  var retAvaria = null, retAvariaNome = '', retUltimo = null;
  var retAvisoAlt = null;
  function retAviso(t, pct) { if (retAvisoAlt) return retAvisoAlt(t, pct); $('retProg').classList.add('on'); $('retSt').textContent = t; if (pct != null) $('retBarra').style.width = Math.min(100, pct) + '%'; }
  async function retGet(caminho) {
    for (var t = 1; ; t++) {
      try { return await wms('GET', caminho); }
      catch (e) { if (/Sessão|permiss|Permission/i.test(e.message) || t >= 3) throw e; await esperar(1500 * t); }
    }
  }
  async function retPost(caminho, corpo) {
    for (var t = 1; ; t++) {
      try { return await wms('POST', caminho, corpo); }
      catch (e) { if (/Sessão|permiss|Permission/i.test(e.message) || t >= 3) throw e; await esperar(1500 * t); }
    }
  }
  async function emParalelo(itens, n, fn, prog) {
    var i = 0, feitos = 0;
    async function trab() { while (i < itens.length) { var k = i++; await fn(itens[k], k); feitos++; if (prog) prog(feitos, itens.length); } }
    var ts = []; for (var w = 0; w < Math.min(n, itens.length); w++) ts.push(trab());
    await Promise.all(ts);
  }
  // semana ISO (= WEEKNUM(data;21) do Sheets/Excel)
  function semanaISO(d) {
    var t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())), dia = t.getUTCDay() || 7;
    t.setUTCDate(t.getUTCDate() + 4 - dia);
    var ano1 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
    return Math.ceil(((t - ano1) / 86400000 + 1) / 7);
  }
  // horário de Recife (UTC-3, sem horário de verão) → número de data do Excel/Sheets
  function serialRecife(unix) { return ((unix - 3 * 3600) / 86400 + 25569).toFixed(8); }
  function dataRecife(unix) { return new Date((unix - 3 * 3600) * 1000 + new Date().getTimezoneOffset() * 60000); }
  function txtData(d) { var p = function (n) { return String(n).padStart(2, '0'); }; return p(d.getDate()) + '/' + p(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds()); }
  function pctAvaria(v) {
    var s = String(v == null ? '' : v).trim(); if (!s) return null;
    var n = parseFloat(s.replace('%', '').replace(',', '.')); if (isNaN(n)) return null;
    return /%/.test(s) || n > 1 ? n : n * 100;
  }
  // RI ORDER REPORT (Report Center) → mapa "BR|SKU" → maior % de avaria nas linhas Liquidate
  async function retLerAvaria(nome, u8) {
    var arqs = await lerArquivo(nome, u8), mapa = {}, n = 0;
    arqs.forEach(function (a) {
      var cab = a.cab.map(function (h) { return String(h).toLowerCase(); });
      function col(re) { for (var i = 0; i < cab.length; i++) if (re.test(cab[i])) return i; return -1; }
      var cTn = col(/return\s*tn|return\s*tracking/), cSku = col(/^sku\s*id$|^sku$/), cFol = col(/follow\s*up/), cDam = col(/damage\s*percent/);
      if (cSku < 0) cSku = col(/sku/);
      if (cTn < 0 || cSku < 0 || cDam < 0) throw new Error('Esse arquivo não parece o RI ORDER REPORT (precisa das colunas Return TN, SKU ID e Damage Percentage). Colunas achadas: ' + a.cab.slice(0, 12).join(', ') + '…');
      a.linhas.forEach(function (l) {
        if (cFol >= 0 && !/liquid/i.test(String(l[cFol] || ''))) return;
        var p = pctAvaria(l[cDam]); if (p === null) return;
        var k = String(l[cTn]).trim().toUpperCase() + '|' + String(l[cSku]).trim();
        if (!(k in mapa) || p > mapa[k]) mapa[k] = p; n++;
      });
    });
    return { mapa: mapa, linhas: n };
  }

  async function retPuxar(deIso, ateIso, hi, hf, soLogin) {
    hi = hi || '00:00'; hf = hf || '23:59';
    var d0 = diaLocal(deIso), d1 = diaLocal(ateIso);
    if (d1 < d0) throw new Error('A data final é antes da inicial.');
    var pi = hi.split(':').map(Number), pf = hf.split(':').map(Number), vira = pf[0] * 60 + pf[1] < pi[0] * 60 + pi[1];
    // 1) QC tasks: uma janela por dia, no horário escolhido (o WMS devolve de 200 em 200)
    var tasks = {}, dias = [];
    for (var d = new Date(d0); d <= d1; d.setDate(d.getDate() + 1)) {
      var a = new Date(d.getFullYear(), d.getMonth(), d.getDate(), pi[0], pi[1], 0);
      var b = new Date(d.getFullYear(), d.getMonth(), d.getDate() + (vira ? 1 : 0), pf[0], pf[1], 59);
      dias.push([Math.floor(a.getTime() / 1000), Math.floor(b.getTime() / 1000)]);
    }
    for (var di = 0; di < dias.length; di++) {
      var pag = 1, total = 1, vistos = 0;
      while (vistos < total && pag <= 50) {
        var d = await retGet(RT + 'taskcenter/qctask/search_qc_task?ctime_from=' + dias[di][0] + '&ctime_to=' + dias[di][1] + '&pageno=' + pag + '&count=200&task_type=2');
        var l = d.list || []; total = d.total || 0; vistos += l.length;
        l.forEach(function (x) { tasks[x.task_id] = x; });
        if (!l.length) break; pag++;
      }
      retAviso('Buscando avaliações… ' + (dias.length > 1 ? 'dia ' + (di + 1) + ' de ' + dias.length : 'das ' + hi + ' às ' + hf) + ' (' + fmt(Object.keys(tasks).length) + ' QC tasks)', 5 + 20 * (di + 1) / dias.length);
    }
    var lista = Object.keys(tasks).map(function (k) { return tasks[k]; });
    var concluidas = lista.filter(function (x) { return x.task_status === 80; }), abertas = lista.length - concluidas.length;
    if (soLogin) {
      concluidas = concluidas.filter(function (x) { return retLg(x.operator || x.created_by) === soLogin; });
      abertas = lista.filter(function (x) { return x.task_status !== 80 && retLg(x.operator || x.created_by) === soLogin; }).length;
      if (!concluidas.length) return { linhas: [], tasks: 0, abertas: abertas, ris: 0, falhas: 0 };
    }
    if (!concluidas.length) throw new Error('Nenhuma avaliação concluída nesse período.');
    // 2) BR de cada RI, de 100 em 100
    var ris = Array.from(new Set(concluidas.map(function (x) { return x.associated_order; }).filter(Boolean))), br = {};
    for (var i = 0; i < ris.length; i += 100) {
      var a = await retPost(RT + 'riasn/search_asn', { sort_field: '', sort_type: 'asc', pageno: 1, count: 100, inbound_id_list: ris.slice(i, i + 100) });
      (a.list || []).forEach(function (x) { br[x.inbound_id] = x.return_tn || ''; });
      retAviso('Buscando os BRs… ' + Math.min(i + 100, ris.length) + ' de ' + ris.length, 25 + 10 * Math.min(i + 100, ris.length) / ris.length);
    }
    // 3) SKU / quantidade / decisão de cada RI
    var skus = {}, falhas = [];
    await emParalelo(ris, 6, async function (ri) {
      var tudo = [], pg = 1;
      try {
        while (pg <= 10) {
          var s = await retGet(RT + 'riasn/search_asn_sku?pageno=' + pg + '&count=50&inbound_id=' + encodeURIComponent(ri));
          var l = s.list || []; tudo = tudo.concat(l);
          if (l.length < 50) break; pg++;
        }
      } catch (e) { if (/Sessão/.test(e.message)) throw e; falhas.push(ri); }
      skus[ri] = tudo;
    }, function (f, n) { retAviso('Lendo SKU e decisão de cada BR… ' + fmt(f) + ' de ' + fmt(n), 35 + 60 * f / n); });
    // linhas no formato da base RFB (uma por SKU × decisão)
    var porRi = {};
    concluidas.forEach(function (x) { if (!porRi[x.associated_order] || x.ctime > porRi[x.associated_order].ctime) porRi[x.associated_order] = x; });
    var linhas = [];
    ris.forEach(function (ri) {
      var qc = porRi[ri], tn = br[ri] || '', rep = String(qc.operator || qc.created_by || '').split('@')[0];
      var lst = skus[ri] || [];
      if (!lst.length) linhas.push({ t: qc.ctime, tn: tn, sku: '', qtd: '', rep: rep, cond: 'Sem decisão', pct: null, ri: ri, qc: qc.task_id, obs: falhas.indexOf(ri) >= 0 ? 'não consegui ler os SKUs no WMS' : 'RI sem SKU' });
      lst.forEach(function (s) {
        var fl = (s.follow_list && s.follow_list.length) ? s.follow_list : [{ follow_up: null, item_qty: s.expected_count }];
        fl.forEach(function (f) {
          var cond, pct = null, obs = '';
          if (f.follow_up === 4) cond = 'Retorno ao estoque';
          else if (f.follow_up === 8) {
            var k = tn.toUpperCase() + '|' + s.sku_id;
            pct = retAvaria && (k in retAvaria) ? retAvaria[k] : null;
            if (pct !== null) cond = pct > DESCARTE_ACIMA ? 'Descarte' : 'Salvados';
            else if (retAvaria) { cond = 'Salvados'; obs = 'Liquidate sem % de avaria no RI Order Report — conferir'; }
            else { cond = 'Liquidate (sem %)'; obs = 'importe o RI Order Report para separar Salvados x Descarte'; }
          } else { cond = 'Sem decisão'; obs = f.follow_up == null ? '' : 'follow_up ' + f.follow_up; }
          linhas.push({ t: qc.ctime, tn: tn, sku: s.sku_id, qtd: f.item_qty != null ? f.item_qty : '', rep: rep, cond: cond, pct: pct, ri: ri, qc: qc.task_id, obs: obs });
        });
      });
    });
    linhas.sort(function (a, b) { return a.t - b.t; });
    linhas.forEach(function (l) { var dt = dataRecife(l.t); l.sem = semanaISO(dt); l.hora = isoDia(dt) + ' ' + String(dt.getHours()).padStart(2, '0'); });
    return { linhas: linhas, tasks: concluidas.length, abertas: abertas, ris: ris.length, falhas: falhas.length };
  }
  function retResumo(linhas) {
    var sem = {}, rep = {}, hora = {};
    function soma(o, k) { if (!o[k]) o[k] = { linhas: 0, ret: 0, salv: 0, desc: 0, liq: 0, sem: 0 }; return o[k]; }
    linhas.forEach(function (l) {
      [soma(sem, l.sem), soma(rep, l.rep), soma(hora, l.hora)].forEach(function (x) {
        x.linhas++;
        if (l.cond === 'Retorno ao estoque') x.ret++; else if (l.cond === 'Salvados') x.salv++; else if (l.cond === 'Descarte') x.desc++;
        else if (/^Liquidate/.test(l.cond)) x.liq++; else x.sem++;
      });
    });
    return { sem: sem, rep: rep, hora: hora };
  }
  function pctTxt(a, b) { return b ? (100 * a / b).toFixed(1).replace('.', ',') + '%' : '—'; }
  async function retGerar(r, deIso, ateIso) {
    var cab = ['DATA', 'ORIGEM', 'BR', 'SKU', 'QUANTIDADE', 'REP', 'CONDIÇÃO', 'HANDOVER', 'SEMANA', '% AVARIA', 'RI', 'QC TASK', 'CONFERIR'];
    var ls = r.linhas.map(function (l) { return [serialRecife(l.t), { f: '"FAILED DELIVED "', v: 'FAILED DELIVED ' }, l.tn, l.sku, l.qtd, l.rep, l.cond, '', l.sem, l.pct === null ? '' : (l.pct / 100).toFixed(4), l.ri, l.qc, l.obs]; });
    var rs = retResumo(r.linhas);
    var semL = Object.keys(rs.sem).sort(function (a, b) { return a - b; }).map(function (k) { var x = rs.sem[k]; return ['W' + k, x.linhas, x.ret, x.salv, x.desc, x.liq, x.sem, pctTxt(x.ret, x.linhas)]; });
    var repL = Object.keys(rs.rep).sort(function (a, b) { return rs.rep[b].linhas - rs.rep[a].linhas; }).map(function (k) { var x = rs.rep[k]; return [k, x.linhas, x.ret, x.salv, x.desc, x.liq, x.sem, pctTxt(x.ret, x.linhas)]; });
    var cabR = ['Semana', 'Linhas', 'Retorno ao estoque', 'Salvados', 'Descarte', 'Liquidate sem %', 'Sem decisão', '% Retorno'];
    var horL = Object.keys(rs.hora).sort().map(function (k) { var x = rs.hora[k], p = k.split(' '); return [p[0].split('-').reverse().join('/'), p[1] + 'h', x.linhas, x.ret, x.salv, x.desc, x.liq, x.sem, pctTxt(x.ret, x.linhas)]; });
    return gerarXLSX([
      { nome: 'Base RFB', cab: cab, linhas: ls, op: { estiloCel: function (i, j) { return j === 0 ? 12 : j === 9 ? 13 : 0; } } },
      { nome: 'Resumo semanal', cab: cabR, linhas: semL },
      { nome: 'Por hora', cab: ['Data', 'Hora'].concat(cabR.slice(1)), linhas: horL },
      { nome: 'Por avaliador', cab: ['Avaliador'].concat(cabR.slice(1)), linhas: repL }
    ]);
  }
  function retMostrar(r) {
    var rs = retResumo(r.linhas), tot = { linhas: 0, ret: 0, salv: 0, desc: 0, liq: 0, sem: 0 };
    Object.keys(rs.sem).forEach(function (k) { Object.keys(tot).forEach(function (c) { tot[c] += rs.sem[k][c]; }); });
    $('retK1').textContent = fmt(r.tasks); $('retK2').textContent = fmt(tot.linhas); $('retK3').textContent = pctTxt(tot.ret, tot.linhas); $('retK4').textContent = fmt(tot.salv + tot.desc + tot.liq);
    var linha = function (nome, x) { return '<tr><td><b>' + escH(nome) + '</b></td><td class="n">' + fmt(x.linhas) + '</td><td class="n">' + fmt(x.ret) + '</td><td class="n">' + fmt(x.salv) + '</td><td class="n">' + fmt(x.desc) + '</td>' + (tot.liq ? '<td class="n">' + fmt(x.liq) + '</td>' : '') + '<td class="n">' + fmt(x.sem) + '</td><td class="n"><b>' + pctTxt(x.ret, x.linhas) + '</b></td></tr>'; };
    var th = '<tr><th>Semana</th><th>Linhas</th><th>Retorno</th><th>Salvados</th><th>Descarte</th>' + (tot.liq ? '<th>Liquidate sem %</th>' : '') + '<th>Sem decisão</th><th>% Retorno</th></tr>';
    $('retTab').innerHTML = '<table class="tb">' + th + Object.keys(rs.sem).sort(function (a, b) { return a - b; }).map(function (k) { return linha('W' + k, rs.sem[k]); }).join('') + linha('Total', tot) + '</table>';
    var umDia = Object.keys(rs.hora).every(function (k, i, a) { return k.slice(0, 10) === a[0].slice(0, 10); });
    $('retHora').innerHTML = '<table class="tb">' + th.replace('Semana', 'Hora') + Object.keys(rs.hora).sort().map(function (k) { var p = k.split(' '); return linha((umDia ? '' : p[0].slice(8) + '/' + p[0].slice(5, 7) + ' ') + p[1] + 'h', rs.hora[k]); }).join('') + '</table>';
    $('retAval').innerHTML = Object.keys(rs.rep).sort(function (a, b) { return rs.rep[b].linhas - rs.rep[a].linhas; }).map(function (k) { return '<span class="chip">' + escH(k) + ' · ' + fmt(rs.rep[k].linhas) + '</span>'; }).join(' ');
    $('retRes').style.display = 'block';
  }
  function retAtalho(q) {
    var h = new Date(), de = new Date(h), ate = new Date(h), dia = h.getDay() || 7;
    if (q === 'sem') de.setDate(h.getDate() - dia + 1);
    else if (q === 'semp') { de.setDate(h.getDate() - dia - 6); ate.setDate(h.getDate() - dia); }
    else if (q === 'mes') de.setDate(1);
    $('retDe').value = isoDia(de); $('retAte').value = isoDia(ate);
  }
  raiz.querySelectorAll('[data-ret]').forEach(function (b) { b.onclick = function () { retAtalho(b.dataset.ret); }; });
  retAtalho('mes');
  raiz.querySelectorAll('[data-reth]').forEach(function (b) { b.onclick = function () { var p = b.dataset.reth.split('|'); $('retHi').value = p[0]; $('retHf').value = p[1]; var t = /^T[123]$/.test(b.textContent.trim()) ? b.textContent.trim() : ''; $('retTurno').value = t; cfg.retTurnoSel = t; salvarCfg(); retTela(); }; });
  function retArquivo(f) {
    if (!f) return;
    $('retDrop').textContent = 'Lendo ' + f.name + '…';
    f.arrayBuffer().then(function (b) { return retLerAvaria(f.name, new Uint8Array(b)); }).then(function (x) {
      retAvaria = x.mapa; retAvariaNome = f.name;
      $('retDrop').innerHTML = '✅ <b>' + escH(f.name) + '</b><br><small>' + fmt(Object.keys(x.mapa).length) + ' BR+SKU com % de avaria (Liquidate) · clique para trocar</small>';
    }).catch(function (e) { retAvaria = null; $('retDrop').innerHTML = '❌ ' + escH(e.message) + '<br><small>clique para escolher outro</small>'; });
  }
  $('retDrop').onclick = function () { $('retArq').click(); };
  $('retArq').onchange = function () { retArquivo(this.files[0]); this.value = ''; };
  $('retDrop').ondragover = function (e) { e.preventDefault(); this.classList.add('hv'); };
  $('retDrop').ondragleave = function () { this.classList.remove('hv'); };
  $('retDrop').ondrop = function (e) { e.preventDefault(); this.classList.remove('hv'); retArquivo(e.dataTransfer.files[0]); };
  // ---------- pessoal por turno (lista na aba Returns Config da planilha; só o dono edita) ----------
  var RET_DONO_SHA = 'dbfc332caad17602dacb624b11df191033078e16b3570651c7e98b38d2b046af';
  var retMapa = {}, retNomes = {};
  function retLg(x) { return String(x || '').trim().toLowerCase().split('@')[0]; }
  function retCfgAplicar(j, aviso) {
    retMapa = {}; retNomes = {};
    (j.pessoas || []).forEach(function (p) { retMapa[retLg(p[0])] = p[1]; if (p[2]) retNomes[retLg(p[0])] = p[2]; });
    var n = { T1: 0, T2: 0, T3: 0 }; Object.keys(retMapa).forEach(function (k) { n[retMapa[k]]++; });
    $('retCfgSt').innerHTML = 'T1: <b>' + n.T1 + '</b> pessoas · T2: <b>' + n.T2 + '</b> · T3: <b>' + n.T3 + '</b> · lista salva neste painel' + (aviso ? '<br>' + aviso : '');
    retTela();
  }
  function retCfgCarregar() { retCfgAplicar(cfg.retPessoal || { pessoas: [] }); }
  async function retSouDono() { try { return (await sha256(String(prEmailAuto() || '').trim().toLowerCase())) === RET_DONO_SHA; } catch (e) { return false; } }
  retSouDono().then(function (d) { if (d) $('retCfgEdit').style.display = ''; });
  $('retCfgEdit').onclick = function () {
    ['T1', 'T2', 'T3'].forEach(function (t) {
      $('retEd' + t).value = ((cfg.retPessoal && cfg.retPessoal.pessoas) || []).filter(function (p) { return p[1] === t; }).map(function (p) { return (p[3] || p[0]) + (p[2] ? ' ; ' + p[2] : ''); }).join('\n');
    });
    $('retCfgEd').style.display = 'block';
  };
  $('retCfgCancelar').onclick = function () { $('retCfgEd').style.display = 'none'; };
  $('retCfgSalvar').onclick = async function () {
    var b = this, lista = [];
    if (!(await retSouDono())) { $('retCfgSt').textContent = 'Só o dono do painel pode mudar o pessoal dos turnos.'; return; }
    ['T1', 'T2', 'T3'].forEach(function (t) {
      $('retEd' + t).value.split(/\n/).forEach(function (l) { var p = l.split(/[;\t]/); var em = (p[0] || '').trim(); if (em) lista.push([em, t, (p[1] || '').trim()]); });
    });
    var vistos = {}, pess = [];
    lista.forEach(function (x) { var lg = retLg(x[0]); if (!lg || vistos[lg]) return; vistos[lg] = 1; pess.push([lg, x[1], x[2], x[0].toLowerCase()]); });
    cfg.retPessoal = { pessoas: pess, em: Date.now() }; salvarCfg();
    $('retCfgEd').style.display = 'none';
    retCfgAplicar(cfg.retPessoal, '✅ Salvo: ' + pess.length + ' pessoas.');
    if (SUP && cfg.ctAdmin && typeof ctPublicar === 'function') ctPublicar(true);
  };
  $('retTurno').value = cfg.retTurnoSel || '';
  $('retTurno').onchange = function () { cfg.retTurnoSel = this.value; salvarCfg(); retTela(); };
  function retFiltradas() {
    if (!retR) return [];
    var t = $('retTurno').value; if (!t) return retR.linhas;
    return retR.linhas.filter(function (l) { return retMapa[retLg(l.rep)] === t; });
  }
  function retQtdQC(ls) { var o = {}; ls.forEach(function (l) { o[l.qc] = 1; }); return Object.keys(o).length; }
  function retPessoas() {
    var t = $('retTurno').value, por = {};
    retR.linhas.forEach(function (l) { var k = retLg(l.rep); if (!por[k]) por[k] = { qc: {}, linhas: 0, ret: 0 }; por[k].qc[l.qc] = 1; por[k].linhas++; if (l.cond === 'Retorno ao estoque') por[k].ret++; });
    var ks = Object.keys(por).sort(function (a, b) { var da = t && retMapa[a] === t ? 0 : 1, db = t && retMapa[b] === t ? 0 : 1; return da - db || Object.keys(por[b].qc).length - Object.keys(por[a].qc).length; });
    var tot = { q: 0, l: 0, r: 0 }, sel = { q: 0, l: 0, r: 0 };
    var corpo = ks.map(function (k) {
      var x = por[k], q = Object.keys(x.qc).length, tc = retMapa[k] || '', dentro = !t || tc === t;
      tot.q += q; tot.l += x.linhas; tot.r += x.ret; if (dentro) { sel.q += q; sel.l += x.linhas; sel.r += x.ret; }
      return '<tr' + (dentro ? '' : ' style="opacity:.45"') + '><td><b>' + escH(retNomes[k] || k) + '</b>' + (retNomes[k] ? ' <small>' + escH(k) + '</small>' : '') + '</td><td>' + (tc || '⚠️ sem turno') + '</td><td class="n"><b>' + fmt(q) + '</b></td><td class="n">' + fmt(x.linhas) + '</td><td class="n">' + pctTxt(x.ret, x.linhas) + '</td></tr>';
    }).join('');
    var lt = function (nome, x) { return '<tr style="background:#f1f2f4"><td><b>' + nome + '</b></td><td></td><td class="n"><b>' + fmt(x.q) + '</b></td><td class="n"><b>' + fmt(x.l) + '</b></td><td class="n"><b>' + pctTxt(x.r, x.l) + '</b></td></tr>'; };
    $('retPess').innerHTML = '<table class="tb"><tr><th>Pessoa</th><th>Turno</th><th>Avaliações</th><th>Linhas</th><th>% Retorno</th></tr>' + corpo +
      (t ? lt('Total do ' + t, sel) : '') + lt('Total geral (todos no horário)', tot) + '</table>' +
      (t ? '<div class="dica">Apagadinhos = avaliaram nesse horário mas são de outro turno (ou sem turno). Ficam fora do copiar e dos números do ' + t + '.</div>' : '');
    return { tot: tot, sel: sel };
  }
  function retTela() {
    if (!retR) return;
    var f = retFiltradas(), t = $('retTurno').value;
    retUltimo = null;
    retMostrar({ linhas: f, tasks: retQtdQC(f) });
    var ps = retPessoas();
    $('retK1l').textContent = t ? 'Avaliações do ' + t + ' · total no horário (todos): ' + fmt(ps.tot.q) : 'Avaliações (QC concluídas)';
    retPrev();
  }
  retCfgCarregar();

  // ---------- copiar pra colar na planilha (sem jogar 1 por 1) ----------
  var retCab = ['DATA', 'ORIGEM', 'BR', 'SKU', 'QUANTIDADE', 'REP', 'CONDIÇÃO', 'HANDOVER', 'SEMANA', '% AVARIA', 'RI', 'QC TASK', 'CONFERIR'];
  var retR = null, retPar = null;
  function retColadas() { var c = cfg.retColadas || {}, lim = Date.now() - 15 * 86400000; Object.keys(c).forEach(function (k) { if (c[k] < lim) delete c[k]; }); cfg.retColadas = c; return c; }
  function retChave(l) { return l.qc + '|' + l.sku + '|' + l.cond; }
  function retNovas() { var c = retColadas(); return retFiltradas().filter(function (l) { return !c[retChave(l)]; }); }
  function retLinhaTxt(l, extra) {
    var limpa = function (v) { return String(v == null ? '' : v).replace(/[\t\r\n]+/g, ' '); };
    var v = [txtData(dataRecife(l.t)), 'FAILED DELIVED ', l.tn, l.sku, l.qtd, l.rep, l.cond, '', l.sem, l.pct === null ? '' : l.pct.toFixed(1).replace('.', ',') + '%'];
    if (extra) v = v.concat([l.ri, l.qc, l.obs]);
    return v.map(limpa).join('\t');
  }
  async function retCopiarTxt(txt) {
    try { await navigator.clipboard.writeText(txt); return true; } catch (e) {}
    var ta = document.createElement('textarea'); ta.value = txt; ta.style.cssText = 'position:fixed;left:-9999px'; document.body.appendChild(ta); ta.select();
    var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} ta.remove(); return ok;
  }
  async function retCopiar(ls, marcar) {
    if (!ls.length) { $('retCopSt').innerHTML = 'Nada novo pra copiar — tudo já foi colado. ✅'; return; }
    var extra = $('retExtra').checked, txt = ($('retCab').checked ? (extra ? retCab : retCab.slice(0, 10)).join('\t') + '\n' : '') + ls.map(function (l) { return retLinhaTxt(l, extra); }).join('\n');
    if (!(await retCopiarTxt(txt))) { $('retCopSt').innerHTML = '❌ O navegador não deixou copiar. Tente de novo clicando no botão.'; return; }
    if (marcar) { var c = retColadas(), t = Date.now(); ls.forEach(function (l) { c[retChave(l)] = t; }); salvarCfg(); }
    $('retCopSt').innerHTML = '✅ <b>' + fmt(ls.length) + ' linhas copiadas.</b> Agora é só ir na planilha, clicar na primeira linha vazia da coluna DATA e apertar <b>Ctrl+V</b>.';
    retPrev();
  }
  function retPrev() {
    if (!retR) return;
    var c = retColadas(), n = retNovas().length;
    $('retCopNovas').textContent = '📋 Copiar só as novas (' + fmt(n) + ')';
    var fl = retFiltradas(), ult = fl.slice(-60).reverse();
    $('retPrev').innerHTML = '<table class="tb"><tr><th></th>' + retCab.slice(0, 7).concat(['SEMANA']).map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' +
      ult.map(function (l) { var nova = !c[retChave(l)]; return '<tr' + (nova ? '' : ' style="opacity:.5"') + '><td>' + (nova ? '🆕' : '✔️') + '</td><td>' + escH(txtData(dataRecife(l.t))) + '</td><td>FAILED DELIVED</td><td>' + escH(l.tn) + '</td><td>' + escH(l.sku) + '</td><td class="n">' + escH(l.qtd) + '</td><td>' + escH(l.rep) + '</td><td>' + escH(l.cond) + '</td><td class="n">' + l.sem + '</td></tr>'; }).join('') + '</table>' +
      (fl.length > 60 ? '<div class="dica">Mostrando as 60 mais recentes de ' + fmt(fl.length) + ' (o copiar pega todas).</div>' : '');
  }
  $('retCopNovas').onclick = function () { retCopiar(retNovas(), true); };
  $('retCopTudo').onclick = function () { retCopiar(retFiltradas(), true); };
  $('retMarcar').onclick = function () { if (!retR) return; var c = retColadas(), t = Date.now(); retFiltradas().forEach(function (l) { c[retChave(l)] = t; }); salvarCfg(); retPrev(); $('retCopSt').textContent = 'Tudo marcado como colado. Só as próximas avaliações vão aparecer como novas.'; };
  $('retCab').checked = !!cfg.retCabOn; $('retExtra').checked = !!cfg.retExtraOn;
  $('retCab').onchange = function () { cfg.retCabOn = this.checked; salvarCfg(); };
  $('retExtra').onchange = function () { cfg.retExtraOn = this.checked; salvarCfg(); };

  async function retRodar(de, ate, hi, hf, auto) {
    var r = await retPuxar(de, ate, hi, hf);
    retR = r; retPar = { de: de, ate: ate, hi: hi, hf: hf };
    retTela();
    var tsel = $('retTurno').value, fl = retFiltradas();
    retAviso((auto ? '🔄 ' + new Date().toLocaleTimeString('pt-BR').slice(0, 5) + ' · ' : '✅ ') + (tsel ? tsel + ': ' + fmt(retQtdQC(fl)) + ' avaliações → ' + fmt(fl.length) + ' linhas (total no horário: ' + fmt(r.tasks) + ') · ' : fmt(r.tasks) + ' avaliações → ' + fmt(r.linhas.length) + ' linhas · ') + fmt(retNovas().length) + ' novas pra colar' + (r.abertas ? ' · ' + r.abertas + ' QC ainda abertas (fora)' : '') + (r.falhas ? ' · ⚠️ ' + r.falhas + ' RIs não leram' : ''), 100);
    return r;
  }
  // automático: puxa hoje na janela escolhida (T3 depois da meia-noite = janela que começou ontem)
  var retTimer = null, retRodando = false;
  function retJanelaHoje() {
    var hi = $('retHi').value || '00:00', hf = $('retHf').value || '23:59', a = new Date(), m = a.getHours() * 60 + a.getMinutes();
    var pi = hi.split(':').map(Number), pf = hf.split(':').map(Number), mi = pi[0] * 60 + pi[1], mf = pf[0] * 60 + pf[1];
    if (mf < mi && m <= mf) a.setDate(a.getDate() - 1);
    return { dia: isoDia(a), hi: hi, hf: hf };
  }
  async function retCicloAuto() {
    if (retRodando) return; retRodando = true;
    try { var j = retJanelaHoje(); $('retDe').value = j.dia; $('retAte').value = j.dia; await retRodar(j.dia, j.dia, j.hi, j.hf, true); }
    catch (e) { retAviso('🔄 ' + e.message + ' (tento de novo no próximo ciclo)', 0); }
    retRodando = false;
  }
  function retAutoLigar(on) {
    clearInterval(retTimer); retTimer = null; cfg.retAutoOn = on; salvarCfg();
    if (!on) { $('retAutoSt').innerHTML = 'Automático desligado.'; return; }
    var min = Math.max(3, Math.min(60, Number($('retAutoMin').value) || 10)); cfg.retAutoMin = min;
    retTimer = setInterval(retCicloAuto, min * 60000);
    $('retAutoSt').innerHTML = '🔄 Ligado: puxa a cada ' + min + ' min (' + ($('retHi').value || '00:00') + ' → ' + ($('retHf').value || '23:59') + '). Deixe o WMS aberto; quando quiser, clique em <b>Copiar só as novas</b> e cole na planilha.';
    retCicloAuto();
  }
  if (cfg.retAutoMin) $('retAutoMin').value = cfg.retAutoMin;
  if (cfg.retHi) { $('retHi').value = cfg.retHi; $('retHf').value = cfg.retHf; }
  $('retAuto').onchange = function () { cfg.retHi = $('retHi').value; cfg.retHf = $('retHf').value; retAutoLigar(this.checked); };
  $('retAutoMin').onchange = function () { if ($('retAuto').checked) retAutoLigar(true); };
  if (SUP && cfg.retAutoOn) { $('retAuto').checked = true; setTimeout(function () { retAutoLigar(true); }, 4000); }

  $('retGo').onclick = async function () {
    var b = this, de = $('retDe').value, ate = $('retAte').value, hi = $('retHi').value || '00:00', hf = $('retHf').value || '23:59', todoDia = hi === '00:00' && hf === '23:59';
    if (!de || !ate) { retAviso('Escolha as datas.', 0); return; }
    b.disabled = true; $('retRes').style.display = 'none';
    try {
      retAviso('Começando…', 2);
      cfg.retHi = hi; cfg.retHf = hf; salvarCfg();
      await retRodar(de, ate, hi, hf, false);
    } catch (e) { retAviso('❌ ' + e.message, 0); }
    b.disabled = false;
  };
  $('retBaixar').onclick = async function () {
    if (!retR) return;
    if (!retUltimo) { var p = retPar, todo = p.hi === '00:00' && p.hf === '23:59'; var tsel = $('retTurno').value; retUltimo = { blob: await retGerar({ linhas: retFiltradas() }, p.de, p.ate), nome: 'Avaliados Returns PE ' + (tsel ? tsel + ' ' : '') + ddmm(p.de) + (p.de !== p.ate ? ' a ' + ddmm(p.ate) : '') + (todo ? '' : ' ' + p.hi.replace(':', 'h') + '-' + p.hf.replace(':', 'h')) + '.xlsx' }; }
    baixarBlob(retUltimo.blob, retUltimo.nome);
  };

  /* ===================== AVALIADOS RETURNS DA PESSOA (operação) ===================== */
  // quem está logado no WMS: e-mail guardado, ou o que aparece nos dados de login do WMS neste navegador
  function meuEmailWms() {
    if (cfg.meuEmail) return cfg.meuEmail;
    var re = /[a-z0-9._%+-]+@(?:shopee\.com(?:\.br)?|shopeemobile-external\.com|wms-br-bpo\.com)/ig, pts = {};
    [localStorage, sessionStorage].forEach(function (st) {
      try { for (var i = 0; i < st.length; i++) { var k = st.key(i); if (/painel/i.test(k)) continue; (String(st.getItem(k) || '').match(re) || []).forEach(function (e) { e = e.toLowerCase(); pts[e] = (pts[e] || 0) + (/user|account|login|profile|info|auth|staff/i.test(k) ? 10 : 1); }); } } catch (e) {}
    });
    try { (decodeURIComponent(document.cookie).match(re) || []).forEach(function (e) { e = e.toLowerCase(); pts[e] = (pts[e] || 0) + 5; }); } catch (e) {}
    return Object.keys(pts).sort(function (a, b) { return pts[b] - pts[a]; })[0] || '';
  }
  var rmR = null, rmAlvo = '', rmEhEu = true, rmRodando = false, rmUlt = 0;
  function rmAviso(t, pct) { $('rmProg').classList.add('on'); $('rmSt').textContent = t; if (pct != null) $('rmBarra').style.width = Math.min(100, pct) + '%'; }
  function rmQuemTxt() {
    var lg = retLg(rmAlvo);
    $('rmQuem').innerHTML = lg ? 'Mostrando: <b>' + escH(rmAlvo) + '</b>' + (rmEhEu ? ' (você)' : ' · <a href="#" id="rmVoltar">voltar para as minhas</a>') : '⚠️ Não consegui descobrir o seu login do WMS. Digite o seu e-mail na barra e clique em <b>💾 Sou eu</b> (só precisa uma vez).';
    var v = $('rmVoltar'); if (v) v.onclick = function (e) { e.preventDefault(); $('rmEu').onclick(); };
  }
  async function rmPuxar() {
    var lg = retLg(rmAlvo); rmQuemTxt();
    if (!lg || rmRodando) return;
    rmRodando = true; retAvisoAlt = rmAviso;
    var dia = $('rmDia').value || isoDia(new Date());
    try {
      var r = await retPuxar(dia, dia, '00:00', '23:59', lg);
      rmR = r; rmUlt = Date.now(); rmTela();
      rmAviso('✅ ' + new Date().toLocaleTimeString('pt-BR').slice(0, 5) + ' · ' + fmt(r.tasks) + ' avaliações de ' + lg + ' em ' + dia.split('-').reverse().join('/') + (r.abertas ? ' · ' + r.abertas + ' ainda abertas' : ''), 100);
    } catch (e) { rmAviso('❌ ' + e.message, 0); }
    finally { retAvisoAlt = null; rmRodando = false; }
  }
  function rmTela() {
    var r = rmR; if (!r) return;
    $('rmRes').style.display = 'block';
    var t = { ret: 0, sd: 0 }, porH = {};
    t.pc = 0;
    r.linhas.forEach(function (l) { var h = l.hora.slice(11); porH[h] = porH[h] || { qc: {}, n: 0, ret: 0, pc: 0 }; if (l.cond === 'Retorno ao estoque') { var q = Number(l.qtd) || 0; t.ret++; t.pc += q; porH[h].ret++; porH[h].pc += q; } if (/Salvados|Descarte|Liquidate/.test(l.cond)) t.sd++; porH[h].qc[l.qc] = 1; porH[h].n++; });
    $('rmK1').textContent = fmt(r.tasks); $('rmK2').textContent = fmt(r.linhas.length); $('rmK3').textContent = fmt(t.pc) + (t.pc === 1 ? ' peça' : ' peças'); $('rmK3l').textContent = 'Voltou pro estoque · ' + fmt(t.ret) + ' linhas · ' + pctTxt(t.ret, r.linhas.length); $('rmK4').textContent = fmt(t.sd);
    var hs = Object.keys(porH).sort();
    $('rmHora').innerHTML = hs.length ? '<table class="tb"><tr><th>Hora</th>' + hs.map(function (h) { return '<th>' + h + 'h</th>'; }).join('') + '<th>Total</th></tr>' +
      '<tr><td><b>Avaliações</b></td>' + hs.map(function (h) { return '<td class="n">' + Object.keys(porH[h].qc).length + '</td>'; }).join('') + '<td class="n"><b>' + fmt(r.tasks) + '</b></td></tr>' +
      '<tr><td>Linhas</td>' + hs.map(function (h) { return '<td class="n">' + porH[h].n + '</td>'; }).join('') + '<td class="n"><b>' + fmt(r.linhas.length) + '</b></td></tr>' +
      '<tr><td>Voltou pro estoque (peças)</td>' + hs.map(function (h) { return '<td class="n">' + porH[h].pc + '</td>'; }).join('') + '<td class="n"><b>' + fmt(t.pc) + '</b></td></tr></table>' : '<div class="dica">Nenhuma avaliação concluída nesse dia.</div>';
    var c = retColadas(), novas = r.linhas.filter(function (l) { return !c[retChave(l)]; }).length;
    $('rmCopNovas').textContent = '📋 Copiar só as novas (' + fmt(novas) + ')';
    $('rmPrev').innerHTML = r.linhas.length ? '<table class="tb"><tr><th></th><th>DATA</th><th>BR</th><th>SKU</th><th>QTD</th><th>CONDIÇÃO</th></tr>' + r.linhas.slice().reverse().slice(0, 80).map(function (l) {
      var nova = !c[retChave(l)];
      return '<tr' + (nova ? '' : ' style="opacity:.5"') + '><td>' + (nova ? '🆕' : '✔️') + '</td><td>' + escH(txtData(dataRecife(l.t))) + '</td><td>' + escH(l.tn) + '</td><td>' + escH(l.sku) + '</td><td class="n">' + escH(l.qtd) + '</td><td>' + escH(l.cond) + '</td></tr>';
    }).join('') + '</table>' : '';
  }
  async function rmCopiar(ls) {
    if (!ls.length) { $('rmCopSt').innerHTML = 'Nada novo pra copiar — tudo já foi colado. ✅'; return; }
    var txt = ($('rmCab').checked ? retCab.slice(0, 10).join('\t') + '\n' : '') + ls.map(function (l) { return retLinhaTxt(l, false); }).join('\n');
    if (!(await retCopiarTxt(txt))) { $('rmCopSt').textContent = '❌ O navegador não deixou copiar. Clique no botão de novo.'; return; }
    var c = retColadas(), t = Date.now(); ls.forEach(function (l) { c[retChave(l)] = t; }); salvarCfg();
    $('rmCopSt').innerHTML = '✅ <b>' + fmt(ls.length) + ' linhas copiadas.</b> Vá na planilha, clique na primeira linha vazia da coluna DATA e aperte <b>Ctrl+V</b>.';
    rmTela();
  }
  $('rmCopNovas').onclick = function () { if (!rmR) return; var c = retColadas(); rmCopiar(rmR.linhas.filter(function (l) { return !c[retChave(l)]; })); };
  $('rmCopTudo').onclick = function () { if (rmR) rmCopiar(rmR.linhas); };
  $('rmIr').onclick = function () { var v = $('rmBusca').value.trim().toLowerCase(); if (!v) return; rmAlvo = v; rmEhEu = retLg(v) === retLg(meuEmailWms()); rmR = null; $('rmRes').style.display = 'none'; rmPuxar(); };
  $('rmBusca').addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Enter') $('rmIr').onclick(); });
  ['keyup', 'keypress'].forEach(function (ev) { $('rmBusca').addEventListener(ev, function (e) { e.stopPropagation(); }); });
  $('rmEu').onclick = function () { rmAlvo = meuEmailWms(); rmEhEu = true; $('rmBusca').value = ''; rmR = null; $('rmRes').style.display = 'none'; rmPuxar(); };
  $('rmSou').onclick = function () { var v = $('rmBusca').value.trim().toLowerCase(); if (!v) { $('rmQuem').innerHTML = 'Digite o seu e-mail do WMS na barra e clique em <b>💾 Sou eu</b>.'; return; } cfg.meuEmail = v; salvarCfg(); $('rmEu').onclick(); };
  $('rmDia').value = isoDia(new Date());
  $('rmDia').onchange = function () { rmPuxar(); };
  raiz.querySelectorAll('[data-rmd]').forEach(function (b) { b.onclick = function () { var d = new Date(); d.setDate(d.getDate() - Number(b.dataset.rmd)); $('rmDia').value = isoDia(d); rmPuxar(); }; });
  $('rmAuto').checked = cfg.rmAuto !== false;
  $('rmAuto').onchange = function () { cfg.rmAuto = this.checked; salvarCfg(); };
  rmAlvo = meuEmailWms(); rmQuemTxt();
  // abre a aba → puxa (se faz mais de 2 min); com ela aberta, atualiza a cada 5 min
  raiz.querySelector('.mi[data-v="retme"]').addEventListener('click', function () { if (!rmR || Date.now() - rmUlt > 120000) rmPuxar(); });
  setInterval(function () { if ($('rmAuto').checked && $('v-retme').classList.contains('on') && !$('app').classList.contains('oculto') && Date.now() - rmUlt >= 290000) rmPuxar(); }, 30000);

  /* ===================== ALOCAÇÃO (Staff Allocation + Staff Tracking do WMS) ===================== */
  var DS = '/api/v2/apps/dashboard/labor/dsstaff/';
  function alLg(x) { return String(x || '').trim().toLowerCase().split('@')[0]; }
  function alPess() { return (cfg.alPessoal || []); }   // [[email, nome], ...]
  function alNome(p) { return p[1] || alLg(p[0]); }
  function hhmm(u) { if (!u) return '—'; var d = new Date(u * 1000); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }
  function dur(sg) { sg = Math.max(0, Math.round(sg || 0)); var h = Math.floor(sg / 3600), m = Math.floor(sg % 3600 / 60); return h + 'h' + String(m).padStart(2, '0'); }
  async function alGet(c) { for (var t = 1; ; t++) { try { return await wms('GET', c); } catch (e) { if (/Sessão|permiss|Permission/i.test(e.message) || t >= 3) throw e; await esperar(1200 * t); } } }
  // todo mundo que está com scan in agora (aba TOTAL do Staff Allocation)
  async function alAlocacao() {
    var todos = [], pg = 1, n = 100, total = 1;
    while (todos.length < total && pg <= 40) {
      var d;
      try { d = await alGet(DS + 'search_staff_allocation?activity_operation=1&pageno=' + pg + '&count=' + n); }
      catch (e) { if (n !== 24 && pg === 1 && !/Sessão/.test(e.message)) { n = 24; continue; } throw e; }
      var l = d.list || []; total = d.total || 0; todos = todos.concat(l);
      if (!l.length) break; pg++;
    }
    return todos;
  }
  // staff_no de cada e-mail (fica guardado)
  async function alStaffNo(email) {
    var em = String(email).toLowerCase(), cache = cfg.alStaffNo || (cfg.alStaffNo = {});
    if (cache[em]) return cache[em];
    var d = await alGet(DS + 'search_staff_no?key=' + encodeURIComponent(alLg(em)) + '&pageno=1&count=10');
    var x = (d.list || []).filter(function (s) { return String(s.staff_email).toLowerCase() === em || alLg(s.staff_email) === alLg(em); })[0];
    if (x) { cache[em] = x.staff_no; salvarCfg(); return x.staff_no; }
    return null;
  }
  async function alTracking(email, de, ate) {
    var no = await alStaffNo(email); if (!no) return { erro: 'não achei no WMS' };
    var d = await alGet(DS + 'search_staff_tracking?staff_no=' + no + '&from_time=' + de + '&to_time=' + ate + '&pageno=1&count=24');
    var l = d.list || [];
    if (!l.length) return { vazio: true, staff_no: no };
    var r = { staff_no: no, work: 0, brk: 0, wh: 0, idle: 0, ret: 0, inb: 0, outb: 0, inv: 0, oth: 0, sin: 0, sout: 0 };
    l.forEach(function (x) {
      r.work += x.work_time || 0; r.brk += x.break_time || 0; r.wh += x.warehouse_time || 0; r.idle += x.idle_time || 0; r.ret += x.return_inbound_time || 0;
      r.inb += x.inbound_time || 0; r.outb += x.outbound_time || 0; r.inv += x.inventory_time || 0; r.oth += x.others_time || 0;
      if (x.scan_in_time && (!r.sin || x.scan_in_time < r.sin)) r.sin = x.scan_in_time;
      if (x.scan_out_time && x.scan_out_time > r.sout) r.sout = x.scan_out_time;
    });
    return r;
  }

  // ---------- lista do meu pessoal (só o dono edita; fica salva neste painel) ----------
  function alPessTela() {
    var ps = alPess();
    $('alPessSt').innerHTML = ps.length ? '<b>' + ps.length + '</b> pessoas na lista.' : 'Nenhuma pessoa na lista ainda.';
    $('alChips').innerHTML = ps.map(function (p) { return '<span class="chip">' + escH(alNome(p)) + '</span>'; }).join(' ');
    $('alLista').value = ps.map(function (p) { return p[0] + (p[1] ? ' ; ' + p[1] : ''); }).join('\n');
  }
  retSouDono().then(function (d) { $('alEdArea').style.display = d ? 'block' : 'none'; $('alSoDono').style.display = d ? 'none' : 'block'; });
  $('alSalvar').onclick = async function () {
    if (!(await retSouDono())) { $('alEdSt').textContent = 'Só o dono do painel pode mudar essa lista.'; return; }
    var vistos = {}, ps = [];
    $('alLista').value.split(/\n/).forEach(function (l) {
      var p = l.split(/[;\t]/), em = (p[0] || '').trim().toLowerCase(), lg = alLg(em);
      if (!lg || vistos[lg]) return; vistos[lg] = 1; ps.push([em, (p[1] || '').trim()]);
    });
    cfg.alPessoal = ps; salvarCfg(); alPessTela();
    $('alEdSt').innerHTML = '✅ Lista salva: ' + ps.length + ' pessoas.';
    if (cfg.ctAdmin) ctPublicar(true);
    if (alTRon) alAtualizar();
  };
  // quem fez avaliação de Returns (QC) no dia/horário do item 2 → entra na lista (falta clicar Salvar)
  async function alQC(de, ate) {
    var tasks = {}, pag = 1, total = 1, vistos = 0;
    while (vistos < total && pag <= 50) {
      var d = await alGet('/api/apps/process/returninbound/taskcenter/qctask/search_qc_task?ctime_from=' + de + '&ctime_to=' + ate + '&pageno=' + pag + '&count=200&task_type=2');
      var l = d.list || []; total = d.total || 0; vistos += l.length;
      l.forEach(function (x) { if (x.task_status === 80) tasks[x.task_id] = String(x.operator || x.created_by || '').toLowerCase(); });
      if (!l.length) break; pag++;
    }
    var por = {}; Object.keys(tasks).forEach(function (k) { var em = tasks[k]; if (em) por[em] = (por[em] || 0) + 1; });
    return por;
  }
  function alJanelas() {
    var de = $('alDe').value || isoDia(new Date()), ate = $('alAte').value || de, hi = $('alHi').value || '00:00', hf = $('alHf').value || '23:59';
    if (ate < de) { var t = de; de = ate; ate = t; }
    var pi = hi.split(':').map(Number), pf = hf.split(':').map(Number), vira = pf[0] * 60 + pf[1] < pi[0] * 60 + pi[1], agora = Math.floor(Date.now() / 1000), out = [];
    for (var d = diaLocal(de); isoDia(d) <= ate && out.length < 62; d.setDate(d.getDate() + 1)) {
      var a = Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate(), pi[0], pi[1], 0).getTime() / 1000), b = Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate() + (vira ? 1 : 0), pf[0], pf[1], 59).getTime() / 1000);
      if (a < agora) out.push({ dia: isoDia(d), de: a, ate: Math.min(b, agora) });
    }
    return out;
  }
  function alJanela() {
    var dia = $('alDe').value || isoDia(new Date()), hi = $('alHi').value || '00:00', hf = $('alHf').value || '23:59';
    var pi = hi.split(':').map(Number), pf = hf.split(':').map(Number), z = dia.split('-').map(Number), vira = pf[0] * 60 + pf[1] < pi[0] * 60 + pi[1];
    var a = Math.floor(new Date(z[0], z[1] - 1, z[2], pi[0], pi[1], 0).getTime() / 1000), b = Math.floor(new Date(z[0], z[1] - 1, z[2] + (vira ? 1 : 0), pf[0], pf[1], 59).getTime() / 1000);
    return { de: a, ate: Math.min(b, Math.floor(Date.now() / 1000)), fimJanela: b, txt: dia.split('-').reverse().join('/') + ' ' + hi + '→' + hf };
  }
  $('alPuxRet').onclick = async function () {
    var b = this; b.disabled = true; $('alEdSt').textContent = 'Buscando quem avaliou Returns…';
    try {
      var js = alJanelas(), por = {}, j = { txt: ($('alDe').value || '').split('-').reverse().join('/') + ' a ' + ($('alAte').value || '').split('-').reverse().join('/') };
      if (!js.length) throw new Error('Esse período ainda não começou.');
      for (var i = 0; i < js.length; i++) { var pd = await alQC(js[i].de, js[i].ate); Object.keys(pd).forEach(function (k) { por[k] = (por[k] || 0) + pd[k]; }); }
      var atuais = {}, add = 0, linhas = $('alLista').value.split(/\n/).filter(function (l) { return l.trim(); });
      linhas.forEach(function (l) { atuais[alLg(l.split(/[;\t]/)[0])] = 1; });
      Object.keys(por).sort(function (x, y) { return por[y] - por[x]; }).forEach(function (em) { if (!atuais[alLg(em)]) { linhas.push(em); atuais[alLg(em)] = 1; add++; } });
      $('alLista').value = linhas.join('\n');
      $('alEdSt').innerHTML = Object.keys(por).length + ' pessoas avaliaram Returns em ' + j.txt + ' · <b>' + add + ' novas</b> colocadas na lista. Confira e clique em <b>Salvar lista</b>.';
    } catch (e) { $('alEdSt').textContent = '❌ ' + e.message; }
    b.disabled = false;
  };

  // ---------- tempo real ----------
  var alTRon = false, alTimer = null, alRodando = false, alForaCache = {};
  function alStatus(x) {
    var a = String(x.act_name || '');
    if (/^idle$/i.test(a)) return { k: 'idle', t: '🟡 Idle' };
    if (/break|meal|lunch|rest/i.test(a)) return { k: 'brk', t: '☕ ' + a };
    return { k: 'trab', t: '🟢 ' + a };
  }
  // início do IDLE atual (histórico do Staff Tracking): o IDLE mais recente sem outra atividade depois
  async function alIdleInicio(no, agora) {
    var d = await alGet(DS + 'search_staff_tracking_history?staff_no=' + no + '&from_time=' + (agora - 8 * 3600) + '&to_time=' + agora);
    var l = (d.list || []).slice().sort(function (a, b) { return b.ctime - a.ctime; }), i = 0, ini = 0;
    while (i < l.length && /^idle$/i.test(l[i].act_name)) { ini = l[i].ctime; i++; }
    return ini ? { ini: ini, ant: l[i] ? l[i].act_name : '' } : null;
  }
  function qiTurno(lg) {
    if (typeof retMapa !== 'undefined' && retMapa[lg]) return retMapa[lg];
    var d = new Date(), m = d.getHours() * 60 + d.getMinutes();
    return m >= 360 && m < 732 ? 'T1' : m >= 732 && m <= 1296 ? 'T2' : 'T3';
  }
  var QI_HOST = /^https:\/\/(([a-z0-9-]+\.)*dpaixao\.site|136-248-106-228\.sslip\.io)\//i;
  function qiPronto() {
    var app = String(window[G.app] || '');
    if (!(temApp && /^ext-/.test(app) && !menorV(app.slice(4), '1.3.0'))) return 'Atualize a extensão Qualidade Sup (versão 1.3 ou mais nova) em dpaixao.site/qualidadesup.';
    if (!cfg.qiUrl) return 'Falta o link do Qualito.'; if (!cfg.qiTok) return 'Falta o token do Qualito.';
    return '';
  }
  async function qiEnviar(eventos, teste) {
    var falta = qiPronto(); if (falta) throw new Error(falta);
    var tol = Math.max(1, Number(cfg.qiTol) || 3);
    var r = await ponte('qualito', { url: cfg.qiUrl, token: cfg.qiTok, corpo: JSON.stringify({ whs: 'BRFPE1', enviado_em: Math.floor(Date.now() / 1000), tolerancia_min: tol, teste: !!teste, eventos: eventos }) }), j = null;
    try { j = JSON.parse(r.texto); } catch (e) {}
    if (r.status === 401) throw new Error('Token recusado pelo Qualito (401).');
    if (r.status !== 200 || !j || !j.ok) throw new Error('Qualito respondeu ' + r.status + (j && j.erro ? ': ' + j.erro : ''));
    return j;
  }
  async function alAtualizar() {
    if (alRodando) return; alRodando = true;
    try {
      var ps = alPess();
      if (!ps.length) { $('alTRSt').textContent = 'Coloque o seu pessoal na lista da direita.'; return; }
      var todos = await alAlocacao(), mapa = {};
      todos.forEach(function (x) { mapa[alLg(x.staff_email)] = x; });
      var agora = Math.floor(Date.now() / 1000), cont = { trab: 0, idle: 0, brk: 0, fora: 0 }, linhas = [];
      var fora = ps.filter(function (p) { return !mapa[alLg(p[0])]; });
      // quem não está no Staff Allocation: busca o último scan in / scan out (guardado por 5 min)
      await emParalelo(fora, 4, async function (p) {
        var c = alForaCache[p[0]]; if (c && agora - c.em < 300) return;
        try { alForaCache[p[0]] = { em: agora, r: await alTracking(p[0], agora - 30 * 3600, agora) }; } catch (e) { if (/Sessão/.test(e.message)) throw e; alForaCache[p[0]] = { em: agora, r: { erro: e.message } }; }
      });
      // quem está em IDLE: desde quando
      var idles = ps.filter(function (p) { var x = mapa[alLg(p[0])]; return x && x.staff_no && alStatus(x).k === 'idle'; }), ini = {};
      await emParalelo(idles, 3, async function (p) { var x = mapa[alLg(p[0])]; try { ini[x.staff_no] = await alIdleInicio(x.staff_no, agora); } catch (e) { if (/Sessão/.test(e.message)) throw e; } });
      var tol = Math.max(1, Number(cfg.qiTol) || 3), alertas = [];
      ps.forEach(function (p) {
        var x = mapa[alLg(p[0])];
        if (x) {
          var st = alStatus(x); cont[st.k]++;
          var ii = st.k === 'idle' ? ini[x.staff_no] : null;
          if (ii) {
            var mins = (agora - ii.ini) / 60; st.t = '🟡 Idle há ' + Math.floor(mins) + ' min' + (mins >= tol ? ' 🚨' : '');
            if (mins >= tol) alertas.push({ id: x.staff_no + '-' + ii.ini, staff_no: x.staff_no, email: String(x.staff_email || p[0]).toLowerCase(), login: alLg(x.staff_email || p[0]), nome: alNome(p), turno: qiTurno(alLg(p[0])), inicio_idle: ii.ini, minutos: Math.round(mins * 10) / 10, atividade_anterior: ii.ant || x.last_act_name || '' });
          }
          if (x.staff_no) { cfg.alStaffNo = cfg.alStaffNo || {}; cfg.alStaffNo[p[0].toLowerCase()] = x.staff_no; }
          linhas.push({ o: st.k === 'idle' ? 0 : st.k === 'brk' ? 1 : 2, h: '<tr' + (st.k === 'idle' ? ' style="background:#fff7e6"' : '') + '><td><b>' + escH(alNome(p)) + '</b></td><td>' + escH(st.t) + '</td><td>' + escH(x.operation_name || '') + (x.act_type_name ? ' <small>(' + escH(x.act_type_name) + ')</small>' : '') + '</td><td>' + escH(x.last_act_name || '—') + '</td><td>' + hhmm(x.mtime) + '</td><td>—</td></tr>' });
        } else {
          cont.fora++;
          var r = (alForaCache[p[0]] || {}).r || {}, so = r.sout && r.sout >= (r.sin || 0) ? r.sout : 0;
          var txt = r.erro ? '⚠️ ' + r.erro : so ? '⚫ Scan out' : r.sin ? '⚫ Fora do Staff Allocation' : '⚫ Sem scan in';
          linhas.push({ o: 3, h: '<tr style="opacity:.6"><td><b>' + escH(alNome(p)) + '</b></td><td>' + escH(txt) + '</td><td>—</td><td>—</td><td>' + (r.sin ? 'scan in ' + hhmm(r.sin) : '—') + '</td><td><b>' + (so ? hhmm(so) : '—') + '</b></td></tr>' });
        }
      });
      salvarCfg();
      linhas.sort(function (a, b) { return a.o - b.o; });
      $('alK1').textContent = cont.trab; $('alK2').textContent = cont.idle; $('alK3').textContent = cont.brk; $('alK4').textContent = cont.fora;
      $('alTab').innerHTML = '<table class="tb"><tr><th>Pessoa</th><th>Agora</th><th>Operação</th><th>Atividade anterior</th><th>Visto às</th><th>Scan out</th></tr>' + linhas.map(function (l) { return l.h; }).join('') +
        '<tr style="background:#f1f2f4"><td><b>Total</b></td><td colspan="5"><b>' + ps.length + ' pessoas</b> · 🟢 ' + cont.trab + ' trabalhando · 🟡 ' + cont.idle + ' idle · ☕ ' + cont.brk + ' break · ⚫ ' + cont.fora + ' fora</td></tr></table>';
      $('alTRSt').innerHTML = (alTRon ? '🔴 Tempo real ligado · ' : '') + 'atualizado às ' + new Date().toLocaleTimeString('pt-BR') + ' · ' + todos.length + ' pessoas com scan in no CD agora';
      // alerta no Qualito: só eventos novos (cada evento de idle avisa uma vez)
      if (cfg.qiOn) {
        var env = cfg.qiEnv || (cfg.qiEnv = {}), lim = agora - 86400;
        Object.keys(env).forEach(function (k) { if (env[k] < lim) delete env[k]; });
        var novos = alertas.filter(function (a) { return !env[a.id]; });
        if (novos.length) {
          try {
            var j = await qiEnviar(novos, false);
            novos.forEach(function (a) { env[a.id] = agora; }); salvarCfg();
            $('qiSt').innerHTML = '✅ ' + new Date().toLocaleTimeString('pt-BR').slice(0, 5) + ' · avisei ' + novos.map(function (a) { return escH(a.nome) + ' (' + Math.floor(a.minutos) + ' min)'; }).join(', ') + ' · grupo ' + (j.grupo || 0) + ' · privado ' + (j.privado || 0) + (j.falhas && j.falhas.length ? ' · ⚠️ ' + j.falhas.length + ' sem privado' : '');
          } catch (e) { $('qiSt').textContent = '❌ Alerta não enviado: ' + e.message + ' (tento de novo no próximo ciclo)'; }
        }
      }
    } catch (e) { $('alTRSt').textContent = '❌ ' + e.message + (alTRon ? ' (tento de novo no próximo ciclo)' : ''); }
    finally { alRodando = false; }
  }
  function alLigar(on) {
    alTRon = on; cfg.alTRon = on; clearInterval(alTimer); alTimer = null;
    var sg = Math.max(20, Math.min(600, Number($('alSeg').value) || 60)); cfg.alSeg = sg; salvarCfg();
    $('alTR').textContent = on ? '⏸️ Desativar tempo real' : '▶️ Ativar tempo real';
    $('alTR').classList.toggle('off', on);
    if (on) { alTimer = setInterval(alAtualizar, sg * 1000); alAtualizar(); } else $('alTRSt').textContent = 'Tempo real desligado.';
  }
  $('alTR').onclick = function () { alLigar(!alTRon); };
  $('alSeg').value = cfg.alSeg || 60;
  $('alSeg').onchange = function () { if (alTRon) alLigar(true); };
  $('alAgora').onclick = alAtualizar;

  // ---------- idle calculado ----------
  function alAtalho(q) {
    var h = new Date(), de = new Date(h), ate = new Date(h);
    if (q === '1') { de.setDate(h.getDate() - 1); ate.setDate(h.getDate() - 1); }
    else if (q === '7') de.setDate(h.getDate() - 6);
    else if (q === 'sem') de.setDate(h.getDate() - (h.getDay() || 7) + 1);
    $('alDe').value = isoDia(de); $('alAte').value = isoDia(ate);
  }
  alAtalho('0');
  raiz.querySelectorAll('[data-ald]').forEach(function (b) { b.onclick = function () { alAtalho(b.dataset.ald); }; });
  raiz.querySelectorAll('[data-alh]').forEach(function (b) { b.onclick = function () { var p = b.dataset.alh.split('|'); $('alHi').value = p[0]; $('alHf').value = p[1]; }; });
  function alAviso(t, pct) { $('alProg').classList.add('on'); $('alIdleSt').textContent = t; if (pct != null) $('alBarra').style.width = Math.min(100, pct) + '%'; }
  function pc(a, b) { return b > 0 ? (100 * a / b).toFixed(1).replace('.', ',') + '%' : '—'; }
  function ddmmA(iso) { var p = iso.split('-'); return p[2] + '/' + p[1]; }
  async function alResumoAtiv(no, de, ate) {
    try { var d = await alGet(DS + 'get_staff_tracking_summary?staff_no=' + no + '&from_time=' + de + '&to_time=' + ate); return (d.list || []).sort(function (a, b) { return b.use_time - a.use_time; }); }
    catch (e) { if (/Sessão/.test(e.message)) throw e; return []; }
  }
  var alUlt = null;
  $('alIdle').onclick = async function () {
    var b = this, quem = $('alQuem').value, ps = alPess(), meu = {};
    ps.forEach(function (p) { meu[alLg(p[0])] = p; });
    if (quem === 'lista' && !ps.length) { alAviso('Coloque o seu pessoal na lista da direita (ou escolha “Todo mundo que fez Returns”).', 0); return; }
    b.disabled = true; $('alIdleRes').innerHTML = ''; $('alXlsx').style.display = 'none';
    try {
      var js = alJanelas(); if (!js.length) throw new Error('Esse período ainda não começou.');
      // 1) quem fez Returns em cada dia
      var tarefas = [], semRet = {};
      for (var i = 0; i < js.length; i++) {
        alAviso('Buscando quem fez Returns… ' + ddmmA(js[i].dia) + ' (' + (i + 1) + ' de ' + js.length + ')', 2 + 18 * (i + 1) / js.length);
        var por = await alQC(js[i].de, js[i].ate), feito = {};
        Object.keys(por).forEach(function (em) {
          var lg = alLg(em); if (quem === 'lista' && !meu[lg]) return;
          feito[lg] = 1; tarefas.push({ j: js[i], em: em, lg: lg, nome: meu[lg] ? alNome(meu[lg]) : lg, qc: por[em] });
        });
        if (quem === 'lista') ps.forEach(function (p) { if (!feito[alLg(p[0])]) semRet[alLg(p[0])] = (semRet[alLg(p[0])] || 0) + 1; });
      }
      if (!tarefas.length) throw new Error('Ninguém ' + (quem === 'lista' ? 'da sua lista ' : '') + 'fez Returns nesse período/horário.');
      // 2) tracking + alocação de cada pessoa em cada dia que fez Returns
      await emParalelo(tarefas, 4, async function (t) {
        try {
          t.r = await alTracking(t.em, t.j.de, t.j.ate);
          if (t.r && t.r.staff_no && t.r.sin) t.at = await alResumoAtiv(t.r.staff_no, t.r.sin, t.r.sout > t.r.sin ? t.r.sout : Math.floor(Date.now() / 1000));
        } catch (e) { if (/Sessão/.test(e.message)) throw e; t.r = { erro: e.message }; }
      }, function (f, n) { alAviso('Calculando idle e alocação… ' + f + ' de ' + n, 20 + 78 * f / n); });
      // 3) somas
      function z() { return { wh: 0, brk: 0, work: 0, idle: 0, ret: 0, qc: 0, n: 0, dias: {} }; }
      var porDia = {}, porP = {}, T = z(), det = [];
      tarefas.forEach(function (t) {
        var r = t.r || {}, ok = !r.erro && !r.vazio;
        det.push(t);
        if (!ok) return;
        [porDia[t.j.dia] || (porDia[t.j.dia] = z()), porP[t.lg] || (porP[t.lg] = Object.assign(z(), { nome: t.nome })), T].forEach(function (x) {
          x.wh += r.wh; x.brk += r.brk; x.work += r.work; x.idle += r.idle; x.ret += r.ret; x.qc += t.qc; x.n++; x.dias[t.j.dia] = 1;
        });
      });
      var cor = function (a, b) { var v = b > 0 ? 100 * a / b : 0; return b > 0 ? (v > 8 ? 'background:#fde8e8;color:#b42318' : 'background:#e7f6ec;color:#067647') : ''; };
      var cel = function (x) { return '<td class="n">' + dur(x.wh) + '</td><td class="n">' + dur(x.brk) + '</td><td class="n">' + dur(x.work) + '</td><td class="n">' + dur(x.ret) + '</td><td class="n">' + dur(x.idle) + '</td><td class="n" style="' + cor(x.idle, x.wh - x.brk) + '">' + pc(x.idle, x.wh - x.brk) + '</td><td class="n">' + fmt(x.qc) + '</td>'; };
      var th = '<th>No CD</th><th>Break</th><th>Trabalho</th><th>Returns</th><th>Idle</th><th>% Idle</th><th>QC Returns</th>';
      var tot = function (nome, x, extra) { return '<tr style="background:#f1f2f4;font-weight:700"><td><b>' + nome + '</b></td>' + (extra || '') + cel(x).replace(/<td class="n">/g, '<td class="n"><b>') + '</tr>'; };
      var dias = Object.keys(porDia).sort();
      var h1 = '<h4>Por dia</h4><div class="tbw"><table class="tb"><tr><th>Dia</th><th>Pessoas</th>' + th + '</tr>' + dias.map(function (d) { var x = porDia[d]; return '<tr><td><b>' + ddmmA(d) + '</b></td><td class="n">' + x.n + '</td>' + cel(x) + '</tr>'; }).join('') + tot('Total', T, '<td class="n"><b>' + Object.keys(porP).length + '</b></td>') + '</table></div>';
      var pk = Object.keys(porP).sort(function (a, b) { var A = porP[a], B = porP[b]; return B.idle / Math.max(1, B.wh - B.brk) - A.idle / Math.max(1, A.wh - A.brk); });
      var h2 = '<h4>Por pessoa (período)</h4><div class="tbw"><table class="tb"><tr><th>Pessoa</th><th>Dias c/ Returns</th>' + th + '</tr>' + pk.map(function (k) { var x = porP[k]; return '<tr><td><b>' + escH(x.nome) + '</b></td><td class="n">' + Object.keys(x.dias).length + '</td>' + cel(x) + '</tr>'; }).join('') + tot('Total', T, '<td></td>') + '</table></div>';
      det.sort(function (a, b) { return a.j.dia < b.j.dia ? -1 : a.j.dia > b.j.dia ? 1 : a.nome.localeCompare(b.nome); });
      var atxt = function (t) { return (t.at || []).filter(function (a) { return a.use_time >= 60; }).slice(0, 4).map(function (a) { return a.act_name + ' ' + dur(a.use_time); }).join(' · ') || '—'; };
      var h3 = '<h4>Detalhe por dia (alocação)</h4><div class="tbw" style="max-height:420px"><table class="tb"><tr><th>Dia</th><th>Pessoa</th><th>Scan in</th><th>Scan out</th><th>Alocação (atividades)</th>' + th + '</tr>' + det.map(function (t) {
        var r = t.r || {};
        if (r.erro || r.vazio) return '<tr style="opacity:.55"><td>' + ddmmA(t.j.dia) + '</td><td><b>' + escH(t.nome) + '</b></td><td colspan="10">' + (r.erro ? '⚠️ ' + escH(r.erro) : 'Sem scan in no Staff Tracking') + ' · ' + t.qc + ' QC</td></tr>';
        var aberto = !r.sout || r.sout < r.sin;
        return '<tr><td>' + ddmmA(t.j.dia) + '</td><td><b>' + escH(t.nome) + '</b></td><td>' + hhmm(r.sin) + '</td><td>' + (aberto ? '<small>ainda no CD</small>' : '<b>' + hhmm(r.sout) + '</b>') + '</td><td><small>' + escH(atxt(t)) + '</small></td>' + cel(Object.assign({ qc: t.qc }, r)) + '</tr>';
      }).join('') + '</table></div>';
      var fora = Object.keys(semRet).filter(function (k) { return !porP[k]; });
      var h4 = quem === 'lista' && fora.length ? '<div class="dica">Fora da conta (não fizeram Returns no período/horário): ' + fora.map(function (k) { return escH(alNome(meu[k])); }).join(', ') + '</div>' : '';
      $('alIdleRes').innerHTML = h1 + h2 + h3 + h4;
      var pT = T.wh - T.brk > 0 ? 100 * T.idle / (T.wh - T.brk) : 0;
      alAviso('✅ ' + ddmmA(js[0].dia) + (js.length > 1 ? ' a ' + ddmmA(js[js.length - 1].dia) : '') + ' · ' + Object.keys(porP).length + ' pessoas que fizeram Returns · idle ' + pT.toFixed(1).replace('.', ',') + '% (aproveitamento ' + (100 - pT).toFixed(1).replace('.', ',') + '%)', 100);
      alUlt = { porDia: porDia, porP: porP, pk: pk, dias: dias, det: det, T: T, atxt: atxt, nome: 'Idle Returns PE ' + ddmmA(js[0].dia).replace('/', '-') + (js.length > 1 ? ' a ' + ddmmA(js[js.length - 1].dia).replace('/', '-') : '') + '.xlsx' };
      $('alXlsx').style.display = '';
    } catch (e) { alAviso('❌ ' + e.message, 0); }
    b.disabled = false;
  };
  $('alXlsx').onclick = async function () {
    var u = alUlt; if (!u) return;
    var h = function (x) { return Math.round(x / 36) / 100; }, p = function (a, b) { return b > 0 ? (a / b).toFixed(4) : ''; };
    var cab = ['No CD (h)', 'Break (h)', 'Trabalho (h)', 'Returns (h)', 'Idle (h)', '% Idle', 'QC Returns'];
    var num = function (x) { return [h(x.wh), h(x.brk), h(x.work), h(x.ret), h(x.idle), p(x.idle, x.wh - x.brk), x.qc]; };
    var est = { estiloCel: function (i, j, n) { return j === n ? 13 : 0; } };
    var blob = await gerarXLSX([
      { nome: 'Por dia', cab: ['Dia', 'Pessoas'].concat(cab), linhas: u.dias.map(function (d) { return [ddmmA(d), u.porDia[d].n].concat(num(u.porDia[d])); }).concat([['Total', Object.keys(u.porP).length].concat(num(u.T))]), op: { estiloCel: function (i, j) { return j === 7 ? 13 : 0; } } },
      { nome: 'Por pessoa', cab: ['Pessoa', 'Dias c/ Returns'].concat(cab), linhas: u.pk.map(function (k) { var x = u.porP[k]; return [x.nome, Object.keys(x.dias).length].concat(num(x)); }), op: { estiloCel: function (i, j) { return j === 7 ? 13 : 0; } } },
      { nome: 'Detalhe', cab: ['Dia', 'Pessoa', 'Scan in', 'Scan out', 'Alocação'].concat(cab), linhas: u.det.filter(function (t) { return t.r && !t.r.erro && !t.r.vazio; }).map(function (t) { var r = t.r; return [ddmmA(t.j.dia), t.nome, hhmm(r.sin), r.sout >= r.sin ? hhmm(r.sout) : 'ainda no CD', u.atxt(t)].concat(num(Object.assign({ qc: t.qc }, r))); }), op: { estiloCel: function (i, j) { return j === 10 ? 13 : 0; } } }
    ]);
    baixarBlob(blob, u.nome);
  };
  // ---------- 📊 Relatório de alocação (todo o pessoal) → planilha com dashboard e gráficos ----------
  // xlsx "rico": estilos, células mescladas, larguras, gráficos nativos do Excel
  var XS = { n: 0, tit: 1, sub: 2, cab: 3, txt: 4, h: 5, pct: 6, pBom: 7, pRuim: 8, tTxt: 9, tH: 10, tPct: 11, kLab: 12, kVal: 13, kValE: 14, int: 15, tInt: 16, ctr: 17, sec: 18, kSub: 19 };
  var XS_ESTILOS = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
    '<numFmts count="2"><numFmt numFmtId="164" formatCode="0.0&quot; h&quot;"/><numFmt numFmtId="165" formatCode="0.0%"/></numFmts>' +
    '<fonts count="10"><font><sz val="10"/><color rgb="FF1F2328"/><name val="Calibri"/></font>' +
    '<font><b/><sz val="20"/><color rgb="FF1F2328"/><name val="Calibri"/></font>' +
    '<font><sz val="10"/><color rgb="FF6B7280"/><name val="Calibri"/></font>' +
    '<font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>' +
    '<font><b/><sz val="10"/><color rgb="FF067647"/><name val="Calibri"/></font>' +
    '<font><b/><sz val="10"/><color rgb="FFB42318"/><name val="Calibri"/></font>' +
    '<font><b/><sz val="10"/><color rgb="FF1F2328"/><name val="Calibri"/></font>' +
    '<font><b/><sz val="22"/><color rgb="FFEE4D2D"/><name val="Calibri"/></font>' +
    '<font><b/><sz val="22"/><color rgb="FF1F2328"/><name val="Calibri"/></font>' +
    '<font><b/><sz val="13"/><color rgb="FFEE4D2D"/><name val="Calibri"/></font></fonts>' +
    '<fills count="7"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>' +
    '<fill><patternFill patternType="solid"><fgColor rgb="FFEE4D2D"/></patternFill></fill>' +
    '<fill><patternFill patternType="solid"><fgColor rgb="FFE7F6EC"/></patternFill></fill>' +
    '<fill><patternFill patternType="solid"><fgColor rgb="FFFDE8E8"/></patternFill></fill>' +
    '<fill><patternFill patternType="solid"><fgColor rgb="FFF1F2F4"/></patternFill></fill>' +
    '<fill><patternFill patternType="solid"><fgColor rgb="FFFFF4F1"/></patternFill></fill></fills>' +
    '<borders count="3"><border/><border><left/><right/><top/><bottom style="thin"><color rgb="FFE5E7EB"/></bottom></border>' +
    '<border><left style="thin"><color rgb="FFF6C8BC"/></left><right style="thin"><color rgb="FFF6C8BC"/></right><top style="thin"><color rgb="FFF6C8BC"/></top><bottom style="thin"><color rgb="FFF6C8BC"/></bottom></border></borders>' +
    '<cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="20">' +
    '<xf xfId="0"/>' +
    '<xf xfId="0" fontId="1" applyFont="1"/>' +
    '<xf xfId="0" fontId="2" applyFont="1"/>' +
    '<xf xfId="0" fontId="3" fillId="2" borderId="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>' +
    '<xf xfId="0" borderId="1" applyBorder="1" applyAlignment="1"><alignment vertical="center"/></xf>' +
    '<xf xfId="0" numFmtId="164" borderId="1" applyNumberFormat="1" applyBorder="1"/>' +
    '<xf xfId="0" numFmtId="165" borderId="1" applyNumberFormat="1" applyBorder="1"/>' +
    '<xf xfId="0" numFmtId="165" fontId="4" fillId="3" borderId="1" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf>' +
    '<xf xfId="0" numFmtId="165" fontId="5" fillId="4" borderId="1" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf>' +
    '<xf xfId="0" fontId="6" fillId="5" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/>' +
    '<xf xfId="0" numFmtId="164" fontId="6" fillId="5" borderId="1" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/>' +
    '<xf xfId="0" numFmtId="165" fontId="6" fillId="5" borderId="1" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf>' +
    '<xf xfId="0" fontId="2" fillId="6" borderId="2" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
    '<xf xfId="0" fontId="7" fillId="6" borderId="2" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
    '<xf xfId="0" fontId="8" fillId="6" borderId="2" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
    '<xf xfId="0" numFmtId="1" borderId="1" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf>' +
    '<xf xfId="0" numFmtId="1" fontId="6" fillId="5" borderId="1" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf>' +
    '<xf xfId="0" borderId="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf>' +
    '<xf xfId="0" fontId="9" applyFont="1"/>' +
    '<xf xfId="0" fontId="2" fillId="6" borderId="2" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="top" wrapText="1"/></xf>' +
    '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
  function cL(n) { var s = ''; n++; while (n > 0) { var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; }
  function xAba(a) {
    var linhas = a.linhas.map(function (lin, r) {
      if (!lin) return '';
      var cs = lin.map(function (c, k) {
        if (c == null) return '';
        if (typeof c !== 'object') c = { v: c };
        var ref = cL(k) + (r + 1), s = c.s ? ' s="' + c.s + '"' : '';
        if (c.v === '' || c.v == null) return c.s ? '<c r="' + ref + '"' + s + '/>' : '';
        if (typeof c.v === 'number' && isFinite(c.v)) return '<c r="' + ref + '"' + s + '><v>' + c.v + '</v></c>';
        return '<c r="' + ref + '"' + s + ' t="inlineStr"><is><t xml:space="preserve">' + escX(c.v) + '</t></is></c>';
      }).join('');
      return '<row r="' + (r + 1) + '"' + (a.alt && a.alt[r] ? ' ht="' + a.alt[r] + '" customHeight="1"' : '') + '>' + cs + '</row>';
    }).join('');
    var cols = a.larg ? '<cols>' + a.larg.map(function (w, i) { return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>'; }).join('') + '</cols>' : '';
    var pane = a.congelar ? '<pane ySplit="' + a.congelar + '" topLeftCell="A' + (a.congelar + 1) + '" activePane="bottomLeft" state="frozen"/>' : '';
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
      '<sheetPr><tabColor rgb="FF' + (a.cor || 'EE4D2D') + '"/><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView workbookViewId="0" showGridLines="0"' + (a.zoom ? ' zoomScale="' + a.zoom + '"' : '') + '>' + pane + '</sheetView></sheetViews>' +
      '<sheetFormatPr defaultRowHeight="16"/>' + cols + '<sheetData>' + linhas + '</sheetData>' +
      (a.merges && a.merges.length ? '<mergeCells count="' + a.merges.length + '">' + a.merges.map(function (m) { return '<mergeCell ref="' + m + '"/>'; }).join('') + '</mergeCells>' : '') +
      '<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup orientation="landscape" fitToWidth="1" fitToHeight="' + (a.umaPagina ? 1 : 0) + '"/>' +
      (a.graficos && a.graficos.length ? '<drawing r:id="rId1"/>' : '') + '</worksheet>';
  }
  // ---- gráficos (DrawingML) ----
  var CH_NS = 'xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"';
  function chTit(t) { return '<c:title><c:tx><c:rich><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="1200" b="1"/></a:pPr><a:r><a:rPr lang="pt-BR" sz="1200" b="1"><a:solidFill><a:srgbClr val="1F2328"/></a:solidFill></a:rPr><a:t>' + escX(t) + '</a:t></a:r></a:p></c:rich></c:tx><c:overlay val="0"/></c:title><c:autoTitleDeleted val="0"/>'; }
  function chTxt(sz) { return '<c:txPr><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="' + (sz || 900) + '"><a:solidFill><a:srgbClr val="4B5563"/></a:solidFill></a:defRPr></a:pPr><a:endParaRPr lang="pt-BR"/></a:p></c:txPr>'; }
  function chLbl(fmt, pos) { return '<c:dLbls><c:numFmt formatCode="' + escX(fmt) + '" sourceLinked="0"/><c:spPr><a:noFill/><a:ln><a:noFill/></a:ln></c:spPr>' + chTxt(850) + (pos ? '<c:dLblPos val="' + pos + '"/>' : '') + '<c:showLegendKey val="0"/><c:showVal val="1"/><c:showCatName val="0"/><c:showSerName val="0"/><c:showPercent val="0"/><c:showBubbleSize val="0"/></c:dLbls>'; }
  function chSer(i, s, cat) {
    return '<c:ser><c:idx val="' + i + '"/><c:order val="' + i + '"/><c:tx><c:v>' + escX(s.nome) + '</c:v></c:tx>' +
      '<c:spPr><a:solidFill><a:srgbClr val="' + s.cor + '"/></a:solidFill></c:spPr><c:invertIfNegative val="0"/>' + (s.lbl ? chLbl(s.lbl, s.pos) : '') +
      '<c:cat><c:strRef><c:f>' + cat + '</c:f></c:strRef></c:cat><c:val><c:numRef><c:f>' + s.ref + '</c:f></c:numRef></c:val></c:ser>';
  }
  function chEixos(horiz, fmt, max) {
    return '<c:catAx><c:axId val="501"/><c:scaling><c:orientation val="' + (horiz ? 'maxMin' : 'minMax') + '"/></c:scaling><c:delete val="0"/><c:axPos val="' + (horiz ? 'l' : 'b') + '"/><c:numFmt formatCode="General" sourceLinked="0"/><c:majorTickMark val="none"/><c:minorTickMark val="none"/><c:tickLblPos val="nextTo"/><c:spPr><a:ln><a:solidFill><a:srgbClr val="D1D5DB"/></a:solidFill></a:ln></c:spPr>' + chTxt(850) + '<c:crossAx val="502"/><c:crosses val="autoZero"/><c:auto val="1"/><c:lblAlgn val="ctr"/><c:lblOffset val="100"/><c:noMultiLvlLbl val="0"/></c:catAx>' +
      '<c:valAx><c:axId val="502"/><c:scaling><c:orientation val="minMax"/>' + (max != null ? '<c:max val="' + max + '"/>' : '') + '<c:min val="0"/></c:scaling><c:delete val="0"/><c:axPos val="' + (horiz ? 't' : 'l') + '"/><c:majorGridlines><c:spPr><a:ln><a:solidFill><a:srgbClr val="EEF0F3"/></a:solidFill></a:ln></c:spPr></c:majorGridlines><c:numFmt formatCode="' + escX(fmt) + '" sourceLinked="0"/><c:majorTickMark val="none"/><c:minorTickMark val="none"/><c:tickLblPos val="nextTo"/><c:spPr><a:ln><a:noFill/></a:ln></c:spPr>' + chTxt(850) + '<c:crossAx val="501"/><c:crosses val="' + (horiz ? 'max' : 'autoZero') + '"/><c:crossBetween val="between"/></c:valAx>';
  }
  function chEnvelope(tit, plot, legenda) {
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><c:chartSpace ' + CH_NS + '><c:roundedCorners val="0"/><c:chart>' + chTit(tit) + '<c:plotArea><c:layout/>' + plot + '</c:plotArea>' +
      (legenda ? '<c:legend><c:legendPos val="b"/><c:overlay val="0"/>' + chTxt(850) + '</c:legend>' : '') + '<c:plotVisOnly val="1"/><c:dispBlanksAs val="gap"/></c:chart>' +
      '<c:spPr><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill><a:ln><a:solidFill><a:srgbClr val="E5E7EB"/></a:solidFill></a:ln></c:spPr>' + chTxt(900) + '</c:chartSpace>';
  }
  // barras (col/bar, clustered/stacked) + linha opcional (meta) no mesmo eixo
  function chBarras(o) {
    var plot = '<c:barChart><c:barDir val="' + (o.horiz ? 'bar' : 'col') + '"/><c:grouping val="' + (o.empilhado ? 'stacked' : 'clustered') + '"/><c:varyColors val="0"/>' +
      o.series.map(function (s, i) { return chSer(i, s, o.cat); }).join('') + '<c:gapWidth val="' + (o.gap || 55) + '"/>' + (o.empilhado ? '<c:overlap val="100"/>' : '') + '<c:axId val="501"/><c:axId val="502"/></c:barChart>';
    if (o.linha) plot += '<c:lineChart><c:grouping val="standard"/><c:varyColors val="0"/><c:ser><c:idx val="' + o.series.length + '"/><c:order val="' + o.series.length + '"/><c:tx><c:v>' + escX(o.linha.nome) + '</c:v></c:tx>' +
      '<c:spPr><a:ln w="22225"><a:solidFill><a:srgbClr val="' + o.linha.cor + '"/></a:solidFill><a:prstDash val="dash"/></a:ln></c:spPr><c:marker><c:symbol val="none"/></c:marker>' +
      '<c:cat><c:strRef><c:f>' + o.cat + '</c:f></c:strRef></c:cat><c:val><c:numRef><c:f>' + o.linha.ref + '</c:f></c:numRef></c:val><c:smooth val="0"/></c:ser><c:marker val="1"/><c:axId val="501"/><c:axId val="502"/></c:lineChart>';
    return chEnvelope(o.titulo, plot + chEixos(o.horiz, o.fmt || 'General', o.max), o.legenda);
  }
  function chRosca(o) {
    var plot = '<c:doughnutChart><c:varyColors val="1"/><c:ser><c:idx val="0"/><c:order val="0"/><c:tx><c:v>' + escX(o.titulo) + '</c:v></c:tx>' +
      o.cores.map(function (c, i) { return '<c:dPt><c:idx val="' + i + '"/><c:bubble3D val="0"/><c:spPr><a:solidFill><a:srgbClr val="' + c + '"/></a:solidFill><a:ln><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill></a:ln></c:spPr></c:dPt>'; }).join('') +
      '<c:dLbls><c:numFmt formatCode="0%" sourceLinked="0"/><c:spPr><a:noFill/><a:ln><a:noFill/></a:ln></c:spPr>' + chTxt(900) + '<c:showLegendKey val="0"/><c:showVal val="0"/><c:showCatName val="0"/><c:showSerName val="0"/><c:showPercent val="1"/><c:showBubbleSize val="0"/><c:showLeaderLines val="1"/></c:dLbls>' +
      '<c:cat><c:strRef><c:f>' + o.cat + '</c:f></c:strRef></c:cat><c:val><c:numRef><c:f>' + o.ref + '</c:f></c:numRef></c:val></c:ser><c:firstSliceAng val="0"/><c:holeSize val="55"/></c:doughnutChart>';
    return chEnvelope(o.titulo, plot, true).replace('<c:legendPos val="b"/>', '<c:legendPos val="r"/>');
  }
  async function xlsxRico(abas) {
    var R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/', REL = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">';
    var tipos = '', nCh = 0, nDr = 0, ent = [];
    abas.forEach(function (a, i) { tipos += '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'; });
    for (var i = 0; i < abas.length; i++) {
      var a = abas[i];
      ent.push(await prepararEntrada('xl/worksheets/sheet' + (i + 1) + '.xml', new Blob([xAba(a)])));
      if (!a.graficos || !a.graficos.length) continue;
      nDr++;
      tipos += '<Override PartName="/xl/drawings/drawing' + nDr + '.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/>';
      ent.push(await prepararEntrada('xl/worksheets/_rels/sheet' + (i + 1) + '.xml.rels', new Blob([REL + '<Relationship Id="rId1" Type="' + R + 'drawing" Target="../drawings/drawing' + nDr + '.xml"/></Relationships>'])));
      var anc = '', rels = '';
      for (var g = 0; g < a.graficos.length; g++) {
        var gr = a.graficos[g]; nCh++;
        tipos += '<Override PartName="/xl/charts/chart' + nCh + '.xml" ContentType="application/vnd.openxmlformats-officedocument.drawingml.chart+xml"/>';
        ent.push(await prepararEntrada('xl/charts/chart' + nCh + '.xml', new Blob([gr.xml])));
        rels += '<Relationship Id="rId' + (g + 1) + '" Type="' + R + 'chart" Target="../charts/chart' + nCh + '.xml"/>';
        anc += '<xdr:twoCellAnchor editAs="oneCell"><xdr:from><xdr:col>' + gr.de[0] + '</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>' + gr.de[1] + '</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:from><xdr:to><xdr:col>' + gr.ate[0] + '</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>' + gr.ate[1] + '</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:to>' +
          '<xdr:graphicFrame macro=""><xdr:nvGraphicFramePr><xdr:cNvPr id="' + (g + 2) + '" name="Gráfico ' + (g + 1) + '"/><xdr:cNvGraphicFramePr/></xdr:nvGraphicFramePr><xdr:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/></xdr:xfrm><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/chart"><c:chart xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" r:id="rId' + (g + 1) + '"/></a:graphicData></a:graphic></xdr:graphicFrame><xdr:clientData/></xdr:twoCellAnchor>';
      }
      ent.push(await prepararEntrada('xl/drawings/drawing' + nDr + '.xml', new Blob(['<?xml version="1.0" encoding="UTF-8" standalone="yes"?><xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' + anc + '</xdr:wsDr>'])));
      ent.push(await prepararEntrada('xl/drawings/_rels/drawing' + nDr + '.xml.rels', new Blob([REL + rels + '</Relationships>'])));
    }
    var fixos = [
      ['[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' + tipos + '</Types>'],
      ['_rels/.rels', REL + '<Relationship Id="rId1" Type="' + R + 'officeDocument" Target="xl/workbook.xml"/></Relationships>'],
      ['xl/workbook.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><bookViews><workbookView activeTab="0"/></bookViews><sheets>' + abas.map(function (a, i) { return '<sheet name="' + escX(a.nome).slice(0, 31) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>'; }).join('') + '</sheets></workbook>'],
      ['xl/_rels/workbook.xml.rels', REL + abas.map(function (_, i) { return '<Relationship Id="rId' + (i + 1) + '" Type="' + R + 'worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>'; }).join('') + '<Relationship Id="rId' + (abas.length + 1) + '" Type="' + R + 'styles" Target="styles.xml"/></Relationships>'],
      ['xl/styles.xml', XS_ESTILOS]
    ];
    var todas = [];
    for (var f = 0; f < fixos.length; f++) todas.push(await prepararEntrada(fixos[f][0], new Blob([fixos[f][1]])));
    return montarZip(todas.concat(ent), 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  }

  // ---- coleta: todo o pessoal da lista, cada dia do período ----
  var CATS = [['inb', 'Inbound', '2563EB'], ['outb', 'Outbound', 'EE4D2D'], ['inv', 'Inventory', '8B5CF6'], ['ret', 'Returns', 'F59E0B'], ['oth', 'Outros / Admin', '64748B'], ['idle', 'Idle', 'DC2626'], ['brk', 'Break', 'CBD5E1']];
  async function alColetarTudo(aviso) {
    var ps = alPess(); if (!ps.length) throw new Error('Coloque o seu pessoal na lista da direita.');
    var js = alJanelas(); if (!js.length) throw new Error('Esse período ainda não começou.');
    var qc = {};
    for (var i = 0; i < js.length; i++) {
      aviso('Contando avaliações de Returns… ' + ddmmA(js[i].dia), 2 + 8 * (i + 1) / js.length);
      try { var por = await alQC(js[i].de, js[i].ate); Object.keys(por).forEach(function (em) { qc[js[i].dia + '|' + alLg(em)] = (qc[js[i].dia + '|' + alLg(em)] || 0) + por[em]; }); }
      catch (e) { if (/Sessão/.test(e.message)) throw e; }
    }
    var tar = [];
    js.forEach(function (j) { ps.forEach(function (p) { tar.push({ j: j, p: p, lg: alLg(p[0]), nome: alNome(p), qc: qc[j.dia + '|' + alLg(p[0])] || 0 }); }); });
    await emParalelo(tar, 4, async function (t) {
      try {
        t.r = await alTracking(t.p[0], t.j.de, t.j.ate);
        if (t.r && t.r.staff_no && t.r.sin) t.at = await alResumoAtiv(t.r.staff_no, t.r.sin, t.r.sout > t.r.sin ? t.r.sout : Math.floor(Date.now() / 1000));
      } catch (e) { if (/Sessão/.test(e.message)) throw e; t.r = { erro: e.message }; }
    }, function (f, n) { aviso('Lendo o Staff Tracking… ' + f + ' de ' + n + ' (pessoa × dia)', 10 + 85 * f / n); });
    return { js: js, ps: ps, tar: tar };
  }
  function alMontarRelatorio(D) {
    var h = function (s) { return Math.round((s || 0) / 36) / 100; };
    var ok = function (t) { return t.r && !t.r.erro && !t.r.vazio && t.r.sin; };
    function z() { var o = { wh: 0, brk: 0, work: 0, idle: 0, qc: 0, dias: 0, sins: [] }; CATS.forEach(function (c) { o[c[0]] = 0; }); return o; }
    function soma(o, t) { var r = t.r; o.wh += r.wh; o.work += r.work; o.qc += t.qc; o.dias++; CATS.forEach(function (c) { o[c[0]] += r[c[0]] || 0; }); if (r.sin) o.sins.push(r.sin); }
    var porP = {}, porD = {}, T = z(), ativ = {}, ativTot = {}, semScan = {};
    D.ps.forEach(function (p) { porP[alLg(p[0])] = Object.assign(z(), { nome: alNome(p), email: p[0] }); });
    D.js.forEach(function (j) { porD[j.dia] = z(); });
    D.tar.forEach(function (t) {
      if (!ok(t)) { semScan[t.lg] = (semScan[t.lg] || 0) + 1; return; }
      soma(porP[t.lg], t); soma(porD[t.j.dia], t); soma(T, t);
      (t.at || []).forEach(function (a) { if (/^(idle|breakmeal|scanin|scanout)$/i.test(a.act_name)) return; var k = a.act_name; ativ[t.lg] = ativ[t.lg] || {}; ativ[t.lg][k] = (ativ[t.lg][k] || 0) + a.use_time; ativTot[k] = (ativTot[k] || 0) + a.use_time; });
    });
    var pIdle = function (x) { var b = x.wh - x.brk; return b > 0 ? x.idle / b : 0; };
    var mediaHora = function (arr) { if (!arr.length) return '—'; var m = arr.map(function (u) { var d = new Date(u * 1000); return d.getHours() * 60 + d.getMinutes(); }); m.sort(function (a, b) { return a - b; }); var md = m[Math.floor(m.length / 2)]; return String(Math.floor(md / 60)).padStart(2, '0') + ':' + String(md % 60).padStart(2, '0'); };
    var META = 0.08, presentes = Object.keys(porP).filter(function (k) { return porP[k].dias; });
    var pk = presentes.sort(function (a, b) { return pIdle(porP[b]) - pIdle(porP[a]); });
    var periodo = ddmmA(D.js[0].dia) + (D.js.length > 1 ? ' a ' + ddmmA(D.js[D.js.length - 1].dia) : '') + ' · ' + ($('alHi').value || '00:00') + ' às ' + ($('alHf').value || '23:59');
    var gerado = 'Gerado em ' + new Date().toLocaleString('pt-BR').slice(0, 17) + ' pelo Painel Qualidade (WMS · Staff Tracking)';
    var pc = function (x) { var v = pIdle(x); return { v: Math.round(v * 10000) / 10000, s: v > META ? XS.pRuim : XS.pBom }; };
    var cellH = function (v, tot) { return { v: h(v), s: tot ? XS.tH : XS.h }; };

    // ===== Por pessoa =====
    var cabP = ['Pessoa', 'E-mail', 'Dias presentes', 'Dias sem scan in', 'Scan in (mediana)', 'Horas no CD', 'Break', 'Trabalho'].concat(CATS.slice(0, 5).map(function (c) { return c[1]; })).concat(['Idle', '% Idle', 'Aproveitamento', 'QC Returns', 'Meta idle ≤ 8%']);
    var LP = [[{ v: 'Alocação por pessoa', s: XS.tit }], [{ v: periodo + ' · ' + gerado, s: XS.sub }], null, cabP.map(function (c) { return { v: c, s: XS.cab }; })];
    pk.forEach(function (k) {
      var x = porP[k], v = pIdle(x);
      LP.push([{ v: x.nome, s: XS.txt }, { v: x.email, s: XS.txt }, { v: x.dias, s: XS.int }, { v: semScan[k] || 0, s: XS.int }, { v: mediaHora(x.sins), s: XS.ctr }, cellH(x.wh), cellH(x.brk), cellH(x.work)]
        .concat(CATS.slice(0, 5).map(function (c) { return cellH(x[c[0]]); })).concat([cellH(x.idle), pc(x), { v: Math.round((1 - v) * 10000) / 10000, s: XS.pct }, { v: x.qc, s: XS.int }, { v: v > META ? '❌ Acima' : '✅ Dentro', s: XS.ctr }]));
    });
    var nP = pk.length, fimP = 4 + nP;
    var vT = pIdle(T);
    LP.push([{ v: 'Total do time', s: XS.tTxt }, { v: presentes.length + ' pessoas', s: XS.tTxt }, { v: T.dias, s: XS.tInt }, { v: Object.keys(semScan).reduce(function (a, k) { return a + semScan[k]; }, 0), s: XS.tInt }, { v: mediaHora(T.sins), s: XS.tTxt }, cellH(T.wh, 1), cellH(T.brk, 1), cellH(T.work, 1)]
      .concat(CATS.slice(0, 5).map(function (c) { return cellH(T[c[0]], 1); })).concat([cellH(T.idle, 1), { v: Math.round(vT * 10000) / 10000, s: XS.tPct }, { v: Math.round((1 - vT) * 10000) / 10000, s: XS.tPct }, { v: T.qc, s: XS.tInt }, { v: vT > META ? '❌ Acima' : '✅ Dentro', s: XS.tTxt }]));
    var ausentes = Object.keys(porP).filter(function (k) { return !porP[k].dias; });
    if (ausentes.length) { LP.push(null); LP.push([{ v: 'Sem scan in no período: ' + ausentes.map(function (k) { return porP[k].nome; }).join(', '), s: XS.sub }]); }

    // ===== Por dia =====
    var dias = D.js.map(function (j) { return j.dia; });
    var cabD = ['Dia', 'Pessoas presentes', 'Horas no CD', 'Break', 'Trabalho', 'Returns', 'Idle', '% Idle', 'Meta (8%)', 'QC Returns'];
    var LD = [[{ v: 'Alocação por dia', s: XS.tit }], [{ v: periodo, s: XS.sub }], null, cabD.map(function (c) { return { v: c, s: XS.cab }; })];
    dias.forEach(function (d) { var x = porD[d]; LD.push([{ v: ddmmA(d), s: XS.ctr }, { v: x.dias, s: XS.int }, cellH(x.wh), cellH(x.brk), cellH(x.work), cellH(x.ret), cellH(x.idle), x.dias ? pc(x) : { v: '', s: XS.pct }, { v: META, s: XS.pct }, { v: x.qc, s: XS.int }]); });
    var fimD = 4 + dias.length;
    LD.push([{ v: 'Total', s: XS.tTxt }, { v: T.dias, s: XS.tInt }, cellH(T.wh, 1), cellH(T.brk, 1), cellH(T.work, 1), cellH(T.ret, 1), cellH(T.idle, 1), { v: Math.round(vT * 10000) / 10000, s: XS.tPct }, { v: META, s: XS.tPct }, { v: T.qc, s: XS.tInt }]);

    // ===== Atividades (pessoa × atividade) =====
    var aks = Object.keys(ativTot).sort(function (a, b) { return ativTot[b] - ativTot[a]; }), top = aks.slice(0, 14), resto = aks.slice(14);
    var cabA = ['Pessoa'].concat(top).concat(resto.length ? ['Outras'] : []).concat(['Total', 'Atividade principal']);
    var LA = [[{ v: 'Em que cada um passou o tempo (horas por atividade)', s: XS.tit }], [{ v: periodo + ' · sem Idle, Break e Scan', s: XS.sub }], null, cabA.map(function (c) { return { v: c, s: XS.cab }; })];
    pk.forEach(function (k) {
      var a = ativ[k] || {}, tot = 0, princ = '', pv = 0;
      Object.keys(a).forEach(function (n) { tot += a[n]; if (a[n] > pv) { pv = a[n]; princ = n; } });
      var outras = resto.reduce(function (s, n) { return s + (a[n] || 0); }, 0);
      LA.push([{ v: porP[k].nome, s: XS.txt }].concat(top.map(function (n) { return a[n] ? cellH(a[n]) : { v: '', s: XS.h }; })).concat(resto.length ? [outras ? cellH(outras) : { v: '', s: XS.h }] : []).concat([cellH(tot, 1), { v: princ ? princ + ' (' + Math.round(100 * pv / Math.max(1, tot)) + '%)' : '—', s: XS.txt }]));
    });
    var totAll = aks.reduce(function (s, n) { return s + ativTot[n]; }, 0);
    LA.push([{ v: 'Total', s: XS.tTxt }].concat(top.map(function (n) { return cellH(ativTot[n], 1); })).concat(resto.length ? [cellH(resto.reduce(function (s, n) { return s + ativTot[n]; }, 0), 1)] : []).concat([cellH(totAll, 1), { v: '', s: XS.tTxt }]));

    // ===== Detalhe =====
    var cabX = ['Dia', 'Pessoa', 'Scan in', 'Scan out', 'Atividade principal', 'Atividades (top 4)', 'Horas no CD', 'Break', 'Trabalho', 'Returns', 'Idle', '% Idle', 'QC Returns'];
    var LX = [[{ v: 'Detalhe por pessoa e dia', s: XS.tit }], [{ v: periodo, s: XS.sub }], null, cabX.map(function (c) { return { v: c, s: XS.cab }; })];
    D.tar.slice().sort(function (a, b) { return a.j.dia < b.j.dia ? -1 : a.j.dia > b.j.dia ? 1 : a.nome.localeCompare(b.nome); }).forEach(function (t) {
      if (!ok(t)) { LX.push([{ v: ddmmA(t.j.dia), s: XS.ctr }, { v: t.nome, s: XS.txt }, { v: t.r && t.r.erro ? '⚠️ ' + t.r.erro : 'Sem scan in', s: XS.sub }]); return; }
      var r = t.r, at = (t.at || []).filter(function (a) { return a.use_time >= 60 && !/^(scanin|scanout)$/i.test(a.act_name); }), pr = at.filter(function (a) { return !/^(idle|breakmeal)$/i.test(a.act_name); })[0];
      LX.push([{ v: ddmmA(t.j.dia), s: XS.ctr }, { v: t.nome, s: XS.txt }, { v: hhmm(r.sin), s: XS.ctr }, { v: r.sout >= r.sin ? hhmm(r.sout) : 'ainda no CD', s: XS.ctr }, { v: pr ? pr.act_name : '—', s: XS.txt }, { v: at.slice(0, 4).map(function (a) { return a.act_name + ' ' + dur(a.use_time); }).join(' · '), s: XS.txt },
        cellH(r.wh), cellH(r.brk), cellH(r.work), cellH(r.ret), cellH(r.idle), pc(r), { v: t.qc, s: XS.int }]);
    });

    // ===== Dashboard =====
    var LB = [], M = [], alt = {};
    function put(r, c, v) { while (LB.length <= r) LB.push([]); LB[r][c] = v; }
    put(0, 1, { v: 'Relatório de Alocação — meu pessoal', s: XS.tit }); M.push('B1:S1'); alt[0] = 32;
    put(1, 1, { v: periodo + ' · ' + gerado, s: XS.sub }); M.push('B2:S2');
    var kpis = [['Pessoas presentes', presentes.length, XS.kValE, D.ps.length + ' na lista'], ['Dias-pessoa trabalhados', T.dias, XS.kValE, 'scan in no horário'], ['Horas no CD', Math.round(h(T.wh)) + ' h', XS.kValE, 'break ' + Math.round(h(T.brk)) + ' h'],
      ['% Idle do time', (vT * 100).toFixed(1).replace('.', ',') + '%', vT > META ? XS.kVal : XS.kValE, 'meta ≤ 8%'], ['Aproveitamento', ((1 - vT) * 100).toFixed(1).replace('.', ',') + '%', XS.kValE, 'meta ≥ 92%'], ['Tempo em Returns', (T.work ? 100 * T.ret / T.work : 0).toFixed(1).replace('.', ',') + '%', XS.kValE, fmt(T.qc) + ' avaliações QC']];
    kpis.forEach(function (k, i) {
      var c0 = 1 + i * 3;
      for (var c = c0; c < c0 + 3; c++) { put(3, c, { v: c === c0 ? k[0] : '', s: XS.kLab }); put(4, c, { v: c === c0 ? k[1] : '', s: k[2] }); put(5, c, { v: '', s: k[2] }); put(6, c, { v: c === c0 ? k[3] : '', s: XS.kSub }); }
      M.push(cL(c0) + '4:' + cL(c0 + 2) + '4', cL(c0) + '5:' + cL(c0 + 2) + '6', cL(c0) + '7:' + cL(c0 + 2) + '7');
    });
    alt[3] = 20; alt[4] = 22; alt[5] = 22; alt[6] = 18;
    // tabela "onde o tempo foi" (fonte da rosca) + resumo por pessoa
    var r0 = 50;
    put(r0 - 2, 1, { v: 'Resumo por pessoa', s: XS.sec }); put(r0 - 2, 13, { v: 'Onde o tempo do time foi', s: XS.sec });
    var cabR = [['Pessoa', 3], ['Dias', 1], ['Horas no CD', 1], ['Trabalho', 1], ['Returns', 1], ['Idle', 1], ['% Idle', 1], ['Status', 2]];
    function linhaR(r, cels) { var c = 1; cels.forEach(function (x, i) { var w = cabR[i][1]; for (var k = 0; k < w; k++) put(r, c + k, k ? { v: '', s: x.s } : x); if (w > 1) M.push(cL(c) + (r + 1) + ':' + cL(c + w - 1) + (r + 1)); c += w; }); }
    linhaR(r0 - 1, cabR.map(function (c) { return { v: c[0], s: XS.cab }; }));
    pk.forEach(function (k, i) { var x = porP[k], v = pIdle(x); linhaR(r0 + i, [{ v: x.nome, s: XS.txt }, { v: x.dias, s: XS.int }, cellH(x.wh), cellH(x.work), cellH(x.ret), cellH(x.idle), pc(x), { v: v > META ? '❌ Acima' : '✅ Dentro', s: XS.ctr }]); });
    linhaR(r0 + nP, [{ v: 'Total do time', s: XS.tTxt }, { v: T.dias, s: XS.tInt }, cellH(T.wh, 1), cellH(T.work, 1), cellH(T.ret, 1), cellH(T.idle, 1), { v: Math.round(vT * 10000) / 10000, s: XS.tPct }, { v: vT > META ? '❌ Acima' : '✅ Dentro', s: XS.tTxt }]);
    put(r0 - 1, 13, { v: 'Categoria', s: XS.cab }); put(r0 - 1, 14, { v: '', s: XS.cab }); M.push('N' + r0 + ':O' + r0); put(r0 - 1, 15, { v: 'Horas', s: XS.cab }); put(r0 - 1, 16, { v: '% do tempo', s: XS.cab });
    var catTot = CATS.reduce(function (s, c) { return s + (T[c[0]] || 0); }, 0);
    CATS.forEach(function (c, i) { put(r0 + i, 13, { v: c[1], s: XS.txt }); put(r0 + i, 14, { v: '', s: XS.txt }); M.push('N' + (r0 + i + 1) + ':O' + (r0 + i + 1)); put(r0 + i, 15, cellH(T[c[0]])); put(r0 + i, 16, { v: catTot ? Math.round(10000 * T[c[0]] / catTot) / 10000 : 0, s: XS.pct }); });
    var DSH = "'Dashboard'", PP = "'Por pessoa'", PD = "'Por dia'";
    var g = [
      { de: [1, 8], ate: [10, 27], xml: chBarras({ titulo: '% Idle por dia (meta 8%)', cat: PD + '!$A$5:$A$' + fimD, series: [{ nome: '% Idle', ref: PD + '!$H$5:$H$' + fimD, cor: 'EE4D2D', lbl: '0.0%', pos: 'outEnd' }], linha: { nome: 'Meta 8%', ref: PD + '!$I$5:$I$' + fimD, cor: '111827' }, fmt: '0%', legenda: true }) },
      { de: [10, 8], ate: [19, 27], xml: chRosca({ titulo: 'Onde o tempo do time foi', cat: DSH + '!$N$' + (r0 + 1) + ':$N$' + (r0 + CATS.length), ref: DSH + '!$P$' + (r0 + 1) + ':$P$' + (r0 + CATS.length), cores: CATS.map(function (c) { return c[2]; }) }) },
      { de: [1, 28], ate: [10, 47], xml: chBarras({ titulo: '% Idle por pessoa (maior → menor)', horiz: true, cat: PP + '!$A$5:$A$' + fimP, series: [{ nome: '% Idle', ref: PP + '!$O$5:$O$' + fimP, cor: 'EE4D2D', lbl: '0.0%', pos: 'outEnd' }], fmt: '0%', gap: 40 }) },
      { de: [10, 28], ate: [19, 47], xml: chBarras({ titulo: 'Horas por área — cada pessoa', horiz: true, empilhado: true, cat: PP + '!$A$5:$A$' + fimP, series: CATS.slice(0, 5).map(function (c, i) { return { nome: c[1], ref: PP + '!$' + cL(8 + i) + '$5:$' + cL(8 + i) + '$' + fimP, cor: c[2] }; }).concat([{ nome: 'Idle', ref: PP + '!$N$5:$N$' + fimP, cor: 'DC2626' }, { nome: 'Break', ref: PP + '!$G$5:$G$' + fimP, cor: 'CBD5E1' }]), fmt: '0', gap: 40, legenda: true }) }
    ];
    var abas = [
      { nome: 'Dashboard', linhas: LB, merges: M, alt: alt, larg: [2].concat(Array(18).fill(9.5)).concat([2]), graficos: g, zoom: 90, umaPagina: true },
      { nome: 'Por pessoa', linhas: LP, larg: [30, 34, 10, 11, 11, 11, 9, 10, 10, 10, 10, 10, 13, 9, 10, 13, 10, 14], congelar: 4, cor: '2563EB' },
      { nome: 'Por dia', linhas: LD, larg: [10, 12, 12, 10, 11, 11, 10, 10, 10, 11], congelar: 4, cor: 'F59E0B' },
      { nome: 'Atividades', linhas: LA, larg: [30].concat(top.map(function () { return 13; })).concat(resto.length ? [11] : []).concat([11, 30]), congelar: 4, cor: '8B5CF6' },
      { nome: 'Detalhe', linhas: LX, larg: [8, 30, 9, 11, 22, 60, 11, 9, 10, 10, 9, 9, 10], congelar: 4, cor: '64748B' }
    ];
    return { abas: abas, resumo: { pessoas: presentes.length, dias: T.dias, idle: vT, ret: T.work ? T.ret / T.work : 0 }, nome: 'Relatório de Alocação PE ' + ddmmA(D.js[0].dia).replace('/', '-') + (D.js.length > 1 ? ' a ' + ddmmA(D.js[D.js.length - 1].dia).replace('/', '-') : '') + '.xlsx' };
  }
  $('alRel').onclick = async function () {
    var b = this; b.disabled = true;
    try {
      var D = await alColetarTudo(alAviso);
      alAviso('Montando a planilha com dashboard e gráficos…', 97);
      var R = alMontarRelatorio(D);
      baixarBlob(await xlsxRico(R.abas), R.nome);
      alAviso('✅ Relatório baixado: ' + R.resumo.pessoas + ' pessoas · ' + R.resumo.dias + ' dias-pessoa · idle ' + (R.resumo.idle * 100).toFixed(1).replace('.', ',') + '% · ' + (R.resumo.ret * 100).toFixed(1).replace('.', ',') + '% do trabalho em Returns', 100);
    } catch (e) { alAviso('❌ ' + e.message, 0); }
    b.disabled = false;
  };
  // configurações do alerta
  $('qiOn').checked = !!cfg.qiOn; $('qiTol').value = cfg.qiTol || 3; $('qiUrl').value = cfg.qiUrl || '';
  if (cfg.qiTok) $('qiTok').placeholder = '•••••• token salvo (deixe vazio para manter)';
  $('qiSalvar').onclick = function () {
    var u = $('qiUrl').value.trim();
    if (u && !QI_HOST.test(u)) { $('qiSt').textContent = '❌ O link tem que ser o do servidor do Qualito (https://136-248-106-228.sslip.io/idle) ou um https://…dpaixao.site/….'; return; }
    cfg.qiUrl = u; cfg.qiTol = Math.max(1, Math.min(60, Number($('qiTol').value) || 3)); cfg.qiOn = $('qiOn').checked;
    if ($('qiTok').value.trim()) cfg.qiTok = $('qiTok').value.trim();
    $('qiTok').value = ''; if (cfg.qiTok) $('qiTok').placeholder = '•••••• token salvo (deixe vazio para manter)';
    salvarCfg();
    var falta = qiPronto();
    $('qiSt').innerHTML = falta ? '⚠️ Salvo, mas: ' + escH(falta) : '✅ Salvo. ' + (cfg.qiOn ? (alTRon ? 'Alertas ligados.' : 'Ligue o tempo real (item 1) para os alertas rodarem.') : 'Alertas desligados.');
  };
  $('qiOn').onchange = function () { $('qiSalvar').onclick(); };
  $('qiTeste').onclick = async function () {
    var b = this, eu = String(cfg.meuEmail || prEmailAuto() || '').toLowerCase(), agora = Math.floor(Date.now() / 1000);
    b.disabled = true; $('qiSt').textContent = 'Enviando teste…';
    try {
      var j = await qiEnviar([{ id: 'TESTE-' + agora, staff_no: 'S000000', email: eu, login: alLg(eu), nome: 'Teste do painel', turno: qiTurno(alLg(eu)), inicio_idle: agora - 240, minutos: 4, atividade_anterior: 'Teste' }], true);
      $('qiSt').innerHTML = '✅ Teste aceito pelo Qualito · privado ' + (j.privado || 0) + (j.falhas && j.falhas.length ? ' · ⚠️ ' + escH(JSON.stringify(j.falhas[0])) : '') + '. Confira o seu privado no SeaTalk.';
    } catch (e) { $('qiSt').textContent = '❌ ' + e.message; }
    b.disabled = false;
  };
  // ---------- 🖼️ Relatório diário de idle (imagem estilo dashboard) → Qualito posta no grupo ----------
  // intervalos de IDLE do dia a partir do histórico: cada IDLE vale até a próxima atividade que não seja IDLE
  function irIntervalos(lista, de, ate) {
    var l = (lista || []).slice().sort(function (a, b) { return a.ctime - b.ctime; }), out = [], cur = null;
    for (var i = 0; i < l.length; i++) {
      var ev = l[i], idle = /^idle$/i.test(ev.act_name);
      if (idle && !cur) cur = { ini: Math.max(ev.ctime, de) };
      if (!idle && cur) { cur.fim = Math.min(ev.ctime, ate); if (cur.fim > cur.ini) out.push(cur); cur = null; }
    }
    if (cur) { cur.fim = Math.min(ate, Math.floor(Date.now() / 1000)); if (cur.fim > cur.ini) out.push(cur); }
    return out;
  }
  async function irColetar(dia, aviso) {
    var ps = alPess(); if (!ps.length) throw new Error('Coloque o seu pessoal na lista da direita.');
    var z = dia.split('-').map(Number), de = Math.floor(new Date(z[0], z[1] - 1, z[2], 0, 0, 0).getTime() / 1000), ate = Math.min(de + 86399, Math.floor(Date.now() / 1000));
    if (ate <= de) throw new Error('Esse dia ainda não começou.');
    var tol = Math.max(1, Number(cfg.qiTol) || 3) * 60, res = [];
    await emParalelo(ps, 4, async function (p) {
      var r;
      try { r = await alTracking(p[0], de, ate); } catch (e) { if (/Sessão/.test(e.message)) throw e; return; }
      if (!r || r.erro || r.vazio || !r.sin) return;
      var hist = [];
      try { hist = (await alGet(DS + 'search_staff_tracking_history?staff_no=' + r.staff_no + '&from_time=' + de + '&to_time=' + ate)).list || []; } catch (e) { if (/Sessão/.test(e.message)) throw e; }
      var fimP = r.sout && r.sout > r.sin ? Math.min(ate, r.sout) : ate, iv = irIntervalos(hist, Math.max(de, r.sin), fimP), hora = [], pres = []; for (var h = 0; h < 24; h++) { hora.push(0); pres.push(0); }
      for (var t0 = Math.max(de, r.sin); t0 < fimP;) { var h0 = new Date(t0 * 1000).getHours(), f0 = Math.min(fimP, Math.floor(new Date(t0 * 1000).setMinutes(60, 0, 0) / 1000)); pres[h0] += (f0 - t0) / 60; t0 = f0; }
      iv.forEach(function (x) { for (var t = x.ini; t < x.fim;) { var hh = new Date(t * 1000).getHours(), fimH = Math.min(x.fim, Math.floor(new Date(t * 1000).setMinutes(60, 0, 0) / 1000)); hora[hh] += (fimH - t) / 60; t = fimH; } });
      var longos = iv.filter(function (x) { return x.fim - x.ini > tol; }), maior = iv.reduce(function (m, x) { return x.fim - x.ini > (m ? m.fim - m.ini : 0) ? x : m; }, null);
      var hIn = new Date(r.sin * 1000).getHours(), lg = alLg(p[0]);
      res.push({ nome: alNome(p), lg: lg, turno: (typeof retMapa !== 'undefined' && retMapa[lg]) || (hIn >= 5 && hIn < 12 ? 'T1' : hIn >= 12 && hIn < 21 ? 'T2' : 'T3'), sin: r.sin, wh: r.wh, brk: r.brk, idle: r.idle, hora: hora, pres: pres, eventos: longos.length, maior: maior });
    }, function (f, n) { aviso('Lendo o Staff Tracking de ' + dia.split('-').reverse().join('/') + '… ' + f + ' de ' + n, 5 + 85 * f / n); });
    res.sort(function (a, b) { return b.idle / Math.max(1, b.wh - b.brk) - a.idle / Math.max(1, a.wh - a.brk); });
    return { dia: dia, ps: ps, res: res, tol: tol / 60 };
  }
  function irDesenhar(D) {
    var W = 1600, PAD = 24, LH = 34, n = D.res.length, H = 64 + 118 + 300 + 70 + Math.max(1, n) * LH + 90;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d'), F = 'Inter, "Segoe UI", Roboto, Arial, sans-serif', M = '"JetBrains Mono", Consolas, "Courier New", monospace';
    var LAR = '#EE4D2D', VERM = '#DC2626', VERDE = '#067647', TXT = '#111827', SUAVE = '#6B7280', BORDA = '#E5E7EB';
    function rr(x, y, w, h, r, cor, borda) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); if (cor) { c.fillStyle = cor; c.fill(); } if (borda) { c.strokeStyle = borda; c.lineWidth = 1; c.stroke(); } }
    function tx(t, x, y, fonte, cor, al) { c.font = fonte; c.fillStyle = cor || TXT; c.textAlign = al || 'left'; c.textBaseline = 'alphabetic'; c.fillText(String(t), x, y); }
    function pc1(v) { return (v * 100).toFixed(1).replace('.', ',') + '%'; }
    function hm(sg) { sg = Math.round(sg || 0); return Math.floor(sg / 3600) + 'h' + String(Math.floor(sg % 3600 / 60)).padStart(2, '0'); }
    function mm(sg) { sg = Math.round(sg || 0); return sg >= 3600 ? hm(sg) : Math.floor(sg / 60) + ':' + String(sg % 60).padStart(2, '0'); }
    var T = { wh: 0, brk: 0, idle: 0, ev: 0, hora: [], pres: [] }; for (var h = 0; h < 24; h++) { T.hora.push(0); T.pres.push(0); }
    var maior = null;
    D.res.forEach(function (r) { T.wh += r.wh; T.brk += r.brk; T.idle += r.idle; T.ev += r.eventos; r.hora.forEach(function (m, i) { T.hora[i] += m; T.pres[i] += r.pres[i]; }); if (r.maior && (!maior || r.maior.fim - r.maior.ini > maior.x.fim - maior.x.ini)) maior = { x: r.maior, nome: r.nome }; });
    var pT = T.wh - T.brk > 0 ? T.idle / (T.wh - T.brk) : 0, META = 0.08, ddmm = D.dia.split('-').reverse().slice(0, 2).join('/');
    // fundo
    c.fillStyle = '#F4F5F7'; c.fillRect(0, 0, W, H);
    // barra preta
    c.fillStyle = '#0B0B0C'; c.fillRect(0, 0, W, 64);
    rr(PAD, 16, 32, 32, 7, LAR); tx('Q', PAD + 16, 39, 'bold 18px ' + F, '#fff', 'center');
    tx('QUALIDADE', PAD + 44, 30, 'bold 13px ' + M, '#fff'); tx('IDLE REPORT', PAD + 44, 48, 'bold 13px ' + M, LAR);
    tx('Overview de idle', 200, 32, 'bold 22px ' + F, '#fff'); tx('BRFPE1 · pessoal da qualidade · Staff Tracking do WMS', 200, 51, '12px ' + F, '#9CA3AF');
    var ref = 'Ref ' + ddmm + ' · fechado 23:59';
    c.font = '12px ' + M; var wr = c.measureText(ref).width + 34; rr(W - PAD - wr, 18, wr, 28, 14, '#111827', '#374151');
    c.beginPath(); c.arc(W - PAD - wr + 14, 32, 4, 0, 7); c.fillStyle = '#22C55E'; c.fill(); tx(ref, W - PAD - 12, 36, '12px ' + M, '#E5E7EB', 'right');
    // faixa laranja
    var gy = 76, gr = c.createLinearGradient(PAD, 0, W - PAD, 0); gr.addColorStop(0, '#E8402A'); gr.addColorStop(1, '#F7754A');
    rr(PAD, gy, W - 2 * PAD, 96, 14, null); c.fillStyle = gr; c.fill();
    tx('Fechamento do dia ' + ddmm, PAD + 22, gy + 38, 'bold 24px ' + F, '#fff');
    var linha = [['Idle do time', pc1(pT), pT > META], ['meta ≤ 8%', '', false], ['aproveitamento', pc1(1 - pT), pT > META], ['eventos > ' + D.tol + ' min', String(T.ev), T.ev > 0]], lx = PAD + 22;
    linha.forEach(function (it) {
      tx(it[0], lx, gy + 72, '15px ' + F, 'rgba(255,255,255,.92)'); c.font = '15px ' + F; lx += c.measureText(it[0]).width + 8;
      if (it[1]) { c.font = 'bold 14px ' + M; var w = c.measureText(it[1]).width + 16; rr(lx, gy + 55, w, 24, 12, it[2] ? '#9F1239' : '#166534'); tx(it[1], lx + w / 2, gy + 72, 'bold 14px ' + M, '#fff', 'center'); lx += w + 16; } else lx += 8;
    });
    tx(hm(T.idle), W - PAD - 22, gy + 58, 'bold 46px ' + M, '#fff', 'right');
    tx('em idle no dia · ' + D.res.length + ' pessoas com scan in', W - PAD - 22, gy + 82, '13px ' + F, 'rgba(255,255,255,.95)', 'right');
    // cards
    var cy = gy + 96 + 18, ch = 290, w1 = 390, w3 = 430, w2 = W - 2 * PAD - w1 - w3 - 32, x2 = PAD + w1 + 16, x3 = x2 + w2 + 16;
    [[PAD, w1, '📈  Idle × Meta', '% do tempo no CD (sem break)'], [x2, w2, '⏱️  Idle hora a hora', 'minutos em idle somando o time · vermelho = hora acima de 8%'], [x3, w3, '🚨  Eventos de idle', 'acima de ' + D.tol + ' min']].forEach(function (k) {
      rr(k[0], cy, k[1], ch, 12, '#fff', BORDA); tx(k[2], k[0] + 18, cy + 32, 'bold 17px ' + F, TXT); c.font = 'bold 17px ' + F; tx(k[3], k[0] + 26 + c.measureText(k[2]).width, cy + 32, '12px ' + F, SUAVE);
    });
    // card 1
    tx('IDLE DO DIA', PAD + 18, cy + 66, 'bold 11px ' + M, SUAVE); tx(pc1(pT), PAD + 18, cy + 112, 'bold 44px ' + M, pT > META ? VERM : VERDE);
    var dl = (pT - META) * 100; rr(PAD + 200, cy + 50, 172, 80, 8, pT > META ? '#FDE8E8' : '#E7F6EC');
    tx('DELTA vs META', PAD + 212, cy + 68, 'bold 11px ' + M, SUAVE); tx((dl > 0 ? '+' : '') + dl.toFixed(1).replace('.', ',') + ' pp', PAD + 212, cy + 110, 'bold 32px ' + M, pT > META ? VERM : VERDE);
    tx('meta ≤ 8,0% · aproveitamento ' + pc1(1 - pT), PAD + 18, cy + 136, '12px ' + F, SUAVE);
    tx('HORAS NO CD', PAD + 18, cy + 176, 'bold 11px ' + M, SUAVE); tx(hm(T.wh), PAD + 18, cy + 214, 'bold 30px ' + M, TXT); tx('break ' + hm(T.brk), PAD + 18, cy + 236, '12px ' + F, SUAVE);
    tx('HORAS EM IDLE', PAD + 200, cy + 176, 'bold 11px ' + M, SUAVE); tx(hm(T.idle), PAD + 200, cy + 214, 'bold 30px ' + M, pT > META ? VERM : TXT); tx(D.res.length + ' pessoas no dia', PAD + 200, cy + 236, '12px ' + F, SUAVE);
    // card 2: barras por hora
    var gx = x2 + 48, gw = w2 - 70, gyb = cy + 250, gh = 170, mx = Math.max(10, Math.max.apply(null, T.hora));
    var passo = mx <= 30 ? 10 : mx <= 60 ? 15 : mx <= 120 ? 30 : 60, top = Math.ceil(mx / passo) * passo;
    for (var v = 0; v <= top; v += passo) { var yy = gyb - gh * v / top; c.strokeStyle = '#EEF0F3'; c.beginPath(); c.moveTo(gx, yy); c.lineTo(gx + gw, yy); c.stroke(); tx(v, gx - 8, yy + 4, '11px ' + M, SUAVE, 'right'); }
    var bw = gw / 24;
    T.hora.forEach(function (m, i) {
      var bh = gh * m / top, bx = gx + i * bw + bw * 0.15;
      var acima = T.pres[i] > 0 && m / T.pres[i] > META;
      if (m > 0) { rr(bx, gyb - bh, bw * 0.7, Math.max(bh, 2), 3, acima ? VERM : LAR); if (m >= 1) tx(Math.round(m), bx + bw * 0.35, gyb - bh - 5, 'bold 11px ' + M, acima ? VERM : '#C2410C', 'center'); }
      tx(i, gx + i * bw + bw / 2, gyb + 18, '11px ' + M, SUAVE, 'center');
    });
    // card 3
    tx('EVENTOS > ' + D.tol + ' MIN', x3 + 18, cy + 66, 'bold 11px ' + M, SUAVE); tx(T.ev, x3 + 18, cy + 116, 'bold 50px ' + M, T.ev ? VERM : VERDE);
    var comEv = D.res.filter(function (r) { return r.eventos; }).length;
    tx(comEv + ' de ' + D.res.length + ' pessoas tiveram idle longo', x3 + 18, cy + 140, '12px ' + F, SUAVE);
    rr(x3 + 18, cy + 160, w3 - 36, 108, 10, '#FFF4F1', '#F6C8BC');
    tx('MAIOR IDLE DO DIA', x3 + 32, cy + 184, 'bold 11px ' + M, SUAVE);
    if (maior) { tx(mm(maior.x.fim - maior.x.ini), x3 + 32, cy + 228, 'bold 34px ' + M, VERM); c.font = 'bold 34px ' + M; var mw = c.measureText(mm(maior.x.fim - maior.x.ini)).width; tx('min', x3 + 38 + mw, cy + 228, '14px ' + F, SUAVE); tx(maior.nome + ' · ' + hhmm(maior.x.ini) + ' → ' + hhmm(maior.x.fim), x3 + 32, cy + 254, '13px ' + F, TXT); }
    if (maior && maior.x.fim - maior.x.ini >= 3600) { c.fillStyle = '#FFF4F1'; c.fillRect(x3 + 30, cy + 196, w3 - 64, 40); tx(hm(maior.x.fim - maior.x.ini), x3 + 32, cy + 228, 'bold 34px ' + M, VERM); }
    else tx('Nenhum evento de idle 🎉', x3 + 32, cy + 228, 'bold 18px ' + F, VERDE);
    // tabela por pessoa
    var ty = cy + ch + 18; rr(PAD, ty, W - 2 * PAD, H - ty - 50, 12, '#fff', BORDA);
    tx('👥  Idle por pessoa', PAD + 18, ty + 32, 'bold 17px ' + F, TXT); tx('ordenado pelo % de idle · minutos em idle por hora · verde ≤ 8% · vermelho > 8%', PAD + 200, ty + 32, '12px ' + F, SUAVE);
    var cols = [['PESSOA', 250], ['TURNO', 62], ['SCAN IN', 78], ['NO CD', 78], ['IDLE', 70], ['% IDLE', 92], ['EV.>' + D.tol + 'M', 82], ['MAIOR', 70]], x0 = PAD + 14, hy = ty + 62;
    var xs = [], xa = x0; cols.forEach(function (k) { xs.push(xa); xa += k[1]; });
    var hw = (W - PAD - 14 - xa) / 24;
    c.fillStyle = '#F9FAFB'; c.fillRect(PAD + 1, hy - 18, W - 2 * PAD - 2, 28);
    cols.forEach(function (k, i) { tx(k[0], xs[i] + (i ? k[1] / 2 : 4), hy, 'bold 11px ' + M, SUAVE, i ? 'center' : 'left'); });
    for (h = 0; h < 24; h++) tx(String(h).padStart(2, '0'), xa + h * hw + hw / 2, hy, 'bold 11px ' + M, SUAVE, 'center');
    if (!n) tx('Ninguém da lista teve scan in nesse dia.', x0 + 4, hy + 36, '14px ' + F, SUAVE);
    D.res.forEach(function (r, j) {
      var y = hy + 14 + j * LH, mid = y + LH / 2 + 5, p = r.wh - r.brk > 0 ? r.idle / (r.wh - r.brk) : 0, ruim = p > META;
      if (j % 2) { c.fillStyle = '#FAFAFB'; c.fillRect(PAD + 1, y, W - 2 * PAD - 2, LH); }
      c.strokeStyle = '#F1F2F4'; c.beginPath(); c.moveTo(PAD + 1, y + LH); c.lineTo(W - PAD - 1, y + LH); c.stroke();
      var nm = r.nome; c.font = 'bold 13px ' + F; while (c.measureText(nm).width > 238 && nm.length > 4) nm = nm.slice(0, -2) + '…';
      tx(nm, xs[0] + 4, mid, 'bold 13px ' + F, TXT);
      tx(r.turno, xs[1] + cols[1][1] / 2, mid, '13px ' + M, TXT, 'center');
      tx(hhmm(r.sin), xs[2] + cols[2][1] / 2, mid, '13px ' + M, TXT, 'center');
      tx(hm(r.wh), xs[3] + cols[3][1] / 2, mid, '13px ' + M, TXT, 'center');
      tx(hm(r.idle), xs[4] + cols[4][1] / 2, mid, '13px ' + M, TXT, 'center');
      rr(xs[5] + 8, y + 6, cols[5][1] - 16, LH - 12, 6, ruim ? '#FDE8E8' : '#E7F6EC'); tx(pc1(p), xs[5] + cols[5][1] / 2, mid, 'bold 13px ' + M, ruim ? VERM : VERDE, 'center');
      tx(r.eventos || '—', xs[6] + cols[6][1] / 2, mid, (r.eventos ? 'bold ' : '') + '13px ' + M, r.eventos ? VERM : SUAVE, 'center');
      tx(r.maior ? mm(r.maior.fim - r.maior.ini) : '—', xs[7] + cols[7][1] / 2, mid, '13px ' + M, TXT, 'center');
      r.hora.forEach(function (m, i) {
        var cx = xa + i * hw + 1.5, cor = m < 0.5 ? '#F3F4F6' : m < 5 ? '#FDE7D6' : m < 15 ? '#F9A27A' : m < 30 ? '#EF5A35' : '#B91C1C';
        rr(cx, y + 5, hw - 3, LH - 10, 4, cor); if (m >= 0.5) tx(Math.round(m), cx + (hw - 3) / 2, mid, 'bold 11px ' + M, m < 15 ? '#7C2D12' : '#fff', 'center');
      });
    });
    tx('Gerado pelo Qualidade Sup em ' + new Date().toLocaleString('pt-BR').slice(0, 17) + ' · fonte: WMS Staff Tracking · idle = tempo em IDLE ÷ (tempo no CD − break)', PAD, H - 20, '12px ' + F, SUAVE);
    return { canvas: cv, resumo: { pT: pT, idle: T.idle, ev: T.ev, pessoas: D.res.length, maior: maior ? { nome: maior.nome, seg: maior.x.fim - maior.x.ini } : null } };
  }
  function irPng(cv) { return new Promise(function (ok) { cv.toBlob(function (b) { var fr = new FileReader(); fr.onload = function () { ok({ blob: b, b64: String(fr.result).split(',')[1] }); }; fr.readAsDataURL(b); }, 'image/png'); }); }
  function irOntem() { var d = new Date(); d.setDate(d.getDate() - 1); return isoDia(d); }
  function irAviso(t, pct) { alAviso(t, pct); $('irSt').textContent = t; }
  async function irGerar(dia, aviso) { var D = await irColetar(dia, aviso); aviso('Desenhando a imagem…', 95); var R = irDesenhar(D); R.png = await irPng(R.canvas); R.dia = dia; return R; }
  async function irMandar(R, atraso) {
    var falta = qiPronto(); if (falta) throw new Error(falta);
    var ddmm = R.dia.split('-').reverse().slice(0, 2).join('/'), s = R.resumo;
    var texto = '📊 Fechamento de idle ' + ddmm + ' · idle do time ' + (s.pT * 100).toFixed(1).replace('.', ',') + '% (meta ≤ 8%) · ' + s.ev + ' eventos > ' + (Number(cfg.qiTol) || 3) + ' min' + (s.maior ? ' · maior: ' + s.maior.nome + ' ' + Math.floor(s.maior.seg / 60) + ' min' : '') + (atraso ? ' · (enviado com atraso)' : '');
    var url = String(cfg.qiUrl).replace(/\/idle\/?$/, '') + '/relatorio';
    var r = await ponte('qualito', { url: url, token: cfg.qiTok, corpo: JSON.stringify({ tipo: 'relatorio_idle', whs: 'BRFPE1', dia: R.dia, texto: texto, imagem_png_base64: R.png.b64 }) }), j = null;
    try { j = JSON.parse(r.texto); } catch (e) {}
    if (r.status === 401) throw new Error('Token recusado pelo Qualito (401).');
    if (r.status === 404) throw new Error('O Qualito ainda não tem o endereço /relatorio (falta atualizar o bot).');
    if (r.status !== 200 || !j || !j.ok) throw new Error('Qualito respondeu ' + r.status + (j && j.erro ? ': ' + j.erro : ''));
    return j;
  }
  $('irDia').value = irOntem();
  $('irAuto').checked = !!cfg.irAuto;
  $('irAuto').onchange = function () { cfg.irAuto = this.checked; if (this.checked) cfg.irUlt = irOntem(); salvarCfg(); $('irSt').textContent = this.checked ? 'Ligado: a partir desta meia-noite, todo dia às 00:00 manda o dia anterior (se este painel estiver aberto; senão, assim que abrir).' : 'Envio automático desligado.'; };
  $('irVer').onclick = async function () {
    var b = this; b.disabled = true;
    try { var R = await irGerar($('irDia').value || irOntem(), irAviso); baixarBlob(R.png.blob, 'Idle PE ' + R.dia.split('-').reverse().join('-') + '.png'); irAviso('✅ Imagem baixada (' + Math.round(R.png.blob.size / 1024) + ' KB).', 100); }
    catch (e) { irAviso('❌ ' + e.message, 0); }
    b.disabled = false;
  };
  $('irMandar').onclick = async function () {
    var b = this; b.disabled = true;
    try { var R = await irGerar($('irDia').value || irOntem(), irAviso); var j = await irMandar(R, false); irAviso('✅ Enviado pro grupo pelo Qualito (' + Math.round(R.png.blob.size / 1024) + ' KB)' + (j.grupo === 0 ? ' — mas o Qualito disse que não postou no grupo' : '') + '.', 100); }
    catch (e) { irAviso('❌ ' + e.message, 0); }
    b.disabled = false;
  };
  // automático: a partir das 00:00, manda o dia anterior uma vez (se o PC estava fechado, manda quando abrir)
  var irRodando = false;
  setInterval(async function () {
    if (!SUP || !cfg.irAuto || irRodando) return;
    var alvo = irOntem(); if (cfg.irUlt === alvo || (cfg.irFalhaEm && Date.now() - cfg.irFalhaEm < 10 * 60000)) return;
    irRodando = true;
    try { var R = await irGerar(alvo, function (t) { $('irSt').textContent = '🕛 ' + t; }); await irMandar(R, new Date().getHours() >= 1); cfg.irUlt = alvo; delete cfg.irFalhaEm; salvarCfg(); $('irSt').textContent = '✅ Fechamento de ' + alvo.split('-').reverse().join('/') + ' enviado às ' + new Date().toLocaleTimeString('pt-BR').slice(0, 5) + '.'; }
    catch (e) { cfg.irFalhaEm = Date.now(); salvarCfg(); $('irSt').textContent = '❌ Fechamento automático não foi: ' + e.message + ' (tento de novo em 10 min)'; }
    irRodando = false;
  }, 60000);
  // ---------- 🤝 coleta do time: configuração central no Qualito, qualquer Qualidade Sup aberto coleta ----------
  var QI_PADRAO = 'https://136-248-106-228.sslip.io/idle';
  function ctBase() { return String(cfg.qiUrl || QI_PADRAO).replace(/\/idle\/?$/, ''); }
  async function ctPost(caminho, corpo) {
    var app = String(window[G.app] || '');
    if (!(temApp && /^ext-/.test(app) && !menorV(app.slice(4), '1.3.0'))) throw new Error('atualize a extensão Qualidade Sup (1.3 ou mais nova)');
    if (!cfg.qiTok) throw new Error('falta a chave do time');
    var r = await ponte('qualito', { url: ctBase() + caminho, token: cfg.qiTok, corpo: JSON.stringify(corpo || {}) }), j = null;
    try { j = JSON.parse(r.texto); } catch (e) {}
    if (r.status === 401) throw new Error('chave recusada pelo Qualito');
    if (r.status === 403) throw new Error('chave de admin recusada');
    if (r.status === 404) throw new Error('o Qualito ainda não tem a configuração do time (falta atualizar o bot)');
    if (r.status !== 200 || !j || !j.ok) throw new Error('Qualito respondeu ' + r.status + (j && j.erro ? ': ' + j.erro : ''));
    return j;
  }
  function ctAplicar(c) {
    if (!c) return;
    if (Array.isArray(c.pessoal)) cfg.alPessoal = c.pessoal;
    if (c.retPessoal && Array.isArray(c.retPessoal.pessoas)) cfg.retPessoal = c.retPessoal;
    if (c.qiTol) cfg.qiTol = c.qiTol;
    cfg.qiUrl = cfg.qiUrl || QI_PADRAO;
    cfg.qiOn = !!c.idle;
    if (!!c.fechamento && !cfg.irAuto && !cfg.irUlt) cfg.irUlt = irOntem();
    cfg.irAuto = !!c.fechamento;
    if (!!c.relatorio && !cfg.qrAuto && !cfg.qrUlt) cfg.qrUlt = irOntem();
    cfg.qrAuto = !!c.relatorio;
    if (!!c.semanal && !cfg.isAuto && !cfg.isUlt) { var y7 = new Date(); y7.setDate(y7.getDate() - 7); cfg.isUlt = isSemana(y7).chave; }
    cfg.isAuto = !!c.semanal;
    if (!!c.semanalR && !cfg.isAutoR && !cfg.isUltR) { var y8 = new Date(); y8.setDate(y8.getDate() - 7); cfg.isUltR = isSemana(y8).chave; }
    cfg.isAutoR = !!c.semanalR;
    if (c.looker && c.looker.url) { cfg.lkUrl = c.looker.url; if (c.looker.tok) cfg.lkTok = c.looker.tok; if (c.looker.dash) cfg.lkDash = c.looker.dash; cfg.lkAuto = !!c.looker.auto; }
    if (c.prodTok) cfg.prodTok = c.prodTok;
    cfg.prodAuto = !!c.produtividade && !!cfg.prodTok;
    cfg.ctVersao = c.versao || 0; cfg.ctEm = Date.now(); salvarCfg();
    alPessTela(); retCfgCarregar();
    if ($('lkUrl')) { $('lkUrl').value = cfg.lkUrl || ''; $('lkDash').value = cfg.lkDash || ''; $('lkAuto').checked = !!cfg.lkAuto; }
    $('qiOn').checked = !!cfg.qiOn; $('qiTol').value = cfg.qiTol || 3; $('qiUrl').value = cfg.qiUrl || ''; $('irAuto').checked = !!cfg.irAuto; $('qrAuto').checked = !!cfg.qrAuto; $('isAuto').checked = !!cfg.isAuto; if ($('isAutoR')) $('isAutoR').checked = !!cfg.isAutoR;
  }
  function ctTela(msg) {
    $('ctOn').checked = !!cfg.ctOn;
    var liga = [cfg.qiOn ? 'alertas de idle' : '', cfg.irAuto ? 'fechamento de idle 00:00' : '', cfg.qrAuto ? 'relatório da Qualidade 00:00' : '', cfg.isAuto ? 'idle semanal (domingo)' : '', cfg.lkAuto ? 'base do Looker (1 h)' : '', cfg.prodAuto ? 'produtividade' : ''].filter(Boolean).join(', ');
 var htm = (msg ? msg + '<br>' : '') + (cfg.ctOn ? '🟢 Coletando' + (liga ? ': ' + liga : ' (nada ligado na configuração do time)') + (cfg.ctEm ? ' · configuração de ' + new Date(cfg.ctEm).toLocaleString('pt-BR').slice(0, 17) : '') : '⚪ Este painel não está coletando.');
    $('ctSt').innerHTML = htm; if ($('ctSt2')) $('ctSt2').innerHTML = htm;
    if (cfg.qiTok && $('ctChave2')) $('ctChave2').placeholder = '•••••• chave salva (deixe vazio para manter)';
  }
  async function ctLer(silencioso) {
    try { var j = await ctPost('/config/ler', {}); ctAplicar(j.config); ctTela(silencioso ? '' : '✅ Configuração do time carregada (' + ((j.config && j.config.pessoal) || []).length + ' pessoas).'); }
    catch (e) { ctTela('⚠️ Não consegui puxar a configuração: ' + escH(e.message) + '.'); }
  }
  async function ctPublicar(silencioso) {
    if (!(await retSouDono())) return;
    try {
      if (!cfg.ctAdmin) throw new Error('falta a chave de admin');
      await ctPost('/config/salvar', { admin: cfg.ctAdmin, config: { versao: Date.now(), pessoal: cfg.alPessoal || [], retPessoal: cfg.retPessoal || { pessoas: [] }, qiTol: Number(cfg.qiTol) || 3, idle: !!cfg.qiOn, fechamento: !!cfg.irAuto, relatorio: !!cfg.qrAuto, looker: cfg.lkUrl ? { url: cfg.lkUrl, tok: cfg.lkTok || '', dash: cfg.lkDash || '', auto: !!cfg.lkAuto } : null, semanalR: !!cfg.isAutoR, semanal: !!cfg.isAuto, produtividade: !!cfg.prodAuto, prodTok: cfg.prodTok || '' } });
      cfg.ctEm = Date.now(); salvarCfg(); ctTela('✅ Configuração publicada pro time.');
    } catch (e) { ctTela((silencioso ? '⚠️ Salvo aqui, mas não publiquei pro time: ' : '❌ ') + escH(e.message) + '.'); }
  }
  $('ctConectar').onclick = function () {
    var k = $('ctChave').value.trim(); if (k) cfg.qiTok = k;
    $('ctChave').value = ''; cfg.qiUrl = cfg.qiUrl || QI_PADRAO; cfg.ctOn = true; salvarCfg(); ctLer(false);
  };
  $('ctAtualizar').onclick = function () { ctLer(false); };
  $('ctConectar2').onclick = function () { var k = $('ctChave2').value.trim(); if (!k && !cfg.qiTok) { $('ctSt2').textContent = 'Digite a chave do time.'; return; } $('ctChave').value = k; $('ctChave2').value = ''; $('ctConectar').onclick(); };
  $('ctOn').onchange = function () { cfg.ctOn = this.checked; salvarCfg(); if (cfg.ctOn) ctLer(false); else ctTela(); };
  $('ctPublicar').onclick = function () { var a = $('ctAdmin').value.trim(); if (a) cfg.ctAdmin = a; $('ctAdmin').value = ''; salvarCfg(); ctPublicar(false); };
  if (cfg.ctAdmin) $('ctAdmin').placeholder = '•••••• chave de admin salva';
  if (cfg.qiTok) $('ctChave').placeholder = '•••••• chave salva (deixe vazio para manter)';
  retSouDono().then(function (d) { if (d && SUP) $('ctDono').style.display = 'block'; });
  ctTela();
  if (SUP && cfg.ctOn) setTimeout(function () { ctLer(true); }, 5000);
  setInterval(function () { if (SUP && cfg.ctOn) ctLer(true); }, 30 * 60000);
  // coletor: mesmo com o tempo real desligado na tela, confere o idle a cada 60 s para os alertas
  setInterval(function () { if (SUP && cfg.ctOn && cfg.qiOn && !alTRon && alPess().length) alAtualizar(); }, 60000);
  // ---------- 📋 Relatório diário da Qualidade (00:00 → agora): idle, Returns, backlog EOS, Cubiscan → imagem → Qualito ----------
  function hmTxt(ts) { var d = new Date(ts * 1000); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }
  async function qrColetar(dia, ateTs, aviso) {
    var ps = alPess(); if (!ps.length) throw new Error('Coloque o pessoal da qualidade na lista da direita (👥 Meu pessoal).');
    var z = dia.split('-').map(Number), de = Math.floor(new Date(z[0], z[1] - 1, z[2], 0, 0, 0).getTime() / 1000), ate = Math.min(ateTs, de + 86399);
    if (ate <= de) throw new Error('Esse dia ainda não começou.');
    var D = { dia: dia, de: de, ate: ate, pessoas: [], ret: null, eos: null, cub: null, erros: {} };
    // 1) pessoas: Staff Tracking + histórico (idle) + atividades
    await emParalelo(ps, 3, async function (p) {
      var o = { nome: alNome(p), lg: alLg(p[0]), email: p[0] };
      try {
        var r = await alTracking(p[0], de, ate);
        if (r && !r.erro && !r.vazio && r.sin) {
          o.r = r;
          var fimP = r.sout && r.sout > r.sin ? Math.min(ate, r.sout) : ate;
          // tempo em cada atividade = Activity Summary do WMS (scan in → scan out ou agora)
          var at = await alResumoAtiv(r.staff_no, r.sin, fimP);
          o.idleS = 0; o.brkS = 0; o.totS = 0;
          at.forEach(function (a) { if (/^(scanin|scanout)$/i.test(a.act_name)) return; o.totS += a.use_time; if (/^idle$/i.test(a.act_name)) o.idleS += a.use_time; if (/^breakmeal$/i.test(a.act_name)) o.brkS += a.use_time; });
          if (!at.length) { o.idleS = r.idle; o.brkS = r.brk; o.totS = r.wh; }
          o.atv = at.filter(function (a) { return !/^(idle|breakmeal|scanin|scanout)$/i.test(a.act_name) && a.use_time >= 60; });
          o.princ = (o.atv[0] || {}).act_name || '';
          var hIn = new Date(r.sin * 1000).getHours();
          o.turno = (typeof retMapa !== 'undefined' && retMapa[o.lg]) || (hIn >= 5 && hIn < 12 ? 'T1' : hIn >= 12 && hIn < 21 ? 'T2' : 'T3');
        } else if (r && r.erro) o.erro = r.erro;
      } catch (e) { if (/Sessão/.test(e.message)) throw e; o.erro = e.message; }
      if (!o.turno && typeof retMapa !== 'undefined') o.turno = retMapa[o.lg] || '';
      D.pessoas.push(o);
    }, function (f, n) { aviso('Pessoal: Staff Tracking ' + f + ' de ' + n + '…', 3 + 40 * f / n); });
    // 2) Returns avaliados (QC no WMS) de 00:00 até agora
    try {
      retAvisoAlt = function (t, pct) { aviso('Returns: ' + t, 45 + 30 * Math.min(100, pct || 0) / 100); };
      D.ret = await retPuxar(dia, dia, '00:00', ate >= de + 86340 ? '23:59' : hmTxt(ate));
    } catch (e) { if (/Sessão/.test(e.message)) throw e; D.erros.ret = e.message; }
    finally { retAvisoAlt = null; }
    // 3) Backlog de Returns (EOS · Registro de Tratativas): só LHs com saldo > 0
    aviso('Backlog de Returns: lendo o EOS…', 78);
    try { var e1 = await ponte('eosBacklog', {}); D.eos = (e1.lhs || []).filter(function (x) { return x.saldo > 0; }).sort(function (a, b) { return b.saldo - a.saldo; }); }
    catch (e) { D.erros.eos = e.message; }
    // 4) Cubagem (Cubiscan · BRFPE1): backlog
    aviso('Cubagem: lendo o Cubiscan…', 88);
    try {
      // mesma regra do Cubiscan: SKU único; "com estoque" (col. Sim) = acionável, o resto = travado
      var c1 = await ponte('cubiscan', { whs: 'BRFPE1', criados: true }), sim = {}, nao = {}, tipo = {};
      (c1.rows || []).forEach(function (r) { var sku = String(r[2]); if (r[14] === 'Sim') sim[sku] = r; else nao[sku] = r; });
      Object.keys(sim).concat(Object.keys(nao).filter(function (k) { return !sim[k]; })).forEach(function (k) { var r = sim[k] || nao[k], t = r[5] || 'Outro'; tipo[t] = (tipo[t] || 0) + 1; });
      var acion = Object.keys(sim).length, trav = Object.keys(nao).filter(function (k) { return !sim[k]; }).length;
      // produtividade: tarefas "Concluída" no dia do relatório, por quem cubou
      var prod = null, ddmmD = dia.split('-').reverse().slice(0, 2).join('/');
      if (Array.isArray(c1.criados)) {
        prod = {};
        c1.criados.forEach(function (r) { if (r[4] !== 'Concluída' || String(r[18]).slice(0, 5) !== ddmmD) return; var op = String(r[11] || '').toLowerCase(); prod[op] = (prod[op] || 0) + 1; });
      }
      D.cub = { acion: acion, trav: trav, total: acion + trav, tipo: tipo, prod: prod, atualizado: c1.lastUpdate || '' };
    } catch (e) { D.erros.cub = e.message; }
    return D;
  }
  function qrDesenhar(D) {
    var W = 1600, PAD = 24, LH = 36, n = D.pessoas.filter(function (p) { return p.r; }).length, H = 64 + 124 + 300 + 80 + Math.max(1, n) * LH + 70;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d'), F = 'Inter, "Segoe UI", Roboto, Arial, sans-serif', M = '"JetBrains Mono", Consolas, "Courier New", monospace';
    var LAR = '#EE4D2D', VERM = '#DC2626', VERDE = '#067647', TXT = '#111827', SUAVE = '#6B7280', BORDA = '#E5E7EB', META = 0.08;
    function rr(x, y, w, h, r, cor, borda) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); if (cor) { c.fillStyle = cor; c.fill(); } if (borda) { c.strokeStyle = borda; c.lineWidth = 1; c.stroke(); } }
    function tx(t, x, y, fonte, cor, al) { c.font = fonte; c.fillStyle = cor || TXT; c.textAlign = al || 'left'; c.textBaseline = 'alphabetic'; c.fillText(String(t), x, y); }
    function corta(t, w, fonte) { c.font = fonte; t = String(t); while (c.measureText(t).width > w && t.length > 4) t = t.slice(0, -2) + '…'; return t; }
    function pc1(v) { return (v * 100).toFixed(1).replace('.', ',') + '%'; }
    function hm(sg) { sg = Math.round(sg || 0); return Math.floor(sg / 3600) + 'h' + String(Math.floor(sg % 3600 / 60)).padStart(2, '0'); }
    function mm(sg) { sg = Math.round(sg || 0); return sg >= 3600 ? hm(sg) : Math.floor(sg / 60) + ':' + String(sg % 60).padStart(2, '0'); }
    var ddmm = D.dia.split('-').reverse().slice(0, 2).join('/'), fechado = D.ate >= D.de + 86340, ateTxt = fechado ? '23:59' : hmTxt(D.ate);
    function dur(sg) { sg = Math.round(sg || 0); return sg < 3600 ? Math.round(sg / 60) + ' min' : hm(sg); }
    function pIdle(p) { var b = p.totS - p.brkS; return b > 0 ? p.idleS / b : 0; }
    var pres = D.pessoas.filter(function (p) { return p.r; }), T = { tot: 0, brk: 0, idle: 0 }, maisIdle = null, acima = 0;
    pres.forEach(function (p) { T.tot += p.totS; T.brk += p.brkS; T.idle += p.idleS; if (!maisIdle || p.idleS > maisIdle.idleS) maisIdle = p; if (pIdle(p) > META) acima++; });
    var pT = T.tot - T.brk > 0 ? T.idle / (T.tot - T.brk) : 0;
    // Returns por pessoa
    var qcP = {}, lin = D.ret ? D.ret.linhas : [], rs = { ret: 0, sd: 0 };
    lin.forEach(function (l) { var k = retLg(l.rep); qcP[k] = qcP[k] || {}; qcP[k][l.qc] = 1; if (l.cond === 'Retorno ao estoque') rs.ret++; if (/Salvados|Descarte|Liquidate/.test(l.cond)) rs.sd++; });
    var qcDe = function (lg) { return qcP[lg] ? Object.keys(qcP[lg]).length : 0; }, qcTime = D.pessoas.reduce(function (s, p) { return s + qcDe(p.lg); }, 0);
    var eosSoma = D.eos ? D.eos.reduce(function (s, x) { return s + x.saldo; }, 0) : null;
    function cubDe(p) { return D.cub && D.cub.prod ? (D.cub.prod[String(p.email || '').toLowerCase()] || 0) : 0; }
    var cubTime = D.pessoas.reduce(function (s, p) { return s + cubDe(p); }, 0);
    // fundo + barra preta
    c.fillStyle = '#F4F5F7'; c.fillRect(0, 0, W, H); c.fillStyle = '#0B0B0C'; c.fillRect(0, 0, W, 64);
    rr(PAD, 16, 32, 32, 7, LAR); tx('Q', PAD + 16, 39, 'bold 18px ' + F, '#fff', 'center');
    tx('QUALIDADE', PAD + 44, 30, 'bold 13px ' + M, '#fff'); tx('DAILY REPORT', PAD + 44, 48, 'bold 13px ' + M, LAR);
    tx(fechado ? 'Resumo do dia ' + ddmm + ' — time de Qualidade' : 'Parcial do time de Qualidade', 200, 32, 'bold 22px ' + F, '#fff');
    tx('BRFPE1 · supervisora Isabel · ' + D.pessoas.length + ' pessoas na lista', 200, 51, '12px ' + F, '#9CA3AF');
    var ref = 'Ref ' + ddmm + ' · 00:00 → ' + (fechado ? '23:59:59 · fechado' : ateTxt); c.font = '12px ' + M; var wr = c.measureText(ref).width + 34;
    rr(W - PAD - wr, 18, wr, 28, 14, '#111827', '#374151'); c.beginPath(); c.arc(W - PAD - wr + 14, 32, 4, 0, 7); c.fillStyle = fechado ? '#22C55E' : '#F59E0B'; c.fill(); tx(ref, W - PAD - 12, 36, '12px ' + M, '#E5E7EB', 'right');
    // faixa laranja
    var gy = 76, gr = c.createLinearGradient(PAD, 0, W - PAD, 0); gr.addColorStop(0, '#E8402A'); gr.addColorStop(1, '#F7754A');
    rr(PAD, gy, W - 2 * PAD, 104, 14, null); c.fillStyle = gr; c.fill();
    tx(fechado ? 'Resumo do dia ' + ddmm + ' · das 00:00 até 23:59:59' : 'Resumo de hoje ' + ddmm + ' · das 00:00 até ' + ateTxt, PAD + 22, gy + 40, 'bold 24px ' + F, '#fff');
    var itens = [['Presentes', pres.length + ' de ' + D.pessoas.length, false], ['Idle', pc1(pT), pT > META], ['Returns avaliados', D.ret ? fmt(D.ret.tasks) : '—', false],
      ['Backlog Returns', eosSoma == null ? '—' : fmt(eosSoma) + ' · ' + D.eos.length + ' LHs', eosSoma > 0], ['Cubagem acionável', D.cub ? fmt(D.cub.acion) + ' SKUs' : '—', D.cub && D.cub.acion > 0]], lx = PAD + 22;
    itens.forEach(function (it) {
      tx(it[0], lx, gy + 78, '15px ' + F, 'rgba(255,255,255,.95)'); c.font = '15px ' + F; lx += c.measureText(it[0]).width + 8;
      c.font = 'bold 14px ' + M; var w = c.measureText(it[1]).width + 16; rr(lx, gy + 61, w, 24, 12, it[2] ? '#9F1239' : '#166534'); tx(it[1], lx + w / 2, gy + 78, 'bold 14px ' + M, '#fff', 'center'); lx += w + 18;
    });
    tx(D.ret ? fmt(D.ret.tasks) : '—', W - PAD - 22, gy + 60, 'bold 46px ' + M, '#fff', 'right');
    tx('avaliações de Returns no CD · ' + fmt(qcTime) + ' do time', W - PAD - 22, gy + 86, '13px ' + F, 'rgba(255,255,255,.95)', 'right');
    // 4 cards
    var cy = gy + 104 + 16, ch = 280, cw = (W - 2 * PAD - 48) / 4, xs4 = [0, 1, 2, 3].map(function (i) { return PAD + i * (cw + 16); });
    [['⏱️  Idle', 'meta ≤ 8%'], ['↩️  Returns avaliados', 'QC no WMS'], ['📦  Backlog de Returns', 'EOS · LHs com saldo > 0'], ['📏  Cubagem', 'Cubiscan · BRFPE1']].forEach(function (k, i) {
      rr(xs4[i], cy, cw, ch, 12, '#fff', BORDA); tx(k[0], xs4[i] + 18, cy + 32, 'bold 17px ' + F, TXT); c.font = 'bold 17px ' + F; tx(k[1], xs4[i] + 26 + c.measureText(k[0]).width, cy + 32, '12px ' + F, SUAVE);
    });
    function lista(x, y, w, linhas) { linhas.forEach(function (l, i) { var yy = y + i * 26; c.strokeStyle = '#F1F2F4'; c.beginPath(); c.moveTo(x, yy + 8); c.lineTo(x + w, yy + 8); c.stroke(); tx(corta(l[0], w - 90, '13px ' + F), x, yy, '13px ' + F, TXT); tx(l[1], x + w, yy, 'bold 13px ' + M, l[2] || TXT, 'right'); }); }
    function falha(x, msg) { tx('Não consegui ler:', x + 18, cy + 80, 'bold 14px ' + F, VERM); var p = corta(msg || 'erro', cw - 40, '12px ' + F); tx(p, x + 18, cy + 102, '12px ' + F, SUAVE); }
    var x = xs4[0], iw = cw - 36;
    tx('IDLE DO TIME', x + 18, cy + 64, 'bold 11px ' + M, SUAVE); tx(pc1(pT), x + 18, cy + 108, 'bold 40px ' + M, pT > META ? VERM : VERDE);
    tx('aproveitamento ' + pc1(1 - pT) + ' · ' + dur(T.idle) + ' em idle no time', x + 18, cy + 132, '12px ' + F, SUAVE);
    tx('ACIMA DE 8%', x + 18, cy + 172, 'bold 11px ' + M, SUAVE); tx(acima + ' de ' + pres.length, x + 18, cy + 202, 'bold 24px ' + M, acima ? VERM : VERDE);
    tx('MAIS TEMPO EM IDLE', x + iw / 2 + 18, cy + 172, 'bold 11px ' + M, SUAVE);
    if (maisIdle && maisIdle.idleS > 0) { tx(dur(maisIdle.idleS), x + iw / 2 + 18, cy + 202, 'bold 24px ' + M, TXT); tx(corta(maisIdle.nome + ' · ' + pc1(pIdle(maisIdle)), iw / 2, '12px ' + F), x + iw / 2 + 18, cy + 222, '12px ' + F, SUAVE); } else tx('—', x + iw / 2 + 18, cy + 202, 'bold 24px ' + M, SUAVE);
    x = xs4[1];
    if (D.ret) {
      tx('AVALIAÇÕES (QC) NO CD', x + 18, cy + 64, 'bold 11px ' + M, SUAVE); tx(fmt(D.ret.tasks), x + 18, cy + 108, 'bold 40px ' + M, TXT);
      tx(fmt(lin.length) + ' linhas · ' + pctTxt(rs.ret, lin.length) + ' retorno ao estoque · ' + fmt(rs.sd) + ' salvados/descarte', x + 18, cy + 132, '12px ' + F, SUAVE);
      var top = D.pessoas.filter(function (p) { return qcDe(p.lg); }).sort(function (a, b) { return qcDe(b.lg) - qcDe(a.lg); }).slice(0, 3).map(function (p) { return [p.nome, fmt(qcDe(p.lg))]; });
      lista(x + 18, cy + 170, iw, [['Do time da qualidade', fmt(qcTime), LAR]].concat(top));
    } else falha(x, D.erros.ret);
    x = xs4[2];
    if (D.eos) {
      tx('SALDO EM ABERTO', x + 18, cy + 64, 'bold 11px ' + M, SUAVE); tx(fmt(eosSoma), x + 18, cy + 108, 'bold 40px ' + M, eosSoma ? VERM : VERDE);
      tx(D.eos.length + ' LHs com saldo · negativas ignoradas', x + 18, cy + 132, '12px ' + F, SUAVE);
      var l3 = D.eos.slice(0, 3).map(function (e) { return [/^LH/i.test(e.lh) ? e.lh : 'LH ' + e.lh, fmt(e.saldo)]; });
      if (D.eos.length > 3) l3.push(['+ ' + (D.eos.length - 3) + ' LHs', fmt(D.eos.slice(3).reduce(function (s, e) { return s + e.saldo; }, 0))]);
      if (!l3.length) l3 = [['Nenhuma LH com saldo 🎉', '0', VERDE]];
      lista(x + 18, cy + 170, iw, l3);
    } else falha(x, D.erros.eos);
    x = xs4[3];
    if (D.cub) {
      tx('COM ESTOQUE · ACIONÁVEL', x + 18, cy + 64, 'bold 11px ' + M, SUAVE); tx(fmt(D.cub.acion), x + 18, cy + 108, 'bold 40px ' + M, VERDE);
      tx('backlog total ' + fmt(D.cub.total) + ' · ' + fmt(D.cub.trav) + ' sem estoque (travado)', x + 18, cy + 132, '12px ' + F, SUAVE);
      var lc = Object.keys(D.cub.tipo).map(function (t) { return [t + ' (backlog)', fmt(D.cub.tipo[t])]; });
      if (D.cub.prod) { lc.unshift(['Cubados no dia pelo time', fmt(cubTime), LAR]); var tc = D.pessoas.filter(function (p) { return cubDe(p); }).sort(function (a, b) { return cubDe(b) - cubDe(a); })[0]; if (tc) lc.push(['Mais cubou: ' + tc.nome, fmt(cubDe(tc))]); }
      lista(x + 18, cy + 170, iw, lc.slice(0, 4));
    } else falha(x, D.erros.cub);
    // tabela por pessoa
    var ty = cy + ch + 16; rr(PAD, ty, W - 2 * PAD, H - ty - 40, 12, '#fff', BORDA);
    tx('👥  Por pessoa', PAD + 18, ty + 32, 'bold 17px ' + F, TXT); tx('só quem teve scan in · produção e tempo em cada atividade · idle = Activity Summary do WMS · % idle = idle ÷ (tempo no CD − break)', PAD + 150, ty + 32, '12px ' + F, SUAVE);
    var cols = [['PESSOA', 220, 'l'], ['TURNO', 60], ['RETURNS (QC)', 110], ['QC/H', 70], ['CUBADOS', 90], ['ATIVIDADES (TEMPO EM CADA)', 470, 'l'], ['SCAN IN', 76], ['SCAN OUT', 80], ['NO CD', 72], ['IDLE', 80], ['% IDLE', 0]];
    var x0 = PAD + 16, hy = ty + 64, xs = [], xa = x0; cols.forEach(function (k) { xs.push(xa); xa += k[1]; }); cols[cols.length - 1][1] = W - PAD - 16 - xs[xs.length - 1];
    c.fillStyle = '#F9FAFB'; c.fillRect(PAD + 1, hy - 19, W - 2 * PAD - 2, 30);
    cols.forEach(function (k, i) { tx(k[0], k[2] ? xs[i] + 4 : xs[i] + k[1] / 2, hy, 'bold 11px ' + M, SUAVE, k[2] ? 'left' : 'center'); });
    var ordT = { T1: 1, T2: 2, T3: 3 };
    if (!pres.length) tx('Ninguém da lista teve scan in até ' + ateTxt + '.', x0 + 4, hy + 36, '14px ' + F, SUAVE);
    pres.slice().sort(function (a, b) { return (ordT[a.turno] || 9) - (ordT[b.turno] || 9) || a.nome.localeCompare(b.nome); }).forEach(function (p, j) {
      var y = hy + 14 + j * LH, mid = y + LH / 2 + 5;
      if (j % 2) { c.fillStyle = '#FAFAFB'; c.fillRect(PAD + 1, y, W - 2 * PAD - 2, LH); }
      c.strokeStyle = '#F1F2F4'; c.beginPath(); c.moveTo(PAD + 1, y + LH); c.lineTo(W - PAD - 1, y + LH); c.stroke();
      var r = p.r, pi = pIdle(p), ruim = pi > META, q = qcDe(p.lg), cb = cubDe(p), horas = Math.max(0.25, (p.totS - p.brkS) / 3600), aberto = !r.sout || r.sout < r.sin;
      tx(corta(p.nome, 210, 'bold 13px ' + F), xs[0] + 4, mid, 'bold 13px ' + F, TXT);
      tx(p.turno || '—', xs[1] + cols[1][1] / 2, mid, '13px ' + M, TXT, 'center');
      tx(q ? fmt(q) : '—', xs[2] + cols[2][1] / 2, mid, (q ? 'bold ' : '') + '13px ' + M, q ? TXT : SUAVE, 'center');
      tx(q ? (q / horas).toFixed(1).replace('.', ',') : '—', xs[3] + cols[3][1] / 2, mid, '13px ' + M, q ? TXT : SUAVE, 'center');
      tx(cb ? fmt(cb) : (D.cub && D.cub.prod ? '—' : '?'), xs[4] + cols[4][1] / 2, mid, (cb ? 'bold ' : '') + '13px ' + M, cb ? TXT : SUAVE, 'center');
      // atividades: chips com o tempo em cada uma (Activity Summary)
      var ax = xs[5] + 4, lim = xs[5] + cols[5][1] - 8;
      (p.atv || []).slice(0, 4).forEach(function (a) {
        var t = a.act_name + ' ' + dur(a.use_time); c.font = '12px ' + M; var w = c.measureText(t).width + 14;
        if (ax + w > lim) return;
        rr(ax, y + 8, w, LH - 16, 6, '#F3F4F6'); tx(t, ax + 7, mid - 1, '12px ' + M, '#374151'); ax += w + 6;
      });
      if (!(p.atv || []).length) tx('—', ax, mid, '13px ' + M, SUAVE);
      tx(hhmm(r.sin), xs[6] + cols[6][1] / 2, mid, '13px ' + M, TXT, 'center');
      tx(aberto ? 'no CD' : hhmm(r.sout), xs[7] + cols[7][1] / 2, mid, '13px ' + M, aberto ? SUAVE : TXT, 'center');
      tx(hm(p.totS), xs[8] + cols[8][1] / 2, mid, '13px ' + M, TXT, 'center');
      tx(p.idleS ? dur(p.idleS) : '0 min', xs[9] + cols[9][1] / 2, mid, 'bold 13px ' + M, ruim ? VERM : TXT, 'center');
      rr(xs[10] + 10, y + 7, cols[10][1] - 20, LH - 14, 6, ruim ? '#FDE8E8' : '#E7F6EC'); tx(pc1(pi), xs[10] + cols[10][1] / 2, mid, 'bold 13px ' + M, ruim ? VERM : VERDE, 'center');
    });
    tx('Gerado pelo Qualidade Sup em ' + new Date().toLocaleString('pt-BR').slice(0, 17) + ' · WMS Staff Tracking e QC Tasks · EOS Returns From Buyer (Registro de Tratativas) · Cubiscan BRFPE1' + (D.cub && D.cub.atualizado ? ' (atualizado ' + D.cub.atualizado + ')' : ''), PAD, H - 14, '12px ' + F, SUAVE);
    if (D.cub && !D.cub.prod) tx('Cubados por pessoa: atualize a extensão Qualidade Sup (1.4) em dpaixao.site/qualidadesup', W - PAD, H - 34, 'bold 12px ' + F, VERM, 'right');
    return { canvas: cv, resumo: { pres: pres.length, total: D.pessoas.length, pT: pT, qc: D.ret ? D.ret.tasks : null, qcTime: qcTime, eos: eosSoma, lhs: D.eos ? D.eos.length : 0, cub: D.cub ? D.cub.acion : null, cubTime: D.cub && D.cub.prod ? cubTime : null, ateTxt: ateTxt, fechado: fechado } };
  }
  async function qrGerar(dia, ateTs, aviso) { var D = await qrColetar(dia, ateTs, aviso); aviso('Desenhando a imagem…', 96); var R = qrDesenhar(D); R.png = await irPng(R.canvas); R.dia = dia; return R; }
  async function qrMandar(R) {
    var falta = qiPronto(); if (falta) throw new Error(falta);
    var s = R.resumo, ddmm = R.dia.split('-').reverse().slice(0, 2).join('/');
    var texto = '📋 ' + (s.fechado ? 'Resumo do dia ' + ddmm + ' (00:00 até 23:59:59)' : 'Parcial da Qualidade ' + ddmm + ' (00:00 até ' + s.ateTxt + ')') + ' · presentes ' + s.pres + '/' + s.total + ' · idle ' + (s.pT * 100).toFixed(1).replace('.', ',') + '%' +
      (s.qc != null ? ' · Returns ' + s.qc + ' (' + s.qcTime + ' do time)' : '') + (s.eos != null ? ' · backlog Returns ' + s.eos + ' em ' + s.lhs + ' LHs' : '') + (s.cub != null ? ' · cubagem acionável ' + s.cub + ' SKUs' + (s.cubTime != null ? ' (' + s.cubTime + ' cubados pelo time)' : '') : '');
    var url = String(cfg.qiUrl).replace(/\/idle\/?$/, '') + '/relatorio';
    var r = await ponte('qualito', { url: url, token: cfg.qiTok, corpo: JSON.stringify({ tipo: 'relatorio_qualidade', whs: 'BRFPE1', dia: R.dia, chave: 'qualidade|' + R.dia + '|' + (s.fechado ? 'fechamento' : s.ateTxt), texto: texto, imagem_png_base64: R.png.b64 }) }), j = null;
    try { j = JSON.parse(r.texto); } catch (e) {}
    if (r.status === 401) throw new Error('Token recusado pelo Qualito (401).');
    if (r.status === 404) throw new Error('O Qualito ainda não tem o endereço /relatorio (falta atualizar o bot).');
    if (r.status !== 200 || !j || !j.ok) throw new Error('Qualito respondeu ' + r.status + (j && j.erro ? ': ' + j.erro : ''));
    return j;
  }
  function qrAviso(t, pct) { alAviso(t, pct); $('qrSt').textContent = t; }
  $('qrVer').onclick = async function () {
    var b = this; b.disabled = true;
    try { var R = await qrGerar(isoDia(new Date()), Math.floor(Date.now() / 1000), qrAviso); baixarBlob(R.png.blob, 'Qualidade PE ' + R.dia.split('-').reverse().join('-') + ' ate ' + R.resumo.ateTxt.replace(':', 'h') + '.png'); qrAviso('✅ Imagem baixada (00:00 → ' + R.resumo.ateTxt + ').', 100); }
    catch (e) { qrAviso('❌ ' + e.message, 0); }
    b.disabled = false;
  };
  $('qrMandar').onclick = async function () {
    var b = this; b.disabled = true;
    try { var R = await qrGerar(isoDia(new Date()), Math.floor(Date.now() / 1000), qrAviso); var j = await qrMandar(R); qrAviso('✅ Enviado pro grupo pelo Qualito (00:00 → ' + R.resumo.ateTxt + ')' + (j.repetido ? ' — o Qualito disse que já tinha postado esse' : '') + '.', 100); }
    catch (e) { qrAviso('❌ ' + e.message, 0); }
    b.disabled = false;
  };
  $('qrAuto').checked = !!cfg.qrAuto;
  $('qrAuto').onchange = function () { cfg.qrAuto = this.checked; if (this.checked) cfg.qrUlt = irOntem(); salvarCfg(); $('qrSt').textContent = this.checked ? 'Ligado: a partir desta meia-noite, às 00:00 manda o fechamento do dia anterior (00:00 → 23:59).' : 'Envio automático desligado.'; };
  var qrRodando = false;
  setInterval(async function () {
    if (!SUP || !cfg.qrAuto || qrRodando) return;
    var alvo = irOntem(); if (cfg.qrUlt === alvo || (cfg.qrFalhaEm && Date.now() - cfg.qrFalhaEm < 10 * 60000)) return;
    qrRodando = true;
    try { var z = alvo.split('-').map(Number), fim = Math.floor(new Date(z[0], z[1] - 1, z[2], 23, 59, 59).getTime() / 1000); var R = await qrGerar(alvo, fim, function (t) { $('qrSt').textContent = '🕛 ' + t; }); await qrMandar(R); cfg.qrUlt = alvo; delete cfg.qrFalhaEm; salvarCfg(); $('qrSt').textContent = '✅ Fechamento da Qualidade de ' + alvo.split('-').reverse().join('/') + ' enviado às ' + new Date().toLocaleTimeString('pt-BR').slice(0, 5) + '.'; }
    catch (e) { cfg.qrFalhaEm = Date.now(); salvarCfg(); $('qrSt').textContent = '❌ Fechamento automático não foi: ' + e.message + ' (tento de novo em 10 min)'; }
    qrRodando = false;
  }, 60000);
  // ---------- 🗓️ Idle semanal (domingo → sábado; W1 = semana que contém 1º de janeiro) ----------
  function isSemana(d) {
    var s = new Date(d.getFullYear(), d.getMonth(), d.getDate()); s.setDate(s.getDate() - s.getDay());
    var sab = new Date(s); sab.setDate(s.getDate() + 6);
    var ano = sab.getFullYear(), j1 = new Date(ano, 0, 1), w1 = new Date(j1); w1.setDate(j1.getDate() - j1.getDay());
    var n = Math.round((s - w1) / (7 * 864e5)) + 1, dias = [];
    for (var i = 0; i < 7; i++) { var x = new Date(s); x.setDate(s.getDate() + i); dias.push(isoDia(x)); }
    return { ano: ano, n: n, rot: 'W' + n, chave: ano + '-W' + String(n).padStart(2, '0'), dias: dias, ini: dias[0], fim: dias[6] };
  }
  function isDdmm(iso) { var p = iso.split('-'); return p[2] + '/' + p[1]; }
  var IS_DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  // eventos de IDLE pelo histórico: começa no 1º IDLE, termina na próxima atividade; guarda de onde veio e pra onde foi
  function isRotulo(t) { return t === 'logo após o scan in' || t === 'início do turno' ? 'Entrada (antes da 1ª tarefa)' : t === 'volta do break' ? 'Volta do break' : t === 'ScanOut' ? 'Depois do scan out' : t === 'ainda em idle / scan out' ? 'Sem atividade até o fim do dia' : t; }
  function isEventos(lista, de, ate) {
    var l = (lista || []).slice().sort(function (a, b) { return a.ctime - b.ctime; }), out = [], cur = null, ant = '';
    for (var i = 0; i < l.length; i++) {
      var ev = l[i], nome = String(ev.act_name || ''), idle = /^idle$/i.test(nome);
      if (idle && !cur) cur = { ini: Math.max(ev.ctime, de), ant: ant || 'Entrada (antes da 1ª tarefa)' };
      else if (!idle && cur) { cur.fim = Math.min(ev.ctime, ate); cur.dep = /^scanout$/i.test(nome) ? 'Saída (bateu scan out)' : /^breakmeal$/i.test(nome) ? 'Break' : nome; if (cur.fim > cur.ini) out.push(cur); cur = null; }
      if (!idle) ant = /^scanin$/i.test(nome) ? 'Entrada (antes da 1ª tarefa)' : /^scanout$/i.test(nome) ? 'Depois do scan out' : /^breakmeal$/i.test(nome) ? 'Volta do break' : nome;
    }
    if (cur) { cur.fim = Math.min(ate, Math.floor(Date.now() / 1000)); cur.dep = cur.fim >= Math.floor(Date.now() / 1000) - 60 ? 'Ainda em idle agora' : 'Sem atividade até o fim do dia'; if (cur.fim > cur.ini) out.push(cur); }
    return out;
  }
  // cache dos dias já fechados (não mudam): pessoa × dia
  var IS_CACHE = CHAVE + '_idleDias';
  function isCacheLer() { try { return JSON.parse(localStorage.getItem(IS_CACHE) || '{}'); } catch (e) { return {}; } }
  function isCacheGravar(c) {
    var lim = isoDia(new Date(Date.now() - 70 * 864e5)); Object.keys(c).forEach(function (d) { if (d < lim) delete c[d]; });
    try { localStorage.setItem(IS_CACHE, JSON.stringify(c)); } catch (e) { try { localStorage.removeItem(IS_CACHE); } catch (e2) {} }
  }
  async function isColetarDia(dia, ps, cache, aviso, base, peso) {
    var hoje = isoDia(new Date()), c = cache[dia] && dia < hoje ? cache[dia] : null, faltam = ps.filter(function (p) { var o = c && c.p[p[0].toLowerCase()]; return !o || (o.sin && o.rv !== 2); });
    if (!faltam.length) return c.p;
    var z = dia.split('-').map(Number), de = Math.floor(new Date(z[0], z[1] - 1, z[2], 0, 0, 0).getTime() / 1000), ate = Math.min(de + 86399, Math.floor(Date.now() / 1000)), res = c ? c.p : {};
    if (ate <= de) return res;
    await emParalelo(faltam, 4, async function (p) {
      var em = p[0].toLowerCase(), o = { aus: true };
      try {
        var r = await alTracking(p[0], de, ate);
        if (r && !r.erro && !r.vazio && r.sin) {
          var fimP = r.sout && r.sout > r.sin ? Math.min(ate, r.sout) : ate, at = await alResumoAtiv(r.staff_no, r.sin, fimP), hist = [];
          o = { sin: r.sin, sout: r.sout > r.sin ? r.sout : 0, tot: 0, brk: 0, idle: 0, ret: 0, rv: 2 };
          at.forEach(function (a) { if (/^(scanin|scanout)$/i.test(a.act_name)) return; o.tot += a.use_time; if (/^RI/i.test(a.act_name)) o.ret += a.use_time; if (/^idle$/i.test(a.act_name)) o.idle += a.use_time; if (/^breakmeal$/i.test(a.act_name)) o.brk += a.use_time; });
          if (!at.length) { o.tot = r.wh; o.brk = r.brk; o.idle = r.idle; o.ret = r.ret || 0; }
          try { hist = (await alGet(DS + 'search_staff_tracking_history?staff_no=' + r.staff_no + '&from_time=' + de + '&to_time=' + ate)).list || []; } catch (e) { if (/Sessão/.test(e.message)) throw e; }
          o.ev = isEventos(hist, Math.max(de, r.sin), fimP).map(function (e) { return [e.ini, e.fim, e.ant, e.dep]; });
        } else if (r && r.erro) o = { erro: r.erro };
      } catch (e) { if (/Sessão/.test(e.message)) throw e; o = { erro: e.message }; }
      res[em] = o;
    }, function (f, n) { aviso('Idle de ' + isDdmm(dia) + ': ' + f + ' de ' + n + ' pessoas…', base + peso * f / n); });
    if (dia < hoje) { cache[dia] = { em: Date.now(), p: res }; }
    return res;
  }
  async function isColetar(sem, aviso, comAnterior) {
    var ps = alPess(); if (!ps.length) throw new Error('Coloque o pessoal da qualidade na lista da direita (👥 Meu pessoal).');
    var cache = isCacheLer(), hoje = isoDia(new Date()), dias = sem.dias.filter(function (d) { return d <= hoje; }), S = { sem: sem, ps: ps, dias: {}, ant: null };
    var tot = dias.length + (comAnterior ? 7 : 0), k = 0;
    for (var i = 0; i < dias.length; i++, k++) S.dias[dias[i]] = await isColetarDia(dias[i], ps, cache, aviso, 2 + 90 * k / tot, 90 / tot);
    if (comAnterior) {
      var x = new Date(Number(sem.ini.slice(0, 4)), Number(sem.ini.slice(5, 7)) - 1, Number(sem.ini.slice(8, 10)) - 7), pa = isSemana(x);
      S.ant = { sem: pa, dias: {} };
      for (i = 0; i < 7; i++, k++) S.ant.dias[pa.dias[i]] = await isColetarDia(pa.dias[i], ps, cache, aviso, 2 + 90 * k / tot, 90 / tot);
    }
    isCacheGravar(cache);
    return S;
  }
  function isResumir(S, diasObj) {
    var tol = Math.max(1, Number(cfg.qiTol) || 3) * 60, P = {}, T = { tot: 0, brk: 0, idle: 0, ev3: 0, ant: {}, hora: [], dia: {} };
    for (var h = 0; h < 24; h++) T.hora.push(0);
    S.ps.forEach(function (p) { P[p[0].toLowerCase()] = { nome: alNome(p), lg: alLg(p[0]), em: p[0].toLowerCase(), tot: 0, brk: 0, idle: 0, dias: 0, ev3: 0, maior: null, ant: {}, porDia: {}, sins: [] }; });
    Object.keys(diasObj).forEach(function (d) {
      var dd = diasObj[d] || {}; T.dia[d] = T.dia[d] || { tot: 0, brk: 0, idle: 0 };
      Object.keys(P).forEach(function (em) {
        var o = dd[em], x = P[em]; if (!o || o.aus || o.erro) return;
        if (S.soRet && !(o.ret > 0)) return;
        // proteção: se os eventos do histórico não batem com o total do Activity Summary, não usa os eventos desse dia
        var somaEv = (o.ev || []).reduce(function (s2, e) { return s2 + Math.max(0, e[1] - e[0]); }, 0), evOk = somaEv <= o.idle * 1.3 + 300;
        var evs = evOk ? (o.ev || []) : [], tot = o.tot, brk = o.brk, idl = o.idle;
        if (S.soRet) {   // Returns: só o tempo em atividades RI + o idle que veio de RI
          evs = evs.filter(function (e) { return /^RI/i.test(e[2]); });
          idl = evs.reduce(function (s2, e) { return s2 + Math.max(0, e[1] - e[0]); }, 0); tot = o.ret + idl; brk = 0;
        }
        x.tot += tot; x.brk += brk; x.idle += idl; x.dias++; x.sins.push(o.sin); x.porDia[d] = { tot: tot, brk: brk, idle: idl };
        T.tot += tot; T.brk += brk; T.idle += idl; T.dia[d].tot += tot; T.dia[d].brk += brk; T.dia[d].idle += idl;
        if (!evOk) { T.incons = (T.incons || 0) + 1; x.incons = (x.incons || 0) + 1; return; }
        evs.forEach(function (e) {
          e[2] = isRotulo(e[2]); e[3] = isRotulo(e[3]);
          var du = e[1] - e[0]; if (du <= 0) return;
          x.ant[e[2]] = (x.ant[e[2]] || 0) + du; T.ant[e[2]] = (T.ant[e[2]] || 0) + du;
          if (du > tol) { x.ev3++; T.ev3++; }
          if (!x.maior || du > x.maior.du) x.maior = { du: du, ini: e[0], dia: d, ant: e[2] };
          for (var t = e[0]; t < e[1];) { var hh = new Date(t * 1000).getHours(), f = Math.min(e[1], Math.floor(new Date(t * 1000).setMinutes(60, 0, 0) / 1000)); T.hora[hh] += f - t; t = f; }
        });
      });
    });
    Object.keys(P).forEach(function (em) { var x = P[em], b = x.tot - x.brk; x.p = b > 0 ? x.idle / b : 0; var h0 = x.sins.length ? new Date(x.sins[0] * 1000).getHours() : -1; x.turno = (typeof retMapa !== 'undefined' && retMapa[x.lg]) || (h0 < 0 ? '' : h0 >= 5 && h0 < 12 ? 'T1' : h0 >= 12 && h0 < 21 ? 'T2' : 'T3'); });
    T.p = T.tot - T.brk > 0 ? T.idle / (T.tot - T.brk) : 0;
    return { P: P, T: T, tol: tol / 60 };
  }
  function isDesenhar(S) {
    var R = isResumir(S, S.dias), A = S.ant ? isResumir(S, S.ant.dias) : null, sem = S.sem, META = 0.08;
    var pres = Object.keys(R.P).map(function (k) { return R.P[k]; }).filter(function (x) { return x.dias; }).sort(function (a, b) { return b.p - a.p || b.idle - a.idle; });
    var hoje = isoDia(new Date()), fechada = sem.fim < hoje, ateTxt = fechada ? isDdmm(sem.fim) : isDdmm(hoje) + ' ' + hhmm(Math.floor(Date.now() / 1000));
    var W = 1600, PAD = 24, LH = 38, n = pres.length, H = 64 + 124 + 316 + 16 + 170 + 16 + 74 + Math.max(1, n) * LH + 84;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d'), F = 'Inter, "Segoe UI", Roboto, Arial, sans-serif', M = '"JetBrains Mono", Consolas, "Courier New", monospace';
    var LAR = '#EE4D2D', VERM = '#DC2626', VERDE = '#067647', AMB = '#B45309', TXT = '#111827', SUAVE = '#6B7280', BORDA = '#E5E7EB';
    function rr(x, y, w, h, r, cor, borda) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); if (cor) { c.fillStyle = cor; c.fill(); } if (borda) { c.strokeStyle = borda; c.lineWidth = 1; c.stroke(); } }
    function tx(t, x, y, fonte, cor, al) { c.font = fonte; c.fillStyle = cor || TXT; c.textAlign = al || 'left'; c.textBaseline = 'alphabetic'; c.fillText(String(t), x, y); }
    function corta(t, w, fonte) { c.font = fonte; t = String(t); while (c.measureText(t).width > w && t.length > 4) t = t.slice(0, -2) + '…'; return t; }
    function pc1(v) { return (v * 100).toFixed(1).replace('.', ',') + '%'; }
    function hm(sg) { sg = Math.round(sg || 0); return Math.floor(sg / 3600) + 'h' + String(Math.floor(sg % 3600 / 60)).padStart(2, '0'); }
    function dur(sg) { sg = Math.round(sg || 0); return sg < 3600 ? Math.round(sg / 60) + ' min' : hm(sg); }
    function corP(v) { return v > 0.12 ? VERM : v > META ? AMB : VERDE; }
    function fundoP(v) { return v > 0.12 ? '#FDE8E8' : v > META ? '#FEF3C7' : '#E7F6EC'; }
    // fundo + barra preta
    c.fillStyle = '#F4F5F7'; c.fillRect(0, 0, W, H); c.fillStyle = '#0B0B0C'; c.fillRect(0, 0, W, 64);
    rr(PAD, 16, 32, 32, 7, LAR); tx('Q', PAD + 16, 39, 'bold 18px ' + F, '#fff', 'center');
    tx('QUALIDADE', PAD + 44, 30, 'bold 13px ' + M, '#fff'); tx(S.soRet ? 'IDLE RETURNS' : 'IDLE SEMANAL', PAD + 44, 48, 'bold 13px ' + M, LAR);
    tx('Idle da semana ' + sem.rot + (S.soRet ? ' — Returns (time de Qualidade)' : ' — time de Qualidade'), 210, 32, 'bold 22px ' + F, '#fff');
    tx('BRFPE1 · supervisora Isabel · domingo ' + isDdmm(sem.ini) + ' a sábado ' + isDdmm(sem.fim) + (S.soRet ? ' · só tempo em RI e idle que veio de RI' : '') + ' · Activity Summary + histórico do WMS', 210, 51, '12px ' + F, '#9CA3AF');
    var ref = sem.rot + '/' + sem.ano + ' · ' + (fechada ? 'semana fechada' : 'parcial até ' + ateTxt); c.font = '12px ' + M; var wr = c.measureText(ref).width + 34;
    rr(W - PAD - wr, 18, wr, 28, 14, '#111827', '#374151'); c.beginPath(); c.arc(W - PAD - wr + 14, 32, 4, 0, 7); c.fillStyle = fechada ? '#22C55E' : '#F59E0B'; c.fill(); tx(ref, W - PAD - 12, 36, '12px ' + M, '#E5E7EB', 'right');
    // faixa
    var gy = 76, gr = c.createLinearGradient(PAD, 0, W - PAD, 0); gr.addColorStop(0, '#E8402A'); gr.addColorStop(1, '#F7754A');
    rr(PAD, gy, W - 2 * PAD, 104, 14, null); c.fillStyle = gr; c.fill();
    tx((S.soRet ? 'Returns · ' : 'Semana ') + sem.rot + ' · ' + isDdmm(sem.ini) + ' a ' + isDdmm(sem.fim) + (fechada ? '' : ' (até ' + ateTxt + ')'), PAD + 22, gy + 40, 'bold 24px ' + F, '#fff');
    // aproveitamento da semana = 100% − média do % de idle do pessoal (cada pessoa pesa igual)
    function mediaIdle(RR) { var ls = Object.keys(RR.P).map(function (k) { return RR.P[k]; }).filter(function (x) { return x.dias; }); return ls.length ? ls.reduce(function (s2, x) { return s2 + x.p; }, 0) / ls.length : null; }
    var mIdle = mediaIdle(R) || 0, aprov = 1 - mIdle, mAnt = A ? mediaIdle(A) : null, dAprov = mAnt == null ? null : ((1 - mIdle) - (1 - mAnt)) * 100;
    var acima = pres.filter(function (x) { return x.p > META; }).length, dPP = dAprov;
    var itens = [['Média de idle do pessoal', pc1(mIdle), mIdle > META], ['vs ' + (S.ant ? S.ant.sem.rot : 'sem. anterior'), dAprov == null ? '—' : (dAprov > 0 ? '+' : '') + dAprov.toFixed(1).replace('.', ',') + ' pp', dAprov != null && dAprov < 0], ['Acima de 8%', acima + ' de ' + pres.length, acima > 0], ['Eventos > ' + R.tol + ' min', String(R.T.ev3), R.T.ev3 > 0], ['Em idle', hm(R.T.idle), false]], lx = PAD + 22;
    itens.forEach(function (it) {
      tx(it[0], lx, gy + 78, '15px ' + F, 'rgba(255,255,255,.95)'); c.font = '15px ' + F; lx += c.measureText(it[0]).width + 8;
      c.font = 'bold 14px ' + M; var w = c.measureText(it[1]).width + 16; rr(lx, gy + 61, w, 24, 12, it[2] ? '#9F1239' : '#166534'); tx(it[1], lx + w / 2, gy + 78, 'bold 14px ' + M, '#fff', 'center'); lx += w + 18;
    });
    var bate = aprov >= 0.92;
    tx((bate ? '✅ ' : '❌ ') + pc1(aprov), W - PAD - 22, gy + 60, 'bold 46px ' + M, '#fff', 'right');
    tx('aproveitamento da semana (meta ≥ 92%) · 100% − ' + pc1(mIdle) + ' de idle, média do pessoal', W - PAD - 22, gy + 86, '13px ' + F, 'rgba(255,255,255,.95)', 'right');
    // linha 1: idle por dia | de onde caíram | quem mais ficou
    var cy = gy + 104 + 16, ch = 316, w1 = 560, w2 = 480, w3 = W - 2 * PAD - w1 - w2 - 32, x2 = PAD + w1 + 16, x3 = x2 + w2 + 16;
    [[PAD, w1, '📅  Aproveitamento por dia', 'meta ≥ 92% · média do pessoal'], [x2, w2, '🔎  De onde caíram em idle', 'atividade logo antes do IDLE'], [x3, w3, '🏷️  Maior % de idle', 'ordem por % · meta até 8%']].forEach(function (k) {
      rr(k[0], cy, k[1], ch, 12, '#fff', BORDA); tx(k[2], k[0] + 18, cy + 32, 'bold 17px ' + F, TXT); c.font = 'bold 17px ' + F; tx(k[3], k[0] + 26 + c.measureText(k[2]).width, cy + 32, '12px ' + F, SUAVE);
    });
    // barras por dia: aproveitamento do dia = 100% − média do % de idle de quem trabalhou no dia
    function aprovDia(d) { var ls = pres.filter(function (x) { return x.porDia[d] && x.porDia[d].tot - x.porDia[d].brk > 0; }); if (!ls.length) return null; return 1 - ls.reduce(function (s2, x) { var o = x.porDia[d]; return s2 + o.idle / (o.tot - o.brk); }, 0) / ls.length; }
    var gx = PAD + 56, gw = w1 - 80, gyb = cy + 270, gh = 190, vals = sem.dias.map(aprovDia), mn = Math.min.apply(null, vals.filter(function (v) { return v != null; }).concat([0.92]));
    var base = Math.max(0, Math.floor((mn - 0.04) * 50) / 50), topo = 1;
    for (var v = base; v <= topo + 1e-9; v += (topo - base) <= 0.2 ? 0.04 : 0.1) { var yy = gyb - gh * (v - base) / (topo - base); c.strokeStyle = '#EEF0F3'; c.beginPath(); c.moveTo(gx, yy); c.lineTo(gx + gw, yy); c.stroke(); tx(Math.round(v * 100) + '%', gx - 8, yy + 4, '11px ' + M, SUAVE, 'right'); }
    var bw = gw / 7;
    sem.dias.forEach(function (d, i) {
      var p = vals[i], bx = gx + i * bw + bw * 0.2, bh = p == null ? 0 : gh * (p - base) / (topo - base);
      if (p != null) { rr(bx, gyb - bh, bw * 0.6, Math.max(bh, 2), 4, p < 0.92 ? VERM : '#22A06B'); tx(pc1(p), bx + bw * 0.3, gyb - bh - 6, 'bold 12px ' + M, p < 0.92 ? VERM : VERDE, 'center'); }
      else tx('—', bx + bw * 0.3, gyb - 6, '12px ' + M, SUAVE, 'center');
      tx(IS_DIAS[i], gx + i * bw + bw / 2, gyb + 18, 'bold 12px ' + F, TXT, 'center'); tx(isDdmm(d), gx + i * bw + bw / 2, gyb + 33, '11px ' + M, SUAVE, 'center');
    });
    var ym = gyb - gh * (0.92 - base) / (topo - base); c.setLineDash([6, 5]); c.strokeStyle = '#111827'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(gx, ym); c.lineTo(gx + gw, ym); c.stroke(); c.setLineDash([]); c.lineWidth = 1; tx('meta 92%', gx + gw, ym - 5, 'bold 11px ' + M, TXT, 'right');
    // de onde caíram
    var ants = Object.keys(R.T.ant).sort(function (a, b) { return R.T.ant[b] - R.T.ant[a]; }), totAnt = ants.reduce(function (s, k) { return s + R.T.ant[k]; }, 0);
    if (!ants.length) tx('Sem eventos de idle no histórico.', x2 + 18, cy + 80, '14px ' + F, SUAVE);
    ants.slice(0, 7).forEach(function (k, i) {
      var y = cy + 64 + i * 34, v = R.T.ant[k], pct = totAnt ? v / totAnt : 0, bwid = w2 - 36 - 120;
      tx(corta(k, 200, '13px ' + F), x2 + 18, y + 12, '13px ' + F, TXT);
      rr(x2 + 18, y + 18, bwid, 8, 4, '#F3F4F6'); rr(x2 + 18, y + 18, Math.max(3, bwid * pct), 8, 4, i === 0 ? VERM : LAR);
      tx(dur(v), x2 + w2 - 70, y + 24, 'bold 13px ' + M, TXT, 'right'); tx(Math.round(pct * 100) + '%', x2 + w2 - 18, y + 24, '12px ' + M, SUAVE, 'right');
    });
    // ranking
    var med = ['#F59E0B', '#9CA3AF', '#B45309'];
    if (!pres.length) tx('Ninguém da lista com scan in.', x3 + 18, cy + 80, '14px ' + F, SUAVE);
    pres.slice(0, 7).forEach(function (x, i) {
      var y = cy + 60 + i * 35; c.beginPath(); c.arc(x3 + 30, y + 12, 11, 0, 7); c.fillStyle = i < 3 ? med[i] : '#E5E7EB'; c.fill(); tx(i + 1, x3 + 30, y + 16, 'bold 12px ' + M, i < 3 ? '#fff' : TXT, 'center');
      tx(corta(x.nome, w3 - 230, 'bold 14px ' + F), x3 + 50, y + 17, 'bold 14px ' + F, TXT);
      tx(dur(x.idle), x3 + w3 - 100, y + 17, 'bold 14px ' + M, x.p > META ? VERM : TXT, 'right');
      rr(x3 + w3 - 92, y + 2, 74, 22, 6, fundoP(x.p)); tx(pc1(x.p), x3 + w3 - 55, y + 18, 'bold 12px ' + M, corP(x.p), 'center');
    });
    // linha 2: quando acontece (hora do dia)
    var hy0 = cy + ch + 16, hh = 170; rr(PAD, hy0, W - 2 * PAD, hh, 12, '#fff', BORDA);
    tx('🕐  Quando o idle acontece', PAD + 18, hy0 + 32, 'bold 17px ' + F, TXT); tx('minutos em idle somando o time, por hora do dia', PAD + 270, hy0 + 32, '12px ' + F, SUAVE);
    var mh = Math.max(1, Math.max.apply(null, R.T.hora)), cw = (W - 2 * PAD - 36) / 24, pico = R.T.hora.indexOf(Math.max.apply(null, R.T.hora));
    R.T.hora.forEach(function (sg, i) {
      var m = sg / 60, x = PAD + 18 + i * cw, f = sg / mh, cor = m < 1 ? '#F3F4F6' : f < 0.25 ? '#FDE7D6' : f < 0.5 ? '#F9A27A' : f < 0.75 ? '#EF5A35' : '#B91C1C';
      rr(x + 2, hy0 + 52, cw - 4, 70, 6, cor); if (m >= 1) tx(Math.round(m), x + cw / 2, hy0 + 93, 'bold 13px ' + M, f < 0.5 ? '#7C2D12' : '#fff', 'center');
      tx(String(i).padStart(2, '0') + 'h', x + cw / 2, hy0 + 140, '11px ' + M, i === pico && R.T.hora[pico] > 0 ? VERM : SUAVE, 'center');
    });
    if (R.T.hora[pico] > 0) tx('pico: ' + String(pico).padStart(2, '0') + 'h–' + String((pico + 1) % 24).padStart(2, '0') + 'h (' + dur(R.T.hora[pico]) + ')', W - PAD - 18, hy0 + 32, 'bold 13px ' + M, VERM, 'right');
    // tabela por pessoa
    var ty = hy0 + hh + 16; rr(PAD, ty, W - 2 * PAD, H - ty - 64, 12, '#fff', BORDA);
    tx('👥  Por pessoa', PAD + 18, ty + 32, 'bold 17px ' + F, TXT); tx('ordenado por % de idle · aproveitamento = 100% − % idle · dias: minutos em idle (cor = % do dia: verde ≤ 8% · amarelo até 12% · vermelho > 12%)', PAD + 150, ty + 32, '12px ' + F, SUAVE);
    var cols = [['PESSOA', 200, 'l'], ['TURNO', 56], ['DIAS', 50], ['IDLE', 80], ['% IDLE', 80], ['APROVEIT.', 86], ['VS SEM. ANT.', 96], ['EV.>' + R.tol + 'M', 70], ['MAIOR IDLE', 136], ['MAIS CAIU VINDO DE', 170, 'l']];
    var x0 = PAD + 14, hy = ty + 64, xs = [], xa = x0; cols.forEach(function (k) { xs.push(xa); xa += k[1]; });
    var dw = (W - PAD - 14 - xa) / 7;
    c.fillStyle = '#F9FAFB'; c.fillRect(PAD + 1, hy - 19, W - 2 * PAD - 2, 30);
    cols.forEach(function (k, i) { tx(k[0], k[2] ? xs[i] + 4 : xs[i] + k[1] / 2, hy, 'bold 11px ' + M, SUAVE, k[2] ? 'left' : 'center'); });
    sem.dias.forEach(function (d, i) { tx(IS_DIAS[i] + ' ' + isDdmm(d), xa + i * dw + dw / 2, hy, 'bold 11px ' + M, SUAVE, 'center'); });
    pres.forEach(function (x, j) {
      var y = hy + 14 + j * LH, mid = y + LH / 2 + 5, a = A && A.P[x.em] && A.P[x.em].dias ? A.P[x.em] : null;
      if (j % 2) { c.fillStyle = '#FAFAFB'; c.fillRect(PAD + 1, y, W - 2 * PAD - 2, LH); }
      c.strokeStyle = '#F1F2F4'; c.beginPath(); c.moveTo(PAD + 1, y + LH); c.lineTo(W - PAD - 1, y + LH); c.stroke();
      tx(corta(x.nome, 190, 'bold 13px ' + F), xs[0] + 4, mid, 'bold 13px ' + F, TXT);
      tx(x.turno || '—', xs[1] + cols[1][1] / 2, mid, '13px ' + M, TXT, 'center');
      tx(x.dias, xs[2] + cols[2][1] / 2, mid, '13px ' + M, TXT, 'center');
      tx(dur(x.idle), xs[3] + cols[3][1] / 2, mid, 'bold 13px ' + M, x.p > META ? VERM : TXT, 'center');
      rr(xs[4] + 8, y + 8, cols[4][1] - 16, LH - 16, 6, fundoP(x.p)); tx(pc1(x.p), xs[4] + cols[4][1] / 2, mid, 'bold 13px ' + M, corP(x.p), 'center');
      tx(pc1(1 - x.p), xs[5] + cols[5][1] / 2, mid, 'bold 13px ' + M, x.p > META ? VERM : VERDE, 'center');
      if (a) { var dd = ((1 - x.p) - (1 - a.p)) * 100; tx((dd > 0 ? '▲ +' : dd < 0 ? '▼ ' : '= ') + dd.toFixed(1).replace('.', ',') + ' pp', xs[6] + cols[6][1] / 2, mid, 'bold 12px ' + M, dd < -0.05 ? VERM : dd > 0.05 ? VERDE : SUAVE, 'center'); }
      else tx('—', xs[6] + cols[6][1] / 2, mid, '13px ' + M, SUAVE, 'center');
      tx(x.ev3 || '—', xs[7] + cols[7][1] / 2, mid, (x.ev3 ? 'bold ' : '') + '13px ' + M, x.ev3 ? VERM : SUAVE, 'center');
      tx(x.maior ? dur(x.maior.du) + ' · ' + IS_DIAS[sem.dias.indexOf(x.maior.dia)] + ' ' + hhmm(x.maior.ini) : '—', xs[8] + cols[8][1] / 2, mid, '12px ' + M, TXT, 'center');
      var ka = Object.keys(x.ant).sort(function (p, q) { return x.ant[q] - x.ant[p]; })[0];
      tx(ka ? corta(ka + ' (' + dur(x.ant[ka]) + ')', cols[9][1] - 8, '12px ' + M) : '—', xs[9] + 4, mid, '12px ' + M, TXT);
      sem.dias.forEach(function (d, i) {
        var o = x.porDia[d], cx = xa + i * dw + 2;
        if (!o) { tx('·', cx + (dw - 4) / 2, mid, '13px ' + M, '#D1D5DB', 'center'); return; }
        var p = o.tot - o.brk > 0 ? o.idle / (o.tot - o.brk) : 0;
        rr(cx, y + 7, dw - 4, LH - 14, 6, fundoP(p)); tx(Math.round(o.idle / 60) + ' min', cx + (dw - 4) / 2, mid, 'bold 12px ' + M, corP(p), 'center');
      });
    });
    if (!pres.length) tx(S.soRet ? 'Ninguém da lista fez Returns nessa semana.' : 'Ninguém da lista teve scan in nessa semana.', x0 + 4, hy + 36, '14px ' + F, SUAVE);
    tx('Gerado pelo Qualidade Sup em ' + new Date().toLocaleString('pt-BR').slice(0, 17) + ' · tempo em idle = Activity Summary do WMS · eventos e "caiu vindo de" = Staff Tracking History · % idle = idle ÷ (tempo no CD − break)' + (S.soRet ? ' · Returns = dia com atividade RI (RIReceiving, RIChecking, RIPutaway…) no Activity Summary' : ''), PAD, H - 14, '12px ' + F, SUAVE);
    if (R.T.incons) tx('⚠️ ' + R.T.incons + ' dia(s)-pessoa com histórico incompleto no WMS: os eventos desses dias ficaram de fora (o tempo total em idle e o aproveitamento continuam certos)', PAD, H - 36, 'bold 12px ' + F, AMB);
    var top = pres[0];
    return { canvas: cv, R: R, A: A, pres: pres, resumo: { soRet: !!S.soRet, sem: sem, fechada: fechada, ateTxt: ateTxt, p: mIdle, aprov: aprov, idle: R.T.idle, ev3: R.T.ev3, acima: acima, n: pres.length, top: top ? { nome: top.nome, idle: top.idle, p: top.p } : null, dPP: dPP } };
  }
  async function isGerar(sem, aviso, soRet) { var S = await isColetar(sem, aviso, true); S.soRet = !!soRet; if (S.ant) S.ant.soRet = !!soRet; aviso('Desenhando a imagem…', 96); var R = isDesenhar(S); R.png = await irPng(R.canvas); R.S = S; return R; }
  async function isMandar(R) {
    var falta = qiPronto(); if (falta) throw new Error(falta);
    var s = R.resumo, h = function (sg) { sg = Math.round(sg); return sg < 3600 ? Math.round(sg / 60) + ' min' : Math.floor(sg / 3600) + 'h' + String(Math.floor(sg % 3600 / 60)).padStart(2, '0'); };
    var texto = (s.soRet ? '📦 Idle de Returns · semana ' : '🗓️ Idle da semana ') + s.sem.rot + ' (' + isDdmm(s.sem.ini) + ' a ' + isDdmm(s.sem.fim) + (s.fechada ? '' : ', parcial até ' + s.ateTxt) + ') · aproveitamento da semana ' + (s.aprov * 100).toFixed(1).replace('.', ',') + '% (meta ≥ 92% ' + (s.aprov >= 0.92 ? '✅' : '❌') + ' · 100% − ' + (s.p * 100).toFixed(1).replace('.', ',') + '% de idle, média do pessoal)' +
      (s.dPP != null ? ' · ' + (s.dPP > 0 ? '+' : '') + s.dPP.toFixed(1).replace('.', ',') + ' pp vs semana anterior' : '') + ' · ' + s.acima + ' de ' + s.n + ' acima de 8% · ' + s.ev3 + ' eventos longos' + (s.top ? ' · maior % de idle: ' + s.top.nome + ' ' + (s.top.p * 100).toFixed(1).replace('.', ',') + '% (' + h(s.top.idle) + ')' : '');
    var url = String(cfg.qiUrl).replace(/\/idle\/?$/, '') + '/relatorio';
    var r = await ponte('qualito', { url: url, token: cfg.qiTok, corpo: JSON.stringify({ tipo: 'relatorio_qualidade', whs: 'BRFPE1', dia: s.sem.fim, chave: (s.soRet ? 'idle-semana-returns|' : 'idle-semana|') + s.sem.chave + '|' + (s.fechada ? 'fechada' : s.ateTxt), texto: texto, imagem_png_base64: R.png.b64 }) }), j = null;
    try { j = JSON.parse(r.texto); } catch (e) {}
    if (r.status === 401) throw new Error('Token recusado pelo Qualito (401).');
    if (r.status === 404) throw new Error('O Qualito ainda não tem o endereço /relatorio (falta atualizar o bot).');
    if (r.status !== 200 || !j || !j.ok) throw new Error('Qualito respondeu ' + r.status + (j && j.erro ? ': ' + j.erro : ''));
    return j;
  }
  // planilha de evidência: todos os eventos de idle da semana
  async function isXlsx(R) {
    var S = R.S, P = R.R.P, nome = {}, linhas = [], tol = R.R.tol * 60;
    Object.keys(P).forEach(function (em) { nome[em] = P[em]; });
    S.sem.dias.forEach(function (d) {
      var dd = S.dias[d] || {};
      Object.keys(dd).forEach(function (em) {
        var o = dd[em]; if (!o || !o.ev || !nome[em]) return; if (S.soRet && !(o.ret > 0)) return;
        var somaEv = o.ev.reduce(function (s2, e) { return s2 + Math.max(0, e[1] - e[0]); }, 0);
        if (somaEv > o.idle * 1.3 + 300) return;
        o.ev.forEach(function (e) { if (S.soRet && !/^RI/i.test(e[2])) return; var du = e[1] - e[0]; if (du > 0) linhas.push([isDdmm(d), IS_DIAS[S.sem.dias.indexOf(d)], nome[em].nome, nome[em].turno || '', hhmm(e[0]), hhmm(e[1]), Math.round(du / 6) / 10, du > tol ? 'Sim' : 'Não', e[2], e[3]]); });
      });
    });
    linhas.sort(function (a, b) { return b[6] - a[6]; });
    var pes = R.pres.map(function (x) { var ka = Object.keys(x.ant).sort(function (p, q) { return x.ant[q] - x.ant[p]; })[0]; return [x.nome, x.turno || '', x.dias, Math.round(x.idle / 6) / 10, (x.p).toFixed(4), (1 - x.p).toFixed(4), x.ev3, x.maior ? Math.round(x.maior.du / 6) / 10 : '', ka || '']; });
    var ant = Object.keys(R.R.T.ant).sort(function (a, b) { return R.R.T.ant[b] - R.R.T.ant[a]; }).map(function (k) { return [k, Math.round(R.R.T.ant[k] / 6) / 10]; });
    var blob = await gerarXLSX([
      { nome: 'Eventos de idle', cab: ['Dia', 'Semana', 'Pessoa', 'Turno', 'Início', 'Fim', 'Duração (min)', 'Acima de ' + R.R.tol + ' min', 'Caiu vindo de', 'Voltou para'], linhas: linhas },
      { nome: 'Por pessoa', cab: ['Pessoa', 'Turno', 'Dias', 'Idle (min)', '% Idle', 'Aproveitamento', 'Eventos longos', 'Maior idle (min)', 'Mais caiu vindo de'], linhas: pes.concat(pes.length ? [['MÉDIA DO PESSOAL', '', '', '', (pes.reduce(function (s2, r) { return s2 + Number(r[4]); }, 0) / pes.length).toFixed(4), (1 - pes.reduce(function (s2, r) { return s2 + Number(r[4]); }, 0) / pes.length).toFixed(4), '', '', '']] : []), op: { estiloCel: function (i, j) { return j === 4 || j === 5 ? 13 : 0; } } },
      { nome: 'De onde caiu', cab: ['Atividade antes do IDLE', 'Minutos em idle'], linhas: ant }
    ]);
    baixarBlob(blob, (S.soRet ? 'Idle Returns ' : 'Idle semanal ') + S.sem.rot + ' ' + isDdmm(S.sem.ini).replace('/', '-') + ' a ' + isDdmm(S.sem.fim).replace('/', '-') + '.xlsx');
  }
  function isAviso(t, pct) { alAviso(t, pct); $('isSt').textContent = t; }
  function isSemSel() { var v = $('isSem').value, p = v.split('|'); return isSemana(new Date(Number(p[0].slice(0, 4)), Number(p[0].slice(5, 7)) - 1, Number(p[0].slice(8, 10)))); }
  (function () { var hoje = new Date(), op = []; for (var i = 0; i < 10; i++) { var d = new Date(hoje); d.setDate(hoje.getDate() - 7 * i); var s = isSemana(d); op.push('<option value="' + s.ini + '">' + s.rot + '/' + s.ano + ' · ' + isDdmm(s.ini) + ' a ' + isDdmm(s.fim) + (i === 0 ? ' (atual)' : '') + '</option>'); } $('isSem').innerHTML = op.join(''); })();
  var isUlt = null;
  $('isVer').onclick = async function () {
    var b = this; b.disabled = true;
    try { var R = await isGerar(isSemSel(), isAviso); isUlt = R; baixarBlob(R.png.blob, 'Idle semanal ' + R.resumo.sem.rot + '.png'); $('isXls').style.display = ''; isAviso('✅ Imagem baixada · ' + R.resumo.sem.rot + ' · aproveitamento ' + (R.resumo.aprov * 100).toFixed(1).replace('.', ',') + '% (100% − ' + (R.resumo.p * 100).toFixed(1).replace('.', ',') + '% de idle).', 100); }
    catch (e) { isAviso('❌ ' + e.message, 0); }
    b.disabled = false;
  };
  $('isMandar').onclick = async function () {
    var b = this; b.disabled = true;
    try { var R = await isGerar(isSemSel(), isAviso); isUlt = R; $('isXls').style.display = ''; var j = await isMandar(R); isAviso('✅ Enviado pro grupo pelo Qualito · ' + R.resumo.sem.rot + (j.repetido ? ' (o Qualito disse que já tinha postado esse)' : '') + '.', 100); }
    catch (e) { isAviso('❌ ' + e.message, 0); }
    b.disabled = false;
  };
  var isUltR = null;
  $('isVerR').onclick = async function () {
    var b = this; b.disabled = true;
    try { var R = await isGerar(isSemSel(), isAviso, true); isUltR = R; baixarBlob(R.png.blob, 'Idle Returns ' + R.resumo.sem.rot + '.png'); $('isXlsR').style.display = ''; isAviso('✅ Imagem de Returns baixada · ' + R.resumo.sem.rot + ' · aproveitamento ' + (R.resumo.aprov * 100).toFixed(1).replace('.', ',') + '% (100% − ' + (R.resumo.p * 100).toFixed(1).replace('.', ',') + '% de idle) · ' + R.resumo.n + ' pessoas fizeram Returns.', 100); }
    catch (e) { isAviso('❌ ' + e.message, 0); }
    b.disabled = false;
  };
  $('isMandarR').onclick = async function () {
    var b = this; b.disabled = true;
    try { var R = await isGerar(isSemSel(), isAviso, true); isUltR = R; $('isXlsR').style.display = ''; var j = await isMandar(R); isAviso('✅ Idle de Returns enviado pelo Qualito · ' + R.resumo.sem.rot + (j.repetido ? ' (o Qualito disse que já tinha postado esse)' : '') + '.', 100); }
    catch (e) { isAviso('❌ ' + e.message, 0); }
    b.disabled = false;
  };
  $('isXlsR').onclick = async function () { if (!isUltR) return; try { await isXlsx(isUltR); } catch (e) { isAviso('❌ ' + e.message, 0); } };
  $('isAutoR').checked = !!cfg.isAutoR;
  $('isAutoR').onchange = function () { cfg.isAutoR = this.checked; if (this.checked && !cfg.isUltR) { var y = new Date(); y.setDate(y.getDate() - 7); cfg.isUltR = isSemana(y).chave; } salvarCfg(); $('isSt').textContent = this.checked ? 'Ligado: todo domingo às 00:00 também manda o idle de Returns da semana que fechou.' : 'Envio semanal de Returns desligado.'; };
  $('isXls').onclick = async function () { if (!isUlt) return; try { await isXlsx(isUlt); } catch (e) { isAviso('❌ ' + e.message, 0); } };
  $('isAuto').checked = !!cfg.isAuto;
  $('isAuto').onchange = function () { cfg.isAuto = this.checked; if (this.checked && !cfg.isUlt) { var y = new Date(); y.setDate(y.getDate() - 7); cfg.isUlt = isSemana(y).chave; } salvarCfg(); $('isSt').textContent = this.checked ? 'Ligado: todo domingo às 00:00 manda a semana que fechou (se o painel estiver aberto; senão, assim que abrir).' : 'Envio semanal automático desligado.'; };
  var isRodando = false;
  setInterval(async function () {
    if (!SUP || (!cfg.isAuto && !cfg.isAutoR) || isRodando) return;
    var y = new Date(); y.setDate(y.getDate() - 7); var alvo = isSemana(new Date(Date.now() - 864e5)), hojeSem = isSemana(new Date());
    if (alvo.chave === hojeSem.chave) alvo = isSemana(y);   // a semana anterior à atual é a que fechou
    if (cfg.isFalhaEm && Date.now() - cfg.isFalhaEm < 15 * 60000) return;
    if (cfg.isAutoR && cfg.isUltR !== alvo.chave && (!cfg.isAuto || cfg.isUlt === alvo.chave)) {
      isRodando = true;
      try { var RR = await isGerar(alvo, function (t) { $('isSt').textContent = '🕛 ' + t; }, true); await isMandar(RR); cfg.isUltR = alvo.chave; delete cfg.isFalhaEm; salvarCfg(); $('isSt').textContent = '✅ Idle de Returns ' + alvo.rot + ' enviado às ' + new Date().toLocaleTimeString('pt-BR').slice(0, 5) + '.'; }
      catch (e) { cfg.isFalhaEm = Date.now(); salvarCfg(); $('isSt').textContent = '❌ Envio de Returns não foi: ' + e.message + ' (tento de novo em 15 min)'; }
      isRodando = false; return;
    }
    if (!cfg.isAuto || cfg.isUlt === alvo.chave) return;
    isRodando = true;
    try { var R = await isGerar(alvo, function (t) { $('isSt').textContent = '🕛 ' + t; }); await isMandar(R); cfg.isUlt = alvo.chave; delete cfg.isFalhaEm; salvarCfg(); $('isSt').textContent = '✅ Semana ' + alvo.rot + ' enviada às ' + new Date().toLocaleTimeString('pt-BR').slice(0, 5) + '.'; }
    catch (e) { cfg.isFalhaEm = Date.now(); salvarCfg(); $('isSt').textContent = '❌ Envio semanal não foi: ' + e.message + ' (tento de novo em 15 min)'; }
    isRodando = false;
  }, 60000);
  /* ===================== 8. BASE DO LOOKER STUDIO ===================== */
  function lkLinhas(S, semanas) {
    var tol = Math.max(1, Number(cfg.qiTol) || 3) * 60, hoje = isoDia(new Date()), agora = new Date().toLocaleString('pt-BR').slice(0, 17);
    var T = { Dias: { grupos: [], linhas: [] }, Eventos: { grupos: [], linhas: [] }, Semanas: { grupos: [], linhas: [] } };
    var mn = function (sg) { return Math.round((sg || 0) / 6) / 10; };
    semanas.forEach(function (SS) {
      var sem = SS.sem, rot = sem.chave, fech = sem.fim < hoje ? 'Fechada' : 'Em andamento';
      var rotTxt = sem.chave + ' · ' + isDdmm(sem.ini) + ' a ' + isDdmm(sem.fim);
      var RG = isResumir({ ps: S.ps }, SS.dias), RR = isResumir({ ps: S.ps, soRet: true }, SS.dias);
      Object.keys(SS.dias).forEach(function (d) {
        T.Dias.grupos.push(d); T.Eventos.grupos.push(d);
        var dd = SS.dias[d] || {}, dsem = IS_DIAS[sem.dias.indexOf(d)] + ' ' + isDdmm(d);
        Object.keys(RG.P).forEach(function (em) {
          var o = dd[em], x = RG.P[em]; if (!o || o.aus || o.erro || !o.sin) return;
          var base = Math.max(0, o.tot - o.brk), ret = o.ret > 0 ? 'Sim' : 'Não', ev = o.ev || [], soma = ev.reduce(function (a, e) { return a + Math.max(0, e[1] - e[0]); }, 0), ok = soma <= o.idle * 1.3 + 300;
          var longos = 0, maior = 0;
          if (ok) ev.forEach(function (e) {
            var du = e[1] - e[0]; if (du <= 0) return; if (du > tol) longos++; if (du > maior) maior = du;
            T.Eventos.linhas.push([d, d, rot, rotTxt, dsem, x.nome, x.lg, x.turno || '', ret, hhmm(e[0]), hhmm(e[1]), mn(du), du > tol ? 'Sim' : 'Não', isRotulo(e[2]), isRotulo(e[3])]);
          });
          T.Dias.linhas.push([d, d, rot, rotTxt, dsem, x.nome, x.lg, x.turno || '', ret, hhmm(o.sin), o.sout ? hhmm(o.sout) : '', mn(o.tot), mn(o.brk), mn(base), mn(o.idle), mn(o.ret || 0), base > 0 ? Math.round(o.idle / base * 10000) / 10000 : 0, base > 0 ? Math.round((1 - o.idle / base) * 10000) / 10000 : 0, longos, mn(maior), ok ? 'Sim' : 'Não', agora]);
        });
      });
      T.Semanas.grupos.push(rot);
      [['Geral', RG], ['Returns', RR]].forEach(function (k) {
        Object.keys(k[1].P).forEach(function (em) {
          var x = k[1].P[em]; if (!x.dias) return; var base = Math.max(0, x.tot - x.brk);
          var ka = Object.keys(x.ant).sort(function (p, q) { return x.ant[q] - x.ant[p]; })[0] || '';
          T.Semanas.linhas.push([rot, rot, rotTxt, sem.ini, fech, k[0], x.nome, x.lg, x.turno || '', x.dias, mn(base), mn(x.idle), Math.round(x.p * 10000) / 10000, Math.round((1 - x.p) * 10000) / 10000, x.p > 0.08 ? 'Sim' : 'Não', x.ev3, x.maior ? mn(x.maior.du) : 0, ka, agora]);
        });
      });
    });
    return T;
  }
  var LK_CAB = {
    Dias: ['Grupo', 'Data', 'Semana', 'Semana (rótulo)', 'Dia', 'Pessoa', 'Login', 'Turno', 'Fez Returns', 'Scan in', 'Scan out', 'Min no CD', 'Min break', 'Min base', 'Min idle', 'Min Returns (RI)', '% Idle', 'Aproveitamento', 'Eventos longos', 'Maior idle (min)', 'Eventos completos', 'Atualizado em'],
    Eventos: ['Grupo', 'Data', 'Semana', 'Semana (rótulo)', 'Dia', 'Pessoa', 'Login', 'Turno', 'Fez Returns no dia', 'Início', 'Fim', 'Minutos', 'Evento longo', 'Caiu vindo de', 'Voltou para'],
    Semanas: ['Grupo', 'Semana', 'Semana (rótulo)', 'Início da semana', 'Situação', 'Escopo', 'Pessoa', 'Login', 'Turno', 'Dias', 'Min base', 'Min idle', '% Idle', 'Aproveitamento', 'Acima de 8%', 'Eventos longos', 'Maior idle (min)', 'Mais caiu vindo de', 'Atualizado em']
  };
  var lkRodando = false;
  async function lkEnviar(nSem, aviso) {
    if (!cfg.lkUrl || !/^https:\/\/script\.google\.com\/.+\/exec$/.test(cfg.lkUrl)) throw new Error('Coloque o link do app da planilha (…/exec).');
    if (!cfg.lkTok) throw new Error('Coloque a chave da planilha.');
    var hoje = new Date(), semanas = [], S0 = null;
    for (var i = nSem - 1; i >= 0; i--) {
      var d = new Date(hoje); d.setDate(hoje.getDate() - 7 * i); var sem = isSemana(d);
      var S = await isColetar(sem, function (t, pc) { aviso(sem.rot + ' · ' + t, Math.round(90 * (nSem - 1 - i + (pc || 0) / 100) / nSem)); }, false);
      S0 = S0 || S; semanas.push({ sem: sem, dias: S.dias });
    }
    aviso('Mandando pra planilha…', 95);
    var T = lkLinhas(S0, semanas), corpo = JSON.stringify({ token: cfg.lkTok, acao: 'base_idle', cab: LK_CAB, abas: T });
    var r = await ponte('planilha', { url: cfg.lkUrl, corpo: corpo }), j = null;
    try { j = JSON.parse(r.texto); } catch (e) {}
    if (!j) throw new Error('A planilha não respondeu como esperado (HTTP ' + r.status + ').');
    if (!j.ok) throw new Error('Planilha: ' + j.erro);
    cfg.lkEm = Date.now(); salvarCfg();
    return { dias: T.Dias.linhas.length, ev: T.Eventos.linhas.length, sem: T.Semanas.linhas.length };
  }

  // ---------- 📊 Análise da Qualidade (apresentação da supervisora): cubagem e Returns por dia ----------
  // Manda pra mesma planilha do dash de idle (aba Analise): cubagem concluída por turno (últimos 14 dias),
  // backlog de cubagem e de Returns (retrato de agora, gravado no dia de hoje) e Returns processados (QC, 7 dias).
  var anRodando = false;
  function anTurnoCub(r) {
    var t = String(r[13] || '').match(/([123])/);
    if (t) return 'T' + t[1];
    var m = String(r[18] || '').match(/(\d{1,2}):(\d{2})/); if (!m) return '';
    var min = +m[1] * 60 + +m[2];
    return min >= 6 * 60 && min < 14 * 60 + 20 ? 'T1' : min >= 14 * 60 + 20 && min < 22 * 60 + 20 ? 'T2' : 'T3';
  }
  function anDiaCub(txt, hoje) { // "dd/mm" ou "dd/mm/aaaa hh:mm" -> aaaa-mm-dd (sem ano: o mais recente que não passa de hoje)
    var m = String(txt || '').match(/(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?/); if (!m) return '';
    var a = m[3] ? (m[3].length === 2 ? 2000 + +m[3] : +m[3]) : hoje.getFullYear(), d = new Date(a, +m[2] - 1, +m[1]);
    if (!m[3] && d > hoje) d.setFullYear(a - 1);
    return isoDia(d);
  }
  async function anColetar(aviso, nDias, comPessoas) {
    nDias = nDias || 7;
    var hoje = new Date(), hj = isoDia(hoje), itens = [], erros = [];
    // 1a) Cubiscan · backlog: só o "com estoque · acionável" (SKU único com estoque = Sim), igual ao card do site
    aviso('Cubagem: lendo o backlog no Cubiscan…', 8);
    try {
      var c1 = await ponte('cubiscan', { whs: 'BRFPE1' }), sim = {};
      (c1.rows || []).forEach(function (r) { if (String(r[14]) === 'Sim') sim[String(r[2])] = 1; });
      itens.push([hj, 'cub_back', Object.keys(sim).length]);
    } catch (e) { erros.push('Cubiscan backlog: ' + e.message); }
    // 1b) a produtividade por turno o próprio dash lê da base do Cubiscan (DB - Cubbing), só com o time da qualidade
    // 2) Backlog de Returns (EOS · saldo pendente)
    aviso('Returns: lendo o backlog no EOS…', 45);
    try { var e1 = await ponte('eosBacklog', {}); itens.push([hj, 'ret_back', (e1.lhs || []).reduce(function (a, x) { return a + (x.saldo > 0 ? x.saldo : 0); }, 0)]); }
    catch (e) { erros.push('EOS: ' + e.message); }
    // 3) Returns processados: QC tasks concluídas por dia (últimos 7 dias)
    for (var i = 0; i < nDias; i++) {
      var d0 = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() - i), de = Math.floor(d0.getTime() / 1000), ate = de + 86399;
      aviso('Returns processados: ' + isoDia(d0).split('-').reverse().slice(0, 2).join('/') + '…', 55 + i * 5);
      try {
        var pag = 1, total = 1, vistos = 0, ok = 0, pes = {};
        while (vistos < total && pag <= 60) {
          var r = await retGet(RT + 'taskcenter/qctask/search_qc_task?ctime_from=' + de + '&ctime_to=' + ate + '&pageno=' + pag + '&count=200&task_type=2');
          var l = r.list || []; total = r.total || 0; vistos += l.length;
          l.forEach(function (x) { if (x.task_status === 80) { ok++; var lg = retLg(x.operator || x.created_by); if (lg) pes[lg] = (pes[lg] || 0) + 1; } });
          if (!l.length) break; pag++;
        }
        itens.push([isoDia(d0), 'ret_proc', ok]);
        if (comPessoas) itens.push([isoDia(d0), 'ret_pes', pes]);    // só no envio com a chave da planilha (Sup)
      } catch (e) { if (/Sessão/.test(e.message)) throw e; erros.push('WMS Returns: ' + e.message); break; }
    }
    return { itens: itens, erros: erros };
  }
  async function anEnviar(aviso) {
    if (!cfg.lkUrl || !cfg.lkTok) throw new Error('Configure o link e a chave da planilha no item “Base do dash”.');
    var R = await anColetar(aviso, 7, true);
    if (!R.itens.length) throw new Error(R.erros.join(' · ') || 'nada para mandar');
    aviso('Mandando pra planilha…', 95);
    var r = await ponte('planilha', { url: cfg.lkUrl, corpo: JSON.stringify({ token: cfg.lkTok, acao: 'base_analise', itens: R.itens }) }), j = null;
    try { j = JSON.parse(r.texto); } catch (e) {}
    if (!j || !j.ok) throw new Error('Planilha: ' + ((j && j.erro) || 'HTTP ' + r.status));
    cfg.anEm = Date.now(); salvarCfg();
    return { n: R.itens.length, erros: R.erros };
  }
  // 🤝 alimentação automática da Análise: qualquer extensão aberta no WMS (Sup ou normal) manda cubagem e Returns.
  // Pergunta antes se alguém já mandou na última hora, pra não repetir; manda só números do dia (nada de nomes).
  var AN_URL_PADRAO = 'https://script.google.com/a/macros/shopee.com/s/AKfycbweXkntVYG1aPG7M6D8ABtrlYtlLyDQ8zZ6jkgy8q5SLR8aPlz3isb_U-MRBUv0tszx/exec';
  function anUrl() { var u = cfg.lkUrl || ''; return /^https:\/\/script\.google\.com\/.+\/exec$/.test(u) ? u : AN_URL_PADRAO; }
  async function anPost(corpo) {
    var r = await ponte('planilha', { url: anUrl(), corpo: JSON.stringify(corpo) }), j = null;
    try { j = JSON.parse(r.texto); } catch (e) {}
    if (!j || !j.ok) throw new Error((j && j.erro) || 'HTTP ' + r.status);
    return j;
  }
  async function anAlimentar() {
    var q = await anPost({ acao: 'alim_quando' });
    if (q.em && Date.now() - q.em < 55 * 60000) return null;            // alguém do time já atualizou
    var chave = !!(SUP && cfg.lkTok);                                   // com a chave (Sup) também vai quem fez; sem ela, só os totais
    var R = await anColetar(function () {}, 2, chave);
    if (!R.itens.length) throw new Error(R.erros.join(' · ') || 'nada para mandar');
    var j = await anPost(chave ? { token: cfg.lkTok, acao: 'base_analise', itens: R.itens } : { acao: 'alim_analise', itens: R.itens });
    return { n: j.gravados || 0, erros: R.erros };
  }
  setTimeout(function () {
    setInterval(async function () {
      if (!temApp || cfg.anAlimOff || anRodando || lkRodando || isRodando || document.hidden) return;
      if (cfg.anChk && Date.now() - cfg.anChk < 20 * 60000) return;
      anRodando = true; cfg.anChk = Date.now(); salvarCfg();
      try { var r = await anAlimentar(); if (r) { cfg.anEm = Date.now(); salvarCfg(); log('📊 Análise da Qualidade alimentada (' + r.n + ' valores' + (r.erros.length ? '; faltou: ' + r.erros.join(' · ') : '') + ').'); } }
      catch (e) { if (/Sessão/.test(e.message)) cfg.anChk = Date.now() - 15 * 60000; salvarCfg(); }
      anRodando = false;
    }, 120000);
  }, 30000 + Math.floor(Math.random() * 90000));
  window.__anEnviar = anEnviar;
  $('anAbrir').onclick = function () { var u = cfg.lkDash || cfg.lkUrl || ''; if (/^https:\/\/script\.google\.com\/.+\/exec$/.test(u)) window.open(u + '?p=analise', '_blank', 'noopener'); else lkAviso('Coloque o link do dashboard.'); };
  $('anEnviarB').onclick = async function () {
    var b = this; b.disabled = true; anRodando = true;
    try { var r = await anEnviar(lkAviso); lkAviso('✅ Análise atualizada: ' + r.n + ' valores' + (r.erros.length ? ' · faltou: ' + r.erros.join(' · ') : '') + '.', 100); }
    catch (e) { lkAviso('❌ ' + e.message, 0); }
    anRodando = false; b.disabled = false;
  };
  function lkAviso(t, pc) { alAviso(t, pc); $('lkSt').textContent = t; }
  $('lkUrl').value = cfg.lkUrl || ''; $('lkDash').value = cfg.lkDash || ''; $('lkAuto').checked = !!cfg.lkAuto;
  if (cfg.lkTok) $('lkTok').placeholder = '•••••• chave salva';
  $('lkUrl').onchange = function () { cfg.lkUrl = this.value.trim(); salvarCfg(); };
  $('lkTok').onchange = function () { if (this.value.trim()) { cfg.lkTok = this.value.trim(); this.value = ''; this.placeholder = '•••••• chave salva'; salvarCfg(); } };
  $('lkDash').onchange = function () { cfg.lkDash = this.value.trim(); salvarCfg(); };
  $('lkAbrir').onclick = function () { if (/^https:\/\/(lookerstudio\.google\.com\/|script\.google\.com\/.+\/exec$)/.test(cfg.lkDash || '')) window.open(cfg.lkDash, '_blank', 'noopener'); else lkAviso('Coloque o link do dashboard.'); };
  $('lkAuto').onchange = function () { cfg.lkAuto = this.checked; salvarCfg(); lkAviso(this.checked ? 'Ligado: a cada 1 hora atualiza a semana atual e a anterior na planilha.' : 'Atualização automática do Looker desligada.'); };
  $('lkEnviar').onclick = async function () {
    var b = this; b.disabled = true; lkRodando = true;
    try { var n = await lkEnviar(4, lkAviso); lkAviso('✅ Planilha atualizada: ' + n.dias + ' dias-pessoa, ' + n.ev + ' eventos de idle, ' + n.sem + ' linhas de semana (Geral + Returns).', 100); }
    catch (e) { lkAviso('❌ ' + e.message, 0); }
    lkRodando = false; b.disabled = false;
  };
  setInterval(async function () {
    if (!SUP || !cfg.lkAuto || !cfg.lkUrl || !cfg.lkTok || lkRodando || isRodando) return;
    if (cfg.lkEm && Date.now() - cfg.lkEm < 60 * 60000) return;
    if (cfg.lkFalha && Date.now() - cfg.lkFalha < 15 * 60000) return;
    lkRodando = true;
    try { await lkEnviar(2, function (t) { $('lkSt').textContent = '🔄 ' + t; }); delete cfg.lkFalha; salvarCfg(); $('lkSt').textContent = '✅ Looker atualizado às ' + new Date().toLocaleTimeString('pt-BR').slice(0, 5) + '.'; }
    catch (e) { cfg.lkFalha = Date.now(); salvarCfg(); $('lkSt').textContent = '❌ Não atualizou o Looker: ' + e.message + ' (tento de novo em 15 min)'; }
    lkRodando = false;
  }, 120000);
  alPessTela();
  if (SUP && cfg.alTRon) setTimeout(function () { alLigar(true); }, 3000);

  /* ===================== IMPRIMIR ETIQUETA (Print Tool do WMS, imprimindo pelo Chrome) ===================== */
  // Códigos tirados do próprio WMS (Print Tool). Tipos novos podem ser lidos da tela do Print Tool (botão "Buscar mais").
  var ETQ_BASE = [
    { conf_id: 'sku_id', nome: 'SKU ID', ico: '🏷️', ex: '42108055337_265681049802', tams: [{ id: 400010609, size: '50mm*30mm' }, { id: 400010610, size: '35mm*15mm' }, { id: 400010611, size: '75mm*40mm' }] },
    { conf_id: 'location_id', nome: 'Location ID', ico: '📍', ex: 'A2-04-01-1-24', tams: [{ id: 400010606, size: '50mm*100mm' }] },
    { conf_id: 'box_id', nome: 'Device ID', ico: '📦', ex: 'RIB25886', tams: [{ id: 300000654, size: '50mm*40mm' }, { id: 400010607, size: '50mm*100mm' }] }
  ];
  var ICONES = { consumable: '🧴', grid: '🔲', staging: '🚚', upc: '📊', barcode: '📊', external: '🔗', station: '🖥️', device: '📦', location: '📍', sku: '🏷️' };
  function etqTipos() { var extra = (cfg.etqExtra || []).filter(function (t) { return !ETQ_BASE.some(function (b) { return b.conf_id === t.conf_id; }); }); return ETQ_BASE.concat(extra); }
  var etqSel = { tipo: cfg.etqTipo || 'sku_id', tam: {} }; if (cfg.etqTams) etqSel.tam = cfg.etqTams;
  function tipoAtual() { return etqTipos().filter(function (t) { return t.conf_id === etqSel.tipo; })[0] || ETQ_BASE[0]; }
  function tamAtual() { var t = tipoAtual(); return t.tams.filter(function (x) { return x.id === etqSel.tam[t.conf_id]; })[0] || t.tams[0]; }
  function desenharEtq() {
    var t = tipoAtual();
    $('eTipos').innerHTML = etqTipos().map(function (x) { return '<button class="tipo' + (x.conf_id === t.conf_id ? ' on' : '') + '" data-tp="' + escH(x.conf_id) + '"><b>' + (x.ico || '🏷️') + '</b><span>' + escH(x.nome) + '</span></button>'; }).join('') +
      '<button class="tipo mais" id="eBuscar" title="Abra o Print Tool do WMS nesta aba e clique aqui"><b>🔍</b><span>Buscar mais tipos</span></button>';
    var ta = tamAtual();
    $('eTams').innerHTML = t.tams.map(function (z) {
      var m = z.size.match(/(\d+)\D+(\d+)/) || [0, 50, 30], w = +m[1], h = +m[2], k = 26 / Math.max(w, h);
      return '<button class="tam' + (z.id === ta.id ? ' on' : '') + '" data-tm="' + z.id + '"><i style="width:' + Math.max(8, Math.round(w * k)) + 'px;height:' + Math.max(6, Math.round(h * k)) + 'px"></i>' + w + ' × ' + h + ' mm</button>';
    }).join('');
    $('eRot').textContent = t.nome + ' (um por linha)'; $('eIds').placeholder = 'Ex.: ' + (t.ex || '') + '\nCole um por linha';
    [].forEach.call(raiz.querySelectorAll('[data-tp]'), function (b) { b.onclick = function () { etqSel.tipo = b.dataset.tp; cfg.etqTipo = etqSel.tipo; salvarCfg(); desenharEtq(); }; });
    [].forEach.call(raiz.querySelectorAll('[data-tm]'), function (b) { b.onclick = function () { etqSel.tam[t.conf_id] = +b.dataset.tm; cfg.etqTams = etqSel.tam; salvarCfg(); desenharEtq(); }; });
    $('eBuscar').onclick = buscarTiposWms;
  }
  // Lê a lista de tipos/tamanhos direto da tela do Print Tool aberta nesta aba (componentes do próprio WMS)
  function buscarTiposWms() {
    var achados = {}, vistos = new WeakSet(), n = 0;
    function tamanhosDe(o, prof) {
      var r = [], ja = new WeakSet();
      (function cav(v, d) {
        if (!v || typeof v !== 'object' || d > 3 || ja.has(v)) return; ja.add(v);
        if (Array.isArray(v)) { v.slice(0, 50).forEach(function (x) { if (x && typeof x === 'object' && x.global_id && (x.size || x.paper_size || x.name)) r.push({ id: +x.global_id, size: String(x.size || x.paper_size || x.name) }); else cav(x, d + 1); }); return; }
        Object.keys(v).slice(0, 60).forEach(function (k) { if (k[0] !== '_' && k[0] !== '$') cav(v[k], d + 1); });
      })(o, prof);
      return r;
    }
    function varre(v, d) {
      if (!v || typeof v !== 'object' || d > 6 || vistos.has(v)) return; vistos.add(v); if (++n > 200000) return;
      if (Array.isArray(v)) { v.slice(0, 400).forEach(function (x) { varre(x, d + 1); }); return; }
      if (typeof v.conf_id === 'string' && v.conf_id) {
        var tams = tamanhosDe(v, 0);
        if (tams.length) {
          var nome = String(v.conf_key || v.conf_name || v.name || v.label || v.conf_id);
          var a = achados[v.conf_id] || (achados[v.conf_id] = { conf_id: v.conf_id, nome: nome, tams: [] });
          tams.forEach(function (z) { if (!a.tams.some(function (q) { return q.id === z.id; })) a.tams.push(z); });
        }
      }
      Object.keys(v).slice(0, 80).forEach(function (k) { if (k[0] !== '_' && k !== '$parent' && k !== '$root' && k !== '$el') { try { varre(v[k], d + 1); } catch (e) {} } });
    }
    var els = document.querySelectorAll('*');
    for (var i = 0; i < els.length && n < 200000; i++) { var vm = els[i].__vue__; if (vm && !vistos.has(vm)) { vistos.add(vm); try { varre(vm.$data, 0); varre(vm.$props, 0); } catch (e) {} } }
    var lista = Object.keys(achados).map(function (k) { var a = achados[k], low = (a.nome + ' ' + k).toLowerCase(); a.ico = Object.keys(ICONES).filter(function (c) { return low.indexOf(c) >= 0; }).map(function (c) { return ICONES[c]; })[0] || '🏷️'; return a; });
    if (!lista.length) { etqStatus('er', 'Não achei a lista de tipos nesta página. Abra o WMS em Configurações → Print Tool → Print, abra o painel ali e clique em "Buscar mais tipos" de novo.'); return; }
    cfg.etqExtra = lista; salvarCfg(); desenharEtq();
    etqStatus('ok', '✅ ' + lista.length + ' tipo(s) lidos do WMS: ' + lista.map(function (a) { return a.nome; }).join(', ') + '. Ficam salvos neste navegador.');
  }
  function etqStatus(tipo, txt) { var e = $('eSt'); e.className = 'est on ' + tipo; e.textContent = txt; }
  function contarIds() { var n = $('eIds').value.split(/[\s,;]+/).filter(Boolean).length; $('eIdc').textContent = n ? n + ' ID' + (n > 1 ? 's' : '') + ' · ' + n * (parseInt($('eQtd').value, 10) || 1) + ' etiqueta(s) no total' : 'Nenhum ID'; }
  $('eIds').oninput = contarIds; $('eQtd').oninput = contarIds;
  $('eMenos').onclick = function () { $('eQtd').value = Math.max(1, (parseInt($('eQtd').value, 10) || 1) - 1); contarIds(); };
  $('eMais').onclick = function () { $('eQtd').value = Math.min(500, (parseInt($('eQtd').value, 10) || 1) + 1); contarIds(); };
  desenharEtq();
  var etqFeitas = [];
  function b64ParaBlob(b64) { var bin = atob(b64), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new Blob([u], { type: 'application/pdf' }); }
  function paginasPdf(b64) { try { var t = atob(b64); return (t.match(/\/Type\s*\/Page[^s]/g) || []).length || 1; } catch (e) { return 1; } }
  function imprimirPdf(blob) {
    var url = URL.createObjectURL(blob), f = document.createElement('iframe');
    f.style.cssText = 'position:fixed;right:0;bottom:0;width:1px;height:1px;border:0;opacity:0';
    f.src = url; document.body.appendChild(f);
    f.onload = function () {
      setTimeout(function () {
        try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { window.open(url, '_blank'); }
        setTimeout(function () { f.remove(); URL.revokeObjectURL(url); }, 120000);
      }, 400);
    };
  }
  function previa(blob) { var u = URL.createObjectURL(blob); $('ePrev').innerHTML = '<iframe src="' + u + '#toolbar=0&navpanes=0&view=Fit"></iframe>'; }
  function etqMostrar() {
    var box = $('eLista'); box.innerHTML = '';
    if (!etqFeitas.length) { box.innerHTML = '<div style="color:#9ca3af;font-size:13px">Nenhuma ainda.</div>'; return; }
    etqFeitas.slice(0, 40).forEach(function (e) {
      var d = document.createElement('div'); d.className = 'hi';
      d.innerHTML = '<span style="font-size:18px">' + e.ico + '</span><div class="t"><b></b><small></small></div>';
      d.querySelector('b').textContent = e.id; d.querySelector('small').textContent = e.tipo + ' · ' + e.tam.replace('*', ' × ') + ' · ' + e.qtd + 'x · ' + e.hora;
      [['👁️', 'Ver', function () { previa(e.blob); }], ['🖨️', 'Imprimir de novo', function () { imprimirPdf(e.blob); }]].forEach(function (a) {
        var b = document.createElement('button'); b.textContent = a[0]; b.title = a[1]; b.onclick = a[2]; d.appendChild(b);
      });
      box.appendChild(d);
    });
  }
  $('eGo').onclick = async function () {
    var ids = $('eIds').value.split(/[\s,;]+/).map(function (x) { return x.trim(); }).filter(Boolean);
    var qtd = Math.max(1, Math.min(500, parseInt($('eQtd').value, 10) || 1));
    var tp = tipoAtual(), tam = tamAtual();
    if (!ids.length) { etqStatus('er', 'Cole pelo menos um ' + tp.nome + '.'); return; }
    var b = $('eGo'); b.disabled = true; b.textContent = '⏳ Gerando…';
    var pdfs = [], erros = [];
    for (var i = 0; i < ids.length; i++) {
      etqStatus('vai', 'Gerando ' + (i + 1) + ' de ' + ids.length + ': ' + ids[i] + '…');
      try {
        var d = await wms('POST', '/api/v2/apps/config/printtool/print_item', {
          tab_type: 1, conf_id: tp.conf_id, global_id: tam.id, print_method: 2, paper_size: tam.size, qty: qtd,
          global_id_size_map: tp.tams.map(function (t) { return { global_id: t.id, size: t.size }; }),
          conf_key: tp.nome, print_id_list: ids[i] });
        if (d.fail_msg || (d.fail_list && d.fail_list.length)) throw new Error(d.fail_msg || 'o WMS recusou');
        var itens = (d.list || []).filter(function (x) { return x.print_content; });
        if (!itens.length) throw new Error('o WMS não devolveu etiqueta');
        itens.forEach(function (x) {
          var reg = { id: ids[i], tipo: tp.nome, ico: tp.ico || '🏷️', qtd: qtd, tam: tam.size, blob: b64ParaBlob(x.print_content), pags: paginasPdf(x.print_content), hora: new Date().toLocaleTimeString('pt-BR').slice(0, 5) };
          pdfs.push(reg); etqFeitas.unshift(reg);
        });
      } catch (e) {
        var m = String(e.message).replace(/^WMS: /, '');
        if (/not found|can not found|não/i.test(m)) m = 'não existe no WMS'; else if (/Invalid Input/i.test(m)) m = 'formato inválido';
        erros.push(ids[i] + ' (' + m + ')');
      }
    }
    etqMostrar(); b.disabled = false; b.textContent = '🖨️ Imprimir';
    if (!pdfs.length) { etqStatus('er', '❌ Nada impresso: ' + erros.join(', ')); return; }
    previa(pdfs[0].blob);
    var copias = pdfs.some(function (p) { return p.pags < p.qtd; }) ? ' Na janela de impressão coloque Cópias = ' + qtd + '.' : '';
    etqStatus(erros.length ? 'er' : 'ok', (erros.length ? '⚠️ ' + pdfs.length + ' pronta(s). Não deu: ' + erros.join(', ') + '.' : '✅ ' + pdfs.length + ' etiqueta(s) pronta(s).') + copias + (pdfs.length > 1 ? ' Abre uma janela de impressão por ID.' : ''));
    for (var k = 0; k < pdfs.length; k++) { imprimirPdf(pdfs[k].blob); if (k < pdfs.length - 1) await esperar(2500); }
  };

  /* ---------- Tela do Cubiscan ---------- */
  var cubUlt = null, noCub = naPaginaCubiscan();
  $('cmin').value = cfg.cubMin; $('cmax').value = cfg.cubMax;
  function faixaCub() { $('cubFaixa').textContent = cfg.cubMin + ' a ' + cfg.cubMax; }
  faixaCub();
  ['cmin', 'cmax'].forEach(function (id) { $(id).onchange = function () { cfg.cubMin = +$('cmin').value || 150; cfg.cubMax = +$('cmax').value || 230; if (cfg.cubMax < cfg.cubMin) cfg.cubMax = cfg.cubMin; salvarCfg(); faixaCub(); }; });
  $('cubTxt').innerHTML = noCub ? 'Um clique: puxa o backlog do <b>BRFPE1</b> direto do Cubiscan, monta as ruas, junta em lotes e baixa a planilha pronta (com as ruas marcadas por cor).'
    : temApp ? 'Um clique: o app puxa o backlog do <b>BRFPE1</b> do Cubiscan em segundo plano, monta as ruas, junta em lotes e baixa a planilha pronta.'
    : 'O Cubiscan é outro site, então pelo favorito o painel precisa estar aberto <b>na página do Cubiscan</b>. Clique em <b>Abrir Cubiscan</b>, e lá clique no favorito <b>⚙️ Painel Qualidade</b> → <b>Montar lotes</b>. <br><small>Com o app Painel Qualidade, dá pra fazer direto daqui.</small>';
  if (!noCub && !temApp) $('cgo').textContent = '↗️ Abrir Cubiscan';
  function cAviso(t, pct) { $('cprog').classList.add('on'); $('cst').textContent = t; if (pct != null) $('cbarra').style.width = Math.min(100, pct) + '%'; $('pilSt').textContent = '· ' + t; }
  function mostrarLotes(r) {
    $('c1').textContent = fmt(r.total); $('c2').textContent = fmt(r.comPos); $('c3').textContent = fmt(r.semPos); $('c4').textContent = fmt(r.lotes.length);
    $('clotes').innerHTML = r.lotes.map(function (l) {
      return '<div style="display:flex;gap:10px;align-items:flex-start;padding:7px 0;border-bottom:1px solid #f1f2f4"><span style="background:#' + CORES_LOTE[(l.n - 1) % CORES_LOTE.length] + ';border-radius:6px;padding:2px 8px;font-weight:700;color:#1f2328;white-space:nowrap">Lote ' + l.n + '</span>' +
        '<span style="flex:1;color:#374151"><b style="color:#6b7280">' + escH(l.area) + ':</b> ' + escH(l.pedacos.map(function (p) { return p.rua.replace(/^BRFPE1-/, '') + (p.parte ? ' (' + p.parte + ')' : ''); }).join(', ')) + '</span><b style="color:' + (l.ok ? '#16a34a' : '#d97706') + '">' + l.total + '</b></div>';
    }).join('');
    cubUlt = r; $('cult').classList.add('on'); $('cultNome').textContent = r.nome;
    log('✅ Cubiscan: ' + r.lotes.length + ' lotes montados (' + fmt(r.comPos) + ' SKUs com posição, ' + fmt(r.semPos) + ' sem posição) → ' + r.nome, 'ok');
  }
  async function rodarCub(obter) {
    var b = $('cgo'); b.disabled = true; b.textContent = '⏳ Trabalhando…';
    try {
      var d = await obter();
      var r = await processarCubiscan(d.cab, d.linhas, cAviso);
      cAviso('✅ Pronto! A planilha foi baixada.' + (d.atualizado ? ' (dados do Cubiscan de ' + d.atualizado + ')' : ''), 100);
      baixarBlob(r.blob, r.nome); mostrarLotes(r);
    } catch (e) { cAviso('❌ ' + e.message, null); log('❌ ' + e.message, 'er'); }
    b.disabled = false; b.textContent = (noCub || temApp) ? '📏 Montar lotes' : '↗️ Abrir Cubiscan';
  }
  $('cgo').onclick = function () {
    if (!noCub && temApp) {
      return rodarCub(async function () {
        cAviso('Puxando o backlog do Cubiscan (em segundo plano)…', 15);
        var r = await ponte('cubiscan', { whs: 'BRFPE1' });
        return { cab: CUB_CAB, linhas: r.rows.map(function (row) { return CUB_MAPA.map(function (k) { var v = row[k]; return v == null ? '' : String(v); }); }), atualizado: r.lastUpdate };
      });
    }
    if (!noCub) { window.open(CUB_URL, '_blank'); return; }
    rodarCub(async function () { var r = await buscarBacklogCubiscan('BRFPE1', cAviso); return { cab: CUB_CAB, linhas: r.linhas, atualizado: r.atualizado }; });
  };
  $('cdenovo').onclick = function () { if (cubUlt) baixarBlob(cubUlt.blob, cubUlt.nome); };
  function usarCsvCub(f) {
    if (!f || !/\.csv$/i.test(f.name)) return log('⚠️ Escolha o .csv do Cubiscan', 'er');
    rodarCub(async function () { var d = lerCSV(new TextDecoder('utf-8').decode(new Uint8Array(await f.arrayBuffer()))); return { cab: d.cab, linhas: d.linhas }; });
  }
  var cdrop = $('cdrop');
  cdrop.onclick = function () { $('carq').click(); };
  $('carq').onchange = function (e) { usarCsvCub(e.target.files[0]); e.target.value = ''; };
  ['dragenter', 'dragover'].forEach(function (ev) { cdrop.addEventListener(ev, function (e) { e.preventDefault(); cdrop.classList.add('hv'); }); });
  ['dragleave', 'drop'].forEach(function (ev) { cdrop.addEventListener(ev, function (e) { e.preventDefault(); cdrop.classList.remove('hv'); }); });
  cdrop.addEventListener('drop', function (e) { usarCsvCub(e.dataTransfer.files[0]); });
  if (noCub) raiz.querySelector('.mi[data-v=cub]').click();


  /* ---------- Rack Transfer: 200 por página, Suggested Putaway Qty = 1, remove os com aviso ---------- */
  function visivel(el) { return !!(el && (el.offsetWidth || el.offsetHeight || el.getClientRects().length)); }
  function textoDe(el) { return (el.textContent || '').replace(/\s+/g, ' ').trim(); }
  function clicar(el) { ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click'].forEach(function (t) { el.dispatchEvent(new MouseEvent(t, { bubbles: true, cancelable: true, view: window })); }); }
  function linhaDe(el) { return el.closest('tr,[class*=table-row],[class*=-row]') || el.parentElement; }
  function cliqueFora(inp) {   // "1 clique do lado de fora": no texto do SKU da mesma linha (lugar neutro)
    var linha = linhaDe(inp), alvo = linha && (linha.cells ? linha.cells[0] : linha.firstElementChild);
    var t = alvo && alvo !== inp && !alvo.contains(inp) ? (alvo.querySelector('div,span') || alvo) : document.body;
    ['mousedown', 'mouseup', 'click'].forEach(function (n) { t.dispatchEvent(new MouseEvent(n, { bubbles: true, cancelable: true, view: window })); });
  }
  var setValorNativo = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  function tentativaDigitar(inp, v) { inp.focus(); try { inp.select(); } catch (e) {} try { document.execCommand('insertText', false, v); } catch (e) {} }
  function tentativaNativa(inp, v) {
    inp.focus(); setValorNativo.call(inp, v);
    inp.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: v }));
    inp.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function tentativaReact(inp, v) {   // chama o onChange do React direto
    var k = Object.keys(inp).filter(function (x) { return x.indexOf('__reactProps$') === 0 || x.indexOf('__reactEventHandlers$') === 0; })[0];
    if (!k) return false;
    var pr = inp[k]; setValorNativo.call(inp, v);
    var ev = { target: inp, currentTarget: inp, type: 'change', nativeEvent: new Event('input'), preventDefault: function () {}, stopPropagation: function () {}, persist: function () {} };
    if (pr.onChange) pr.onChange(ev); if (pr.onInput) pr.onInput(ev); if (pr.onBlur) pr.onBlur(Object.assign({}, ev, { type: 'blur' }));
    return true;
  }
  function tentativaVue(inp, v) {    // Vue 2 / Vue 3: avisa o componente do novo valor
    var n = Number(v), feito = false;
    for (var el = inp, k = 0; el && k < 6; el = el.parentElement, k++) {
      var vm = el.__vue__;
      if (vm) { ['input', 'change', 'update:value', 'update:modelValue'].forEach(function (e) { try { vm.$emit(e, n); feito = true; } catch (x) {} }); break; }
      var ci = el.__vueParentComponent;
      if (ci) {
        for (var c = ci, j = 0; c && j < 4; c = c.parent, j++) {
          var props = (c.vnode && c.vnode.props) || {};
          ['onUpdate:modelValue', 'onUpdate:value', 'onChange', 'onInput'].forEach(function (h) { if (typeof props[h] === 'function') { try { props[h](n); feito = true; } catch (x) {} } });
          if (feito) break;
        }
        break;
      }
    }
    return feito;
  }
  function blur(inp) { inp.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, key: '1' })); inp.blur(); inp.dispatchEvent(new FocusEvent('blur')); inp.dispatchEvent(new FocusEvent('focusout', { bubbles: true })); cliqueFora(inp); }
  var metodoBom = null;   // o que funcionar na 1ª vez é usado nos próximos
  async function definirValor(inp, v) {
    var metodos = [['digitar', tentativaDigitar], ['nativo', tentativaNativa], ['react', tentativaReact], ['vue', tentativaVue]];
    if (metodoBom) metodos.sort(function (a, b) { return (b[0] === metodoBom) - (a[0] === metodoBom); });
    for (var i = 0; i < metodos.length; i++) {
      if (metodos[i][1](inp, v) === false) continue;
      blur(inp);
      await esperar(metodoBom ? 60 : 350);
      if (inp.isConnected && inp.value === v) { await esperar(metodoBom ? 0 : 250); if (inp.value === v) { if (!metodoBom) { metodoBom = metodos[i][0]; log('Rack Transfer: o WMS aceitou o valor pelo método "' + metodoBom + '".'); } return true; } }
      if (!inp.isConnected) return true;   // a linha foi redesenhada: confere na próxima rodada
    }
    return false;
  }
  function seletorPagina() {
    var cands = [].filter.call(document.querySelectorAll('span,div,input'), function (el) {
      var t = el.tagName === 'INPUT' ? el.value : textoDe(el);
      return visivel(el) && !el.closest('#' + ID) && el.querySelectorAll('*').length <= 3 && /^\s*\d+\s*\/\s*(page|pá|pag|pa)/i.test(t || '');
    });
    return cands[cands.length - 1] || null;
  }
  function eh200(el) { return !!el && /^\s*200\s*\//.test(textoDe(el) || el.value || ''); }
  function opcoes200(atual) {
    return [].filter.call(document.querySelectorAll('li,div,span,[role=option]'), function (el) {
      return visivel(el) && !el.closest('#' + ID) && el !== atual && !el.contains(atual) && el.querySelectorAll('*').length <= 3 && /^\s*200\s*\/\s*\w+\s*$/i.test(textoDe(el));
    });
  }
  function tecla(el, k, code) {
    ['keydown', 'keyup'].forEach(function (t) { el.dispatchEvent(new KeyboardEvent(t, { bubbles: true, cancelable: true, key: k, code: k, keyCode: code, which: code })); });
  }
  async function porPagina200() {
    var atual = seletorPagina();
    if (!atual) return 'sem seletor';
    if (eh200(atual)) return 'ok';
    var caixa = atual, k = 0;
    while (caixa.parentElement && k++ < 4 && !/(select|selector)(?![-_]?(item|selection-item|placeholder))/i.test(caixa.className || '')) caixa = caixa.parentElement;
    async function abrir() {
      if (opcoes200(atual).length) return true;
      clicar(caixa);
      for (var t = 0; t < 10; t++) { await esperar(150); if (opcoes200(atual).length) return true; }
      clicar(atual);
      for (t = 0; t < 10; t++) { await esperar(150); if (opcoes200(atual).length) return true; }
      return false;
    }
    async function conferir() { await esperar(1200); var a = seletorPagina(); return eh200(a); }
    // 1) clique na opção (no texto e no item inteiro)
    if (await abrir()) {
      var ops = opcoes200(atual), op = ops[ops.length - 1];
      var item = op.closest('[class*=option],[role=option],li') || op;
      log('Rack Transfer: opção 200 achada (' + item.tagName.toLowerCase() + '.' + String(item.className || '').split(' ')[0] + ')');
      ['mouseenter', 'mouseover', 'mousemove'].forEach(function (t) { item.dispatchEvent(new MouseEvent(t, { bubbles: true, view: window })); });
      clicar(item); if (await conferir()) return 'ok';
      if (await abrir()) { ops = opcoes200(atual); op = ops[ops.length - 1]; clicar(op); if (await conferir()) return 'ok'; }
    } else log('⚠️ Não consegui abrir a lista de por página.', 'er');
    // 2) teclado: abre e desce com a seta até o 200, depois Enter
    atual = seletorPagina() || atual;
    var foco = caixa.querySelector('input') || caixa;
    try { foco.focus(); } catch (e) {}
    await abrir();
    for (var n = 0; n < 6; n++) {
      tecla(document.activeElement || foco, 'ArrowDown', 40); await esperar(150);
      var ativo = [].filter.call(document.querySelectorAll('[class*=active],[class*=hover],[aria-selected=true],[class*=focus]'), function (el) { return visivel(el) && /^\s*200\s*\//.test(textoDe(el)) && el.querySelectorAll('*').length <= 3; })[0];
      if (ativo) break;
    }
    tecla(document.activeElement || foco, 'Enter', 13);
    if (await conferir()) return 'ok';
    var fim = seletorPagina();
    return eh200(fim) ? 'ok' : 'falhou';
  }
  function botaoProxima() {
    var b = [].filter.call(document.querySelectorAll('[class*=pagination] [class*=next], [class*=pager] [class*=next], button[aria-label*=next i], li[title*=Next], [class*=next-page]'), function (el) { return visivel(el) && !el.closest('#' + ID); })[0];
    if (!b) return null;
    var desab = b.matches('[disabled],[aria-disabled=true],[class*=disabled]') || !!b.closest('[class*=disabled]');
    return desab ? null : (b.querySelector('button,a') || b);
  }
  function cabecalhoPutaway() {
    var cands = [].filter.call(document.querySelectorAll('th,div,span'), function (el) {
      return visivel(el) && !el.closest('#' + ID) && /^\s*(suggested\s*putaway\s*qty|qtd\.?\s*putaway\s*sugerid\w*)\s*$/i.test(textoDe(el));
    });
    var el = cands[cands.length - 1];
    return el ? (el.closest('th,[class*=header-cell],[class*=cell]') || el) : null;
  }
  function inputsPutaway() {
    var th = cabecalhoPutaway();
    if (!th) return null;
    var c = th.getBoundingClientRect(), res = [];
    [].forEach.call(document.querySelectorAll('input'), function (inp) {
      if (inp.disabled || inp.readOnly || !visivel(inp) || inp.closest('#' + ID) || /checkbox|radio|hidden/.test(inp.type) || inp.closest('thead,[class*=pagination],[class*=pager]')) return;
      var r = inp.getBoundingClientRect(), meio = (r.left + r.right) / 2;
      if (meio < c.left - 5 || meio > c.right + 5) return;
      res.push({ tr: linhaDe(inp), inp: inp });
    });
    return res;
  }
  function linhaSegura(el) {   // a linha de verdade: tem exatamente 1 botão Remove (nunca a tabela inteira)
    for (var l = el.parentElement, k = 0; l && k < 10; l = l.parentElement, k++) {
      var rems = [].filter.call(l.querySelectorAll('a,button,span'), function (x) { return /^(remove|remover)$/i.test(textoDe(x)); });
      if (rems.length === 1) return l.closest('tr') || l;
      if (rems.length > 1) return null;
    }
    return null;
  }
  function linhasComAviso() {
    var vistas = [];
    [].forEach.call(document.querySelectorAll('div,span,p'), function (el) {
      var t = textoDe(el);
      if (t.length > 80 || !visivel(el) || el.closest('#' + ID) || !/more than suggested pick qty/i.test(t)) return;
      var l = linhaSegura(el); if (l && vistas.indexOf(l) < 0) vistas.push(l);
    });
    return vistas;
  }
  async function confirmarPopup() {
    for (var t = 0; t < 8; t++) {
      await esperar(200);
      var b = [].filter.call(document.querySelectorAll('button'), function (el) {
        return visivel(el) && !el.closest('#' + ID) && /^(ok|confirm|confirmar|yes|sim)$/i.test(textoDe(el)) && el.closest('[class*=popconfirm],[class*=popover],[class*=modal],[class*=dialog],[role=dialog],[class*=popup]');
      })[0];
      if (b) { clicar(b); return true; }
    }
    return false;
  }
  function rAviso(t, pct) { $('rprog').classList.add('on'); $('rst').textContent = t; if (pct != null) $('rbarra').style.width = Math.min(100, pct) + '%'; $('pilSt').textContent = '· ' + t; }
  var rtRodando = false, rtCancelar = false;
  $('rgo').onclick = async function () {
    if (rtRodando) { rtCancelar = true; $('rgo').textContent = '⏹ Parando…'; return; }
    rtRodando = true; rtCancelar = false; metodoBom = null;
    var b = $('rgo'); b.textContent = '⏹ Parar';
    minimizar();
    var inicio = Date.now(), LIMITE = 4 * 60 * 1000;
    function tempoEsgotado() { return rtCancelar || Date.now() - inicio > LIMITE; }
    try {
      if (!cabecalhoPutaway()) throw new Error('Abra a tela Rack Transfer → Create com a lista de SKUs antes.');
      rAviso('Mostrando 200 por página…', 10); var pg = await porPagina200();
      log(pg === 'ok' ? 'Rack Transfer: 200 por página ✓' : '⚠️ Não consegui mudar para 200 por página — vou página por página.', pg === 'ok' ? '' : 'er');
      var total = 0, ok = 0, falhou = 0, removidos = 0, comAviso = 0, perguntou = false, podeRemover = $('rremover').checked;
      for (var pagina = 1; pagina <= 40 && !tempoEsgotado(); pagina++) {
        // 1) coloca 1 em todos (cada campo no máximo 2 tentativas)
        var its = inputsPutaway() || [];
        log('Página ' + pagina + ': achei ' + its.length + ' campos de Suggested Putaway Qty.');
        total += its.length;
        for (var k = 0; k < its.length && !tempoEsgotado(); k++) {
          its = inputsPutaway() || its;          // a tela pode redesenhar depois de cada valor: busca de novo
          if (k >= its.length) break;
          var x = its[k];
          if (x.inp.value !== '1' && !(await definirValor(x.inp, '1'))) { if (!(await definirValor(x.inp, '1'))) falhou++; else ok++; } else ok++;
          if (k % 5 === 0) rAviso('Página ' + pagina + ': ' + (k + 1) + '/' + its.length + ' com 1 unidade…', 15 + 55 * k / Math.max(its.length, 1));
        }
        if (falhou && falhou === its.length) throw new Error('O WMS não aceitou o valor 1 em nenhum campo. Me mande um print deste painel.');
        await esperar(600);
        // 2) se o aviso continuar mesmo com 1 → remove (no máximo 1 vez por linha)
        var tentadas = {};
        function skuDa(l) { var m = textoDe(l).match(/\[?(\d{6,}_\d{3,})\]?/); return m ? m[1] : textoDe(l).slice(0, 50); }
        function linhaDoSku(sku) { return linhasComAviso().filter(function (l) { return skuDa(l) === sku; })[0]; }
        for (var t = 0; t < 250 && !tempoEsgotado(); t++) {
          var linha = linhasComAviso().filter(function (l) { return !tentadas[skuDa(l)]; })[0];
          if (!linha) break;
          var sku = skuDa(linha); tentadas[sku] = 1; comAviso++;
          var inpL = linha.querySelector('input:not([disabled]):not([readonly])');
          if (inpL && inpL.value !== '1') { await definirValor(inpL, '1'); await esperar(500); linha = linhaDoSku(sku); if (!linha) { comAviso--; continue; } }
          if (!podeRemover) continue;
          if (!perguntou) { perguntou = true; podeRemover = confirm('Painel Qualidade\n\nTem SKU com "More than Suggested Pick Qty" mesmo com 1 unidade.\nRemover esses SKUs da tarefa?'); if (!podeRemover) continue; }
          linha = linhaDoSku(sku); if (!linha) { comAviso--; continue; }   // confere de novo, na hora de remover
          var inpC = linha.querySelector('input:not([disabled]):not([readonly])');
          if (inpC && inpC.value !== '1') { log('⚠️ ' + sku + ' não ficou com 1 — não removi.', 'er'); continue; }
          var rems = [].filter.call(linha.querySelectorAll('a,button,span'), function (el) { return /^(remove|remover)$/i.test(textoDe(el)); });
          if (rems.length !== 1 || !/more than suggested pick qty/i.test(textoDe(linha))) { log('⚠️ Pulei uma linha (não consegui confirmar qual é o Remove dela).', 'er'); continue; }
          var rem = rems[0];
          rAviso('Removendo SKU com aviso… (' + (removidos + 1) + ')', 75);
          clicar(rem); await confirmarPopup(); removidos++;
          await esperar(1500);
        }
        if (pg === 'ok') break;
        var prox = botaoProxima(); if (!prox) break;
        clicar(prox); await esperar(1500);
      }
      $('r1').textContent = fmt(total); $('r2').textContent = fmt(ok); $('r3').textContent = fmt(comAviso); $('r4').textContent = fmt(removidos);
      var fimTxt = rtCancelar ? '⏹ Parado por você.' : (Date.now() - inicio > LIMITE ? '⏱ Parei pelo tempo limite.' : '✅ Pronto:');
      rAviso(fimTxt + ' ' + ok + ' com 1 unidade' + (falhou ? ', ' + falhou + ' não aceitaram' : '') + (removidos ? ', ' + removidos + ' removido(s)' : '') + '. Confira e clique em Confirm Task.', 100);
      log('Rack Transfer: ' + total + ' campos, ' + ok + ' com 1, ' + falhou + ' não aceitaram, ' + comAviso + ' com aviso, ' + removidos + ' removidos (' + Math.round((Date.now() - inicio) / 1000) + 's).', falhou ? 'er' : 'ok');
      if (falhou) restaurar();
    } catch (e) { rAviso('❌ ' + e.message, null); log('❌ ' + e.message, 'er'); restaurar(); }
    rtRodando = false; b.textContent = '🔁 Ajustar tudo';
  };


  if (window.__PAINEL_TESTE__) window.__PAINEL_TESTE__ = { processarOnHand: processarOnHand, lerArquivo: lerArquivo, processarCubiscan: processarCubiscan, montarLotes: montarLotes };
})();
