import { MissionUtils } from "@woowacourse/mission-utils";
import { INPUT_MESSAGE } from "./messages.js";

export default class InputView {
  static readPurchaseInput() {
    return MissionUtils.Console.readLineAsync(INPUT_MESSAGE.PURCHASE_INPUT);
  }
}
