import { MissionUtils } from "@woowacourse/mission-utils";
import { INPUT_MESSAGE, OUTPUT_MESSAGE } from "./constant/message.js";
import TotalLotto from "./model/TotalLotto.js";
import { checkLottos, cmpTotalLottoWithWinningNumbers, getGainRate, getTotalWin, setLottos } from "./controller/totalLottoController.js";
import { initBonusNumber, initWinningNumbers } from "./controller/winningNumbersController.js";

const Console = MissionUtils.Console;

class App {
  async run() {
    // 돈 입력만큼 로또 만들기
    const money = await Console.readLineAsync(INPUT_MESSAGE.BUY_LOTTO);
    const totalLotto = new TotalLotto(Number(money));
    setLottos(totalLotto, totalLotto.getTotalNumber());

    // 만든 로또들 모두 출력
    checkLottos(totalLotto);

    // 정답 번호 설정
    const inputWinningNums = await Console.readLineAsync(INPUT_MESSAGE.SET_WINNING_NUMS);
    const winningNumbers = initWinningNumbers(inputWinningNums);
    
    // 보너스 번호 설정
    const inputBonusNum = await Console.readLineAsync(INPUT_MESSAGE.SET_BONUS_NUM);
    initBonusNumber(winningNumbers, inputBonusNum);

    // 결과 생성
    const gameResult = cmpTotalLottoWithWinningNumbers(totalLotto, winningNumbers);
    const totalWin = getTotalWin(gameResult);
    const gainRate = getGainRate(totalWin, totalLotto);

    // 결과 출력
    Console.print(OUTPUT_MESSAGE.TOTAL_WINNING(totalWin, gainRate));
  }
}

export default App;
