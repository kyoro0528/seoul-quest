(() => {
  const phrases = [
    { ko: "이거 얼마예요?", reading: "イゴ オルマイェヨ", ja: "これはいくらですか？" },
    { ko: "택스리펀드 해 주세요.", reading: "テクスリポンドゥ ヘ ジュセヨ", ja: "タックスリファンドをお願いします（パスポート原本を出して）" },
    { ko: "다른 색 있어요?", reading: "タルン セク イッソヨ", ja: "他の色はありますか？" },
    { ko: "다른 사이즈 있어요?", reading: "タルン サイズ イッソヨ", ja: "他のサイズはありますか？" },
    { ko: "입어 봐도 돼요?", reading: "イボ バド トェヨ", ja: "試着してもいいですか？" },
    { ko: "테스터 써 봐도 돼요?", reading: "テストゥ ソ バド トェヨ", ja: "テスターを試してもいいですか？" },
    { ko: "건성 피부예요. 추천해 주세요.", reading: "コンソン ピブイェヨ。チュチョネ ジュセヨ", ja: "乾燥肌です。おすすめを教えてください（脂性肌は 지성、敏感肌は 민감성）" },
    { ko: "카드 돼요?", reading: "カードゥ トェヨ", ja: "カードは使えますか？" },
    { ko: "현금만 돼요?", reading: "ヒョングンマン トェヨ", ja: "現金だけですか？" },
    { ko: "조금 깎아 주세요.", reading: "チョグム カッカ ジュセヨ", ja: "少し安くしてください（市場で、笑顔で）" },
    { ko: "봉투 주세요.", reading: "ポントゥ ジュセヨ", ja: "袋をください（有料のことが多いです）" },
    { ko: "교환이나 환불 돼요?", reading: "キョファニナ ファンブル トェヨ", ja: "交換や返品はできますか？" }
  ];
  const status = document.getElementById("speechStatus");
  document.querySelectorAll(".phrase-list[data-phrases]").forEach((list) => {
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
