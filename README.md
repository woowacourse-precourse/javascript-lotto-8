# 🎰 로또 게임

로또 구입 금액을 입력받아 **랜덤 로또 번호를 생성**하고, 당첨 번호와 비교하여 **당첨 내역 및 수익률**을 계산하는 게임입니다.<br>
로또 1장의 가격은 1,000원이며, 1등부터 5등까지의 당첨 등급이 있습니다.

## 플로우 차트

<img src="https://i.imgur.com/MSRGxCm.jpeg" alt="로또 게임 플로우 차트" width=500>

---

## 🚀 실행 방법

```bash
npm install
npm test
npm start
```

---

## 기능 요구사항

### 입력

- **로또 구입 금액**: 1,000원 단위로 입력 (1,000원으로 나누어 떨어져야 함)
- **당첨 번호**: 쉼표(`,`)로 구분된 6개의 숫자 (1~45 범위, 중복 불가)
- **보너스 번호**: 1개의 숫자 (1~45 범위, 당첨 번호와 중복 불가)

### 출력

- **발행한 로또 수량 및 번호**: 오름차순 정렬된 로또 번호들
- **당첨 내역**: 등급별 일치 개수 및 당첨 금액
- **총 수익률**: 소수점 둘째 자리에서 반올림 (ex. 62.5%, 100.0%)

### 당첨 기준

| 등급 | 당첨 조건              | 당첨 금액       |
| ---- | ---------------------- | --------------- |
| 1등  | 6개 번호 일치          | 2,000,000,000원 |
| 2등  | 5개 번호 + 보너스 번호 | 30,000,000원    |
| 3등  | 5개 번호 일치          | 1,500,000원     |
| 4등  | 4개 번호 일치          | 50,000원        |
| 5등  | 3개 번호 일치          | 5,000원         |

### 실행 예시

```
구입금액을 입력해 주세요.
8000

8개를 구매했습니다.
[8, 21, 23, 41, 42, 43]
[3, 5, 11, 16, 32, 38]
[7, 11, 16, 35, 36, 44]
[1, 8, 11, 31, 41, 42]
[13, 14, 16, 38, 42, 45]
[7, 11, 30, 40, 42, 43]
[2, 13, 22, 32, 38, 45]
[1, 3, 5, 14, 22, 45]

당첨 번호를 입력해 주세요.
1,2,3,4,5,6

보너스 번호를 입력해 주세요.
7

## 당첨 통계

3개 일치 (5,000원) - 1개
4개 일치 (50,000원) - 0개
5개 일치 (1,500,000원) - 0개
5개 일치, 보너스 볼 일치 (30,000,000원) - 0개
6개 일치 (2,000,000,000원) - 0개
총 수익률은 62.5%입니다.
```

### 예외 처리

잘못된 값을 입력할 경우 "[ERROR]"로 시작하는 메시지와 함께 Error를 발생시키고, 해당 지점부터 다시 입력을 받습니다.

```
[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.
```

---

## 설계 및 구현 목록

### **도메인 계층 (Domain)**

#### Lotto 클래스

- [x] 로또 번호 6개 검증 (1~45 범위, 중복 불가) - **내부 검증 메서드로 구현**
- [x] 로또 번호 오름차순 정렬 (삽입 정렬 사용)
- [x] 번호 조회 메서드 (getter)

#### WinningNumbers 클래스

- [x] 당첨 번호와 보너스 번호 관리
- [x] 보너스 번호 중복 검증 (당첨 번호와) - **내부 검증 메서드로 구현**
- [x] 번호 조회 메서드 (getter)

> [!NOTE]
> 검증 로직은 별도 Validator 클래스로 분리하지 않고, 각 도메인 객체 내부에서 처리하도록 구현했습니다.

### **서비스 계층 (Service)**

#### LottoMachine 클래스

- [x] 로또 발행 (랜덤 번호 6개 생성)
- [x] 로또 여러 장 발행
- [x] MissionUtils.Random.pickUniqueNumbersInRange 활용

#### LottoMatcher 클래스

- [x] 당첨 번호와 로또 비교 (일치 개수 계산) - **Two Pointer 방식 사용**
- [x] 보너스 번호 일치 여부 확인 (Set 활용)
- [x] 당첨 등급 판정 (1~5등)

> [!NOTE]
> 성능 벤치마크 결과 Two Pointer 방식이 Set 방식보다 평균 3.61배 빠르므로 Two Pointer를 채택했습니다.

#### LottoStatistics 클래스

- [x] 여러 로또의 당첨 통계 집계 (등급별 개수)
- [x] 총 수익률 계산 (소수점 둘째 자리 반올림)
- [x] 당첨금액 상수 관리

### **뷰 계층 (View)**

#### InputView 클래스

- [x] 구입 금액 입력
- [x] 당첨 번호 입력 (쉼표 분리)
- [x] 보너스 번호 입력
- [x] MissionUtils.Console.readLineAsync 활용

#### OutputView 클래스

- [x] 발행한 로또 목록 출력
- [x] 당첨 통계 출력
- [x] 수익률 출력
- [x] MissionUtils.Console.print 활용

#### InputValidator 클래스

- [x] 구입 금액 검증 (1,000원 단위)
- [x] 당첨 번호 형식 검증 (쉼표 구분)
- [x] 보너스 번호 형식 검증

### **애플리케이션 계층 (App)**

#### App 클래스

- [x] 입력 및 검증 파이프라인
- [x] 게임 진행 및 출력 조율
- [x] 에러 처리 (try-catch)

---

## 프로그래밍 요구사항

### **기본 요구사항**

- Node.js 22.19.0 버전에서 실행 가능
- 프로그램 실행의 시작점은 `App.js`의 `run()`
- `package.json` 파일은 변경 불가
- 제공된 라이브러리 이외의 외부 라이브러리 사용 불가
- 프로그램 종료 시 `process.exit()` 호출 금지
- 파일, 패키지 등의 이름을 변경하거나 이동하지 않음

### **코드 품질 요구사항**

- **indent depth**: 3이 넘지 않도록 구현 (2까지만 허용)
- **3항 연산자 사용 금지**
- **함수(또는 메서드) 길이**: 15라인을 넘지 않도록 구현
- **함수(또는 메서드)의 단일 책임**: 한 가지 일만 하도록 최대한 작게
- **else 사용 지양**: if 조건절에서 값을 return하는 방식으로 구현

### **테스트 요구사항**

- Jest를 이용한 정상 작동 확인
- 기능 목록 단위로 테스트 코드 작성
- UI(System.out, System.in, Scanner) 로직은 제외
- 단위 테스트 작성 (LottoTest 참고)

---

## Lotto 클래스 제약사항

제공된 Lotto 클래스를 사용하여 구현해야 합니다.

### 제약사항

- `Lotto`에 `numbers` 이외의 필드(인스턴스 변수)를 추가할 수 없음
- `numbers`의 접근 제어자인 `#`은 변경할 수 없음
- `Lotto`의 패키지를 변경할 수 있음

### 제공된 Lotto 클래스

```javascript
class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
  }

  #validate(numbers) {
    if (numbers.length !== 6) {
      throw new Error('[ERROR] 로또 번호는 6개여야 합니다.');
    }
  }

  // TODO: 추가 기능 구현
}
```

---

## 테스트 전략

### **단위 테스트 범위**

- 도메인 로직 (Lotto, WinningNumbers, LottoValidator)
- 서비스 로직 (LottoMachine, LottoMatcher, LottoStatistics)
- 검증 로직 (InputValidator)
- UI 로직은 제외 (InputView, OutputView)

### **테스트 더블 사용**

- **Mock**: `MissionUtils.Console.readLineAsync` (입력값 제어)
- **Spy**: `MissionUtils.Console.print` (출력 호출 확인)
- **Mock**: `MissionUtils.Random.pickUniqueNumbersInRange` (랜덤값 제어)

---

## 성능 벤치마크

### 1. 로또 번호 정렬

로또 번호 정렬 알고리즘을 비교했습니다. <br>모든 케이스(Ascending, Descending, Random, Scattered)에서 **Insertion Sort**가 가장 우수한 성능을 보였습니다.

| 방식              | Avg(ms/call) | Ratio | 비고                        |
| ----------------- | ------------ | ----- | --------------------------- |
| 🥇 Insertion Sort | 0.000064     | 1.00x | **모든 케이스에서 최적**    |
| 🥈 BuiltIn (sort) | 0.000268     | 4.19x | 내장 메서드 오버헤드        |
| 🥉 Counting Sort  | 0.000276     | 4.31x | 작은 배열(6개)에선 비효율적 |

> [!NOTE]
> 6개의 작은 배열에서는 삽입 정렬이 가장 효율적입니다! <br>배열 크기가 작아서 O(n²) 복잡도라도 실제로는 더 빠른 것 같습니다👍

### 2. 로또 매칭 알고리즘

로또와 당첨 번호를 비교하는 두 가지 방식을 비교했습니다. <br>정렬된 배열을 활용한 **Two Pointer** 방식이 **Set** 방식보다 모든 케이스에서 우수했습니다.

| 방식           | Avg(ms/call) | Ratio | 비고                     |
| -------------- | ------------ | ----- | ------------------------ |
| 🥇 Two Pointer | 0.000084     | 1.00x | **모든 케이스에서 최적** |
| 🥈 Set         | 0.000303     | 3.61x | Set 생성/조회 오버헤드   |

> [!NOTE]
> 정렬된 배열을 활용한 투포인터 방식이 Set 방식보다 평균 3.61배 빠릅니다🔥

### 상세 리포트

- **정렬 결과**: [performance-2025-10-28T11-39-20.txt](src/performance/results/performance-2025-10-28T11-39-20.txt)
- **매칭 결과**: [performance-2025-10-28T12-51-57.txt](src/performance/results/performance-2025-10-28T12-51-57.txt)

---

## Dev-log

> [!IMPORTANT]
> 이번 미션은 **도메인 모델 설계**와 **당첨 로직 분리**에 집중합니다.<br>
> Week02의 계층 분리 경험을 바탕으로 더 명확한 책임 분리를 추구합니다.

### **주요 고민사항**

- **Lotto 클래스 확장**: 제약사항 내에서 필요한 기능 추가
  - 번호 개수/범위/중복 검증 메서드 추가
  - 삽입 정렬 구현 (성능 벤치마크 결과 반영)
- **책임 분리**: LottoMachine(발행) vs LottoMatcher(판정) vs LottoStatistics(통계)
- **WinningNumbers 설계**: 도메인 엔티티로 분리 vs LottoMatcher 내부 보조 클래스
  - 도메인 엔티티로 분리하여 당첨 번호와 보너스 번호를 함께 관리
- **검증 위치**: Lotto 내부 검증 vs LottoValidator
  - 원래는 별도 Validator 클래스로 분리 고려했으나, 도메인 객체(Lotto, WinningNumbers) 내부에서 검증하도록 결정
  - 캡슐화 강화: 도메인 객체가 자신의 불변식을 보장
  - `Lotto`는 생성자에서 `#validate()` 호출하여 번호 검증
  - `WinningNumbers`는 `Lotto`를 활용하고, 보너스 번호 검증을 내부 메서드로 처리
- **매칭 알고리즘 선택**: Two Pointer vs Set
  - 성능 벤치마크 결과 Two Pointer 방식이 평균 3.61배 빠름
  - 정렬된 배열을 활용하므로 효율적
- **정렬 알고리즘 선택**: Insertion Sort vs BuiltIn vs Counting Sort
  - 작은 배열(6개)에서는 Insertion Sort가 가장 효율적
  - 성능 벤치마크 결과 BuiltIn(sort) 대비 평균 4.19배 빠름
- **수익률 계산**: 반올림 로직 구현
- **YAGNI 원칙**: 불필요한 추상화 지양, 간단한 구조 유지

### **최종 구조**

```
src/
├── domain/
│   ├── Lotto.js                    # 로또 엔티티 (내부 검증)
│   ├── WinningNumbers.js           # 당첨 번호 엔티티 (내부 검증)
│   └── constants/
│       └── LottoConstants.js       # 로또 관련 상수 (NUMBERS_COUNT, MIN_NUMBER 등)
├── service/
│   ├── LottoMachine.js             # 로또 발행
│   ├── LottoMatcher.js             # 당첨 등급 판정 (Two Pointer 방식)
│   └── LottoStatistics.js          # 통계 계산
├── view/
│   ├── InputView.js
│   ├── OutputView.js
│   └── validator/
│       └── InputValidator.js       # 입력 형식 검증 (도메인 검증은 Lotto/WinningNumbers에서)
├── performance/                    # 성능 벤치마크
│   ├── validateLottoMatching.js
│   ├── validateLottoSort.js
│   └── results/
├── App.js
└── index.js
```

---

### 👨‍💻 개발자

[mindaaaa](https://github.com/mindaaaa)
