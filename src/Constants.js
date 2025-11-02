export const PROMPTS = Object.freeze({
  purchaseAmount: '구입금액을 입력해 주세요.\n',
  winningNumbers: '\n당첨 번호를 입력해 주세요.\n',
  bonusNumber: '\n보너스 번호를 입력해 주세요.\n',
});

export const LOTTO_SETTINGS = Object.freeze({
  pricePerTicket: 1000,
  minNumber: 1,
  maxNumber: 45,
  numberCount: 6,
});

export const ERROR_MESSAGES = Object.freeze({
  notANumber: '[ERROR] 숫자가 아닙니다.',
  notInThousands: '[ERROR] 1,000원 단위로 입력해야 합니다.',
  notPositive: '[ERROR] 0보다 큰 금액을 입력해야 합니다.',

  invalidLottoLength: `[ERROR] 로또 번호는 ${LOTTO_SETTINGS.numberCount}개여야 합니다.`,
  duplicateLottoNumbers: '[ERROR] 로또 번호는 중복될 수 없습니다.',
  invalidLottoRange: `[ERROR] 로또 번호는 ${LOTTO_SETTINGS.minNumber}부터 ${LOTTO_SETTINGS.maxNumber} 사이의 숫자여야 합니다.`,

  invalidWinningLength: `[ERROR] 당첨 번호는 ${LOTTO_SETTINGS.numberCount}개여야 합니다.`,
  invalidWinningNumber: '[ERROR] 당첨 번호는 유효한 숫자여야 합니다.',
  duplicateWinningNumbers: '[ERROR] 당첨 번호는 중복될 수 없습니다.',
  invalidWinningRange: `[ERROR] 당첨 번호는 ${LOTTO_SETTINGS.minNumber}부터 ${LOTTO_SETTINGS.maxNumber} 사이의 숫자여야 합니다.`,

  invalidBonusNumber: '[ERROR] 보너스 번호는 유효한 숫자여야 합니다.',
  invalidBonusRange: `[ERROR] 보너스 번호는 ${LOTTO_SETTINGS.minNumber}부터 ${LOTTO_SETTINGS.maxNumber} 사이의 숫자여야 합니다.`,
  duplicateBonusNumber: '[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.',
});

export const WINNING_PRIZES = Object.freeze({
  FIRST: 2_000_000_000,
  SECOND: 30_000_000,
  THIRD: 1_500_000,
  FOURTH: 50_000,
  FIFTH: 5_000,
  NONE: 0, // 꽝
});

// 등수 키 순서 (출력용)
export const RANK_KEYS = Object.freeze(['FIFTH', 'FOURTH', 'THIRD', 'SECOND', 'FIRST']);

export const STATISTICS_MESSAGES = Object.freeze({
  FIFTH: `3개 일치 (${WINNING_PRIZES.FIFTH.toLocaleString('ko-KR')}원)`,
  FOURTH: `4개 일치 (${WINNING_PRIZES.FOURTH.toLocaleString('ko-KR')}원)`,
  THIRD: `5개 일치 (${WINNING_PRIZES.THIRD.toLocaleString('ko-KR')}원)`,
  SECOND: `5개 일치, 보너스 볼 일치 (${WINNING_PRIZES.SECOND.toLocaleString('ko-KR')}원)`,
  FIRST: `6개 일치 (${WINNING_PRIZES.FIRST.toLocaleString('ko-KR')}원)`,
});
