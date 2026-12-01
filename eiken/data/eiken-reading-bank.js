/* LexSophia Eiken (Grade Pre-1 & Grade 2) Original Reading Bank — 60 Questions (2 Sets x 15 Qs per grade)
   Unofficial original practice matching Eiken Part 1 (Vocab), Part 2 (Cloze), Part 3 (Comprehension). */
window.EIKEN_READING_BANK = {
  pre1: {
    gradeId: 'pre1',
    gradeName: '英検 準1級',
    passHint: '合格圏目安：正答率 70%以上',
    minutes: 25,
    stimuli: {
      'P1-CLOZE': {
        title: 'The Economics of Repairable Electronics',
        body: 'For decades, consumer electronics manufacturers have designed smartphones and laptops to be thinner and more water-resistant. However, these design choices often rely on strong adhesives and proprietary screws, making simple repairs difficult for independent technicians. As a result, consumers frequently replace an entire device when only a battery or screen fails, which ( 10 ) massive amounts of electronic waste worldwide.\n\nIn response, lawmakers in several regions have introduced "right-to-repair" regulations requiring companies to supply spare parts and repair manuals to the public. Critics initially argued that opening repair ecosystems would compromise product safety and discourage innovation. ( 11 ), early data from markets with repairability labels suggests that consumers actively reward durable designs, encouraging manufacturers to rethink product lifecycles. Extending the average lifespan of a laptop by just two years can ( 12 ) reduce its total carbon footprint more effectively than recycling alone.'
      },
      'P1-COMP': {
        title: 'How Urban Birds Adapt Their Songs',
        body: 'Cities are among the noisiest environments on Earth, filled with low-frequency rumble from traffic, construction, and ventilation systems. For songbirds that rely on acoustic signals to defend territories and attract mates, constant background noise poses a serious survival challenge. If a bird’s song is masked by passing trucks, rivals may intrude on its territory or potential partners may fail to hear its call.\n\nBioacoustics researchers studying European blackbirds and great tits discovered a remarkable behavioral shift: urban populations consistently sing at higher minimum frequencies than rural birds of the same species. By pitching their notes upward, city birds lift their melodies above the low-pitched drone of automobile engines. Interestingly, recordings made during quiet early-morning hours—and during temporary traffic reductions—revealed that many urban birds lowered their pitch again, indicating that the adjustment is flexible rather than purely genetic.\n\nNevertheless, singing at higher pitches carries hidden trade-offs. In several species, lower-pitched songs are traditionally associated with larger body size and stronger health, making them more attractive to mates. Urban birds therefore face a delicate compromise: they must sing high enough to be heard over traffic while still conveying vigor to nearby listeners.'
      },
      'P1-CLOZE-2': {
        title: 'Vertical Farming in Dense Cities',
        body: 'As global urban populations expand, transporting fresh leafy greens across thousands of kilometers has become increasingly costly and vulnerable to extreme weather. Vertical farms attempt to solve this problem by growing crops in stacked indoor layers using LED lighting and recirculating water systems. Because the indoor climate is tightly controlled, growers can harvest produce year-round without ( 25 ) chemical pesticides.\n\nDespite these advantages, vertical farming faces serious financial hurdles. Operating artificial lights and temperature controls consumes vast amounts of electricity, which often makes indoor-grown lettuce more expensive than field-grown varieties. ( 26 ), several high-profile startups have struggled to turn a profit after energy prices rose sharply. Industry analysts believe the sector will become truly viable only when renewable power becomes cheaper and farms focus on high-value herbs and greens that ( 27 ) rapid local delivery.'
      },
      'P1-COMP-2': {
        title: 'The Underground Network of Forest Fungi',
        body: 'Walk through an old-growth forest and you see individual trees competing for sunlight above ground. Beneath the soil, however, ecologists have uncovered an intricate web of cooperation powered by mycorrhizal fungi. These microscopic fungal threads attach to tree roots and extend far farther into the soil than roots alone can reach, absorbing water and essential minerals such as phosphorus and nitrogen.\n\nIn exchange for these nutrients, trees supply the fungi with carbon-rich sugars produced through photosynthesis. Because a single fungal network frequently connects the roots of multiple trees—even trees of different species—nutrients can flow from areas of abundance to areas of scarcity. Field experiments using isotope tracers have shown that shaded seedlings beneath a dense canopy sometimes receive carbon transferred through fungal links from larger, sunlit neighbor trees.\n\nStill, forest scientists caution against describing the network purely as generous charity. Fungi act according to their own evolutionary interests, often directing more phosphorus to whichever host trees offer the most sugar in return. Understanding this subterranean marketplace is reshaping how foresters manage timberlands, highlighting why preserving intact soil ecosystems matters just as much as planting new saplings.'
      }
    },
    questions: [
      /* Part 1: Vocabulary & Collocations (9 Qs) */
      {
        id: 'E-P1-01', part: '大問1', partLabel: '語彙・空所補充',
        question: 'The committee decided to ( ) the outdated safety policy after several independent audits revealed serious gaps.',
        options: ['overhaul', 'withhold', 'resemble', 'flatter'],
        answer: 0,
        ja: '複数の独立監査で深刻な不備が明らかになった後、委員会は時代遅れの安全方針を全面的に見直すことにした。',
        explanation: 'overhaul は「（制度・仕組みを）徹底的に点検・刷新する」の意味で、outdated safety policy に最適です。'
      },
      {
        id: 'E-P1-02', part: '大問1', partLabel: '語彙・空所補充',
        question: 'Because the witness gave two ( ) accounts of the accident, investigators had to rely on security camera footage instead.',
        options: ['contradictory', 'hospitable', 'edible', 'fragrant'],
        answer: 0,
        ja: '目撃者が事故について互いに矛盾する2つの証言をしたため、調査官は代わりに防犯カメラ映像に頼らざるを得なかった。',
        explanation: 'contradictory（矛盾した）が「別の証拠に頼らざるを得なかった」という結果と論理的につながります。'
      },
      {
        id: 'E-P1-03', part: '大問1', partLabel: '語彙・空所補充',
        question: 'Although the new vaccine showed promising results in small trials, researchers cautioned that larger studies were needed to ( ) its long-term safety.',
        options: ['corroborate', 'evaporate', 'alienate', 'confiscate'],
        answer: 0,
        ja: '新しいワクチンは小規模試験で有望な結果を示したが、研究者は長期的な安全性を裏付けるにはより大規模な研究が必要だと注意を促した。',
        explanation: 'corroborate は「（証拠・研究結果などを）裏付ける・確証する」という準1級頻出の学術動詞です。'
      },
      {
        id: 'E-P1-04', part: '大問1', partLabel: '語彙・空所補充',
        question: 'Rising housing prices have forced many young families to relocate to suburbs where commutes are longer but living costs remain ( ).',
        options: ['affordable', 'vulnerable', 'notorious', 'redundant'],
        answer: 0,
        ja: '住宅価格の上昇により、多くの若い家族が通勤は長くなるものの生活費が手頃に抑えられる郊外への移住を余儀なくされている。',
        explanation: 'affordable（手頃な価格の）が rising housing prices との対比に合致します。'
      },
      {
        id: 'E-P1-05', part: '大問1', partLabel: '語彙・空所補充',
        question: 'The governor’s proposal to cut public library funding drew fierce ( ) from parents, teachers, and local historians alike.',
        options: ['backlash', 'blossom', 'rehearsal', 'courtesy'],
        answer: 0,
        ja: '公立図書館の予算を削減するという知事の提案は、保護者・教員・地元歴史家らから激しい反発を招いた。',
        explanation: 'draw fierce backlash（激しい反発・反動を招く）はニュース英語・英検準1級の定番コロケーションです。'
      },
      {
        id: 'E-P1-06', part: '大問1', partLabel: '語彙・空所補充',
        question: 'Rather than solving the root cause of traffic congestion, adding temporary toll discounts merely ( ) the problem for a few months.',
        options: ['masked', 'harvested', 'recruited', 'nourished'],
        answer: 0,
        ja: '渋滞の根本原因を解決するのではなく、一時的な通行料割引は数か月間その問題を見えなくしただけに過ぎなかった。',
        explanation: 'mask the problem（問題を覆い隠す・一時的に見えなくする）が Rather than solving the root cause と対比されます。'
      },
      {
        id: 'E-P1-07', part: '大問1', partLabel: '語彙・空所補充',
        question: 'The historian’s latest book offers a ( ) analysis of trade routes, challenging several assumptions that scholars accepted for decades.',
        options: ['compelling', 'fragile', 'clumsy', 'vacant'],
        answer: 0,
        ja: 'その歴史家の最新刊は交易路について説得力のある分析を提示しており、学者が何十年も受け入れてきた複数の通説に異議を唱えている。',
        explanation: 'compelling analysis（説得力のある・引き込まれる分析）が文脈にぴったりです。'
      },
      {
        id: 'E-P1-08', part: '大問1', partLabel: '語彙・空所補充',
        question: 'During the drought, municipal officials urged residents to ( ) nonessential water use such as washing cars and watering lawns.',
        options: ['curb', 'ignite', 'mimic', 'boast'],
        answer: 0,
        ja: '干ばつの間、市当局は住民に対し、洗車や芝生への散水といった不要不急の水利用を抑制するよう呼びかけた。',
        explanation: 'curb は「（消費・排出・インフレなどを）抑制する・抑え込む」の準1級必須語です。'
      },
      {
        id: 'E-P1-09', part: '大問1', partLabel: '語彙・空所補充',
        question: 'The software update had to be ( ) after users reported that it unexpectedly erased saved contacts on older phones.',
        options: ['called off', 'put up with', 'looked up to', 'run out of'],
        answer: 0,
        ja: '古い端末で保存済み連絡先が予期せず消去されるとの報告を受け、ソフトウェア更新は中止されなければならなかった。',
        explanation: 'call off（中止する・取りやめる）の受動態 had to be called off が正解です。'
      },
      /* Part 2: Long Cloze (3 Qs) */
      {
        id: 'E-P1-10', part: '大問2', partLabel: '長文語句空所補充',
        stimulusId: 'P1-CLOZE',
        question: 'Choose the best word to fill in blank ( 10 ).',
        options: ['generates', 'abolishes', 'prevents', 'shrinks'],
        answer: 0,
        ja: 'その結果、消費者はバッテリーや画面だけの故障でも端末ごと買い替えることが多く、それが世界中で膨大な電子廃棄物を生み出している。',
        explanation: '電子廃棄物を「生み出す（generates）」が因果関係として自然です。'
      },
      {
        id: 'E-P1-11', part: '大問2', partLabel: '長文語句空所補充',
        stimulusId: 'P1-CLOZE',
        question: 'Choose the best transition to fill in blank ( 11 ).',
        options: ['However', 'Therefore', 'For example', 'Similarly'],
        answer: 0,
        ja: 'しかし、修理しやすさ表示を導入した市場の初期データは、消費者が長持ちする設計を積極的に評価することを示している。',
        explanation: '前の文の「批判派の懸念（安全や革新を損なう）」と逆の結果が続くため、逆接の However が適切です。'
      },
      {
        id: 'E-P1-12', part: '大問2', partLabel: '長文語句空所補充',
        stimulusId: 'P1-CLOZE',
        question: 'Choose the best adverb to fill in blank ( 12 ).',
        options: ['substantially', 'barely', 'accidentally', 'temporarily'],
        answer: 0,
        ja: 'ノートPCの平均寿命をわずか2年延ばすだけで、リサイクル単独よりもはるかに大きく総二酸化炭素排出量を削減できる。',
        explanation: 'more effectively than recycling alone を強める substantially（大幅に）が文脈に一致します。'
      },
      /* Part 3: Reading Comprehension (3 Qs) */
      {
        id: 'E-P1-13', part: '大問3', partLabel: '長文内容一致',
        stimulusId: 'P1-COMP',
        question: 'Why do urban birds tend to sing at higher minimum frequencies than rural birds?',
        options: [
          'To keep their songs audible above low-pitched city traffic noise.',
          'Because city buildings echo high notes farther than low notes.',
          'Because urban birds are physically smaller than rural birds.',
          'To frighten away predators that hunt near construction sites.'
        ],
        answer: 0,
        ja: '都市の鳥が農村の鳥より高い最低周波数で鳴く傾向があるのはなぜか？',
        explanation: '第2段落に lift their melodies above the low-pitched drone of automobile engines（車の低音騒音の上にメロディを持ち上げる）と明記されています。'
      },
      {
        id: 'E-P1-14', part: '大問3', partLabel: '長文内容一致',
        stimulusId: 'P1-COMP',
        question: 'What did recordings during quiet early-morning hours suggest about this song shift?',
        options: [
          'The pitch change is a flexible behavior rather than purely fixed in genes.',
          'Urban birds stop singing completely when traffic noise disappears.',
          'Rural birds quickly learn city songs after migrating downtown.',
          'Early-morning humidity makes low-pitched songs travel faster.'
        ],
        answer: 0,
        ja: '静かな早朝の録音は、この鳴き声の変化について何を示唆したか？',
        explanation: '静かな時間帯には再び音程を下げたことから、純粋な遺伝ではなく柔軟な行動調整（flexible rather than purely genetic）であると述べています。'
      },
      {
        id: 'E-P1-15', part: '大問3', partLabel: '長文内容一致',
        stimulusId: 'P1-COMP',
        question: 'What trade-off do urban birds face when raising the pitch of their songs?',
        options: [
          'Higher-pitched songs may sound less attractive to potential mates.',
          'Singing higher notes uses too much energy during winter nights.',
          'Higher frequencies attract rival species into their nesting areas.',
          'Young birds cannot learn high-pitched melodies from their parents.'
        ],
        answer: 0,
        ja: '都市の鳥が鳴き声の音程を上げることで直面するトレードオフは何か？',
        explanation: '最終段落で、本来は低い鳴き声の方が大きな体格や健康の証として配偶者に魅力的であるため、聞こえやすさと魅力の板挟みになると説明しています。'
      },
      /* Set 2 — Part 1: Vocabulary & Collocations (9 Qs) */
      {
        id: 'E-P1-16', set: 2, part: '大問1', partLabel: '語彙・空所補充',
        question: 'Coastal towns are planting mangrove forests along the shoreline to ( ) the damage caused by seasonal storm surges.',
        options: ['mitigate', 'provoke', 'fabricate', 'endorse'],
        answer: 0,
        ja: '沿岸の町々は、季節的な高潮による被害を軽減するため海岸線に沿ってマングローブ林を植えている。',
        explanation: 'mitigate（軽減する・和らげる）は mitigate damage / risk の形で準1級超頻出の動詞です。'
      },
      {
        id: 'E-P1-17', set: 2, part: '大問1', partLabel: '語彙・空所補充',
        question: 'The central bank intervened after the currency experienced an ( ) drop in value within a single trading week.',
        options: ['unprecedented', 'obedient', 'frivolous', 'edible'],
        answer: 0,
        ja: '通貨がわずか1週間の取引で前例のない下落を経験した後、中央銀行が介入した。',
        explanation: 'unprecedented（前例のない・かつてない）がニュース・経済文脈にぴったり合致します。'
      },
      {
        id: 'E-P1-18', set: 2, part: '大問1', partLabel: '語彙・空所補充',
        question: 'Following the data breach, the technology firm came under intense public ( ) over how it stored customer records.',
        options: ['scrutiny', 'hospitality', 'harmony', 'nostalgia'],
        answer: 0,
        ja: '情報漏えいの後、そのIT企業は顧客記録の保管方法について世間の厳しい監視・精査にさらされた。',
        explanation: 'come under intense scrutiny（厳しい精査・監視にさらされる）は準1級定番のイディオムです。'
      },
      {
        id: 'E-P1-19', set: 2, part: '大問1', partLabel: '語彙・空所補充',
        question: 'Expanding commuter rail lines was intended to ( ) chronic highway congestion during weekday rush hours.',
        options: ['alleviate', 'imitate', 'inherit', 'hesitate'],
        answer: 0,
        ja: '通勤鉄道路線の拡張は、平日ラッシュ時の慢性的な高速道路渋滞を緩和することを意図していた。',
        explanation: 'alleviate（緩和する・軽くする）は congestion / poverty / pain とよく共起します。'
      },
      {
        id: 'E-P1-20', set: 2, part: '大問1', partLabel: '語彙・空所補充',
        question: 'Without regular maintenance, steel bridges exposed to salty ocean air can rapidly ( ) over a few decades.',
        options: ['deteriorate', 'flourish', 'cooperate', 'speculate'],
        answer: 0,
        ja: '定期的な保守がなければ、塩分を含む海風にさらされた鉄橋は数十年で急速に劣化し得る。',
        explanation: 'deteriorate（劣化する・悪化する）が保守不足の結果として自然です。'
      },
      {
        id: 'E-P1-21', set: 2, part: '大問1', partLabel: '語彙・空所補充',
        question: 'All food importers must ( ) with strict labeling standards before their products can be sold in local supermarkets.',
        options: ['comply', 'collide', 'confess', 'consist'],
        answer: 0,
        ja: 'すべての食品輸入業者は、地元のスーパーで商品を販売する前に厳格な表示基準に従わなければならない。',
        explanation: 'comply with（規則・基準に従う・遵守する）は準1級・TOEIC共通の必須表現です。'
      },
      {
        id: 'E-P1-22', set: 2, part: '大問1', partLabel: '語彙・空所補充',
        question: 'Because the wording of the contract was ( ), both companies interpreted the delivery deadline differently.',
        options: ['ambiguous', 'generous', 'abundant', 'courteous'],
        answer: 0,
        ja: '契約書の文言が曖昧だったため、両社は納期の締切を別々に解釈した。',
        explanation: 'ambiguous（曖昧な・多義的な）が「別々に解釈した」原因として論理的です。'
      },
      {
        id: 'E-P1-23', set: 2, part: '大問1', partLabel: '語彙・空所補充',
        question: 'Tax credits for solar panels provide homeowners with a strong financial ( ) to switch to clean energy.',
        options: ['incentive', 'obstacle', 'symptom', 'verdict'],
        answer: 0,
        ja: '太陽光パネルへの税額控除は、住宅所有者にクリーンエネルギーへ切り替える強い経済的動機を与える。',
        explanation: 'financial incentive（経済的動機・インセンティブ）は政策・経済分野の頻出語です。'
      },
      {
        id: 'E-P1-24', set: 2, part: '大問1', partLabel: '語彙・空所補充',
        question: 'The automaker announced plans to gradually ( ) gasoline-powered models in favor of electric vehicles by 2035.',
        options: ['phase out', 'fall behind', 'show off', 'carry on'],
        answer: 0,
        ja: 'その自動車メーカーは2035年までに電気自動車へ移行するため、ガソリン車を段階的に廃止する計画を発表した。',
        explanation: 'phase out（段階的に廃止する）が gradually と完全に呼応します。'
      },
      /* Set 2 — Part 2: Long Cloze (3 Qs) */
      {
        id: 'E-P1-25', set: 2, part: '大問2', partLabel: '長文語句空所補充',
        stimulusId: 'P1-CLOZE-2',
        question: 'Choose the best word to fill in blank ( 25 ).',
        options: ['relying on', 'looking after', 'giving in to', 'catching up with'],
        answer: 0,
        ja: '室内環境が厳密に管理されているため、生産者は化学農薬に頼ることなく通年で収穫できる。',
        explanation: 'without relying on chemical pesticides（化学農薬に頼らずに）が文脈に自然です。'
      },
      {
        id: 'E-P1-26', set: 2, part: '大問2', partLabel: '長文語句空所補充',
        stimulusId: 'P1-CLOZE-2',
        question: 'Choose the best transition to fill in blank ( 26 ).',
        options: ['Consequently', 'Nevertheless', 'Otherwise', 'Meanwhile'],
        answer: 0,
        ja: 'その結果、エネルギー価格が急騰したあと、複数の有名スタートアップが黒字化に苦戦している。',
        explanation: '電力コストが高いという前文の「結果」を述べているため Consequently（その結果）が正解です。'
      },
      {
        id: 'E-P1-27', set: 2, part: '大問2', partLabel: '長文語句空所補充',
        stimulusId: 'P1-CLOZE-2',
        question: 'Choose the best phrase to fill in blank ( 27 ).',
        options: ['benefit from', 'suffer from', 'refrain from', 'recover from'],
        answer: 0,
        ja: '業界アナリストは、迅速な地域配送の恩恵を受けられる高付加価値のハーブや葉物野菜に注力したときに初めて採算が取れると考えている。',
        explanation: 'benefit from rapid local delivery（迅速な地域配送の恩恵を受ける）が文意に一致します。'
      },
      /* Set 2 — Part 3: Reading Comprehension (3 Qs) */
      {
        id: 'E-P1-28', set: 2, part: '大問3', partLabel: '長文内容一致',
        stimulusId: 'P1-COMP-2',
        question: 'How do mycorrhizal fungi directly help forest trees?',
        options: [
          'They reach deeper into soil to absorb water and minerals for the trees.',
          'They block rival tree species from growing near older trunks.',
          'They produce sunlight-absorbing pigments inside tree leaves.',
          'They protect tree bark from insects during winter.'
        ],
        answer: 0,
        ja: '菌根菌は森林の樹木をどのように直接助けているか？',
        explanation: '第1段落で、菌糸が根だけでは届かない土壌の奥まで伸び、水分やリン・窒素などの鉱物を吸収すると述べています。'
      },
      {
        id: 'E-P1-29', set: 2, part: '大問3', partLabel: '長文内容一致',
        stimulusId: 'P1-COMP-2',
        question: 'What did field experiments using isotope tracers demonstrate?',
        options: [
          'Shaded young trees can receive carbon from sunlit trees via fungal links.',
          'Trees only exchange nutrients with other trees of the exact same species.',
          'Fungi stop absorbing phosphorus whenever sunlight increases.',
          'Planting new saplings quickly restores damaged underground networks.'
        ],
        answer: 0,
        ja: '同位体トレーサーを使った野外実験は何を示したか？',
        explanation: '第2段落に、日陰の幼木が菌類のネットワークを通じて日当たりのよい大木から炭素を受け取る場合があると明記されています。'
      },
      {
        id: 'E-P1-30', set: 2, part: '大問3', partLabel: '長文内容一致',
        stimulusId: 'P1-COMP-2',
        question: 'Why do scientists avoid calling the fungal network purely generous charity?',
        options: [
          'Fungi favor host trees that supply them with the most sugar in return.',
          'Fungi frequently destroy young roots to claim more soil space.',
          'Trees refuse to share carbon during dry summer months.',
          'Foresters have not yet confirmed whether fungi absorb nitrogen.'
        ],
        answer: 0,
        ja: '科学者が菌類ネットワークを純粋な慈善とは呼びたがらないのはなぜか？',
        explanation: '最終段落で、菌類も自身の進化的利益に従って行動し、より多くの糖を見返りに提供する宿主の木にリンを多く送る傾向があると説明しています。'
      }
    ]
  },

  '2': {
    gradeId: '2',
    gradeName: '英検 2級',
    passHint: '合格圏目安：正答率 65%以上',
    minutes: 20,
    stimuli: {
      'G2-CLOZE': {
        title: 'Community Libraries Without Buildings',
        body: 'In many neighborhoods around the world, small wooden boxes filled with books have appeared along sidewalks and parks. Known as "Little Free Libraries," these mini-libraries operate on a simple principle: take a book you want to read, and leave one for someone else to enjoy. Unlike traditional public libraries, they are open twenty-four hours a day and do not ( 10 ) a library card or late fees.\n\nSupporters say these boxes do more than just share reading materials. When neighbors stop by to browse or donate novels, they often strike up conversations with people they might otherwise never meet. ( 11 ), some educators point out that mini-libraries are especially helpful in areas located far from large bookstores. Although a small box cannot replace a full-sized library, it helps make reading a visible and ( 12 ) part of daily community life.'
      },
      'G2-COMP': {
        title: 'Why Night-Blooming Flowers Are Often White',
        body: 'Most people associate flower gardens with bright reds, purples, and yellows. Those vivid colors evolved largely to attract daytime pollinators such as bees and butterflies, which rely heavily on color vision under sunlight. However, once the sun sets, bright colors lose much of their advantage because darkness makes red and purple petals nearly invisible.\n\nTo attract nighttime visitors such as moths and bats, many night-blooming plants have evolved pale white or cream-colored petals. White surfaces reflect even faint moonlight, allowing flowers to stand out sharply against dark leaves. In addition, night-blooming species typically release much stronger sweet fragrances after dusk than daytime flowers do. This scent acts like an invisible trail that guides moths from dozens of meters away.\n\nBecause producing fragrance and nectar takes valuable energy, several night-blooming plants keep their flowers tightly closed during the hot afternoon and open them only in the evening. By timing their bloom to match active nighttime pollinators, these plants conserve water and maximize their chances of reproduction.'
      },
      'G2-CLOZE-2': {
        title: 'Libraries That Lend More Than Books',
        body: 'When most people think of a public library, they picture rows of novels, encyclopedias, and quiet study tables. Today, however, a growing number of libraries have opened a "Library of Things," where residents can borrow practical items such as sewing machines, camping tents, and musical instruments. The goal is to help families save money and ( 25 ) waste from products that are used only a few times a year.\n\nLocal librarians say the program has attracted many newcomers who rarely visited the library before. ( 26 ), borrowing a guitar or a microscope lets children try a new hobby before their parents decide to buy expensive equipment. Although managing and repairing physical tools requires extra staff effort, most communities agree that sharing everyday items brings neighbors closer together and promotes a more ( 27 ) lifestyle.'
      },
      'G2-COMP-2': {
        title: 'The Return of Night Trains in Europe',
        body: 'For much of the late twentieth century, overnight sleeper trains in Europe steadily disappeared as budget airlines offered cheaper and faster flights between major cities. Travelers preferred flying for two hours rather than spending a whole night in a narrow train cabin. By the 2010s, several famous international night routes had been canceled completely.\n\nRecently, however, sleeper trains have begun making a strong comeback. Growing concern about climate change has encouraged many European travelers to choose trains, which produce far lower carbon emissions per passenger than airplanes. In addition, railway operators have modernized their carriages with private sleeping pods, reliable Wi-Fi, and breakfast service, turning overnight travel into a comfortable experience.\n\nAnother practical appeal is time efficiency. Passengers can board a train in the evening after work, sleep during the journey, and wake up directly in the center of another capital city without paying for a hotel night or spending hours at distant airports.'
      }
    },
    questions: [
      /* Part 1: Vocabulary & Grammar (9 Qs) */
      {
        id: 'E-G2-01', part: '大問1', partLabel: '語彙・空所補充',
        question: 'Before signing the apartment contract, Ken carefully read every page to make sure he understood all the ( ).',
        options: ['conditions', 'ingredients', 'destinations', 'celebrations'],
        answer: 0,
        ja: 'アパートの契約書に署名する前に、ケンはすべての条件を理解しているか確かめるため全ページを注意深く読んだ。',
        explanation: 'contract（契約）の「条件」を表す conditions が正解です。'
      },
      {
        id: 'E-G2-02', part: '大問1', partLabel: '語彙・空所補充',
        question: 'The city museum plans to ( ) its main exhibition hall next year so that more visitors can enter comfortably.',
        options: ['expand', 'ignore', 'regret', 'borrow'],
        answer: 0,
        ja: '市立博物館はより多くの来館者が快適に入れるよう、来年メイン展示室を拡張する予定だ。',
        explanation: 'expand（拡張する・広げる）が more visitors can enter comfortably につながります。'
      },
      {
        id: 'E-G2-03', part: '大問1', partLabel: '語彙・空所補充',
        question: 'Although Maria was nervous before her first speech in English, she spoke clearly and ( ) the audience’s attention.',
        options: ['captured', 'refused', 'escaped', 'canceled'],
        answer: 0,
        ja: 'マリアは初めての英語スピーチ前に緊張していたが、はっきりと話し聴衆の注意を引きつけた。',
        explanation: 'capture someone’s attention（〜の注意を引きつける）は英検2級の頻出連語です。'
      },
      {
        id: 'E-G2-04', part: '大問1', partLabel: '語彙・空所補充',
        question: 'Regular exercise can ( ) reduce stress levels and improve the quality of your sleep.',
        options: ['significantly', 'narrowly', 'hardly', 'politely'],
        answer: 0,
        ja: '定期的な運動はストレスレベルを大幅に減らし、睡眠の質を改善することができる。',
        explanation: 'significantly（大幅に・著しく）が reduce stress levels を自然に修飾します。'
      },
      {
        id: 'E-G2-05', part: '大問1', partLabel: '語彙・空所補充',
        question: 'Because the train was delayed by heavy snow, Sarah had to ( ) her dentist appointment until Thursday.',
        options: ['put off', 'turn on', 'look after', 'give away'],
        answer: 0,
        ja: '大雪で電車が遅れたため、サラは歯医者の予約を木曜日まで延期しなければならなかった。',
        explanation: 'put off（延期する）＝ postpone は英検2級で最頻出の句動詞です。'
      },
      {
        id: 'E-G2-06', part: '大問1', partLabel: '語彙・空所補充',
        question: 'The volunteers worked together to clean the riverbanks, and their effort had a positive ( ) on local wildlife.',
        options: ['impact', 'excuse', 'mistake', 'budget'],
        answer: 0,
        ja: 'ボランティアたちは協力して川岸を清掃し、その取り組みは地域の野生生物に良い影響を与えた。',
        explanation: 'have a positive impact on ...（〜に良い影響を与える）が定番表現です。'
      },
      {
        id: 'E-G2-07', part: '大問1', partLabel: '語彙・空所補充',
        question: 'To save electricity during summer, the office keeps the air conditioner at a ( ) temperature instead of making rooms freezing cold.',
        options: ['moderate', 'crowded', 'silent', 'ancient'],
        answer: 0,
        ja: '夏に節電するため、そのオフィスでは部屋を凍えるほど冷やすのではなく、エアコンを適度な温度に保っている。',
        explanation: 'moderate（適度な・控えめな）が freezing cold との対比に合います。'
      },
      {
        id: 'E-G2-08', part: '大問1', partLabel: '語彙・空所補充',
        question: 'Students who want to join the summer science camp must submit their application forms ( ) June 15.',
        options: ['no later than', 'in spite of', 'instead of', 'as well as'],
        answer: 0,
        ja: '夏の科学キャンプに参加したい生徒は、6月15日までに申込書を提出しなければならない。',
        explanation: 'no later than ...（遅くとも〜までに）が締切を表す正確な表現です。'
      },
      {
        id: 'E-G2-09', part: '大問1', partLabel: '語彙・空所補充',
        question: 'If you are not sure how to pronounce an unfamiliar word, you can always ( ) it up in an online dictionary.',
        options: ['look', 'make', 'break', 'take'],
        answer: 0,
        ja: '見慣れない単語の発音が分からないときは、いつでもオンライン辞書で調べることができる。',
        explanation: 'look up（辞書などで調べる）が正解です。'
      },
      /* Part 2: Long Cloze (3 Qs) */
      {
        id: 'E-G2-10', part: '大問2', partLabel: '長文語句空所補充',
        stimulusId: 'G2-CLOZE',
        question: 'Choose the best verb to fill in blank ( 10 ).',
        options: ['require', 'protect', 'invent', 'forget'],
        answer: 0,
        ja: '従来の公立図書館とは異なり、24時間利用でき、図書カードも延滞料も必要としない。',
        explanation: 'do not require a library card（図書カードを必要としない）が文脈に自然です。'
      },
      {
        id: 'E-G2-11', part: '大問2', partLabel: '長文語句空所補充',
        stimulusId: 'G2-CLOZE',
        question: 'Choose the best transition to fill in blank ( 11 ).',
        options: ['In addition', 'However', 'Otherwise', 'Instead'],
        answer: 0,
        ja: 'さらに、一部の教育者は大型書店から遠い地域でミニ図書館が特に役立つと指摘している。',
        explanation: '近所づきあいの利点に続けて、別の利点を「追加」しているため In addition（さらに）が正解です。'
      },
      {
        id: 'E-G2-12', part: '大問2', partLabel: '長文語句空所補充',
        stimulusId: 'G2-CLOZE',
        question: 'Choose the best adjective to fill in blank ( 12 ).',
        options: ['accessible', 'dangerous', 'expensive', 'secret'],
        answer: 0,
        ja: '小さな箱は本格的な図書館の代わりにはならないが、読書を地域の日常の目に見える身近なものにするのに役立っている。',
        explanation: 'accessible（利用しやすい・身近な）が文脈の肯定的なまとめに合致します。'
      },
      /* Part 3: Reading Comprehension (3 Qs) */
      {
        id: 'E-G2-13', part: '大問3', partLabel: '長文内容一致',
        stimulusId: 'G2-COMP',
        question: 'Why are white petals useful for flowers that bloom at night?',
        options: [
          'They reflect weak moonlight and stand out against dark leaves.',
          'They keep the flowers warmer during cold nights.',
          'They hide the flowers from daytime bees and butterflies.',
          'They absorb sunlight faster than red or purple petals.'
        ],
        answer: 0,
        ja: '夜に咲く花にとって白い花びらが役立つのはなぜか？',
        explanation: '第2段落に White surfaces reflect even faint moonlight, allowing flowers to stand out sharply against dark leaves と明記されています。'
      },
      {
        id: 'E-G2-14', part: '大問3', partLabel: '長文内容一致',
        stimulusId: 'G2-COMP',
        question: 'How do night-blooming plants help moths find them from far away?',
        options: [
          'By releasing strong sweet scents after sunset.',
          'By growing much taller than daytime garden flowers.',
          'By changing their petal color from red to white.',
          'By opening only when the wind stops blowing.'
        ],
        answer: 0,
        ja: '夜咲きの植物は遠くにいる蛾にどうやって自分を見つけさせるか？',
        explanation: '日没後に強い甘い香りを放ち、数十メートル先から蛾を誘導すると述べられています。'
      },
      {
        id: 'E-G2-15', part: '大問3', partLabel: '長文内容一致',
        stimulusId: 'G2-COMP',
        question: 'Why do some night-blooming plants keep their flowers closed in the afternoon?',
        options: [
          'To save energy and water until nighttime pollinators are active.',
          'Because afternoon sunlight permanently damages white petals.',
          'To stop bats from eating the flowers before sunset.',
          'Because they need rainwater to open their petals.'
        ],
        answer: 0,
        ja: '夜咲きの植物の一部が午後に花を閉じたままにするのはなぜか？',
        explanation: '最終段落で、香りや蜜の生成にはエネルギーがかかるため、夜の送粉者が活動する時間に合わせることで水分やエネルギーを節約すると書かれています。'
      },
      /* Set 2 — Part 1: Vocabulary & Grammar (9 Qs) */
      {
        id: 'E-G2-16', set: 2, part: '大問1', partLabel: '語彙・空所補充',
        question: 'Yuki tried to ( ) her older brother to join the weekend volunteer cleanup, and he finally agreed.',
        options: ['persuade', 'complain', 'hesitate', 'celebrate'],
        answer: 0,
        ja: 'ユキは週末のボランティア清掃に参加するよう兄を説得しようとし、彼はついに同意した。',
        explanation: 'persuade A to do（Aを説得して〜させる）は英検2級超頻出の動詞構文です。'
      },
      {
        id: 'E-G2-17', set: 2, part: '大問1', partLabel: '語彙・空所補充',
        question: 'Because the weather forecast is not always 100 percent ( ), hikers should pack a light raincoat even on sunny mornings.',
        options: ['reliable', 'crowded', 'fragile', 'anxious'],
        answer: 0,
        ja: '天気予報は常に100%信頼できるわけではないため、ハイカーは晴れた朝でも軽いレインコートを持っていくべきだ。',
        explanation: 'reliable（信頼できる・当てになる）が天気予報の正確さを表します。'
      },
      {
        id: 'E-G2-18', set: 2, part: '大問1', partLabel: '語彙・空所補充',
        question: 'The local government raised funds to ( ) the historic wooden theater so future generations could enjoy it.',
        options: ['preserve', 'invent', 'borrow', 'cancel'],
        answer: 0,
        ja: '自治体は将来の世代が楽しめるよう、歴史的な木造劇場を保存するための資金を集めた。',
        explanation: 'preserve（保存する・保護する）が historic wooden theater に最適です。'
      },
      {
        id: 'E-G2-19', set: 2, part: '大問1', partLabel: '語彙・空所補充',
        question: 'Every club member is expected to ( ) ideas during the planning meeting for the school festival.',
        options: ['contribute', 'escape', 'forgive', 'pretend'],
        answer: 0,
        ja: 'すべての部員は学園祭の企画会議でアイデアを出し合うことが期待されている。',
        explanation: 'contribute ideas（アイデアを提供する・貢献する）が正解です。'
      },
      {
        id: 'E-G2-20', set: 2, part: '大問1', partLabel: '語彙・空所補充',
        question: 'After hours of brainstorming, the students finally managed to ( ) a creative design for the science project.',
        options: ['come up with', 'look down on', 'get rid of', 'run out of'],
        answer: 0,
        ja: '何時間ものブレインストーミングの末、生徒たちはついに理科プロジェクトの独創的なデザインを思いついた。',
        explanation: 'come up with（考え・アイデアを思いつく）は英検2級大問1の定番句動詞です。'
      },
      {
        id: 'E-G2-21', set: 2, part: '大問1', partLabel: '語彙・空所補充',
        question: 'When Daniel moved to Hokkaido, it took him several weeks to ( ) to the freezing winter temperatures.',
        options: ['adapt', 'reply', 'belong', 'apologize'],
        answer: 0,
        ja: 'ダニエルが北海道に引っ越したとき、凍える冬の寒さに順応するのに数週間かかった。',
        explanation: 'adapt to ...（〜に適応する・順応する）が文脈に合致します。'
      },
      {
        id: 'E-G2-22', set: 2, part: '大問1', partLabel: '語彙・空所補充',
        question: 'Because of the unusually dry summer, several farming towns faced a serious water ( ).',
        options: ['shortage', 'receipt', 'passenger', 'holiday'],
        answer: 0,
        ja: '異常に乾燥した夏のせいで、複数の農業の町が深刻な水不足に直面した。',
        explanation: 'water shortage（水不足）は環境・ニュース記事の頻出表現です。'
      },
      {
        id: 'E-G2-23', set: 2, part: '大問1', partLabel: '語彙・空所補充',
        question: 'Popular museum exhibitions often sell out on weekends, so visitors are advised to book tickets ( ).',
        options: ['in advance', 'on purpose', 'by accident', 'at once'],
        answer: 0,
        ja: '人気の博物館展示は週末に売り切れることが多いため、来館者は事前にチケットを予約することが勧められている。',
        explanation: 'in advance（前もって・事前に）が正解です。'
      },
      {
        id: 'E-G2-24', set: 2, part: '大問1', partLabel: '語彙・空所補充',
        question: 'My doctor suggested that I ( ) sugary drinks and drink more plain water instead.',
        options: ['cut down on', 'catch up with', 'keep in touch with', 'take care of'],
        answer: 0,
        ja: '医師は甘い飲み物を減らし、代わりに普通の水をもっと飲むよう勧めた。',
        explanation: 'cut down on（〜の消費量を減らす）が健康文脈にぴったりです。'
      },
      /* Set 2 — Part 2: Long Cloze (3 Qs) */
      {
        id: 'E-G2-25', set: 2, part: '大問2', partLabel: '長文語句空所補充',
        stimulusId: 'G2-CLOZE-2',
        question: 'Choose the best verb to fill in blank ( 25 ).',
        options: ['reduce', 'increase', 'celebrate', 'discover'],
        answer: 0,
        ja: '目的は、家庭の節約を助け、年に数回しか使わない製品からのごみを減らすことだ。',
        explanation: 'reduce waste（ごみを減らす）が文脈に自然です。'
      },
      {
        id: 'E-G2-26', set: 2, part: '大問2', partLabel: '長文語句空所補充',
        stimulusId: 'G2-CLOZE-2',
        question: 'Choose the best transition to fill in blank ( 26 ).',
        options: ['For example', 'However', 'Otherwise', 'In contrast'],
        answer: 0,
        ja: '例えば、ギターや顕微鏡を借りることで、親が高価な道具を買う前に子どもが新しい趣味を試せる。',
        explanation: 'プログラムの利点の具体例を挙げているため For example（例えば）が正解です。'
      },
      {
        id: 'E-G2-27', set: 2, part: '大問2', partLabel: '長文語句空所補充',
        stimulusId: 'G2-CLOZE-2',
        question: 'Choose the best adjective to fill in blank ( 27 ).',
        options: ['sustainable', 'narrow', 'noisy', 'dangerous'],
        answer: 0,
        ja: '日用品を共有することで近所同士の距離が縮まり、より持続可能なライフスタイルが促進される。',
        explanation: 'sustainable lifestyle（持続可能な生活様式）が共有・ごみ削減のまとめとして最適です。'
      },
      /* Set 2 — Part 3: Reading Comprehension (3 Qs) */
      {
        id: 'E-G2-28', set: 2, part: '大問3', partLabel: '長文内容一致',
        stimulusId: 'G2-COMP-2',
        question: 'Why did many European sleeper trains disappear in the late twentieth century?',
        options: [
          'Low-cost airlines offered cheaper and faster flights between cities.',
          'Train stations in major capitals were closed for construction.',
          'Passengers stopped traveling internationally during winter.',
          'Railway companies refused to serve breakfast on board.'
        ],
        answer: 0,
        ja: '20世紀後半に欧州の寝台列車の多くが消えた理由は何か？',
        explanation: '第1段落に、格安航空会社が主要都市間でより安く速いフライトを提供したためと明記されています。'
      },
      {
        id: 'E-G2-29', set: 2, part: '大問3', partLabel: '長文内容一致',
        stimulusId: 'G2-COMP-2',
        question: 'What is one reason sleeper trains are becoming popular again today?',
        options: [
          'They emit much less carbon per passenger than airplanes.',
          'They are always faster than flying between distant capitals.',
          'Airports no longer allow passengers to travel at night.',
          'Tickets are completely free for students and workers.'
        ],
        answer: 0,
        ja: '現在、寝台列車が再び人気を集めている理由の1つは何か？',
        explanation: '第2段落で、気候変動への関心から飛行機より乗客1人あたりの炭素排出量がはるかに少ない列車を選ぶ人が増えたと述べています。'
      },
      {
        id: 'E-G2-30', set: 2, part: '大問3', partLabel: '長文内容一致',
        stimulusId: 'G2-COMP-2',
        question: 'What practical advantage of night trains is mentioned in the last paragraph?',
        options: [
          'Travelers can sleep overnight and arrive directly in a city center.',
          'Passengers receive free hotel vouchers upon arrival.',
          'Night trains stop at every small town along the route.',
          'Travelers do not need to reserve seats before boarding.'
        ],
        answer: 0,
        ja: '最終段落で挙げられている夜行列車の実用的な利点は何か？',
        explanation: '仕事帰りに乗車して移動中に眠り、ホテル代や遠い空港での待ち時間なしで別の首都の中心部に直接到着できる点が挙げられています。'
      }
    ]
  }
};
