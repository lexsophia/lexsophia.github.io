'use strict';
for (const panel of document.querySelectorAll('[data-quick]')) {
  if (panel.dataset.quick==='dates') {
    const input=document.getElementById('value');
    panel.querySelectorAll('button').forEach((button,index)=>{
      button.onclick=()=>{
        const now=new Date();
        now.setDate(now.getDate()+index-1);
        input.value=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
        input.dispatchEvent(new Event('input',{bubbles:true}));
      };
    });
    continue;
  }
  const inputs=[...panel.querySelectorAll('input')];
  const output=panel.querySelector('output');
  const valid=()=>inputs.every(input=>input.validity.valid);
  function result() {
    const [a,b]=inputs.map(input=>input.valueAsNumber);
    if (panel.dataset.quick==='raw') {
      if (!valid()) return '正解数はそれぞれ0〜100の整数で入力してください。';
      const model=window.LexSophiaToeicRaw;
      const current=model.estimateFromRaw(a,b).total;
      const {gap,minQuestions,maxQuestions}=model.neededQuestionsForTarget(a,b,600);
      const count=minQuestions===maxQuestions?minQuestions:minQuestions+'〜'+maxQuestions;
      return '推定'+current+'点。'+(gap?'600点まであと'+gap+'点。正解をあと'+count+'問増やすのが目安です。':'600点の目安に到達しています。');
    }
    if (inputs[0].value === '' && !inputs[0].validity.badInput) return '合計点を入力すると、CEFRの目安が表示されます。';
    if (!valid()) return '80〜400点の整数を入力してください。';
    const levels=[[80,'A2未満'],[135,'A2'],[225,'B1'],[309,'B2'],[375,'C1']];
    const i=levels.findIndex(([min])=>min>a);
    if (i===-1) return a+'点はC1の目安です。';
    return a+'点は'+levels[i-1][1]+'。'+levels[i][1]+'の目安まであと'+(levels[i][0]-a)+'点です。';
  }
  panel.oninput=()=>{output.textContent=result();};
  panel.oninput();
}
