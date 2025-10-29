import { Console } from "@woowacourse/mission-utils";

export async function InputAmountValue() {
  const AmountValue = await Console.readLineAsync(
    " 구입금액을 입력해 주세요.\n"
  );

  Console.print(AmountValue);
}
