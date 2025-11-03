export function formatStatistics(stats) {
  const { counts } = stats;
  const lines = [];
  lines.push("");
  lines.push("당첨 통계");
  lines.push("---");
  lines.push(`3개 일치 (5,000원) - ${counts.result5}개`);
  lines.push(`4개 일치 (50,000원) - ${counts.result4}개`);
  lines.push(`5개 일치 (1,500,000원) - ${counts.result3}개`);
  lines.push(`5개 일치, 보너스 볼 일치 (30,000,000원) - ${counts.result2}개`);
  lines.push(`6개 일치 (2,000,000,000원) - ${counts.result1}개`);
  return lines.join("\n");
}