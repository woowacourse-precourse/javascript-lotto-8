import EventObserver from '../src/model/EventObserver.js';

describe('EventObserver', () => {
  test('리스너를 subscribe로 등록하면 notify에서 모두 호출된다', () => {
    const observer = new EventObserver();
    const listener1 = jest.fn();
    const listener2 = jest.fn();

    observer.subscribe(listener1);
    observer.subscribe(listener2);

    observer.notify({stats: {FIRST: 1}, profit: 100});

    expect(listener1).toHaveBeenCalledWith({stats: {FIRST: 1}, profit: 100});
    expect(listener2).toHaveBeenCalledWith({stats: {FIRST: 1}, profit: 100});
    expect(listener1).toHaveBeenCalledTimes(1);
    expect(listener2).toHaveBeenCalledTimes(1);
  });

  test('listen 함수 여러번 등록 가능, 이벤트 데이터 그대로 전달됨', () => {
    const observer = new EventObserver();
    const results = [];

    observer.subscribe((data) => results.push(data));
    observer.subscribe((data) => results.push(['두번째', data]));

    observer.notify('테스트이벤트');

    expect(results).toEqual(['테스트이벤트', ['두번째', '테스트이벤트']]);
  });
});
