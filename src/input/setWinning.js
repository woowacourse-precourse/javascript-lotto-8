import { Console } from "@woowacourse/mission-utils";

export async function setWinning() {
  while (true) {
    try {
      Console.print("");
      const winNumber = await Console.readLineAsync("당첨 번호를 입력해 주세요.\n");
      return winNumber;
    } catch (e) {
      Console.print(`[ERROR] ${e.message}`);
    }
  }
}