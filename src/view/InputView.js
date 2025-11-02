import { Console } from "@woowacourse/mission-utils";

export async function InputAmountValue() {
  const amountValue = await Console.readLineAsync(
    "구입금액을 입력해 주세요.\n"
  );

  return amountValue;
}

export async function InputWinningValue() {
  const winningValue = await Console.readLineAsync(
    "당첨 번호를 입력해 주세요.\n"
  );

  return winningValue;
}

export async function SplitWinningValue(winningValue) {
  const splitWinningNumber = winningValue.split(",");
  const trimwinnerNumber = splitWinningNumber.map(Number);

  return trimwinnerNumber;
}

export async function InputBonusValue() {
  Console.print("");
  const bonusValue = await Console.readLineAsync(
    "보너스 번호를 입력해 주세요.\n"
  );

  return bonusValue;
}
