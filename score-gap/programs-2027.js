// 2027年度。各方式の公式資料と判定条件を同じ項目で管理する。
const regionalPrograms = [
  {
    group: "MARCH",
    teapEligibility: true,
    name: "青山学院大学 総合文化政策学部",
    route: "個別学部日程 A方式",
    source: "https://ac.cdn-aoyamagakuin.com/wp-content/uploads/2026/11/ad_2027_ippan_kyotsutest_20261111_nD71t.pdf#page=9",
    note: "英検は4技能・受験級と合否は不問。英検とIELTS Academicは出願期間末日から2年以内。IELTSはOSR不可で電子直送も必要。TEAPは2025年度第1回以降。",
    rules: {"teap": [[260, "出願スコア基準到達"]], "cse": [[2100, "出願スコア基準到達"]], "ielts": [[4.5, "出願スコア基準到達"]]}
  },
  {
    group: "MARCH",
    teapEligibility: true,
    name: "法政大学 文学部英文学科",
    route: "英語外部試験利用入試",
    source: "https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf#page=27",
    note: "TEAP・IELTS Academicは2025年2月以降。IELTS Online・OSR不可。英検は2024年度第3回以降の合格（一次免除の特例は要項参照）。独自試験1科目で合否判定。",
    rules: {"teap": [[309, "出願スコア基準到達"]], "ielts": [[5.5, "出願スコア基準到達"]], "cse": "準1級以上の合格が必要"}
  },
  {
    group: "関関同立",
    name: "関西大学 文学部",
    route: "一般入試・2教科型（英語外部試験利用方式）",
    source: "https://www.nyusi.kansai-u.ac.jp/pdf/admission/general-common/general-common_guide_2027.pdf#page=2",
    note: "大学指定の基準を満たすと出願でき、スコア・グレードに応じて加点されます。学部別の対象試験と段階は入試要項で確認してください。",
    rules: {"teap": "方式案内・個別判定なし", "cse": "方式案内・個別判定なし", "ielts": "方式案内・個別判定なし"}
  },
  {
    group: "関関同立",
    name: "関西学院大学 文学部",
    route: "共通テスト利用〈1月出願〉英語資格・検定試験利用",
    source: "https://www.kwansei.ac.jp/admissions/assets/2027_guidebook.pdf#page=15",
    note: "証明書記載のCEFRを優先し、記載がない場合は大学指定の対照表で確認します。正規スコアかつ試験団体の有効期限内。共通テストの指定科目で選考。",
    rules: {"teap": "出願条件はCEFR B1以上", "cse": "出願条件はCEFR B1以上", "ielts": "出願条件はCEFR B1以上"},
    table: "https://www.kwansei.ac.jp/admissions/assets/english_scores_20260410.pdf"
  },
  {
    group: "関関同立",
    name: "同志社大学 文学部",
    route: "全学部日程（文系）2月5日",
    source: "https://www.doshisha.ac.jp/files/nyugk/page/2027nyushi_yoko.pdf#page=9",
    note: "この日程の外国語は大学独自の英語（100分・200点）。外部スコアでの点差判定はありません。",
    rules: {"teap": "独自試験を受験", "cse": "独自試験を受験", "ielts": "独自試験を受験"}
  },
  {
    group: "関関同立",
    name: "立命館大学",
    route: "共通テスト方式・英語の特例措置",
    source: "https://admission.ritsumei.ac.jp/assets/file/2027/admission/general/guidelines/11.pdf",
    note: "出願時の申請・証明書提出・共通テスト英語受験が必要。共通テスト併用方式と「経営学部で学ぶ感性＋共通テスト」方式は対象外。TEAP・IELTSは2025年4月1日以降、IELTS AcademicはOnline・OSR不可。英検は受験時期不問。",
    rules: {"teap": [[334, "英語満点換算ライン"]], "ielts": [[5.5, "英語満点換算ライン"]], "cse": "準1級以上の取得で満点換算"}
  },
  {
    group: "日東駒専",
    name: "日本大学 文理学部",
    route: "N全学統一方式 第1期",
    source: "https://www.nihon-u.ac.jp/assets/ippan_bunri_260519.pdf#page=2",
    note: "2025年1月以降、同一回の4技能。英検は2級以上を受験（合否不問）。IELTSはAcademic。外国語を受験した場合は高得点を採用。",
    rules: {"teap": [[225, "70点換算"], [267, "80点換算"], [309, "90点換算"]], "cse": [[1980, "70点換算"], [2142, "80点換算"], [2304, "90点換算"]], "ielts": [[4.5, "70点換算"], [5, "80点換算"], [5.5, "90点換算"]]},
    grades: ["2級", "準1級", "1級"]
  },
  {
    group: "日東駒専",
    name: "東洋大学 全学部",
    route: "一般入試・前期日程（Enマークの方式）",
    source: "https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/requirements-general/general_entry-exam_2027.pdf#page=21",
    note: "2025年4月以降。TEAPは同一日。英検は2級・準1級・1級受験（不合格可）。IELTS AcademicはOSR不可。表示は英語のみなし得点（素点）。",
    rules: {"teap": [[225, "80点換算"], [253, "90点換算"], [309, "100点換算"]], "cse": [[1980, "80点換算"], [2150, "90点換算"], [2304, "100点換算"]], "ielts": [[5, "80点換算"], [5.5, "90点換算"], [6, "100点換算"]]},
    grades: ["2級", "準1級", "1級"]
  },
  {
    group: "日東駒専",
    name: "駒澤大学 医療健康科学部を除く全学部",
    route: "全学部統一日程選抜",
    source: "https://think.komazawa-u.ac.jp/admission/list/general-all/",
    note: "2025年1月以降。申請書と証明書を提出。TEAPは同一回。英語を当日受験した場合は75点との高得点を採用。",
    rules: {"teap": [[225, "75点換算"]], "cse": [[1950, "75点換算"]]}
  },
  {
    group: "日東駒専",
    name: "専修大学 全学部全学科",
    route: "前期入学試験（スカラシップ・英語重視C方式を除く）",
    source: "https://www.senshu-u.ac.jp/admission/shikenseido/nyushiyokodl.html",
    note: "一般・共通テスト利用入試要項 p.22–23。2025年4月1日以降に受験（英検は二次）。1種類・1回を期限内に提出。IELTS AcademicはOnline・OSR不可。当日英語を受験すれば高得点を採用。",
    rules: {"teap": [[225, "80点換算"], [253, "90点換算"], [309, "100点換算"]], "ielts": [[4, "80点換算"], [5, "90点換算"], [5.5, "100点換算"]], "cse": "受験級・合否・CSEで換算。要項のフローで確認"}
  },
];

const programs2027 = [
    {
      name: '明治大学 商学部', route: '学部別入学試験・英語4技能試験利用方式',
      minimum: {teap:225, cse:1980, ielts:4.0}, grades:['2級','準1級','1級'],
      validity: '1回の成績を使用。2025年1月1日以降に受験（英検は2024年度第3回以降）。出願締切までに証明書を提出。',
      source: 'https://www.meiji.ac.jp/exam/information/guidelines/2027-meiji_guidelines.pdf#page=11', page:10
    },
    {
      name: '中央大学 国際情報学部', route: '英語外部試験利用方式',
      minimum: {teap:250, cse:2067, ielts:4.5}, grades:['準1級','1級'],
      validity: '1回の成績を使用。出願期間初日から遡って2年以内に受験（英検は二次試験日）。',
      source: 'https://www.chuo-u.ac.jp/common_d/connect/admission/2027/youkou_pdf/2027_youkou_v2.pdf#page=25', page:23
    },
    {
      name: '慶應義塾大学 文学部', route: '一般選抜・英語（外部試験利用）',
      minimum: {cse:2500},
      validity: '外国語の得点に換算されます（換算方法は非公表）。従来型・S-Interviewは2024年度第3回以降、S-CBTは2025年1月1日以降が対象。2026年12月31日までに受験し、出願期間中に証明書を提出してください。一次試験免除の場合は二次試験の受験日で確認します。',
      source: 'https://www.keio.ac.jp/fixed-files/2027_ippan_youkou.pdf#page=21', page:17
    }
  ];

const wasedaTeap = {
  name: '早稲田大学 文・文化構想学部',
  route: '一般選抜・英語4技能テスト利用方式',
  minimum: {teap:280}, each:65,
  source: 'https://www.waseda.jp/flas/hss/assets/uploads/2026/01/2027_CMSHSS_admissions.pdf'
};

const sophiaTeap = {
  name: '上智大学', route: 'TEAPスコア利用方式',
  condition: '出願最低点なし。4技能の成績を英語の得点に換算',
  source: 'https://adm.sophia.ac.jp/assets/uploads/sites/2/2026/10/2027_ippan_youkou1028.pdf'
};

const rikkyoTeap = {
  name: '立教大学', route: '一般入試',
  condition: '外部試験または共通テストで評価。原則最低点なし。法学部国際ビジネス法学科グローバルコースは別途基準あり',
  source: 'https://www.rikkyo.ac.jp/admissions/faq/admissions01.html'
};

// 出願スコア条件がある方式だけを計算機で判定する。
const teapRequirements = [
  ...programs2027.filter(p => p.minimum.teap),
  ...regionalPrograms.filter(p => p.teapEligibility)
    .map(p => ({...p, minimum: {teap:p.rules.teap[0][0]}})),
  wasedaTeap
].sort((a,b) => a.minimum.teap - b.minimum.teap);

if (typeof module !== 'undefined') {
  module.exports = {sophiaTeap, rikkyoTeap, teapRequirements, regionalPrograms};
}
