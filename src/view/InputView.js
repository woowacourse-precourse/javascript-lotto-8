import { Console } from "@woowacourse/mission-utils";

export async function InputAmountValue() {
  const amountValue = await Console.readLineAsync(
    " 구입금액을 입력해 주세요.\n"
  );

  return amountValue;
}
