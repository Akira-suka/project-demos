const test = require('node:test');
const assert = require('node:assert/strict');
const {create, decide, restore, snapshot} = require('./clawstation/approval');
const {inspect, lookup, pool} = require('./qq-assistant/selection');
const {weekly, noteIndex} = require('./examples');
test('restore a pending approval without browser cache', () => {
  assert.deepEqual(restore(JSON.parse(snapshot(create()))).pending, create());
});
for (const answer of [false,true]) {
  test('round trip: ' + (answer ? 'approved' : 'rejected'), () => {
    const end = decide(create(),1,answer);
    const view = restore(JSON.parse(snapshot(end)));
    assert.equal(view.pending,null);
    assert.equal(end.state, answer ? 'completed':'rejected');
    assert.deepEqual(view.history,end.events);
    assert.throws(() => decide(end,1,!answer));
  });
}
test('a stale revision cannot approve a pending task', () => assert.throws(() => decide(create(),0,true)));
test('alternate sources, deduplicate families, stop at exhaustion', () => {
  const history = [];
  while (inspect(history).next && history.length < 10) history.push(inspect(history).next);
  assert.deepEqual(history.map(p=>p.id),['cf:12A','abc:34D','cf:17C1','abc:07D']);
  assert.equal(inspect(history).next,null);
  assert.equal(inspect([pool[3]]).rows[2].reason,'同题变体');
});
test('drop deleted, edited and out-of-scope records after ranking', async () => {
  let rows = [1,2,3,4].map(id => ({id,scope:'A',text:'demo'}));
  const result = await lookup(() => rows, async original => {
    rows.pop(); rows[1].text='edited'; rows[2].scope='B';
    return original.map(r=>r.id);
  });
  assert.deepEqual(result.map(r=>r.id),[1]);
});
test('weekly first accepted submission, rejudge, platform and date boundaries', () => {
  const rows = [[-1,'CF'],[0,'CF'],[0,'ABC'],[7,'CF']].map(([time,platform],i)=>({platform, time,problem:i===3?'B':'A',accepted:true}));
  assert.equal(weekly(rows,0,7).length,1);
  rows[0].accepted = false;
  assert.equal(weekly(rows,0,7).length,2);
});
test('visible notes match a full scan, including sustained notes at both edges', () => {
  const notes = Array.from({length:90},(_,i)=>({start:i/3, end:i/3+(i%7===0?9:0.25)}));
  const visible = noteIndex(notes);
  for(let i=0; i<=120; i++) {
    const left=i/4;
    assert.deepEqual(visible(left,left+2),notes.filter(n=>n.start<=left+2 && n.end>=left));
  }
});
