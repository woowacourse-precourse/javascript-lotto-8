class LottoRank {
  static #RANKS = Object.freeze([
    { label: '3개 일치', matchCount: 3, hasBonus: false, reward: 5_000 },
    { label: '4개 일치', matchCount: 4, hasBonus: false, reward: 50_000 },
    {
      label: '5개 일치',
      matchCount: 5,
      hasBonus: false,
      reward: 1_500_000,
    },
    {
      label: '5개 일치, 보너스 볼 일치',
      matchCount: 5,
      hasBonus: true,
      reward: 30_000_000,
    },
    {
      label: '6개 일치',
      matchCount: 6,
      hasBonus: false,
      reward: 2_000_000_000,
    },
  ]);

  static findRank(matchCount, hasBonus) {
    if (matchCount === 5)
      return LottoRank.#RANKS.find(
        (rank) => rank.matchCount === 5 && rank.hasBonus === hasBonus
      );

    return (
      LottoRank.#RANKS.find((rank) => rank.matchCount === matchCount) || null
    );
  }

  static createEmptySummary() {
    return this.#RANKS.map(({ label, reward }) => ({
      label,
      reward,
      count: 0,
    }));
  }
}

export default LottoRank;
