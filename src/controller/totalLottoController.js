import TotalLotto from "../model/TotalLotto.js";
import { makeLotto } from "./lottoController.js";
import { printLottos } from "../view/totalLottoView.js";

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