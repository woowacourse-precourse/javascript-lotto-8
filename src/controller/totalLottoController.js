import { MissionUtils } from "@woowacourse/mission-utils";
import TotalLotto from "../model/TotalLotto.js";
import { getRank, makeLotto } from "./lottoController.js";
import { printLottos } from "../view/totalLottoView.js";
import WinningNumbers from "../model/WinningNumbers.js";

const Console = MissionUtils.Console;

/**
 * 
 * @param {TotalLotto} totalLotto 
 * @param {Number} totalNumber 
 */
export function setLottos(totalLotto, totalNumber) {
  const lottos = [];

  for (let i = 0; i<totalNumber; i++) {
    const lotto = makeLotto();
    lottos.push(lotto);
  }

  totalLotto.setLottos(lottos);
}

/**
 * 
 * @param {TotalLotto} totalLotto 
 */
export function checkLottos(totalLotto) {
  const lottos = totalLotto.getLottos();
  printLottos(lottos);
}

/**
 * 
 * @param {TotalLotto} totalLotto 
 * @param {WinningNumbers} winningNumbers 
 */
export function cmpTotalLottoWithWinningNumbers(totalLotto, winningNumbers) {
  const lottos = totalLotto.getLottos();

  lottos.forEach((lotto) => {
    const rank = getRank(lotto, winningNumbers);
    totalLotto.updateResult(rank);
  })

  return totalLotto.getResult();
}

export function getTotalWin(gameResult) {
  const totalWin = [];

  for (let i = 5; i>=0; i--) {
    totalWin.push(gameResult[i]);
  }

  return totalWin;
}

/**
 * 
 * @param {Array} totalWin 
 * @param {TotalLotto} totalLotto 
 * @returns 
 */
export function getGainRate(totalWin, totalLotto) {
  let totalGain = 0;

  totalGain += 5000 * totalWin[0];
  totalGain += 50000 * totalWin[1];
  totalGain += 1500000 * totalWin[2];
  totalGain += 30000000 * totalWin[3];
  totalGain += 2000000000 * totalWin[4];

  return totalGain/(totalLotto.getTotalNumber()*10);
}

export async function inputMoney(line) {
  while (true) {
    try {
      const money = await Console.readLineAsync(line);
      const totalLotto = new TotalLotto(Number(money));
      
      return totalLotto;
    } catch (error) {
      Console.print(error.message);
    }
  }
}
