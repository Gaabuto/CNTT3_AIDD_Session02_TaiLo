const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
];
function markDone(list, id) {
  return list.map(t => (t.id === id ? { ...t, done: true } : t));
}
function addTask(list, title, due) {
  if (typeof title !== 'string' || title.trim().length === 0) {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }

  const trimmedTitle = title.trim();
  if (trimmedTitle.length > 60) {
    throw new Error('Tiêu đề tối đa 60 ký tự');
  }

  const validDue = due === null || (
    typeof due === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(due) &&
    (() => {
      const [year, month, day] = due.split('-').map(Number);
      if (year < 1 || month < 1 || month > 12) {
        return false;
      }

      const leapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
      const daysInMonth = [31, leapYear ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
      return day >= 1 && day <= daysInMonth[month - 1];
    })()
  );
  if (!validDue) {
    throw new Error('Hạn phải là null hoặc ngày có thật dạng YYYY-MM-DD');
  }

  const largestId = list.reduce((largest, task) => {
    const match = /^T(\d+)$/.exec(task.id);
    return match ? Math.max(largest, Number(match[1])) : largest;
  }, 0);
  const task = { id: 'T' + (largestId + 1), title: trimmedTitle, due: due, done: false };
  return list.concat(task);
}
module.exports = { tasks, markDone, addTask };
