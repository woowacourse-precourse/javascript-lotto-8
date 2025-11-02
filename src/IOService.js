import { Console } from "@woowacourse/mission-utils";

class IOService {
  static async getPurchaseAmountInput() {
    //TODO: 상수화 필요
    const purchaseAmountInput =
      await Console.readLineAsync("구입금액을 입력해 주세요.\n");
    return purchaseAmountInput;
  }
}

export default IOService;
