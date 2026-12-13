(function (root) {
  'use strict';
  // Detailed explanations for the original mock exam (Phase 3 candidate A,
  // published free in full). Everything shown is derived at runtime from each
  // question's existing data: the note field (rationale + other choices), the
  // choices' own Korean/kana/Japanese text, and the question's field. No
  // per-question facts are invented here; trap points are field/type-level
  // reading strategies grounded in how each pool's distractors are built.
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function splitNote(note) {
    const text = String(note || '');
    const marker = '他の選択肢：';
    const i = text.indexOf(marker);
    let reason = i >= 0 ? text.slice(0, i) : text;
    reason = reason.replace(/^正解理由：/, '').trim();
    const others = i >= 0 ? text.slice(i + marker.length).trim() : '';
    return { reason, others };
  }
  const FIELD_LABELS = { listening: '聞き取り', vocabulary: '語彙', grammar: '文法', reading: '読解', other: '数字・その他' };
  function fieldOf(q) {
    if (q && q.mockField) return q.mockField;
    if (q && q.mockSection === 'listening') return 'listening';
    return 'other';
  }
  function tipFor(q) {
    const id = String((q && q.id) || '');
    const f = fieldOf(q);
    if (f === 'listening') return '音声で聞こえた語や文を、選択肢の日本語訳と照らし合わせて判断します。似た音の単語が並ぶときは、音だけでなく意味まで確認してから選びましょう。';
    if (id.indexOf('rv') === 0) return '日本語の意味に対応する韓国語を選ぶ問題です。発音の印象ではなく、意味が一致するかどうかで選びましょう。';
    if (f === 'vocabulary') return '空欄の前後の語と文全体の意味から、入る単語を判断します。単語だけを見ず、文に入れたときに自然かどうかを確認しましょう。';
    if (f === 'grammar') return '選択肢は似た場面で使う表現どうしですが、意味や役割が異なります。空欄の前後の語が求める役割（対象・場所・時制・接続など）で見分けましょう。';
    if (f === 'reading') return '誤答は、曜日・時刻・行動などの項目のどれかが本文と食い違っています。本文と選択肢を1項目ずつ照合すると見分けられます。';
    if (f === 'other') return '誤答は、数そのものか単位（時・分・人・日・月・ウォンなど）のどちらかが違います。数と単位を分けて確認しましょう。';
    return '正解の根拠を本文や音声の中に探し、選択肢を1つずつ照らし合わせて判断しましょう。';
  }
  function linksFor(q) {
    const L = {
      listening: [['聞き取り練習をする', './topik1-listening'], ['聞き取りの解き方', './topik1-listening-guide']],
      vocabulary: [['単語トレーニング', './topik1-vocabulary'], ['単語一覧を見る', './topik1-vocabulary-list']],
      grammar: [['文法を練習する', './topik1-grammar'], ['文法一覧を見る', './topik1-grammar-list']],
      reading: [['読解を練習する', './topik1-reading'], ['読解の解き方', './topik1-reading-guide']],
      other: [['総合練習をする', './topik1-practice'], ['単語トレーニング', './topik1-vocabulary']]
    };
    return L[fieldOf(q)] || L.other;
  }
  // ---- Question-specific choice reasons (v3) ----
  // Reasons are built only from data the question already carries: the
  // explanation prose (which often discusses each wrong choice), the note
  // field, the passage/script text, and each choice's own Korean/kana/
  // Japanese text. Nothing per-question is invented: when no specific
  // ground is found, the reason falls back to a contrast with the correct
  // choice, and only then to the old generic template.
  function escapeReg(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function extractClause(text, ko, srcKo) {
    if (!text || !ko) return '';
    const base = String(ko).replace(/[.。]\s*$/, '');
    const variants = [base];
    const words = base.split(/\s+/);
    if (words.length > 1) {
      const last = words[words.length - 1];
      // A shared final word (e.g. the verb that also appears in the passage)
      // is not what distinguishes this choice, so do not extract on it.
      if (last.length >= 3 && String(srcKo || '').indexOf(last) < 0) variants.push(last);
    }
    for (const v of variants) {
      if (!v || v.length < 2) continue;
      let from = 0;
      while (true) {
        const idx = text.indexOf(v, from);
        if (idx < 0) break;
        const sStart = Math.max(text.lastIndexOf('。', idx - 1), text.lastIndexOf('\n', idx - 1)) + 1;
        const sEnd0 = text.indexOf('。', idx);
        const sentence = text.slice(sStart, sEnd0 < 0 ? text.length : sEnd0);
        if (sentence.indexOf('正解') >= 0 || sentence.indexOf('他の選択肢') >= 0) { from = idx + v.length; continue; }
        let end = idx;
        while (end < text.length && '、。\n'.indexOf(text[end]) < 0) end++;
        const clause = text.slice(idx, end).trim();
        if (!new RegExp('^' + escapeReg(v) + '(は|が|も)').test(clause) || clause.length < v.length + 3) { from = idx + v.length; continue; }
        if (/(です|ます|ません|ない|なります|異なります|違います)$/.test(clause)) return clause + '。';
        if (/の表現です$/.test(sentence) && !/表現$/.test(clause)) return clause + 'の表現です。';
        if (/で$/.test(clause)) return clause + 'す。';
        return clause + 'です。';
      }
    }
    return '';
  }
  const DAY_TOKENS = ['월요일', '화요일', '수요일', '목요일', '금요일', '토요일', '일요일'];
  const PLACE_TOKENS = ['서울', '부산', '제주도', '도서관', '식당', '박물관', '은행', '학교', '시장', '약국', '병원', '공원', '영화관', '우체국', '회사', '카페', '호텔', '집'];
  function tokensOf(text, list) { return list.filter(t => String(text || '').indexOf(t) >= 0); }
  function timeTokens(text) {
    const out = [];
    const re = /(오전|오후)?\s*(열한|열두|다섯|여섯|일곱|여덟|아홉|한|두|세|네|열|일|이|삼|사|오|육|칠|팔|구|십|\d+)\s*시(\s*반)?/g;
    let m;
    const s = String(text || '');
    while ((m = re.exec(s))) out.push(m[0].replace(/\s+/g, ''));
    return out;
  }
  function elementDiff(ctx, c) {
    const src = String((ctx && ctx.ko) || '');
    if (!src) return '';
    const ck = String(c.ko || '');
    const dayC = tokensOf(ck, DAY_TOKENS), dayS = tokensOf(src, DAY_TOKENS);
    if (dayC.length && dayS.length && !dayC.some(d => dayS.indexOf(d) >= 0)) return '内容は「' + dayS[0] + '」ですが、この選択肢は「' + dayC[0] + '」です。';
    const timeC = timeTokens(ck), timeS = timeTokens(src);
    if (timeC.length && timeS.length && !timeC.some(t => timeS.indexOf(t) >= 0)) return '時刻は「' + timeS.join('・') + '」ですが、この選択肢は「' + timeC[0] + '」です。';
    const plC = tokensOf(ck, PLACE_TOKENS), plS = tokensOf(src, PLACE_TOKENS);
    if (plC.length && plS.length && !plC.some(p => plS.indexOf(p) >= 0)) return '場所は本文・音声の「' + plS[0] + '」などですが、この選択肢は「' + plC[0] + '」です。';
    return '';
  }
  function correctReason(ctx, c) {
    if (!c.jp) return '正解です。';
    const f = ctx.field;
    if (f === 'grammar') return '正解です。「' + c.ko + '」は' + c.jp + 'で、この空欄に入ります。';
    if (f === 'listening') return '正解です。「' + c.ko + '」は「' + c.jp + '」で、音声の内容に合います。';
    if (f === 'reading') return '正解です。「' + c.ko + '」は「' + c.jp + '」で、本文の内容と一致します。';
    if (f === 'vocabulary') return '正解です。「' + c.ko + '」は「' + c.jp + '」で、求められている意味・文に合います。';
    return '正解です。「' + c.ko + '」は「' + c.jp + '」で、求められている内容に一致します。';
  }
  function reasonFor(ctx, c) {
    const correct = ctx.correct || null;
    if (c.correct) return correctReason(ctx, c);
    const ex = extractClause(ctx.prose || '', c.ko, ctx.ko || '');
    if (ex) return ex;
    if (ctx.note && ctx.note.indexOf('数または単位が違います') >= 0 && correct && c.jp && correct.jp) {
      return '「' + c.ko + '」は「' + c.jp + '」で、正解「' + correct.ko + '」（' + correct.jp + '）と数または単位が違います。';
    }
    if ((ctx.field === 'reading' || ctx.field === 'listening') && correct) {
      const diff = elementDiff(ctx, c);
      if (diff) return diff;
    }
    if (ctx.field === 'grammar' && c.jp && correct && correct.jp && correct.jp !== c.jp) {
      return '「' + c.ko + '」は' + c.jp + '。ここで必要なのは「' + correct.ko + '」（' + correct.jp + '）です。';
    }
    if (correct && c.jp && correct.jp) {
      if (ctx.field === 'listening') return '音声で聞こえたのは「' + correct.ko + '」（' + correct.jp + '）です。「' + c.ko + '」（' + c.jp + '）は別の内容です。';
      if (ctx.field === 'reading') return '本文に合うのは「' + correct.ko + '」（' + correct.jp + '）です。「' + c.ko + '」（' + c.jp + '）は本文の内容と一致しません。';
      if (ctx.field === 'vocabulary') return 'この文・質問に合うのは「' + correct.ko + '」（' + correct.jp + '）です。「' + c.ko + '」は「' + c.jp + '」という意味です。';
      return '正解は「' + correct.ko + '」（' + correct.jp + '）です。「' + c.ko + '」は「' + c.jp + '」で、指す内容が異なります。';
    }
    if (ctx.field === 'grammar' && c.jp) return '「' + c.ko + '」は' + c.jp + 'という表現なので、この文には合いません。';
    if (!c.jp) return '「' + c.ko + '」は、この文や質問の内容には合いません。';
    return '「' + c.ko + '」は「' + c.jp + '」という意味で、この文や質問の内容には合いません。';
  }
  function build(q) {
    const parts = splitNote(q && q.note);
    const raw = ((q && q.choices) || []).map(c => ({ ko: c[0], kana: c[1], jp: c[2], correct: !!c[3] }));
    const ctx = { field: fieldOf(q), ko: (q && q.ko) || '', jp: (q && q.jp) || '', prose: parts.reason, note: (q && q.note) || '', correct: raw.find(c => c.correct) || null };
    return {
      reason: parts.reason,
      choices: raw.map(c => ({ ko: c.ko, kana: c.kana, jp: c.jp, correct: c.correct, reason: reasonFor(ctx, c) })),
      tip: tipFor(q),
      links: linksFor(q)
    };
  }
  // ---- Shared parts API (used by the listening / reading practice pages) ----
  // Build the same detail structure from normalized parts, so practice pages
  // share the mock exam's granularity without duplicating the logic.
  function buildParts(parts) {
    const pseudo = { mockField: (parts && parts.field) || 'other' };
    const raw = ((parts && parts.choices) || []).map(c => ({ ko: c.ko, kana: c.kana || '', jp: c.jp || '', correct: !!c.correct, reason: c.reason || '' }));
    const ctx = {
      field: (parts && parts.field) || 'other',
      ko: (parts && parts.ko) || '', jp: (parts && parts.jp) || '',
      prose: (parts && parts.prose) || (parts && parts.reason) || '',
      note: (parts && parts.note) || '',
      correct: raw.find(c => c.correct) || null
    };
    return {
      reason: (parts && parts.reason) || '',
      choices: raw.map(c => ({
        ko: c.ko, kana: c.kana, jp: c.jp, correct: c.correct,
        reason: c.reason || reasonFor(ctx, c)
      })),
      tip: (parts && parts.tip) || tipFor(pseudo),
      links: (parts && parts.links) || linksFor(pseudo)
    };
  }
  // Split the practice pages' explanation text (built by study-explanations.js)
  // into its rationale part and its per-question tip part.
  function parsePractice(text) {
    const t = String(text || '').replace(/^\u6b63\u89e3\u7406\u7531\u30fb\u4ed6\u306e\u9078\u629e\u80a2\uff1a/, '');
    const m = t.match(/\n\n(?:\u805e\u304d\u53d6\u308a\u306e\u30dd\u30a4\u30f3\u30c8|\u8aad\u307f\u65b9\u306e\u30dd\u30a4\u30f3\u30c8)\uff1a/);
    if (!m) return { reason: t.trim(), tip: '' };
    return { reason: t.slice(0, m.index).trim(), tip: t.slice(m.index + m[0].length).trim() };
  }
  function detailHTML(d) {
    const choices = d.choices.map(c =>
      '<li class="' + (c.correct ? 'md-choice-ok' : 'md-choice-ng') + '"><span class="md-choice-mark">' + (c.correct ? '○' : '×') + '</span><span class="md-choice-body"><b>' + esc(c.ko) + '</b>' + (c.kana ? '（' + esc(c.kana) + '）' : '') + '：' + esc(c.jp) + '<br><small>' + esc(c.reason) + '</small></span></li>'
    ).join('');
    const links = d.links.map(l => '<a href="' + l[1] + '">' + l[0] + ' →</a>').join('');
    return '<div class="md-sec"><h4>正解の根拠</h4><p>' + esc(d.reason) + '</p></div>'
      + '<div class="md-sec"><h4>選択肢の解説</h4><ul class="md-choices">' + choices + '</ul></div>'
      + (d.tip ? '<div class="md-sec"><h4>引っかけ・注意点</h4><p>' + esc(d.tip) + '</p></div>' : '')
      + '<div class="md-links">' + links + '</div>';
  }
  function renderInto(el, d) {
    if (!el) return;
    el.innerHTML = '<article class="md-item">' + detailHTML(d) + '</article>';
    el.hidden = false;
  }
  function render(qs, answers) {
    const el = document.getElementById('mockDetailReview');
    if (!el) return;
    if (!qs || !qs.length) { el.classList.add('hidden'); el.innerHTML = ''; return; }
    const items = qs.map((q, n) => {
      const d = build(q);
      const a = answers && answers[n];
      const mark = !a ? '未回答' : a.correct ? '正解' : '不正解';
      const markClass = !a ? 'md-unanswered' : a.correct ? 'md-ok' : 'md-ng';
      const correct = (q.choices || []).find(c => c[3]);
      const head = q.listen
        ? '<div class="md-script">スクリプト：' + esc(q.ko) + '</div>'
        : '<div class="md-ko">' + esc(q.ko) + '</div>';
      return '<article class="md-item"><div class="md-head"><span class="md-no">第' + (n + 1) + '問</span><span class="md-field">' + esc(FIELD_LABELS[fieldOf(q)] || '') + '</span><span class="md-mark ' + markClass + '">' + mark + '</span></div>'
        + head
        + (q.kana && !q.listen ? '<div class="md-kana">' + esc(q.kana) + '</div>' : '')
        + '<div class="md-jp">' + esc(q.jp) + '</div>'
        + (correct ? '<div class="md-answer">正解：<b>' + esc(correct[0]) + '</b>（' + esc(correct[2]) + '）</div>' : '')
        + detailHTML(d) + '</article>';
    }).join('');
    el.innerHTML = '<h3 class="md-title">全問の詳細解説</h3><p class="md-lead">解いた問題すべてについて、正解の根拠と選択肢ごとの解説を無料で表示しています。</p>' + items;
    el.classList.remove('hidden');
    if (typeof analyticsEvent === 'function') { try { analyticsEvent('mock_detail_view', { question_count: qs.length }); } catch (_) {} }
  }
  function renderWrongs(qs, answers) {
    const el = document.getElementById('mockWrongReview');
    if (!el) return;
    const wrongs = (qs || []).map((q, n) => ({ q, n, a: answers && answers[n] })).filter(x => !x.a || !x.a.correct);
    if (!wrongs.length) { el.classList.add('hidden'); el.innerHTML = ''; return; }
    const items = wrongs.map(({ q, n, a }) => {
      const d = build(q);
      const correct = (q.choices || []).find(c => c[3]);
      const head = q.listen
        ? '<div class="md-script">スクリプト：' + esc(q.ko) + '</div>'
        : '<div class="md-ko">' + esc(q.ko) + '</div>';
      return '<article class="md-item"><div class="md-head"><span class="md-no">第' + (n + 1) + '問</span><span class="md-field">' + esc(FIELD_LABELS[fieldOf(q)] || '') + '</span><span class="md-mark md-ng">' + (!a ? '未回答' : '不正解') + '</span></div>'
        + head
        + (q.kana && !q.listen ? '<div class="md-kana">' + esc(q.kana) + '</div>' : '')
        + '<div class="md-jp">' + esc(q.jp) + '</div>'
        + (a && a.chosen ? '<div class="md-answer">あなたの回答：<b>' + esc(a.chosen) + '</b></div>' : '')
        + (correct ? '<div class="md-answer">正解：<b>' + esc(correct[0]) + '</b>（' + esc(correct[2]) + '）</div>' : '')
        + detailHTML(d) + '</article>';
    }).join('');
    el.innerHTML = '<h3 class="md-title">間違えた問題の見直し（' + wrongs.length + '問）</h3><p class="md-lead">間違えた問題と未回答の問題だけを集めました。自分の回答と正解を見比べてから、解説で確認しましょう。</p>' + items;
    el.classList.remove('hidden');
  }
  if (typeof document !== 'undefined' && document.head) {
    const style = document.createElement('style');
    style.textContent = '#mockDetailReview{text-align:left;margin-top:18px}#mockWrongReview{text-align:left;margin-top:18px}'
      + '.practice-detail{text-align:left;margin-top:12px}.practice-detail .md-item{margin:0}'
      + '.exam-review .md-item{margin:8px 0}'
      + '.md-title{font-size:19px;margin:0 0 4px;color:#0B2239}'
      + '.md-lead{font-size:13px;color:#5D7183;margin:0 0 12px}'
      + '.md-item{background:#fff;border:1px solid #E2DCCF;border-radius:14px;padding:14px 16px;margin:0 0 12px}'
      + '.md-head{display:flex;gap:8px;align-items:center;margin-bottom:8px}'
      + '.md-no{font-weight:900;color:#0B2239}'
      + '.md-field{font-size:11px;font-weight:700;color:#17456E;background:#EAF1F8;border-radius:99px;padding:2px 9px}'
      + '.md-mark{margin-left:auto;font-size:12px;font-weight:900}'
      + '.md-ok{color:#16834a}.md-ng{color:#BE3144}.md-unanswered{color:#8a9ba8}'
      + '.md-ko,.md-script{font-size:16px;font-weight:700;line-height:1.7}'
      + '.md-kana{font-size:12px;color:#5D7183}'
      + '.md-jp{font-size:14px;margin:2px 0 6px}'
      + '.md-answer{font-size:14px;margin:4px 0 8px}'
      + '.md-sec h4{font-size:13px;margin:10px 0 3px;color:#17456E}'
      + '.md-sec p{font-size:14.5px;line-height:1.8;margin:0;white-space:pre-line}'
      + '.md-choices{list-style:none;margin:4px 0 0;padding:0}'
      + '.md-choices li{display:flex;gap:8px;font-size:14px;line-height:1.7;padding:6px 8px;border-radius:9px;margin-bottom:5px}'
      + '.md-choice-ok{background:#EDF7F0}.md-choice-ng{background:#FBF1F2}'
      + '.md-choice-mark{font-weight:900}'
      + '.md-choice-ok .md-choice-mark{color:#16834a}.md-choice-ng .md-choice-mark{color:#BE3144}'
      + '.md-choices small{color:#5D7183}'
      + '.md-links{display:flex;gap:14px;flex-wrap:wrap;margin-top:10px}'
      + '.md-links a{font-size:13px;font-weight:700;color:#17456E}';
    document.head.appendChild(style);
  }
  const api = { build, render, renderWrongs, splitNote, tipFor, linksFor, buildParts, parsePractice, detailHTML, renderInto, reasonFor, extractClause, elementDiff };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.TopikMockDetail = api;
})(typeof window === 'undefined' ? globalThis : window);
