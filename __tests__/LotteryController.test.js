import LotteryController from '../src/controller/LotteryController.js';
import EventObserver from '../src/model/EventObserver.js';
import LottoTicket from '../src/model/LottoTicket.js';

describe('LotteryController (생성자 DI 패턴)', () => {
  let mockPrintStatistics, observer, controller;

  beforeEach(() => {
    mockPrintStatistics = jest.fn();
    observer = new EventObserver();
    observer.subscribe(mockPrintStatistics);

    const ticketData =
        [[1, 2, 3, 4, 5, 6], [7, 8, 9, 10, 11, 12], [1, 3, 5, 7, 9, 11]];
    const tickets = new LottoTicket(ticketData);

    controller = new LotteryController({tickets, observer});
    controller.printStatistics = mockPrintStatistics;
  });

  it('구입 금액이 올바르면 LottoTicket이 제대로 생성된다', async () => {
    const mockReadLineAsync = jest.fn().mockResolvedValue('3000');
    await controller.purchaseAndIssue(mockReadLineAsync);

    expect(controller.tickets).toBeInstanceOf(LottoTicket);
    expect(controller.tickets.getTickets().length).toBe(3);
  });

  it('당첨 번호, 보너스 정상 입력시 통과', async () => {
    const mockReadLineAsync = jest.fn()
                                  .mockResolvedValueOnce('1,2,3,4,5,6')  // main
                                  .mockResolvedValueOnce('7');  // bonus

    await expect(controller.inputWinningNumbers(mockReadLineAsync))
        .resolves.toEqual({main: [1, 2, 3, 4, 5, 6], bonus: 7});
  });

  it('showResult에서 observer 알림/콜백이 정상 호출된다', () => {
    const main = [1, 2, 3, 4, 5, 6];
    const bonus = 7;
    controller.showResult(main, bonus);

    expect(mockPrintStatistics).toHaveBeenCalled();
    const callArgs = mockPrintStatistics.mock.calls[0][0];
    expect(callArgs.stats.FIRST).toBe(1);
    expect(typeof callArgs.profit).toBe('number');
  });

  it('잘못된 입력, 예외 발생 시 Error throw', async () => {
    await expect(controller.purchaseAndIssue(async () => '777'))
        .rejects.toThrow();
    await expect(controller.inputWinningNumbers(async () => '1,2,3'))
        .rejects.toThrow();
    await expect(
        controller.inputWinningNumbers(jest.fn()
                                           .mockResolvedValueOnce('1,2,3,4,5,6')
                                           .mockResolvedValueOnce('6')))
        .rejects.toThrow();
  });
});
