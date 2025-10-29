import { MissionUtils } from "@woowacourse/mission-utils";

const OutputView = {
    printLottoNumbers(lottoNumbers) {
        MissionUtils.Console.print(`${lottoNumbers}개를 구매했습니다.`);
    }
}

export default OutputView;