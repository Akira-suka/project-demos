// Isolated model for a session detail response. No external side effects.
const Approval = (() => {
  function create() {
    return {id: 'demo', revision: 1, state: 'pending', events: ['读取示例训练记录','生成周报草稿','等待人工确认']};
  }

  function decide(task, revision, approve) {
    if (task.revision !== revision || task.state !== 'pending') {
      throw new Error('任务状态已更新，请重新读取');
    }
    return {...task, revision: task.revision + 1, state: approve ? 'completed' : 'rejected',
      events: [...task.events, ...(approve ? ['审批通过','已生成模拟发布记录'] : ['审批被拒绝','任务已停止'])]};
  }

  function restore(detail) {
    const current = detail.currentRun;
    const last = detail.latestApproval;
    return {
      pending: current?.state === 'pending' ? current : null,
      history: last?.events.slice() ?? []
    };
  }
  function snapshot(task) {
    return JSON.stringify({currentRun: task.state === 'pending' ? task : null, latestApproval: task});
  }
  return {create, decide, restore, snapshot};
})();
if (typeof module !== 'undefined') module.exports = Approval;
