function formatTicketLine(numbers) {
  const sorted = [...numbers].sort((a, b) => a - b);
  return `[${sorted.join(", ")}] `;
}

export function formatPurchase(tickets) {
  const lines = [];
  lines.push(`${tickets.length}개를 구매했습니다.`);
  tickets.forEach(t => lines.push(formatTicketLine(t.getNumbers())));
  return lines.join("\n");
}