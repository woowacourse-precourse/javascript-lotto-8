import LottoService from '../src/service/LottoService.js';

describe('LottoService 클래스 테스트', () => {
  const lottoService = new LottoService();

  test('로또 번호를 1개 생성한다.', () => {
    const ticket = lottoService.generateOneTicket();

    expect(ticket).toBeDefined();
    expect(ticket.numbers).toHaveLength(6);
  });

  test('생성된 로또 번호는 1부터 45 사이의 숫자이다.', () => {
    const ticket = lottoService.generateOneTicket();
    const numbers = ticket.numbers;

    numbers.forEach((number) => {
      expect(number).toBeGreaterThanOrEqual(1);
      expect(number).toBeLessThanOrEqual(45);
    });
  });

  test('생성된 로또 번호는 중복이 없다.', () => {
    const ticket = lottoService.generateOneTicket();
    const numbers = ticket.numbers;

    const uniqueNumbers = new Set(numbers);
    expect(uniqueNumbers.size).toBe(6);
  });

  test('생성된 로또 번호는 오름차순으로 정렬되어 있다.', () => {
    const ticket = lottoService.generateOneTicket();
    const numbers = ticket.numbers;

    for (let i = 0; i < numbers.length - 1; i++) {
      expect(numbers[i]).toBeLessThan(numbers[i + 1]);
    }
  });

  test('지정한 개수만큼 로또를 생성한다.', () => {
    const count = 5;
    const tickets = lottoService.generateTickets(count);

    expect(tickets).toHaveLength(count);
  });

  test('생성된 각 로또는 유효한 번호를 가진다.', () => {
    const tickets = lottoService.generateTickets(3);

    tickets.forEach((ticket) => {
      expect(ticket.numbers).toHaveLength(6);
      const uniqueNumbers = new Set(ticket.numbers);
      expect(uniqueNumbers.size).toBe(6);

      ticket.numbers.forEach((number) => {
        expect(number).toBeGreaterThanOrEqual(1);
        expect(number).toBeLessThanOrEqual(45);
      });
    });
  });

  test('생성된 각 로또는 오름차순으로 정렬되어 있다.', () => {
    const tickets = lottoService.generateTickets(5);

    tickets.forEach((ticket) => {
      const numbers = ticket.numbers;
      for (let i = 0; i < numbers.length - 1; i++) {
        expect(numbers[i]).toBeLessThan(numbers[i + 1]);
      }
    });
  });

  test('0개를 요청하면 빈 배열을 반환한다.', () => {
    const tickets = lottoService.generateTickets(0);

    expect(tickets).toEqual([]);
    expect(tickets).toHaveLength(0);
  });

  test('음수를 요청하면 빈 배열을 반환한다.', () => {
    const tickets = lottoService.generateTickets(-5);

    expect(tickets).toEqual([]);
    expect(tickets).toHaveLength(0);
  });

  test('여러 로또를 생성할 때 각 로또는 서로 다를 수 있다.', () => {
    const tickets = lottoService.generateTickets(10);

    // 10개 로또가 모두 같을 확률은 거의 0이므로, 적어도 하나는 다를 것
    const uniqueTickets = new Set(
      tickets.map((ticket) => ticket.numbers.join(',')),
    );
    // 최소한 2개 이상은 서로 다른 번호 조합을 가져야 함
    expect(uniqueTickets.size).toBeGreaterThan(1);
  });
});
