import { Random } from '@woowacourse/mission-utils';

import Lotto from './Lotto.js';

class Lottos {
  #lottos = [];

  constructor(count){
    Array.from({ length: count }).forEach(() => {
      this.addLotto();
    });
  }

  get lottos(){
    return this.#lottos;
  }


  get numbers(){
    const numbers = this.#lottos.map(lotto => lotto.numbers);

    return numbers;
  }

  addLotto(){
    const lottoNumbers = this.getRandomLottoNumber();
    this.#lottos = [...this.#lottos, new Lotto(lottoNumbers)];
  }

  getRandomLottoNumber(){
    return Random.pickUniqueNumbersInRange(1, 45, 6);
  }
}

export default Lottos;