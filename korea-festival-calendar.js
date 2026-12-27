(() => {
  // Highlight the current month (static page still shows all 12 months).
  try {
    const m = new Date().getMonth() + 1;
    const block = document.getElementById("month-" + m);
    if (block) {
      block.classList.add("is-now");
      const h = block.querySelector("h2");
      if (h) {
        const badge = document.createElement("span");
        badge.className = "now-badge";
        badge.textContent = "今の月です";
        h.appendChild(badge);
      }
    }
    const nav = document.querySelector('.month-nav a[href="#month-' + m + '"]');
    if (nav) nav.classList.add("is-now");
  } catch (e) {}

  const phrases = [
    { ko: "축제가 몇 시에 시작해요?", reading: "チュクチェガ ミョッ シエ シジャケヨ", ja: "祭りは何時に始まりますか" },
    { ko: "불꽃놀이는 어디서 봐요?", reading: "プルコンノリヌン オディソ パヨ", ja: "花火はどこで見られますか" },
    { ko: "표는 어디서 사요?", reading: "ピョヌン オディソ サヨ", ja: "チケットはどこで買えますか" },
    { ko: "예약해야 해요?", reading: "イェヤケヤ ヘヨ", ja: "予約が必要ですか" },
    { ko: "사람이 너무 많아요.", reading: "サラミ ノム マナヨ", ja: "人が多すぎます（混んでいます）" },
    { ko: "사진 찍어도 돼요?", reading: "サジン チゴド トェヨ", ja: "写真を撮ってもいいですか" },
    { ko: "새해 복 많이 받으세요.", reading: "セヘ ボン マニ パドゥセヨ", ja: "あけましておめでとうございます（ソルラルの挨拶）" },
    { ko: "즐거운 추석 보내세요.", reading: "チュルゴウン チュソク ポネセヨ", ja: "よい秋夕をお過ごしください" }
  ];
  const list = document.getElementById("phraseList");
  const status = document.getElementById("speechStatus");
  if (!list) return;
  phrases.forEach((p) => {
    const card = document.createElement("article");
    card.className = "phrase-card";
    const top = document.createElement("div");
    top.className = "phrase-top";
    const ko = document.createElement("p");
    ko.lang = "ko";
    ko.textContent = p.ko;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "phrase-audio";
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:1.05em;height:1.05em;vertical-align:-.18em;flex:none"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 9c1.2 1.6 1.2 4.4 0 6M18.5 6.5c2.4 3.2 2.4 7.8 0 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg> 聞く';
    btn.setAttribute("aria-label", "韓国語を聞く：" + p.ja);
    btn.addEventListener("click", () => speak(p.ko));
    top.append(ko, btn);
    const reading = document.createElement("p");
    reading.className = "phrase-reading";
    reading.textContent = p.reading;
    const ja = document.createElement("p");
    ja.className = "phrase-translation";
    ja.textContent = p.ja;
    card.append(top, reading, ja);
    list.append(card);
  });
  function speak(text) {
    try {
      if (localStorage.getItem("topikAudioOn") === "off") {
        if (status) status.textContent = "音声がオフになっています。画面右下の音声ボタンでオンにすると聞けます。";
        return;
      }
    } catch (e) {}
    if (!("speechSynthesis" in window)) {
      if (status) status.textContent = "この端末では音声再生に対応していません。韓国語を見せて伝えてください。";
      return;
    }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ko-KR";
    u.rate = 0.9;
    speechSynthesis.speak(u);
    if (status) status.textContent = "";
  }
})();
