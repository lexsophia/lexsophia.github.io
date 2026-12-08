(() => {
  'use strict';

  function book(code, level, title, publisher, asin, description, fit) {
    const digits = '978' + asin.slice(0, 9);
    const sum = Array.from(digits).reduce((n, d, i) => n + Number(d) * (i % 2 ? 3 : 1), 0);
    return { code, focus: code, level, title, publisher, isbn: digits + ((10 - sum % 10) % 10),
      description, fit, image: '', url: 'https://www.amazon.co.jp/dp/' + asin + '?tag=lexsophia-22', affiliateEnabled: true };
  }

  const EIKEN_BOOK_CATALOG = {
    passutanPre1: book("単語", "英検準1級", "英検準1級 でる順パス単 6訂版", "旺文社", "4010951184", "語彙を学ぶ単語集です。", "設問や選択肢に出てくる単語の意味を確認したい人向けです。"),
    passutan2: book("単語", "英検2級", "英検2級 でる順パス単 新装5訂版", "旺文社", "4010951192", "語彙を学ぶ単語集です。", "設問や選択肢に出てくる単語の意味を確認したい人向けです。"),
    passutanPre2: book("単語", "英検準2級", "英検準2級 でる順パス単 新装5訂版", "旺文社", "4010951214", "語彙を学ぶ単語集です。", "設問や選択肢に出てくる単語の意味を確認したい人向けです。"),
    passutan3: book("単語", "英検3級", "英検3級 でる順パス単 新装5訂版", "旺文社", "4010951222", "語彙を学ぶ単語集です。", "設問や選択肢に出てくる単語の意味を確認したい人向けです。"),
    buntanPre1: book("単熟語", "英検準1級", "英検準1級 文で覚える単熟語 4訂版", "旺文社", "4010932791", "英文の中で単語と熟語を学ぶ教材です。", "文脈と一緒に表現を覚えたい人向けです。"),
    buntan2: book("単熟語", "英検2級", "英検2級 文で覚える単熟語 4訂版", "旺文社", "4010932805", "英文の中で単語と熟語を学ぶ教材です。", "文脈と一緒に表現を覚えたい人向けです。"),
    pastPre1: book("過去問", "英検準1級", "2026年度版 英検準1級 過去6回全問題集", "旺文社", "4010951052", "過去6回の問題を収録した2026年度版です。", "一回分を通して取り組み、時間配分を確かめたい人向けです。"),
    past2: book("過去問", "英検2級", "2026年度版 英検2級 過去6回全問題集", "旺文社", "4010951060", "過去6回の問題を収録した2026年度版です。", "一回分を通して取り組み、時間配分を確かめたい人向けです。"),
    pastPre2: book("過去問", "英検準2級", "2026年度版 英検準2級 過去6回全問題集", "旺文社", "4010951087", "過去6回の問題を収録した2026年度版です。", "一回分を通して取り組み、時間配分を確かめたい人向けです。"),
    past3: book("過去問", "英検3級", "2026年度版 英検3級 過去6回全問題集", "旺文社", "4010951095", "過去6回の問題を収録した2026年度版です。", "一回分を通して取り組み、時間配分を確かめたい人向けです。"),
    targetVocabPre1: book("語彙", "英検準1級", "英検分野別ターゲット 英検準1級 単語・熟語問題 改訂版", "旺文社", "4010948523", "単語・熟語の問題を扱う分野別問題集です。", "選択肢に並ぶ語の使い分けを練習したい人向けです。"),
    targetReadingPre1: book("読解", "英検準1級", "英検分野別ターゲット 英検準1級 リーディング問題 改訂版", "旺文社", "4010948531", "読解に集中して取り組む分野別問題集です。", "本文から答えの根拠を探す練習を重ねたい人向けです。"),
    targetListeningPre1: book("聞き取り", "英検準1級", "英検分野別ターゲット 英検準1級 リスニング問題 改訂版", "旺文社", "401094854X", "リスニングを扱う分野別問題集です。", "音声から設問に必要な情報を拾う練習をしたい人向けです。"),
    targetWritingPre1: book("作文", "英検準1級", "英検分野別ターゲット 英検準1級 ライティング問題 改訂版", "旺文社", "4010935766", "ライティング問題に取り組む分野別教材です。", "課題に沿って英文を組み立てる練習をしたい人向けです。"),
    targetVocab2: book("語彙", "英検2級", "英検分野別ターゲット 英検2級 単語・熟語問題 改訂版", "旺文社", "4010932910", "単語・熟語の問題を扱う分野別問題集です。", "選択肢に並ぶ語の使い分けを練習したい人向けです。"),
    targetReading2: book("読解", "英検2級", "英検分野別ターゲット 英検2級 リーディング問題 改訂版", "旺文社", "4010932929", "読解に集中して取り組む分野別問題集です。", "本文から答えの根拠を探す練習を重ねたい人向けです。"),
    targetListening2: book("聞き取り", "英検2級", "英検分野別ターゲット 英検2級 リスニング問題 改訂版", "旺文社", "4010932937", "リスニングを扱う分野別問題集です。", "音声から設問に必要な情報を拾う練習をしたい人向けです。"),
    targetWriting2: book("作文", "英検2級", "英検分野別ターゲット 英検2級 ライティング問題 改訂版", "旺文社", "4010934689", "ライティング問題に取り組む分野別教材です。", "課題に沿って英文を組み立てる練習をしたい人向けです。"),
    targetReadingPre2: book("読解", "英検準2級", "英検分野別ターゲット 英検準2級 リーディング問題", "旺文社", "4010932945", "読解に集中して取り組む分野別問題集です。", "本文から答えの根拠を探す練習を重ねたい人向けです。"),
    targetListeningPre2: book("聞き取り", "英検準2級", "英検分野別ターゲット 英検準2級 リスニング問題", "旺文社", "4010932953", "リスニングを扱う分野別問題集です。", "音声から設問に必要な情報を拾う練習をしたい人向けです。"),
    targetWritingPre2: book("作文", "英検準2級", "英検分野別ターゲット 英検準2級 ライティング問題 改訂版", "旺文社", "4010934697", "ライティング問題に取り組む分野別教材です。", "課題に沿って英文を組み立てる練習をしたい人向けです。"),
    targetWriting3: book("作文", "英検3級", "英検分野別ターゲット 英検3級 ライティング問題 改訂版", "旺文社", "401093574X", "ライティング問題に取り組む分野別教材です。", "課題に沿って英文を組み立てる練習をしたい人向けです。"),
    interviewPre1: book("面接", "英検準1級", "14日でできる！ 英検準1級 二次試験・面接 完全予想問題 3訂版", "旺文社", "4010951133", "二次試験の面接を想定した予想問題集です。", "質問を受けてその場で英語で答える練習をしたい人向けです。"),
    interview2: book("面接", "英検2級", "10日でできる！ 英検2級 二次試験・面接 完全予想問題 新装改訂版", "旺文社", "4010951141", "二次試験の面接を想定した予想問題集です。", "質問を受けてその場で英語で答える練習をしたい人向けです。"),
    interviewPre2: book("面接", "英検準2級", "10日でできる！ 英検準2級 二次試験・面接 完全予想問題 新装改訂版", "旺文社", "401095115X", "二次試験の面接を想定した予想問題集です。", "質問を受けてその場で英語で答える練習をしたい人向けです。"),
    interview3: book("面接", "英検3級", "7日でできる！ 英検3級 二次試験・面接 完全予想問題 新装改訂版", "旺文社", "4010951168", "二次試験の面接を想定した予想問題集です。", "質問を受けてその場で英語で答える練習をしたい人向けです。"),
    writingTokkunPre1: book("作文", "英検準1級", "改訂版 英検準1級ライティング大特訓", "アスク出版", "4866398817", "英作文の練習に集中するための教材です。", "自分の考えを英文にまとめる機会を増やしたい人向けです。"),
    writingTokkun2: book("作文", "英検2級", "改訂版 英検2級ライティング大特訓", "アスク出版", "4866398450", "英作文の練習に集中するための教材です。", "自分の考えを英文にまとめる機会を増やしたい人向けです。"),
    sogoPre1: book("総合", "英検準1級", "英検準1級総合対策教本 3訂版", "旺文社", "4010939451", "試験全体の対策を扱う教本です。", "個別の練習とあわせて試験全体を見直したい人向けです。"),
    sogo2: book("総合", "英検2級", "英検2級総合対策教本 3訂版", "旺文社", "401093946X", "試験全体の対策を扱う教本です。", "個別の練習とあわせて試験全体を見直したい人向けです。"),
  };

  const EIKEN_BOOK_MAP = {
  "reading": {
    "pre1": [
      "targetReadingPre1",
      "passutanPre1"
    ],
    "2": [
      "targetReading2",
      "passutan2"
    ],
    "pre2": [
      "targetReadingPre2",
      "passutanPre2"
    ],
    "3": [
      "passutan3",
      "past3"
    ]
  },
  "listening": {
    "pre1": [
      "targetListeningPre1",
      "pastPre1"
    ],
    "2": [
      "targetListening2",
      "past2"
    ],
    "pre2": [
      "targetListeningPre2",
      "pastPre2"
    ],
    "3": [
      "past3",
      "passutan3"
    ]
  },
  "speaking": {
    "pre1": [
      "interviewPre1",
      "sogoPre1"
    ],
    "2": [
      "interview2",
      "sogo2"
    ],
    "pre2": [
      "interviewPre2",
      "pastPre2"
    ],
    "3": [
      "interview3",
      "past3"
    ]
  }
};
  const TEAP_BOOK_CATALOG = {
    teapJissen: book("実践", "TEAP", "大学入試合格のためのTEAP実践問題集", "旺文社", "401094093X", "大学入試に向けたTEAPの実践問題集です。", "技能別に練習した内容を実践問題で確かめたい人向けです。"),
    teapTettei: book("全パート", "TEAP", "新装版 TEAP全パート徹底トレーニング", "三修社", "4384061471", "TEAPの全パートを扱うトレーニング教材です。", "面接練習と並行して他のパートにも取り組みたい人向けです。"),
    teapHajimete: book("入門", "TEAP", "はじめてのTEAP 対策問題集", "研究社", "4327764841", "初めてTEAPに取り組む人のための対策問題集です。", "試験形式をつかみながら練習したい人向けです。"),
    teapYosou: book("予想問題", "TEAP", "合格への集中対策 TEAP予想問題", "テイエス企画", "4887841825", "TEAP対策の予想問題を扱う教材です。", "演習量を増やして試験に備えたい人向けです。"),
    teapGinouRL: book("読解・聞き取り", "TEAP", "大学入試合格のためのTEAP技能別問題集 リーディング/リスニング", "旺文社", "4010940999", "ReadingとListeningを扱う技能別問題集です。", "読む力と聞く力を集中して練習したい人向けです。"),
    teapTango: book("語彙", "TEAP", "TEAP英単語ターゲット", "旺文社", "4010940948", "TEAP対策の英単語を扱う教材です。", "英文や音声の理解に必要な語彙を増やしたい人向けです。"),
  };

  const TEAP_BOOK_MAP = {
  "reading": {
    "low": [
      "teapGinouRL",
      "teapHajimete"
    ],
    "high": [
      "teapGinouRL",
      "teapJissen"
    ]
  },
  "listening": {
    "low": [
      "teapGinouRL",
      "teapTango"
    ],
    "high": [
      "teapGinouRL",
      "teapJissen"
    ]
  },
  "speaking": {
    "low": [
      "teapTettei",
      "teapHajimete"
    ],
    "high": [
      "teapTettei",
      "teapJissen"
    ]
  }
};

  function render(el, keys, catalog) {
    if (!keys) return;
    const section = document.createElement('section');
    function add(parent, tag, content, className) {
      const node = document.createElement(tag);
      node.textContent = content;
      if (className) node.className = className;
      parent.appendChild(node);
      return node;
    }
    add(section, 'h2', 'おすすめ教材');
    for (const key of keys) {
      const item = catalog[key];
      const card = add(section, 'article', '', 'lx-score-card');
      add(card, 'h3', item.title);
      add(card, 'small', item.publisher);
      add(card, 'p', item.description);
      add(card, 'p', item.fit);
      const link = add(card, 'a', 'Amazonで詳細を見る ↗', 'lx-foot-next');
      link.href = item.url;
      link.style.display = 'inline-block';
      link.target = '_blank';
      link.rel = 'sponsored noopener';
    }
    add(section, 'small', '広告・アフィリエイトリンクを含みます。Amazonのアソシエイトとして、LexSophiaは適格販売により収入を得ています。');
    el.appendChild(section);
  }

  window.LexBooks = { render, EIKEN_BOOK_MAP, TEAP_BOOK_MAP, EIKEN_BOOK_CATALOG, TEAP_BOOK_CATALOG };
})();
