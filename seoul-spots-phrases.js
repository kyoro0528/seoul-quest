(() => {
  const phrasesBySpot = {
    gyeongbokgung: [
      { ko: "입장권 한 장 주세요.", reading: "イッチャンクォン ハン チャン ジュセヨ", ja: "入場券を1枚ください" },
      { ko: "한복 입으면 무료예요?", reading: "ハンボク イブミョン ムリョイェヨ", ja: "韓服を着ると無料ですか？" },
      { ko: "수문장 교대식은 몇 시예요?", reading: "スムンジャン キョデシグン ミョッシイェヨ", ja: "守門将交代式は何時ですか？" },
      { ko: "사진 찍어도 돼요?", reading: "サジン チゴド トェヨ", ja: "写真を撮ってもいいですか？" }
    ],
    bukchon: [
      { ko: "조용히 할게요.", reading: "チョヨンヒ ハルケヨ", ja: "静かにします（住民の方への一言に）" },
      { ko: "북촌 전망대는 어디예요?", reading: "プッチョン チョンマンデヌン オディイェヨ", ja: "北村の展望台はどこですか？" },
      { ko: "한옥마을은 이쪽이에요?", reading: "ハノンマウルン イチョギイェヨ", ja: "韓屋村はこちらの方向ですか？" }
    ],
    myeongdong: [
      { ko: "이거 얼마예요?", reading: "イゴ オルマイェヨ", ja: "これはいくらですか？" },
      { ko: "카드 돼요?", reading: "カード トェヨ", ja: "カードは使えますか？" },
      { ko: "면세 돼요?", reading: "ミョンセ トェヨ", ja: "免税（タックスリファンド）はできますか？" },
      { ko: "다른 색 있어요?", reading: "タルン セク イッソヨ", ja: "他の色はありますか？" }
    ],
    hongdae: [
      { ko: "버스킹은 몇 시에 해요?", reading: "ボスキヌン ミョッシエ ヘヨ", ja: "バスキングは何時にやりますか？" },
      { ko: "이 근처에 카페 많아요?", reading: "イ クンチョエ カペ マナヨ", ja: "この近くにカフェは多いですか？" },
      { ko: "사진 같이 찍어도 돼요?", reading: "サジン カッチ チゴド トェヨ", ja: "一緒に写真を撮ってもいいですか？" }
    ],
    seongsu: [
      { ko: "웨이팅 있어요?", reading: "ウェイティン イッソヨ", ja: "順番待ち（ウェイティング）はありますか？" },
      { ko: "자리 있어요?", reading: "チャリ イッソヨ", ja: "席はありますか？" },
      { ko: "추천 메뉴 뭐예요?", reading: "チュチョン メニュ ムォイェヨ", ja: "おすすめメニューは何ですか？" }
    ],
    dongdaemun: [
      { ko: "몇 시까지 열어요?", reading: "ミョッシッカジ ヨロヨ", ja: "何時まで開いていますか？" },
      { ko: "도매예요, 소매예요?", reading: "トメイェヨ ソメイェヨ", ja: "卸売ですか、小売ですか？" },
      { ko: "이거 입어 봐도 돼요?", reading: "イゴ イボ バド トェヨ", ja: "これを試着してもいいですか？" }
    ],
    itaewon: [
      { ko: "영어 메뉴 있어요?", reading: "ヨンオ メニュ イッソヨ", ja: "英語のメニューはありますか？" },
      { ko: "예약했어요.", reading: "イェヤケッソヨ", ja: "予約しています" },
      { ko: "이 근처 맛집 추천해 주세요.", reading: "イ クンチョ マッチプ チュチョネ ジュセヨ", ja: "この近くのおいしい店を教えてください" }
    ],
    yeouido: [
      { ko: "한강공원은 어디예요?", reading: "ハンガンコンウォヌン オディイェヨ", ja: "漢江公園はどこですか？" },
      { ko: "돗자리 빌릴 수 있어요?", reading: "トッチャリ ビルリル ス イッソヨ", ja: "レジャーシートを借りられますか？" },
      { ko: "치킨 배달 돼요?", reading: "チキン ペダル トェヨ", ja: "チキンの配達はできますか？" }
    ],
    lotte: [
      { ko: "전망대 표 한 장 주세요.", reading: "チョンマンデ ピョ ハン チャン ジュセヨ", ja: "展望台のチケットを1枚ください" },
      { ko: "몇 층까지 올라가요?", reading: "ミョッ チュンッカジ オルラガヨ", ja: "何階まで上がりますか？" },
      { ko: "야경이 예뻐요.", reading: "ヤギョンイ イェッポヨ", ja: "夜景がきれいです" }
    ],
    gwangjang: [
      { ko: "이거 하나 주세요.", reading: "イゴ ハナ ジュセヨ", ja: "これを1つください（指さして）" },
      { ko: "얼마예요?", reading: "オルマイェヨ", ja: "いくらですか？" },
      { ko: "현금만 돼요?", reading: "ヒョングンマン トェヨ", ja: "現金だけですか？" },
      { ko: "맛있어요!", reading: "マシッソヨ", ja: "美味しいです！" }
    ]
  };
  const status = document.getElementById("speechStatus");
  document.querySelectorAll(".phrase-list[data-spot]").forEach((list) => {
    const phrases = phrasesBySpot[list.dataset.spot] || [];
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
