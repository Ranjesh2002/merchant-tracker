export function calculateScore(payments, now = new Date()) {
  const today = new Date(now.toISOString().slice(0, 10));
  const counted = payments.filter((p) => p.paidDate || p.dueDate < today);
  const onTime = counted.filter((p) => p.paidDate && p.paidDate <= p.dueDate);
  return {
    score: counted.length ? Math.round((onTime.length / counted.length) * 100) : null,
    onTime: onTime.length,
    counted: counted.length,
  };
}
