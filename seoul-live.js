/* ソウルの今ライブ表示: Asia/Seoul の時刻（毎秒）と Open-Meteo の天気（キー不要・CORS対応）。
   天気取得に失敗しても時刻表示は続け、画面を壊さない。 */
(function () {
  "use strict";
  var root = document.getElementById("seoulLive");
  if (!root) return;

  var WEEKDAYS = ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"];
  var HOUR_WORDS = ["열두", "한", "두", "세", "네", "다섯", "여섯", "일곱", "여덟", "아홉", "열", "열한"];
  var SINO = ["", "일", "이", "삼", "사", "오", "육", "칠", "팔", "구"];

  /* 気温（整数℃）→ 韓国語の読み。例: -2 → 영하 이, 0 → 영, 23 → 이십삼 */
  function tempWord(t) {
    var n = Math.round(t);
    if (n === 0) return "영";
    var a = Math.abs(n), s = "";
    var tens = Math.floor(a / 10), ones = a % 10;
    if (tens > 0) s += (tens > 1 ? SINO[tens] : "") + "십";
    s += SINO[ones];
    return (n < 0 ? "영하 " : "") + s;
  }

  function minuteWord(m) {
    if (m === 0) return "";
    var tens = Math.floor(m / 10), ones = m % 10, s = "";
    if (tens > 0) s += (tens > 1 ? SINO[tens] : "") + "십";
    s += SINO[ones];
    return s + " 분";
  }

  /* WMO天気コード → 韓国語表現・読み・日本語・アイコン種別 */
  var WEATHER = [
    { codes: [0], ko: "맑아요", kana: "マルガヨ", ja: "晴れています", icon: "sun" },
    { codes: [1, 2], ko: "대체로 맑아요", kana: "テチェロ マルガヨ", ja: "おおむね晴れています", icon: "suncloud" },
    { codes: [3], ko: "흐려요", kana: "フリョヨ", ja: "曇っています", icon: "cloud" },
    { codes: [45, 48], ko: "안개가 꼈어요", kana: "アンゲガ ッキョッソヨ", ja: "霧が出ています", icon: "fog" },
    { codes: [51, 53, 55, 56, 57], ko: "이슬비가 내려요", kana: "イスルビガ ネリョヨ", ja: "霧雨が降っています", icon: "rain" },
    { codes: [61, 63, 65, 66, 67], ko: "비가 내려요", kana: "ピガ ネリョヨ", ja: "雨が降っています", icon: "rain" },
    { codes: [71, 73, 75, 77, 85, 86], ko: "눈이 내려요", kana: "ヌニ ネリョヨ", ja: "雪が降っています", icon: "snow" },
    { codes: [80, 81, 82], ko: "소나기가 내려요", kana: "ソナギガ ネリョヨ", ja: "にわか雨が降っています", icon: "rain" },
    { codes: [95, 96, 99], ko: "천둥이 쳐요", kana: "チョンドゥンイ チョヨ", ja: "雷が鳴っています", icon: "thunder" }
  ];

  function weatherInfo(code) {
    for (var i = 0; i < WEATHER.length; i++) {
      if (WEATHER[i].codes.indexOf(code) !== -1) return WEATHER[i];
    }
    return null;
  }

  var ICONS = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a7 7 0 0 0 9.5 9.5Z"/>',
    suncloud: '<circle cx="8" cy="8" r="3"/><path d="M8 2v1.5M2 8h1.5M3.8 3.8l1 1M12.2 3.8l-1 1"/><path d="M10 21h8.5a3.5 3.5 0 0 0 .6-6.95A5 5 0 0 0 9.6 15 3.2 3.2 0 0 0 10 21Z"/>',
    cloud: '<path d="M6.5 19h11a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.6 12 3.6 3.6 0 0 0 6.5 19Z"/>',
    fog: '<path d="M6.5 15h11a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.6 8 3.6 3.6 0 0 0 6.5 15Z"/><path d="M5 18.5h14M7 21.5h10"/>',
    rain: '<path d="M6.5 15h11a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.6 8 3.6 3.6 0 0 0 6.5 15Z"/><path d="M8.5 18l-1 2.5M12.5 18l-1 2.5M16.5 18l-1 2.5"/>',
    snow: '<path d="M6.5 15h11a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.6 8 3.6 3.6 0 0 0 6.5 15Z"/><path d="M8.5 18.2h.01M12.5 19.4h.01M16.5 18.2h.01M10.5 21h.01M14.5 21h.01"/>',
    thunder: '<path d="M6.5 15h11a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.6 8 3.6 3.6 0 0 0 6.5 15Z"/><path d="M12.5 15.5 10 19h3l-2 3.5"/>'
  };

  function iconSvg(name) {
    return '<svg class="sl-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (ICONS[name] || ICONS.cloud) + "</svg>";
  }

  root.innerHTML =
    '<div class="sl-head"><span class="sl-dot" aria-hidden="true"></span>' +
    '<span class="sl-title" lang="ko">서울의 지금</span><span class="sl-title-ja">ソウルの今</span></div>' +
    '<div class="sl-main">' +
    '<div class="sl-clock"><span class="sl-ampm" lang="ko"></span> <span class="sl-time"></span><span class="sl-sec"></span></div>' +
    '<div class="sl-meta"><span class="sl-date" lang="ko"></span>' +
    '<span class="sl-weather" hidden></span></div>' +
    "</div>" +
    '<button type="button" class="sl-note sl-speak" aria-label="韓国語の文を読み上げる">' +
    '<svg class="sl-speak-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>' +
    '<span class="sl-note-text" lang="ko"></span>' +
    '<span class="sl-speak-hint">タップで聞く</span></button>';

  var ampmEl = root.querySelector(".sl-ampm");
  var timeEl = root.querySelector(".sl-time");
  var secEl = root.querySelector(".sl-sec");
  var dateEl = root.querySelector(".sl-date");
  var weatherEl = root.querySelector(".sl-weather");
  var noteEl = root.querySelector(".sl-note");
  var noteTextEl = root.querySelector(".sl-note-text");
  var hintEl = root.querySelector(".sl-speak-hint");

  var fmt = null;
  try {
    fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Seoul", hourCycle: "h12",
      year: "numeric", month: "numeric", day: "numeric",
      hour: "numeric", minute: "2-digit", second: "2-digit", weekday: "short"
    });
  } catch (e) { fmt = null; }

  var WEEKDAY_INDEX = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  var lastMinuteKey = "";
  var timeSentence = "";
  var weatherSentence = "";

  /* 学習文は「時刻＋天気＋気温」をまとめて出す（天気未取得時は時刻だけ）。
     タップ読み上げでも時・分の読み方を毎回練習できる。 */
  function renderNote() {
    noteTextEl.textContent = timeSentence && weatherSentence
      ? timeSentence + " " + weatherSentence
      : timeSentence || weatherSentence;
  }

  function seoulParts(now) {
    if (fmt) {
      var parts = {}, list = fmt.formatToParts(now);
      for (var i = 0; i < list.length; i++) parts[list[i].type] = list[i].value;
      return {
        month: parseInt(parts.month, 10), day: parseInt(parts.day, 10),
        hour: parseInt(parts.hour, 10), minute: parseInt(parts.minute, 10),
        second: parseInt(parts.second, 10),
        weekday: WEEKDAY_INDEX[parts.weekday],
        ampm: parts.dayPeriod === "AM" ? "오전" : "오후"
      };
    }
    /* Intl の timeZone 非対応環境向け: UTC+9 固定で計算（韓国は夏時間なし） */
    var d = new Date(now.getTime() + (now.getTimezoneOffset() + 540) * 60000);
    var h = d.getHours();
    return {
      month: d.getMonth() + 1, day: d.getDate(),
      hour: h % 12 === 0 ? 12 : h % 12, minute: d.getMinutes(), second: d.getSeconds(),
      weekday: d.getDay(), ampm: h < 12 ? "오전" : "오후"
    };
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function renderClock() {
    var p = seoulParts(new Date());
    ampmEl.textContent = p.ampm;
    timeEl.textContent = p.hour + ":" + pad(p.minute);
    secEl.textContent = ":" + pad(p.second);
    var key = p.month + "/" + p.day + " " + p.ampm + p.hour + ":" + p.minute;
    if (key !== lastMinuteKey) {
      lastMinuteKey = key;
      dateEl.textContent = p.month + "월 " + p.day + "일 " + WEEKDAYS[p.weekday];
      var mw = minuteWord(p.minute);
      /* 분 は子音終わりなので 이에요、시 は母音終わりなので 예요 */
      timeSentence = "서울은 지금 " + p.ampm + " " + HOUR_WORDS[p.hour % 12] + " 시" +
        (mw ? " " + mw + "이에요." : "예요.");
      renderNote();
    }
  }

  function renderWeather(data) {
    try {
      var cur = data && data.current;
      if (!cur || typeof cur.temperature_2m !== "number") return;
      var info = weatherInfo(cur.weather_code);
      if (!info) return;
      var icon = info.icon;
      if (icon === "sun" && cur.is_day === 0) icon = "moon";
      var temp = Math.round(cur.temperature_2m * 10) / 10;
      weatherEl.innerHTML = iconSvg(icon) +
        '<span class="sl-temp">' + temp + "°C</span>" +
        '<span class="sl-wko" lang="ko">' + info.ko + "</span>" +
        '<span class="sl-wkana">' + info.kana + "・" + info.ja + "</span>";
      weatherEl.hidden = false;
      weatherSentence = info.ko + ". 기온은 " + tempWord(temp) + " 도예요.";
      renderNote();
    } catch (e) { /* 天気表示の失敗は無視して時刻だけ続ける */ }
  }

  function fetchWeather() {
    if (!window.fetch) return;
    var url = "https://api.open-meteo.com/v1/forecast?latitude=37.5665&longitude=126.9780" +
      "&current=temperature_2m,weather_code,is_day&timezone=Asia%2FSeoul";
    window.fetch(url).then(function (res) {
      if (!res.ok) throw new Error("weather " + res.status);
      return res.json();
    }).then(renderWeather).catch(function () { /* オフライン等は時刻のみ表示 */ });
  }

  /* 学習文をタップで読み上げる（聞き取り練習）。
     音声オフ（audio-toggle.js）の間は鳴らさず、その旨をヒントに出す。 */
  var hintTimer = null;
  function flashHint(message) {
    hintEl.textContent = message;
    if (hintTimer) clearTimeout(hintTimer);
    hintTimer = setTimeout(function () { hintEl.textContent = "タップで聞く"; }, 1800);
  }
  function speakNote() {
    var text = noteTextEl.textContent.trim();
    if (!text) return;
    if (!("speechSynthesis" in window)) { flashHint("この端末は読み上げ非対応"); return; }
    if (window.TopikAudio && !window.TopikAudio.isOn()) { flashHint("音声オフ中です"); return; }
    try {
      window.speechSynthesis.cancel();
      var utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "ko-KR";
      utterance.rate = 0.9;
      var voices = window.speechSynthesis.getVoices() || [];
      for (var i = 0; i < voices.length; i++) {
        if (voices[i].lang && voices[i].lang.toLowerCase().indexOf("ko") === 0) {
          utterance.voice = voices[i];
          break;
        }
      }
      window.speechSynthesis.speak(utterance);
    } catch (e) { flashHint("読み上げできませんでした"); }
  }
  noteEl.addEventListener("click", speakNote);

  /* タブが非表示の間は毎秒の時計更新と天気取得を止めて電池・通信を節約し、
     戻ってきたら即座に現在時刻へ合わせ、天気も古ければ取り直す。 */
  var clockTimer = null;
  var weatherTimer = null;
  var lastWeatherAt = 0;
  var WEATHER_INTERVAL = 30 * 60 * 1000;
  var fetchWeatherBase = fetchWeather;
  fetchWeather = function () {
    lastWeatherAt = Date.now();
    fetchWeatherBase();
  };
  function startTimers() {
    if (clockTimer !== null) return;
    renderClock();
    clockTimer = setInterval(renderClock, 1000);
    if (Date.now() - lastWeatherAt >= WEATHER_INTERVAL) {
      /* 初回表示を優先し、天気取得はアイドル時に回す（時計は即時表示） */
      if (window.requestIdleCallback) requestIdleCallback(fetchWeather, { timeout: 3000 });
      else setTimeout(fetchWeather, 1200);
    }
    weatherTimer = setInterval(fetchWeather, WEATHER_INTERVAL);
  }
  function stopTimers() {
    if (clockTimer !== null) { clearInterval(clockTimer); clockTimer = null; }
    if (weatherTimer !== null) { clearInterval(weatherTimer); weatherTimer = null; }
  }
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stopTimers(); else startTimers();
  });

  root.hidden = false;
  startTimers();
})();
