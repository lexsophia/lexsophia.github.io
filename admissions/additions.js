const hosei = regionalPrograms.find((p) => p.name.startsWith("法政"));
const additional = [
  {
    name: "芝浦工業大学 工学部・システム理工学部・デザイン工学部・建築学部",
    group: "理工系大学",
    method: "得点換算",
    route: "前期日程A方式",
    convertCse: (score) => Math.min(100, Math.max(0, (score - 1450) / 10)),
    note: "要項10・15・30ページ。英検4技能、合否不問。共通テスト英語も提出すれば高い方を採用し、偏差値換算します。出願登録前に紙の証明書を準備し、試験団体の有効期間を確認してください。",
    source:
      "https://www.entryexam.shibaura-it.ac.jp/entrance_examination_2027/",
  },
  {
    name: "日本女子大学",
    group: "女子大学",
    method: "出願条件",
    route: "一般選抜 英語外部試験利用型",
    from: "2025-01-15",
    acceptsFail: true,
    grades: ["2級", "準1級", "1級"],
    minimum: { cse: 1950, teap: 225, ielts: 4 },
    note: "対象学科は要項17ページ以降。英検は合否不問・二次必須。TEAPは同一日。IELTS Online・OSRは対象外。",
    source:
      "https://www.jwu.ac.jp/unv/admission/exam/ct6r0e0000007526-att/2027general.pdf",
  },
  ...["英語英文学科", "多文化・国際協力学科"].map((faculty) => ({
    name: "津田塾大学 " + faculty,
    group: "女子大学",
    method: "加点",
    route: "A方式（英語外部試験利用型）",
    from: "2025-01-22",
    acceptsFail: true,
    grades: ["2級", "準1級", "1級"],
    rules: {
      cse: [
        [1950, "出願スコア到達"],
        [2124, "20点加点"],
        [2300, "40点加点"],
      ],
      teap: [
        [225, "出願スコア到達"],
        [267, "20点加点"],
        [309, "40点加点"],
      ],
    },
    note: "出願締切日から2年以内。英検は二次受験日で確認、合否不問。TEAPは同一日。加点は最大40点。",
    source:
      "https://www.tsuda.ac.jp/admissions/ug-general/cipsia0000005pgh-att/application2027.pdf",
  })),
  {
    name: "京都産業大学 国際関係学部・外国語学部・文化学部",
    group: "産近甲龍",
    method: "得点換算",
    route: "中期日程 スタンダード3科目型・高得点科目重視3科目型",
    starts: { teap: "2025-01-01", ielts: "2025-01-01" },
    acceptsFail: true,
    grades: ["2級", "準1級", "1級"],
    source: "https://www.kyoto-su.ac.jp/admissions/exam/pdf/adm-yoko.pdf",
    note: "2025年1月以降（英検はスコア認定日）。出願最終日に有効な成績。英検は70・85点換算が2級・準1級、100点換算が準1級・1級の受験に限られます。",
    rules: {
      teap: [
        [225, "70点換算"],
        [270, "85点換算"],
        [309, "100点換算"],
      ],
      ielts: [
        [4, "70点換算"],
        [5, "85点換算"],
        [5.5, "100点換算"],
      ],
      cse: [
        [1980, "70点換算", ["2級", "準1級"]],
        [2150, "85点換算", ["2級", "準1級"]],
        [2300, "100点換算", ["準1級", "1級"]],
      ],
    },
  },
  ...["情報数理科学科", "情報数理科学科以外"].map((faculty, index) => ({
    name: "東京女子大学 " + faculty,
    group: "女子大学",
    method: "出願条件",
    route: "英語外部検定試験利用型",
    acceptsFail: true,
    grades: ["2級", "準1級", "1級"],
    minimum: index ? { cse: 1950, teap: 225 } : { cse: 1825, teap: 180 },
    starts: { teap: "2025-02-01" },
    note: "英検2級以上の受験・合否不問。2025年2月以降。英検従来型は二次が2024年度第3回以降。TEAPは同一試験日。",
    source:
      "https://www.twcu.ac.jp/admission/ippan_2027/pdf/2027ippan.pdf#page=13",
  })),
  {
    name: "成蹊大学 全学部",
    group: "成成明学獨國武",
    method: "得点換算",
    route: "全学部統一入試（E方式）",
    from: "2025-01-01",
    acceptsFail: true,
    source:
      "https://www.seikei.ac.jp/university/s-net/pdf/2027_admission_guidelines.pdf#page=7",
    note: "同一回の4技能。英検は合否不問。基礎換算点を学部配点に合わせて再計算し、独自英語も受験した場合は高得点を採用。IELTSはOSR不可。",
    rules: Object.fromEntries(
      Object.entries({
        cse: [1825, 1950, 2300, 2600],
        teap: [180, 225, 309, 375],
        ielts: [null, 4, 5.5, 7],
      }).map(([exam, scores]) => [
        exam,
        scores
          .map((score, i) => [score, "基礎換算" + [45, 70, 90, 100][i] + "点"])
          .filter(([score]) => score),
      ]),
    ),
  },
  {
    name: "東京理科大学 昼間学部",
    group: "理工系大学",
    method: "出願条件",
    route: "A方式（2教科＋英語資格検定）",
    from: "2025-04-01",
    minimum: { cse: 1950, teap: 225, ielts: 4 },
    note: "英検は級不問で4技能のCSEを使用。IELTSはOSR不可。大学入学共通テストの得点で選考。",
    source: "https://www.tus.ac.jp/admissions/uploads/2026/2027_p157-no5-2.pdf",
  },
  {
    name: "広島大学 全募集単位",
    group: "国公立",
    region: "中国",
    method: "得点換算",
    route: "一般選抜 前期・後期（共通テスト利用）",
    from: "2024-04-01",
    passGrade: "準1級",
    rules: {
      teap: [[309, "共テ英語満点換算"]],
      ielts: [[5.5, "共テ英語満点換算"]],
    },
    note: "共通テスト英語の受験と期限内の証明書提出が必要。英検は取得日で確認。IELTSはOSR対象外。",
    source:
      "https://www.hiroshima-u.ac.jp/system/files/307662/00_R9_ippansenbatsu_youkou.pdf",
  },
  ...["法学部", "経済学部 国際経済学科", "国際文化学部"].map((faculty) => ({
    ...hosei,
    name: "法政大学 " + faculty,
    passGrade: "準1級",
  })),
  ...[
    "社会",
    "経営",
    "人間環境",
    "現代福祉",
    "キャリアデザイン",
    "スポーツ健康",
    "情報科",
    "デザイン工",
    "理工",
    "生命科",
  ].map((faculty) => ({
    ...hosei,
    name: "法政大学 " + faculty + "学部",
    passGrade: "2級",
    minimum: { teap: 225, ielts: 4 },
    rules: {},
  })),
];
