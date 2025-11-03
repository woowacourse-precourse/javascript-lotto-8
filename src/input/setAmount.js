import { Console } from "@woowacourse/mission-utils";

export async function setAmount() {
  while (true) {
    try {
      const money = await Console.readLineAsync("구입금액을 입력해 주세요.\n");
      return money;
    } catch (e) {
      Console.print(`[ERROR] ${e.message}`);
    }
  }
}
