(() => {
  const phrases = [
    { ko: "카드로 결제할 수 있어요?", reading: "カドゥロ キョルジェハル ス イッソヨ", ja: "カードで払えますか" },
    { ko: "현금으로 낼게요.", reading: "ヒョングムロ ネルケヨ", ja: "現金で払います" },
    { ko: "택스리펀드 되나요?", reading: "テクスリポンドゥ テナヨ", ja: "タックスリファンド（免税）はできますか" },
    { ko: "여권 여기 있어요.", reading: "ヨックォン ヨギ イッソヨ", ja: "パスポートはこちらです" },
    { ko: "화장실은 어디예요?", reading: "ファジャンシルン オディエヨ", ja: "トイレはどこですか" },
    { ko: "와이파이 비밀번호가 뭐예요?", reading: "ワイパイ ピミルボノガ ムォエヨ", ja: "Wi-Fiのパスワードは何ですか" },
    { ko: "도와주세요.", reading: "トワジュセヨ", ja: "助けてください" },
    { ko: "일본어로 말할 수 있는 사람이 있어요?", reading: "イルボノロ マラル ス インヌン サラミ イッソヨ", ja: "日本語が話せる人はいますか" }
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
