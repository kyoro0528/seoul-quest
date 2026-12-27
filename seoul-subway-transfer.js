(() => {
  const phrases = [
    { ko: "명동역으로 가려면 어디서 갈아타요?", reading: "ミョンドンヨグロ カリョミョン オディソ カラタヨ", ja: "明洞駅へ行くにはどこで乗り換えますか" },
    { ko: "이 열차 명동역에 서요?", reading: "イ ヨルチャ ミョンドンヨゲ ソヨ", ja: "この列車は明洞駅に停まりますか" },
    { ko: "급행이에요, 일반이에요?", reading: "クペンイェヨ、イルバニェヨ", ja: "急行ですか、一般（各駅停車）ですか" },
    { ko: "반대 방향으로 탔어요.", reading: "パンデ パンヒャンウロ タッソヨ", ja: "反対方向に乗ってしまいました" },
    { ko: "개찰구를 잘못 나왔어요.", reading: "ケチャルグル チャルモッ ナワッソヨ", ja: "改札を間違えて出てしまいました" },
    { ko: "막차가 몇 시예요?", reading: "マクチャガ ミョッ シイェヨ", ja: "終電は何時ですか" },
    { ko: "몇 번 출구로 나가요?", reading: "ミョッ ポン チュルグロ ナガヨ", ja: "何番出口から出ますか" },
    { ko: "갈아타는 곳이 어디예요?", reading: "カラタヌン ゴシ オディイェヨ", ja: "乗り換え口はどこですか" }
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
