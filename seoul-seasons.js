(() => {
  // Highlight the current season (all seasons stay readable without JS).
  try {
    const m = new Date().getMonth() + 1;
    const season = m >= 3 && m <= 5 ? "spring" : m >= 6 && m <= 8 ? "summer" : m >= 9 && m <= 11 ? "autumn" : "winter";
    const sec = document.querySelector('.season[data-season="' + season + '"]');
    if (sec) {
      const badge = sec.querySelector(".now-badge");
      if (badge) badge.hidden = false;
    }
  } catch (e) {}
  const phrases = [
    { ko: "오늘 날씨가 어때요?", reading: "オヌル ナルシガ オッテヨ", ja: "今日の天気はどうですか" },
    { ko: "벚꽃이 피었어요?", reading: "ポッコチ ピオッソヨ", ja: "桜は咲きましたか" },
    { ko: "너무 추워요.", reading: "ノム チュウォヨ", ja: "とても寒いです" },
    { ko: "너무 더워요.", reading: "ノム トウォヨ", ja: "とても暑いです" },
    { ko: "비가 와요. 우산 있어요?", reading: "ピガ ワヨ ウサン イッソヨ", ja: "雨が降っています。傘はありますか" },
    { ko: "단풍이 예뻐요.", reading: "タンプンイ イェッポヨ", ja: "紅葉がきれいです" },
    { ko: "눈이 와요.", reading: "ヌニ ワヨ", ja: "雪が降っています" },
    { ko: "따뜻한 거 주세요.", reading: "ッタットゥタン ゴ ジュセヨ", ja: "温かいものをください" }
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
