class LottoRank {
  static FIRST = { matchCount: 6, prize: 2000000000 };
  static SECOND = { matchCount: 5, hasBonus: true, prize: 30000000 };
  static THIRD = { matchCount: 5, prize: 1500000 };
  static FOURTH = { matchCount: 4, prize: 50000 };
  static FIFTH = { matchCount: 3, prize: 5000 };

  static determineRank(matchCount, hasBonus) {
    if (matchCount === LottoRank.FIRST.matchCount) {
      return LottoRank.FIRST;
    }
    if (matchCount === LottoRank.SECOND.matchCount && hasBonus) {
      return LottoRank.SECOND;
    }
    if (matchCount === LottoRank.THIRD.matchCount) {
      return LottoRank.THIRD;
    }
    if (matchCount === LottoRank.FOURTH.matchCount) {
      return LottoRank.FOURTH;
    }
    if (matchCount === LottoRank.FIFTH.matchCount) {
      return LottoRank.FIFTH;
    }
    return null;
  }

  static getRankDescription(rank) {
    if (rank === LottoRank.FIRST) {
      return "6개 일치";
    }
    if (rank === LottoRank.SECOND) {
      return "5개 일치, 보너스 볼 일치";
    }
    if (rank === LottoRank.THIRD) {
      return "5개 일치";
    }
    if (rank === LottoRank.FOURTH) {
      return "4개 일치";
    }
    if (rank === LottoRank.FIFTH) {
      return "3개 일치";
    }
    return null;
  }

  static formatPrize(prize) {
    return prize.toLocaleString("ko-KR");
  }
}

export default LottoRank;

