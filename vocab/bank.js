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

  return Object.freeze(Object.entries(groups).flatMap(([skill, text]) =>
    text.trim().split('\n').map((line, i) => {
      const [prompt, choices] = line.split('|');
      const [key, ...others] = choices.split(' ');
      const word = prompt.match(/\[(.+?)\]/)?.[1] ?? (skill === 'collocation' ? key : prompt);
      return Object.freeze({
        id: skill + '-' + word.toLowerCase(), skill, word, prompt,
        level: Math.floor(i / 6) + 1, key, others: Object.freeze(others)
      });
    })
  ));
})();
if (typeof module !== 'undefined') module.exports = VocabBank;
