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
    if (f === 'grammar') return '選択肢はどれも助詞・語尾の仲間ですが、役割が異なります。空欄の前後の語が求める役割（対象・場所・時制・接続など）で見分けましょう。';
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
  function choiceReason(q, c) {
    if (c[3]) return '正解です。';
    if (fieldOf(q) === 'grammar') return '「' + c[0] + '」は' + c[2] + 'という表現なので、この文には合いません。';
    return '「' + c[0] + '」は「' + c[2] + '」という意味で、この文や質問の内容には合いません。';
  }
  function build(q) {
    const parts = splitNote(q && q.note);
    return {
      reason: parts.reason,
      choices: ((q && q.choices) || []).map(c => ({ ko: c[0], kana: c[1], jp: c[2], correct: !!c[3], reason: choiceReason(q, c) })),
      tip: tipFor(q),
      links: linksFor(q)
    };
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
      const choices = d.choices.map(c =>
        '<li class="' + (c.correct ? 'md-choice-ok' : 'md-choice-ng') + '"><span class="md-choice-mark">' + (c.correct ? '○' : '×') + '</span><span class="md-choice-body"><b>' + esc(c.ko) + '</b>' + (c.kana ? '（' + esc(c.kana) + '）' : '') + '：' + esc(c.jp) + '<br><small>' + esc(c.reason) + '</small></span></li>'
      ).join('');
      const links = d.links.map(l => '<a href="' + l[1] + '">' + l[0] + ' →</a>').join('');
      return '<article class="md-item"><div class="md-head"><span class="md-no">第' + (n + 1) + '問</span><span class="md-field">' + esc(FIELD_LABELS[fieldOf(q)] || '') + '</span><span class="md-mark ' + markClass + '">' + mark + '</span></div>'
        + head
        + (q.kana && !q.listen ? '<div class="md-kana">' + esc(q.kana) + '</div>' : '')
        + '<div class="md-jp">' + esc(q.jp) + '</div>'
        + (correct ? '<div class="md-answer">正解：<b>' + esc(correct[0]) + '</b>（' + esc(correct[2]) + '）</div>' : '')
        + '<div class="md-sec"><h4>正解の根拠</h4><p>' + esc(d.reason) + '</p></div>'
        + '<div class="md-sec"><h4>選択肢の解説</h4><ul class="md-choices">' + choices + '</ul></div>'
        + '<div class="md-sec"><h4>引っかけ・注意点</h4><p>' + esc(d.tip) + '</p></div>'
        + '<div class="md-links">' + links + '</div></article>';
    }).join('');
    el.innerHTML = '<h3 class="md-title">全問の詳細解説</h3><p class="md-lead">解いた問題すべてについて、正解の根拠と選択肢ごとの解説を無料で表示しています。</p>' + items;
    el.classList.remove('hidden');
    if (typeof analyticsEvent === 'function') { try { analyticsEvent('mock_detail_view', { question_count: qs.length }); } catch (_) {} }
  }
  if (typeof document !== 'undefined' && document.head) {
    const style = document.createElement('style');
    style.textContent = '#mockDetailReview{text-align:left;margin-top:18px}'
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
      + '.md-sec p{font-size:13.5px;line-height:1.8;margin:0;white-space:pre-line}'
      + '.md-choices{list-style:none;margin:4px 0 0;padding:0}'
      + '.md-choices li{display:flex;gap:8px;font-size:13.5px;line-height:1.7;padding:6px 8px;border-radius:9px;margin-bottom:5px}'
      + '.md-choice-ok{background:#EDF7F0}.md-choice-ng{background:#FBF1F2}'
      + '.md-choice-mark{font-weight:900}'
      + '.md-choice-ok .md-choice-mark{color:#16834a}.md-choice-ng .md-choice-mark{color:#BE3144}'
      + '.md-choices small{color:#5D7183}'
      + '.md-links{display:flex;gap:14px;flex-wrap:wrap;margin-top:10px}'
      + '.md-links a{font-size:13px;font-weight:700;color:#17456E}';
    document.head.appendChild(style);
  }
  const api = { build, render, splitNote, tipFor, linksFor };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.TopikMockDetail = api;
})(typeof window === 'undefined' ? globalThis : window);
