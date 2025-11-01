import { MissionUtils } from "@woowacourse/mission-utils";
import { INPUT_MESSAGE, OUTPUT_MESSAGE } from "./constant/message.js";
import TotalLotto from "./model/TotalLotto.js";
import { checkLottos, setLottos } from "./controller/totalLottoController.js";
import { initBonusNumber, initWinningNumbers } from "./controller/winningNumbersController.js";

class App {
  async run() {
    const Console = MissionUtils.Console;
    // 돈 입력 받고,
    const money = await Console.readLineAsync(INPUT_MESSAGE.BUY_LOTTO);
    const totalLotto = new TotalLotto(Number(money));
    
    // 해당하는 로또들 만들어서
    setLottos(totalLotto, totalLotto.getTotalNumber());
    
    // totalLottos 에 저장된 로또들 확인하고,
    checkLottos(totalLotto);
    
    // 정답 로또 입력 받고,
    const inputWinningNums = await Console.readLineAsync(INPUT_MESSAGE.SET_WINNING_NUMS);

    // 정답 로또 검증,
    const winningNumbers = initWinningNumbers(inputWinningNums);

    // 보너스 번호 입력 받고,
    const inputBonusNum = await Console.readLineAsync(INPUT_MESSAGE.SET_BONUS_NUM);
    
    // 보너스 번호 설정
    initBonusNumber(winningNumbers, inputBonusNum);

    // TODO: 결과 출력
    Console.print(OUTPUT_MESSAGE.TOTAL_WINNING(0,0));

  }
}

export default App;
