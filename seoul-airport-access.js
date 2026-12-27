(() => {
  const phrases = [
    { ko: "서울역으로 가는 직통열차 표 주세요.", reading: "ソウルヨグロ ガヌン チクトンヨルチャ ピョ ジュセヨ", ja: "ソウル駅行きの直通列車の切符をください" },
    { ko: "명동으로 가는 버스는 어디에서 타요?", reading: "ミョンドンウロ ガヌン ボスヌン オディエソ タヨ", ja: "明洞行きのバスはどこで乗りますか" },
    { ko: "교통카드 충전해 주세요.", reading: "キョトンカドゥ チュンジョネ ジュセヨ", ja: "交通カードにチャージしてください" },
    { ko: "이 호텔까지 가 주세요.", reading: "イ ホテルカジ カ ジュセヨ", ja: "このホテルまで行ってください（住所を見せながら）" },
    { ko: "미터기를 켜 주세요.", reading: "ミトギルル キョ ジュセヨ", ja: "メーターを入れてください" },
    { ko: "얼마예요?", reading: "オルマエヨ", ja: "いくらですか" },
    { ko: "영수증 주세요.", reading: "ヨンスジュン ジュセヨ", ja: "領収書をください" },
    { ko: "짐 찾는 곳은 어디예요?", reading: "チム チャンヌン ゴスン オディエヨ", ja: "手荷物受取所はどこですか" }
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
