(() => {
  const phrases = [
    { ko: "거시기", reading: "コシギ", ja: "あれ・それ（全州の方言。言葉に詰まったときの「あの〜」にも使われます）" },
    { ko: "불국사 어떻게 가요?", reading: "プルグクサ オットケ カヨ", ja: "仏国寺へはどう行きますか" },
    { ko: "경주역 가는 버스 어디서 타요?", reading: "キョンジュヨク カヌン ボス オディソ タヨ", ja: "慶州駅行きのバスはどこで乗りますか" },
    { ko: "전주비빔밥 2인분 주세요.", reading: "チョンジュビビンバプ イインブン ジュセヨ", ja: "全州ビビンバを2人分ください" },
    { ko: "안 맵게 해 주세요.", reading: "アン メッケ ヘ ジュセヨ", ja: "辛くしないでください" },
    { ko: "한복 빌릴 수 있어요?", reading: "ハンボク ビルリル ス イッソヨ", ja: "韓服を借りられますか" },
    { ko: "사진 찍어 주세요.", reading: "サジン ッチゴ ジュセヨ", ja: "写真を撮ってください" },
    { ko: "이거 얼마예요?", reading: "イゴ オルマエヨ", ja: "これはいくらですか" }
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
