import { Console } from "@woowacourse/mission-utils";

export async function InputAmountValue() {
  const amountValue = await Console.readLineAsync(
    "구입금액을 입력해 주세요.\n"
  );

  return amountValue;
}

export async function InputWinningValue() {
  const winningInput = await Console.readLineAsync(
    "당첨 번호를 입력해 주세요.\n"
  );

  return winningInput;
}

export async function SplitWinningValue(winningInput) {
  const splitWinningNumber = winningInput.split(",");
  const winningNumber = splitWinningNumber.map(Number);

  return winningNumber;
}

export async function InputBonusValue() {
  Console.print("");
  const bounusNumber = await Console.readLineAsync(
    "보너스 번호를 입력해 주세요.\n"
  );

  return bounusNumber;
}
