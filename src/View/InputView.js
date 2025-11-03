import { MissionUtils } from '@woowacourse/mission-utils';
import Validator from '../utils/Validator.js'; // 경로 및 이름 수정

const InputView = {
  async readPurchaseAmount() {
    const PURCHASE_AMOUNT = await MissionUtils.Console.readLineAsync(
      '구입금액을 입력해 주세요.\n'
    );
    return PURCHASE_AMOUNT;
  },

  async readLottoNumbers() {
    const LOTTO_NUMBERS_INPUT = await MissionUtils.Console.readLineAsync(
      '\n당첨 번호를 입력해 주세요.\n'
    );
    const numbers = LOTTO_NUMBERS_INPUT.split(',').map(Number);
    
    if (numbers.some(isNaN)) {
      throw new Error('[ERROR] 로또 번호는 숫자여야 합니다.');
    }
    return numbers;
  },

  async readBonusNumber() {
    const BONUS_NUMBER_INPUT = await MissionUtils.Console.readLineAsync(
      '\n보너스 번호를 입력해 주세요.\n'
    );
    const bonusNumber = Number(BONUS_NUMBER_INPUT);

    if (isNaN(bonusNumber)) {
      throw new Error('[ERROR] 보너스 번호는 숫자여야 합니다.');
    }
    return bonusNumber;
  },
};

export default InputView;