// Pure quiz logic (no DOM), so it can be tested in Node.
const four=a=>Array.isArray(a)&&a.length===4&&a.every(x=>String(x).trim());
export const valid=q=>!!(q&&q.id&&q.question?.en&&q.question?.hi&&four(q.options?.en)&&four(q.options?.hi)&&[0,1,2,3].includes(q.answer));
export function clean(list=[]){const seen=new Set();return list.filter(q=>valid(q)&&!seen.has(q.id)&&seen.add(q.id))}
export function buildExam(real,demo,total){
  const out=real.slice(0,total);
  for(let i=out.length;i<total;i++)out.push({...demo[i%demo.length],id:'pad-'+(i+1)});
  return out;
}
export function score(list,answers,{marks=1,negative=0}={}){
  let correct=0,incorrect=0;
  for(const q of list){const a=answers[q.id];if(a==null)continue;a===q.answer?correct++:incorrect++}
  return {correct,incorrect,unanswered:list.length-correct-incorrect,score:correct*marks-incorrect*negative,max:list.length*marks};
}
