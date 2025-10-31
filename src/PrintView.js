import { Console } from "@woowacourse/mission-utils";

class PrintView {
    static printLottoCount (lottoCount) {
        Console.print(`${lottoCount}개를 구매했습니다.`);
    }
}

export default PrintView;