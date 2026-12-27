(() => {
  const phrases = [
    { ko: "이거 하나 주세요.", reading: "イゴ ハナ ジュセヨ", ja: "これを1つください（メニューを指さして）" },
    { ko: "안 맵게 해 주세요.", reading: "アン メッケ ヘ ジュセヨ", ja: "辛くしないでください" },
    { ko: "덜 맵게 해 주세요.", reading: "トル メッケ ヘ ジュセヨ", ja: "辛さ控えめにしてください" },
    { ko: "반찬 더 주세요.", reading: "パンチャン ト ジュセヨ", ja: "おかず（パンチャン）をもう少しください" },
    { ko: "물 주세요.", reading: "ムル ジュセヨ", ja: "お水をください" },
    { ko: "땅콩 알레르기가 있어요.", reading: "ッタンコン アルレルギガ イッソヨ", ja: "ピーナッツアレルギーがあります（食材名を入れ替えて）" },
    { ko: "포장해 주세요.", reading: "ポジャンヘ ジュセヨ", ja: "持ち帰りにしてください" },
    { ko: "계산해 주세요.", reading: "ケサネ ジュセヨ", ja: "お会計をお願いします" },
    { ko: "맛있어요!", reading: "マシッソヨ", ja: "美味しいです！（店員さんへの一言に）" }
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
