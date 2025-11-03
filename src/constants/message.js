export const MESSAGE = Object.freeze({
  INPUT_PURCHASE_AMOUNT: '구입금액을 입력해 주세요.\n',
  INPUT_WINNING_NUMBERS: '당첨 번호를 입력해 주세요.\n',
  INPUT_BONUS_NUMBER: '보너스 번호를 입력해 주세요.\n',

  RESULT_TITLE: '당첨 통계\n\n---',
  RESULT_PROFIT: (rate) => `총 수익률은 ${rate}%입니다.`,
  PURCHASE_RESULT: (count) => `${count}개를 구매했습니다.`,
});

export default MESSAGE;
