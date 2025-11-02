import { printBonusNumberGuide, printError, printPurchaseAmountGuide, printResult, printTickets, printWinningNumbersGuide } from '../src/view/ConsoleView.js';

describe('ConsoleView', () => {
  test('안내 함수들은 정상 호출만 확인', () => {
    printPurchaseAmountGuide();
    printWinningNumbersGuide();
    printBonusNumberGuide();
    printTickets([[1, 2, 3, 4, 5, 6], [7, 8, 9, 10, 11, 12]]);
    printResult({FIRST: 0, SECOND: 0, THIRD: 0, FOURTH: 0, FIFTH: 0}, 0);
    printError('[ERROR] 테스트');
  });
});
