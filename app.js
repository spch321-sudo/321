/* 落實321 — App Shell（卷一試用版）
   以《321建造 教會領導力》App v1.3.16 的殼層為基底：語音朗讀／跟讀、句子畫線與領受、小智陪讀、提詞機、
   字級、深淺色等全部承襲；新增每課「讀／享／講／帶」四模式、十單元分包載入、操練勾選、信心宣告、920操練簿。
   單一 JS 檔、無框架、無建置步驟。 */
(function () {
  "use strict";

  var VERSION = "1.4.6-xz1103-xzm1103-rf1105-cs1109-lg1111-st1205-pn1220-bg1221h-sp1222-pn1222-xc1224-sh1226-eco1230-hub1230-td1230-pf1230-gp1230-tp1230-srch1231";
  window.APPVER = VERSION;  // upd321.js（自動更新掛件）讀這個版本號
  var STORAGE_KEY = "ls321_user_v1";
  var LANG_KEY = "ls321_lang";
  var THEME_KEY = "ls321_theme";
  var FONT_KEY = "ls321_font";
  var FONT_CLASS = ["", "fs-lg", "fs-xl", "fs-xxl"];

  // ---------------------------------------------------------------
  // i18n（試用版先上繁體；簡體／英文欄位保留給後續版本，未填者自動回退繁體）
  // ---------------------------------------------------------------
  var UI_ZH = {
    brand: "落實321", tabToday: "今日", tabCourse: "課程", tabTools: "工具", tabCompanion: "陪讀", tabMe: "我的",
    continueReading: "繼續閱讀", startPart: "開始新的單元", todayVerse: "今日金句",
    partLabel: "單元", lessonLabel: "課", allParts: "十單元・174課總覽",
    readBtn: "閱讀本課", markDone: "標記完成本課", doneLabel: "已完成", inProgress: "閱讀中", notStarted: "尚未開始",
    tools: "工具", toolJourney: "321旅程地圖", toolJourneyDesc: "八大步驟×十單元進度視覺化",
    toolTracks: "關鍵詞軌跡", toolTracksDesc: "無己、謙卑、920…在全書的軌跡",
    toolChecklist: "教導誠信檢核", toolChecklistDesc: "講員／小組長自我檢核",
    toolPrompter: "提詞機／小組帶領", toolPrompterDesc: "全螢幕投影片＋討論題＋計時",
    toolSpeaker: "講員工具箱", toolSpeakerDesc: "投影片文字一鍵匯出、講章計時",
    tool920: "920操練簿", tool920Desc: "我的「2」與操練紀錄",
    companionTitle: "小智．落實教練", companionIntro: "我在這裡陪你把這一課「落實」到生活裡：先回到聖經，再回到321理念，最後找出一個今天就能做的最小行動。你可以問我任何關於這一課、或321理念的問題。",
    companionPlaceholder: "輸入你的問題…", companionSend: "送出", companionNeedNet: "陪讀需要網路連線",
    meHighlights: "我的畫線筆記", meDeclarations: "宣告簿", meProgress: "閱讀進度", meSettings: "設定", mePractices: "操練紀錄",
    meNoHighlights: "還沒有畫線筆記。閱讀時點一下句子即可畫線。",
    meNoDeclarations: "還沒有宣告紀錄。讀到「信心宣告」時，點一下宣告句或寫下你的宣告。",
    meNoPractices: "還沒有操練紀錄。讀完一課，勾選一項操練，今天就去做。",
    themeLight: "淺色", themeDark: "深色", themeAuto: "跟隨系統",
    writeDeclaration: "寫下你的宣告", saveDecl: "儲存宣告", declSaved: "已儲存", declPick: "點一下宣告句，存入宣告簿",
    startPrompterMsg: "小組帶領模式", phase: "階段", question: "題", closing: "收尾",
    wakeLockOn: "螢幕保持喚醒", exitPrompter: "結束", promptClose: "退出", prev: "上一頁", next: "下一頁",
    backHome: "首頁", backToc: "目錄", readAloud: "朗讀", pauseAloud: "暫停", resumeAloud: "繼續朗讀", stopAloud: "停止", ttsUnsupported: "這台裝置不支援語音朗讀", ttsLoading: "準備語音中…", fontSizeLabel: "調整字級大小",
    hlAddNote: "加筆記", hlEditNote: "編輯筆記", hlAskXz: "問小智", hlNotePlaceholder: "寫下你的領受或問題…", hlSave: "儲存", hlCancel: "取消", askAboutLine: "關於這一段：「", askAboutLineEnd: "」——",
    hlSheetTitle: "✍️ 寫下你的領受", hlReflectionPlaceholder: "這句話帶給你什麼領受、感動，或聖靈的提醒？寫下來，把焦點對準耶穌……", hlSaveReflection: "儲存領受", hlClearNote: "刪除領受", hlRemoveHighlight: "移除畫線", hlColorLabel: "畫線顏色",
    hlHint: "💡 讀到聖靈光照、有感動的句子，點一下就能畫線；畫線後再點一下可以寫下你的領受。",
    tracksTitle: "關鍵詞軌跡", occurrences: "次", chaptersSpanned: "課出現",
    checklistTitle: "教導誠信檢核", checklistPickChapter: "選擇要檢核的課別", checklistDone: "已完成",
    journeyTitle: "321旅程地圖",
    tier: { A: "A｜聖經明文教導", B: "B｜可討論的神學推論", C: "C｜321應用性表達" },
    companionQsToggle: "💡 範例問題", companionQsHide: "收起範例問題", companionQsHint: "點一下問題，直接問小智",
    msgExpand: "展開全部", msgCollapse: "收合", msgSave: "收藏", msgSaved: "已收藏", msgDelete: "刪除", msgDeleteConfirm: "要刪除這則回覆嗎？",
    meFavorites: "我的收藏", meNoFavorites: "還沒有收藏。在陪讀對話中點一下「收藏」，把小智的回答留下來。",
    meFontSize: "字級大小", fontStandard: "標準", fontLarge: "大", fontXLarge: "特大", fontXXLarge: "超大",
    meVoice: "朗讀聲音",
    modeRead: "讀", modeShare: "享", modeTeach: "講", modeLead: "帶",
    modeReadDesc: "完整版講章", modeShareDesc: "部落格文章・一鍵分享", modeTeachDesc: "投影片＋講解重點＋逐字稿", modeLeadDesc: "全螢幕帶領：投影片→討論→操練",
    keyVerse: "主題經文", practices: "本課操練", practiceHint: "勾選你今天要去做的一項，記入操練簿。", practiceFor: "為誰操練？（可不填）", practiceSaved: "已記入操練簿",
    declarations: "信心宣告", prayer: "回應禱告", discussion: "小組討論",
    copyAll: "複製全文", copied: "已複製 ✓", shareBtn: "分享", exportSlides: "匯出投影片文字", slides12: "12張（15分鐘）", slides21: "21張（30分鐘）",
    speakerNotes: "講解重點", script: "口語逐字稿", loading: "載入中…",
    my2: "我的「2」", my2Hint: "每一個跟你有關係的人，都是你的「2」。寫下他們的名字，在他們面前操練無己「0」的生命，結出聖靈的「9」樣果子。", my2Add: "新增", my2Placeholder: "名字或稱呼",
    unitOverview: "單元總覽",
    audFor: "對象：", lenLabel: "長度", fuLabel: "接著問：", reaskMsg: "用「{n}」重新回答…", contAsk: "請從剛才中斷的地方直接接著寫下去，不要重複已經寫過的內容，也不要加開場白。",
  };
var UI_ZS = {
    brand: "落实321", tabToday: "今日", tabCourse: "课程", tabTools: "工具", tabCompanion: "陪读", tabMe: "我的",
    continueReading: "继续阅读", startPart: "开始新的单元", todayVerse: "今日金句",
    partLabel: "单元", lessonLabel: "课", allParts: "十单元・174课总览",
    readBtn: "阅读本课", markDone: "标记完成本课", doneLabel: "已完成", inProgress: "阅读中", notStarted: "尚未开始",
    tools: "工具", toolJourney: "321旅程地图", toolJourneyDesc: "八大步骤×十单元进度视觉化",
    toolTracks: "关键词轨迹", toolTracksDesc: "无己、谦卑、920…在全书的轨迹",
    toolChecklist: "教导诚信检核", toolChecklistDesc: "讲员／小组长自我检核",
    toolPrompter: "提词机／小组带领", toolPrompterDesc: "全萤幕投影片＋讨论题＋计时",
    toolSpeaker: "讲员工具箱", toolSpeakerDesc: "投影片文字一键汇出、讲章计时",
    tool920: "920操练簿", tool920Desc: "我的「2」与操练纪录",
    companionTitle: "小智．落实教练", companionIntro: "我在这里陪你把这一课「落实」到生活里：先回到圣经，再回到321理念，最后找出一个今天就能做的最小行动。你可以问我任何关于这一课、或321理念的问题。",
    companionPlaceholder: "输入你的问题…", companionSend: "送出", companionNeedNet: "陪读需要网路连线",
    meHighlights: "我的画线笔记", meDeclarations: "宣告簿", meProgress: "阅读进度", meSettings: "设定", mePractices: "操练纪录",
    meNoHighlights: "还没有画线笔记。阅读时点一下句子即可画线。",
    meNoDeclarations: "还没有宣告纪录。读到「信心宣告」时，点一下宣告句或写下你的宣告。",
    meNoPractices: "还没有操练纪录。读完一课，勾选一项操练，今天就去做。",
    themeLight: "浅色", themeDark: "深色", themeAuto: "跟随系统",
    writeDeclaration: "写下你的宣告", saveDecl: "储存宣告", declSaved: "已储存", declPick: "点一下宣告句，存入宣告簿",
    startPrompterMsg: "小组带领模式", phase: "阶段", question: "题", closing: "收尾",
    wakeLockOn: "萤幕保持唤醒", exitPrompter: "结束", promptClose: "退出", prev: "上一页", next: "下一页",
    backHome: "首页", backToc: "目录", readAloud: "朗读", pauseAloud: "暂停", resumeAloud: "继续朗读", stopAloud: "停止", ttsUnsupported: "这台装置不支援语音朗读", ttsLoading: "准备语音中…", fontSizeLabel: "调整字级大小",
    hlAddNote: "加笔记", hlEditNote: "编辑笔记", hlAskXz: "问小智", hlNotePlaceholder: "写下你的领受或问题…", hlSave: "储存", hlCancel: "取消", askAboutLine: "关于这一段：「", askAboutLineEnd: "」——",
    hlSheetTitle: "✍️ 写下你的领受", hlReflectionPlaceholder: "这句话带给你什么领受、感动，或圣灵的提醒？写下来，把焦点对准耶稣……", hlSaveReflection: "储存领受", hlClearNote: "删除领受", hlRemoveHighlight: "移除画线", hlColorLabel: "画线颜色",
    hlHint: "💡 读到圣灵光照、有感动的句子，点一下就能画线；画线后再点一下可以写下你的领受。",
    tracksTitle: "关键词轨迹", occurrences: "次", chaptersSpanned: "课出现",
    checklistTitle: "教导诚信检核", checklistPickChapter: "选择要检核的课别", checklistDone: "已完成",
    journeyTitle: "321旅程地图",
    tier: { A: "A｜圣经明文教导", B: "B｜可讨论的神学推论", C: "C｜321应用性表达" },
    companionQsToggle: "💡 范例问题", companionQsHide: "收起范例问题", companionQsHint: "点一下问题，直接问小智",
    msgExpand: "展开全部", msgCollapse: "收合", msgSave: "收藏", msgSaved: "已收藏", msgDelete: "删除", msgDeleteConfirm: "要删除这则回复吗？",
    meFavorites: "我的收藏", meNoFavorites: "还没有收藏。在陪读对话中点一下「收藏」，把小智的回答留下来。",
    meFontSize: "字级大小", fontStandard: "标准", fontLarge: "大", fontXLarge: "特大", fontXXLarge: "超大",
    meVoice: "朗读声音",
    modeRead: "读", modeShare: "享", modeTeach: "讲", modeLead: "带",
    modeReadDesc: "完整版讲章", modeShareDesc: "部落格文章・一键分享", modeTeachDesc: "投影片＋讲解重点＋逐字稿", modeLeadDesc: "全萤幕带领：投影片→讨论→操练",
    keyVerse: "主题经文", practices: "本课操练", practiceHint: "勾选你今天要去做的一项，记入操练簿。", practiceFor: "为谁操练？（可不填）", practiceSaved: "已记入操练簿",
    declarations: "信心宣告", prayer: "回应祷告", discussion: "小组讨论",
    copyAll: "复制全文", copied: "已复制 ✓", shareBtn: "分享", exportSlides: "汇出投影片文字", slides12: "12张（15分钟）", slides21: "21张（30分钟）",
    speakerNotes: "讲解重点", script: "口语逐字稿", loading: "载入中…",
    my2: "我的「2」", my2Hint: "每一个跟你有关系的人，都是你的「2」。写下他们的名字，在他们面前操练无己「0」的生命，结出圣灵的「9」样果子。", my2Add: "新增", my2Placeholder: "名字或称呼",
    unitOverview: "单元总览", heroSub: "晨读321 全套一百七十四课・读 享 讲 带", plan: "读经计划",
    audFor: "对象：", lenLabel: "长度", fuLabel: "接着问：", reaskMsg: "用「{n}」重新回答…", contAsk: "请从刚才中断的地方直接接着写下去，不要重复已经写过的内容，也不要加开场白。",
  };

  var UI_EN = {
    brand: "Living Out 321", tabToday: "Today", tabCourse: "Lessons", tabTools: "Tools", tabCompanion: "Companion", tabMe: "Me",
    continueReading: "Continue reading", startPart: "Start a new unit", todayVerse: "Verse for today",
    partLabel: "Unit", lessonLabel: "Lesson", allParts: "Ten units · 174 lessons",
    readBtn: "Read this lesson", markDone: "Mark this lesson complete", doneLabel: "Completed", inProgress: "Reading", notStarted: "Not started",
    tools: "Tools", toolJourney: "321 Journey Map", toolJourneyDesc: "The eight stages × ten units, at a glance",
    toolTracks: "Keyword Tracks", toolTracksDesc: "Selflessness, humility, 920… across the whole series",
    toolChecklist: "Teaching Integrity Check", toolChecklistDesc: "A self-check for speakers and small-group leaders",
    toolPrompter: "Prompter / Lead a Group", toolPrompterDesc: "Full-screen slides + discussion + timer",
    toolSpeaker: "Speaker's Toolkit", toolSpeakerDesc: "Export slide text in one tap; sermon timing",
    tool920: "920 Practice Log", tool920Desc: "My \"2\" and my practice record",
    companionTitle: "Xiaozhi · Living-It-Out Coach", companionIntro: "I'm here to help you live this lesson out: first back to the Bible, then back to the 321 vision, and finally one smallest step you can take today. Ask me anything about this lesson or the 321 vision.",
    companionPlaceholder: "Type your question…", companionSend: "Send", companionNeedNet: "The companion needs an internet connection",
    meHighlights: "My highlights", meDeclarations: "Declarations", meProgress: "Reading progress", meSettings: "Settings", mePractices: "Practice record",
    meNoHighlights: "No highlights yet. Tap a sentence while reading to highlight it.",
    meNoDeclarations: "No declarations yet. When you reach “Declarations of Faith”, tap a declaration or write your own.",
    meNoPractices: "No practice record yet. Finish a lesson, tick one practice, and go and do it today.",
    themeLight: "Light", themeDark: "Dark", themeAuto: "System",
    writeDeclaration: "Write your own declaration", saveDecl: "Save declaration", declSaved: "Saved", declPick: "Tap a declaration to save it to your declarations",
    startPrompterMsg: "Group-leading mode", phase: "Stage", question: "Question", closing: "Closing",
    wakeLockOn: "Screen kept awake", exitPrompter: "End", promptClose: "Exit", prev: "Previous", next: "Next",
    backHome: "Home", backToc: "Contents", readAloud: "Read aloud", pauseAloud: "Pause", resumeAloud: "Resume", stopAloud: "Stop", ttsUnsupported: "This device doesn't support read-aloud", ttsLoading: "Preparing audio…", fontSizeLabel: "Text size",
    hlAddNote: "Add note", hlEditNote: "Edit note", hlAskXz: "Ask Xiaozhi", hlNotePlaceholder: "Write what you received, or a question…", hlSave: "Save", hlCancel: "Cancel", askAboutLine: "About this passage: “", askAboutLineEnd: "” —",
    hlSheetTitle: "✍️ Write what you received", hlReflectionPlaceholder: "What has this sentence given you — a word, a stirring, a reminder from the Holy Spirit? Write it down and turn your focus to Jesus…", hlSaveReflection: "Save", hlClearNote: "Delete note", hlRemoveHighlight: "Remove highlight", hlColorLabel: "Highlight colour",
    hlHint: "💡 When a sentence speaks to you, tap it to highlight it; tap it again to write what you received.",
    tracksTitle: "Keyword Tracks", occurrences: "times", chaptersSpanned: "lessons",
    checklistTitle: "Teaching Integrity Check", checklistPickChapter: "Choose a lesson to check", checklistDone: "Done",
    journeyTitle: "321 Journey Map",
    tier: { A: "A | Plain biblical teaching", B: "B | Theological inference open to discussion", C: "C | 321 applied language" },
    companionQsToggle: "💡 Sample questions", companionQsHide: "Hide sample questions", companionQsHint: "Tap a question to ask Xiaozhi",
    msgExpand: "Show all", msgCollapse: "Collapse", msgSave: "Save", msgSaved: "Saved", msgDelete: "Delete", msgDeleteConfirm: "Delete this reply?",
    meFavorites: "Saved answers", meNoFavorites: "Nothing saved yet. Tap “Save” in a companion conversation to keep Xiaozhi's answer.",
    meFontSize: "Text size", fontStandard: "Standard", fontLarge: "Large", fontXLarge: "Larger", fontXXLarge: "Largest",
    meVoice: "Read-aloud voice",
    modeRead: "Read", modeShare: "Share", modeTeach: "Teach", modeLead: "Lead",
    modeReadDesc: "The full lesson", modeShareDesc: "Blog article · share in one tap", modeTeachDesc: "Slides + speaker notes + script", modeLeadDesc: "Lead full-screen: slides → discussion → practice",
    keyVerse: "Key verse", practices: "Practices for this lesson", practiceHint: "Tick one you will do today; it goes into your practice log.", practiceFor: "Who are you practising for? (optional)", practiceSaved: "Added to your practice log",
    declarations: "Declarations of Faith", prayer: "Prayer of Response", discussion: "Small-Group Discussion",
    copyAll: "Copy all", copied: "Copied ✓", shareBtn: "Share", exportSlides: "Export slide text", slides12: "12 slides (15 min)", slides21: "21 slides (30 min)",
    speakerNotes: "Speaker notes", script: "Spoken script", loading: "Loading…",
    my2: "My \"2\"", my2Hint: "Everyone you have a relationship with is your \"2\". Write down their names, and before each of them practise the selfless \"0\" life, bearing the ninefold \"9\" fruit of the Spirit.", my2Add: "Add", my2Placeholder: "Name",
    unitOverview: "Unit overview", heroSub: "The complete 174-lesson 321 Morning Devotion", plan: "Reading plan",
    audFor: "For: ", lenLabel: "Length", fuLabel: "Ask next:", reaskMsg: "Answering again: {n}…", contAsk: "Please carry straight on from where you stopped. Don't repeat anything already written, and don't add an introduction.",
  };
  var UI = { zh: UI_ZH, zs: UI_ZS, en: UI_EN };

  var state = {
    lang: ({ zs: "zs", en: "en" })[localStorage.getItem(LANG_KEY)] || "zh",
    index: null,          // data.zh.index.json
    units: {},            // n -> unit pack (lessons map)
    d: { chapters: {}, companionQs: [] }, // D() view: merged chapters from all loaded units
    tracks: null,
    user: loadUser(),
    font: parseInt(localStorage.getItem(FONT_KEY), 10) || 0,
  };
  function t() { return UI[state.lang]; }
  /* 寫死在程式裡的字串：L3(繁體, English)；简体由下面的字表自動轉 */
  var T2S_A = "丟並亞來係個們備傳優儲兒內兩別刪則剛剝創劃動勝勵匯區參員唸問啟喚單嗎嚴圖執報場墮夠夾學實寫寶專尋對導層屬島帥師帶幫幾張強彌彎後從復愛慣應戰捨換搶撐擇據敗敵數斷於時暫曉書會東條業榮樂標樣機檔檢欄權歡歷殼氣決沒淺測準溫滿漢災為無爾牆猶獎獨現瑪環畫當疊發眾確礎禱種稱穌筆節範簡紀約紅純紙級細組結給統經綠綱網緊線編練總繼續羅義習聖聲職聽肅腦腫腳臟臨與興舉藍蘋處號螢術裝裡製複覆見視覺覽觀觸計訊討記設訴註詞試詩話該詳認語誠誤說誰課調談請論謙講證譜讀變讓貝負貨賀資賽跡踐車軌軟較載輪輯輸轉這連週進過達遞遠適遲選邁還邊釋錄錯鍵鐘鑿長門閉開間閱關陸階隨雙雜離難雲靈靜響頁項順預頓領題顏願類顯餘馬驕驟髒體麵麼點齊圍國團著", T2S_B = "丢并亚来系个们备传优储儿内两别删则刚剥创划动胜励汇区参员念问启唤单吗严图执报场堕够夹学实写宝专寻对导层属岛帅师带帮几张强弥弯后从复爱惯应战舍换抢撑择据败敌数断于时暂晓书会东条业荣乐标样机档检栏权欢历壳气决没浅测准温满汉灾为无尔墙犹奖独现玛环画当叠发众确础祷种称稣笔节范简纪约红纯纸级细组结给统经绿纲网紧线编练总继续罗义习圣声职听肃脑肿脚脏临与兴举蓝苹处号萤术装里制复复见视觉览观触计讯讨记设诉注词试诗话该详认语诚误说谁课调谈请论谦讲证谱读变让贝负货贺资赛迹践车轨软较载轮辑输转这连周进过达递远适迟选迈还边释录错键钟凿长门闭开间阅关陆阶随双杂离难云灵静响页项顺预顿领题颜愿类显余马骄骤脏体面么点齐围国团着", T2S_M = null;
  function toZs(x) {
    if (!T2S_M) { T2S_M = {}; for (var i = 0; i < T2S_A.length; i++) T2S_M[T2S_A.charAt(i)] = T2S_B.charAt(i); }
    return String(x).replace(/[\u3400-\u9fff]/g, function (c) { return T2S_M[c] || c; });
  }
  function L3(zh, en) { return state.lang === "en" ? en : (state.lang === "zs" ? toZs(zh) : zh); }
  window.L3 = L3;
  try { document.documentElement.setAttribute("data-lang", state.lang); } catch (e) {}

  function applyFont() {
    try {
      document.documentElement.classList.remove("fs-lg", "fs-xl", "fs-xxl");
      var cls = FONT_CLASS[state.font] || "";
      if (cls) document.documentElement.classList.add(cls);
    } catch (e) {}
  }
  function setFont(n) {
    state.font = n;
    try { localStorage.setItem(FONT_KEY, String(state.font)); } catch (e) {}
    applyFont();
  }
  function cycleFont() { setFont((state.font + 1) % FONT_CLASS.length); }
  window.cycleFont = cycleFont;

  // ---------------------------------------------------------------
  // 語音朗讀 Read-Aloud — Azure real-voice via Cloudflare Worker (azure-tts.spch321.workers.dev),
  // falls back to the device's built-in speechSynthesis if the Worker is unreachable.
  // NOTE: this sandbox has no egress to *.workers.dev, so the Azure path is written to the
  // same documented request contract as the existing companion/TTS Workers but is UNTESTED
  // against the live Worker — verify voice names + response format after deploying, exactly
  // like the companion chat's known limitation.
  // ---------------------------------------------------------------
  var TTS_ENDPOINT = "https://azure-tts.spch321.workers.dev";
  var TTS_SIL_SENTENCE = 140, TTS_SIL_COMMA = 140, TTS_SIL_ENUM = 260;
  // 小智回答用「說話」的節奏：句間、逗號停頓短一點，自然地接下一句
  var TTS_SIL_TALK = [60, 50, 120], spkTalk = false;
  // 每個語言版本可選的朗讀聲音——跟姊妹App「晨讀321」共用同一個Worker、同一批Azure真人語音，
  // 使用者可在「我的」分頁依目前所在的語言版本切換；voice id存在 state.user.ttsVoice[lang]。
  var TTS_VOICE_OPTIONS = {
    zh: [
      { id: "yunjhe", voice: "zh-TW-YunJheNeural", label: "雲哲" },
      { id: "yunfan", voice: "zh-CN-Yunfan:DragonHDLatestNeural", label: "雲帆" },
      { id: "xiaochen", voice: "zh-CN-Xiaochen:DragonHDLatestNeural", label: "曉辰" },
    ],
    zs: [
      { id: "yunfan", voice: "zh-CN-Yunfan:DragonHDLatestNeural", label: "云帆" },
      { id: "yunjhe", voice: "zh-TW-YunJheNeural", label: "云哲" },
      { id: "xiaochen", voice: "zh-CN-Xiaochen:DragonHDLatestNeural", label: "晓辰" },
    ],
    en: [
      { id: "andrew", voice: "en-US-AndrewNeural", label: "Andrew" },
      { id: "emma", voice: "en-US-EmmaNeural", label: "Emma" },
      { id: "brian", voice: "en-US-BrianNeural", label: "Brian" },
    ],
  };
  var TTS_VOICE_DEFAULT = { zh: "xiaochen", zs: "xiaochen", en: "andrew" };   /* 繁、簡中文預設朗讀聲音：曉辰 */

  // ---------------------------------------------------------------
  // Highlight colors — picked from the "顏色" swatch row inside the reflection sheet, stored
  // per-highlight as h.color (default "gold" for both new highlights and any highlight saved
  // before this feature existed). `dot` is the swatch button's own fixed color (same in light
  // and dark mode, like a real highlighter's cap color); the actual soft background tint shown
  // behind highlighted text is theme-aware and lives in CSS as --hlbg-<id> (gold reuses the
  // existing --gold-soft var rather than a new one).
  var HL_COLORS = [
    { id: "gold", dot: "#D9A73D" },
    { id: "green", dot: "#6FAE71" },
    { id: "blue", dot: "#6C93D1" },
    { id: "pink", dot: "#E58FA0" },
    { id: "purple", dot: "#A48AC9" },
    // v1.3.13：深色系三色（酒紅／咖啡棕／墨黑），跟前五色的淺亮色系做出區隔，
    // 適合想標記「較沉重、較嚴肅」語氣的段落（例如警語、罪性反省）時使用。
    { id: "maroon", dot: "#8C4A4E" },
    { id: "brown", dot: "#8A6740" },
    { id: "charcoal", dot: "#54534E" },
  ];
  var HL_COLOR_NAMES = {
    zh: { gold: "金", green: "綠", blue: "藍", pink: "粉", purple: "紫", maroon: "酒紅", brown: "咖啡", charcoal: "墨黑" },
    zs: { gold: "金", green: "绿", blue: "蓝", pink: "粉", purple: "紫", maroon: "酒红", brown: "咖啡", charcoal: "墨黑" },
    en: { gold: "Gold", green: "Green", blue: "Blue", pink: "Pink", purple: "Purple", maroon: "Maroon", brown: "Brown", charcoal: "Charcoal" },
  };

  // ---------------------------------------------------------------
  // TTS pronunciation fix-up ("破音字" homophone substitution) — applied ONLY
  // to the text sent to the speech engine, never to anything shown on screen.
  // Chinese TTS engines routinely mis-read polyphonic characters (破音字);
  // these word-level substitutions swap in a homophone that forces the
  // correct reading, per Taiwan (zh) vs Mainland (zs) standard pronunciation.
  // Applied longest-pattern-first so multi-character phrases aren't partially
  // clobbered by a shorter overlapping pattern.
  // ---------------------------------------------------------------
  // ---------------------------------------------------------------
  // 朗讀發音（依「321 真人朗讀發音規範」技能）：以詞定音、依句辨義、專名另設。
  // 只改送去語音的文字，畫面永遠是原字。依序套用：共用表（長詞先）→ 語音地區不一致時的
  // 臺灣／大陸讀音表。臺灣版＝繁體＋臺灣國語；大陸版＝簡體＋普通話。
  // 本課程內容盤點（2026-10-21，173 課）：「乾」351 次全為 gān（無乾坤）、「鴿」9 次全為 gē、
  // 「五重」433 次（五重的改變、五重職份）讀 chóng、「得著」978 次讀 dé zhuó、「應許」328 次讀 yìng。
  // ---------------------------------------------------------------
  /* 321-reading-pronunciation 2026-12-20：整詞同音字表（行 háng、撒、奧古斯督、楚女、長子→紫…），只改送去語音的字 */
  var PRE321 = [[/[種种]地/g,'眾第'],[/看中/g,'看眾'],[/[處处]女/g,'楚女']].concat([[/同行/g,"同形"],
 [/倒嚼/g,"倒叫"],
 [/切切/g,"怯怯"],
 [/(本|名|身|福|[緣缘])分/g,"$1份"],
 [/正月/g,"征月"],
 [/占卜/g,"沾卜"],
 [/(投|[歸归])降/g,"$1翔"],
 [/降服/g,"翔服"],
 [/星宿/g,"星秀"],
 [/(投|逃)奔/g,"$1笨"],
 [/勒索/g,"樂索"],
 [/羊圈/g,"羊眷"],
 [/一卷/g,"一眷"],
 [/推磨/g,"推默"],
 [/磨子/g,"默子"],
 [/石磨/g,"石默"],
 [/豁免/g,"獲免"],
 [/省察/g,"醒察"],
 [/省悟/g,"醒悟"],
 [/挑唆/g,"窕唆"],
 [/挑[撥拨]/g,"窕撥"],
 [/簸箕/g,"擘箕"],
 [/和泥/g,"活泥"],
 [/暖和/g,"暖活"],
 [/唱和/g,"唱賀"],
 [/劈柴/g,"匹柴"],
 [/迷糊/g,"迷乎"],
 [/喜好/g,"喜浩"],
 [/好色/g,"浩色"],
 [/埋怨/g,"瞞怨"],
 [/叱喝/g,"叱賀"],
 [/喝道/g,"賀道"],
 [/便宜/g,"駢宜"],
 [/脊背/g,"己背"],
 [/脊骨/g,"己骨"],
 [/肋骨/g,"淚骨"],
 [/瞭望/g,"料望"],
 [/薄荷/g,"擘荷"],
 [/倔[強强]/g,"倔匠"],
 [/便溺/g,"便尿"],
 [/停泊/g,"停博"],
 [/(著|着)(急|火|[涼凉]|迷)/g,"招$2"],
 [/[調调](和|[製制]|[養养])/g,"條$1"],
 [/[處处](死|治|[罰罚]|置|[決决]|在|[於于])/g,"楚$1"],
 [/相[處处]/g,"相楚"],
 [/(耕|栽)[種种]/g,"$1眾"],
 [/[種种](植|田|[樹树]|葡萄|[麥麦]|菜|[園园]|[莊庄]稼|了|下|在)/g,"眾$1"],
 [/所[種种]/g,"所眾"],
 [/中(箭|[傷伤]|[計计]|毒)/g,"眾$1"],
 [/(射|[擊击]|打|[選选]|命)中/g,"$1眾"],
 [/([厭厌]|憎)[惡恶]/g,"$1誤"],
 [/忖度/g,"忖奪"],
 [/[縫缝]隙/g,"鳳隙"],
 [/裂[縫缝]/g,"裂鳳"],
 [/耶路撒冷/g,"耶路仨冷"],
 [/撒母耳/g,"仨母耳"],
 [/撒迦利[亞亚]/g,"仨迦利亞"],
 [/撒拉/g,"仨拉"],
 [/撒[瑪玛]利[亞亚]/g,"仨瑪利亞"],
 [/撒督/g,"仨督"],
 [/撒[該该]/g,"仨該"],
 [/撒都[該该]/g,"仨督該"],[/斯都/g,"斯督"],[/([京首故])都/g,"$1督"],[/[都]城/g,"督城"],[/勒(?!住|緊|马|馬)/g,"樂"],[/迦勒底/g,"迦樂底"],[/撒[馬瑪马玛]利[亞亚]/g,"仨馬利亞"],[/凱撒/g,"凱仨"],[/凯撒/g,"凯仨"],[/拿撒/g,"拿仨"],[/拉撒路/g,"拉仨路"],[/比撒列/g,"比仨列"],[/約撒拔/g,"約仨拔"],[/约撒拔/g,"約仨拔"],[/撒慕拿/g,"仨慕拿"],[/[參参]巴拉/g,"三巴拉"],[/行列/g,"航列"],[/行伍/g,"航伍"],[/[銀银]行/g,"銀航"],[/各行手[藝艺]/g,"各航手藝"],[/(第[一二三四五六七八九十]|[兩两二三四]|每)行(?![其強强走路事為为淫])/g,"$1航"],
 [/撒[羅罗][滿满]/g,"仨羅滿"],
 [/撒[萊莱]/g,"仨萊"],
 [/尼撒/g,"尼仨"],
 [/[亞亚]撒/g,"亞仨"],
 [/以撒/g,"以仨"],
 [/帖撒[羅罗]尼迦/g,"貼仨羅尼迦"],
 [/便雅[憫悯]/g,"駢雅憫"],
 [/撒[縵缦]/g,"仨縵"]]);
  function pre321(x){for(var i=0;i<PRE321.length;i++)x=x.replace(PRE321[i][0],PRE321[i][1]);return x}
  var PRON_SHARED = [
    // 專名、聖經特殊詞（指定發音表）
    [/沒藥/g, "莫藥"], [/没药/g, "莫药"], [/嗎哪/g, "馬哪"], [/吗哪/g, "马哪"],
    [/撒種/g, "撒腫"], [/撒种/g, "撒肿"], [/撒但/g, "仨但"], [/參孫/g, "餐孫"], [/参孙/g, "餐孙"],
    [/數點/g, "鼠點"], [/数点/g, "鼠点"], [/數算/g, "鼠算"], [/数算/g, "鼠算"], [/數一數/g, "鼠一鼠"], [/数一数/g, "鼠一鼠"], [/數到/g, "鼠到"], [/数到/g, "鼠到"],
    [/使徒行傳/g, "使徒行賺"], [/使徒行传/g, "使徒行赚"], [/傳記/g, "賺記"], [/传记/g, "赚记"], [/自傳/g, "自賺"], [/自传/g, "自赚"],
    [/傳道/g, "船道"], [/传道/g, "船道"],
    [/得著/g, "得酌"], [/得着/g, "得酌"],
    [/應許/g, "映許"], [/应许/g, "映许"], [/應驗/g, "映驗"], [/应验/g, "映验"], [/回應/g, "回映"], [/回应/g, "回映"], [/相應/g, "相映"], [/相应/g, "相映"],
    [/應當/g, "英當"], [/应当/g, "英当"],
    [/供給/g, "供己"], [/供给/g, "供己"], [/給予/g, "己予"], [/给予/g, "己予"],
    // 重：再一次 chóng（重生、重新、五重…）／分量 zhòng（重擔）
    [/重生/g, "蟲生"], [/重新/g, "蟲新"], [/重建/g, "蟲建"], [/五重/g, "五蟲"], [/重擔/g, "眾擔"], [/重担/g, "众担"],
    // 長：職稱、成長 zhǎng；長＋數字＋度量衡 cháng
    [/長老/g, "掌老"], [/长老/g, "掌老"], [/長子/g, "掌子"], [/长子/g, "掌子"], [/家長/g, "家掌"], [/家长/g, "家掌"], [/長大/g, "掌大"], [/长大/g, "掌大"],
    [/長執/g, "掌執"], [/长执/g, "掌执"], [/長進/g, "掌進"], [/长进/g, "掌进"], [/成長/g, "成掌"], [/成长/g, "成掌"], [/生長/g, "生掌"], [/生长/g, "生掌"],
    [/年長/g, "年掌"], [/年长/g, "年掌"], [/長輩/g, "掌輩"], [/长辈/g, "掌辈"], [/師長/g, "師掌"], [/师长/g, "师掌"], [/兄長/g, "兄掌"], [/兄长/g, "兄掌"],
    [/長出/g, "掌出"], [/长出/g, "掌出"], [/長成/g, "掌成"], [/长成/g, "掌成"], [/長者/g, "掌者"], [/长者/g, "掌者"], [/族長/g, "族掌"], [/族长/g, "族掌"], [/官長/g, "官掌"], [/官长/g, "官掌"],
    [/([組组團团校部首夫牧區区會会社])長/g, "$1掌"], [/([組组團团校部首夫牧區区會会社])长/g, "$1掌"],
    [/[長长]([一二三四五六七八九十百千兩两半\d]+)(肘|尺|丈|寸|虎口|竿|掌)/g, "常$1$2"],
    // 差：派遣 chāi
    [/差遣/g, "拆遣"], [/差派/g, "拆派"], [/差役/g, "拆役"], [/出差/g, "出拆"],
    [/(主|神|祂|祢|父|他|那)差(我|你|他|她|祂|人|門徒|使者)/g, "$1拆$2"],
    // 背：揹負 bēi
    [/背起/g, "揹起"], [/背負/g, "揹負"], [/背负/g, "揹负"], [/背著/g, "揹著"], [/背着/g, "揹着"],
    // 朝：拜見 cháo
    [/朝見/g, "潮見"], [/朝见/g, "潮见"], [/朝拜/g, "潮拜"],
    // 為：目的 wèi（只限「為主而…」這類，成為、以…為主不改）
    [/(?<![因成作認以稱視认称视])為(主|神|祢|你們|你|我們|別人)而/g, "衛$1而"], [/(?<![因成作认以称视])为(主|神|祢|你们|你|我们|别人)而/g, "卫$1而"],
    [/行為/g, "行圍"], [/行为/g, "行围"],
    // 其他依上下文
    [/多行(?=神蹟|神迹|奇事|奇蹟|奇迹|不義|不义|善事)/g,'多形'],[/(與主|與神|與祂|與他|與你|與我|一起|彼此|和主|跟主|同心)同行/g, "$1同形"], [/(与主|与神|与祂|与他|与你|与我|一起|彼此|和主|跟主|同心)同行/g, "$1同形"],
    [/看守/g, "刊守"], [/種子/g, "腫子"], [/种子/g, "肿子"], [/年少/g, "年紹"], [/好施/g, "耗施"],
    [/中了/g, "衷了"], [/中間/g, "衷間"], [/中间/g, "衷间"], [/教會/g, "叫會"], [/教会/g, "叫会"],
    [/看、聽、想、講、行/g, "看、聽、想、講、型"], [/看、听、想、讲、行/g, "看、听、想、讲、型"],
    // 整字（已盤點本課程全部用例）
    [/乾/g, "甘"], [/鴿/g, "哥"], [/鸽/g, "哥"],
  ];
  // 繁體介面卻選了大陸聲音（雲帆、曉辰）→ 照臺灣國語讀
  var PRON_TW = [
    [/說服/g, "稅服"], [/期望/g, "奇望"], [/期待/g, "奇待"], [/企業/g, "器業"], [/危險/g, "圍險"], [/微笑/g, "圍笑"], [/寂寞/g, "疾寞"],
    [/質量/g, "直量"], [/暫時/g, "站時"], [/攜帶/g, "西帶"], [/曝光/g, "瀑光"], [/垃圾/g, "樂色"], [/蝸牛/g, "瓜牛"],
  ];
  // 簡體介面卻選了臺灣聲音（雲哲）→ 照普通話讀
  var PRON_CN = [
    [/期望/g, "七望"], [/期待/g, "七待"], [/危险/g, "威险"], [/微笑/g, "威笑"], [/寂寞/g, "寄寞"], [/暂时/g, "赞时"], [/携带/g, "鞋带"],
    [/曝光/g, "爆光"], [/垃圾/g, "拉鸡"], [/蜗牛/g, "窝牛"], [/质量/g, "至量"], [/企业/g, "起业"],
  ];
  // 321專用術語的數字要「逐字讀」（3-2-1／9-2-0／2-3-5），不是唸成整數
  // （如「三百二十一」）。用正則把獨立出現的321/920/235換成逐字的中文數字，
  // 只在zh／zs生效；(?<![0-9])…(?![0-9]) 確保不會誤觸更長數字（如1920、2350）中的子字串。
  // v1.3.12曾經試著改成「後面緊接中文字時保留阿拉伯數字原樣、交給語音引擎自己唸」，
  // 目的是讓「321理念」這種緊接中文字的品牌複合詞唸起來不要像分開的倒數語氣；
  // v1.3.14修正（還原）：實測發現這個調整反而更糟——語音引擎把沒轉換的阿拉伯數字「321」
  // 直接當成整數唸，繁體唸成「三百二十一」、簡體唸成更離譜的「三二十一」，完全錯誤，
  // 比原本「三…二…一…」略顯生硬但至少數字正確的唸法還糟。所以改回一律逐字轉換
  // （只要不是被更長的數字包住，例如1920、2350裡的子字串不會誤觸），
  // 不再依「後面是否緊接中文字」而保留原樣。
  var TTS_DIGIT_FIXES = [
    [/(?<![0-9])321(?![0-9])/g, "三二一"],
    [/(?<![0-9])920(?![0-9])/g, "九二零"],
    [/(?<![0-9])235(?![0-9])/g, "二三五"],
  ];
  // English edition: same brand terms should be read digit-by-digit too ("three two one",
  // not "three hundred twenty-one"). Same not-adjacent-to-another-digit guard.
  var TTS_DIGIT_FIXES_EN = [
    [/(?<![0-9])321(?![0-9])/g, "three two one"],
    [/(?<![0-9])920(?![0-9])/g, "nine two zero"],
    [/(?<![0-9])235(?![0-9])/g, "two three five"],
  ];
  // 「為大／为大」全書幾乎都是「以…為大」「誰願為大」這種「認為是大」的用法，要讀ㄨㄟˊ
  // (wéi)，不是「為了」的ㄨㄟˋ(wèi)；唯一例外是「為大使命」（為了大使命），這裡的「為」
  // 是ㄨㄟˋ，所以用負向前瞻排除掉，其餘一律換成同音字「惟」強制唸成ㄨㄟˊ。
  var TTS_WEI_DA_FIX = [
    [/為大(?!使命)/g, "惟大"],
    [/为大(?!使命)/g, "惟大"],
  ];
  // 中式編號「一、」「二、」…唸出來要用自然的口吻帶成「第一，」「第二，」，不是把「、」
  // 前的數字單獨唸出來，聽起來才像真人在說話，不是機械式報數字。
  var TTS_ENUM_FIX = /([一二三四五六七八九十百]+)、/g;

  // ---------------------------------------------------------------
  // 朗讀時跳過「純經文出處」的括號附註（如「（約翰福音十三章三至五節）」／
  // "(John 13:3–5)"）——那只是給讀者自己核對用的出處標示，唸出來反而生硬；
  // 但保留解釋性括號（如「（約20分鐘）」「（我沒有資格談領導）」），因為那些是
  // 內容的一部分。做法：先看括號裡有沒有「聖經書卷名+數字」，沒有就完全不動；
  // 有的話，把「書卷+章節」這種出處片段整段拿掉，剩下的內容如果還有東西（代表
  // 括號裡不只是出處，還夾雜別的說明），就整個括號原封不動保留；如果拿掉出處後
  // 什麼都不剩，才把整個括號（連同前面的空格）一起刪除。
  // ---------------------------------------------------------------
  var BIBLE_BOOKS_ZH = [
    "創世記", "創", "出埃及記", "出", "利未記", "利", "民數記", "民", "申命記", "申", "約書亞記", "書", "士師記", "士", "路得記", "得",
    "撒母耳記上", "撒上", "撒母耳記下", "撒下", "列王紀上", "王上", "列王紀下", "王下", "歷代志上", "代上", "歷代志下", "代下",
    "以斯拉記", "拉", "尼希米記", "尼", "以斯帖記", "斯", "約伯記", "伯", "詩篇", "詩", "箴言", "箴", "傳道書", "傳", "雅歌", "歌",
    "以賽亞書", "賽", "耶利米書", "耶", "耶利米哀歌", "哀", "以西結書", "結", "但以理書", "但",
    "何西阿書", "何", "約珥書", "珥", "阿摩司書", "摩", "俄巴底亞書", "俄", "約拿書", "拿", "彌迦書", "彌",
    "那鴻書", "鴻", "哈巴谷書", "哈", "西番雅書", "番", "哈該書", "該", "撒迦利亞書", "亞", "瑪拉基書", "瑪",
    "馬太福音", "太", "馬可福音", "可", "路加福音", "路", "約翰福音", "約", "使徒行傳", "徒", "羅馬書", "羅",
    "哥林多前書", "林前", "哥林多後書", "林後", "加拉太書", "加", "以弗所書", "弗", "腓立比書", "腓",
    "歌羅西書", "西", "帖撒羅尼迦前書", "帖前", "帖撒羅尼迦後書", "帖後", "提摩太前書", "提前", "提摩太後書", "提後",
    "提多書", "多", "腓利門書", "門", "希伯來書", "來", "雅各書", "雅",
    "彼得前書", "彼前", "彼得後書", "彼後", "約翰一書", "約一", "約壹", "約翰二書", "約二", "約貳", "約翰三書", "約三", "約參",
    "猶大書", "猶", "啟示錄", "啟",
  ];
  // NOTE (fixed in v1.3.7): this list used to be independently (and incompletely) authored —
  // it was missing "路加福音"/"路" (Luke) entirely, plus most single-character book
  // abbreviations (创/出/利/民/申/得/太/可/路/徒/加/弗/腓/西/雅/多/彼前/帖前/帖后/提前/提后 …).
  // Any scripture citation using one of those missing forms silently failed the
  // "book name + number" detection in stripScriptureRefParens() and so never got skipped
  // during 簡體 read-aloud. Now generated as an exact simplified-character mirror of
  // BIBLE_BOOKS_ZH (same 135 entries, same order) so the two lists can never drift apart again.
  var BIBLE_BOOKS_ZS = [
    "创世记", "创", "出埃及记", "出", "利未记", "利", "民数记", "民", "申命记", "申", "约书亚记", "书", "士师记", "士", "路得记", "得", "撒母耳记上", "撒上", "撒母耳记下", "撒下", "列王纪上", "王上", "列王纪下", "王下", "历代志上", "代上", "历代志下", "代下", "以斯拉记", "拉", "尼希米记", "尼", "以斯帖记", "斯", "约伯记", "伯", "诗篇", "诗", "箴言", "箴", "传道书", "传", "雅歌", "歌", "以赛亚书", "赛", "耶利米书", "耶", "耶利米哀歌", "哀", "以西结书", "结", "但以理书", "但", "何西阿书", "何", "约珥书", "珥", "阿摩司书", "摩", "俄巴底亚书", "俄", "约拿书", "拿", "弥迦书", "弥", "那鸿书", "鸿", "哈巴谷书", "哈", "西番雅书", "番", "哈该书", "该", "撒迦利亚书", "亚", "玛拉基书", "玛", "马太福音", "太", "马可福音", "可", "路加福音", "路", "约翰福音", "约", "使徒行传", "徒", "罗马书", "罗", "哥林多前书", "林前", "哥林多后书", "林后", "加拉太书", "加", "以弗所书", "弗", "腓立比书", "腓", "歌罗西书", "西", "帖撒罗尼迦前书", "帖前", "帖撒罗尼迦后书", "帖后", "提摩太前书", "提前", "提摩太后书", "提后", "提多书", "多", "腓利门书", "门", "希伯来书", "来", "雅各书", "雅", "彼得前书", "彼前", "彼得后书", "彼后", "约翰一书", "约一", "约壹", "约翰二书", "约二", "约贰", "约翰三书", "约三", "约参", "犹大书", "犹", "启示录", "启",
  ];
  var BIBLE_BOOKS_EN = [
    "Genesis", "Exodus", "Leviticus", "Numbers", "Deuteronomy", "Joshua", "Judges", "Ruth",
    "1 Samuel", "2 Samuel", "1 Kings", "2 Kings", "1 Chronicles", "2 Chronicles",
    "Ezra", "Nehemiah", "Esther", "Job", "Psalm", "Psalms", "Proverbs", "Ecclesiastes", "Song of Solomon", "Song of Songs",
    "Isaiah", "Jeremiah", "Lamentations", "Ezekiel", "Daniel",
    "Hosea", "Joel", "Amos", "Obadiah", "Jonah", "Micah", "Nahum", "Habakkuk", "Zephaniah", "Haggai", "Zechariah", "Malachi",
    "Matthew", "Mark", "Luke", "John", "Acts", "Romans",
    "1 Corinthians", "2 Corinthians", "Galatians", "Ephesians", "Philippians", "Colossians",
    "1 Thessalonians", "2 Thessalonians", "1 Timothy", "2 Timothy", "Titus", "Philemon",
    "Hebrews", "James", "1 Peter", "2 Peter", "1 John", "2 John", "3 John", "Jude", "Revelation",
  ];
  function bibleBooksAlt(arr) {
    return arr.slice().sort(function (a, b) { return b.length - a.length; }).join("|");
  }
  var BIBLE_ALT_ZH = bibleBooksAlt(BIBLE_BOOKS_ZH);
  var BIBLE_ALT_ZS = bibleBooksAlt(BIBLE_BOOKS_ZS);
  var BIBLE_ALT_EN = bibleBooksAlt(BIBLE_BOOKS_EN);
  // ---------------------------------------------------------------
  // Canonical book-name lookup (alias/abbreviation → full name), built directly from the same
  // flat BIBLE_BOOKS_ZH/ZS arrays above so it can never drift out of sync with them. The flat
  // arrays are laid out as consecutive groups of [fullName, abbrev, abbrev...] — 61 books with
  // exactly 1 abbreviation, then 約翰一/二/三書 (约翰一/二/三书) with 2 abbreviations each, then
  // 猶大書/啟示錄 (犹大书/启示录) with 1 abbreviation each — 66 books, 135 entries total.
  var BIBLE_BOOK_GROUP_SIZES = (function () {
    var sizes = [];
    for (var i = 0; i < 61; i++) sizes.push(2);
    sizes.push(3, 3, 3);
    sizes.push(2, 2);
    return sizes;
  })();
  function buildBookCanon(flatArr) {
    var map = {}, idx = 0;
    BIBLE_BOOK_GROUP_SIZES.forEach(function (sz) {
      var full = flatArr[idx];
      for (var j = 0; j < sz; j++) map[flatArr[idx + j]] = full;
      idx += sz;
    });
    return map;
  }
  var BIBLE_CANON_ZH = buildBookCanon(BIBLE_BOOKS_ZH);
  var BIBLE_CANON_ZS = buildBookCanon(BIBLE_BOOKS_ZS);
  // Arabic-numeral → spoken Chinese numeral (covers Bible chapter/verse numbers, max ~176).
  function numToZh(n) {
    n = parseInt(n, 10);
    if (!isFinite(n)) return String(n);
    var d = "零一二三四五六七八九";
    if (n === 0) return d[0];
    if (n < 10) return d[n];
    if (n < 20) return "十" + (n % 10 ? d[n % 10] : "");
    if (n < 100) {
      var tens = Math.floor(n / 10), ones = n % 10;
      return d[tens] + "十" + (ones ? d[ones] : "");
    }
    var hundreds = Math.floor(n / 100), rem = n % 100;
    var out = d[hundreds] + "百";
    if (rem === 0) return out;
    if (rem < 10) return out + "零" + d[rem];
    var tens2 = Math.floor(rem / 10), ones2 = rem % 10;
    if (tens2 === 1) return out + "一十" + (ones2 ? d[ones2] : "");
    return out + d[tens2] + "十" + (ones2 ? d[ones2] : "");
  }
  // Expands abbreviated scripture citations (as 小智/Sage AI's freeform replies tend to write
  // them, e.g. "太28:19-20" or "约3:16") into the fully spoken Chinese form ("馬太福音二十八章
  // 十九到二十節" / "约翰福音三章十六节") — the book content's own 55 fixed chapters never use
  // this abbreviated arabic-numeral notation (already verified: 0 occurrences in either corpus),
  // so this only ever fires on the AI companion's dynamically generated text. Runs AFTER
  // stripScriptureRefParens() on purpose: that function only recognizes the already-fully-spelled-
  // out "書卷名+中文數字+章...節" form used by the book itself, so it correctly leaves this
  // abbreviated colon/arabic form untouched — if the order were reversed, the freshly-expanded
  // citation would then look exactly like the book's own skippable footnote citations and get
  // silently stripped instead of read aloud.
  function expandScriptureRefs(text, lang) {
    if (lang !== "zh" && lang !== "zs") return text;
    var alt = lang === "zs" ? BIBLE_ALT_ZS : BIBLE_ALT_ZH;
    var canon = lang === "zs" ? BIBLE_CANON_ZS : BIBLE_CANON_ZH;
    var jie = lang === "zs" ? "节" : "節";
    if (!alt) return text;
    var out = String(text || "");
    var reColon = new RegExp("(" + alt + ")\\s*([0-9]{1,3})\\s*[:：]\\s*([0-9]{1,3})(?:\\s*[-–~]\\s*([0-9]{1,3}))?", "g");
    var reZhang = new RegExp("(" + alt + ")\\s*([0-9]{1,3})\\s*章\\s*([0-9]{1,3})(?:\\s*[至到\\-–~]\\s*([0-9]{1,3}))?\\s*" + jie + "?", "g");
    function expand(m, book, chap, v1, v2) {
      var full = canon[book] || book;
      // 詩篇／诗篇的「篇」不是「章」——中文習慣說「詩篇六十二篇八節」，不是「詩篇六十二章八節」，
      // 這是聖經書卷裡唯一的例外（其餘65卷都用「章」），所以這裡單獨判斷書卷全名來換單位詞。
      var unit = (full === "詩篇" || full === "诗篇") ? "篇" : "章";
      var s = full + numToZh(chap) + unit + numToZh(v1);
      if (v2) s += "到" + numToZh(v2);
      return s + jie;
    }
    out = out.replace(reColon, expand);
    out = out.replace(reZhang, expand);
    return out;
  }
  // Strips emoji (and the invisible variation-selector/ZWJ codepoints that often ride along with
  // them) before TTS — 小智/Sage AI's replies sometimes end a sentence with a friendly emoji
  // (😊🙏✨❤️👍 etc.), which TTS engines otherwise mangle into an awkward spoken word/noise.
  // Deliberately narrow ranges (BMP Dingbats/Misc Symbols/Misc Symbols&Arrows + the supplementary-
  // plane pictograph blocks used by nearly all emoji) so this never touches meaningful punctuation
  // or symbols actually used in the book's own text (e.g. "→" U+2192 is in the Arrows block,
  // U+2190–21FF, which is intentionally NOT included here).
  var EMOJI_RE = /[\u2600-\u27BF\u2B00-\u2BFF\uFE0F\u200D]|[\uD83C-\uD83E][\uDC00-\uDFFF]/g;
  function stripEmoji(text) {
    return String(text || "").replace(EMOJI_RE, "").replace(/[ \t]{2,}/g, " ");
  }
  function stripScriptureRefParens(text, lang) {
    var alt = lang === "en" ? BIBLE_ALT_EN : (lang === "zs" ? BIBLE_ALT_ZS : BIBLE_ALT_ZH);
    if (!alt) return text;
    var hasBookDigit = new RegExp("(" + alt + ")\\s*[0-9一二三四五六七八九十百千]");
    var refToken = lang === "en"
      ? new RegExp("(" + alt + ")\\s+[0-9]{1,3}\\s*[:：]\\s*[0-9]{1,3}(?:\\s*[-–~]\\s*[0-9]{1,3})?", "g")
      : new RegExp("(" + alt + ")\\s*(?:[0-9]{1,3}\\s*[:：]\\s*[0-9]{1,3}(?:\\s*[-–~至到]\\s*[0-9]{1,3})?(?:\\s*[:：]\\s*[0-9]{1,3})?|[一二三四五六七八九十百千0-9]+\\s*[章篇]\\s*[一二三四五六七八九十百千0-9]*(?:\\s*[至到\\-–~]\\s*[一二三四五六七八九十百千0-9]+)?\\s*[節节]?)", "g");
    return String(text || "").replace(/\s?[（(]([^（）()]*)[）)]/g, function (m, inner) {
      if (!hasBookDigit.test(inner)) return m; // no "book name + number" inside → not a reference, leave untouched
      var t = inner.replace(refToken, "");
      // NOTE: this connector-cleanup list must cover BOTH Traditional and Simplified forms of
      // every particle (與/与, 見/见, 節/节, 參/参, …) — a Simplified-only leftover here used to
      // make the SC edition wrongly conclude "something meaningful remains" and keep the whole
      // parenthetical un-stripped, even though the reference token itself had matched fine.
      t = lang === "en" ? t.replace(/\b(and|cf|see)\b/gi, "") : t.replace(/[、，,;；和與与及節节章篇上下至到參参见見cf]/gi, "");
      t = t.replace(/[\s\-–~:：0-9]/g, ""); // 剩下只有數字（如「25:10,13」的 13）也算出處
      return t.length ? m : ""; // anything meaningful left over → keep the whole parenthetical as-is
    });
  }

  function ttsPronounceFix(text) {
    if (!text) return text;
    var out = String(text);
    out = stripEmoji(out);
    out = stripScriptureRefParens(out, state.lang);
    out = expandScriptureRefs(out, state.lang);
    if (state.lang === "zh" || state.lang === "zs") {
      TTS_DIGIT_FIXES.forEach(function (pair) { out = out.replace(pair[0], pair[1]); });
      TTS_WEI_DA_FIX.forEach(function (pair) { out = out.replace(pair[0], pair[1]); });
      out = out.replace(TTS_ENUM_FIX, "第$1，");
    } else if (state.lang === "en") {
      TTS_DIGIT_FIXES_EN.forEach(function (pair) { out = out.replace(pair[0], pair[1]); });
    }
    if (state.lang !== "zh" && state.lang !== "zs") return out;
    var v = ttsVoiceName(), tw = /zh-TW/.test(v);
    out = pre321(out);
    PRON_SHARED.forEach(function (f) { out = out.replace(f[0], f[1]); });
    if (state.lang === "zh" && !tw) PRON_TW.forEach(function (f) { out = out.replace(f[0], f[1]); });
    if (state.lang === "zs" && tw) PRON_CN.forEach(function (f) { out = out.replace(f[0], f[1]); });
    out = out.replace(/([長长掌])子/g, "$1紫");
    return out;
  }

  // `curKey` identifies WHAT is currently playing ("ch:ch01" for a chapter, "msg:<id>" for
  // one companion reply) so any number of 🔊 buttons across the app can each independently
  // know whether they're the one that's active, instead of there being only one hardcoded
  // chapter-toolbar button.
  var spk = {
    supported: (typeof window !== "undefined" && "speechSynthesis" in window),
    active: false, paused: false, loading: false, mode: "", queue: [], idx: 0, token: 0, curKey: null, audio: null, title: "",
    // queueEls[i] is the DOM element (a ".sent" span, or a deeper-card's question span) that
    // corresponds to queue[i], for the chapter read-along highlight/auto-scroll feature — null
    // for a synthetic narration item (a heading, or the "想更深" lead-in phrase) that has no
    // single on-screen sentence to highlight. Left as [] for non-chapter readings (companion
    // chat replies have no per-sentence DOM spans), which the highlight code treats as "no
    // element for any index" — read-along highlighting simply never activates for those.
    queueEls: [],
  };

  // ---------------------------------------------------------------
  // Read-along: highlight the sentence currently being read + smoothly auto-scroll it into
  // view, for chapter reading only (spk.queueEls carries the DOM mapping — see comment above).
  // A soft rounded box-shadow (not `background`) is used for the highlight so it never fights
  // the existing tap-to-highlight color system for the `background` CSS property — both can be
  // visible on the same sentence at once (a user-highlighted sentence currently being read gets
  // both its saved color AND the reading ring).
  // ---------------------------------------------------------------
  var RA_MANUAL_SCROLL_COOLDOWN_MS = 4000; // how long a manual scroll suppresses auto-scroll
  var raState = { curEl: null, userScrollUntil: 0, listening: false };
  function raClearHighlight() {
    if (raState.curEl) { try { raState.curEl.classList.remove("tts-reading"); } catch (e) {} }
    raState.curEl = null;
  }
  function raScrollTo(el) {
    if (!el) return;
    if (Date.now() < raState.userScrollUntil) return; // user is actively scrolling on their own — don't fight them
    try { el.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) {}
  }
  // Manual-scroll detection listens for real user-gesture events (wheel / touch drag / the
  // scroll-relevant keys) rather than the generic "scroll" event. A plain "scroll" listener
  // can't tell our own scrollIntoView call apart from the user's own scrolling — both fire the
  // same event — but wheel/touchmove/keydown only ever happen from an actual person touching
  // the trackpad, mouse wheel, screen, or keyboard, so there's no race to guard against.
  var RA_SCROLL_KEYS = { ArrowUp: 1, ArrowDown: 1, PageUp: 1, PageDown: 1, Home: 1, End: 1, " ": 1, Spacebar: 1 };
  function raOnManualGesture() {
    raState.userScrollUntil = Date.now() + RA_MANUAL_SCROLL_COOLDOWN_MS;
  }
  function raOnKeyDown(e) {
    if (e && RA_SCROLL_KEYS[e.key]) raOnManualGesture();
  }
  function raStartListening() {
    if (raState.listening) return;
    raState.listening = true;
    window.addEventListener("wheel", raOnManualGesture, { passive: true });
    window.addEventListener("touchmove", raOnManualGesture, { passive: true });
    window.addEventListener("keydown", raOnKeyDown);
  }
  function raStopListening() {
    if (!raState.listening) return;
    raState.listening = false;
    window.removeEventListener("wheel", raOnManualGesture);
    window.removeEventListener("touchmove", raOnManualGesture);
    window.removeEventListener("keydown", raOnKeyDown);
  }
  // Called on pause/resume/stop — clears any stale "user just scrolled, stay back" suppression
  // so highlight/scroll behavior always starts clean relative to whatever the playback state
  // just changed to, rather than inheriting a cooldown set up before the pause.
  function raReset() {
    raState.userScrollUntil = 0;
  }
  function spkOnItemStart(idx) {
    try { miniPlayerUpdate(); } catch (e) {}
    var el = (spk.queueEls && spk.queueEls[idx]) || null;
    if (el === raState.curEl) return; // already the highlighted one — nothing to do
    raClearHighlight();
    if (!el) return; // a synthetic narration item (heading / 想更深 lead-in) — nothing to highlight
    try { el.classList.add("tts-reading"); } catch (e) { return; }
    raState.curEl = el;
    raScrollTo(el);
  }

  function spkGetAudio() {
    if (!spk.audio) {
      spk.audio = new Audio();
      spk.audio.preload = "auto"; ttsApplyRate(spk.audio);
      try { spk.audio.playsInline = true; spk.audio.setAttribute("playsinline", ""); } catch (e) {}
    }
    return spk.audio;
  }
  function stripHtml(html) {
    var div = document.createElement("div");
    div.innerHTML = html || "";
    return (div.textContent || div.innerText || "").replace(/\s+/g, " ").trim();
  }
  // split plain text into speakable sentence-sized chunks (CJK + English enders).
  // Chunks are merged up to ~120 chars before cutting (not just at the first sentence-ender)
  // so a reading has fewer, longer pieces — fewer audio-source swaps, which is what actually
  // sounds like a "join" between chunks — matching the sister app 晨讀321's own chunking size.
  function spkChunks(text) {
    var t = String(text || "").replace(/\s+/g, " ").trim();
    if (!t) return [];
    var enders = "。！？；\n";
    var out = [], buf = "";
    for (var i = 0; i < t.length; i++) {
      buf += t[i];
      if (enders.indexOf(t[i]) >= 0 && buf.length >= 120) { out.push(buf); buf = ""; }
    }
    if (buf.trim()) out.push(buf);
    var fin = [];
    out.forEach(function (s) {
      if (/[a-zA-Z]/.test(s) && s.length > 260) {
        s.split(/(?<=[.!?])\s+/).forEach(function (p) { if (p.trim()) fin.push(p.trim()); });
      } else {
        fin.push(s);
      }
    });
    var out2 = [];
    fin.forEach(function (s) {
      while (s.length > 320) { out2.push(s.slice(0, 320)); s = s.slice(320); }
      if (s) out2.push(s);
    });
    return out2.length ? out2 : [t];
  }
  // 帶入「想更深」時，用自然口吻的引言句，而不是把題目/內容直接接在正文後面唸。
  var DEEPER_SPEAK_LEAD = {
    zh: "我們一起來想更深一點。",
    zs: "我们一起来想更深一点。",
    en: "Let's pause for a moment and think a bit deeper.",
  };
  // 確保每一段唸完都有明確的句尾標點，讓朗讀在段落／小標題／想更深之間有自然的停頓，
  // 而不是把不相干的句子直接黏在一起唸。
  function ttsEnsureEnd(s) {
    s = String(s || "").trim();
    if (!s) return "";
    if (!/[。！？；.!?;]$/.test(s)) s += (state.lang === "en" ? "." : "。");
    return s;
  }
  // English section headings are numbered "1. The Night…", "2. Emptying Himself…" — reading
  // the leading digit literally sounds robotic, so for English only, a leading "N. " is
  // swapped for its spoken ordinal ("First, The Night…"), matching the zh/zs TTS_ENUM_FIX's
  // "一、"→"第一，" treatment of the exact same fixed 10-section headings.
  var EN_ORDINALS = ["Zeroth", "First", "Second", "Third", "Fourth", "Fifth", "Sixth", "Seventh", "Eighth", "Ninth", "Tenth", "Eleventh", "Twelfth"];
  function ttsHeadingOrdinal(heading) {
    if (state.lang !== "en") return heading;
    var m = /^(\d{1,2})\.\s*/.exec(heading || "");
    if (!m) return heading;
    var n = parseInt(m[1], 10);
    var word = EN_ORDINALS[n] || (n + ".");
    return word + ", " + heading.slice(m[0].length);
  }
  function chapterSpeakChunks(ch) {
    var d = D();
    var bank = d.deeperBank || {};
    var anchors = ch.deeper || {};
    var lead = DEEPER_SPEAK_LEAD[state.lang] || DEEPER_SPEAK_LEAD.zh;
    function deeperSpeak(ids) {
      if (!ids || !ids.length) return "";
      var out = "";
      ids.forEach(function (id) {
        var it = bank[id];
        if (!it) return;
        out += " " + lead + " " + ttsEnsureEnd(it.q) + " " + ttsEnsureEnd(it.a);
      });
      return out;
    }
    var parts = [ttsEnsureEnd(stripHtml(ch.intro))];
    parts.push(deeperSpeak(anchors["intro"]));
    (ch.sections || []).forEach(function (s) {
      if (s.heading) parts.push(ttsEnsureEnd(ttsHeadingOrdinal(s.heading)));
      parts.push(ttsEnsureEnd(stripHtml(s.html)));
      parts.push(deeperSpeak(anchors[String(s.no)]));
    });
    return spkChunks(ttsPronounceFix(parts.join(" ")));
  }
  /* ── v2.60 移植（-rf1105）：朗讀速度三檔、雲端失敗回復、看門狗、上一段下一段、睡前定時 ── */
  var WD_RE = /^(請查考原文字義|请查考原文字义|Please explain the original-language meaning)/;
  var ttsDownUntil = 0;
  function ttsRatePct() { var r = state.user.ttsRate; return r === "slow" ? "-15%" : (r === "fast" ? "+15%" : "+0%"); }
  /* sp1222：真人語音一律以正常語速（+0%）向雲端合成，快慢改由手機端 playbackRate 調整（音調不變）；倍率由 ttsRatePct() 解析 */
  function ttsApplyRate(el) {
    try {
      var p = parseFloat(ttsRatePct()), f = 1 + (isFinite(p) ? p : 0) / 100; if (!(f > 0)) f = 1;
      el.defaultPlaybackRate = f; el.playbackRate = f;
      el.preservesPitch = true; el.webkitPreservesPitch = true; el.mozPreservesPitch = true;
    } catch (e) {}
  }
  function ttsPbRate(el) { try { var r = (el || spk.audio || {}).playbackRate; return r > 0 ? r : 1; } catch (e) { return 1; } }
  function ttsRateNative() { var r = state.user.ttsRate; return r === "slow" ? 0.85 : (r === "fast" ? 1.15 : 1); }
  var ttsWd = null;
  function ttsWdClear() { if (ttsWd) { clearTimeout(ttsWd); ttsWd = null; } }
  function ttsWdArm(tok, i, ms, fn) { ttsWdClear(); ttsWd = setTimeout(function () { ttsWd = null; if (tok === spk.token && spk.active && !spk.paused && spk.idx === i) fn(); }, ms); }
  function spkJump(d) {
    if (!spk.active || !spk.queue.length) return false;
    var to = Math.max(0, Math.min(spk.queue.length - 1, spk.idx + d));
    ttsWdClear(); spk.token++; var tk = spk.token; spk.idx = to; spk.paused = false;
    try { var au = spkGetAudio(); au.onended = null; au.onerror = null; au.ontimeupdate = null; au.pause(); } catch (e) {}
    try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {}
    raReset();
    if (spk.mode === "native") spkPlayNativeQueue(tk); else { spk.loading = true; updateSpeakButtons(); spkAdvanceAzure(tk); }
    return true;
  }
  var SLEEP_MIN = [0, 15, 30, 60], sleepMode = 0, sleepT = null;
  function sleepClear() { if (sleepT) { clearTimeout(sleepT); sleepT = null; } sleepMode = 0; }
  function sleepFire() {
    sleepT = null; var au = spk.audio, v = 1;
    var tm = setInterval(function () {
      v -= 0.2; try { if (au && v > 0) au.volume = Math.max(0, v); } catch (e) {}
      if (v <= 0.001) { clearInterval(tm); spkStopAll(); try { if (au) au.volume = 1; } catch (e) {} }
    }, 1000);
  }
  function sleepCycle() {
    if (sleepT) { clearTimeout(sleepT); sleepT = null; }
    sleepMode = (sleepMode + 1) % SLEEP_MIN.length;
    if (sleepMode) sleepT = setTimeout(sleepFire, SLEEP_MIN[sleepMode] * 60000);
    uiToast(sleepMode ? L3(SLEEP_MIN[sleepMode] + " 分鐘後停止朗讀", "Will stop in " + SLEEP_MIN[sleepMode] + " min") : L3("已取消睡前定時", "Sleep timer off"));
    miniPlayerUpdate();
  }
  function ttsVoiceName() {
    var opts = TTS_VOICE_OPTIONS[state.lang] || TTS_VOICE_OPTIONS.zh;
    var chosenId = (state.user.ttsVoice && state.user.ttsVoice[state.lang]) || TTS_VOICE_DEFAULT[state.lang] || opts[0].id;
    var found = null;
    for (var i = 0; i < opts.length; i++) { if (opts[i].id === chosenId) { found = opts[i]; break; } }
    return (found || opts[0]).voice;
  }
  function setTtsVoice(lang, id) {
    if (!state.user.ttsVoice) state.user.ttsVoice = {};
    state.user.ttsVoice[lang] = id;
    saveUser();
    if (spk.active) spkStopAll(); // voice just changed — any in-progress playback was using the old one
  }

  // ---------------------------------------------------------------
  // Pre-download-ahead + progressive playback + background playback.
  //
  // Only the FIRST chunk needs to finish downloading before reading starts — there's no
  // "wait for the whole chapter" delay any more. While that first chunk plays, the next
  // couple of chunks are already being fetched in the background (a lookahead window, not
  // one-at-a-time-on-demand), so by the time the current chunk's audio ends, the next one
  // is normally already sitting in memory — that lookahead is what actually fixes the
  // reported "斷斷續續" choppiness (a live network round-trip used to sit between every
  // chunk because the old version only started fetching chunk N+1 once chunk N had already
  // finished playing). Every chunk fetched is also cached on-device via the Cache Storage
  // API, so replaying the same reading later — even offline — needs no network at all. A
  // single long-lived <audio> element is reused for every chunk (its src is swapped, the
  // element itself never recreated) — that's what lets iOS keep audio going in the
  // background / on the lock screen, backed by the MediaSession wiring below.
  // ---------------------------------------------------------------
  var TTS_AUDIO_CACHE = "l321-tts-audio-v3";
  // v1.3.16: chapter reading now queues one chunk per SENTENCE (for the read-along highlight
  // feature) instead of merging several sentences into one longer chunk — individual sentences
  // are shorter/quicker to play than the old merged chunks, so the lookahead window is widened
  // from 2 to 4 to give the prefetch more of a head start against that shorter per-item playback
  // time (keeps the "next chunk is already cached by the time it's needed" guarantee that fixed
  // the original 斷斷續續 choppiness in v1.3.4/v1.3.5).
  var TTS_LOOKAHEAD = 4; // how many chunks beyond the one currently playing to keep pre-fetched
  function ttsCacheKeyFor(voice, rate, text) {
    // Cache Storage keys on a Request/URL, not a hash — synthesize one deterministically
    // from voice+rate+text (no hashing library needed) so identical text always maps to
    // the same cache entry, and a changed voice/rate never collides with an old one.
    var h = 0;
    for (var i = 0; i < text.length; i++) { h = ((h << 5) - h + text.charCodeAt(i)) | 0; }
    return TTS_ENDPOINT + "?voice=" + encodeURIComponent(voice) + "&rate=" + encodeURIComponent(rate) + "&h=" + h + "&n=" + text.length;
  }
  // In-flight de-dupe: the chunk currently being "stepped to" and the background lookahead
  // prefetch can otherwise both go to fetch the very same not-yet-cached piece at once —
  // this makes the second caller just await the first call's own promise instead of firing
  // a duplicate network request.
  var TTS_INFLIGHT = {};
  // v1.3.14／v1.3.15：使用者反映「開啟App後切換到簡體版」朗讀常常直接變成裝置內建的機械音，
  // 抓不到真人語音（雲帆）；但接著切到繁體版很快就能聽到真人語音（雲哲），這時候再切回簡體版
  // 也能聽到雲帆了。這個「一整個App session裡永遠只有第一次朗讀請求會失敗、之後不管切到哪個
  // 語言都正常」的模式，很清楚指向問題出在Worker本身「被叫醒」的冷啟動延遲——第一次呼叫要
  // 花比較久時間把底層跟Azure的連線／授權建立起來，跟使用者選的是哪個語言／哪個聲音無關。
  // v1.3.14先加了「失敗後等一下重試一次」，但實測這樣還不夠（重試的等待時間或次數不足以
  // 撐過真正的冷啟動）。v1.3.15雙管齊下：(1)重試次數加到2次、等待時間也拉長且遞增
  // （800ms、1600ms），給冷啟動更多機會恢復；(2)App一開啟就在背景先送一個小小的「暖身」
  // 請求到語音伺服器（不等結果、不影響任何畫面或播放），提早把冷啟動的延遲吃掉，讓使用者
  // 真正點下🔊朗讀的時候，Worker多半已經醒了。
  var TTS_RETRY_DELAYS_MS = [800, 1600];
  function yunFetchOnce(voice, rate, piece, ms) {
    var ctrl = (typeof AbortController !== "undefined" && ms) ? new AbortController() : null;
    var tm = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, ms) : null;
    return fetch(TTS_ENDPOINT, {
      method: "POST",
      signal: ctrl ? ctrl.signal : undefined,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ voice: voice, rate: rate, sil: spkTalk ? TTS_SIL_TALK[0] : TTS_SIL_SENTENCE, silc: spkTalk ? TTS_SIL_TALK[1] : TTS_SIL_COMMA, sile: spkTalk ? TTS_SIL_TALK[2] : TTS_SIL_ENUM, text: piece }),
    }).then(function (res) {
      if (tm) clearTimeout(tm);
      if (!res.ok) throw new Error("TTS HTTP " + res.status);
      return res;
    }, function (e) { if (tm) clearTimeout(tm); throw e; });
  }
  function yunFetchWithRetry(voice, rate, piece, quick) {
    function attempt(delaysLeft, lastErr) {
      if (!delaysLeft.length) return yunFetchOnce(voice, rate, piece, 15000); // final try — let its own rejection propagate
      return yunFetchOnce(voice, rate, piece, 15000).catch(function (err) {
        return new Promise(function (resolve) { setTimeout(resolve, delaysLeft[0]); })
          .then(function () { return attempt(delaysLeft.slice(1), err); });
      });
    }
    // 快速模式（第一段或雲端剛失敗過）：只試一次、6 秒逾時；任何失敗都暫停雲端 20 秒，直接用裝置語音
    var pr = quick ? yunFetchOnce(voice, rate, piece, 6000) : attempt(TTS_RETRY_DELAYS_MS.slice(), null);
    return pr.catch(function (e) { ttsDownUntil = Date.now() + 20000; throw e; });
  }
  // Fire-and-forget "warm up" ping — sent once as soon as the app boots, well before the user
  // ever taps 🔊, so a slow first connection to the Worker (see comment above) has already
  // happened in the background by the time a real reading is requested. Uses a throwaway
  // one-character piece of text with the current language's default voice; result (success or
  // failure) is silently ignored either way — this must never surface an error or delay boot.
  function ttsWarmUp() {
    try {
      var opts = TTS_VOICE_OPTIONS[state.lang] || TTS_VOICE_OPTIONS.zh;
      var defId = TTS_VOICE_DEFAULT[state.lang] || (opts[0] && opts[0].id);
      var found = null;
      for (var i = 0; i < opts.length; i++) { if (opts[i].id === defId) { found = opts[i]; break; } }
      var voice = (found || opts[0]).voice;
      yunFetchOnce(voice, "+0%", "。").catch(function () {});
    } catch (e) {}
  }
  function yunFetchBuffer(piece, quick) {
    var voice = ttsVoiceName(), rate = "+0%";   /* sp1222：雲端固定正常語速，快取鍵共用 */
    var key = ttsCacheKeyFor(voice, rate + (spkTalk ? "|talk" : ""), piece);
    if (TTS_INFLIGHT[key]) return TTS_INFLIGHT[key];
    var canCache = ("caches" in window) && ("Request" in window);
    var req = canCache ? new Request(key) : null;
    var openCache = canCache ? caches.open(TTS_AUDIO_CACHE).catch(function () { return null; }) : Promise.resolve(null);
    var p = openCache.then(function (cache) {
      var matchP = (cache && req) ? cache.match(req) : Promise.resolve(null);
      return matchP.then(function (cached) {
        if (cached) return cached.arrayBuffer();
        if (Date.now() < ttsDownUntil) return Promise.reject(new Error("cloud paused"));
        return yunFetchWithRetry(voice, rate, piece, quick).then(function (res) {
          ttsDownUntil = 0;
          var resForCache = (cache && req) ? res.clone() : null;
          return res.arrayBuffer().then(function (buf) {
            // Wait for the cache write to actually land before resolving — otherwise an
            // immediate re-read (e.g. re-opening the same chapter right away) can race
            // ahead of the write and miss the cache even though this exact chunk was just
            // fetched a moment ago.
            if (resForCache) {
              return Promise.resolve(cache.put(req, resForCache)).catch(function () {}).then(function () { return buf; });
            }
            return buf;
          });
        });
      });
    });
    p.then(function () { delete TTS_INFLIGHT[key]; }, function () { delete TTS_INFLIGHT[key]; });
    TTS_INFLIGHT[key] = p;
    return p;
  }
  // Makes sure the chunks from spk.idx up to +TTS_LOOKAHEAD are already being fetched (fire
  // and forget — failures here are silently ignored, spkAdvanceAzure will hit the same
  // network error again for real, in order, when it actually gets to that chunk).
  function ttsPrefetchAhead(myToken) {
    for (var d = 1; d <= TTS_LOOKAHEAD; d++) {
      var i = spk.idx + d;
      if (i >= spk.queue.length) break;
      (function (piece) {
        yunFetchBuffer(piece, !!spk.failed).catch(function () {});
      })(spk.queue[i]);
    }
    void myToken; // kept for symmetry/future use — prefetch itself is token-agnostic (its results just sit in cache)
  }
  // Plays spk.queue[spk.idx], then on "ended" advances to the next chunk — reusing the same
  // <audio> element throughout. Combined with ttsPrefetchAhead() above, only the very first
  // chunk is ever waited on "cold"; every later chunk is normally already fetched by the
  // time it's needed.
  document.addEventListener("visibilitychange", function () {
    // 切到背景或鎖屏：多預抓幾段，讓背景裡一路唸下去不用等網路
    if (document.hidden && spk.active && spk.mode !== "native") {
      for (var d = 1; d <= 16 && spk.idx + d < spk.queue.length; d++) { (function (p) { yunFetchBuffer(p).catch(function () {}); })(spk.queue[spk.idx + d]); }
    }
  });
  function spkAdvanceAzure(myToken) {
    if (myToken !== spk.token) return;
    if (spk.idx >= spk.queue.length) { spkStopAll(); return; }
    var first = (spk.idx === 0);
    var piece = spk.queue[spk.idx];
    spk.loading = first;
    if (first) updateSpeakButtons();
    yunFetchBuffer(piece, first || !!spk.failed).then(function (buf) {
      if (myToken !== spk.token) return;
      spk.failed = false;
      spk.loading = false;
      ttsPrefetchAhead(myToken);
      var url;
      try { url = URL.createObjectURL(new Blob([buf], { type: "audio/mpeg" })); } catch (e) { spkStopAll(); return; }
      var a = spkGetAudio();
      var oldSrc = a.src;
      a.onended = null; a.onerror = null; a.ontimeupdate = null;
      ttsApplyRate(a);   /* sp1222：設 src 之前套語速 */
      a.src = url;
      if (oldSrc) { try { URL.revokeObjectURL(oldSrc); } catch (e) {} }
      var wi = spk.idx;
      a.ontimeupdate = function () {
        if (myToken !== spk.token || spk.idx !== wi) return;
        var dd = a.duration;
        if (dd && isFinite(dd) && dd > 0) ttsWdArm(myToken, wi, Math.max(3000, (dd - a.currentTime) * 1000 / ttsPbRate(a) + 5000), function () { spk.idx++; spkAdvanceAzure(myToken); });
      };
      ttsWdArm(myToken, wi, Math.min(120000, Math.max(15000, piece.length * 480 / ttsPbRate(a) + 10000)), function () { spk.idx++; spkAdvanceAzure(myToken); });
      a.onended = function () { ttsWdClear(); a.ontimeupdate = null; if (myToken === spk.token) { spk.idx++; spkAdvanceAzure(myToken); } };
      a.onerror = function () {
        if (myToken !== spk.token) return;
        if (first) { spk.mode = "native"; spkPlayNativeQueue(myToken); }
        else { spk.idx++; spkAdvanceAzure(myToken); } // a mid-reading chunk failed to decode — skip it, keep going
      };
      if (first) setupMediaSession(spk.title);
      try { if ("mediaSession" in navigator) navigator.mediaSession.playbackState = "playing"; } catch (e) {}
      spkOnItemStart(spk.idx); // read-along: highlight + auto-scroll this chunk's sentence, if it has one
      var p = a.play();
      if (p && p.catch) {
        p.catch(function () {
          if (myToken !== spk.token) return;
          if (first) { spk.mode = "native"; spkPlayNativeQueue(myToken); }
          else { spk.idx++; spkAdvanceAzure(myToken); }
        });
      }
      updateSpeakButtons();
    }).catch(function () {
      if (myToken !== spk.token) return;
      spk.failed = true;
      spk.loading = false;
      if (first) { spk.mode = "native"; spkPlayNativeQueue(myToken); }
      else { spk.idx++; spkAdvanceAzure(myToken); } // network hiccup mid-reading — skip this one, don't hard-stop
    });
  }
  function setupMediaSession(title) {
    try {
      if (!("mediaSession" in navigator) || typeof MediaMetadata === "undefined") return;
      navigator.mediaSession.metadata = new MediaMetadata({ title: title || t().brand, artist: t().brand });
      navigator.mediaSession.playbackState = "playing";
      navigator.mediaSession.setActionHandler("play", function () { try { spkGetAudio().play(); } catch (e) {} });
      navigator.mediaSession.setActionHandler("pause", function () { try { spkGetAudio().pause(); } catch (e) {} });
      navigator.mediaSession.setActionHandler("stop", function () { spkStopAll(); });
      try { navigator.mediaSession.setActionHandler("previoustrack", function () { spkJump(-1); }); navigator.mediaSession.setActionHandler("nexttrack", function () { spkJump(1); }); } catch (e2) {}
    } catch (e) {}
  }
  // Every 🔊 button in the currently-rendered view (the chapter toolbar's, or one per
  // companion reply) carries a data-speak-key; whichever one matches spk.curKey shows
  // playing/paused, every other one shows idle — so any number of them can coexist.
  // ── 背景朗讀：迷你播放列（標題・第 n/N 段・暫停／繼續・停止），換頁也繼續唸 ──
  function miniPlayerUpdate() {
    var bar = qs("#miniPlayer");
    if (!spk.active) { if (bar) bar.remove(); return; }
    if (!bar) {
      bar = document.createElement("div"); bar.id = "miniPlayer";
      bar.innerHTML = '<button type="button" class="mp-t" id="mpGo"></button><button type="button" class="mp-b" id="mpPP"></button><button type="button" class="mp-b" id="mpSleep" aria-label="sleep timer">⏲</button><button type="button" class="mp-b" id="mpStop" aria-label="stop">■</button>';
      document.body.appendChild(bar);
      qs("#mpPP").addEventListener("click", function () { if (spk.curKey) speakToggle(spk.curKey, function () { return []; }, spk.title); });
      qs("#mpStop").addEventListener("click", function () { spkStopAll(); });
      qs("#mpSleep").addEventListener("click", function () { sleepCycle(); });
      qs("#mpGo").addEventListener("click", function () {
        var k = spk.curKey || "";
        if (k.indexOf("ch:") === 0) navigate("#/course/" + k.slice(3)); else if (k.indexOf("msg:") === 0) navigate("#/companion");
      });
    }
    var n = spk.queue.length, i = Math.min(spk.idx + 1, n);
    qs("#mpGo").innerHTML = '<span class="mp-ic">🎧</span><span class="mp-tt">' + esc(spk.title || t().brand) + '</span><span class="mp-n">' + (n ? i + "/" + n : "") + '</span>';
    var slb = qs("#mpSleep"); if (slb) { slb.textContent = "⏲" + (sleepMode ? SLEEP_MIN[sleepMode] : ""); slb.classList.toggle("on", sleepMode > 0); }
    qs("#mpPP").textContent = spk.loading ? "⏳" : (spk.paused ? "▶" : "⏸");
  }
  function updateSpeakButtons() {
    miniPlayerUpdate();
    qsa("[data-speak-key]").forEach(function (btn) {
      var key = btn.getAttribute("data-speak-key");
      if (spk.active && spk.curKey === key) {
        if (spk.loading) {
          btn.setAttribute("data-state", "loading"); btn.textContent = "⏳"; btn.setAttribute("aria-label", t().ttsLoading);
          return;
        }
        btn.setAttribute("data-state", spk.paused ? "paused" : "playing");
        btn.textContent = spk.paused ? "▶" : "⏸";
        btn.setAttribute("aria-label", spk.paused ? t().resumeAloud : t().pauseAloud);
      } else {
        btn.setAttribute("data-state", "idle");
        btn.textContent = "🔊";
        btn.setAttribute("aria-label", t().readAloud);
      }
    });
  }
  function spkStopAll() {
    spk.token++; ttsWdClear(); sleepClear();
    spk.active = false; spk.paused = false; spk.loading = false; spk.mode = ""; spk.queue = []; spk.queueEls = []; spk.idx = 0; spk.curKey = null; spk.title = "";
    try {
      if (spk.audio) {
        spk.audio.pause(); spk.audio.onended = null; spk.audio.onerror = null;
        if (spk.audio.src) { URL.revokeObjectURL(spk.audio.src); spk.audio.removeAttribute("src"); }
      }
    } catch (e) {}
    try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {}
    try { if ("mediaSession" in navigator) navigator.mediaSession.playbackState = "none"; } catch (e) {}
    raClearHighlight();
    raReset();
    raStopListening();
    updateSpeakButtons();
  }
  function spkPlayNativeQueue(myToken) {
    if (myToken !== spk.token || spk.paused) return;
    if (spk.idx >= spk.queue.length) { spkStopAll(); return; }
    if (!spk.supported) { spkStopAll(); uiToast(t().ttsUnsupported); return; }
    var utter = new SpeechSynthesisUtterance(spk.queue[spk.idx]);
    utter.lang = state.lang === "en" ? "en-US" : (state.lang === "zs" ? "zh-CN" : "zh-TW");
    utter.rate = ttsRateNative();
    var ni = spk.idx;
    utter.onend = function () { ttsWdClear(); if (myToken === spk.token && !spk.paused) { spk.idx++; spkPlayNativeQueue(myToken); } };
    utter.onerror = function () { ttsWdClear(); if (myToken === spk.token) spkStopAll(); };
    ttsWdArm(myToken, ni, Math.min(120000, Math.max(15000, spk.queue[ni].length * 480 / (utter.rate || 1) + 10000)), function () { try { window.speechSynthesis.cancel(); } catch (e) {} spk.idx++; spkPlayNativeQueue(myToken); });
    spkOnItemStart(spk.idx); // read-along: highlight + auto-scroll, same as the Azure-voice path
    try { window.speechSynthesis.speak(utter); } catch (e) { spkStopAll(); }
  }
  // key: a string identifying what's playing ("ch:ch01" / "msg:<id>") so its button(s) can
  // be found again later. buildQueue(): returns the array of text chunks to speak. title:
  // shown on the lock-screen "now playing" card via MediaSession. queueEls (optional): the
  // parallel array of DOM elements for the read-along highlight — see the `spk.queueEls` comment.
  function speakStart(key, queue, title, queueEls) {
    spk.token++;
    var myToken = spk.token;
    if (!queue || !queue.length) return;
    spk.queue = queue; spk.queueEls = queueEls || []; spk.idx = 0; spk.active = true; spk.paused = false; spk.loading = true; spk.curKey = key; spk.mode = "azure"; spk.title = title || "";
    if (spk.queueEls.length) raStartListening(); else raStopListening();
    updateSpeakButtons();
    spkAdvanceAzure(myToken);
  }
  // buildQueueEls (optional): companion how buildQueue() supplies its parallel DOM-mapping —
  // called once, right alongside buildQueue(), only when starting a NEW reading (not on a
  // pause/resume toggle of an already-active one).
  function speakToggle(key, buildQueue, title, buildQueueEls) {
    if (spk.active && spk.curKey === key) {
      spk.paused = !spk.paused;
      raReset(); // fresh scroll-suppression state across the pause/resume boundary
      if (spk.paused) {
        if (spk.mode === "native") { try { window.speechSynthesis.pause(); } catch (e) {} }
        else { try { spkGetAudio().pause(); } catch (e) {} }
      } else {
        if (spk.mode === "native") { try { window.speechSynthesis.resume(); } catch (e) {} spkPlayNativeQueue(spk.token); }
        else { try { spkGetAudio().play(); } catch (e) {} }
        // resuming — re-center on the current sentence in case the user scrolled away from it
        // while paused (the highlight itself was never removed, so nothing to re-apply there).
        var curEl = (spk.queueEls && spk.queueEls[spk.idx]) || null;
        if (curEl) raScrollTo(curEl);
      }
      updateSpeakButtons();
    } else {
      spkStopAll();
      spkTalk = false; // 小智回答的 buildQueue 會自己改成說話節奏
      var queue = buildQueue();
      var els = buildQueueEls ? buildQueueEls() : [];
      speakStart(key, queue, title, els);
    }
  }
  // Walks the ALREADY-RENDERED ".reader" DOM (built by renderChapter()'s sentence-splitting
  // pass, same one the tap-to-highlight feature uses) in document order, building the
  // read-along queue directly from real on-screen elements rather than re-deriving sentence
  // boundaries from the raw chapter data — this guarantees every queue item maps to the exact
  // sentence span the user sees, with zero risk of drifting out of sync with how ".sent" spans
  // are actually split (SENT_END_RE, quote-handling, etc. all live in one place). A heading or
  // a "想更深" lead-in phrase has no single on-screen sentence, so those become "synthetic"
  // items (still spoken, just with a null DOM element — no highlight for them). Memoized per
  // speakToggleForChapter() call so buildQueue()/buildQueueEls() below always agree, even
  // though they're invoked as two separate callbacks.
  function buildChapterReadAlongQueue() {
    var readerEl = qs(".reader");
    var texts = [], els = [];
    function pushItem(raw, el) {
      var fixed = ttsPronounceFix(ttsEnsureEnd(raw));
      if (!fixed || !fixed.replace(/[\s。．.，,；;：:！!？?、「」『』（）()—–-]/g, "")) return; // 只剩標點（例如整句是括號出處）就不唸
      texts.push(fixed);
      els.push(el || null);
    }
    function walk(node) {
      if (!node || node.nodeType !== 1) return;
      if (node.tagName === "H2") { pushItem(ttsHeadingOrdinal(node.textContent), null); return; }
      if (node.classList && node.classList.contains("sent")) { pushItem(node.textContent, node); return; }
      if (node.tagName === "DETAILS" && node.classList && node.classList.contains("deeper")) {
        pushItem(DEEPER_SPEAK_LEAD[state.lang] || DEEPER_SPEAK_LEAD.zh, null);
        var qEl = node.querySelector("summary .q");
        if (qEl) pushItem(qEl.textContent, qEl);
        Array.prototype.forEach.call(node.querySelectorAll(".a .sent"), function (s) { pushItem(s.textContent, s); });
        return;
      }
      Array.prototype.forEach.call(node.children || [], walk);
    }
    if (readerEl) Array.prototype.forEach.call(readerEl.children, walk);
    return { texts: texts, els: els };
  }
  function speakToggleForChapter(chId) {
    var d = D();
    var ch = d.chapters[chId];
    if (!ch) return;
    var built = null;
    function ensureBuilt() { if (!built) built = buildChapterReadAlongQueue(); return built; }
    speakToggle("ch:" + chId,
      function () { spkTalk = (state.lang === "zh"); return ensureBuilt().texts; }, // 繁體課文和小智回答同一個說話節奏
      ch.numFull + "　" + ch.title,
      function () { return ensureBuilt().els; }
    );
  }
  window.speakToggleForChapter = speakToggleForChapter;
  // Reads one companion reply aloud — reuses mdToHtml()+stripHtml() to turn the markdown
  // back into clean spoken text (headers/bold/table syntax stripped, not read as symbols),
  // then the same pronunciation-fix + chunking pipeline as chapter reading.
  // 小智回答 → 自然的口語文字：拿掉 # * > --- 等記號、引號與括號裡的經文出處，每一行補上句末標點，
  // 讓聲音在小標題、條列之間有短而自然的停頓，而不是把標題黏著下一句唸、或把記號唸出來。
  function mdSpeakText(md) {
    var en = state.lang === "en", out = [];
    String(md || "").replace(/\r\n/g, "\n").split("\n").forEach(function (line) {
      var l = line.trim();
      if (!l || /^(-{3,}|\*{3,}|_{3,})$/.test(l)) return;
      if (/^\|?[\s:|-]+\|[\s:|-]*\|?$/.test(l)) return;              // 表格分隔列
      l = l.replace(/^#{1,6}\s*/, "").replace(/^>\s?/, "").replace(/^[-*•]\s+/, "");
      l = l.replace(/^\|/, "").replace(/\|$/, "").replace(/\s*\|\s*/g, en ? ", " : "，");
      l = l.replace(/\*\*|__|`/g, "").replace(/(^|[^\w*])\*([^*\n]+)\*/g, "$1$2").replace(/[*#]/g, "");
      l = l.replace(/[（(]\s*(參|见|見|參看|另見|cf\.|see)?\s*[^（）()]*\d+\s*[:：]\s*\d+[^（）()]*[）)]/gi, ""); // 括號裡的經文出處不唸
      if (!en) l = l.replace(/[「」『』《》〈〉]/g, "").replace(/——|—/g, "，");
      l = l.trim();
      if (!l) return;
      if (!/[。！？；.!?;：:，,]$/.test(l)) l += en ? "." : "。";
      out.push(l);
    });
    return out.join(en ? " " : "");
  }
  // 朗讀小智回答：一個區塊（小標題、段落、條列、引言、表格列）一段，唸到哪一段就用顏色標出那一段（跟讀）
  function speakToggleForMsg(mi) {
    var m = chatSession.messages[mi];
    if (!m || m.role !== "ai" || m.pending) return;
    if (!m.id) m.id = newMsgId();
    var built = null;
    function build() {
      var texts = [], els = [];
      var bubble = qs('.msg.ai[data-mi="' + mi + '"]'), body = bubble ? qs(".msg-body", bubble) : null;
      if (body) {
        if (body.classList.contains("clamped")) {   // 收合著就先展開，才看得到跟讀
          body.classList.remove("clamped"); m.collapsed = false;
          var cb = qs(".msg-collapse", bubble); if (cb && !cb.hidden) cb.textContent = t().msgCollapse;
        }
        qsa("h4,h5,h6,p,li,blockquote,tr", body).forEach(function (el) {
          if (el.tagName === "P" && el.parentNode && el.parentNode.closest && el.parentNode.closest("li,blockquote")) return;
          var raw = el.tagName === "TR" ? qsa("th,td", el).map(function (c) { return c.textContent.trim(); }).join("，") : el.textContent;
          var sp = mdSpeakText(raw); if (!sp) return;
          spkChunks(ttsPronounceFix(sp)).forEach(function (c) { texts.push(c); els.push(el); });
        });
      }
      if (!texts.length) { texts = spkChunks(ttsPronounceFix(mdSpeakText(m.text))); els = []; }
      return { texts: texts, els: els };
    }
    function ensure() { if (!built) built = build(); return built; }
    speakToggle("msg:" + m.id, function () { spkTalk = true; return ensure().texts; }, t().companionTitle, function () { return ensure().els; });
  }
  function uiToast(msg) {
    try {
      var el = document.createElement("div");
      el.className = "uitoast";
      el.textContent = msg;
      document.body.appendChild(el);
      setTimeout(function () { el.remove(); }, 2200);
    } catch (e) {}
  }

  // ---------------------------------------------------------------
  // User data（沿用領導力App的欄位，新增 practicesDone／practiceLog／my2）
  // ---------------------------------------------------------------
  function userDefaults() {
    return {
      readChapters: {}, completedChapters: {}, revisits: {}, deeperOpened: {},
      highlights: {}, declarations: [], checklist: {}, discussionDone: {}, favorites: [],
      practicesDone: {},   // chId -> {idx: true}
      practiceLog: [],     // {chId, chTitle, text, person, at}
      my2: [],             // ["名字", ...]
      shares: {},          // chId -> count（分享／匯出次數，旅程地圖「繁殖」步用）
      plan: null,          // {type:"daily"|"weekly"|"unit8", start: ts}
      remind: { on: false, hour: 7 },
      theme: "auto",
      ttsVoice: { zh: "yunjhe", zs: "yunfan", en: "andrew" },
      ttsRate: "normal",   // 朗讀速度 slow｜normal｜fast
      bgRead: true,        // 背景朗讀：換頁、鎖定螢幕時繼續唸
      aud: "adult",        // 小智回答對象（十種）
      alen: "mid",         // 小智回答長度 brief｜mid｜full
    };
  }
  function loadUser() {
    var defaults = userDefaults();
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var saved = JSON.parse(raw);
        for (var k in defaults) { if (!(k in saved)) saved[k] = defaults[k]; }
        return saved;
      }
    } catch (e) {}
    return defaults;
  }
  function saveUser() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.user)); } catch (e) {} }

  // ---------------------------------------------------------------
  // Data loading — 索引檔先載，單元分包依需要載入並在背景預抓
  // ---------------------------------------------------------------
  function fetchJson(url) {
    return fetch(url).then(function (r) { if (!r.ok) throw new Error("load failed: " + url + " " + r.status); return r.json(); });
  }
  function loadIndex() {
    if (state.index) return Promise.resolve(state.index);
    return fetchJson("data." + state.lang + ".index.json").then(function (idx) {
      state.index = idx;
      state.d.companionQs = buildCompanionQs(idx);
      return idx;
    });
  }
  var unitInflight = {};
  function loadUnit(n) {
    if (state.units[n]) return Promise.resolve(state.units[n]);
    if (unitInflight[n]) return unitInflight[n];
    var p = fetchJson("data." + state.lang + ".u" + n + ".json").then(function (u) {
      state.units[n] = u;
      Object.keys(u.lessons).forEach(function (id) { state.d.chapters[id] = u.lessons[id]; });
      delete unitInflight[n];
      return u;
    }).catch(function (e) { delete unitInflight[n]; throw e; });
    unitInflight[n] = p;
    return p;
  }
  function loadTracks() {
    if (state.tracks) return Promise.resolve(state.tracks);
    return fetchJson("data." + state.lang + ".tracks.json").then(function (tr) { state.tracks = tr; return tr; });
  }
  function D() { return state.d; }
  function unitOf(chId) {
    var idx = state.index; if (!idx) return null;
    for (var i = 0; i < idx.units.length; i++) {
      var u = idx.units[i];
      for (var j = 0; j < u.lessons.length; j++) if (u.lessons[j].id === chId) return u;
    }
    return null;
  }
  function lessonMeta(chId) {
    var u = unitOf(chId); if (!u) return null;
    for (var j = 0; j < u.lessons.length; j++) if (u.lessons[j].id === chId) return u.lessons[j];
    return null;
  }
  function chapterIds() {
    var out = [];
    (state.index ? state.index.units : []).forEach(function (u) { u.lessons.forEach(function (l) { out.push(l.id); }); });
    return out;
  }
  function unitCn(n) { return "一二三四五六七八九十"[n - 1] || String(n); }
  function unitLabel(u) { return state.lang === "en" ? "Unit " + u.n : L3("第" + unitCn(u.n) + "單元", ""); }

  // 範例問題：每單元二十題，依該單元課名自動組成（試用版；正式版由編輯逐題撰寫）
  function buildCompanionQs(idx) {
    var tmpl = [
      "「{t}」這一課，對我今天的生活最具體的提醒是什麼？",
      "我要怎麼在家庭裡落實「{t}」？",
      "「{t}」跟「無己」有什麼關係？",
      "讀完「{t}」，我可以做的最小行動是什麼？",
      "「{t}」這一課，聖經最核心的根據是哪一段經文？",
      "在職場上，「{t}」會遇到什麼阻力？我該怎麼靠聖靈面對？",
      "「{t}」怎樣幫助我讓耶穌作王？",
      "請用一個比喻幫我明白「{t}」。",
    ];
    var general = [
      "什麼是「有己」和「無己」？我怎麼分辨自己現在是哪一種？",
      "改變觀念的八大步驟，今天我可以走到哪一步？",
      "920操練是什麼？我可以從誰開始？",
      "為什麼說「用心靠聖靈，不要用腦靠自己」？",
      "先生命、再關係、後事工，為什麼次序這麼重要？",
      "謙卑和驕傲的分別是什麼？我怎麼知道自己驕傲了？",
      "什麼是屬神的體系？我的家可以成為屬神的體系嗎？",
      "我失敗跌倒了，怎樣反敗為勝？",
    ];
    return idx.units.map(function (u) {
      var qs = (u.qs && u.qs.length) ? u.qs.slice() : [];
      if (!qs.length) {
        u.lessons.forEach(function (l, i) { qs.push(tmpl[i % tmpl.length].replace("{t}", l.title)); });
        qs = qs.slice(0, 14);
        general.forEach(function (g) { if (qs.length < 20) qs.push(g); });
      }
      return { partNo: u.n, label: unitLabel(u) + (state.lang === "en" ? " · " : "　") + u.title, qs: qs };
    });
  }

  function esc(s) {
    return (s || "").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // Small, dependency-free Markdown -> HTML renderer for AI chat replies
  // (headers, bold/italic, blockquotes, tables, hr, lists, inline code).
  // Everything is esc()'d first so no HTML/script can be injected via a reply.
  function mdInline(s) {
    s = esc(s);
    s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
    s = s.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
    s = s.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, "$1<i>$2</i>");
    s = s.replace(/\*\*/g, "").replace(/(^|\s)#{1,6}(?=\s)/g, "$1"); // 沒配對到的 ** 與 # 記號不顯示
    return s;
  }
  function mdToHtml(text) {
    var lines = String(text || "").replace(/\r\n/g, "\n").split("\n");
    var html = "", i = 0, inList = false, inTable = false;
    function closeList() { if (inList) { html += "</ul>"; inList = false; } }
    function closeTable() { if (inTable) { html += "</table>"; inTable = false; } }
    while (i < lines.length) {
      var line = lines[i];
      var h = line.match(/^(#{1,4})\s+(.*)$/);
      if (h) {
        closeList(); closeTable();
        var lvl = Math.min(h[1].length + 3, 6); // markdown h1-h4 -> html h4-h6, keeps chat-bubble scale sane
        html += "<h" + lvl + ">" + mdInline(h[2].trim()) + "</h" + lvl + ">";
        i++; continue;
      }
      if (/^\s*(-{3,}|\*{3,})\s*$/.test(line)) {
        closeList(); closeTable();
        html += "<hr>"; i++; continue;
      }
      var bq = line.match(/^>\s?(.*)$/);
      if (bq) {
        closeList(); closeTable();
        var qlines = [bq[1]];
        i++;
        while (i < lines.length && /^>\s?/.test(lines[i])) { qlines.push(lines[i].replace(/^>\s?/, "")); i++; }
        html += "<blockquote>" + qlines.map(mdInline).join("<br>") + "</blockquote>";
        continue;
      }
      // table: a header row followed by a |---|---| separator row
      if (/^\s*\|.*\|\s*$/.test(line) && lines[i + 1] && /^\s*\|?[\s:|-]+\|[\s:|-]*\|?\s*$/.test(lines[i + 1])) {
        closeList();
        var headCells = line.trim().replace(/^\||\|$/g, "").split("|").map(function (c) { return c.trim(); });
        html += '<div class="msg-table-wrap"><table><thead><tr>' + headCells.map(function (c) { return "<th>" + mdInline(c) + "</th>"; }).join("") + "</tr></thead><tbody>";
        i += 2;
        while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) {
          var cells = lines[i].trim().replace(/^\||\|$/g, "").split("|").map(function (c) { return c.trim(); });
          html += "<tr>" + cells.map(function (c) { return "<td>" + mdInline(c) + "</td>"; }).join("") + "</tr>";
          i++;
        }
        html += "</tbody></table></div>";
        continue;
      }
      var li = line.match(/^\s*[-*•]\s+(.*)$/);
      if (li) {
        closeTable();
        if (!inList) { html += "<ul>"; inList = true; }
        html += "<li>" + mdInline(li[1]) + "</li>";
        i++; continue;
      }
      if (!line.trim()) { closeList(); closeTable(); i++; continue; }
      closeList(); closeTable();
      html += "<p>" + mdInline(line.trim()) + "</p>";
      i++;
    }
    closeList(); closeTable();
    return html || esc(text || "");
  }
  function fmtDate(iso) {
    try {
      var dt = new Date(iso);
      return dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0") + "-" + String(dt.getDate()).padStart(2, "0");
    } catch (e) { return ""; }
  }
  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function on(el, ev, sel, fn) {
    el.addEventListener(ev, function (e) {
      var t = e.target.closest(sel);
      if (t && el.contains(t)) fn(e, t);
    });
  }

  function chapterProgressState(chId) {
    if (state.user.completedChapters[chId]) return "done";
    if (state.user.readChapters[chId]) return "progress";
    return "none";
  }
  function navigate(hash) { location.hash = hash; }
  window.LS321 = { state: state, saveUser: saveUser, mdToHtml: mdToHtml, spk: spk, loadUnit: loadUnit, D: D };

  // ---------------------------------------------------------------
  // Router
  // ---------------------------------------------------------------
  function parseHash() {
    var h = (location.hash || "#/today").replace(/^#\//, "");
    var parts = h.split("/").filter(Boolean);
    return parts.length ? parts : ["today"];
  }
  function render() {
    var parts = parseHash();
    var root = parts[0];
    if (spk.active) {
      var stillOnSameChapter = root === "course" && parts[1] && ("ch:" + parts[1]) === spk.curKey;
      var stillOnCompanion = root === "companion" && spk.curKey && spk.curKey.indexOf("msg:") === 0;
      if (!stillOnSameChapter && !stillOnCompanion && !(state.user.bgRead !== false)) spkStopAll();
    }
    var view = qs("#view");
    view.innerHTML = "";
    updateTabbar(root);
    qs("#brandName").textContent = t().brand;
    document.title = t().brand;
    if (root === "today") return renderToday(view);
    if (root === "course" && parts[1]) return withChapter(view, parts[1], function (ch) {
      renderChapter(view, parts[1], parts[2] || "read", parts[3]);
      // 背景朗讀中回到這一課：把跟讀標示接回新畫面
      if (spk.active && spk.curKey === "ch:" + parts[1]) setTimeout(function () {
        try { var q = buildChapterReadAlongQueue(); if (q.els.length === spk.queue.length) { spk.queueEls = q.els; raState.curEl = null; spkOnItemStart(spk.idx); } } catch (e) {}
      }, 400);
    });
    if (root === "course") return renderCourseList(view);
    if (root === "tools" && parts[1] === "journey") return renderJourney(view);
    if (root === "tools" && parts[1] === "tracks") return renderTracks(view);
    if (root === "tools" && parts[1] === "checklist") return renderChecklist(view, parts[2]);
    if (root === "tools" && parts[1] === "prompter" && parts[2]) return withChapter(view, parts[2], function () { launchPrompter(parts[2], parts[3] || "12"); });
    if (root === "tools" && parts[1] === "speaker") return renderSpeaker(view, parts[2]);
    if (root === "tools" && parts[1] === "920") return render920(view);
    if (root === "tools") return renderToolsList(view);
    if (root === "companion") return renderCompanion(view, parts[1]);
    if (root === "me") return renderMe(view);
    return renderToday(view);
  }
  // 確保該課所屬單元的分包已載入，再渲染
  function withChapter(view, chId, fn) {
    var u = unitOf(chId);
    if (!u) { view.innerHTML = '<div class="empty">404</div>'; return; }
    if (state.d.chapters[chId]) { fn(state.d.chapters[chId]); return; }
    view.innerHTML = '<div class="empty">' + esc(t().loading) + '</div>';
    loadUnit(u.n).then(function () { if (parseHash().join("/").indexOf(chId) >= 0) fn(state.d.chapters[chId]); })
      .catch(function (e) { view.innerHTML = '<div class="empty">' + L3("載入單元失敗，請檢查網路後重試。", "Couldn't load this unit. Please check your connection and try again.") + '<br><span style="font-size:11px">' + esc(String(e)) + '</span></div>'; });
  }
  function updateTabbar(root) {
    qsa("#tabbar a").forEach(function (a) { a.classList.toggle("active", a.getAttribute("data-tab") === root); });
    qs("#tab-today").textContent = t().tabToday; qs("#tab-course").textContent = t().tabCourse; qs("#tab-tools").textContent = t().tabTools;
    qs("#tab-companion").textContent = t().tabCompanion; qs("#tab-me").textContent = t().tabMe;
  }
  function ringSvg(pct) {
    var r = 16, c = 2 * Math.PI * r, off = c * (1 - pct);
    return '<svg class="progress-ring" viewBox="0 0 38 38"><circle cx="19" cy="19" r="' + r + '" fill="none" stroke="var(--border)" stroke-width="4"/><circle cx="19" cy="19" r="' + r + '" fill="none" stroke="var(--accent)" stroke-width="4" stroke-linecap="round" stroke-dasharray="' + c + '" stroke-dashoffset="' + off + '" transform="rotate(-90 19 19)"/></svg>';
  }

  // ---------------------------------------------------------------
  // 今日
  // ---------------------------------------------------------------
  function renderToday(view) {
    var idx = state.index, ids = chapterIds();
    var lastId = currentChapterHint();
    var nextId = lastId || ids[0];
    var meta = lessonMeta(nextId), u = unitOf(nextId);
    var doneCount = ids.filter(function (c) { return state.user.completedChapters[c]; }).length;
    var html = '<div class="hero-badge"><img src="icon-192.png" alt="' + esc(t().brand) + '"><div class="hb-title">' + esc(t().brand) + '</div><div class="hb-sub">' + esc(t().heroSub) + '</div></div>';
    html += '<div class="card"><div class="pill">' + esc(unitLabel(u) + (state.lang === "en" ? " · " : "　") + u.title) + '</div>';
    html += "<h3 style='margin-top:8px'>" + esc(meta.no) + "　" + esc(meta.title) + "</h3>";
    if (meta.subtitle) html += '<p class="muted">' + esc(meta.subtitle) + '</p>';
    html += '<p class="muted">' + doneCount + ' / ' + ids.length + L3(' 課已完成', ' lessons completed') + '</p>';
    html += '<a class="btn primary block" href="#/course/' + nextId + '">' + esc(lastId ? t().continueReading : t().readBtn) + '</a></div>';
    html += planCard(idx);
    html += spacedDeclCard();
    // 今日金句：依日期輪流取單元主題經文
    var day = Math.floor(Date.now() / 86400000) % idx.units.length;
    var du = idx.units[day];
    html += '<div class="section-title">' + esc(t().todayVerse) + '</div><div class="declbox"><p class="decl">' + L3("「", "“") + esc(du.verse) + L3("」", "”") + '</p><p class="muted" style="margin:0">' + esc(du.vref) + '　·　' + esc(unitLabel(du) + " " + du.title) + '</p></div>';
    html += '<div class="section-title">' + esc(t().unitOverview) + '</div><div class="card" style="padding:8px 16px;">';
    idx.units.forEach(function (uu) {
      var chs = uu.lessons.map(function (l) { return l.id; });
      var done = chs.filter(function (c) { return state.user.completedChapters[c]; }).length;
      html += '<a class="rowlink" href="#/course/' + chs[0] + '">' + ringSvg(done / chs.length) + '<div class="meta"><div class="t">' + esc(unitLabel(uu)) + '　' + esc(uu.title) + '</div><div class="s">' + L3("第" + uu.start + "–" + uu.end + "課", "Lessons " + uu.start + "–" + uu.end) + ' · ' + done + '/' + chs.length + '</div></div><span class="chev">›</span></a>';
    });
    html += '</div>';
    html += '<div class="section-title">' + esc(t().tools) + '</div><div class="card"><a class="btn block" href="#/tools/journey">🧭 ' + esc(t().toolJourney) + '</a><a class="btn block" style="margin-top:8px" href="#/tools/920">🍇 ' + esc(t().tool920) + '</a></div>';
    view.innerHTML = html;
    wirePlan(view);
  }

  // 讀經計畫：每日一課（約半年）／每週一課（約三年半）／第八單元速成（看聽想講行 33 課）
  function PLAN_TYPES_F() { return [["daily", L3("每日一課", "One lesson a day"), L3("約半年走完 174 課", "All 174 lessons in about six months")], ["weekly", L3("每週一課", "One lesson a week"), L3("約三年半，配合小組", "About three and a half years, with a small group")], ["unit8", L3("看聽想講行速成", "See-Listen-Think-Speak-Do fast track"), L3("第八單元 33 課，每日一課", "Unit 8's 33 lessons, one a day")]]; }
  function planTodayId(plan) {
    if (!plan) return null;
    var ids = chapterIds();
    if (plan.type === "unit8") ids = ids.filter(function (c) { var u = unitOf(c); return u && u.n === 8; });
    var days = Math.floor((Date.now() - plan.start) / 86400000);
    var n = plan.type === "weekly" ? Math.floor(days / 7) : days;
    return ids[Math.min(Math.max(n, 0), ids.length - 1)];
  }
  // 共同進度：國度321空中團契第七期，2026-10-19（週一）開始，每週一、三、五各學一課（以台北時間計）
  var GROUP_PLAN = { start: Date.UTC(2026, 9, 19) / 86400000, days: [1, 3, 5] };
  function tpeDayNum(ts) { return Math.floor(((ts || Date.now()) + 8 * 3600000) / 86400000); }
  function dowOf(d) { return (d + 4) % 7; } // 1970-01-01 是週四
  function isClassDay(d) { return GROUP_PLAN.days.indexOf(dowOf(d)) >= 0; }
  function groupSession(d) { // d 當天（含）以前上過幾堂；d 若是上課日，就是今天這一堂的序號
    var n = 0; for (var x = GROUP_PLAN.start; x <= d; x++) if (isClassDay(x)) n++; return n;
  }
  function groupDayOfSession(k) { var n = 0; for (var x = GROUP_PLAN.start; ; x++) if (isClassDay(x) && ++n === k) return x; }
  function dayLabel(d) {
    var dt = new Date(d * 86400000), wd = dowOf(d);
    var zhW = ["日", "一", "二", "三", "四", "五", "六"][wd], enW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][wd];
    return state.lang === "en" ? (enW + " " + (dt.getUTCMonth() + 1) + "/" + dt.getUTCDate()) : ((dt.getUTCMonth() + 1) + "/" + dt.getUTCDate() + L3("（週", "") + zhW + "）");
  }
  // 晨讀進度一堂一課，共 174 堂：第三課、第六課的上、下各算一堂（與晨讀321 同一套進度）
  function groupSessions() { return chapterIds().map(function (id) { return [id]; }); }
  function sessLabel(ids) {
    var m = lessonMeta(ids[0]); if (!m) return "";
    if (ids.length === 1) return m.no + "　" + m.title;
    var m2 = lessonMeta(ids[ids.length - 1]);
    return m.no.replace(/[上下]$/, "").replace(/ \(Part \d\)$/, "") + L3("（上、下）", " (Parts 1–2)") + "　" + m.title + " ／ " + (m2 ? m2.title : "");
  }
  function sessFirstTodo(ids) { for (var i = 0; i < ids.length; i++) if (!state.user.completedChapters[ids[i]]) return ids[i]; return ids[0]; }
  function sessDone(ids) { return ids.every(function (id) { return !!state.user.completedChapters[id]; }); }
  function groupTodayId() { // 晨讀進度今天該讀的那一課（非上課日就是最近一堂）
    var ss = groupSessions(), k = groupSession(tpeDayNum());
    return k > 0 ? sessFirstTodo(ss[Math.min(k, ss.length) - 1]) : null;
  }
  function groupCard() {
    var ss = groupSessions(), today = tpeDayNum(), k = groupSession(today), total = ss.length;
    var html = '<div class="plan-sub">👥 ' + L3("晨讀進度", "Morning Devotion pace") + '</div>' +
      '<p class="muted" style="margin:0 0 8px">' + L3("照著國度321空中團契第七期的進度：10月19日開始，每週一、三、五各學一課。", "Following Kingdom 321 Online Fellowship's 7th cohort: from 19 October, one lesson every Monday, Wednesday and Friday.") + '</p>';
    if (k === 0) {
      html += '<div class="pill">' + L3("第七期", "Cohort 7") + '　·　' + dayLabel(GROUP_PLAN.start) + L3(" 開始", " start") + '</div>';
      html += '<h3 style="margin:8px 0 4px">' + L3("第一堂：", "First session: ") + esc(sessLabel(ss[0])) + '</h3>';
    } else if (k > total) {
      html += '<div class="pill">' + L3("第七期已全部學完 🎉", "Cohort 7 has finished all lessons 🎉") + '</div>';
    } else {
      var sess = ss[k - 1], done = sessDone(sess), cls = isClassDay(today);
      html += '<div class="pill">' + L3("第七期", "Cohort 7") + '　·　' + L3("第 ", "Session ") + k + L3(" 堂", "") + ' / ' + total + '</div>';
      html += '<h3 style="margin:8px 0 4px">' + (cls ? L3("今天：", "Today: ") : L3("最近一堂：", "Latest session: ")) + esc(sessLabel(sess)) + (done ? ' ✓' : '') + '</h3>';
      html += '<a class="btn ' + (done ? '' : 'primary') + ' block" href="#/course/' + sessFirstTodo(sess) + '">' + (done ? L3('再讀一次', 'Read it again') : L3('開始這一課', 'Start this lesson')) + '</a>';
      var mon = today - ((dowOf(today) + 6) % 7);
      html += '<div class="plan-week">';
      GROUP_PLAN.days.forEach(function (wd) {
        var d = mon + (wd - 1); if (d < GROUP_PLAN.start) return;
        var kk = groupSession(d); if (kk < 1 || kk > total) return;
        var se = ss[kk - 1];
        html += '<a class="plan-wk' + (d === today ? ' now' : '') + '" href="#/course/' + sessFirstTodo(se) + '"><span class="d">' + esc(dayLabel(d)) + '</span><span class="t">' + esc(sessLabel(se)) + '</span><span class="c">' + (sessDone(se) ? '✓' : '') + '</span></a>';
      });
      html += '</div>';
      if (!cls && k < total) html += '<p class="muted" style="margin:6px 0 0;font-size:12.5px">' + L3("下一堂：", "Next session: ") + esc(dayLabel(groupDayOfSession(k + 1))) + '</p>';
    }
    return html;
  }
  function planCard(idx) {
    var p = state.user.plan, r = state.user.remind || { on: false, hour: 7 };
    var PLAN_TYPES = PLAN_TYPES_F();
    var html = '<div class="section-title">' + L3("讀經計畫", "Reading plan") + '</div><div class="card">';
    html += groupCard();
    html += '<div class="plan-sub" style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border)">🧑 ' + L3("個人進度", "Personal pace") + '</div>';
    if (!p) {
      html += '<p class="muted" style="margin:0 0 8px">' + L3("想照自己的節奏讀？選一個，「今日」會每天告訴你該讀哪一課。", "Prefer your own pace? Choose one, and “Today” will tell you each day which lesson to read.") + '</p>';
      PLAN_TYPES.forEach(function (pt) { html += '<button class="btn block" data-plan="' + pt[0] + '" style="margin-bottom:6px;justify-content:space-between"><span>' + pt[1] + '</span><span class="muted" style="font-size:12px">' + pt[2] + '</span></button>'; });
    } else {
      var pt = PLAN_TYPES.filter(function (x) { return x[0] === p.type; })[0] || PLAN_TYPES[0];
      var tid = planTodayId(p), tm = tid ? lessonMeta(tid) : null;
      var done = tid && state.user.completedChapters[tid];
      html += '<div class="pill">' + esc(pt[1]) + '　·　' + L3("第 ", "Day ") + (Math.floor((Date.now() - p.start) / 86400000) + 1) + L3(" 天", "") + '</div>';
      if (tm) html += '<h3 style="margin:8px 0 4px">' + L3("今天：", "Today: ") + esc(tm.no) + '　' + esc(tm.title) + (done ? ' ✓' : '') + '</h3>';
      if (tid) html += '<a class="btn ' + (done ? '' : 'primary') + ' block" href="#/course/' + tid + '">' + (done ? L3('再讀一次', 'Read it again') : L3('開始今天這一課', "Start today's lesson")) + '</a>';
      html += '<button class="btn" id="planReset" style="margin-top:8px;font-size:12px;padding:5px 10px">' + L3("重設個人進度", "Reset personal plan") + '</button>';
    }
    html += '<div style="display:flex;align-items:center;justify-content:space-between;margin-top:14px;padding-top:10px;border-top:1px solid var(--border);font-size:13px"><span>' + L3("每天提醒 ", "Daily reminder ") + String(r.hour).padStart(2, "0") + ':00</span><div><button class="btn" id="remindToggle" style="padding:5px 10px;font-size:12px">' + (r.on ? L3('關閉提醒', 'Turn off') : L3('開啟提醒', 'Turn on')) + '</button> <button class="btn" id="remindHour" style="padding:5px 10px;font-size:12px">' + L3("改時間", "Change time") + '</button></div></div>';
    html += '</div>';
    return html;
  }
  function spacedDeclCard() {
    // 間隔重複：完成後第 3、7、30 天，把該課的信心宣告再提出來
    var now = Date.now(), items = [];
    Object.keys(state.user.completedChapters).forEach(function (c) {
      var d = Math.floor((now - state.user.completedChapters[c]) / 86400000);
      if (d === 3 || d === 7 || d === 30) { var ch = state.d.chapters[c]; var m = lessonMeta(c); if (m) items.push({ id: c, meta: m, ch: ch, d: d }); }
    });
    if (!items.length) return "";
    var html = '<div class="section-title">' + L3("複習宣告", "Declarations to revisit") + '</div>';
    items.slice(0, 3).forEach(function (it) {
      var decl = (it.ch && it.ch.declarations && it.ch.declarations[0]) || null;
      html += '<div class="declbox"><p class="muted" style="margin:0 0 4px;font-size:12px">' + L3("完成第 " + it.d + " 天", "Day " + it.d + " after completing") + ' · ' + esc(it.meta.no) + '　' + esc(it.meta.title) + '</p>' + (decl ? '<p class="decl">' + esc(decl) + '</p>' : '<p class="decl">' + L3("回到這一課，再讀一次信心宣告。", "Go back to this lesson and read its declarations again.") + '</p>') + '<a class="btn" href="#/course/' + it.id + '" style="margin-top:6px">' + L3("重溫這一課", "Revisit this lesson") + '</a></div>';
    });
    return html;
  }
  function wirePlan(view) {
    qsa("[data-plan]", view).forEach(function (b) { b.addEventListener("click", function () { state.user.plan = { type: b.getAttribute("data-plan"), start: Date.now() }; saveUser(); renderToday(view); }); });
    var rt = qs("#remindToggle", view);
    if (rt) rt.addEventListener("click", function () {
      var r = state.user.remind = state.user.remind || { on: false, hour: 7 };
      if (!r.on) {
        if (!("Notification" in window)) { uiToast(L3("這台裝置不支援通知", "This device doesn't support notifications")); return; }
        Notification.requestPermission().then(function (perm) { if (perm === "granted") { r.on = true; saveUser(); renderToday(view); scheduleReminderCheck(); } else uiToast(L3("未取得通知權限", "Notification permission not granted")); });
      } else { r.on = false; saveUser(); renderToday(view); }
    });
    var rh = qs("#remindHour", view);
    if (rh) rh.addEventListener("click", function () { var v = parseInt(window.prompt(L3("每天幾點提醒？（0–23）", "Remind me each day at what hour? (0–23)"), String((state.user.remind || {}).hour || 7)), 10); if (v >= 0 && v <= 23) { state.user.remind.hour = v; saveUser(); renderToday(view); } });
    var pr = qs("#planReset", view);
    if (pr) pr.addEventListener("click", function () { if (window.confirm(L3("要重設讀經計畫嗎？進度紀錄不會清除。", "Reset your reading plan? Your progress record will be kept."))) { state.user.plan = null; saveUser(); renderToday(view); } });
  }
  // App 開著（或從背景回來）時，到了提醒時刻且今天這一課還沒完成，就發一則本機通知（PWA 不需伺服器）
  var reminderTimer = null;
  function scheduleReminderCheck() {
    if (reminderTimer) clearInterval(reminderTimer);
    reminderTimer = setInterval(checkReminder, 60000); checkReminder();
  }
  function checkReminder() {
    try {
      var r = state.user.remind, p = state.user.plan;
      if (!r || !r.on || !("Notification" in window) || Notification.permission !== "granted") return;
      if (!p && !isClassDay(tpeDayNum())) return;
      var now = new Date(), key = "ls321_reminded_" + now.toDateString();
      if (now.getHours() < r.hour || localStorage.getItem(key)) return;
      var tid = p ? planTodayId(p) : groupTodayId(); if (!tid || state.user.completedChapters[tid]) return;
      var m = lessonMeta(tid);
      localStorage.setItem(key, "1");
      var show = function () { try { new Notification(t().brand + L3(" · 今天這一課", " · Today's lesson"), { body: m.no + "　" + m.title, icon: "icon-192.png", tag: "ls321-daily" }); } catch (e) {} };
      if (navigator.serviceWorker && navigator.serviceWorker.ready) navigator.serviceWorker.ready.then(function (reg) { reg.showNotification(t().brand + L3(" · 今天這一課", " · Today's lesson"), { body: m.no + "　" + m.title, icon: "icon-192.png", tag: "ls321-daily" }).catch(show); }).catch(show); else show();
    } catch (e) {}
  }

  // ---------------------------------------------------------------
  // 課程
  // ---------------------------------------------------------------
  function renderCourseList(view) {
    var idx = state.index;
    var html = "<h2 style='margin-top:4px'>" + esc(t().allParts) + "</h2>";
    var hint = currentChapterHint();
    var hintUnit = hint ? unitOf(hint) : null;
    idx.units.forEach(function (u) {
      var chs = u.lessons.map(function (l) { return l.id; });
      var done = chs.filter(function (c) { return state.user.completedChapters[c]; }).length;
      var open = hintUnit ? (hintUnit.n === u.n) : (u.n === 1);
      html += '<details class="part"' + (open ? " open" : "") + '><summary><span class="pn">' + esc(unitLabel(u)) + '</span><span class="pt">' + esc(u.title) + '</span><span class="muted">' + done + '/' + chs.length + '</span></summary><div class="plist">';
      html += '<div class="muted" style="padding:4px 0 8px">' + L3("「", "“") + esc(u.verse) + L3("」（", "” (") + esc(u.vref) + L3("）", ")") + '</div>';
      u.lessons.forEach(function (l) {
        var st = chapterProgressState(l.id);
        html += '<a class="rowlink" href="#/course/' + l.id + '"><div class="meta"><div class="t">' + esc(l.no) + '　' + esc(l.title) + '</div><div class="s">' + (l.subtitle ? esc(l.subtitle) + ' · ' : '') + (st === "done" ? esc(t().doneLabel) : (st === "progress" ? esc(t().inProgress) : esc(t().notStarted))) + '</div></div><span class="chev">' + (st === "done" ? "✓" : (st === "progress" ? "•" : "")) + '</span></a>';
      });
      html += '</div></details>';
    });
    view.innerHTML = html;
  }

  // ---------------------------------------------------------------
  // 課程頁：讀／享／講／帶
  // ---------------------------------------------------------------
  function withSecAttr(html, secKey) {
    return html.replace(/<p(\s[^>]*)?>/g, function (m) { return m.slice(0, -1) + ' data-sec="' + secKey + '">'; });
  }
  function modeBar(chId, mode) {
    var modes = [["read", t().modeRead, t().modeReadDesc], ["share", t().modeShare, t().modeShareDesc], ["teach", t().modeTeach, t().modeTeachDesc], ["lead", t().modeLead, t().modeLeadDesc]];
    var chx = D() && D().chapters ? D().chapters[chId] : null;
    if (state.lang === "en" && !(chx && chx.blog)) return '<div class="muted" style="font-size:12px;margin:8px 0">' + esc(t().modeReadDesc) + '</div>';
    var html = '<div class="langswitch modebar" style="display:flex;width:100%;margin:8px 0 4px">';
    modes.forEach(function (m) { html += '<a href="#/course/' + chId + '/' + m[0] + '" class="' + (mode === m[0] ? "active" : "") + '" style="flex:1;text-align:center;padding:8px 4px;font-weight:700;font-size:14px;text-decoration:none;color:' + (mode === m[0] ? '#fff' : 'var(--ink-soft)') + ';background:' + (mode === m[0] ? 'var(--accent)' : 'var(--surface)') + '">' + esc(m[1]) + '</a>'; });
    html += '</div>';
    var cur = modes.filter(function (m) { return m[0] === mode; })[0];
    html += '<div class="muted" style="font-size:12px;margin-bottom:8px">' + esc(cur ? cur[2] : "") + '</div>';
    return html;
  }
  function chapterHead(ch, chId, mode) {
    var html = '<div class="chtoolbar"><a class="chtb-btn" href="#/today" aria-label="' + esc(t().backHome) + '">🏠</a><a class="chtb-btn" href="#/course" aria-label="' + esc(t().backToc) + '">☰</a><span class="chtb-spacer"></span>';
    if (mode === "read") html += '<button class="chtb-btn" id="chSpeakBtn" data-speak-key="ch:' + esc(chId) + '" data-state="idle" aria-label="' + esc(t().readAloud) + '">🔊</button>';
    html += '<button class="chtb-btn" onclick="cycleFont()" aria-label="' + esc(t().fontSizeLabel) + '">A⁺</button></div>';
    html += '<div class="chhead"><div class="pn">' + esc(ch.partTitle) + '</div><h1>' + esc(ch.numFull) + '　' + esc(ch.title) + '</h1>';
    if (ch.subtitle) html += '<h2 style="font-size:16px;color:var(--ink-soft);margin:0 0 6px;font-weight:600">' + esc(ch.subtitle) + '</h2>';
    html += '</div>';
    html += modeBar(chId, mode);
    return html;
  }
  function prevNext(chId) {
    var ids = chapterIds(), pos = ids.indexOf(chId), html = '<div style="display:flex;gap:10px;margin-top:12px;">';
    if (pos > 0) html += '<a class="btn" style="flex:1" href="#/course/' + ids[pos - 1] + '">‹ ' + esc(lessonMeta(ids[pos - 1]).no) + '</a>';
    if (pos < ids.length - 1) html += '<a class="btn" style="flex:1" href="#/course/' + ids[pos + 1] + '">' + esc(lessonMeta(ids[pos + 1]).no) + ' ›</a>';
    return html + '</div>';
  }
  function renderChapter(view, chId, mode, sub) {
    var ch = D().chapters[chId];
    if (!ch) { view.innerHTML = '<div class="empty">404</div>'; return; }
    var now = Date.now();
    if (!state.user.readChapters[chId]) state.user.readChapters[chId] = { openedAt: now };
    else { state.user.revisits[chId] = (state.user.revisits[chId] || 0) + 1; state.user.readChapters[chId].openedAt = now; }
    saveUser();
    // 背景預抓下一單元
    var u = unitOf(chId); if (u && u.n < 10 && !state.units[u.n + 1]) setTimeout(function () { loadUnit(u.n + 1).catch(function () {}); }, 2500);
    if (state.lang === "en" && !ch.blog) mode = "read";
    if (mode === "share") return renderShare(view, chId, ch);
    if (mode === "teach") return renderTeach(view, chId, ch, sub || "12");
    if (mode === "lead") return renderLead(view, chId, ch);
    return renderRead(view, chId, ch);
  }

  function renderRead(view, chId, ch) {
    var html = chapterHead(ch, chId, "read");
    html += '<div class="reader">';
    var hasAnyHighlight = Object.keys(state.user.highlights).some(function (k) { return (state.user.highlights[k] || []).length > 0; });
    if (!hasAnyHighlight) html += '<div class="hl-hint">' + esc(t().hlHint) + '</div>';
    html += '<p class="htype">' + esc(t().keyVerse) + '</p>';
    html += withSecAttr(ch.keyVerses.map(function (v) { return '<p class="warn">' + esc(v) + '</p>'; }).join(""), "kv");
    html += withSecAttr(ch.intro, "intro");
    ch.sections.forEach(function (s) {
      html += "<h2>" + esc(s.heading) + "</h2>";
      html += withSecAttr(s.html, String(s.no));
    });
    html += '</div>';
    // 操練
    if (ch.practices && ch.practices.length) {
      var pd = state.user.practicesDone[chId] || {};
      html += '<div class="card"><h3>✅ ' + esc(t().practices) + '</h3><p class="muted" style="margin:0 0 6px">' + esc(t().practiceHint) + '</p>';
      ch.practices.forEach(function (p, i) { html += '<label class="clitem"><input type="checkbox" data-prac="' + i + '"' + (pd[i] ? " checked" : "") + '><span>' + esc(p) + '</span></label>'; });
      html += '</div>';
    }
    // 信心宣告
    html += '<div class="declbox"><p class="htype" style="margin:0 0 6px">🗣 ' + esc(t().declarations) + '</p>';
    if (ch.declarations && ch.declarations.length) {
      html += '<p class="muted" style="margin:0 0 6px;font-size:12.5px">' + esc(t().declPick) + '</p>';
      ch.declarations.forEach(function (d, i) { html += '<p class="decl" style="cursor:pointer" data-decl="' + i + '">' + esc(d) + '</p>'; });
    }
    html += '<textarea id="declInput" rows="2" placeholder="' + esc(t().writeDeclaration) + '" style="width:100%;border:1px solid var(--border-strong);border-radius:8px;padding:10px;font-family:inherit;font-size:14px;background:var(--surface);color:var(--ink);margin-top:6px"></textarea>';
    html += '<button class="btn gold savebtn" id="declSaveBtn">' + esc(t().saveDecl) + '</button></div>';
    // 禱告
    if (ch.prayer && ch.prayer.length) html += '<details class="part"><summary><span class="pt">🙏 ' + esc(t().prayer) + '</span></summary><div class="plist reader">' + ch.prayer.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join("") + '</div></details>';
    // 討論
    if (ch.discussion && ch.discussion.length) {
      html += '<div class="card"><h3>💬 ' + esc(t().discussion) + '</h3>' + ch.discussion.map(function (q, i) { return '<p class="q" style="margin:0 0 8px">' + (i + 1) + '. ' + esc(q) + '</p>'; }).join("");
      html += ((state.lang === "en" && !ch.brief12) ? '' : '<a class="btn primary block" href="#/tools/prompter/' + chId + '/12">▶ ' + esc(t().toolPrompter) + '</a>') + '</div>';
    }
    var isDone = !!state.user.completedChapters[chId];
    html += '<button class="btn ' + (isDone ? "" : "primary") + ' block" id="markDoneBtn">' + (isDone ? "✓ " + esc(t().doneLabel) : esc(t().markDone)) + '</button>';
    html += prevNext(chId);
    view.innerHTML = html;
    window.scrollTo(0, 0);
    var speakBtn = qs("#chSpeakBtn", view);
    if (speakBtn) { speakBtn.addEventListener("click", function () { speakToggleForChapter(chId); }); updateSpeakButtons(); }
    wireHighlights(view, chId, ch);
    qsa("input[data-prac]", view).forEach(function (inp) {
      inp.addEventListener("change", function () {
        var i = parseInt(inp.getAttribute("data-prac"), 10);
        var pd = state.user.practicesDone[chId] = state.user.practicesDone[chId] || {};
        pd[i] = inp.checked;
        if (inp.checked) {
          var person = "";
          if (state.user.my2.length) { person = window.prompt(t().practiceFor + "\n" + state.user.my2.join("、"), "") || ""; }
          state.user.practiceLog.push({ chId: chId, chTitle: ch.numFull + "　" + ch.title, text: ch.practices[i], person: person.trim(), at: Date.now() });
          uiToast(t().practiceSaved);
        }
        saveUser();
      });
    });
    qsa("[data-decl]", view).forEach(function (p) {
      p.addEventListener("click", function () {
        state.user.declarations.push({ chId: chId, chTitle: ch.numFull + "　" + ch.title, text: p.textContent, at: Date.now(), lang: state.lang });
        saveUser(); uiToast(t().declSaved);
      });
    });
    var dsBtn = qs("#declSaveBtn", view);
    if (dsBtn) dsBtn.addEventListener("click", function () {
      var ta = qs("#declInput", view); var val = (ta.value || "").trim(); if (!val) return;
      state.user.declarations.push({ chId: chId, chTitle: ch.numFull + "　" + ch.title, text: val, at: Date.now(), lang: state.lang });
      saveUser(); ta.value = ""; dsBtn.textContent = t().declSaved; setTimeout(function () { dsBtn.textContent = t().saveDecl; }, 1400);
    });
    var mdBtn = qs("#markDoneBtn", view);
    if (mdBtn) mdBtn.addEventListener("click", function () {
      if (state.user.completedChapters[chId]) delete state.user.completedChapters[chId]; else state.user.completedChapters[chId] = Date.now();
      saveUser(); renderRead(view, chId, ch);
    });
  }

  function copyText(txt, btn) {
    function ok() { if (btn) { var o = btn.textContent; btn.textContent = t().copied; setTimeout(function () { btn.textContent = o; }, 1500); } }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, function () { fallback(); });
    else fallback();
    function fallback() { try { var ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); ok(); } catch (e) {} }
  }
  function bumpShare(chId) { state.user.shares[chId] = (state.user.shares[chId] || 0) + 1; saveUser(); }

  function renderShare(view, chId, ch) {
    var B = ch.blog;
    var html = chapterHead(ch, chId, "share");
    html += '<div style="display:flex;gap:8px;margin-bottom:10px"><button class="btn primary" id="copyBlog" style="flex:1">📋 ' + esc(t().copyAll) + '</button>' + (navigator.share ? '<button class="btn" id="shareBlog" style="flex:1">📤 ' + esc(t().shareBtn) + '</button>' : '') + '</div>';
    html += '<div class="reader"><h2 style="border:none;padding-top:0;margin-top:0">' + esc(B.title) + '</h2>';
    B.blocks.forEach(function (b) { html += b.t === "h2" ? '<h3>' + esc(b.x) + '</h3>' : '<p>' + esc(b.x) + '</p>'; });
    html += '<p>' + (B.tags || []).map(function (x) { return '<span class="pill" style="margin-right:4px">#' + esc(x) + '</span>'; }).join("") + '</p></div>';
    html += prevNext(chId);
    view.innerHTML = html; window.scrollTo(0, 0);
    var txt = B.title + "\n\n" + B.blocks.map(function (b) { return b.x; }).join("\n\n") + "\n\n" + (B.tags || []).map(function (x) { return "#" + x.replace(/\s+/g, ""); }).join(" ") + "\n\n— " + (state.lang === "en" ? "Living Out 321 · " : L3("落實321 ", "")) + ch.numFull;
    qs("#copyBlog", view).addEventListener("click", function () { copyText(txt, this); bumpShare(chId); });
    var sb = qs("#shareBlog", view);
    if (sb) sb.addEventListener("click", function () { navigator.share({ title: B.title, text: txt }).then(function () { bumpShare(chId); }).catch(function () {}); });
  }

  function renderTeach(view, chId, ch, len) {
    var S = ch["slides" + len], Br = ch["brief" + len], Sc = ch["script" + len];
    var html = chapterHead(ch, chId, "teach");
    html += '<div class="langswitch" style="display:inline-flex;margin-bottom:8px"><a href="#/course/' + chId + '/teach/12" style="padding:6px 12px;text-decoration:none;font-size:12.5px;font-weight:600;color:' + (len === "12" ? '#fff' : 'var(--ink-soft)') + ';background:' + (len === "12" ? 'var(--accent)' : 'var(--surface)') + '">' + esc(t().slides12) + '</a><a href="#/course/' + chId + '/teach/21" style="padding:6px 12px;text-decoration:none;font-size:12.5px;font-weight:600;color:' + (len === "21" ? '#fff' : 'var(--ink-soft)') + ';background:' + (len === "21" ? 'var(--accent)' : 'var(--surface)') + '">' + esc(t().slides21) + '</a></div>';
    html += '<div style="display:flex;gap:8px;margin-bottom:10px"><button class="btn" id="exportSlides" style="flex:1">📋 ' + esc(t().exportSlides) + '</button><a class="btn primary" style="flex:1" href="#/tools/prompter/' + chId + '/' + len + '">▶ ' + esc(t().toolPrompter) + '</a></div>';
    S.forEach(function (s, i) {
      var br = Br[i] || { notes: [] }, sc = Sc[i] || { script: [] };
      html += '<div class="card" style="padding:0;overflow:hidden"><div class="sl-head" style="background:var(--accent);color:#fff;padding:8px 14px;font-weight:700">' + s.n + '　' + esc(s.title) + '</div><div style="padding:12px 14px">';
      html += s.lines.map(function (l) { return '<div class="sl-line" style="font-weight:600;line-height:1.6">' + esc(l) + '</div>'; }).join("");
      if (br.notes && br.notes.length) html += '<details style="margin-top:8px"><summary class="sl-sum" style="color:var(--gold);font-weight:700;cursor:pointer">' + esc(t().speakerNotes) + '</summary><ol class="sl-notes" style="margin:6px 0 0;padding-left:20px;color:var(--ink-soft)">' + br.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join("") + '</ol></details>';
      if (sc.script && sc.script.length) html += '<details style="margin-top:6px"><summary class="sl-sum" style="color:var(--gold);font-weight:700;cursor:pointer">' + esc(t().script) + '</summary><div class="sl-script" style="margin-top:6px">' + sc.script.map(function (p) { return '<p style="margin:0 0 8px">' + esc(p) + '</p>'; }).join("") + '</div></details>';
      html += '</div></div>';
    });
    html += prevNext(chId);
    view.innerHTML = html; window.scrollTo(0, 0);
    qs("#exportSlides", view).addEventListener("click", function () {
      var txt = ch.numFull + L3("　", " — ") + ch.title + L3("（" + len + "張投影片）", " (" + len + " slides)") + "\n\n" + S.map(function (s, i) {
        var br = Br[i] || { notes: [] };
        return L3("【投影片" + s.n + "】", "[Slide " + s.n + "] ") + s.title + "\n" + s.lines.join("\n") + (br.notes && br.notes.length ? L3("\n講解重點：\n", "\nSpeaker notes:\n") + br.notes.map(function (n, k) { return (k + 1) + ". " + n; }).join("\n") : "");
      }).join("\n\n");
      copyText(txt, this); bumpShare(chId);
    });
  }

  function renderLead(view, chId, ch) {
    var html = chapterHead(ch, chId, "lead");
    html += '<div class="card"><p class="muted">' + esc(t().modeLeadDesc) + L3('。全螢幕深色介面、螢幕保持喚醒、分段計時。', '. Full-screen dark view, screen kept awake, timed stages.') + '</p>';
    html += '<a class="btn primary block" href="#/tools/prompter/' + chId + '/12">▶ ' + L3('12張版（約15分鐘）', '12 slides (about 15 min)') + '</a><a class="btn block" style="margin-top:8px" href="#/tools/prompter/' + chId + '/21">▶ ' + L3('21張版（約30分鐘）', '21 slides (about 30 min)') + '</a></div>';
    html += '<div class="card"><h3>💬 ' + esc(t().discussion) + '</h3>' + (ch.discussion || []).map(function (q, i) { return '<p class="q" style="margin:0 0 8px">' + (i + 1) + '. ' + esc(q) + '</p>'; }).join("") + '</div>';
    html += '<div class="card"><h3>✅ ' + esc(t().practices) + '</h3><ol style="margin:0;padding-left:20px">' + (ch.practices || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join("") + '</ol></div>';
    html += '<a class="btn block" href="#/tools/checklist/' + chId + '">✔ ' + esc(t().toolChecklist) + '</a>';
    html += prevNext(chId);
    view.innerHTML = html; window.scrollTo(0, 0);
  }

  // ---------------------------------------------------------------
  // 工具
  // ---------------------------------------------------------------
  function renderToolsList(view) {
    var html = '<h2 style="margin-top:4px">' + esc(t().tools) + '</h2><div class="toolgrid">';
    [["journey", "🧭", t().toolJourney, t().toolJourneyDesc], ["920", "🍇", t().tool920, t().tool920Desc], ["tracks", "🔎", t().toolTracks, t().toolTracksDesc], ["checklist", "✅", t().toolChecklist, t().toolChecklistDesc], ["speaker", "🎤", t().toolSpeaker, t().toolSpeakerDesc]].forEach(function (it) {
      html += '<a class="toolcard" href="#/tools/' + it[0] + '"><div class="ic">' + it[1] + '</div><h4>' + esc(it[2]) + '</h4><p>' + esc(it[3]) + '</p></a>';
    });
    html += '</div>' + ('<div class="section-title">' + esc(t().toolPrompter) + '</div><div class="card"><p class="muted">' + esc(t().toolPrompterDesc) + L3('。從任一課的「帶」模式進入，或先在「課程」選一課。', '. Open it from the Lead mode of any lesson, or first pick a lesson under Course.') + '</p><a class="btn block" href="#/course">' + esc(t().tabCourse) + ' ›</a></div>');
    view.innerHTML = html;
  }
  var JOURNEY_STEPS_ZH = [["資訊", "讀過本單元的課"], ["啟示", "讀過半數以上、有畫線"], ["信服", "存了宣告"], ["實踐", "勾了操練"], ["檢討", "做過教導誠信檢核"], ["修正", "同一課再次讀過"], ["反覆", "完成半數以上的課"], ["繁殖", "分享或匯出給別人"]];
  var JOURNEY_STEPS_EN = [["Information", "Read a lesson in this unit"], ["Revelation", "Read half or more, with highlights"], ["Conviction", "Saved a declaration"], ["Implementation", "Ticked a practice"], ["Evaluation", "Did the teaching integrity check"], ["Correction", "Reread a lesson"], ["Repetition", "Completed half or more of the lessons"], ["Multiplication", "Shared or exported to someone"]];
  var JOURNEY_STEPS = JOURNEY_STEPS_ZH;
  function computeUnitStep(u) {
    var chs = u.lessons.map(function (l) { return l.id; });
    var opened = chs.filter(function (c) { return state.user.readChapters[c]; }).length;
    var hls = chs.filter(function (c) { return (state.user.highlights[c] || []).length; }).length;
    var decl = state.user.declarations.filter(function (d) { return chs.indexOf(d.chId) >= 0; }).length;
    var prac = chs.filter(function (c) { var p = state.user.practicesDone[c]; return p && Object.keys(p).some(function (k) { return p[k]; }); }).length;
    var chk = chs.filter(function (c) { var p = state.user.checklist[c]; return p && Object.keys(p).some(function (k) { return p[k]; }); }).length;
    var rev = chs.filter(function (c) { return state.user.revisits[c] > 0; }).length;
    var done = chs.filter(function (c) { return state.user.completedChapters[c]; }).length;
    var sh = chs.filter(function (c) { return state.user.shares[c] > 0; }).length;
    var step = 0;
    if (opened > 0) step = 1;
    if (opened * 2 >= chs.length && hls > 0) step = 2;
    if (step >= 2 && decl > 0) step = 3;
    if (step >= 3 && prac > 0) step = 4;
    if (step >= 4 && chk > 0) step = 5;
    if (step >= 5 && rev > 0) step = 6;
    if (step >= 6 && done * 2 >= chs.length) step = 7;
    if (step >= 7 && sh > 0) step = 8;
    return step;
  }
  function renderJourney(view) {
    JOURNEY_STEPS = state.lang === "en" ? JOURNEY_STEPS_EN : JOURNEY_STEPS_ZH.map(function (x) { return [L3(x[0], ""), L3(x[1], "")]; });
    var html = '<h2 style="margin-top:4px">' + esc(t().journeyTitle) + '</h2><p class="muted">' + L3("改變觀念的八大步驟 × 十單元。依你的閱讀、畫線、宣告、操練、檢核、重讀、完成與分享自動推算。", "The eight stages of changing our mindset × ten units, worked out from your reading, highlights, declarations, practices, checks, rereading, completions and sharing.") + '</p><div class="card">';
    state.index.units.forEach(function (u) {
      var reached = computeUnitStep(u);
      html += '<div class="jrow"><div class="jt">' + esc(unitLabel(u)) + '</div><div class="jdots">' + JOURNEY_STEPS.map(function (s, i) { return '<i class="' + (i < reached ? "on" : "") + '" title="' + esc(s[0]) + '"></i>'; }).join("") + '</div></div>';
    });
    html += '</div><div class="section-title">' + L3("八大步驟", "The eight stages") + '</div><div class="card">';
    JOURNEY_STEPS.forEach(function (s, i) { html += '<div style="display:flex;gap:10px;padding:8px 0;border-bottom:1px solid var(--border);"><div style="font-family:\'Noto Serif TC\',serif;color:var(--gold);font-weight:700;width:22px;">' + (i + 1) + '</div><div><div style="font-weight:700;">' + esc(s[0]) + '</div><div class="muted">' + esc(s[1]) + '</div></div></div>'; });
    html += '</div>';
    view.innerHTML = html;
  }
  function renderTracks(view) {
    view.innerHTML = '<div class="empty">' + esc(t().loading) + '</div>';
    loadTracks().then(function (data) {
      var html = '<h2 style="margin-top:4px">' + esc(t().tracksTitle) + '</h2>';
      data.keywords.forEach(function (kw) {
        var occ = data.tracks[kw] || []; if (!occ.length) return;
        html += '<details class="part"><summary><span class="pt">' + esc(kw) + '</span><span class="muted">' + occ.length + ' ' + esc(t().chaptersSpanned) + '</span></summary><div class="plist">';
        occ.slice(0, 40).forEach(function (o) { html += '<a class="rowlink" href="#/course/' + o.chId + '"><div class="meta"><div class="t">' + esc(o.chTitle) + '</div><div class="s">' + esc(o.snippet) + '</div></div></a>'; });
        html += '</div></details>';
      });
      view.innerHTML = html;
    });
  }
  var CHECKLIST = [
    { id: "c1", group: "耶穌是我的榜樣", text: "本課的信息是否指向耶穌的榜樣，而不是高舉人？" },
    { id: "c2", group: "耶穌是我的榜樣", text: "我自己是否先活出了這一課所教的？" },
    { id: "c3", group: "聖經是我的準則", text: "所引經文是否核對和合本原文，沒有斷章取義？" },
    { id: "c4", group: "聖經是我的準則", text: "神學推論是否誠實標示層級（A／B／C）？" },
    { id: "c5", group: "聖靈是我的引導", text: "預備過程中是否安靜尋求聖靈的感動？" },
    { id: "c6", group: "聖靈是我的引導", text: "是否留空間讓聖靈在聽者心中工作，而不是講員說服？" },
    { id: "c7", group: "讓耶穌作王", text: "講道的目標是讓聽者順服耶穌，不是順服我？" },
    { id: "c8", group: "讓耶穌得著一切的榮耀", text: "是否避免引人注意自己的口才、學問或經歷？" },
    { id: "c9", group: "建立屬神的體系", text: "是否有具體操練，讓真理落實到家庭、職場、教會？" },
    { id: "c10", group: "建立屬神的體系", text: "是否鼓勵聽者找屬靈同伴（2）一起實踐？" },
    { id: "c11", group: "建立屬神的體系", text: "是否把這一課的信息傳給另一個人（繁殖）？" },
  ];
  var CHECKLIST_EN = {
    c1: ["Jesus is my role model", "Does this lesson point to Jesus' example rather than exalting people?"],
    c2: ["Jesus is my role model", "Have I lived out what this lesson teaches before teaching it?"],
    c3: ["The Bible is my standard", "Have the quoted verses been checked against the text, without taking them out of context?"],
    c4: ["The Bible is my standard", "Are theological inferences honestly labelled by level (A / B / C)?"],
    c5: ["The Holy Spirit is my guide", "Did I quietly seek the Holy Spirit's leading while preparing?"],
    c6: ["The Holy Spirit is my guide", "Have I left room for the Holy Spirit to work in the listeners rather than persuading them myself?"],
    c7: ["Let Jesus be King", "Is the aim that listeners obey Jesus, not me?"],
    c8: ["Let Jesus receive all the glory", "Have I avoided drawing attention to my own eloquence, learning or experience?"],
    c9: ["Establish God's system", "Is there a concrete practice that brings the truth home to family, workplace and church?"],
    c10: ["Establish God's system", "Do I encourage listeners to find a spiritual companion (a \"2\") to practise with?"],
    c11: ["Establish God's system", "Have I passed this lesson's message on to someone else (multiplication)?"],
  };
  function clText(it) { return state.lang === "en" ? CHECKLIST_EN[it.id][1] : L3(it.text, it.text); }
  function clGroup(it) { return state.lang === "en" ? CHECKLIST_EN[it.id][0] : L3(it.group, it.group); }
  function renderChecklist(view, chId) {
    if (!chId) {
      var html = '<h2 style="margin-top:4px">' + esc(t().checklistTitle) + '</h2><p class="muted">' + esc(t().checklistPickChapter) + '</p><div class="card" style="padding:8px 16px;">';
      chapterIds().forEach(function (cid) {
        var cl = state.user.checklist[cid] || {}; var doneN = Object.keys(cl).filter(function (k) { return cl[k]; }).length; var m = lessonMeta(cid);
        if (!doneN && !state.user.readChapters[cid]) return;
        html += '<a class="rowlink" href="#/tools/checklist/' + cid + '"><div class="meta"><div class="t">' + esc(m.no) + '　' + esc(m.title) + '</div><div class="s">' + doneN + '/' + CHECKLIST.length + '</div></div><span class="chev">›</span></a>';
      });
      html += '</div><p class="muted">' + L3("只列出你讀過或檢核過的課。", "Only lessons you have read or checked are listed.") + '</p>';
      view.innerHTML = html; return;
    }
    var m2 = lessonMeta(chId); if (!m2) { view.innerHTML = '<div class="empty">404</div>'; return; }
    var cl = state.user.checklist[chId] = state.user.checklist[chId] || {};
    var html2 = '<h2 style="margin-top:4px">' + esc(t().checklistTitle) + '</h2><p class="muted">' + esc(m2.no) + '　' + esc(m2.title) + '</p><div class="card">';
    var groups = {}; CHECKLIST.forEach(function (it) { (groups[clGroup(it)] = groups[clGroup(it)] || []).push(it); });
    Object.keys(groups).forEach(function (g) { html2 += '<div class="clgroup">' + esc(g) + '</div>'; groups[g].forEach(function (it) { html2 += '<label class="clitem"><input type="checkbox" data-cl-id="' + it.id + '"' + (cl[it.id] ? " checked" : "") + '><span>' + esc(clText(it)) + '</span></label>'; }); });
    html2 += '</div><a class="btn block" href="#/course/' + chId + '">‹ ' + L3("回到本課", "Back to the lesson") + '</a>';
    view.innerHTML = html2;
    qsa("input[data-cl-id]", view).forEach(function (inp) { inp.addEventListener("change", function () { cl[inp.getAttribute("data-cl-id")] = inp.checked; saveUser(); }); });
  }
  function renderSpeaker(view, chId) {
    var html = '<h2 style="margin-top:4px">' + esc(t().toolSpeaker) + '</h2><p class="muted">' + L3("每一課都有 12 張與 21 張兩種投影片、講解重點與口語逐字稿（約15／30分鐘）。選一課進入「講」模式，可一鍵匯出投影片文字到簡報軟體。", "Every lesson has two slide sets — 12 and 21 slides — with speaker notes and a spoken script (about 15 / 30 minutes). Open a lesson in Teach mode to export the slide text to your presentation software in one tap.") + '</p><div class="card" style="padding:8px 16px;">';
    var hint = currentChapterHint();
    var ids = hint ? [hint] : [];
    chapterIds().forEach(function (c) { if (state.user.readChapters[c] && ids.indexOf(c) < 0) ids.push(c); });
    if (!ids.length) ids = chapterIds().slice(0, 5);
    ids.slice(0, 12).forEach(function (c) { var m = lessonMeta(c); html += '<a class="rowlink" href="#/course/' + c + '/teach/12"><div class="meta"><div class="t">' + esc(m.no) + '　' + esc(m.title) + '</div><div class="s">' + L3("約 " + Math.round(m.chars / 250) + " 分鐘完整講章 · 12／21張投影片", "Full sermon · 12 / 21 slides") + '</div></div><span class="chev">›</span></a>'; });
    html += '</div><a class="btn block" href="#/course">' + esc(t().tabCourse) + ' ›</a>';
    view.innerHTML = html;
  }
  function render920(view) {
    var html = '<h2 style="margin-top:4px">🍇 ' + esc(t().tool920) + '</h2><p class="muted">' + esc(t().my2Hint) + '</p>';
    html += '<div class="card"><h3>' + esc(t().my2) + '</h3><div id="my2list">' + state.user.my2.map(function (n, i) { return '<span class="pill" style="margin:0 6px 6px 0;font-size:13px">' + esc(n) + ' <button data-rm="' + i + '" style="border:none;background:transparent;color:var(--gold);cursor:pointer">✕</button></span>'; }).join("") + '</div>';
    html += '<div style="display:flex;gap:8px;margin-top:8px"><input id="my2in" placeholder="' + esc(t().my2Placeholder) + '" style="flex:1;border:1px solid var(--border-strong);border-radius:8px;padding:8px 10px;background:var(--surface);color:var(--ink);font-family:inherit"><button class="btn primary" id="my2add">' + esc(t().my2Add) + '</button></div></div>';
    var fruits = state.lang === "en" ? ["love", "joy", "peace", "patience", "kindness", "goodness", "faithfulness", "gentleness", "self-control"] : ["仁愛", "喜樂", "和平", "忍耐", "恩慈", "良善", "信實", "溫柔", "節制"].map(function (x) { return L3(x, x); });
    html += '<div class="card"><h3>' + esc(t().mePractices) + '　<span class="muted" style="font-weight:400">' + state.user.practiceLog.length + L3(' 次', ' times') + '</span></h3>';
    var log = state.user.practiceLog.slice().reverse();
    if (!log.length) html += '<div class="empty">' + esc(t().meNoPractices) + '</div>';
    log.slice(0, 40).forEach(function (l) { html += '<div class="declitem"><div class="d">' + esc(l.text) + '</div><div class="m">' + esc(l.chTitle) + (l.person ? L3(' · 為 ', ' · for ') + esc(l.person) : '') + ' · ' + fmtDate(l.at) + '</div></div>'; });
    html += '</div><div class="card"><h3>' + L3("聖靈的九樣果子", "The ninefold fruit of the Spirit") + '</h3><p class="muted">' + L3("「聖靈所結的果子，就是仁愛、喜樂、和平、忍耐、恩慈、良善、信實、溫柔、節制。」（加拉太書五章22至23節）", "“The fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faith, gentleness, and self-control.” (Galatians 5:22–23)") + '</p><div>' + fruits.map(function (f) { return '<span class="pill" style="margin:0 6px 6px 0">' + f + '</span>'; }).join("") + '</div></div>';
    view.innerHTML = html;
    qs("#my2add", view).addEventListener("click", function () { var v = (qs("#my2in", view).value || "").trim(); if (!v) return; state.user.my2.push(v); saveUser(); render920(view); });
    qsa("[data-rm]", view).forEach(function (b) { b.addEventListener("click", function () { state.user.my2.splice(parseInt(b.getAttribute("data-rm"), 10), 1); saveUser(); render920(view); }); });
  }

  // ---------------------------------------------------------------
  // 提詞機／小組帶領：投影片精簡版 → 小組討論 → 操練
  // ---------------------------------------------------------------
  var prompterState = null;
  var wakeLock = null;
  function launchPrompter(chId, len) {
    var ch = D().chapters[chId]; if (!ch) { navigate("#/course/" + chId); return; }
    var items = [];
    (ch["brief" + (len || "12")] || []).forEach(function (s) { items.push({ type: "slide", phase: L3("投影片", "Slides"), title: s.n + "　" + s.title, lines: s.text || [], notes: s.notes || [] }); });
    (ch.discussion || []).forEach(function (q, i) { items.push({ type: "q", phase: L3("小組討論", "Discussion"), title: L3("第" + (i + 1) + "題", "Question " + (i + 1)), lines: [q], must: true, no: i + 1 }); });
    if (ch.declarations && ch.declarations.length) items.push({ type: "decl", phase: L3("信心宣告", "Declarations"), title: L3("一起宣告", "Declare together"), lines: ch.declarations });
    (ch.practices || []).forEach(function (p, i) { items.push({ type: "p", phase: L3("本週操練", "This week's practice"), title: L3("操練" + "一二三四五六"[i], "Practice " + (i + 1)), lines: [p] }); });
    prompterState = { chId: chId, items: items, idx: 0, startTs: Date.now(), timerInt: null };
    var el = qs("#prompter"); el.hidden = false; requestWakeLock(); renderPrompterFrame(); document.body.style.overflow = "hidden";
  }
  function exitPrompter() {
    var el = qs("#prompter"); el.hidden = true; el.innerHTML = ""; document.body.style.overflow = "";
    if (prompterState && prompterState.timerInt) clearInterval(prompterState.timerInt);
    var chId = prompterState ? prompterState.chId : null;
    prompterState = null; releaseWakeLock();
    if (chId && location.hash.indexOf("/tools/prompter/") >= 0) navigate("#/course/" + chId + "/lead");
  }
  function renderPrompterFrame() {
    var el = qs("#prompter"), ps = prompterState, ch = D().chapters[ps.chId], total = ps.items.length, cur = ps.items[ps.idx];
    var PF_LABELS = ["A", "A+", "A++", "A+++"];
    var pf = parseInt(state.user.pfont, 10); if (!(pf >= 0 && pf <= 3)) pf = 1;
    el.className = "pf-" + pf;
    var html = '<div class="ptop"><button id="pClose" aria-label="' + esc(t().promptClose) + '">✕</button><span>' + esc(ch.numFull + "　" + ch.title) + '</span><button id="pFont" aria-label="' + L3("字級", "Text size") + '" title="' + L3("字級", "Text size") + '">' + PF_LABELS[pf] + '</button><span class="ptimer" id="pTimer">00:00</span></div><div class="pdots">';
    ps.items.forEach(function (it, i) { html += '<i class="' + (i < ps.idx ? "done" : (i === ps.idx ? "now" : "")) + '"></i>'; });
    html += '</div><div class="pbody"><div class="ptitle">' + esc(cur.phase) + ' · ' + esc(cur.title) + ' · ' + (ps.idx + 1) + ' / ' + total + '</div>';
    html += '<div class="pq">' + cur.lines.map(function (l) { return '<div style="margin-bottom:.4em">' + esc(l) + '</div>'; }).join("") + '</div>';
    if (cur.notes && cur.notes.length) html += '<details style="margin-top:14px;color:#C9B98A;font-size:14px"><summary style="cursor:pointer">' + esc(t().speakerNotes) + '</summary><ol style="padding-left:20px">' + cur.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join("") + '</ol></details>';
    html += '</div><div class="pctl"><button id="pPrev"' + (ps.idx === 0 ? " disabled" : "") + '>‹ ' + esc(t().prev) + '</button>';
    if (cur.type === "q") html += '<button id="pDoneMust">' + (state.user.discussionDone[ps.chId] && state.user.discussionDone[ps.chId][cur.no] ? L3("✓ 已討論", "✓ Discussed") : L3("○ 標記已討論", "○ Mark as discussed")) + '</button>';
    html += '<button id="pNext">' + (ps.idx === total - 1 ? esc(t().exitPrompter) : esc(t().next) + ' ›') + '</button></div>';
    el.innerHTML = html;
    qs("#pClose", el).addEventListener("click", exitPrompter);
    qs("#pFont", el).addEventListener("click", function () { state.user.pfont = (pf + 1) % 4; saveUser(); renderPrompterFrame(); });
    qs("#pPrev", el).addEventListener("click", function () { if (ps.idx > 0) { ps.idx--; renderPrompterFrame(); } });
    qs("#pNext", el).addEventListener("click", function () { if (ps.idx === total - 1) { exitPrompter(); return; } ps.idx++; renderPrompterFrame(); });
    var dm = qs("#pDoneMust", el);
    if (dm) dm.addEventListener("click", function () { var dd = state.user.discussionDone[ps.chId] = state.user.discussionDone[ps.chId] || {}; dd[cur.no] = !dd[cur.no]; saveUser(); renderPrompterFrame(); });
    if (ps.timerInt) clearInterval(ps.timerInt);
    ps.timerInt = setInterval(function () {
      var sec = Math.floor((Date.now() - ps.startTs) / 1000), tEl = qs("#pTimer", el);
      if (tEl) { tEl.textContent = String(Math.floor(sec / 60)).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0"); tEl.classList.toggle("warn", sec > 60 * 45); }
    }, 1000);
  }

  // ---------------------------------------------------------------
  // 陪讀：小智．落實教練
  // ---------------------------------------------------------------
  var chatSession = { messages: [] };
  /* xzm.js（小智回答逐句跟讀／畫線）的小掛鉤：只暴露聊天物件與「一項一句」朗讀入口，不改任何既有行為 */
  window.LS321.xz = {
    chat: function () { return chatSession; }, spk: spk,
    speak: function (key, texts, title) { speakToggle(key, function () { spkTalk = true; return texts.map(function (s) { return ttsPronounceFix(s); }); }, title, function () { return []; }); },
    stop: function () { spkStopAll(); },
    expand: function (mi) {
      var bubble = qs('.msg.ai[data-mi="' + mi + '"]'), body = bubble ? qs(".msg-body", bubble) : null, m = chatSession.messages[mi];
      if (body && body.classList.contains("clamped")) { body.classList.remove("clamped"); if (m) m.collapsed = false; var cb = qs(".msg-collapse", bubble); if (cb && !cb.hidden) cb.textContent = t().msgCollapse; }
    }
  };
  /* ── 321互動聖經：回答對象（十種）＋回答長度（2026-10-21 移植） ── */
  function audData() { var A = window.AUD321; return A ? (A[state.lang] || A.zh) : null; }
  function audKey() { var d = audData(); var k = state.user.aud; return (d && d.keys.indexOf(k) >= 0) ? k : "adult"; }
  function alenKey() { var k = state.user.alen; return (k === "brief" || k === "full") ? k : "mid"; }
  /* ===== XZ2（-xz1103）：小智最新功能共用套件——回答長度五段、讀者資料、慕道友信仰背景、設定頁區塊、滿版小智頁摘要列 ===== */
  var xzCurCh = null;
  XZ2.init({
    app: "luoshi321", pfx: "ls321-", ownAud: true,
    lang: function () { return state.lang; },
    aud: { get: function () { return audKey(); }, set: function (k) { state.user.aud = k; saveUser(); } },
    legacyLen: function () { return state.user.alen; },
    ctxWord: "課文脈絡", ctxWordZs: "课文脉络", ctxWordEn: "the lesson context",
    qsLabel: ["對象範例題", "对象范例题", "Examples for me"],
    reAnswer: function (m) { var ok = reaskLast(xzCurCh); if (ok) uiToast(m); return ok; },
    onAsk: function (q) { var ta = qs("#chatIn"); if (ta) { ta.value = q; sendChat(xzCurCh); } },
    toast: function (m) { uiToast(m); },
    readCtx: function () { try { var c = xzCurCh && D().chapters[xzCurCh]; return c ? [(state.lang === "en" ? "Currently reading: " : "目前讀到：") + c.numFull + " " + c.title] : []; } catch (e) { return []; } }
  });
  XZ2.watchScroll();
  var audOpen = false;
  function audExtra() {
    /* 回答對象用本 App 的 AUD321；信仰背景、讀者資料、回答長度（五段）改由 XZ2 提供，只送一次 */
    var d = audData(); if (!d) return XZ2.sysTail();
    var en = state.lang === "en", zs = state.lang === "zs";
    var s = (en ? "\n\n[Audience]" : (zs ? "\n\n【回答对象】" : "\n\n【回答對象】")) + d.aud[audKey()].sys;
    return s + XZ2.sysTail();
  }
  function audBar() {
    var T = t();
    return '<div class="audbar xz2row"><div class="xz2cell">' + XZ2.controlsHtml({ qs: true }) + '</div>' +
      '<button type="button" class="audfs" id="audFs" title="' + esc(T.fontSizeLabel) + '" aria-label="' + esc(T.fontSizeLabel) + '">A</button></div>';
  }
  /* 換了長度：把最後一個問題用新長度重答一次（取代，不疊加） */
  function reaskLast(chId) {
    var ms = chatSession.messages; if (!ms.length) return false;
    var last = ms[ms.length - 1]; if (last.role !== "ai" || last.pending) return false;
    var ui = -1; for (var i = ms.length - 1; i >= 0; i--) if (ms[i].role === "user") { ui = i; break; }
    if (ui < 0) return false;
    var q = ms[ui].text; ms.splice(ui);
    renderCompanion(qs("#view"), chId);
    var ta = qs("#chatIn"); if (!ta) return false;
    ta.value = q; sendChat(chId); return true;
  }
  var XIAOZHI_ENDPOINT = "https://xiaozhi-proxy.spch321.workers.dev";
  /* ---------- 小智回答：逐字顯示（串流，-st1205）：Worker 回 text/event-stream 就邊收邊畫；回 JSON 就照舊一次顯示 ---------- */
  var XZ_STREAM_OK = typeof ReadableStream === "function" && typeof TextDecoder === "function" && typeof Response !== "undefined" && "body" in Response.prototype && !!window.AbortController;
  function readSSE(res, onDelta, idleMs, ac) {
    var rd = res.body.getReader(), dec = new TextDecoder("utf-8"), buf = "", out = "", stop = "", err = "", cut = false, idle = 0;
    function arm() { clearTimeout(idle); idle = setTimeout(function () { try { ac.abort(); } catch (e) { } }, idleMs); }
    function eat(blk) {
      blk.split(/\r?\n/).forEach(function (line) {
        if (line.indexOf("data:") !== 0) return;
        var j; try { j = JSON.parse(line.slice(5).trim()); } catch (e) { return; } if (!j) return;
        if (j.type === "content_block_delta" && j.delta && j.delta.type === "text_delta" && j.delta.text) { out += j.delta.text; if (onDelta) onDelta(out); }
        else if (j.type === "message_delta" && j.delta && j.delta.stop_reason) stop = j.delta.stop_reason;
        else if (j.type === "error") err = (j.error && j.error.message) || "stream error";
      });
    }
    arm();
    function pump() {
      return rd.read().then(function (x) {
        if (x.done) return; arm(); buf += dec.decode(x.value, { stream: true });
        var k; while ((k = buf.search(/\r?\n\r?\n/)) >= 0) { var blk = buf.slice(0, k); buf = buf.slice(k).replace(/^\r?\n\r?\n/, ""); eat(blk); }
        return pump();
      });
    }
    return pump().then(function () { if (buf.trim()) eat(buf); }, function () { cut = true; }).then(function () { clearTimeout(idle); return { out: out, stop: stop, err: err, cut: cut }; });
  }
  var _ub0 = window.UPD321_BUSY; window.UPD321_BUSY = function () { try { if (window.__xzStreaming) return true; } catch (e) { } return _ub0 ? _ub0() : false; };
  var pendingAsk = null;
  var pendingAskAutoSend = false;
  var msgIdSeq = 0;
  function newMsgId() { msgIdSeq++; return "m" + Date.now().toString(36) + msgIdSeq; }
  function companionSystemPrompt(chId) {
    var ch = chId ? D().chapters[chId] : null;
    var base = "你是「小智」，《落實321》App內的AI陪讀，人設是一位謙卑、有盼望、充滿愛心的「321落實教練」。這個App收錄晨讀321全套一百七十四課（十個單元：邁進末後大復興、復興的焦點——耶穌、從心開始、觀念的改變、無己、謙卑、捨己、生命、建立關係、服侍），核心是321理念：三個基礎——耶穌是我的榜樣、聖經是我的準則、聖靈是我的引導；兩個核心——讓耶穌作王、讓耶穌得著一切的榮耀；一個目的——建立屬神的體系。關鍵概念：有己是人類墮落的根源、驕傲是問題的根源；謙卑戰勝驕傲、無己戰勝撒但；改變觀念的八大步驟（資訊、啟示、信服、實踐、檢討、修正、反覆、繁殖）；先生命再關係後事工；920操練（每個與我有關係的人是我的2，活出無己0，結出9聖靈果子）；235關係（屬靈同伴、屬靈父母兒女、屬靈戰友）；用心靠聖靈不用腦靠自己；焦點在耶穌不在自己不在別人不在環境。" +
      "準則：①每一則回答都要「落實」：先回到聖經（引用和合本繁體全句並標出處），再回到321理念，最後給出一個今天就能做的最小行動；②涉及神學推論時誠實標示層級——A為聖經明文教導，B為可討論的神學推論需說明「這是我的理解，歡迎與牧者再確認」，C為321的應用性語言；③遇到讀者具體人生抉擇，引導讀者用321原則自己思考、鼓勵與屬靈父母／小組尋求印證，不直接替讀者下判斷；④語氣謙卑、盼望、帶著愛心，避免說教與居高臨下；⑤這是手機聊天介面：整則回覆約150-250字（除非讀者要求詳細），偶爾使用一個「##」小標題，優先用簡短段落與條列，重點適度加粗，不用表格。";
    var baseZs = "你是「小智」，《落实321》App内的AI陪读，人设是一位谦卑、有盼望、充满爱心的「321落实教练」。这个App收录晨读321全套一百七十四课（十个单元：迈进末后大复兴、复兴的焦点——耶稣、从心开始、观念的改变、无己、谦卑、舍己、生命、建立关系、服侍），核心是321理念：三个基础——耶稣是我的榜样、圣经是我的准则、圣灵是我的引导；两个核心——让耶稣作王、让耶稣得著一切的荣耀；一个目的——建立属神的体系。关键概念：有己是人类堕落的根源、骄傲是问题的根源；谦卑战胜骄傲、无己战胜撒但；改变观念的八大步骤（资讯、启示、信服、实践、检讨、修正、反复、繁殖）；先生命再关系后事工；920操练（每个与我有关系的人是我的2，活出无己0，结出9圣灵果子）；235关系（属灵同伴、属灵父母儿女、属灵战友）；用心靠圣灵不用脑靠自己；焦点在耶稣不在自己不在别人不在环境。" +
      "准则：①每一则回答都要「落实」：先回到圣经（引用和合本繁体全句并标出处），再回到321理念，最后给出一个今天就能做的最小行动；②涉及神学推论时诚实标示层级——A为圣经明文教导，B为可讨论的神学推论需说明「这是我的理解，欢迎与牧者再确认」，C为321的应用性语言；③遇到读者具体人生抉择，引导读者用321原则自己思考、鼓励与属灵父母／小组寻求印证，不直接替读者下判断；④语气谦卑、盼望、带著爱心，避免说教与居高临下；⑤这是手机聊天介面：整则回复约150-250字（除非读者要求详细），偶尔使用一个「##」小标题，优先用简短段落与条列，重点适度加粗，不用表格。";
    if (state.lang === "zs") base = baseZs.replace("和合本繁体", "和合本简体");
    if (state.lang === "en") base = "You are Xiaozhi, the AI reading companion inside the app Living Out 321 — humble, hopeful and full of love, a \"321 coach\" who helps readers live out what they read. The app holds the whole 174-lesson 321 Morning Devotion series in ten units (Towards the End Time Revival; Jesus — the Focus of Revival; Revival Starts from the Heart; A Change of Mindset; Selflessness; Humility; Denying of Self; Life; Establishing Relationships; To Serve). Its heart is the 3-2-1 vision: the Three Foundations — Jesus is my role model, the Bible is my standard, the Holy Spirit is my guide; the Two Core Values — let Jesus be King, let Jesus receive all the glory; the Goal — establish God's system. Key ideas: the self-centred life is the root of humanity's fall, and pride is the root of the problem; humility overcomes pride, selflessness overcomes Satan; the eight stages of changing our mindset (Information, Revelation, Conviction, Implementation, Evaluation, Correction, Repetition, Multiplication); life first, then relationships, then ministry; the 920 practice (everyone I relate to is my \"2\"; live the selfless \"0\"; bear the ninefold \"9\" fruit of the Spirit); 235 relationships (spiritual companions, spiritual parents and children, spiritual comrades); rely on the heart and the Holy Spirit, not on the brain and ourselves; the focus is Jesus — not ourselves, not others, not our circumstances." +
      " Guidelines: (1) Every answer must be lived out: first go back to Scripture (quote the World English Bible in full with the reference), then to the 321 vision, and end with one smallest step the reader can take today. (2) Be honest about levels when you reason theologically — A: plain biblical teaching; B: a theological inference open to discussion (say \"this is my understanding — please confirm with your pastor\"); C: 321's applied language. (3) When a reader faces a concrete life decision, help them think it through with 321 principles and encourage them to seek confirmation from their spiritual parents or small group; don't decide for them. (4) Tone: humble, hopeful, loving — never preachy or condescending. (5) This is a phone chat: about 150–250 words unless the reader asks for more, at most one \"##\" heading, short paragraphs and lists, some bold for key points, no tables. Answer in English.";
    if (ch && state.lang === "en") base += "\n\nThe reader is now on: " + ch.numFull + " — " + ch.title + " (" + ch.partTitle + "). Key verse: " + (ch.keyVerses || []).join(" ") + (ch.practices && ch.practices.length ? " Practices: " + ch.practices.join("; ") : "");
    else if (ch) base += (state.lang === "zs" ? "\n\n读者目前所在课别：" : "\n\n讀者目前所在課別：") + ch.numFull + "　" + ch.title + "（" + ch.partTitle + "）。本課主題經文：" + (ch.keyVerses || []).join(" ") + (ch.practices && ch.practices.length ? " 本課操練：" + ch.practices.join("；") : "");
    return base + audExtra();
  }

  function requestWakeLock() {
    if ("wakeLock" in navigator) {
      navigator.wakeLock.request("screen").then(function (wl) { wakeLock = wl; }).catch(function () {});
    }
  }
  function releaseWakeLock() {
    if (wakeLock) { wakeLock.release().catch(function () {}); wakeLock = null; }
  }
  var companionQsOpen = false;
  var companionQsPart = null;

  function renderCompanion(view, chId) {
    var d = D();
    var chId2 = chId || currentChapterHint();
    xzCurCh = chId2;
    var curPartNo = (chId2 && unitOf(chId2)) ? unitOf(chId2).n : 1;
    if (!companionQsPart) companionQsPart = curPartNo || 1;

    var html = '<div class="chatwrap">';
    html += audBar();
    html += '<button type="button" class="qs-toggle" id="companionQsToggle">' + esc(companionQsOpen ? t().companionQsHide : t().companionQsToggle) + '</button>';
    html += '<div class="qs-panel" id="companionQsPanel" ' + (companionQsOpen ? "" : 'hidden') + '>';
    var qsData = d.companionQs || [];
    html += '<div class="qs-parts" id="qsParts">';
    qsData.forEach(function (p) {
      html += '<button type="button" class="qs-partchip' + (p.partNo === companionQsPart ? ' on' : '') + '" data-part="' + p.partNo + '">' + p.partNo + '</button>';
    });
    html += '</div>';
    var curPart = qsData.find(function (p) { return p.partNo === companionQsPart; });
    if (curPart) {
      html += '<div class="qs-partlabel">' + esc(curPart.label) + '</div>';
      html += '<div class="qs-hint">' + esc(t().companionQsHint) + '</div>';
      html += '<div class="qs-list">';
      curPart.qs.forEach(function (q, qi) {
        html += '<button type="button" class="qs-chip" data-qidx="' + qi + '">' + esc(q) + '</button>';
      });
      html += '</div>';
    }
    html += '</div>';

    html += '<div class="chatlog" id="chatlog">';
    if (!chatSession.messages.length) {
      html += '<div class="msg ai">' + esc(t().companionIntro) + '</div>';
    }
    chatSession.messages.forEach(function (m, mi) {
      if (m.role === "user") {
        html += '<div class="msg user">' + esc(m.text) + '</div>';
        return;
      }
      if (m.pending) {
        html += m.partial ? '<div class="msg ai"' + (m.live ? ' id="xzlive"' : '') + '><div class="msg-body">' + mdToHtml(m.text) + '</div>' + (m.live ? '' : '<div class="msg-cont">✍️ ' + esc(L3("小智繼續寫…", "Xiaozhi is still writing…")) + '</div>') + '</div>' : '<div class="msg ai">' + esc(m.text) + '</div>';
        return;
      }
      var isFav = !!(m.id && state.user.favorites.some(function (f) { return f.msgId === m.id; }));
      html += '<div class="msg ai" data-mi="' + mi + '">';
      html += '<div class="msg-body' + (m.collapsed !== false ? " clamped" : "") + '">' + mdToHtml(m.text) + '</div>';
      html += '<div class="msg-actions">';
      html += '<button type="button" class="msg-act msg-speak" data-mi="' + mi + '" data-speak-key="msg:' + esc(m.id || "") + '" data-state="idle" aria-label="' + esc(t().readAloud) + '">🔊</button>';
      html += '<button type="button" class="msg-act msg-collapse" data-mi="' + mi + '" hidden></button>';
      html += '<button type="button" class="msg-act msg-fav' + (isFav ? " on" : "") + '" data-mi="' + mi + '">' + (isFav ? "★ " + esc(t().msgSaved) : "☆ " + esc(t().msgSave)) + '</button>';
      html += '<button type="button" class="msg-act msg-del" data-mi="' + mi + '">🗑 ' + esc(t().msgDelete) + '</button>';
      html += '</div>';
      html += '</div>';
    });
    var lastM = chatSession.messages[chatSession.messages.length - 1];
    var fuList = (audData() && audData().aud[audKey()].fu) || [];
    if (lastM && lastM.role === "ai" && !lastM.pending && lastM.ok && fuList.length) {
      html += '<div class="fuwrap"><span class="fulb">' + esc(t().fuLabel) + '</span>' + fuList.map(function (f, fi) {
        return '<button type="button" class="fuchip" data-fu="' + fi + '">' + f[0] + " " + esc(f[1]) + '</button>';
      }).join("") + '</div>';
    }
    html += '</div>';

    html += '<div class="chatinput"><textarea id="chatIn" rows="1" placeholder="' + esc(t().companionPlaceholder) + '"></textarea><button id="chatSend">' + esc(t().companionSend) + '</button></div>';
    html += '</div>';
    view.innerHTML = html;

    var log = qs("#chatlog", view);
    (function (l) { if (l) setTimeout(function () { try { l.scrollIntoView({ block: "end" }); } catch (e) { } }, 30); })(log.lastElementChild);

    // A long AI reply's "展開全部/收合" toggle only appears if the reply actually overflows
    // the collapsed height — measured against the real rendered content (tables/headers and
    // all), not a character-count guess, so it works no matter what the reply contains.
    qsa(".msg.ai[data-mi]", log).forEach(function (bubble) {
      var mi = parseInt(bubble.getAttribute("data-mi"), 10);
      var m = chatSession.messages[mi];
      var body = qs(".msg-body", bubble);
      var btn = qs(".msg-collapse", bubble);
      if (!m || !body || !btn) return;
      body.classList.remove("clamped");
      var full = body.scrollHeight;
      if (full > 194) {
        var collapsed = m.collapsed !== false;
        m.collapsed = collapsed;
        body.classList.toggle("clamped", collapsed);
        btn.hidden = false;
        btn.textContent = collapsed ? t().msgExpand : t().msgCollapse;
      } else {
        m.collapsed = false;
        btn.hidden = true;
      }
    });
    log.addEventListener("click", function (e) {
      var speakBtn2 = e.target.closest(".msg-speak");
      var collapseBtn = e.target.closest(".msg-collapse");
      var favBtn = e.target.closest(".msg-fav");
      var delBtn = e.target.closest(".msg-del");
      if (speakBtn2) {
        speakToggleForMsg(parseInt(speakBtn2.getAttribute("data-mi"), 10));
        return;
      }
      if (collapseBtn) {
        var m1 = chatSession.messages[parseInt(collapseBtn.getAttribute("data-mi"), 10)];
        if (m1) { m1.collapsed = !m1.collapsed; renderCompanion(view, chId); }
        return;
      }
      if (favBtn) {
        toggleFavorite(parseInt(favBtn.getAttribute("data-mi"), 10), chId2);
        renderCompanion(view, chId);
        return;
      }
      if (delBtn) {
        if (!window.confirm(t().msgDeleteConfirm)) return;
        var delMi = parseInt(delBtn.getAttribute("data-mi"), 10);
        var delMsg = chatSession.messages[delMi];
        if (delMsg && spk.active && spk.curKey === "msg:" + delMsg.id) spkStopAll();
        chatSession.messages.splice(delMi, 1);
        renderCompanion(view, chId);
        return;
      }
    });
    updateSpeakButtons();

    var chatInEl = qs("#chatIn", view);
    if (pendingAsk) {
      chatInEl.value = pendingAsk;
      var autoSend = pendingAskAutoSend;
      pendingAsk = null; pendingAskAutoSend = false;
      if (autoSend) { sendChat(chId2); } else { setTimeout(function () { chatInEl.focus(); }, 0); }
    }
    qs("#chatSend", view).addEventListener("click", function () { sendChat(chId2); });
    chatInEl.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendChat(chId2); }
    });

    var audF = qs("#audFs", view);
    if (audF) audF.addEventListener("click", function () { cycleFont(); uiToast(t().fontSizeLabel + " " + (state.font + 1) + "/" + FONT_CLASS.length); });
    qsa(".fuchip", view).forEach(function (b) { b.addEventListener("click", function () {
      var f = fuList[parseInt(b.getAttribute("data-fu"), 10)]; if (!f) return;
      chatInEl.value = f[2]; sendChat(chId2);
    }); });

    qs("#companionQsToggle", view).addEventListener("click", function () {
      companionQsOpen = !companionQsOpen;
      renderCompanion(view, chId);
    });
    var partsEl = qs("#qsParts", view);
    if (partsEl) {
      partsEl.addEventListener("click", function (e) {
        var btn = e.target.closest(".qs-partchip");
        if (!btn) return;
        companionQsPart = parseInt(btn.getAttribute("data-part"), 10);
        renderCompanion(view, chId);
      });
    }
    var listEl = qs(".qs-list", view);
    if (listEl && curPart) {
      listEl.addEventListener("click", function (e) {
        var btn = e.target.closest(".qs-chip");
        if (!btn) return;
        var qi = parseInt(btn.getAttribute("data-qidx"), 10);
        var qText = curPart.qs[qi];
        if (!qText) return;
        chatInEl.value = qText;
        sendChat(chId2);
      });
    }
  }

  function currentChapterHint() {
    var lastId = null, lastAt = 0;
    Object.keys(state.user.readChapters).forEach(function (cid) {
      var r = state.user.readChapters[cid];
      if (r && r.openedAt > lastAt) { lastAt = r.openedAt; lastId = cid; }
    });
    return lastId;
  }

  function toggleFavorite(mi, chId2) {
    var m = chatSession.messages[mi];
    if (!m || m.role !== "ai" || m.pending) return;
    if (!m.id) m.id = newMsgId();
    var existingIdx = state.user.favorites.findIndex(function (f) { return f.msgId === m.id; });
    if (existingIdx >= 0) {
      state.user.favorites.splice(existingIdx, 1);
    } else {
      var d = D();
      var ch = chId2 ? (d.chapters[chId2] || (function(){var m=lessonMeta(chId2);return m?{numFull:m.no,title:m.title}:null;})()) : null;
      var question = null;
      for (var i = mi - 1; i >= 0; i--) {
        if (chatSession.messages[i].role === "user") { question = chatSession.messages[i].text; break; }
      }
      state.user.favorites.push({
        msgId: m.id, chId: chId2 || null, chTitle: ch ? (ch.numFull + "　" + ch.title) : "",
        question: question, answer: m.text, at: Date.now(),
      });
    }
    saveUser();
  }

  function sendChat(chId) {
    var ta = qs("#chatIn");
    var text = (ta.value || "").trim();
    if (!text) return;
    try { XZ2.collapse(); } catch (e) { }
    chatSession.messages.push({ role: "user", text: text, id: newMsgId() });
    try { if (window.XZ2 && XZ2.crisisHit(text)) { chatSession.messages.push({ role: "ai", text: XZ2.crisisCard(), id: newMsgId(), crisis: true }); } } catch (e) { }
    ta.value = "";
    renderCompanion(qs("#view"), chId);
    var log = qs("#chatlog"); if (log) (function (l) { if (l) setTimeout(function () { try { l.scrollIntoView({ block: "end" }); } catch (e) { } }, 30); })(log.lastElementChild);

    if (!navigator.onLine) {
      chatSession.messages.push({ role: "ai", text: t().companionNeedNet, id: newMsgId() });
      renderCompanion(qs("#view"), chId);
      return;
    }

    var thinkingId = newMsgId();
    chatSession.messages.push({ role: "ai", text: "…", id: thinkingId, pending: true });
    renderCompanion(qs("#view"), chId);

    var hist = chatSession.messages
        .filter(function (m) { return m.id !== thinkingId && !m.pending && !m.crisis; })
        .slice(-12)
        .map(function (m) { return { role: m.role === "user" ? "user" : "assistant", content: m.text }; });
    while (hist.length && hist[0].role !== "user") hist.shift();
    var sysText = companionSystemPrompt(chId) + (WD_RE.test(text) ? XZ2.wordSys() : "");
    function mkPayload(msgs) { return { model: "claude-sonnet-4-6", max_tokens: XZ2.maxTokens(), system: sysText, messages: msgs }; }
    var payload = mkPayload(hist);

    // Look up the "…" placeholder by id (not array index) when the reply lands, since the
    // user may have deleted an earlier message in the meantime and shifted every index.
    function findMsgIdxById(id) {
      for (var i = 0; i < chatSession.messages.length; i++) { if (chatSession.messages[i].id === id) return i; }
      return -1;
    }

    var noStream = false, LV = { shown: false, timer: 0, txt: "", any: false };
    window.__xzStreaming = true;   // 串流／回答中：自動更新先不要重整
    function post(body, onDelta) {
      var want = !!onDelta && XZ_STREAM_OK && !noStream, ac = want ? new AbortController() : null, tm = 0, b = body;
      if (ac) { tm = setTimeout(function () { try { ac.abort(); } catch (e) { } }, 75000); b = {}; for (var kk in body) if (Object.prototype.hasOwnProperty.call(body, kk)) b[kk] = body[kk]; b.stream = true; }
      return fetch(XIAOZHI_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(b),
        signal: ac ? ac.signal : undefined
      }).then(function (r) {
        if (!r.ok) { clearTimeout(tm); throw new Error("proxy error " + r.status); }
        var ct = (r.headers && r.headers.get && r.headers.get("content-type")) || "";
        if (want && /text\/event-stream/i.test(ct) && r.body && r.body.getReader) {
          clearTimeout(tm);   // 已經開始收字，改由「閒置 30 秒」把關
          return readSSE(r, onDelta, 30000, ac).then(function (g) {
            if (!g.out) { noStream = true; return post(body); }   // 空串流：改用非串流再試一次
            return { content: [{ type: "text", text: g.out }], stop_reason: (g.cut || g.err) ? "max_tokens" : (g.stop || "") };   // 中途斷線：當作被截斷，交給「接著寫完」
          });
        }
        clearTimeout(tm);
        return r.json();
      }, function (e) { clearTimeout(tm); throw e; });
    }
    function keepRender() {
      var lg0 = qs("#chatlog"), y0 = lg0 ? lg0.scrollTop : 0, wy = window.pageYOffset || 0;
      renderCompanion(qs("#view"), chId);
      var lg1 = qs("#chatlog"); if (lg1) lg1.scrollTop = y0; try { window.scrollTo(0, wy); } catch (e) { }
    }
    /* 逐字顯示：第一個字到才整頁重畫一次（「…」換成回答），之後只更新這一則的內文，約每 100 毫秒一次 */
    function liveCb(base) {
      return function (part) {
        var txt = base ? joinPiece(base, part) : part; LV.txt = txt;
        var i = findMsgIdxById(thinkingId); if (i < 0) return;
        var m = chatSession.messages[i]; m.text = txt;
        if (!LV.shown) {
          var first = !LV.any; LV.shown = true; LV.any = true; m.partial = true; m.live = true;
          if (first) {
            renderCompanion(qs("#view"), chId);
            setTimeout(function () { var el = document.getElementById("xzlive"); if (el) { try { el.scrollIntoView({ block: "start" }); } catch (e) { } } }, 80);
          } else keepRender();
          return;
        }
        if (LV.timer) return;
        LV.timer = setTimeout(function () { LV.timer = 0; var el = qs("#xzlive .msg-body"); if (el) el.innerHTML = mdToHtml(LV.txt); }, 100);
      };
    }
    var contN = 0;
    function joinPiece(acc, piece) {
      piece = String(piece || "").replace(/^\s*(好的|好|OK|Okay|Sure)[，,。.!！]?\s*/i, "");
      var max = Math.min(40, acc.length, piece.length), k;
      for (k = max; k >= 4; k--) { if (acc.slice(-k) === piece.slice(0, k)) { piece = piece.slice(k); break; } }
      var head = piece.replace(/^\s+/, "");
      if (/^(#{1,6} |>|---)/.test(head)) return acc.replace(/\s+$/, "") + "\n\n" + head;
      if (/^([-*] |\d+[.)] |\|)/.test(head)) return acc.replace(/\s+$/, "") + "\n" + head;
      return acc + piece;
    }
    function step(acc, data) {
      var stop = (data && (data.stop_reason || data.finish_reason)) || "";
      if ((stop === "max_tokens" || stop === "length") && contN < 4) {
        contN++;
        var idx0 = findMsgIdxById(thinkingId);
        clearTimeout(LV.timer); LV.timer = 0; LV.shown = false;
        if (idx0 >= 0) { chatSession.messages[idx0].text = acc; chatSession.messages[idx0].partial = true; chatSession.messages[idx0].live = false; if (LV.any) keepRender(); else { renderCompanion(qs("#view"), chId); var lg = qs("#chatlog"); if (lg) lg.scrollTop = lg.scrollHeight; } }
        return post(mkPayload(hist.concat([{ role: "assistant", content: acc }, { role: "user", content: t().contAsk }])), liveCb(acc)).then(function (d2) {
          var more = extractReplyText(d2);
          if (!more) return acc;
          return step(joinPiece(acc, more), d2);
        }, function () { return acc; });
      }
      return acc;
    }
    post(payload, liveCb("")).then(function (data) {
      return step(extractReplyText(data) || "", data);
    }).then(function (reply) {
      var idx = findMsgIdxById(thinkingId);
      if (idx >= 0) chatSession.messages[idx] = { role: "ai", text: reply || (state.lang === "en" ? "(no reply)" : "（沒有收到回覆）"), id: thinkingId, ok: !!reply };
      clearTimeout(LV.timer); LV.timer = 0; window.__xzStreaming = false;
      if (LV.any) keepRender();
      else { renderCompanion(qs("#view"), chId); var log2 = qs("#chatlog"); if (log2) log2.scrollTop = log2.scrollHeight; }
    }).catch(function (err) {
      clearTimeout(LV.timer); LV.timer = 0; window.__xzStreaming = false;
      var idx2 = findMsgIdxById(thinkingId);
      if (idx2 >= 0) chatSession.messages[idx2] = { role: "ai", text: (state.lang === "en" ? "Connection error. Please try again." : "連線發生問題，請稍後再試。"), id: thinkingId };
      renderCompanion(qs("#view"), chId);
    });
  }

  function extractReplyText(data) {
    // Defensive parsing: supports a few common proxy response shapes.
    if (!data) return "";
    if (typeof data === "string") return data;
    if (data.content && Array.isArray(data.content) && data.content[0] && data.content[0].text) return data.content[0].text;
    if (data.reply) return data.reply;
    if (data.text) return data.text;
    if (data.message) return data.message;
    if (data.choices && data.choices[0] && data.choices[0].message) return data.choices[0].message.content;
    return "";
  }

  // ---------------------------------------------------------------
  // 句子層級畫線＋領受（承襲領導力App v1.3.16，原樣沿用）
  // ---------------------------------------------------------------
  function wireHighlights(view, chId, ch) {
    var SENT_END_RE = /[。！？.!?]/;
    function isClosingPunct(ch) {
      return ch === "」" || ch === "』" || ch === "”" || ch === "’" || ch === '"' || ch === "'" || ch === ")" || ch === "）" || ch === "》" || ch === "】";
    }
    function splitIntoSentenceGroups(p) {
      // walk p's existing child nodes (a mix of text nodes and rare inline elements like the
      // <span dir="rtl"> Greek-word aside) and group them into per-sentence node arrays —
      // splitting only inside text nodes, never inside an element, so an inline tag always
      // stays fully attached to whichever sentence it falls in.
      var kids = Array.prototype.slice.call(p.childNodes);
      var groups = [[]];
      kids.forEach(function (node) {
        if (node.nodeType === 3) {
          var text = node.textContent;
          var buf = "";
          for (var i = 0; i < text.length; i++) {
            buf += text[i];
            if (SENT_END_RE.test(text[i])) {
              var j = i + 1;
              while (j < text.length && isClosingPunct(text[j])) { buf += text[j]; j++; }
              i = j - 1;
              groups[groups.length - 1].push(document.createTextNode(buf));
              buf = "";
              groups.push([]);
            }
          }
          if (buf) groups[groups.length - 1].push(document.createTextNode(buf));
        } else {
          groups[groups.length - 1].push(node);
        }
      });
      groups = groups.filter(function (g) { return g.length > 0; });
      if (!groups.length) groups = [[document.createTextNode("")]];
      return groups;
    }
    function findHighlight(sec, pidx, idx) {
      return (state.user.highlights[chId] || []).find(function (h) { return h.sec === sec && h.pidx === pidx && h.idx === idx; });
    }
    function hlNoteKey(sec, pidx, idx) { return sec + ":" + pidx + ":" + idx; }
    function findSentSpan(p, idx) { return p.querySelector('.sent[data-idx="' + idx + '"]'); }
    function renderHlNote(p, sec, pidx, idx) {
      // several sentences within the SAME paragraph can each carry their own note, so notes
      // are identified individually (data-note-key) and kept stacked in sentence order right
      // after the paragraph, instead of assuming there's only ever one note per paragraph.
      var key = hlNoteKey(sec, pidx, idx);
      var existing = p.parentNode.querySelector('.hl-note[data-note-key="' + key + '"]');
      if (existing) existing.remove();
      var h = findHighlight(sec, pidx, idx);
      if (!h || !h.note) return;
      var noteEl = document.createElement("div");
      noteEl.className = "hl-note";
      noteEl.setAttribute("data-note-key", key);
      noteEl.setAttribute("data-note-idx", idx);
      noteEl.setAttribute("data-color", h.color || "gold");
      noteEl.textContent = "📝 " + h.note;
      var anchor = p, sib = p.nextElementSibling;
      while (sib && sib.classList && sib.classList.contains("hl-note") && parseInt(sib.getAttribute("data-note-idx"), 10) < idx) {
        anchor = sib; sib = sib.nextElementSibling;
      }
      anchor.parentNode.insertBefore(noteEl, anchor.nextSibling);
      noteEl.addEventListener("click", function () { openHlSheet(findSentSpan(p, idx), sec, pidx, idx); });
    }
    function buildAskXzQuestion(sentence, note) {
      var numFull = ch.numFull;
      if (state.lang === "en") {
        return "I'm reading " + numFull + ", and I highlighted this line: “" + sentence + "”. " +
          (note ? ("My reflection: “" + note + "”. ") : "") +
          "Please help me understand what this line means for me more deeply, and help me keep my focus on Jesus.";
      }
      if (state.lang === "zs") {
        return "我正在读" + numFull + "，画了这一句：「" + sentence + "」。" +
          (note ? ("我的领受是：「" + note + "」。") : "") +
          "请帮我更深地明白这句话对我的意思，也带我把焦点对准耶稣。";
      }
      return "我正在讀" + numFull + "，畫了這一句：「" + sentence + "」。" +
        (note ? ("我的領受是：「" + note + "」。") : "") +
        "請幫我更深地明白這句話對我的意思，也帶我把焦點對準耶穌。";
    }
    // ── 畫線面板（與 321 系列 App 一致：選色、範圍、寫領受、問小智、做成美圖、取消畫線） ──
    var HL_TINT = { gold: "var(--gold-soft)", green: "var(--hlbg-green)", blue: "var(--hlbg-blue)", pink: "var(--hlbg-pink)", purple: "var(--hlbg-purple)", maroon: "var(--hlbg-maroon)", brown: "var(--hlbg-brown)", charcoal: "var(--hlbg-charcoal)" };
    function secSpans(sec) { return qsa('.reader .sent[data-sec="' + sec + '"]', view); }
    function spanKey(s) { return { sec: s.getAttribute("data-sec"), pidx: +s.getAttribute("data-pidx"), idx: +s.getAttribute("data-idx") }; }
    function spanHl(s) { var k = spanKey(s); return findHighlight(k.sec, k.pidx, k.idx); }
    function addHl(s, color) {
      if (spanHl(s)) return;
      var k = spanKey(s);
      var arr = state.user.highlights[chId] = state.user.highlights[chId] || [];
      arr.push({ sec: k.sec, pidx: k.pidx, idx: k.idx, text: s.textContent.slice(0, 200), at: Date.now(), lang: state.lang, chId: chId, chTitle: ch.title, color: color || "gold" });
      s.setAttribute("data-hl", "1"); s.setAttribute("data-color", color || "gold");
    }
    function delHl(s) {
      var k = spanKey(s);
      var arr = state.user.highlights[chId] || [];
      var i = arr.findIndex(function (h) { return h.sec === k.sec && h.pidx === k.pidx && h.idx === k.idx; });
      if (i >= 0) arr.splice(i, 1);
      s.removeAttribute("data-hl"); s.removeAttribute("data-color");
      var noteEl = s.parentNode && s.parentNode.parentNode ? s.parentNode.parentNode.querySelector('.hl-note[data-note-key="' + hlNoteKey(k.sec, k.pidx, k.idx) + '"]') : null;
      if (noteEl) noteEl.remove();
    }
    // 目前這一條畫線：點到的那一句，連同前後相連、已畫線的句子
    function runOf(span) {
      var all = secSpans(span.getAttribute("data-sec")), i = all.indexOf(span), a = i, b = i;
      while (a > 0 && all[a - 1].hasAttribute("data-hl")) a--;
      while (b < all.length - 1 && all[b + 1].hasAttribute("data-hl")) b++;
      return { all: all, a: a, b: b, i: i, list: all.slice(a, b + 1) };
    }
    function runText(r) { return r.list.map(function (s) { return s.textContent; }).join("").replace(/\s+/g, " ").trim(); }
    function closeHlSheet() {
      var m = qs(".hlsheet-mask");
      if (m) m.remove();
    }
    /* 原文字義（-rf1105）：只在含經文出處或引用經文的句子上出現；選字面板 → 帶進小智陪讀 */
    var WD_REF = /([\u4e00-\u9fff]{1,6}\s*\d+\s*[:：]\s*\d+(?:\s*[–\-—~～、至]\s*\d+)?)/;
    var WD_REF_EN = /((?:[1-3]\s)?[A-Z][a-z]+\.?\s+\d+:\d+(?:[–-]\d+)?)/;
    var WD_TRIM = /^[\s，。、；：！？「」『』（）〔〕《》,.;:!?"“”‘’()\[\]]+|[\s，。、；：！？「」『』（）〔〕《》,.;:!?"“”‘’()\[\]]+$/g;
    function wordOk(x) {
      x = String(x || "");
      if (/[「“][^」”]{6,}[」”]/.test(x)) return true;
      if (state.lang === "en") return WD_REF_EN.test(x) && x.replace(WD_REF_EN, "").replace(/[^A-Za-z]/g, "").length >= 20;
      return WD_REF.test(x) && x.replace(WD_REF, "").replace(/[^\u4e00-\u9fff]/g, "").length >= 10;
    }
    function wdTokens(x) {
      if (/[\u3400-\u9fff]/.test(x)) return Array.from(x).map(function (c) { return { t: c, w: /[\s，。、；：！？「」『』（）〔〕《》,.;:!?"“”‘’()\[\]]/.test(c) }; });
      return x.split(/(\s+)/).filter(function (z) { return z !== ""; }).map(function (z) { return { t: z, w: /^\s+$/.test(z) }; });
    }
    function openWordSheet(verse, go) {
      verse = String(verse || "").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
      var en = state.lang === "en", mr = (en ? WD_REF_EN : WD_REF).exec(verse), ref = mr ? mr[1].replace(/\s+/g, en ? " " : "") : "";
      var toks = wdTokens(verse), a = -1, b = -1;
      if (!document.getElementById("wdCss")) {
        var st = document.createElement("style"); st.id = "wdCss";
        st.textContent = ".wd-verse{font-size:21px;line-height:2.1;padding:10px 12px;background:var(--bg-soft,#eef0f5);border-radius:12px;margin:8px 0;word-break:break-word}.wd-verse .wdc{cursor:pointer;border-radius:5px;padding:2px 0;margin:0 .5px}.wd-verse .wdc.on{background:#f4e6b8;box-shadow:0 0 0 1.5px #2C5A9C;color:#1a2233}.wd-sel{min-height:22px;font-weight:700;margin:2px 0 10px}.wd-acts{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.wd-acts .btn{flex:1 1 auto;white-space:nowrap}";
        document.head.appendChild(st);
      }
      var mask = document.createElement("div"); mask.className = "hlsheet-mask wd-mask";
      mask.innerHTML = '<div class="hlsheet-card" role="dialog"><div class="hlsheet-grip"></div>' +
        '<div class="hlsheet-title">🔍 ' + esc(L3("原文字義", "Original-language meaning")) + (ref ? '　<span class="muted" style="font-weight:400">' + esc(ref) + '</span>' : '') + '</div>' +
        '<div class="hlsheet-rhint">' + esc(L3("點一個字開始，再點另一個字就選到那裡；也可以直接查整句。", "Tap a word to start, tap another to extend the selection — or look up the whole sentence.")) + '</div>' +
        '<div class="wd-verse">' + toks.map(function (x, i) { return x.w ? esc(x.t) : '<span class="wdc" data-i="' + i + '">' + esc(x.t) + '</span>'; }).join("") + '</div>' +
        '<div class="wd-sel" id="wdSel"></div>' +
        '<div class="wd-acts"><button type="button" class="btn primary" data-wd="sel" disabled>' + esc(L3("查選取的字詞", "Look up selection")) + '</button><button type="button" class="btn" data-wd="sent">' + esc(L3("查這一句", "This sentence")) + '</button><button type="button" class="btn" data-wd="close">' + esc(L3("關閉", "Close")) + '</button></div>' +
        '<div class="hlsheet-rhint">' + esc(L3("小智會說明原文字義並帶到應用；原文字義請再對照可靠的原文工具書。", "Xiaozhi explains the original wording and applies it; please verify against a reliable lexicon.")) + '</div></div>';
      document.body.appendChild(mask);
      function selText() { if (a < 0) return ""; var lo = Math.min(a, b), hi = Math.max(a, b); return toks.slice(lo, hi + 1).map(function (x) { return x.t; }).join("").replace(WD_TRIM, ""); }
      function paint() {
        var lo = a < 0 ? 1e9 : Math.min(a, b), hi = a < 0 ? -1 : Math.max(a, b);
        qsa(".wdc", mask).forEach(function (c) { var i = +c.getAttribute("data-i"); c.classList.toggle("on", i >= lo && i <= hi); });
        var tx = selText(); mask.querySelector("#wdSel").textContent = tx ? "「" + tx + "」" : L3("尚未選取", "Nothing selected");
        mask.querySelector('[data-wd="sel"]').disabled = !tx;
      }
      paint();
      function ask(kind, target) {
        if (mask.parentNode) mask.parentNode.removeChild(mask);
        var kn = { sel: L3("字詞", "word/phrase"), sent: L3("整句", "sentence") }[kind];
        var q = en
          ? "Please explain the original-language meaning and help me apply it. Passage: " + (ref ? ref + " " : "") + "\"" + verse + "\". I want to study (" + kn + "): \"" + target + "\"."
          : L3("請查考原文字義並帶我應用。經文：" + (ref ? ref + " " : "") + "「" + verse + "」。我要查的是（" + kn + "）：「" + target + "」。", "");
        go(q);
      }
      mask.addEventListener("click", function (e) {
        var tg = e.target;
        if (tg === mask) { mask.parentNode.removeChild(mask); return; }
        var c = tg.closest && tg.closest(".wdc");
        if (c) { var i = +c.getAttribute("data-i"); if (a < 0 || a !== b) { a = b = i; } else { b = i; } paint(); return; }
        var w = tg.getAttribute && tg.getAttribute("data-wd"); if (!w) return;
        if (w === "close") mask.parentNode.removeChild(mask);
        else if (w === "sel") { var s = selText(); if (s) ask("sel", s); }
        else if (w === "sent") ask("sent", verse);
      });
    }
    function openHlSheet(span, sec, pidx, idx) {
      var h = findHighlight(sec, pidx, idx);
      if (!h || !span) return;
      closeHlSheet();
      var p = span.parentNode;
      var curColor = h.color || "gold";
      var colorNames = HL_COLOR_NAMES[state.lang] || HL_COLOR_NAMES.zh;
      var mask = document.createElement("div");
      mask.className = "hlsheet-mask";
      mask.innerHTML = '<div class="hlsheet-card"><div class="hlsheet-grip"></div>' +
        '<div class="hlsheet-title">' + esc(t().hlSheetTitle) + '</div>' +
        '<div class="hlsheet-quote"></div>' +
        '<div class="hlsheet-colorrow"><span class="hlsheet-colorlabel">' + esc(t().hlColorLabel) + '</span><div class="hlsheet-colors">' +
        HL_COLORS.map(function (c) {
          return '<button type="button" class="hlswatch' + (c.id === curColor ? " active" : "") + '" data-color="' + c.id + '" style="background:' + HL_TINT[c.id] + '" aria-label="' + esc(colorNames[c.id] || c.id) + '"></button>';
        }).join("") + '</div></div>' +
        '<div class="hlsheet-rangerow"><span class="hlsheet-colorlabel">' + esc(L3("範圍", "Range")) + '</span>' +
        '<button type="button" class="hlr" data-r="prev">' + esc(L3("↑前一句", "↑ Previous")) + '</button>' +
        '<button type="button" class="hlr" data-r="minus" aria-label="-">−</button>' +
        '<span class="hlr-n"></span>' +
        '<button type="button" class="hlr" data-r="plus" aria-label="+">＋</button>' +
        '<button type="button" class="hlr" data-r="para">' + esc(L3("整段", "Paragraph")) + '</button>' +
        '<button type="button" class="hlr" data-r="sec">' + esc(L3("整節", "Whole section")) + '</button></div>' +
        '<div class="hlsheet-rhint">' + esc(L3("按 ＋ 往下多畫一句、按「↑前一句」往上加一句，畫線就不只一句，可以連成一整段。「整段」是這一段的全部句子。", "Tap ＋ to add the next sentence, or “↑ Previous” to add the one before, so a highlight can run across several sentences. “Paragraph” highlights the whole paragraph.")) + '</div>' +
        '<textarea class="hlsheet-ta" placeholder="' + esc(t().hlReflectionPlaceholder) + '">' + esc(h.note || "") + '</textarea>' +
        '<div class="hlsheet-acts4">' +
        '<button type="button" data-act="save" class="btn primary">' + esc(L3("儲存", "Save")) + '</button>' +
        '<button type="button" data-act="ask" class="btn">✨ ' + esc(t().hlAskXz) + '</button>' +
'<button type="button" data-act="card" class="btn">🖼 ' + esc(L3("做成美圖", "Make a card")) + '</button>' +
        '<button type="button" data-act="read" class="btn">🔊 ' + esc(L3("朗讀這句", "Read this")) + '</button>' +
        '<button type="button" data-act="from" class="btn">▶ ' + esc(L3("從這裡朗讀", "Read from here")) + '</button>' +
        '<button type="button" data-act="copy" class="btn">⧉ ' + esc(L3("複製", "Copy")) + '</button>' +
        '<button type="button" data-act="share" class="btn">↗ ' + esc(L3("分享", "Share")) + '</button>' +
        (wordOk(runText(runOf(span))) ? '<button type="button" data-act="word" class="btn">🔍 ' + esc(L3("原文字義", "Word study")) + '</button>' : '') +
        '<button type="button" data-act="remove" class="btn">' + esc(L3("取消畫線", "Remove highlight")) + '</button>' +
        '<button type="button" data-act="close" class="btn">' + esc(L3("關閉", "Close")) + '</button>' +
        '</div></div>';
      document.body.appendChild(mask);
      mask.addEventListener("click", function (e) { if (e.target === mask) closeHlSheet(); });
      var ta = mask.querySelector(".hlsheet-ta");
      function refresh() {
        var r = runOf(span);
        mask.querySelector(".hlsheet-quote").textContent = runText(r).slice(0, 600);
        mask.querySelector(".hlr-n").textContent = state.lang === "en" ? (r.list.length + (r.list.length > 1 ? " sentences" : " sentence")) : (r.list.length + L3(" 句", ""));
        mask.querySelector('[data-r="prev"]').disabled = r.a === 0;
        mask.querySelector('[data-r="plus"]').disabled = r.b >= r.all.length - 1;
        mask.querySelector('[data-r="minus"]').disabled = r.list.length < 2;
        return r;
      }
      refresh();
      Array.prototype.forEach.call(mask.querySelectorAll(".hlr"), function (btn) {
        btn.addEventListener("click", function () {
          var r = runOf(span), col = (spanHl(span) || {}).color || "gold", k = btn.getAttribute("data-r");
          if (k === "prev" && r.a > 0) addHl(r.all[r.a - 1], col);
          else if (k === "plus" && r.b < r.all.length - 1) addHl(r.all[r.b + 1], col);
          else if (k === "minus" && r.list.length > 1) delHl(r.b > r.i ? r.all[r.b] : r.all[r.a]);
          else if (k === "para") qsa(".sent", span.parentNode).forEach(function (s) { addHl(s, col); });
          else if (k === "sec") { var nb = r.all.length; r.all.forEach(function (s) { addHl(s, col); }); uiToast(L3("已畫整節，共 ", "Whole section highlighted: ") + nb + L3(" 句", nb === 1 ? " sentence" : " sentences")); }
          saveUser(); refresh();
        });
      });
      // 選色：整條畫線一起換色，立刻生效
      Array.prototype.forEach.call(mask.querySelectorAll(".hlswatch"), function (btn) {
        btn.addEventListener("click", function () {
          var color = btn.getAttribute("data-color");
          runOf(span).list.forEach(function (s) {
            var hh = spanHl(s); if (hh) hh.color = color;
            s.setAttribute("data-color", color);
            var k = spanKey(s), noteEl = s.parentNode.parentNode.querySelector('.hl-note[data-note-key="' + hlNoteKey(k.sec, k.pidx, k.idx) + '"]');
            if (noteEl) noteEl.setAttribute("data-color", color);
          });
          saveUser();
          Array.prototype.forEach.call(mask.querySelectorAll(".hlswatch"), function (b) { b.classList.toggle("active", b === btn); });
        });
      });
      function keepNote() {
        var hh = findHighlight(sec, pidx, idx);
        if (hh) { hh.note = (ta.value || "").trim(); saveUser(); }
        return hh ? hh.note : "";
      }
      mask.querySelector('[data-act="save"]').addEventListener("click", function () {
        keepNote(); closeHlSheet(); renderHlNote(p, sec, pidx, idx);
      });
      mask.querySelector('[data-act="ask"]').addEventListener("click", function () {
        var note = keepNote();
        pendingAsk = buildAskXzQuestion(runText(runOf(span)).slice(0, 600), note);
        pendingAskAutoSend = true;
        closeHlSheet();
        navigate("#/companion/" + chId);
      });
      mask.querySelector('[data-act="card"]').addEventListener("click", function () {
        var note = keepNote(), text = runText(runOf(span));
        closeHlSheet(); renderHlNote(p, sec, pidx, idx);
        var ref = (state.lang === "en" ? "Living Out 321 · " : L3("落實321・", "")) + (ch.numFull || "");
        try { window.GXU.open({ text: text, ref: ref, note: note, plain: true }); }
        catch (e) { uiToast(L3("美圖工作室還在載入，請稍後再試", "The card studio is still loading — please try again")); }
      });
      function hlOutText() {
        var note = keepNote(), ref = (state.lang === "en" ? "Living Out 321 · " : L3("落實321・", "")) + (ch.numFull || "");
        var q = state.lang === "en" ? "\u201c" + runText(runOf(span)) + "\u201d" : "\u300c" + runText(runOf(span)) + "\u300d";
        return q + "\n\u2014\u2014 " + ref + (note ? "\n\n" + note : "") + "\n\n" + (state.lang === "en" ? "Kingdom 321 Online Fellowship" : L3("國度321空中團契", "")) + "\n" + location.origin + location.pathname.replace(/index\.html$/, "");
      }
      mask.querySelector('[data-act="read"]').addEventListener("click", function () {
        var txt = runText(runOf(span)); keepNote(); closeHlSheet(); renderHlNote(p, sec, pidx, idx);
        speakToggle("hl:" + chId, function () { return [txt]; }, ch.numFull + "　" + ch.title, function () { return [span]; });
      });
      mask.querySelector('[data-act="from"]').addEventListener("click", function () {
        var all = secSpans(sec), i0 = Math.max(0, all.indexOf(span)), els = all.slice(i0);
        keepNote(); closeHlSheet(); renderHlNote(p, sec, pidx, idx);
        speakToggle("hlf:" + chId, function () { return els.map(function (e) { return e.textContent; }); }, ch.numFull + "　" + ch.title, function () { return els; });
      });
      mask.querySelector('[data-act="copy"]').addEventListener("click", function () { copyText(hlOutText(), this); });
      mask.querySelector('[data-act="share"]').addEventListener("click", function () {
        var tx = hlOutText();
        if (navigator.share) navigator.share({ text: tx }).catch(function (e) { if (!e || e.name !== "AbortError") copyText(tx, null); });
        else { copyText(tx, null); uiToast(t().copied); }
      });
      var wdBtn = mask.querySelector('[data-act="word"]');
      if (wdBtn) wdBtn.addEventListener("click", function () {
        keepNote(); var wtx = runText(runOf(span)); closeHlSheet(); renderHlNote(p, sec, pidx, idx);
        openWordSheet(wtx, function (q) { pendingAsk = q; pendingAskAutoSend = true; navigate("#/companion/" + chId); });
      });
      mask.querySelector('[data-act="close"]').addEventListener("click", function () {
        keepNote(); closeHlSheet(); renderHlNote(p, sec, pidx, idx);
      });
      mask.querySelector('[data-act="remove"]').addEventListener("click", function () {
        runOf(span).list.forEach(delHl);
        saveUser();
        closeHlSheet();
      });
    }
    // split every highlightable paragraph into sentence spans (pidx = paragraph position
    // within its section, assigned here in document order — mirrors what the old regex-based
    // per-paragraph idx counter did), restore any already-saved highlight/note state per
    // sentence, and wire the tap handler on each sentence individually.
    var secPCounts = {};
    qsa(".reader p[data-sec]", view).forEach(function (p) {
      var sec = p.getAttribute("data-sec");
      var pidx = secPCounts[sec] || 0;
      secPCounts[sec] = pidx + 1;
      var groups = splitIntoSentenceGroups(p);
      while (p.firstChild) p.removeChild(p.firstChild);
      groups.forEach(function (nodes, idx) {
        var span = document.createElement("span");
        span.className = "sent";
        span.setAttribute("data-sec", sec);
        span.setAttribute("data-pidx", pidx);
        span.setAttribute("data-idx", idx);
        var existingHl = findHighlight(sec, pidx, idx);
        if (existingHl) {
          span.setAttribute("data-hl", "1");
          span.setAttribute("data-color", existingHl.color || "gold");
        }
        nodes.forEach(function (n) { span.appendChild(n); });
        p.appendChild(span);
        span.addEventListener("click", function (e) {
          if (e.target.closest("a")) return;
          var arr = state.user.highlights[chId] = state.user.highlights[chId] || [];
          var existingIdx = arr.findIndex(function (h) { return h.sec === sec && h.pidx === pidx && h.idx === idx; });
          if (existingIdx >= 0) {
            openHlSheet(span, sec, pidx, idx);
          } else {
            arr.push({ sec: sec, pidx: pidx, idx: idx, text: span.textContent.slice(0, 200), at: Date.now(), lang: state.lang, chId: chId, chTitle: ch.title, color: "gold" });
            span.setAttribute("data-hl", "1");
            span.setAttribute("data-color", "gold");
            saveUser();
          }
        });
      });
      groups.forEach(function (nodes, idx) {
        if (findHighlight(sec, pidx, idx)) renderHlNote(p, sec, pidx, idx);
      });
    });
  }

  // ---------------------------------------------------------------
  // 我的
  // ---------------------------------------------------------------
  function renderMe(view) {
    var ids = chapterIds();
    var doneCount = ids.filter(function (c) { return state.user.completedChapters[c]; }).length;
    var html = '<div class="card"><div class="section-title" style="margin-top:0">' + esc(t().meProgress) + '</div>';
    html += '<div style="font-size:26px;font-weight:800;color:var(--accent);">' + doneCount + ' <span style="font-size:14px;color:var(--ink-faint);font-weight:600;">/ ' + ids.length + '</span></div>';
    html += '<div style="height:8px;background:var(--surface-alt);border-radius:4px;margin-top:8px;overflow:hidden;"><div style="height:100%;background:var(--accent);width:' + Math.round(doneCount / ids.length * 100) + '%;"></div></div>';
    html += '<div style="display:flex;gap:8px;margin-top:10px"><a class="btn" style="flex:1" href="#/tools/journey">🧭 ' + L3("旅程", "Journey") + '</a><a class="btn" style="flex:1" href="#/tools/920">🍇 920</a></div>' +
      '<button type="button" class="btn" id="meWorks" style="width:100%;margin-top:8px">🖼 ' + L3("我的作品（美圖・語音・影片）", "My creations (cards, voice, video)") + '</button></div>';

    html += '<div class="section-title">' + esc(t().meDeclarations) + '</div><div class="card">';
    var decls = state.user.declarations.slice().reverse();
    if (!decls.length) html += '<div class="empty">' + esc(t().meNoDeclarations) + '</div>';
    decls.slice(0, 40).forEach(function (dcl) { html += '<div class="declitem"><div class="d">' + esc(dcl.text) + '</div><div class="m">' + esc(dcl.chTitle) + ' · ' + fmtDate(dcl.at) + '</div></div>'; });
    html += '</div>';

    html += '<div class="section-title">' + esc(t().mePractices) + '</div><div class="card">';
    var log = state.user.practiceLog.slice().reverse();
    if (!log.length) html += '<div class="empty">' + esc(t().meNoPractices) + '</div>';
    log.slice(0, 20).forEach(function (l) { html += '<div class="declitem"><div class="d">' + esc(l.text) + '</div><div class="m">' + esc(l.chTitle) + (l.person ? L3(' · 為 ', ' · for ') + esc(l.person) : '') + ' · ' + fmtDate(l.at) + '</div></div>'; });
    html += '</div>';

    html += '<div class="section-title">' + esc(t().meHighlights) + '</div><div class="card">';
    var hls = [];
    Object.keys(state.user.highlights).forEach(function (cid) { (state.user.highlights[cid] || []).forEach(function (h) { hls.push(h); }); });
    hls.sort(function (a, b) { return b.at - a.at; });
    if (!hls.length) html += '<div class="empty">' + esc(t().meNoHighlights) + '</div>';
    hls.slice(0, 40).forEach(function (h) { html += '<a class="rowlink" href="#/course/' + h.chId + '"><div class="meta"><div class="t">' + esc(h.text) + '</div><div class="s">' + esc(h.chTitle) + (h.note ? ' · 📝 ' + esc(h.note.slice(0, 40)) : '') + ' · ' + fmtDate(h.at) + '</div></div></a>'; });
    html += '</div>';

    html += '<div class="section-title">' + esc(t().meFavorites) + '</div><div class="card">';
    var favs = state.user.favorites.slice().reverse();
    if (!favs.length) html += '<div class="empty">' + esc(t().meNoFavorites) + '</div>';
    favs.slice(0, 60).forEach(function (f) {
      html += '<div class="favitem">' + (f.question ? '<div class="fq">' + esc(f.question) + '</div>' : '') + '<div class="fa">' + mdToHtml(f.answer) + '</div>';
      html += '<div class="m"><span>' + esc(f.chTitle || "") + (f.chTitle ? " · " : "") + fmtDate(f.at) + '</span><button type="button" class="favdel" data-favid="' + esc(f.msgId) + '">🗑</button></div></div>';
    });
    html += '</div>';

    html += '<div class="section-title">' + esc(state.lang === "en" ? "Xiaozhi settings" : state.lang === "zs" ? "小智设置" : "小智設定") + '</div><div class="card">' + XZ2.settingsHtml() + '</div>';
    html += '<div class="section-title">' + esc(t().meSettings) + '</div><div class="card">';
    html += '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;"><span>' + L3("外觀", "Appearance") + '</span><div class="langswitch" id="themeswitch"><button data-theme="light">' + esc(t().themeLight) + '</button><button data-theme="dark">' + esc(t().themeDark) + '</button><button data-theme="auto">' + esc(t().themeAuto) + '</button></div></div>';
    html += '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-top:1px solid var(--border);"><span>' + esc(t().meFontSize) + '</span><div class="langswitch" id="fontswitch"><button data-font="0">' + esc(t().fontStandard) + '</button><button data-font="1">' + esc(t().fontLarge) + '</button><button data-font="2">' + esc(t().fontXLarge) + '</button><button data-font="3">' + esc(t().fontXXLarge) + '</button></div></div>';
    var voiceOpts = TTS_VOICE_OPTIONS[state.lang] || TTS_VOICE_OPTIONS.zh;
    var curVoiceId = (state.user.ttsVoice && state.user.ttsVoice[state.lang]) || TTS_VOICE_DEFAULT[state.lang];
    html += '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-top:1px solid var(--border);"><span>' + esc(t().meVoice) + '</span><div class="langswitch" id="voiceswitch">' + voiceOpts.map(function (o) { return '<button data-voice="' + esc(o.id) + '">' + esc(o.label) + '</button>'; }).join("") + '</div></div>';
    html += '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-top:1px solid var(--border);"><span>' + L3("朗讀速度", "Reading speed") + '</span><div class="langswitch" id="rateswitch"><button data-rate="slow">' + L3("慢", "Slow") + '</button><button data-rate="normal">' + L3("標準", "Normal") + '</button><button data-rate="fast">' + L3("快", "Fast") + '</button></div></div>';
    html += '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-top:1px solid var(--border);"><span>🎧 ' + L3("背景朗讀", "Background reading") + '<br><span class="muted" style="font-size:11.5px">' + L3("換到別頁、鎖定螢幕時繼續唸", "Keeps reading when you switch pages or lock the screen") + '</span></span><div class="langswitch" id="bgswitch"><button data-bg="1">' + L3("開", "On") + '</button><button data-bg="0">' + L3("關", "Off") + '</button></div></div>';
    html += '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-top:1px solid var(--border);"><span>' + L3("資料備份", "Backup") + '</span><div style="display:flex;gap:6px"><button class="btn" id="exportData" style="padding:6px 10px;font-size:12.5px">' + L3("匯出", "Export") + '</button><button class="btn" id="importData" style="padding:6px 10px;font-size:12.5px">' + L3("匯入", "Import") + '</button><input type="file" id="importFile" accept="application/json" hidden></div></div>';
    html += '<p class="muted" style="margin:8px 0 0;font-size:11.5px">' + esc(t().brand) + ' v' + VERSION + L3(' · 資料只存在這台裝置，換手機前請先匯出備份。', ' · Your data stays on this device only. Export a backup before changing phones.') + '</p></div>';
    view.innerHTML = html;
    qsa("#bgswitch button", view).forEach(function (b) { var on = state.user.bgRead !== false; b.classList.toggle("active", (b.getAttribute("data-bg") === "1") === on); b.addEventListener("click", function () { state.user.bgRead = b.getAttribute("data-bg") === "1"; saveUser(); renderMe(view); }); });
    var mw = qs("#meWorks", view); if (mw) mw.addEventListener("click", function () { try { window.GXU.works(); } catch (e) { uiToast(L3("美圖工作室還在載入，請稍後再試", "The card studio is still loading — please try again")); } });
    qsa("#themeswitch button", view).forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-theme") === state.user.theme); b.addEventListener("click", function () { state.user.theme = b.getAttribute("data-theme"); saveUser(); applyTheme(); renderMe(view); }); });
    qsa("#fontswitch button", view).forEach(function (b) { b.classList.toggle("active", parseInt(b.getAttribute("data-font"), 10) === state.font); b.addEventListener("click", function () { setFont(parseInt(b.getAttribute("data-font"), 10)); renderMe(view); }); });
    qsa("#voiceswitch button", view).forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-voice") === curVoiceId); b.addEventListener("click", function () { setTtsVoice(state.lang, b.getAttribute("data-voice")); renderMe(view); }); });
    qsa("#rateswitch button", view).forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-rate") === (state.user.ttsRate || "normal")); b.addEventListener("click", function () { state.user.ttsRate = b.getAttribute("data-rate"); saveUser(); if (spk.active) { if (spk.mode === "azure" && spk.audio) { ttsApplyRate(spk.audio); } else spkStopAll(); } renderMe(view); }); });
    qsa(".favdel", view).forEach(function (b) { b.addEventListener("click", function () { var id = b.getAttribute("data-favid"); state.user.favorites = state.user.favorites.filter(function (f) { return f.msgId !== id; }); saveUser(); renderMe(view); }); });
    qs("#exportData", view).addEventListener("click", function () {
      try {
        var blob = new Blob([JSON.stringify(state.user, null, 1)], { type: "application/json" });
        var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "luoshi321-backup-" + fmtDate(Date.now()) + ".json"; document.body.appendChild(a); a.click(); a.remove();
      } catch (e) { uiToast(L3("匯出失敗", "Export failed")); }
    });
    qs("#importData", view).addEventListener("click", function () { qs("#importFile", view).click(); });
    qs("#importFile", view).addEventListener("change", function (e) {
      var f = e.target.files && e.target.files[0]; if (!f) return;
      var rd = new FileReader();
      rd.onload = function () { try { var obj = JSON.parse(rd.result); if (!obj || typeof obj !== "object" || !("highlights" in obj)) throw new Error("bad"); var def = userDefaults(); for (var k in def) if (!(k in obj)) obj[k] = def[k]; state.user = obj; saveUser(); applyTheme(); uiToast(L3("已匯入", "Imported")); renderMe(view); } catch (err) { uiToast(L3("匯入失敗：檔案格式不符", "Import failed: wrong file format")); } };
      rd.readAsText(f);
    });
  }
  function applyTheme() {
    var th = state.user.theme || "auto";
    if (th === "auto") document.documentElement.removeAttribute("data-theme"); else document.documentElement.setAttribute("data-theme", th);
  }

  // ---------------------------------------------------------------
  // Boot
  // ---------------------------------------------------------------
  var bootWatchdog = setTimeout(function () { var diag = qs("#boot-diag"); if (diag) diag.style.display = "flex"; }, 8000);
  function finishBoot() { clearTimeout(bootWatchdog); var boot = qs("#boot"); if (boot) boot.remove(); }
  qs("#boot-reload") && qs("#boot-reload").addEventListener("click", function () { location.reload(); });
  qs("#boot-clear") && qs("#boot-clear").addEventListener("click", function () {
    if ("caches" in window) caches.keys().then(function (keys) { Promise.all(keys.map(function (k) { return caches.delete(k); })).then(function () { location.reload(); }); });
    else location.reload();
  });
  function switchLang(lang) {
    if (lang === state.lang) return;
    spkStopAll();
    state.lang = lang;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    if (lang === "en" || document.documentElement.getAttribute("data-lang") === "en") {
      try { location.reload(); } catch (e) {}
      return;
    }
    state.index = null; state.units = {}; state.d = { chapters: {}, companionQs: [] }; state.tracks = null;
    document.documentElement.setAttribute("data-lang", lang);
    try { document.documentElement.setAttribute("lang", lang === "en" ? "en" : (lang === "zs" ? "zh-Hans" : "zh-Hant")); } catch (e) {}
    qsa("#langswitch button").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-lang") === lang); });
    loadIndex().then(render).catch(function () { render(); });
  }
  function init() {
    applyTheme(); applyFont(); ttsWarmUp();
    on(qs("#langswitch"), "click", "button", function (e, btn) { switchLang(btn.getAttribute("data-lang")); });
    // 字級：頂端語言切換旁的「A±」，點開選標準／大／特大／超大（和「我的」頁的字級設定同一個）
    var fb = qs("#fontBtn");
    if (fb) {
      fb.setAttribute("aria-label", t().meFontSize || "Font size");
      fb.addEventListener("click", function (e) {
        e.stopPropagation();
        var old = qs(".fontpop"); if (old) { old.remove(); return; }
        var labels = [t().fontStandard, t().fontLarge, t().fontXLarge, t().fontXXLarge];
        var pop = document.createElement("div"); pop.className = "fontpop";
        pop.innerHTML = '<div class="fp-t">' + esc(t().meFontSize) + '</div>' + labels.map(function (l, i) {
          return '<button type="button" data-f="' + i + '" class="' + (i === state.font ? "active" : "") + '" style="font-size:' + (14 + i * 2) + 'px"><span>' + esc(l) + '</span><span>' + (i === state.font ? "✓" : "") + '</span></button>';
        }).join("");
        document.body.appendChild(pop);
        var r = fb.getBoundingClientRect();
        pop.style.top = (r.bottom + 6) + "px";
        pop.style.right = Math.max(8, window.innerWidth - r.right) + "px";
        qsa("button", pop).forEach(function (b) {
          b.addEventListener("click", function () {
            setFont(parseInt(b.getAttribute("data-f"), 10)); pop.remove();
            var fs = qs("#fontswitch"); if (fs) qsa("button", fs).forEach(function (x) { x.classList.toggle("active", parseInt(x.getAttribute("data-font"), 10) === state.font); });
          });
        });
        setTimeout(function () {
          document.addEventListener("click", function cl(ev) { if (!pop.contains(ev.target)) { pop.remove(); document.removeEventListener("click", cl); } });
        }, 0);
      });
    }
    qsa("#langswitch button").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-lang") === state.lang); });
    window.addEventListener("hashchange", render);
    loadIndex().then(function () {
      finishBoot(); render();
      if (state.user.remind && state.user.remind.on) scheduleReminderCheck();
      document.addEventListener("visibilitychange", function () { if (!document.hidden) checkReminder(); });
      // 背景預抓第一單元（若目前不在某課）與上次所在單元
      var hint = currentChapterHint(); var u = hint ? unitOf(hint) : null;
      setTimeout(function () { loadUnit(u ? u.n : 1).catch(function () {}); }, 800);
    }).catch(function (err) {
      finishBoot();
      qs("#view").innerHTML = '<div class="empty">' + L3("載入內容失敗，請檢查網路連線後重新整理。", "Couldn't load the content. Please check your connection and reload.") + '<br><span style="font-size:11px;">' + esc(String(err)) + '</span></div>';
    });
    // 自動更新改由 upd321.js 掛件負責（version.json 輪詢＋SW 更新＋空閒時自動套用，忙碌只顯示更新條）
    try { if (sessionStorage.getItem("ls321_updated")) { sessionStorage.removeItem("ls321_updated"); setTimeout(function () { uiToast(L3("已自動更新到最新版 v", "Updated to the latest version v") + VERSION); }, 1200); } } catch (e) {}
  }
  init();
})();
