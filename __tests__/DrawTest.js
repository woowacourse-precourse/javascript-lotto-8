import Draw from "../src/Draw.js";

describe("Draw 클래스 테스트", () => {
  test("당첨 번호와 보너스 번호를 넣으면 값을 얻는다", () => {
    const drawnInstance = new Draw({
      tickets: [],
    });

    drawnInstance.setWinning("1,2,3,4,5,6");
    drawnInstance.setBonus("7");

    drawnInstance.draw();

    const { drawnNumber: { winning, bonus } } = drawnInstance;

    expect(winning).toEqual([1, 2, 3, 4, 5, 6]);
    expect(bonus).toBe(7);
  });

  test("당첨 결과를 뽑는다", () => {
    const drawnInstance = new Draw({
      tickets: [
        [1, 2, 3, 14, 15, 16],
        [1, 2, 3, 4, 5, 9],
        [1, 2, 3, 4, 5, 7],
        [1, 22, 33, 44, 15, 19],
      ],
    });
    drawnInstance.setWinning("1,2,3,4,5,6");
    drawnInstance.setBonus("7");

    drawnInstance.draw();

    const { winningResults } = drawnInstance;

    expect(winningResults).toEqual([1, 0, 1, 1, 0]);
  });

  test("뽑은 로또 번호를 set 한다", () => {
    const drawnInstance = new Draw({
      tickets: [[1, 2, 3, 4, 5, 6]],
    });

    drawnInstance.setWinning("1,2,3,4,5,6");
    drawnInstance.setBonus("7");

    drawnInstance.draw();

    const { tickets } = drawnInstance;

    expect(tickets).toEqual([
      [1, 2, 3, 4, 5, 6],
    ]);
  });

  test("예외 테스트: wiinningNumbers - 로또 번호는 숫자여야 합니다.", () => {
    expect(() => {
      const drawnInstance = new Draw({
        tickets: [[1, 2, 3, 4, 5, 6]],
      });

      drawnInstance.setWinning("1,2,3,4,5,a");
      drawnInstance.setBonus("7");

      drawnInstance.draw();
    }).toThrow();
  });

  test("예외 테스트: wiinningNumbers - 로또 번호는 6개여야 합니다.", () => {
    expect(() => {
      const drawnInstance = new Draw({
        tickets: [[1, 2, 3, 4, 5, 6]],
      });

      drawnInstance.setWinning("1,2,3,4,5,6,7");
      drawnInstance.setBonus("7");

      drawnInstance.draw();
    }).toThrow();
  });

  test("예외 테스트: wiinningNumbers - 로또 번호는 1과 45 사이의 숫자여야 합니다.", () => {
    expect(() => {
      const drawnInstance = new Draw({
        tickets: [[1, 2, 3, 4, 5, 6]],
      });

      drawnInstance.setWinning("1,2,3,4,5,60");
      drawnInstance.setBonus("7");

      drawnInstance.draw();
    }).toThrow();
  });

  test("예외 테스트: bonusNumbers - 보너스 번호는 숫자여야 합니다.", () => {
    expect(() => {
      const drawnInstance = new Draw({
        tickets: [[1, 2, 3, 4, 5, 6]],
      });

      drawnInstance.setWinning("1,2,3,4,5,60");
      drawnInstance.setBonus("a");

      drawnInstance.draw();
    }).toThrow();
  });
});
