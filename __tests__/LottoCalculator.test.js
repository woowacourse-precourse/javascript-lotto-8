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

describe("LottoCalculator.calculateProfit (퍼센트 단위, purchaseAmount는 1000의 배수)", () => {
  let calculator;
  let lottoRecord;

  beforeEach(() => {
    calculator = new LottoCalculator();
    lottoRecord = new LottoRecord();
  });

  test("모든 등수가 0개일 경우 수익률은 0%이어야 한다", () => {
    const purchaseAmount = 8000;
    const profitRate = calculator.calculateProfit(purchaseAmount, lottoRecord);
    expect(profitRate).toBe(0);
  });

  test("3개 일치(5,000원) 1개일 경우 수익률이 500%이어야 한다", () => {
    const record = lottoRecord.getRecord();
    record.three.value = 1;

    const purchaseAmount = 1000; // 항상 1000의 배수
    const profitRate = calculator.calculateProfit(purchaseAmount, lottoRecord);

    // 5000 / 1000 = 5 → 5 * 100 = 500%
    expect(profitRate).toBe(500);
  });

  test("4개 일치(50,000원) 1개일 경우 수익률이 5000%이어야 한다", () => {
    const record = lottoRecord.getRecord();
    record.four.value = 1;

    const purchaseAmount = 1000;
    const profitRate = calculator.calculateProfit(purchaseAmount, lottoRecord);

    // 50000 / 1000 = 50 → 50 * 100 = 5000%
    expect(profitRate).toBe(5000);
  });

  test("5개 일치(1,500,000원) 1개일 경우 수익률이 150000%이어야 한다", () => {
    const record = lottoRecord.getRecord();
    record.five.value = 1;

    const purchaseAmount = 1000;
    const profitRate = calculator.calculateProfit(purchaseAmount, lottoRecord);

    // 1,500,000 / 1000 = 1500 → 1500 * 100 = 150000%
    expect(profitRate).toBe(150000);
  });

  test("여러 등수의 합산 수익률이 올바르게 계산되어야 한다", () => {
    const record = lottoRecord.getRecord();
    record.three.value = 2; // 10,000
    record.four.value = 1; // 50,000
    record.five.value = 1; // 1,500,000
    record.fiveBonus.value = 1; // 30,000,000
    record.six.value = 0; // 0

    const expectedProfit = 10_000 + 50_000 + 1_500_000 + 30_000_000; // 31,560,000
    const purchaseAmount = 100_000; // 10만 원 (1000의 배수)

    const profitRate = calculator.calculateProfit(purchaseAmount, lottoRecord);
    const expectedRate = Math.round((expectedProfit / purchaseAmount) * 10000) / 100;

    expect(profitRate).toBe(expectedRate); // 정확히 일치
  });

  test("소수점 둘째 자리 반올림이 정확히 적용되어야 한다", () => {
    const record = lottoRecord.getRecord();
    record.three.value = 1; // 5,000원

    const purchaseAmount = 6000; // 1000의 배수
    const profitRate = calculator.calculateProfit(purchaseAmount, lottoRecord);

    // (5000 / 6000) * 100 = 83.333... → 83.33%
    expect(profitRate).toBe(83.33);
  });
});
