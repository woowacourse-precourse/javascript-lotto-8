import { MissionUtils } from '@woowacourse/mission-utils';

class Output {
  static async printLottos(lottos) {
    MissionUtils.Console.print(`\n${lottos.length}개를 구매했습니다.`);
    MissionUtils.Console.print(`${lottos.join('\n')}`);
  }
}

export default Output;
