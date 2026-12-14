'use strict';
// Each row contains a prompt followed by the key and three distractors.
// Within each skill, six rows per level, easiest first.
const VocabBank = (() => {
  const groups = {
    meaning: `
hungry|空腹の 眠い 忙しい 悲しい
window|窓 床 壁 天井
swim|泳ぐ 走る 歩く 登る
cheap|安い 重い 狭い 遠い
cloud|雲 風 雨 雪
forget|忘れる 見つける 選ぶ 考える
borrow|借りる 貸す 返す 渡す
quiet|静かな 明るい にぎやかな 暖かい
journey|旅 住所 乗客 地図
invite|招待する 紹介する 参加する 案内する
empty|空の 丸い 薄い 硬い
neighbor|近所の人 親戚 同僚 乗客
prevent|防ぐ 許す 予想する 進める
reliable|信頼できる 利用できる 変更できる 交換できる
expense|費用 利益 収入 税率
postpone|延期する 中止する 再開する 提案する
gradual|徐々の 急激な 定期的な 一時的な
evidence|証拠 推測 結論 証人
reluctant|気が進まない 自信がある 驚いている 関心が強い
shortage|不足 余剰 貯蓄 浪費
retain|保持する 取り戻す 取り替える 拒否する
inevitable|避けられない 信じられない 説明できない 予測できない
scrutiny|精査 憶測 妥協 承認
allocate|割り当てる 取り上げる 集計する 繰り越す
ephemeral|はかない 永続的な 断続的な 周期的な
discrepancy|食い違い 相関 類似点 一貫性
mitigate|軽減する 強調する 予見する 記録する
meticulous|細部まで注意深い 思い切りがよい 独創性がある 気まぐれな
prerogative|特権 前提条件 義務 先例
exacerbate|悪化させる 解消する 曖昧にする 単純化する`,
    context: `
It was freezing, so I put on a wool hat to keep my head [warm].|暖かい 清潔な 軽い 乾いた
The baby is [asleep]. Please be quiet.|眠っている お腹をすかせている 泣いている 笑っている
The cup fell and [broke] into pieces.|割れた 転がった 消えた 滑った
The train is [late] again. We are still waiting.|遅れている 混んでいる 到着した 空いている
The box is too [heavy] for me to lift.|重い 小さい 古い 浅い
The dog ran [away] from the fire.|離れて 近づいて 周りを 真上に
We missed the bus and had to walk [instead].|代わりに 急いで 一緒に ときどき
The shirt was too small, so I [exchanged] it for a larger one.|交換した 洗濯した 寄付した 修理した
The road was [narrow]. Only one car could pass at a time.|狭い 滑りやすい 暗い 曲がった
Tom [guessed] the answer without knowing it.|推測した 説明した 書き写した 訂正した
She spoke in a [whisper] so nobody else could hear.|ささやき声 叫び声 笑い声 泣き声
Our team [defeated] the champions 3–0.|打ち負かした 応援した 追いかけた 招待した
The store will [refund] the full amount to your card.|返金する 請求する 記録する 保留する
A fallen tree [blocked] both lanes.|ふさいだ 傷つけた 分けた 広げた
The hotel is [conveniently] located next to the station.|便利なことに 偶然にも 残念ながら 一時的に
The drug is [effective] against this virus in clinical tests.|効果がある 無害である 安価である 不足している
You must show ID to [enter] the restricted area.|立ち入る 調査する 封鎖する 離れる
The museum [attracts] thousands of visitors each year.|引きつける 追い返す 数える 送り出す
The witness later [withdrew] her statement, saying it was false.|撤回した 補足した 裏付けた 公表した
Staff turnover [declined] from 20% to 8%.|低下した 安定した 急上昇した 変動を繰り返した
Tests [revealed] traces of lead in the water.|明らかにした 取り除いた 増加させた 隠した
The company must [comply] with the new safety rules.|従う 異議を唱える 取って代わる 干渉する
The village was [isolated] when its only bridge collapsed.|孤立した 水没した 移転した 再建された
The chair gave a [concise] summary in just two sentences.|簡潔な 暫定的な 詳細な 曖昧な
Her diary [corroborated] the account given by the witness.|裏付けた 否定した 誇張した 歪めた
The team had to [relinquish] control to outside investors.|手放す 強化する 取り戻す 分割する
The treaty was [ratified] by parliament after a formal vote.|批准された 起草された 破棄された 延期された
The old rule became [obsolete] when the new system replaced it.|時代遅れの 強制的な 画期的な 効率的な
The two reports offer [divergent] views on the same event.|異なる 一致する 公平な 楽観的な
The memo [alluded] to the scandal without naming anyone.|暗に言及した 反論した 加担した 終止符を打った`,
    polysemy: `
Turn [right] at the light.|右に 正しく すぐに ちょうど
This bag is so [light] I can lift it with one finger.|軽い 明るい 薄い色の 弱い
My [watch] stopped at noon.|腕時計 見張り 観察 当直
She can [play] the violin.|演奏する 遊ぶ 演じる 試合をする
I [left] my keys at home.|置き忘れた 出発した 残業した 左に曲がった
Please [close] the door.|閉める 終了する 近づく 締結する
The river [bank] was covered in grass.|岸 銀行 預金 傾き
We need a [fan] to cool the room.|扇風機 愛好家 支持者 選手
They [run] a small café.|経営する 走る 流れる 立候補する
The store does not [charge] for delivery.|料金を請求する 充電する 非難する 突進する
Our plane will [land] soon.|着陸する 手に入れる 出航する 成長する
I have a [cold] and a sore throat.|風邪 寒さ 冷淡さ 冷気
The council will [issue] a permit.|発行する 議論する 解決する 取り消す
Please [book] two seats for tonight.|予約する 読む 出版する 清掃する
The charity will [raise] money for schools.|集める 育てる 持ち上げる 提起する
We cannot [afford] a new car.|買う余裕がある 提供する 修理する 見つける
She will [address] the audience at noon.|演説する 宛名を書く 対処する 住所を尋ねる
A [fine] of $50 applies to late returns.|罰金 晴天 品質 細部
The factory will [ship] orders on Friday.|発送する 発注する 建造する 入港する
Dr. Lee will [chair] the meeting this week.|議長を務める 着席する 議席を譲る 椅子を運ぶ
The medicine took [effect] within minutes.|効き目 原因 印象 所持品
Please [file] a claim within 30 days.|正式に提出する やすりで削る 順に並ぶ 廃棄する
The lawyer will [draft] the agreement.|草案を書く 徴兵する 署名する 解約する
They aim to [strike] a balance between cost and quality.|うまく取る 打つ ストを行う 消し去る
The court will [hear] the appeal in May.|審理する 耳にする 伝え聞く 聞き返す
We must [stem] the flow of misinformation.|食い止める 由来する 促進する 分類する
The committee will [screen] all applicants.|審査する 上映する 遮る 隠す
The judge may [suspend] the sentence.|執行を猶予する 吊り下げる 退学させる 短くする
She has a [sound] grasp of economics.|確かな 音の大きい 眠りが深い 聞こえる
He was [instrumental] in securing the deal.|重要な役割を果たした 器楽の 道具を製造した 機械的な`,
    synonym: `
big|large short deep thin
begin|start stop finish wait
quick|fast slow late lazy
happy|glad sad angry tired
beautiful|pretty noisy dirty dark
small|little tall wide long
gift|present message ticket promise
difficult|hard simple strange clear
near|close far high low
sick|ill well safe ready
choose|select lose follow hide
clever|smart kind funny lucky
purchase|buy sell rent lend
assist|help ask lead join
annual|yearly monthly weekly daily
rapid|swift sudden steady brief
vacant|unoccupied reserved affordable furnished
repair|fix check replace remove
sufficient|adequate excessive limited necessary
obtain|get keep send seek
accurate|precise approximate recent complete
expand|enlarge reduce replace divide
temporary|short-lived frequent permanent gradual
modify|alter preserve examine describe
ambiguous|unclear obvious complex inaccurate
scarce|rare costly valuable abundant
impede|hinder enable predict overlook
plausible|believable proven impossible unlikely
alleviate|ease cause worsen ignore
impartial|unbiased uncertain careless dishonest`,
    collocation: `
I ___ breakfast at seven.（朝食をとる）|have do put meet
Please ___ your name here.（名前を書く）|write ride tell build
Can you ___ the door?（ドアを開ける）|open begin turn start
We ___ to school on foot.（歩いて通う）|go drive swim fly
I ___ a bike to school.（自転車に乗る）|ride drive walk run
Please ___ down here.（座る）|sit set seat stay
We all ___ mistakes.（間違える）|make do take put
Can you ___ me a hand?（手を貸す）|lend borrow hold send
I need to ___ my homework.（宿題をする）|do make take play
Please ___ attention to the signs.（注意を払う）|pay spend put cost
Did you ___ the bus?（バスに乗り遅れる）|miss lose fail drop
I want to ___ a cold drink.（冷たい飲み物を買う）|buy pay cost spend
Can we ___ the deadline?（締め切りに間に合う）|meet touch arrive follow
We must ___ action now.（行動を起こす）|take do get keep
They will ___ a meeting at noon.（会議を開く）|hold do carry put
She wants to ___ for the job.（応募する）|apply request seek enter
Please ___ out this form.（記入する）|fill read sort print
They ___ in touch by email.（連絡を取り合う）|keep hold put carry
We finally ___ an agreement.（合意に達した）|reached arrived touched met
The team will ___ out a survey.（調査を実施する）|carry bring hold move
The change will ___ a threat to jobs.（脅威となる）|pose put place lay
The board must ___ responsibility.（責任を引き受ける）|assume consume resume presume
We must ___ a distinction between the two.（区別する）|draw pull paint write
The findings ___ doubt on the theory.（疑いを投げかける）|cast drop melt push
The study may ___ light on the cause.（解明の手がかりとなる）|shed pour rain leak
The plan will ___ fruit in time.（実を結ぶ）|bear wear hold lift
They hope to ___ a precedent.（前例を作る）|set sit lay stand
The decision could ___ far-reaching consequences.（重大な結果を伴う）|entail detail curtail retail
We cannot ___ sight of our goal.（目標を見失う）|lose miss drop fail
The firm may ___ substantial costs.（多額の費用を負う）|incur occur recur concur`
  };

  const depth = Object.entries(groups).flatMap(([skill, text]) =>
    text.trim().split('\n').map((line, i) => {
      const [prompt, choices] = line.split('|');
      const [key, ...others] = choices.split(' ');
      const word = prompt.match(/\[(.+?)\]/)?.[1] ?? (skill === 'collocation' ? key : prompt);
      return Object.freeze({
        id: skill + '-' + word.toLowerCase(), skill, word, prompt,
        level: Math.floor(i / 6) + 1, key, others: Object.freeze(others)
      });
    })
  );

  // Frequency bands derived with wordfreq 3.1.1 (Robyn Speer, CC BY-SA 4.0).
  // See README for selection, attribution and license. Each row is a pool
  // of five same-part-of-speech options, used at most once per session.
  const bands = [
    `
know知る see見る come来る feel感じる put置く
tell伝える believe信じる thank感謝する becomeなる remember覚えている
understand理解する ask尋ねる act行動する bring持ってくる include含む
happen起こる learn学ぶ provide提供する follow従う eat食べる
send送る complete完成させる add加える enjoy楽しむ continue続ける
listen耳を傾ける speak話す create創造する allow許す expect予期する
consider検討する agree同意する spend費やす imagine想像する protect守る
grow成長する explain説明する avoid避ける accept受け入れる appear現れる
receive受け取る realize気づく remain残る improve改善する decide決める
require必要とする prove証明する suggest提案する exist存在する reduce減らす
long長い different異なる local地元の true真実の possible可能な
red赤い green緑の brown茶色の yellow黄色い loud音の大きい
final最後の main主要な original独自の serious深刻な legal合法的な
safe安全な recent最近の female女性の extra追加の global世界的な
successful成功した commercial商業の sweet甘い mobile移動可能な sad悲しい
unique独特な honest正直な ill病気の angry怒った fake偽物の
giant巨大な capable有能な competitive競争の激しい constant絶え間ない unknown未知の
moneyお金 government政府 music音楽 order注文 car自動車
information情報 control制御 room部屋 woman女性 development発展
phone電話 college大学 process過程 board板 department部門
clubクラブ player選手 hour時間 performance演技 source出所
picture絵 review批評 attack攻撃 door扉 union組合
paper紙 sea海 sleep睡眠 officer役人 eye目
pressure圧力 speed速度 nature自然 movement動き collection収集品
contract契約 rule規則 dream夢 disease病気 advice助言
purpose目的 cell細胞 flight飛行 attempt試み speech演説
brand銘柄 scale規模 agent代理人 bagかばん trouble困難
garden庭 appleりんご conversation会話 injuryけが web網
sky空 rain雨 enemy敵 exercise運動 sugar砂糖
schedule予定 holiday休日 chain鎖 task課題 bird鳥
meat肉 breakfast朝食 dollarドル guest客 cheeseチーズ
victim被害者 error誤り rice米 client依頼人 bike自転車
proteinたんぱく質 steam蒸気 comedy喜劇 nose鼻 document文書
neighborhood近所 wheel車輪 highway幹線道路 opposition反対 selection選択`,
    `
compare比較する encourage励ます select選ぶ suffer苦しむ reveal明らかにする
participate参加する solve解決する confirm確認する marry結婚する compete競争する
discover発見する reflect反映する arrive到着する belong所属する connectつなぐ
introduce紹介する remind思い出させる settle解決する indicate示す rob奪う
contribute貢献する deny否定する extend延長する invest投資する define定義する
explore探検する investigate調査する edit編集する enable可能にする recover回復する
relaxくつろぐ rely頼る succeed成功する involve巻き込む submit提出する
overcome克服する announce発表する breathe呼吸する convince納得させる pursue追求する
forgive許す vary変化する complain不平を言う delete削除する generate生み出す
communicate伝達する demonstrate実演する depend依存する resist抵抗する adopt採用する
ridiculousばかげた curious好奇心の強い unusual珍しい decentまともな suitable適切な
residential住宅用の virtual仮想の awkwardぎこちない peaceful平和な parallel平行な
oral口頭の naval海軍の strict厳しい legitimate正当な continuous連続した
sandy砂だらけの structural構造上の indigenous先住の abstract抽象的な logical論理的な
flexible柔軟な adjacent隣接した occasional時折の eternal永遠の selfish利己的な
pettyささいな compact小型の surgical外科の magnificent壮大な civic市民の
railway鉄道 palace宮殿 arrival到着 guarantee保証 clock時計
output出力 virusウイルス deck甲板 priority優先事項 conclusion結論
stringひも fitness体力 resource資源 experiment実験 passenger乗客
currency通貨 frequency頻度 chemistry化学 contribution貢献 composition構成
trapわな rocketロケット fortune財産 shield盾 candyあめ
estimate見積もり collaboration共同作業 mechanism仕組み vessel船舶 exam試験
requirement必要条件 brickれんが destination目的地 shoe靴 wound傷
discipline規律 recipe調理法 explosion爆発 outfit服装 excess過剰
blade刃 nerve神経 carpetじゅうたん grain穀物 physician医師
notion概念 trophy優勝杯 determination決意 sheriff保安官 mathematics数学
migration移住 embassy大使館 mud泥 separation分離 colony植民地
journalism報道活動 athlete運動選手 potatoじゃがいも throne王座 hunger飢え
pine松 recommendation推薦 merchant商人 bucketバケツ graduation卒業
nest巣 detection検出 tolerance寛容さ ovenオーブン subway地下鉄
collar襟 essence本質 remainder残り convenience便利さ instructor指導員
probability確率 width幅 musician音楽家 thumb親指 disposal処分
producer生産者 taxiタクシー dealer販売業者 admiral提督 flexibility柔軟性
input入力 volunteerボランティア password暗証語 trainer訓練士 cartoon漫画`,
    `
negotiate交渉する weigh重さを量る organize組織する resign辞任する enforce施行する
punish罰する consist構成される threaten脅す occupy占める sustain維持する
educate教育する impose課す recognise認識する opt選択する unite団結する
emerge現れる interfere干渉する calculate計算する distinguish区別する regulate規制する
fulfill果たす constitute構成する incorporate取り入れる disclose開示する tolerate我慢する
entertain楽しませる obey従う absorb吸収する flee逃げる confront直面する
explode爆発する restrict制限する cooperate協力する hesitateためらう compensate補償する
conquer征服する activate作動させる merge合併する utilize利用する nodうなずく
anticipate予想する excel秀でる notify通知する renew更新する thrive繁栄する
condemn非難する perceive知覚する illustrate例示する adore崇拝する emphasize強調する
quarterly四半期ごとの acoustic音響の seasonal季節の inclusive包括的な countless無数の
viable実行可能な philosophical哲学の dull退屈な soberしらふの orthodox正統な
charitable慈善の offshore沖合の blunt鈍い terrific素晴らしい selective選択的な
messy散らかった mortal死を免れない autonomous自律的な obscure不明瞭な cardiac心臓の
homemade自家製の sympathetic同情的な spicy香辛料の効いた probableありそうな cosmic宇宙の
insufficient不十分な spatial空間の lifelong生涯にわたる linguistic言語の unfinished未完成の
speculation憶測 circusサーカス freshman新入生 referendum国民投票 bachelor独身男性
configuration配置 licence免許 tumor腫瘍 conscience良心 investor投資家
prediction予測 waist腰 elevatorエレベーター messenger使者 sensitivity感受性
rebellion反乱 towelタオル merchandise商品 sanctuary聖域 donor寄付者
leisure余暇 researcher研究者 ambition野心 liberation解放 pioneer開拓者
wool羊毛 elevation標高 literacy読み書き能力 snack軽食 biography伝記
solidarity連帯 credibility信頼性 mankind人類 backyard裏庭 hypothesis仮説
curtainカーテン instinct本能 grandson孫息子 advertisement広告 paperwork書類仕事
synthesis統合 breakthrough飛躍的進歩 fireworks花火 justification正当化 reactor原子炉
toddlerよちよち歩きの幼児 compression圧縮 electron電子 sunrise日の出 carpenter大工
hawkタカ obesity肥満 cavalry騎兵 glue接着剤 performer演者
oppression抑圧 apparatus装置 distraction気を散らすもの metabolism代謝 precedent前例
tenant借主 dinosaur恐竜 vegetation植生 diploma卒業証書 telescope望遠鏡
baggage手荷物 compass方位磁針 folder書類ばさみ devotion献身 apparel衣服
boulder巨岩 disruption混乱 prophecy予言 cinnamonシナモン pottery陶器
emission排出 haircut散髪 verification検証 contributor貢献者 onset始まり
wizard魔法使い chorus合唱 caneつえ yachtヨット mentality考え方
methodology方法論 reproduction繁殖 attribute属性 packet小包 compilation編集物`,
    `
depart出発する govern統治する stimulate刺激する wander歩き回る advertise宣伝する
assign割り当てる forbid禁じる pronounce発音する suppress抑える fetch取ってくる
refresh元気を回復させる undermine弱体化させる assemble組み立てる align整列させる criticize批判する
inspect検査する plead懇願する reconsider再考する assert主張する differentiate区別する
invade侵入する motivate動機づける commence開始する disrupt混乱させる rotate回転する
discourage思いとどまらせる intercept途中で捕らえる offend気分を害する commute通勤する disturb邪魔する
garner集める prevail勝る administer管理する indulge欲望にふける devoteささげる
evacuate避難する persist持続する redeem引き換える conceal隠す harden固める
uphold支持する descend降りる oversee監督する tighten締める despise軽蔑する
reconcile和解させる coincide一致する dine食事をする accumulate蓄積する deter抑止する
dustyほこりっぽい noisy騒がしい vibrant活気のある honorary名誉上の provisional暫定的な
formidable手ごわい unconstitutional違憲の nutritional栄養の humane人道的な vile卑劣な
cheerful陽気な muddy泥だらけの scholarly学術的な elastic弾力のある societal社会の
priceless非常に貴重な satisfactory満足のいく complementary補完的な multinational多国籍の rampantまん延する
restrictive制限の厳しい quirky一風変わった unreliable頼りにならない vascular血管の synonymous同義の
nautical航海の admirable称賛に値する terrestrial地球の audible聞き取れる greasy脂っこい
mattressマットレス freezer冷凍庫 bamboo竹 deception欺き hamlet小村
maze迷路 posture姿勢 standpoint観点 applicant応募者 comet彗星
erosion侵食 leverてこ sewer下水道 tunaマグロ attic屋根裏
practitioner実務家 blossom花 regulator規制当局 affinity親近感 freeway高速道路
internship就業体験 mosquito蚊 physiology生理学 remembrance追憶 climax最高潮
quarry採石場 weaver織工 exposition解説 impeachment弾劾 resemblance類似
vaccination予防接種 cyclist自転車に乗る人 foreman現場監督 optics光学 tuberculosis結核
cashierレジ係 deportation国外追放 jockey騎手 abdomen腹部 calculator計算機
graveyard墓地 arrogance傲慢さ comrade仲間 entitlement権利 humiliation屈辱
portrayal描写 sewage汚水 consolation慰め interpreter通訳者 peaエンドウ豆
stroll散歩 whereabouts所在 brawl乱闘 hoax作り話 residue残留物
syntax構文 anarchy無政府状態 enrichment充実 footprint足跡 tyranny圧政
bleach漂白剤 cosmos宇宙 foe敵 bribe賄賂 obedience服従
crocodileワニ fisherman漁師 horsepower馬力 slab厚板 corrosion腐食
expiration期限切れ pianistピアニスト sparrowスズメ espionage諜報活動 nobility貴族
vortex渦 detachment分離 flashlight懐中電灯 intolerance不寛容 raftいかだ
prostate前立腺 sipひと口 enhancement向上 adapter変換器 polymer高分子
diocese教区 repression抑圧 gravy肉汁ソース reviewer批評家 mitigation緩和`,
    `
enact制定する mourn悼む cultivate耕す divert方向を変える override覆す
carve彫る contemplate熟考する diagnose診断する emulate見習う conceive思いつく
insure保険をかける classify分類する evade逃れる prescribe処方する vanish消える
deceiveだます inquire問い合わせる originate発生する reunite再会させる surpass上回る
exert行使する infect感染させる contradict矛盾する ignite火をつける ponderじっくり考える
repent悔い改める inflict苦痛を与える grieve悲しむ invoke援用する characterize特徴づける
supervise監督する intimidate威圧する prioritize優先する enrich豊かにする reassure安心させる
collide衝突する eradicate根絶する imitate模倣する degrade劣化させる recite暗唱する
specialize専門とする abort中止する customize好みに合わせる evoke呼び起こす outweigh重要性で上回る
restrain抑制する complicate複雑にする hover空中に静止する revoke取り消す commend称賛する
discreet慎重な miraculous奇跡的な miscellaneous雑多な coarse粗い solemn厳粛な
obligatory義務的な skeletal骨格の obnoxious不快な futuristic未来的な transient一時的な
pertinent関連のある acidic酸性の divisive分裂を招く pancreatic膵臓の deficient不足した
temperate温暖な manifold多様な incidental付随的な unethical非倫理的な considerate思いやりのある
punishable処罰対象の congenital先天的な diffuse拡散した impulsive衝動的な precarious不安定な
visceral内臓の inflatable膨らませられる uninterrupted途切れない forceful力強い aristocratic貴族の
duet二重唱 interception傍受 pouch小袋 sanction制裁 ballad物語歌
continuum連続体 farmhouse農家の家屋 hemp麻 foreclosure担保物件の差し押さえ immortality不死
mustache口ひげ vitality活力 cohort集団 familiarity親しみ precaution予防策
barrage集中砲火 cornerstone礎石 hospice終末期ケア施設 playwright劇作家 electrode電極
imprint刻印 pilgrim巡礼者 anguish苦悩 brochure小冊子 eyebrow眉毛
lifespan寿命 roadway車道 toothpaste歯磨き粉 apron前掛け cookbook料理本
insertion挿入 modernization近代化 rarity希少性 sunflowerヒマワリ craze大流行
inquisition厳しい尋問 saliva唾液 amnesia記憶喪失 calibration較正 fang牙
infirmary医務室 maizeトウモロコシ pharmacist薬剤師 sculptor彫刻家 toadヒキガエル
precedence優先順位 spade角形のシャベル ceasefire停戦 outpatient外来患者 preparedness準備態勢
rendezvous待ち合わせ embodiment具現化 proprietor所有者 silhouette輪郭 boarイノシシ
exaggeration誇張 lobe葉状の部分 voicemail留守番電話 exporter輸出業者 ovation大喝采
regimen養生法 dune砂丘 quadrant四分円 solace慰め topography地形
beechブナ dialysis透析 raccoonアライグマ blacksmith鍛冶屋 electrician電気工
pelvis骨盤 richness豊かさ whaling捕鯨 heartland中心地 lament嘆き
troupe一座 bulge膨らみ euphoria多幸感 nozzle噴出口 tapestryつづれ織り
snag思わぬ障害 angst漠然とした不安 contraception避妊 realtor不動産業者 mahoganyマホガニー材
fleece羊毛 directorate理事会 turret小塔 batsman打者 commando特殊部隊員`,
  ];
  const breadth = bands.flatMap((block, index) =>
    block.trim().split('\n').flatMap((line, row) => {
      const pairs = line.split(' ').map(pair => pair.match(/^([a-z]+)(.+)$/u).slice(1));
      return pairs.map(([word, key], i) => Object.freeze({
        id: 'meaning-' + word, skill: 'meaning', word, prompt: word,
        level: index + 1, optionGroup: index + '-' + row, key,
        others: Object.freeze([1, 2, 3].map(offset => pairs[(i + offset) % pairs.length][1]))
      }));
    })
  );
  return Object.freeze([...depth, ...breadth]);
})();
if (typeof module !== 'undefined') module.exports = VocabBank;
