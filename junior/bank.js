// Each unit has five assessment items followed by three practice items.
// The correct option comes first in the source only.
const juniorUnits = [
  ['be動詞と一般動詞','状態を表す be と、動作を表す一般動詞を区別。主語にも注目します。',[
    'I ___ a student.|am|is|are|I に対応するのは am。',
    'My sister ___ tennis every day.|plays|play|playing|三人称単数の現在形には s を付けます。',
    'These shoes ___ new.|are|is|am|shoes は複数です。',
    'Ken and I ___ near the park.|live|lives|are live|二人が主語なので live を使います。',
    'She ___ two cats.|has|have|having|have の三人称単数形は has。',
    'This box ___ heavy.|is|are|am|主語は単数の box。',
    'My brothers ___ soccer.|like|likes|liking|複数主語では like に s は付きません。',
    'The bus ___ here every hour.|stops|stop|stopping|単数の bus が主語なので stops。']],
  ['疑問文・否定文','一般動詞には do 系を使い、be動詞は主語の前に移します。',[
    '___ you hungry?|Are|Do|Does|hungry は形容詞。You are hungry. の are を前へ。',
    '___ Tom like music?|Does|Is|Do|Tom は三人称単数。一般動詞の疑問文には Does。',
    'They ___ not know him.|do|are|does|know の否定には do not を使います。',
    'Where ___ your keys?|are|is|does|複数の keys の場所を尋ねるので are。',
    'She does not ___ coffee.|drink|drinks|drinking|does の後ろは原形です。',
    '___ your father busy?|Is|Does|Are|busy は状態を表す形容詞です。',
    'What do you ___ for lunch?|eat|eats|eating|do の後ろは原形。',
    'He ___ not speak French.|does|is|do|He の現在形の否定は does not ＋原形。']],
  ['過去形・進行形','過去を示す時の表現と、進行形の be ＋ ing を確認。',[
    'We ___ to Osaka yesterday.|went|go|gone|go の過去形は went。',
    'I am ___ dinner now.|cooking|cook|cooked|今している動作は am ＋ ing。',
    'Did you ___ the game?|see|saw|seen|Did が過去を示すので see は原形。',
    'They ___ sleeping at midnight last night.|were|was|are|過去の複数主語なので were。',
    'She ___ a letter last night.|wrote|writes|written|write の過去形は wrote。',
    'Tom was ___ a book then.|reading|read|reads|過去進行形は was ＋ ing。',
    'They ___ home late yesterday.|came|come|coming|come の過去形は came。',
    'I did not ___ breakfast.|have|had|having|did not の後ろは原形。']],
  ['比較・不定詞','二者の比較は比較級、最上位は最上級。目的は to ＋動詞で表せます。',[
    'This bag is ___ than mine.|heavier|heaviest|heavy|than があるため比較級。y を i に替えて er。',
    'I want ___ a pilot.|to be|be|been|want to be で「〜になりたい」。',
    'This is the ___ lake in Japan.|largest|larger|large than|日本の中で最大なので最上級。',
    'She went to the park ___ soccer.|to play|play|played|行った目的は to ＋原形。',
    'He is as ___ as his brother.|tall|taller|tallest|as と as の間は原級。',
    'This bike is ___ than that one.|better|best|good|good の比較級は better。',
    'We hope ___ you soon.|to see|see|saw|hope to で「〜することを望む」。',
    'This is the ___ of the three.|smallest|small|smaller than|三つの中で最小なので最上級。']],
  ['現在完了・受け身','現在完了は have ＋過去分詞、受け身は be ＋過去分詞です。',[
    'I have ___ this film twice.|seen|saw|see|経験を表す have seen。',
    'English is ___ here.|spoken|spoke|speak|話される言語なので受け身。',
    'She has lived here ___ 2020.|since|for|at|始まった時点には since。',
    'These cakes were ___ by my dad.|made|make|making|作られたので were made。',
    'He ___ just finished his homework.|has|have|are|He の現在完了には has。',
    'The bridge was ___ in 1980.|built|build|building|建てられたので was built。',
    'We have known her ___ five years.|for|since|on|期間を表す five years には for。',
    'Have you ever ___ to Canada?|been|went|be|have been to で訪問経験。']],
  ['関係代名詞・間接疑問','名詞を後ろから説明する節と、疑問詞の後ろの語順に注目します。',[
    'The boy ___ lives next door is Ben.|who|which|what|先行詞は人で、後ろの節の主語です。',
    'Do you know where ___?|he lives|does he live|he live|間接疑問は主語＋動詞の順。',
    'This is the bike ___ I bought.|that|who|what|物を指す bike を後ろから説明します。',
    'Tell me what ___.|you need|do you need|you needs|what の次は主語 you と動詞 need。',
    'The dog ___ is barking is mine.|which|whose|what|動物を指し、節の主語になる which。',
    'I know a girl ___ speaks Italian.|who|which|what|人を説明する主格の who。',
    'I wonder when ___.|she will arrive|will she arrive|does she arrive|間接疑問では she が will の前。',
    'Here is the letter ___ arrived today.|that|who|what|letter を説明する主格の that。']]
];
if (typeof module !== 'undefined') module.exports = juniorUnits;
