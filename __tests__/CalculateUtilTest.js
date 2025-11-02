import { Lotto, WinningNumbers } from "../src/models/index.js";
import {
  calculateRank,
  calculateReturnOnInvestment,
} from "../src/utils/index.js";

const mockLottoTicket = (ticket) => ({
  getTicket: () => ticket,
});

const testCalculateRank = (winningNumbers, lottoNumberArrays, expectedRank) => {
  const lottos = lottoNumberArrays.map((numbers) => new Lotto(numbers));
  const mockTicket = mockLottoTicket(lottos);
  const result = calculateRank(mockTicket, winningNumbers);
  expect(result).toEqual(expectedRank);
};

const testReturnOnInvestment = (ranks, purchaseAmount, expectedResult) => {
  const result = calculateReturnOnInvestment(ranks, purchaseAmount);
  expect(result).toBe(expectedResult);
};

describe("유틸 함수 테스트", () => {
  describe("등수 판별 테스트", () => {
    const winningNumbers = new WinningNumbers([1, 2, 3, 4, 5, 6], 7);
    const emptyRank = {
      first: 0,
      second: 0,
      third: 0,
      fourth: 0,
      fifth: 0,
    };

    test("1등 (6개 일치)", () => {
      testCalculateRank(winningNumbers, [[1, 2, 3, 4, 5, 6]], {
        ...emptyRank,
        first: 1,
      });
    });

    test("2등 (5개 + 보너스 일치)", () => {
      testCalculateRank(winningNumbers, [[1, 2, 3, 4, 5, 7]], {
        ...emptyRank,
        second: 1,
      });
    });

    test("3등 (5개 일치)", () => {
      testCalculateRank(winningNumbers, [[1, 2, 3, 4, 5, 8]], {
        ...emptyRank,
        third: 1,
      });
    });

    test("4등 (4개 일치)", () => {
      testCalculateRank(winningNumbers, [[1, 2, 3, 4, 8, 9]], {
        ...emptyRank,
        fourth: 1,
      });
    });

    test("5등 (3개 일치)", () => {
      testCalculateRank(winningNumbers, [[1, 2, 3, 8, 9, 10]], {
        ...emptyRank,
        fifth: 1,
      });
    });

    test("실패", () => {
      testCalculateRank(winningNumbers, [[1, 2, 8, 9, 10, 11]], emptyRank);
    });

    test("4장 테스트 (3등 1장, 5등 2장)", () => {
      const lottoArrays = [
        [1, 2, 3, 4, 5, 8],
        [1, 2, 3, 8, 9, 10],
        [1, 2, 3, 11, 12, 13],
        [10, 11, 12, 13, 14, 15],
      ];
      testCalculateRank(winningNumbers, lottoArrays, {
        ...emptyRank,
        third: 1,
        fifth: 2,
      });
    });
  });

  describe("수익률 계산 테스트", () => {
    test("수익률 0% (실패)", () => {
      testReturnOnInvestment(
        { first: 0, second: 0, third: 0, fourth: 0, fifth: 0 },
        1000,
        "0.0"
      );
    });

    test("수익률 100% (본전)", () => {
      testReturnOnInvestment(
        { first: 0, second: 0, third: 0, fourth: 0, fifth: 1 },
        5000,
        "100.0"
      );
    });

    test("수익률 62.5% (손해)", () => {
      testReturnOnInvestment(
        { first: 0, second: 0, third: 0, fourth: 0, fifth: 1 },
        8000,
        "62.5"
      );
    });

    test("고수익률 (3등 1개, 1000원 구매)", () => {
      testReturnOnInvestment(
        { first: 0, second: 0, third: 1, fourth: 0, fifth: 0 },
        1000,
        "150000.0"
      );
    });

    test("소수점 반올림 테스트 (66.66... -> 66.7)", () => {
      const ranks = { first: 0, second: 0, third: 0, fourth: 0, fifth: 2 };
      testReturnOnInvestment(ranks, 15000, "66.7");
    });
  });
});
