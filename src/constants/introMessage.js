const INTRO_MESSAGE = {
  EMPTY_LINE: "\n",
  INPUT_AMOUNT: "구입금액을 입력해주세요.\n",
  ISSUE_COUNT: (count) => `${count}개를 구매했습니다.`,
  INPUT_WINNING_NUMBERS: "당첨 번호를 입력해주세요.\n",
  INPUT_BONUS_NUMBER: "보너스 번호를 입력해주세요.\n",
  WINNING_TITLE: "당첨 통계\n---",
  RANK_FIFTH: (count) => `3개 일치 (5,000원) - ${count}개`,
  RANK_FOURTH: (count) => `4개 일치 (50,000원) - ${count}개`,
  RANK_THIRD: (count) => `5개 일치 (1,500,000원) - ${count}개`,
  RANK_SECOND: (count) =>
    `5개 일치, 보너스 볼 일치 (30,000,000원) - ${count}개`,
  RANK_FIRST: (count) => `6개 일치 (2,000,000,000원) - ${count}개`,
  RETURN_ON_INVESTMENT: (rate) => `총 수익률은 ${rate}%입니다.`,
};

export default INTRO_MESSAGE;
