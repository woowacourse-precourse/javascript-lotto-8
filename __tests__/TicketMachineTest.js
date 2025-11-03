import TicketMachine from "../src/model/TicketMachine";

describe("티켓 발급기 테스트", () => {
  test("구매 금액에 따른 티켓 개수를 반환한다.", () => {
    const ticketMachine = new TicketMachine();
    expect(ticketMachine.getTicketCount(5000)).toBe(5);
    expect(ticketMachine.getTicketCount(3000)).toBe(3);
  });

  test("티켓 개수만큼 티켓을 발급한다.", () => {
    const ticketMachine = new TicketMachine();
    ticketMachine.issueTickets(3);
    expect(ticketMachine.tickets.length).toBe(3);
    ticketMachine.issueTickets(2);
    expect(ticketMachine.tickets.length).toBe(5);
  });
});