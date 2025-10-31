import Lotto from "../src/Lotto.js";
import LottoRecord from "../src/model/LottoRecord.js";
import LottoCalculator from "../src/LottoCalculator.js";

describe("LottoCalculator.calculateWin", () => {
  let calculator;
  let lottoRecord;

  beforeEach(() => {
    calculator = new LottoCalculator();
    lottoRecord = new LottoRecord();
  });

  test("3개 일치 시 record.three.value가 1 증가해야 한다", () => {
    const winNumbers = [1, 2, 3, 4, 5, 6];
    const bonusNumber = 7;
    const lottos = [new Lotto([1, 2, 3, 10, 11, 12])];

    calculator.calculateWin(lottos, winNumbers, bonusNumber, lottoRecord);
    const record = lottoRecord.getRecord();

    expect(record.three.value).toBe(1);
    expect(record.four.value).toBe(0);
    expect(record.five.value).toBe(0);
    expect(record.fiveBonus.value).toBe(0);
    expect(record.six.value).toBe(0);
  });

  test("4개 일치 시 record.four.value가 1 증가해야 한다", () => {
    const winNumbers = [1, 2, 3, 4, 5, 6];
    const bonusNumber = 7;
    const lottos = [new Lotto([1, 2, 3, 4, 10, 11])];

    calculator.calculateWin(lottos, winNumbers, bonusNumber, lottoRecord);
    const record = lottoRecord.getRecord();

    expect(record.four.value).toBe(1);
  });

  test("5개 일치 (보너스 없음) 시 record.five.value가 1 증가해야 한다", () => {
    const winNumbers = [1, 2, 3, 4, 5, 6];
    const bonusNumber = 7;
    const lottos = [new Lotto([1, 2, 3, 4, 5, 20])];

    calculator.calculateWin(lottos, winNumbers, bonusNumber, lottoRecord);
    const record = lottoRecord.getRecord();

    expect(record.five.value).toBe(1);
  });

  test("5개 일치 + 보너스번호 일치 시 record.fiveBonus.value가 1 증가해야 한다", () => {
    const winNumbers = [1, 2, 3, 4, 5, 6];
    const bonusNumber = 7;
    const lottos = [new Lotto([1, 2, 3, 4, 5, 7])];

    calculator.calculateWin(lottos, winNumbers, bonusNumber, lottoRecord);
    const record = lottoRecord.getRecord();

    expect(record.fiveBonus.value).toBe(1);
  });

  test("6개 모두 일치 시 record.six.value가 1 증가해야 한다", () => {
    const winNumbers = [1, 2, 3, 4, 5, 6];
    const bonusNumber = 7;
    const lottos = [new Lotto([1, 2, 3, 4, 5, 6])];

    calculator.calculateWin(lottos, winNumbers, bonusNumber, lottoRecord);
    const record = lottoRecord.getRecord();

    expect(record.six.value).toBe(1);
  });

  test("여러 개의 로또를 동시에 계산할 수 있어야 한다", () => {
    const winNumbers = [1, 2, 3, 4, 5, 6];
    const bonusNumber = 7;
    const lottos = [
      new Lotto([1, 2, 3, 4, 5, 6]), // 6개 일치
      new Lotto([1, 2, 3, 4, 5, 7]), // 5개 + 보너스
      new Lotto([1, 2, 3, 4, 5, 20]), // 5개
      new Lotto([1, 2, 3, 4, 10, 11]), // 4개
      new Lotto([1, 2, 3, 10, 11, 12]), // 3개
    ];

    calculator.calculateWin(lottos, winNumbers, bonusNumber, lottoRecord);
    const record = lottoRecord.getRecord();

    expect(record.three.value).toBe(1);
    expect(record.four.value).toBe(1);
    expect(record.five.value).toBe(1);
    expect(record.fiveBonus.value).toBe(1);
    expect(record.six.value).toBe(1);
  });
});
