import { Console } from "@woowacourse/mission-utils";
import { PRIZE } from "./data.js";

class PrintView {
    static printLottoCount = (lottoCount) => {
        Console.print(`${lottoCount}개를 구매했습니다.`);
    }

    static printLotto = (lotto) => {
        Console.print(`[${lotto.getLottoNumbers().join(', ')}]`);
    }

    static printMultipleLottos = (LottoList) => {
        for(const lotto of LottoList){
            this.printLotto(lotto);
        }
    }

    static printLottoStatistics = (statistics, profitRate) => {
        Console.print(`
당첨 통계
---
3개 일치 (${PRIZE.FIFTH.toLocaleString()}원) - ${statistics.fifth}개
4개 일치 (${PRIZE.FOURTH.toLocaleString()}원) - ${statistics.fourth}개
5개 일치 (${PRIZE.THIRD.toLocaleString()}원) - ${statistics.third}개
5개 일치, 보너스 볼 일치 (${PRIZE.SECOND.toLocaleString()}원) - ${statistics.second}개
6개 일치 (${PRIZE.FIRST.toLocaleString()}원) - ${statistics.first}개
총 수익률은 ${profitRate}%입니다.
`)
    }

    static printError(errorMessage){
        Console.print(errorMessage);
    }
}

export default PrintView;