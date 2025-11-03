import { Console } from "@woowacourse/mission-utils";

export async function setBonus(winning) {
  while (true) {
    try {
      const bonusNumber = await Console.readLineAsync("보너스 번호를 입력해 주세요.\n");
      return {bonusNumber, winning};
    } catch (e) {
      Console.print(`[ERROR] ${e.message}`);
    }
  }
}