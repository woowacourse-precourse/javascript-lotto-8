import { Console } from "@woowacourse/mission-utils";

class PrintView {
    static printLottoCount = (lottoCount) => {
        Console.print(`${lottoCount}개를 구매했습니다.`);
    }

    static printLotto = (lotto) => {
        Console.print(lotto.getLottoNumbers());
    }

    static printMultipleLottos = (LottoList) => {
        for(const lotto of LottoList){
            this.printLotto(lotto);
        }
    }
}

export default PrintView;