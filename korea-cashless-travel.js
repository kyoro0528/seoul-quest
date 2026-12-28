(() => {
  const phrases = [
    { ko: "카드 돼요?", reading: "カドゥ デヨ", ja: "カード使えますか" },
    { ko: "현금만 돼요?", reading: "ヒョングムマン デヨ", ja: "現金だけですか" },
    { ko: "카드로 낼게요.", reading: "カドゥロ ネルケヨ", ja: "カードで払います" },
    { ko: "현금으로 낼게요.", reading: "ヒョングムロ ネルケヨ", ja: "現金で払います" },
    { ko: "얼마예요?", reading: "オルマイェヨ", ja: "いくらですか" },
    { ko: "충전해 주세요.", reading: "チュンジョネ ジュセヨ", ja: "チャージしてください" },
    { ko: "영수증 주세요.", reading: "ヨンスジュン ジュセヨ", ja: "レシートをください" },
    { ko: "거스름돈 주세요.", reading: "コスルムトン ジュセヨ", ja: "お釣りをください" }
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
