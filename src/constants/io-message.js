export const IO_MESSAGES = {
  PROMPT_PURCHASE_AMOUNT: "구입 금액을 입력해 주세요.\n",
  PROMPT_WINNING_NUMBERS: "\n당첨 번호를 입력해 주세요.\n",
  PROMPT_BONUS_NUMBER: "\n보너스 번호를 입력해 주세요.\n",
  DELIMITER_WINNING_NUMBERS: ",",
  LABEL_PURCHASE_COUNT: "개를 구매했습니다.\n",
  LABEL_WINNING_STATISTICS: "\n당첨 통계\n---",
  TEXT_MATCH: (matchCount, bonusMatch, count, amount) =>
    `${matchCount}개 일치${
      bonusMatch ? ", 보너스 볼 일치" : ""
    } (${amount}원) - ${count}개`,
  TEXT_TOTAL_RETURN: (rate) => `총 수익률은 ${rate}%입니다.`,
};
