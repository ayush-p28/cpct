import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {clean,buildExam,score} from '../js/quiz.js';
const read=f=>JSON.parse(readFileSync(new URL('../data/'+f,import.meta.url)));
const cfg=read('categories.json'), demo=read('demo.json').questions;
assert.equal(clean(demo).length,demo.length);
for(const f of [...cfg.categories.map(c=>c.file),cfg.exam.file]){
  const q=read(f).questions, bad=q.length-clean(q).length;
  assert.equal(bad,0,`${f}: ${bad} invalid or duplicate question(s)`);
}
const paper=buildExam([],demo,197);
assert.equal(new Set(paper.map(q=>q.id)).size,197);
const r=score(paper,{'pad-1':0,'pad-2':0});
assert.deepEqual([r.correct,r.incorrect,r.unanswered,r.score],[1,1,195,1]);
console.log('All tests passed');
