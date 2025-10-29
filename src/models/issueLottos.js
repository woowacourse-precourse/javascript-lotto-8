import { Random } from '@woowacourse/mission-utils';
import Lotto from '../Lotto.js';
import { validatePurchaseAmount } from '../utils/validators.js';
import LOTTO_CONFIG from '../constants/lottoConfig.js';

function issueLotto() {
  const numbers = Random.pickUniqueNumbersInRange(
    LOTTO_CONFIG.MIN_LOTTO_NUMBER,
    LOTTO_CONFIG.MAX_LOTTO_NUMBER,
    LOTTO_CONFIG.LOTTO_NUMBERS_LENGTH
  ).sort((a, b) => a - b);
  return new Lotto(numbers);
}

function issueLottos(purchaseAmount) {
  validatePurchaseAmount(Number(purchaseAmount));
  const issuedLottos = [];
  const issuesNumbers = purchaseAmount / LOTTO_CONFIG.PER_LOTTO_PRICE;
  for (let _ = 0; _ < issuesNumbers; _ += 1) {
    issuedLottos.push(issueLotto());
  }
  return issuedLottos;
}

export default issueLottos;
