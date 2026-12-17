// Synthetic catalogue. Only this fixture participates in the demo.
const Training = (() => {
  const pool = [
    {id:'cf:12A', platform:'CF', title:'海岸灯塔', rating:1500, tag:'二分'},
    {id:'abc:34D', platform:'ABC', title:'雨后街道', rating:1400, tag:'最短路'},
    {id:'cf:17C1', platform:'CF', title:'环形车站 (easy)', rating:1500, tag:'前缀和'},
    {id:'cf:17C2', platform:'CF', title:'环形车站 (hard)', rating:1600, tag:'前缀和'},
    {id:'abc:19E', platform:'ABC', title:'远星', rating:1900, tag:'构造'},
    {id:'abc:07D', platform:'ABC', title:'信号路径', rating:1500, tag:'树形 DP'}
  ];
  const titleKey = t => t.platform + '/' + t.title.normalize('NFKC').toLowerCase()
    .replace(/\s*\((easy|hard)\)$/,'').trim();
  function inspect(history) {
    const recent = history.at(-1)?.platform;
    const rows = pool.map(p => {
      let reason = '';
      if (p.rating < 1400 || p.rating > 1600) reason = '超出难度';
      else if (history.some(h => h.id === p.id)) reason = '已选过';
      else if (history.some(h => titleKey(h) === titleKey(p))) reason = '同题变体';
      return {...p, reason};
    });
    const available = rows.filter(row => !row.reason);
    const next = available.find(row => row.platform !== recent) || available[0] || null;
    return {rows, next};
  }

  // Recheck the current authorized records after an asynchronous lookup.
  async function lookup(read, rank) {
    const rows = read().map(r => ({...r}));
    const keys = await rank(rows);
    const latest = read();
    return keys.flatMap(id => {
      const old = rows.find(r => r.id === id);
      const current = latest.find(r => r.id === id);
      return current && old && current.text === old.text && current.scope === old.scope
        ? [{...current}] : [];
    });
  }
  return {pool,inspect,lookup};
})();
if (typeof module !== 'undefined') module.exports = Training;
