(function () {
  'use strict';

  var REGIONS = {
    seoul: {
      name: 'ソウル', ko: '서울', kana: 'ソウル', area: '首都・京畿',
      dialect: { ko: '밥 먹었어요?', kana: 'パプ モゴッソヨ？', meaning: '「ご飯食べましたか？」は、久しぶりに会ったときの挨拶としてもよく使われます。', standard: '標準語の土台はソウル言葉です' },
      travel: { ko: '서울역으로 가 주세요.', kana: 'ソウルリョグロ カ ジュセヨ。', meaning: 'ソウル駅へ行ってください。' },
      spot: '景福宮と北村韓屋村、明洞の買い物。漢江沿いの散歩も気持ちいいです。'
    },
    incheon: {
      name: '仁川', ko: '인천', kana: 'インチョン', area: '京畿・港町',
      dialect: { ko: '짜장면 먹으러 가요.', kana: 'チャジャンミョン モグロ カヨ。', meaning: 'ジャージャー麺を食べに行きます。仁川の中華街がジャージャー麺発祥の地です。', standard: '京畿方言は標準語に近い言い方です' },
      travel: { ko: '공항버스는 어디서 타요?', kana: 'コンハンボスヌン オディソ タヨ？', meaning: '空港バスはどこで乗りますか？' },
      spot: '仁川国際空港の玄関口。中華街と開港場通り、月尾島の海が楽しめます。'
    },
    gangneung: {
      name: '江陵', ko: '강릉', kana: 'カンヌン', area: '江原・東海岸',
      dialect: { ko: '그렇드래요.', kana: 'クロッテレヨ。', meaning: '「そうだそうです」。江原の方言では「〜だそうだ」が「〜ドゥレヨ」になります。', standard: '標準語：그렇대요（クロッテヨ）' },
      travel: { ko: '바다 보러 왔어요.', kana: 'パダ ポロ ワッソヨ。', meaning: '海を見に来ました。' },
      spot: '鏡浦台と安木海岸のカフェ通り。名物はじゃがいものオンシミ（감자옹심이）と草堂スンドゥブ。'
    },
    daejeon: {
      name: '大田', ko: '대전', kana: 'テジョン', area: '忠清',
      dialect: { ko: '괜찮아유.', kana: 'クェンチャナユ。', meaning: '「大丈夫ですよ」。忠清方言は語尾が「〜ユ」になり、のんびりした響きになります。', standard: '標準語：괜찮아요（クェンチャナヨ）' },
      travel: { ko: '성심당에 가고 싶어요.', kana: 'ソンシムダンエ カゴ シポヨ。', meaning: '聖心堂（ソンシムダン）に行きたいです。' },
      spot: 'パン屋「聖心堂」の揚げソボロが有名。KTXの停車駅で、韓国の真ん中の交通の要所です。'
    },
    jeonju: {
      name: '全州', ko: '전주', kana: 'チョンジュ', area: '全羅北道',
      dialect: { ko: '거시기 좀 주세요.', kana: 'コシギ チョム ジュセヨ。', meaning: '「あれ、ちょっとください」。「거시기（コシギ）」は名前が出てこないときに使う全羅の万能語です。', standard: '標準語：저기요, 그것 좀 주세요' },
      travel: { ko: '비빔밥 하나 주세요.', kana: 'ピビムパプ ハナ ジュセヨ。', meaning: 'ビビンバを1つください。' },
      spot: '全州韓屋村とビビンバの本場。韓紙やマッコリの街としても知られます。'
    },
    gwangju: {
      name: '光州', ko: '광주', kana: 'クァンジュ', area: '全羅南道',
      dialect: { ko: '겁나 맛있어요!', kana: 'コムナ マシッソヨ！', meaning: '「めっちゃおいしい！」。「겁나（コムナ）」は全羅で「とても」を表す強調の言葉です。', standard: '標準語：정말 맛있어요（チョンマル マシッソヨ）' },
      travel: { ko: '무등산에 어떻게 가요?', kana: 'ムドゥンサンエ オットケ カヨ？', meaning: '無等山へはどう行きますか？' },
      spot: '無等山の柱状節理と、味の街として知られるトッカルビ（떡갈비）が名物です。'
    },
    daegu: {
      name: '大邱', ko: '대구', kana: 'テグ', area: '慶尚北道',
      dialect: { ko: '뭐 하노?', kana: 'モ ハノ？', meaning: '「何してるの？」。慶尚方言は疑問の語尾が「〜ノ」になるのが特徴です。', standard: '標準語：뭐 해요?（モ ヘヨ？）' },
      travel: { ko: '맛있는 막창집이 어디예요?', kana: 'マシンヌン マクチャンチビ オディエヨ？', meaning: 'おいしいマクチャンのお店はどこですか？' },
      spot: '薬令市の漢方市場とマクチャン（豚の直腸焼き）。夏は韓国いち暑い街としても有名です。'
    },
    gyeongju: {
      name: '慶州', ko: '경주', kana: 'キョンジュ', area: '慶尚北道・古都',
      dialect: { ko: '맞나?', kana: 'マンナ？', meaning: '「本当？／そうなの？」。慶尚方言で相づちや確認によく使われます。', standard: '標準語：정말이에요?（チョンマリエヨ？）' },
      travel: { ko: '불국사에 가고 싶어요.', kana: 'プルグクサエ カゴ シポヨ。', meaning: '仏国寺に行きたいです。' },
      spot: '新羅の都。仏国寺・石窟庵・瞻星台と古墳公園が世界遺産です。皇南パンも名物。'
    },
    busan: {
      name: '釜山', ko: '부산', kana: 'プサン', area: '慶尚南道・港町',
      dialect: { ko: '뭐라카노?', kana: 'モラカノ？', meaning: '「何言ってるの？」。釜山弁の代表格で、映画やドラマでもよく聞きます。', standard: '標準語：뭐라고 해요?（モラゴ ヘヨ？）' },
      travel: { ko: '해운대까지 어떻게 가요?', kana: 'ヘウンデッカジ オットケ カヨ？', meaning: '海雲台まではどう行きますか？' },
      spot: '海雲台と広安大橋、甘川文化村。テジクッパ（돼지국밥）と海鮮が名物です。'
    },
    jeju: {
      name: '済州', ko: '제주', kana: 'チェジュ', area: '済州島',
      dialect: { ko: '혼저 옵서예.', kana: 'ホンジョ オプソイェ。', meaning: '「いらっしゃいませ／ようこそ」。済州方言は本土と大きく違い、別の言語のように聞こえます。', standard: '標準語：어서 오세요（オソ オセヨ）' },
      travel: { ko: '한라산에 오르고 싶어요.', kana: 'ハルラサンエ オルゴ シポヨ。', meaning: '漢拏山に登りたいです。' },
      spot: '漢拏山と城山日出峰、みかんと黒豚。海女（해녀）文化も世界遺産です。'
    }
  };

  var card = document.getElementById('regionCard');
  var markers = Array.prototype.slice.call(document.querySelectorAll('.marker'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var current = null;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function speak(text) {
    if (window.TopikAudio && !window.TopikAudio.isOn()) {
      var note = document.getElementById('audioNote');
      if (note) note.textContent = '音声がオフになっています。画面右下の「音声オフ」を押すと聞けます。';
      return;
    }
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'ko-KR';
      u.rate = 0.9;
      window.speechSynthesis.speak(u);
    } catch (e) { /* 読み上げできない環境ではそのまま */ }
  }

  function phraseBlock(title, p, extra) {
    return '<div class="rc-block"><h3>' + esc(title) + '</h3>' +
      '<button type="button" class="phrase-btn" data-speak="' + esc(p.ko) + '" aria-label="「' + esc(p.ko) + '」を読み上げる">' +
      '<span class="ko" lang="ko">' + esc(p.ko) + '</span><span class="listen"><svg viewBox="0 0 24 24" aria-hidden="true" style="width:1.05em;height:1.05em;vertical-align:-.18em;flex:none"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 9c1.2 1.6 1.2 4.4 0 6M18.5 6.5c2.4 3.2 2.4 7.8 0 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg> 聞く</span></button>' +
      '<p class="rc-kana">' + esc(p.kana) + '</p>' +
      '<p class="rc-meaning">' + esc(p.meaning) + '</p>' +
      (extra ? '<p class="rc-standard">' + esc(extra) + '</p>' : '') +
      '</div>';
  }

  function select(id, focusCard) {
    var r = REGIONS[id];
    if (!r || !card) return;
    current = id;
    markers.concat(chips).forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-region') === id ? 'true' : 'false');
    });
    card.innerHTML =
      '<div class="rc-eyebrow">' + esc(r.area) + '</div>' +
      '<h2>' + esc(r.name) + ' <span class="rc-ko" lang="ko">' + esc(r.ko) + '</span></h2>' +
      '<p class="rc-reading">' + esc(r.kana) + '（韓国語をタップすると読み上げます）</p>' +
      phraseBlock('この土地の方言', r.dialect, r.dialect.standard) +
      phraseBlock('旅行で使うフレーズ', r.travel, '') +
      '<p class="rc-spot"><b>見どころ・名物</b>　' + esc(r.spot) + '</p>' +
      '<p class="rc-note" id="audioNote" aria-live="polite"></p>';
    card.classList.remove('rc-anim');
    void card.offsetWidth;
    card.classList.add('rc-anim');
    Array.prototype.forEach.call(card.querySelectorAll('.phrase-btn'), function (b) {
      b.addEventListener('click', function () { speak(b.getAttribute('data-speak')); });
    });
    if (focusCard && window.innerWidth <= 640) {
      var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
    }
  }

  markers.concat(chips).forEach(function (b) {
    b.addEventListener('click', function () { select(b.getAttribute('data-region'), true); });
  });

  select('seoul', false);
})();
