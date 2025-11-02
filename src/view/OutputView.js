import { Console } from "@woowacourse/mission-utils";

export function OutputLottoNumber(lottoCount) {
  Console.print("");
  Console.print(`${lottoCount}개를 구매했습니다.`);
}

export function OutputLottoValue(
  lottoCount,
  generateLotto
) {
  for (let i = 0; i < lottoCount; i++) {
    Console.print(`[ ${generateLotto[i].join(", ")} ]`);
  }
  Console.print("");
}

export function OutputStatistics(totalRank) {
  Console.print("");
  Console.print("당첨 통계");
  Console.print("---");
  Console.print(
    `3개 일치 (5,000원) - ${totalRank.FIFTH}개`
  );
  Console.print(
    `4개 일치 (50,000원) - ${totalRank.FOURTH}개`
  );
  Console.print(
    `5개 일치 (1,500,000원) - ${totalRank.THIRD}개`
  );
  Console.print(
    `5개 일치, 보너스 볼 일치 (30,000,000원) - ${totalRank.SECOND}개`
  );
  Console.print(
    `6개 일치 (2,000,000,000원) - ${totalRank.FIRST}개`
  );
}

export function OutputProfit(profit) {
  Console.print(`총 수익률은 ${profit}%입니다.`);
}
