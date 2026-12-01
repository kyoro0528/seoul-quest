(function () {
  'use strict';

  /* 間違いノート：既存の学習記録（localStorage）を読むだけのページ。
     新しい保存キーは作らない。解き直しは各練習ページの ?ids= モードへ渡し、
     記録の更新は各ページの既存ロジックに任せる。
     - 聞き取り: topikListeningWrong（間違えたままのID）＋ topikListeningState
     - 読解:     topikReadingWrong ＋ topikReadingState
     - 単語:     topikSrsV1 のうち ミス経験あり(l>0) かつ 未定着(s<5)
     - 文法:     topikGrammarSrsV1 のうち ミス経験あり(l>0) かつ 未定着(s<5)
     模試は問題ごとの記録がないため対象外。 */

  var SRS_MAX_STAGE = 5; /* 間隔 [0,1,3,7,14,30] の最終段＝定着 */
  var SHOW_MAX = 60;
  var BULK_MAX = 50;

  function readJSON(key, fallback) {
    try {
      var v = JSON.parse(localStorage.getItem(key));
      return v == null ? fallback : v;
    } catch (_) { return fallback; }
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function srsItems(key) {
    var v = readJSON(key, null);
    if (!v || !v.items || typeof v.items !== 'object' || Array.isArray(v.items)) return null;
    return v.items;
  }
  function missedSrs(items) {
    if (!items) return [];
    return Object.keys(items).filter(function (id) {
      var it = items[id];
      return it && (Number(it.l) || 0) > 0 && (Number(it.s) || 0) < SRS_MAX_STAGE;
    }).map(function (id) {
      var it = items[id];
      return { id: id, l: Number(it.l) || 0, r: Number(it.r) || 0, d: typeof it.d === 'string' ? it.d : '' };
    }).sort(function (a, b) {
      return (b.l - a.l) || (a.d < b.d ? -1 : a.d > b.d ? 1 : 0) || (a.id < b.id ? -1 : 1);
    });
  }
  function wrongIds(key, pattern) {
    var v = readJSON(key, []);
    if (!Array.isArray(v)) return [];
    var seen = {}, out = [];
    v.forEach(function (id) {
      if (typeof id === 'string' && pattern.test(id) && !seen[id]) { seen[id] = 1; out.push(id); }
    });
    return out.sort();
  }
  function stateItems(key) {
    var v = readJSON(key, null);
    if (!v || !v.items || typeof v.items !== 'object') return {};
    return v.items;
  }
  function wordMap() {
    var out = {};
    try {
      var n = 0;
      Object.values(typeof V !== 'undefined' ? V : {}).forEach(function (arr) {
        (arr || []).forEach(function (w) {
          n++;
          out['w' + String(n).padStart(4, '0')] = { ko: w[0], jp: w[2] };
        });
      });
    } catch (_) {}
    return out;
  }
  function fmtDate(d) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || '');
    return m ? Number(m[2]) + '/' + Number(m[3]) : '';
  }

  function collect() {
    var lState = stateItems('topikListeningState');
    var rState = stateItems('topikReadingState');
    var words = wordMap();
    var fields = [];

    var lIds = wrongIds('topikListeningWrong', /^l\d{2}$/);
    fields.push({
      key: 'listening', name: '聞き取り', href: './topik1-listening',
      note: '正解するとノートから消えます。',
      items: lIds.map(function (id) {
        var e = lState[id] || {};
        var meta = (Number(e.attempts) || 0) > 0
          ? 'これまで' + (Number(e.attempts) || 0) + '回挑戦 ・ 正解' + (Number(e.correct) || 0) + '回'
          : 'まだ定着していません';
        return { id: id, label: '聞き取り ' + Number(id.slice(1)) + '問目', meta: meta };
      })
    });

    var rIds = wrongIds('topikReadingWrong', /^r\d{2,3}$/);
    fields.push({
      key: 'reading', name: '読解', href: './topik1-reading',
      note: '正解するとノートから消えます。',
      items: rIds.map(function (id) {
        var e = rState[id] || {};
        var meta = (Number(e.attempts) || 0) > 0
          ? 'これまで' + (Number(e.attempts) || 0) + '回挑戦 ・ 正解' + (Number(e.correct) || 0) + '回'
          : 'まだ定着していません';
        return { id: id, label: '読解 ' + Number(id.slice(1)) + '問目', meta: meta };
      })
    });

    var vMissed = missedSrs(srsItems('topikSrsV1'));
    fields.push({
      key: 'vocab', name: '単語', href: './topik1-vocabulary',
      note: 'ミスしたことがあり、まだ定着していない単語です。復習で正解を重ねると消えます。',
      items: vMissed.map(function (m) {
        var w = words[m.id];
        var meta = 'ミス' + m.l + '回 ・ 正解' + m.r + '回' + (m.d ? ' ・ 次の復習 ' + fmtDate(m.d) : '');
        return { id: m.id, label: w ? '' : '単語 ' + m.id, ko: w ? w.ko : '', jp: w ? w.jp : '', meta: meta };
      })
    });

    var gMissed = missedSrs(srsItems('topikGrammarSrsV1'));
    fields.push({
      key: 'grammar', name: '文法', href: './topik1-grammar',
      note: 'ミスしたことがあり、まだ定着していない文法項目です。復習で正解を重ねると消えます。',
      items: gMissed.map(function (m) {
        var meta = 'ミス' + m.l + '回 ・ 正解' + m.r + '回' + (m.d ? ' ・ 次の復習 ' + fmtDate(m.d) : '');
        return { id: m.id, label: '文法項目 ' + m.id, meta: meta };
      })
    });

    return fields;
  }

  function render() {
    var totalEl = document.getElementById('totalCount');
    var wrap = document.getElementById('sections');
    var emptyEl = document.getElementById('emptyState');
    if (!totalEl || !wrap || !emptyEl) return;
    var fields = collect();
    var total = fields.reduce(function (n, f) { return n + f.items.length; }, 0);

    if (!total) {
      totalEl.textContent = '間違えた問題は 0件です';
      wrap.innerHTML = '';
      emptyEl.hidden = false;
      return;
    }
    emptyEl.hidden = true;
    totalEl.textContent = '間違えた問題は合計 ' + total + '件です（' +
      fields.filter(function (f) { return f.items.length; })
        .map(function (f) { return f.name + ' ' + f.items.length + '件'; }).join(' ・ ') + '）';

    wrap.innerHTML = fields.filter(function (f) { return f.items.length; }).map(function (f) {
      var shown = f.items.slice(0, SHOW_MAX);
      var bulkIds = f.items.slice(0, BULK_MAX).map(function (x) { return x.id; }).join(',');
      var h = '<section class="field-sec" aria-label="' + esc(f.name) + 'の間違い">';
      h += '<div class="field-head"><h2>' + esc(f.name) + '</h2><span class="field-count">' + f.items.length + '件</span></div>';
      h += '<p class="field-note">' + esc(f.note) + '</p>';
      h += '<ul class="item-list">' + shown.map(function (x) {
        var label = x.ko
          ? '<span lang="ko">' + esc(x.ko) + '</span>（' + esc(x.jp) + '）'
          : esc(x.label);
        return '<li><div class="item-main"><span class="item-label">' + label + '</span>' +
          '<span class="item-meta">' + esc(x.meta) + '</span></div>' +
          '<a class="retry-link" href="' + f.href + '?ids=' + encodeURIComponent(x.id) + '">解き直す</a></li>';
      }).join('') + '</ul>';
      if (f.items.length > shown.length) {
        h += '<p class="more-note">ほか ' + (f.items.length - shown.length) + '件あります（ミスの多い順に ' + shown.length + '件まで表示）。</p>';
      }
      h += '<div class="btn-row"><a class="btn" href="' + f.href + '?ids=' + encodeURIComponent(bulkIds) + '">' +
        esc(f.name) + 'をまとめて解き直す（' + Math.min(f.items.length, BULK_MAX) + '問）</a></div>';
      h += '</section>';
      return h;
    }).join('');
  }

  var ready = (window.TopikLearningStorage && window.TopikLearningStorage.ready) || Promise.resolve();
  var rendered = false;
  function renderOnce() { if (!rendered) { rendered = true; render(); } }
  Promise.resolve(ready).then(renderOnce).catch(renderOnce);
  setTimeout(renderOnce, 3000);
})();
