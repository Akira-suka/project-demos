const Examples = (() => {
  // Dates are local wall-clock values in one timezone, Monday starts a new week.
  function weekly(rows, start, end) {
    const first = new Map();
    for (const row of rows) {
      if (!row.accepted || row.time >= end) continue;
      const key = JSON.stringify([row.platform, row.problem]);
      if (!first.has(key) || first.get(key).time > row.time) first.set(key, row);
    }
    return Array.from(first.values()).filter(r => r.time >= start);
  }
  function bound(a, key, upper) {
    let lo = 0, hi = a.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (a[mid] < key || (upper && a[mid] === key)) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }
  function noteIndex(notes) {
    const sorted = [...notes].sort((a,b) => a.start - b.start);
    const starts = sorted.map(n => n.start);
    let maxEnd = -Infinity;
    const ends = sorted.map(n => maxEnd = Math.max(n.end, maxEnd));
    return (left, right) => sorted.slice(bound(ends,left,false), bound(starts,right,true))
      .filter(n => n.end >= left);
  }
  return {weekly,noteIndex};
})();
if (typeof module !== 'undefined') module.exports = Examples;
