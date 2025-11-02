import { Console } from '@woowacourse/mission-utils';

class OutputView {
  /**
   * 구매한 로또 개수와 번호 목록을 출력합니다.
   * @param {Lotto[]} lottos - Lotto 객체 배열
   */
  static printIssuedLottos(lottos) {
    Console.print(`\n${lottos.length}개를 구매했습니다.`);

    lottos.forEach((lotto) => {
      const numbers = lotto.getNumbers();
      Console.print(`[${numbers.join(', ')}]`);
    });
  }
}

export default OutputView;
