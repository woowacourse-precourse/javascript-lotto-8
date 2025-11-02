import { ERROR_MESSAGE } from '../utils/constants';
import LottoValidator from './LottoValidator';

class BonusNumberValidator {
  static assertValid(winningLotto, bonusNumber) {
    LottoValidator.assertInteger(bonusNumber);
    LottoValidator.assertRange(bonusNumber);

    if (winningLotto.contains(bonusNumber)) {
      throw new Error(ERROR_MESSAGE.BONUS_DUPLICATE);
    }
  }
}

export default BonusNumberValidator;
