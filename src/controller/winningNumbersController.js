import WinningNumbers from "../model/WinningNumbers.js";
import { makeLottoByInput } from "./lottoController.js";
import { MissionUtils } from "@woowacourse/mission-utils";

const Console = MissionUtils.Console;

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

export async function inputWinningNums(line) {

  while (true) {
    try {
      const inputWinningNums = await Console.readLineAsync(line);
      const winningNumbers = initWinningNumbers(inputWinningNums);

      return winningNumbers;
    } catch (error) {
      Console.print(error.message);
    }
  }
}

export async function inputBonusNum(winningNumbers, line) {

  while (true) {
    try {
      const inputNum = await Console.readLineAsync(line);
      initBonusNumber(winningNumbers, inputNum);
      return;
    } catch (error) {
      Console.print(error.message);
    }
  }
}