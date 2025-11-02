import { Console } from "@woowacourse/mission-utils";

export async function OutputLottoNumber(lottoNumber) {
  Console.print("");
  Console.print(`${lottoNumber}개를 구매했습니다.`);
}

export async function OutputLottoValue(
  lottoNumber,
  generateLotto
) {
  for (let i = 0; i < lottoNumber; i++) {
    Console.print(`[ ${generateLotto[i].join(", ")} ]`);
  }
  Console.print("");
}
