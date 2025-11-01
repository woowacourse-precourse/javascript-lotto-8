import WinningNumbers from "../model/WinningNumbers.js";
import { makeLottoByInput } from "./lottoController.js";

/**
 * 
 * @param {String} winningNums 
 */
export function initWinningNumbers(winningNums) {
  const inputArr = Array.from(winningNums.split(','));
  const lotto = makeLottoByInput(inputArr);
  const winningNumbers = new WinningNumbers(lotto.getNums());

  return winningNumbers;
}

/**
 * 
 * @param {WinningNumbers} winningNumbers
 * @param {String} num 
 */
export function initBonusNumber(winningNumbers, num) {
  const bonusNum = Number.parseInt(num);
  winningNumbers.setBonusNumber(bonusNum);
}

