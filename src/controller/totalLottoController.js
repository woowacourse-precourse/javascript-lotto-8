import { MissionUtils } from "@woowacourse/mission-utils";
import TotalLotto from "../model/TotalLotto.js";
import { getRank, makeLotto } from "./lottoController.js";
import { printLottos } from "../view/totalLottoView.js";
import WinningNumbers from "../model/WinningNumbers.js";
import { PRICE } from "../constant/constantValue.js";

const Console = MissionUtils.Console;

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

export function getGainRate(totalWin, totalLotto) {
  let totalGain = 0;

  for (let i = 0; i<5; i++) {
    totalGain += PRICE[i] * totalWin[i];
  }

  const originRate = totalGain/(totalLotto.getTotalNumber()*10);

  if ((originRate * 10) % 1 != 0) return originRate.toFixed(2);
  return originRate;
}

export async function inputMoney(line) {
  while (true) {
    try {
      const money = await Console.readLineAsync(line);
      const totalLotto = new TotalLotto(Number.parseInt(money));
      
      return totalLotto;
    } catch (error) {
      Console.print(error.message);
    }
  }
}
