export const INPUT_MESSAGE = Object.freeze({
  BUY_LOTTO: '구입금액을 입력해 주세요.\n',
  SET_WINNING_NUMS: '\n당첨 번호를 입력해 주세요.\n',
  SET_BONUS_NUM: '\n보너스 번호를 입력해 주세요.\n'
})

export const OUTPUT_MESSAGE = Object.freeze({
  BUY_LOTTO: (lottoCnt) => `\n${lottoCnt}개를 구매했습니다.`,
  CHECK_LOTTO: (lotto) => `[${lotto.join(', ')}]`,
  TOTAL_WINNING: (totalWin, gainRate) => {
    return '\n당첨 통계\n---\n' +
    `3개 일치 (5,000원) - ${totalWin[0]}개\n` +
    `4개 일치 (50,000원) - ${totalWin[1]}개\n` +
    `5개 일치 (1,500,000원) - ${totalWin[2]}개\n` +
    `5개 일치, 보너스 볼 일치 (30,000,000원) - ${totalWin[3]}개\n` +
    `6개 일치 (2,000,000,000원) - ${totalWin[4]}개\n` +
    `총 수익률은 ${gainRate}%입니다.\n`
  }
})