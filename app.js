const github = 'https://github.com/Akira-suka/';
const demos = github + 'project-demos/tree/main/';
const projects = {
  acmhub: ['ACMHub','训练统计','同一道题上周和本周都通过了。如果上周的提交被重判，本周的新增解题数会怎样变化？',
    '双人项目 · Python / Django / SQLite','负责数据库与模块设计，制定跨平台解题统计规则，处理成员资料并发编辑时的权限复核与表单冲突。','先取最早的有效提交','先按平台和题目对每位队员的全部有效通过记录分组，再筛选本周。若先筛本周，就会把上周已通过的题目也算进去。',github+'ACMHub-Public','查看公开源码'],
  clawstation: ['ClawStation','人工审批','让 Agent 暂停在发布之前。试着批准或拒绝，再重新打开会话，观察审批卡片和执行记录。','团队项目 · React / FastAPI / SQLAlchemy','参与聊天与 Agent 运行时联调，开发审批卡片、记录视图并扩展会话详情接口，补充前后端恢复测试。','恢复当前任务与历史记录','会话详情分别提供当前任务和最近的审批记录。模拟重开会话时丢弃页面状态，从序列化的详情重建界面。周报只是演示场景。',demos+'clawstation','查看审批示例代码'],
  'qq-assistant': ['QQ AI 助手','每日选题','给集训群挑选一道训练题。连续选择几次，观察历史推送如何影响候选题目和平台顺序。','插件开发 · Node.js / OneBot / MCP','基于已有消息框架开发答疑插件，结合关键词和本地 BGE 向量检索记忆，将历史题筛选封装为 MCP 工具。','同一道题可能有多个编号','先按难度筛选，再用题号和去掉难度后缀的题名去重，优先选择上次未使用的平台。示例省略真实题库、模型推理和消息发送。',demos+'qq-assistant','查看选题与检索示例'],
  'una-corda': ['Una Corda','MIDI 卷帘','拖动时间窗口。金色的长音虽然起点在画面之外，但仍然需要绘制。','桌面应用 · Python / C++ / MIDI','开发钢琴录制和编辑界面，处理音符、踏板可视化及回放，并优化长曲目的可视区绘制。','用前缀最大值保留长音','按开始时间排序，维护结束时间的前缀最大值。两次二分找出候选区间，再过滤已结束的音符。下方滑块只改变观察窗口。',github+'Una-Corda-Studio','查看公开源码']
};
const $ = id => document.getElementById(id);
const link = id => '?project=' + id;
const selected = new URLSearchParams(location.search).get('project');
const current = Object.hasOwn(projects,selected) ? selected : 'acmhub';
const [name,subtitle,lead,role,work,title,detail,url,label] = projects[current];
document.title = name + ' · Akira 项目演示';
document.querySelector('nav').innerHTML = Object.entries(projects).map(([id,p]) =>
  '<a ' + (id===current?'aria-current="page" ':'') + 'href="'+ link(id) +'">'+p[0]+'</a>').join('');
$('project').innerHTML = '<h1>'+name+'<small>'+subtitle+'</small></h1><p>'+lead+'</p>';
$('notes').innerHTML = '<div><h3>项目分工</h3><small>'+role+'</small><p>'+work+'</p><a href="'+url+'" target="_blank" rel="noopener">'+label+'</a></div><div><h3>'+title+'</h3><p>'+detail+'</p></div>';
function render(caption,a,b,focus) {
  $('lab').innerHTML = '<div class="stripe"><b>'+caption+'</b><span>模拟数据 · 交互演示</span></div><div class="grid"><div>'+a+'</div><div>'+b+'</div></div>';
  if(focus && $(focus)) $(focus).focus({preventScroll:true});
}
function table(head,body) {
  return '<div class="table"><table><thead><tr>'+head.map(t=>'<th>'+t+'</th>').join('')+'</tr></thead><tbody>'+body.map(([mark,...cells])=>'<tr class="'+(mark?'mark':'')+'">'+cells.map(t=>'<td>'+t+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function button(id,text,primary=false,disabled=false) {
  return '<button type="button" id="'+id+'" class="'+(primary?'primary':'')+'" '+(disabled?'disabled':'')+'>'+text+'</button>';
}
function acm(flag=false) {
  const rows = [[-1,'CF','A',!flag],[0,'CF','A',true],[1,'ABC','B',true],[1,'CF','C',true],[2,'CF','C',true],[3,'ABC','D',true],[4,'CF','E',true],[4,'ABC','F',true]];
  const subs=rows.map(([time,platform,problem,accepted])=>({time,platform,problem,accepted}));
  const first=Examples.weekly(subs,0,7);
  const days=['周一','周二','周三','周四','周五','周六','周日'];
  const bars=days.map((d,i)=>{
    const n=first.filter(x=>x.time===i).length;
    return '<div class="bar '+(i===0?'today':'')+'" style="height:'+(n*48+2)+'px"><strong>'+n+'</strong><small>'+d+'</small></div>';
  }).join('');
  render('ACMHub　/　个人周报',
    '<div class="row"><h2>本周新增解题</h2><span class="tag">'+(flag?'已重判':'初始结果')+'</span></div><div class="big" aria-live="polite">'+first.length+' <small>题</small></div><div class="chart">'+bars+'</div><div class="actions">'+button('judge',flag?'撤销重判':'将上周的 A 题改判为 WA',true)+'</div><p class="hint">'+(flag?'周一的 A 题成为最早有效通过记录，本周新增 1 题。':'上周已通过 A 题，本周再次通过不会重复计数。')+'</p>',
    '<div class="row"><h2>提交明细</h2><small>同一位队员</small></div>'+table(['时间','平台 / 题目','判定','计入本周'],subs.map(r=>[r.problem==='A',days[r.time]||'上周日',r.platform+' · '+r.problem,r.accepted?'AC':'<span class="tag bad">WA</span>',first.includes(r)?'+1':'—'])),flag?'judge':null);
  $('judge').onclick=()=>{acm(!flag);$('judge').focus({preventScroll:true})};
}
let task=Approval.create();
function claw(reopened=false,focus) {
  const view=Approval.restore(JSON.parse(Approval.snapshot(task)));
  const open=!!view.pending, approved=task.state==='completed';
  const state=open?'待审批':approved?'已通过':'已拒绝';
  render('ClawStation　/　会话工作区',
    '<div class="row"><h2>发布训练周报</h2><span class="tag '+(open?'warn':approved?'':'bad')+'" aria-live="polite">'+state+'</span></div>'+
    '<div class="board"><small>操作预览</small><h2>集训队 · 本周训练摘要</h2><p>内容　解题数及平台分布<br>范围　演示组内可见<br>版本　草稿 v2</p></div>'+
    (open?'<div class="actions">'+button('yes','批准发布',true)+button('no','拒绝')+'</div>':'<p class="hint">'+(approved?'已记录模拟发布结果，没有发送数据。':'任务已停止，草稿未发布。')+'</p>'),
    '<div class="row"><h2>执行过程</h2><small>'+(reopened?'已从会话详情恢复':'当前会话')+'</small></div><ol class="timeline">'+view.history.map(x=>'<li>'+x+'</li>').join('')+'</ol><div class="actions">'+button('reloadTask','重新打开会话')+button('reset','重置')+'</div>',focus);
  if(open) for (const key of ['yes','no']) $(key).onclick=()=>{task=Approval.decide(task,view.pending.revision,key==='yes');claw(false,'reloadTask')};
  $('reloadTask').onclick=()=>claw(true,'reloadTask');
  $('reset').onclick=()=>{task=Approval.create();claw(false,'yes')};
}
let historyRows=[];
function qq(focus) {
  const {rows,next}=Training.inspect(historyRows);
  render('QQ AI 助手　/　集训群',
    '<div class="row"><h2>下一道题</h2><small>难度 1400–1600</small></div><div class="board" aria-live="polite">'+
    (next?'<span class="tag">'+next.platform+' · '+next.rating+'</span><h2 style="font-size:1.65rem;margin-top:10px">'+next.title+'</h2><p>'+next.tag+'　·　'+next.id+'</p>':'<h2>暂无符合条件的新题</h2><p>本轮结束，保留去重条件。</p>')+'</div><div class="actions">'+button('pick','记录并选下一题',true,!next)+button('reset','清空历史')+'</div><p class="hint">已选 '+historyRows.length+' 题　'+historyRows.map(h=>h.title).join('、')+'</p>',
    '<h2>候选题目</h2>'+table(['题目','平台','难度','筛选结果'],rows.map(p=>[p===next,p.title,p.platform,p.rating,p.reason||(p===next?'本次推荐':'候选')]))+'<p class="hint">CF 和 ABC 分别代表 Codeforces 与 AtCoder Beginner Contest，题目均为虚构。</p>',focus);
  $('pick').onclick=()=>{if(next)historyRows.push(next);qq(Training.inspect(historyRows).next?'pick':'reset')};
  $('reset').onclick=()=>{historyRows=[];qq('pick')};
}
function piano(){
  const notes=Array.from({length:48},(_,i)=>({start:i/4,end:i/4+0.2+(i%4)*0.12,pitch:[3,7,10,12,5,8,11,13][i%8]}));
  notes.push({start:0,end:6,pitch:1},{start:2,end:9,pitch:2},{start:7,end:11.5,pitch:6});
  const visible=Examples.noteIndex(notes);
  render('Una Corda　/　音符编辑器',
    '<div class="row"><h2>钢琴卷帘</h2><small id="range"></small></div><div class="roll" id="roll" aria-hidden="true"></div><input id="slider" aria-label="窗口起点（秒）" type="range" min="0" max="8" value="3" step="0.125"><div class="legend"><span>拖动时间窗口</span><i>金色 · 跨越左边界</i></div>',
    '<h2>查找结果</h2><div class="board" id="counts" aria-live="polite"></div><p class="hint">如果只看起点落在窗口内的音符，金色长音就会消失。示例采用闭区间，恰好触碰窗口边缘的音符也参与计数。</p>');
  function draw(){
    const left=Number($('slider').value),right=left+4,active=visible(left,right);
    const held=active.filter(n=>n.start<left).length;
    $('range').textContent=left+' – '+right+' s';
    $('roll').innerHTML=active.map(n=>'<div class="note '+(n.start<left?'hold':'')+'" style="bottom:'+(12*n.pitch)+'px;left:'+((n.start-left)*25)+'%;width:'+((n.end-n.start)*25)+'%"></div>').join('');
    $('counts').innerHTML='<small>与窗口相交的音符</small><div class="big">'+active.length+' <small>/ '+notes.length+'</small></div><p>起点在窗口内　'+(active.length-held)+' 个<br>跨越左边界　'+held+' 个</p>';
  }
  $('slider').oninput=draw;draw();
}
({acmhub:acm,clawstation:claw,'qq-assistant':qq,'una-corda':piano})[current]();
