/* Seoul subway schematic map (major stations only). Data verified 2026-12-23 against Seoul Metro line colours/order. */
(() => {
  'use strict';
  const DATA = {"stations":{"incheon-airport":["仁川国際空港","인천국제공항","インチョンクッチェゴンハン",80,285,"空港鉄道でソウル駅・弘大入口へ。直通・一般列車あり。",0,-14,"middle"],"gimpo-airport":["金浦空港","김포공항","キンポゴンハン",215,350,"5・9号線と空港鉄道。市内へは9号線急行が速い。",0,-14,"middle"],"banghwa":["傍花","방화","パンファ",125,330,"5号線の西の終点。",0,22,"middle"],"gaehwa":["開花","개화","ケファ",110,255,"9号線の西の終点。",0,-12,"middle"],"gayang":["加陽","가양","カヤン",255,385,"5・9号線の乗換駅。",-6,20,"end"],"yeomchang":["塩倉","염창","ヨムチャン",285,425,"9号線。漢江沿いの街。",-8,4,"end"],"mokdong":["木洞","목동","モクトン",265,475,"5号線。",-8,4,"end"],"dmc":["デジタルメディアシティ","디지털미디어시티","デジタルメディアシティ",295,245,"6号線・空港鉄道・京義中央線の乗換駅。",0,-14,"middle"],"worldcup":["ワールドカップ競技場","월드컵경기장","ワールドカップキョンギジャン",280,320,"6号線。ソウルワールドカップ競技場の最寄り。",-8,4,"end"],"mangwon":["望遠","망원","マンウォン",300,365,"6号線。望遠市場が近い。",-8,4,"end"],"hongdae":["弘大入口","홍대입구","ホンデイプク",335,330,"2号線・空港鉄道・京義中央線。弘大の中心。",0,-14,"middle"],"hapjeong":["合井","합정","ハプチョン",325,390,"2・6号線の乗換駅。弘大・望遠方面へ。",-8,4,"end"],"sinchon":["新村","신촌","シンチョン",390,330,"2号線。延世大学の街。",0,-13,"middle"],"dangsan":["堂山","당산","タンサン",335,455,"2・9号線の乗換駅。",-8,4,"end"],"yeouido":["汝矣島","여의도","ヨイド",425,475,"5・9号線。漢江公園・国会議事堂。",0,22,"middle"],"yeongdeungpo-gu":["永登浦区庁","영등포구청","ヨンドンポグチョン",360,515,"2・5号線の乗換駅。",-8,16,"end"],"sindorim":["新道林","신도림","シンドリム",300,565,"1・2号線の乗換駅。混雑しやすい。",-8,4,"end"],"guro":["九老","구로","クロ",270,625,"1号線。仁川方面と水原方面の分岐。",-8,4,"end"],"guro-digital":["九老デジタル団地","구로디지털단지","クロデジタルタンジ",335,645,"2号線。",0,22,"middle"],"daerim":["大林","대림","テリム",345,605,"2・7号線の乗換駅。",-8,-8,"end"],"gasan-digital":["加山デジタル団地","가산디지털단지","カサンデジタルタンジ",365,705,"1・7号線の乗換駅。アウトレット街。",0,22,"middle"],"onsu":["温水","온수","オンス",185,685,"1・7号線の乗換駅。",0,22,"middle"],"geumcheon-gu":["衿川区庁","금천구청","クムチョングチョン",385,760,"1号線。水原方面。",0,22,"middle"],"gupabal":["旧把撥","구파발","クパバル",435,105,"3号線。北漢山方面の入口。",0,-13,"middle"],"yeonsinnae":["延新内","연신내","ヨンシンネ",405,155,"3・6号線の乗換駅。",-8,4,"end"],"bulgwang":["仏光","불광","プルグァン",420,195,"3・6号線の乗換駅。",-8,4,"end"],"gyeongbokgung":["景福宮","경복궁","キョンボックン",540,245,"3号線。景福宮の最寄り。",-8,-6,"end"],"anguk":["安国","안국","アングク",600,250,"3号線。北村韓屋村・仁寺洞へ。",0,-13,"middle"],"gwanghwamun":["光化門","광화문","クァンファムン",560,290,"5号線。光化門広場・景福宮へ。",-8,4,"end"],"city-hall":["市庁","시청","シチョン",550,330,"1・2号線。徳寿宮・ソウル広場。",-8,-8,"end"],"jonggak":["鍾閣","종각","チョンガク",590,312,"1号線。",0,-13,"middle"],"jongno3":["鍾路3街","종로3가","チョンノサムガ",635,300,"1・3・5号線の乗換駅。益善洞・仁寺洞へ。",0,-14,"middle"],"jongno5":["鍾路5街","종로5가","チョンノオガ",675,300,"1号線。広蔵市場へ。",0,-13,"middle"],"dongdaemun":["東大門","동대문","トンデムン",705,300,"1・4号線。東大門市場・興仁之門。",0,-13,"middle"],"hyehwa":["恵化","혜화","ヘファ",655,230,"4号線。大学路・マロニエ公園。",8,4,"start"],"seoul-station":["ソウル駅","서울역","ソウルリョク",515,365,"1・4号線・空港鉄道・KTXのターミナル。",-8,18,"end"],"hoehyeon":["会賢","회현","フェヒョン",555,405,"4号線。南大門市場の最寄り。",-8,14,"end"],"myeongdong":["明洞","명동","ミョンドン",600,390,"4号線。明洞の中心。",8,14,"start"],"chungmuro":["忠武路","충무로","チュンムロ",640,388,"3・4号線の乗換駅。",8,-6,"start"],"euljiro3":["乙支路3街","을지로3가","ウルチロサムガ",625,345,"2・3号線の乗換駅。",-8,4,"end"],"euljiro4":["乙支路4街","을지로4가","ウルチロサガ",665,345,"2・5号線の乗換駅。",0,22,"middle"],"ddp":["東大門歴史文化公園","동대문역사문화공원","トンデムンヨッサムンファゴンウォン",700,348,"2・4・5号線の乗換駅。DDPの最寄り。",8,4,"start"],"sindang":["新堂","신당","シンダン",705,385,"2・6号線の乗換駅。",8,14,"start"],"dongmyo":["東廟前","동묘앞","トンミョアプ",725,295,"1・6号線の乗換駅。",8,-8,"start"],"bomun":["普門","보문","ポムン",735,238,"6号線。",8,4,"start"],"anam":["安岩","안암","アナム",765,205,"6号線。高麗大学へ。",8,4,"start"],"gongdeok":["孔徳","공덕","コンドク",450,405,"5・6号線・空港鉄道・京義中央線の乗換駅。",-8,-8,"end"],"yongsan":["龍山","용산","ヨンサン",475,440,"1号線・京義中央線。龍山駅・KTX。",-8,16,"end"],"sinyongsan":["新龍山","신용산","シンヨンサン",485,468,"4号線。",-8,16,"end"],"samgakji":["三角地","삼각지","サムガクチ",525,458,"4・6号線の乗換駅。",-8,18,"end"],"ichon":["二村","이촌","イチョン",545,505,"4号線・京義中央線。国立中央博物館へ。",-8,4,"end"],"noksapyeong":["緑莎坪","녹사평","ノクサピョン",575,452,"6号線。梨泰院の西側。",0,-13,"middle"],"itaewon":["梨泰院","이태원","イテウォン",608,458,"6号線。梨泰院の中心。",0,22,"middle"],"hangangjin":["漢江鎮","한강진","ハンガンジン",645,458,"6号線。漢南洞へ。",0,22,"middle"],"yaksu":["薬水","약수","ヤクス",685,415,"3・6号線の乗換駅。",8,4,"start"],"geumho":["金湖","금호","クモ",705,472,"3号線。",8,4,"start"],"oksu":["玉水","옥수","オクス",735,425,"3号線・京義中央線の乗換駅。",8,-6,"start"],"dongjak":["銅雀","동작","トンジャク",600,548,"4・9号線の乗換駅。",-8,4,"end"],"noryangjin":["鷺梁津","노량진","ノリャンジン",505,525,"1・9号線の乗換駅。水産市場。",-8,16,"end"],"wangsimni":["往十里","왕십리","ワンシムニ",775,335,"2・5号線・京義中央線の乗換駅。",0,-14,"middle"],"seongsu":["聖水","성수","ソンス",858,322,"2号線。カフェ街・ソウルの森方面。",0,-14,"middle"],"konkuk":["建大入口","건대입구","コンデイプク",905,365,"2・7号線の乗換駅。",8,-6,"start"],"cheongnyangni":["清凉里","청량리","チョンニャンニ",800,215,"1号線・京義中央線。KTX・ITXも。",0,-14,"middle"],"hoegi":["回基","회기","フェギ",845,195,"1号線・京義中央線の乗換駅。",8,-6,"start"],"danggogae":["堂高介","당고개","タンコゲ",905,55,"4号線の北の終点。",8,4,"start"],"nowon":["蘆原","노원","ノウォン",885,95,"4・7号線の乗換駅。",8,-6,"start"],"suyu":["水踰","수유","スユ",705,85,"4号線。",8,4,"start"],"seokgye":["石渓","석계","ソッケ",862,142,"1・6号線の乗換駅。",0,-13,"middle"],"taereung":["泰陵入口","태릉입구","テルンイプク",902,152,"6・7号線の乗換駅。",8,4,"start"],"bonghwasan":["烽火山","봉화산","ポンファサン",955,142,"6号線の東の終点。",8,4,"start"],"jangam":["長岩","장암","チャンアム",955,48,"7号線の北の終点。",8,4,"start"],"apgujeong":["狎鴎亭","압구정","アックジョン",762,502,"3号線。狎鴎亭ロデオ街へ。",-8,-6,"end"],"sinsa":["新沙","신사","シンサ",722,535,"3号線・新盆唐線。カロスキルへ。",-8,4,"end"],"express-terminal":["高速ターミナル","고속터미널","コソクトミノル",700,588,"3・7・9号線の乗換駅。高速バスターミナル。",-8,18,"end"],"sinnonhyeon":["新論峴","신논현","シンノンヒョン",762,600,"9号線・新盆唐線。江南駅の北側。",0,-14,"middle"],"gangnam":["江南","강남","カンナム",802,625,"2号線・新盆唐線。江南の中心。",8,16,"start"],"nonhyeon":["論峴","논현","ノンヒョン",762,562,"7号線。",-8,-8,"end"],"hakdong":["鶴洞","학동","ハクトン",832,558,"7号線。",8,-6,"start"],"cheongdam":["清潭","청담","チョンダム",882,500,"7号線。清潭洞へ。",8,4,"start"],"seolleung":["宣陵","선릉","ソルルン",872,612,"2号線。宣靖陵へ。",0,22,"middle"],"samseong":["三成","삼성","サムソン",922,592,"2号線。COEX・奉恩寺へ。",0,22,"middle"],"bongeunsa":["奉恩寺","봉은사","ポンウンサ",932,552,"9号線。奉恩寺・COEXへ。",8,-6,"start"],"sports-complex":["総合運動場","종합운동장","チョンハブンドンジャン",982,542,"2・9号線の乗換駅。蚕室総合運動場。",0,24,"middle"],"jamsil":["蚕室","잠실","チャムシル",1012,468,"2・8号線。ロッテワールドタワー。",8,-6,"start"],"seokchon":["石村","석촌","ソクチョン",1032,525,"8・9号線の乗換駅。石村湖へ。",8,14,"start"],"cheongho":["千戸","천호","チョノ",1062,440,"5・8号線の乗換駅。",8,-6,"start"],"amsa":["岩寺","암사","アムサ",1085,398,"8号線。",8,4,"start"],"gangdong":["江東","강동","カンドン",1095,505,"5号線。ここから2方向に分かれる。",8,4,"start"],"suseo":["水西","수서","スソ",955,705,"3号線。SRT水西駅。",8,4,"start"],"yangjae":["良才","양재","ヤンジェ",732,682,"3号線・新盆唐線の乗換駅。",-8,4,"end"],"pangyo":["板橋","판교","パンギョ",762,802,"新盆唐線。板橋テクノバレー。",8,4,"start"],"isu":["梨水","이수","イス",642,612,"4・7号線の乗換駅。",-8,16,"end"],"sadang":["舎堂","사당","サダン",592,645,"2・4号線の乗換駅。",-8,18,"end"],"seoul-nat-univ":["ソウル大入口","서울대입구","ソウルデイプク",502,662,"2号線。",0,22,"middle"],"geumjeong":["衿井","금정","クムジョン",432,762,"1・4号線の乗換駅。",-8,16,"end"]},"lines":[["1","1号線","#0052A4",["onsu","guro","sindorim","noryangjin","yongsan","seoul-station","city-hall","jonggak","jongno3","jongno5","dongdaemun","dongmyo","cheongnyangni","hoegi","seokgye"]],["1b","1号線（水原方面）","#0052A4",["guro","gasan-digital","geumcheon-gu","geumjeong"]],["2","2号線（環状線）","#00A84D",["city-hall","euljiro3","euljiro4","ddp","sindang","wangsimni","seongsu","konkuk","jamsil","sports-complex","samseong","seolleung","gangnam","sadang","seoul-nat-univ","guro-digital","daerim","sindorim","yeongdeungpo-gu","dangsan","hapjeong","hongdae","sinchon","city-hall"]],["3","3号線","#EF7C1C",["gupabal","yeonsinnae","bulgwang","gyeongbokgung","anguk","jongno3","euljiro3","chungmuro","yaksu","geumho","oksu","apgujeong","sinsa","express-terminal","yangjae","suseo"]],["4","4号線","#00A5DE",["danggogae","nowon","suyu","hyehwa","dongdaemun","ddp","chungmuro","myeongdong","hoehyeon","seoul-station","samgakji","sinyongsan","ichon","dongjak","isu","sadang","geumjeong"]],["5","5号線","#996CAC",["banghwa","gimpo-airport","gayang","mokdong","yeongdeungpo-gu","yeouido","gongdeok","gwanghwamun","jongno3","euljiro4","ddp","wangsimni","cheongho","gangdong"]],["6","6号線","#CD7C2F",["bonghwasan","taereung","seokgye","anam","bomun","dongmyo","sindang","yaksu","hangangjin","itaewon","noksapyeong","samgakji","gongdeok","hapjeong","mangwon","worldcup","dmc","bulgwang","yeonsinnae"]],["7","7号線","#747F00",["jangam","nowon","taereung","konkuk","cheongdam","hakdong","nonhyeon","express-terminal","isu","daerim","gasan-digital","onsu"]],["8","8号線","#E6186C",["amsa","cheongho","jamsil","seokchon"]],["9","9号線","#BDB092",["gaehwa","gimpo-airport","gayang","yeomchang","dangsan","yeouido","noryangjin","dongjak","express-terminal","sinnonhyeon","seolleung","bongeunsa","sports-complex","seokchon"]],["arex","空港鉄道","#0090D2",["incheon-airport","gimpo-airport","dmc","hongdae","gongdeok","seoul-station"]],["gyeongui","京義・中央線","#77C4A3",["dmc","hongdae","gongdeok","yongsan","ichon","oksu","wangsimni","cheongnyangni","hoegi"]],["sinbundang","新盆唐線","#D4003B",["sinsa","sinnonhyeon","gangnam","yangjae","pangyo"]]]};
  /* Nearby sights per station: [name JP, name KO, exit, walk]. Exit numbers verified 2026-12-23 (VisitSeoul-cited guides, official facility access pages). */
  const SPOTS = {"myeongdong":[["明洞の繁華街・屋台通り","명동거리","6番出口","すぐ"],["明洞聖堂","명동대성당","8番出口","徒歩約5分"],["南山ケーブルカー乗り場","남산 케이블카","3番出口","徒歩約8分（坂道）"]],"hoehyeon":[["南大門市場","남대문시장","5番出口","すぐ"]],"gyeongbokgung":[["景福宮","경복궁","5番出口","徒歩約5分"],["西村","서촌","4番出口","すぐ"]],"anguk":[["北村韓屋村","북촌한옥마을","3番出口","徒歩約7分"],["昌徳宮","창덕궁","3番出口","徒歩約5分"],["仁寺洞","인사동","5番出口","徒歩約5分"]],"gwanghwamun":[["光化門広場","광화문광장","2番出口","すぐ"],["世宗文化会館","세종문화회관","1番出口","すぐ"],["清渓川","청계천","5番出口","すぐ"]],"city-hall":[["徳寿宮","덕수궁","2番出口","徒歩約5分"],["ソウル広場","서울광장","5番出口","すぐ"]],"jongno3":[["益善洞韓屋通り","익선동","4番出口","徒歩約2分"],["宗廟","종묘","11番出口","徒歩約3分"]],"jongno5":[["広蔵市場","광장시장","8番出口","すぐ（食べ物横丁は7番）"]],"dongdaemun":[["興仁之門（東大門）","흥인지문","6・7番出口","すぐ"],["東大門総合市場","동대문종합시장","8番出口","すぐ"]],"ddp":[["DDP（東大門デザインプラザ）","동대문디자인플라자","1番出口","直結"]],"hyehwa":[["大学路・マロニエ公園","대학로·마로니에공원","2番出口","徒歩約1分"],["駱山公園","낙산공원","2番出口","徒歩約12分（坂道）"]],"hongdae":[["歩きたい通り・遊び場公園","걷고싶은거리","9番出口","すぐ"],["京義線森の道（延南洞）","경의선숲길","3番出口","すぐ"]],"hapjeong":[["合井・上水カフェ街","합정·상수 카페거리","7番出口","すぐ"]],"mangwon":[["望遠市場","망원시장","2番出口","徒歩約5分"]],"worldcup":[["ハヌル公園","하늘공원","1番出口","徒歩約40分（階段あり）"]],"sinchon":[["延世大学","연세대학교","2・3番出口","徒歩約7分"]],"yeouido":[["ザ・現代ソウル","더현대 서울","3番出口","地下通路で約10分"],["IFCモール","IFC몰","3番出口","地下通路直結"]],"itaewon":[["梨泰院通り・世界飲食文化通り","이태원거리","1・2番出口","すぐ"]],"seongsu":[["聖水カフェ通り","성수동 카페거리","3番出口","すぐ"],["ソウルの森","서울숲","","徒歩約15分（ソウルの森駅3番出口が近い）"]],"konkuk":[["コモングラウンド","커먼그라운드","6番出口","徒歩約3分"]],"gangnam":[["江南大路の繁華街","강남대로","10・11番出口","すぐ"]],"sinsa":[["カロスキル","가로수길","8番出口","徒歩約5分"]],"apgujeong":[["現代百貨店 狎鴎亭本店","현대백화점 압구정본점","5番出口","直結"]],"cheongdam":[["清潭洞ブランド通り","청담동 명품거리","","徒歩圏"]],"samseong":[["COEXモール・ピョルマダン図書館","코엑스몰·별마당도서관","6番出口","直結"]],"bongeunsa":[["奉恩寺","봉은사","1番出口","徒歩約2分"],["COEXモール","코엑스몰","7番出口","直結"]],"seolleung":[["宣靖陵","선정릉","10番出口","徒歩約5分"]],"jamsil":[["ロッテワールドタワー","롯데월드타워","2番出口","すぐ"],["ロッテワールド","롯데월드","3・4番出口","地下直結"],["石村湖","석촌호수","2・3番出口","徒歩約3分"]],"express-terminal":[["GOTOモール","고투몰","8-1・8-2番出口","直結"],["盤浦漢江公園","반포한강공원","8-1番出口","徒歩約10分"]],"yongsan":[["アイパークモール","아이파크몰","1番出口","直結"]],"ichon":[["国立中央博物館","국립중앙박물관","2番出口","地下通路で直結"]],"samgakji":[["戦争記念館","전쟁기념관","1番出口","徒歩約5分"]],"seoul-station":[["ソウル路7017","서울로7017","1番出口","徒歩約2分"]]};
  const root = document.querySelector('#subwayMap');
  if (!root) return;
  const svgNS = 'http://www.w3.org/2000/svg';
  const stations = DATA.stations, lines = DATA.lines;
  const stationLines = {};
  lines.forEach(([id, name, color, sts]) => {
    const label = name.replace('（水原方面）','').replace('（環状線）','');
    sts.forEach(s => { (stationLines[s] = stationLines[s] || []); if (!stationLines[s].some(l => l.name === label)) stationLines[s].push({ name: label, color }); });
  });
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 1180 850');
  svg.setAttribute('role', 'group');
  svg.setAttribute('aria-label', 'ソウル地下鉄全体図（主要駅のみの模式図）。駅をタップすると情報が表示されます。');
  svg.classList.add('subway-map-svg');
  const river = document.createElementNS(svgNS, 'path');
  river.setAttribute('d', 'M0,470 C220,440 380,520 560,540 C760,562 920,520 1180,545 L1180,600 C920,575 740,615 540,592 C360,570 200,500 0,525 Z');
  river.classList.add('subway-river');
  svg.append(river);
  const riverLabel = document.createElementNS(svgNS, 'text');
  riverLabel.setAttribute('x', '1085'); riverLabel.setAttribute('y', '585');
  riverLabel.classList.add('subway-river-label'); riverLabel.textContent = '漢江 한강';
  svg.append(riverLabel);
  lines.forEach(([id, name, color, sts]) => {
    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', sts.map((s, i) => (i ? 'L' : 'M') + stations[s][3] + ',' + stations[s][4]).join(' '));
    path.setAttribute('stroke', color);
    path.classList.add('subway-line');
    const title = document.createElementNS(svgNS, 'title'); title.textContent = name; path.append(title);
    svg.append(path);
  });
  const info = document.querySelector('#subwayMapInfo');
  let selected = null;
  function speak(ko) {
    const status = document.querySelector('#subwayMapStatus');
    let audioOn = true;
    try { audioOn = localStorage.getItem('topikAudioOn') !== 'off'; } catch (e) {}
    if (!audioOn) { status.textContent = '音声はオフになっています。画面右下のボタンでオンにできます。'; return; }
    if (!('speechSynthesis' in window)) { status.textContent = 'このブラウザは音声再生に対応していません。'; return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(ko + '역'); u.lang = 'ko-KR'; u.rate = .8;
    const v = speechSynthesis.getVoices().find(v => v.lang.startsWith('ko')); if (v) u.voice = v;
    u.onerror = () => { status.textContent = '韓国語音声を再生できませんでした。'; };
    speechSynthesis.speak(u); status.textContent = '駅名を再生しています。';
  }
  function select(id, el) {
    if (selected) selected.classList.remove('is-selected');
    selected = el; el.classList.add('is-selected');
    const [jp, ko, kana, x, y, note] = stations[id];
    info.replaceChildren();
    const head = document.createElement('p'); head.className = 'subway-info-head';
    const strong = document.createElement('strong'); strong.textContent = jp + '駅';
    const koSpan = document.createElement('span'); koSpan.lang = 'ko'; koSpan.textContent = ' ' + ko + '역';
    const kanaSpan = document.createElement('span'); kanaSpan.className = 'subway-info-kana'; kanaSpan.textContent = '（' + kana + '）';
    head.append(strong, koSpan, kanaSpan);
    const badges = document.createElement('p'); badges.className = 'subway-info-lines';
    stationLines[id].forEach(l => {
      const b = document.createElement('span'); b.className = 'subway-line-badge';
      b.style.background = l.color; b.textContent = l.name; badges.append(b);
    });
    const noteP = document.createElement('p'); noteP.textContent = note;
    const spotsBox = document.createElement('div');
    if (SPOTS[id]) {
      spotsBox.className = 'subway-spots';
      const spotsHead = document.createElement('p'); spotsHead.className = 'subway-spots-head';
      spotsHead.textContent = '近くの見どころ';
      const spotsList = document.createElement('ul'); spotsList.className = 'subway-spots-list';
      SPOTS[id].forEach(([nameJp, nameKo, exit, walk]) => {
        const li = document.createElement('li');
        const name = document.createElement('strong'); name.textContent = nameJp;
        const koName = document.createElement('span'); koName.lang = 'ko'; koName.className = 'subway-spot-ko';
        koName.textContent = ' ' + nameKo;
        const access = document.createElement('span'); access.className = 'subway-spot-access';
        access.textContent = (exit ? exit + '・' : '') + walk;
        li.append(name, koName, access); spotsList.append(li);
      });
      spotsBox.append(spotsHead, spotsList);
    }
    const play = document.createElement('button'); play.type = 'button'; play.className = 'phrase-audio';
    play.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:1.05em;height:1.05em;vertical-align:-.18em;flex:none"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 9c1.2 1.6 1.2 4.4 0 6M18.5 6.5c2.4 3.2 2.4 7.8 0 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg> 駅名を聞く'; play.setAttribute('aria-label', ko + '역の音声を聞く');
    play.onclick = () => speak(ko);
    info.append(head, badges, noteP, spotsBox, play);
  }
  Object.entries(stations).forEach(([id, st]) => {
    const [jp, ko, kana, x, y, note, dx, dy, anchor] = st;
    const g = document.createElementNS(svgNS, 'g');
    g.classList.add('subway-station');
    g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button');
    g.setAttribute('aria-label', jp + '駅（' + ko + '역）' + stationLines[id].map(l => l.name).join('・'));
    const hit = document.createElementNS(svgNS, 'circle');
    hit.setAttribute('cx', x); hit.setAttribute('cy', y); hit.setAttribute('r', '17'); hit.classList.add('subway-hit');
    const dot = document.createElementNS(svgNS, 'circle');
    dot.setAttribute('cx', x); dot.setAttribute('cy', y);
    dot.setAttribute('r', stationLines[id].length > 1 ? '7' : '5'); dot.classList.add('subway-dot');
    const label = document.createElementNS(svgNS, 'text');
    label.setAttribute('x', x + dx); label.setAttribute('y', y + dy);
    label.setAttribute('text-anchor', anchor); label.classList.add('subway-label');
    label.textContent = jp;
    g.append(hit, dot, label);
    g.addEventListener('click', () => select(id, g));
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(id, g); } });
    svg.append(g);
    if (id === 'myeongdong') select(id, g);
  });
  root.append(svg);
  const legend = document.querySelector('#subwayMapLegend');
  if (legend) {
    const seen = new Set();
    lines.forEach(([id, name, color]) => {
      const label = name.replace('（水原方面）','');
      if (seen.has(label)) return; seen.add(label);
      const item = document.createElement('span'); item.className = 'subway-legend-item';
      const sw = document.createElement('span'); sw.className = 'subway-legend-swatch'; sw.style.background = color;
      item.append(sw, document.createTextNode(label)); legend.append(item);
    });
  }
  let scale = 1;
  const scroller = document.querySelector('#subwayMapScroll');
  function applyScale() { svg.style.width = (scale * 100) + '%'; svg.style.minWidth = (scale * 920) + 'px'; }
  applyScale();
  document.querySelectorAll('[data-map-zoom]').forEach(btn => btn.addEventListener('click', () => {
    scale = Math.min(2.4, Math.max(.7, scale + (btn.dataset.mapZoom === 'in' ? .3 : -.3)));
    applyScale();
    if (scroller) scroller.scrollLeft = Math.max(0, (svg.scrollWidth - scroller.clientWidth) / 2);
  }));
})();
