import { Console } from "@woowacourse/mission-utils";
import { catchAmountError } from "./catchAmountError.js";

class App {
  async run() {
    const inputs = await Console.readLineAsync("구입금액을 입력해 주세요.");
    catchAmountError(inputs);
  }
}

export default App;
