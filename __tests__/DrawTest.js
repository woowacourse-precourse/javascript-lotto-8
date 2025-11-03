import Draw from "../src/Draw.js";

describe("Draw 클래스 테스트", () => {
  test("당첨 번호와 보너스 번호를 넣으면 값을 얻는다", () => {
    const drawnInstance = new Draw("1,2,3,4,5,6", "7");
    console.log("drawnInstance", drawnInstance)
    const { winningNumbers, bonusNumber } = drawnInstance;

    expect(winningNumbers).toEqual([1, 2, 3, 4, 5, 6]);
    expect(bonusNumber).toBe(7);
  });
});
