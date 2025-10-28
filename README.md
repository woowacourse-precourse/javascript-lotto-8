# 🎰 로또 게임

로또 구입 금액을 입력받아 **랜덤 로또 번호를 생성**하고, 당첨 번호와 비교하여 **당첨 내역 및 수익률**을 계산하는 게임입니다.<br>
로또 1장의 가격은 1,000원이며, 1등부터 5등까지의 당첨 등급이 있습니다.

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

- [x] 로또 번호 6개 검증 (1~45 범위, 중복 불가)
- [x] 로또 번호 오름차순 정렬
- [x] 번호 조회 메서드 (getter)

#### WinningNumbers 클래스

- [x] 당첨 번호와 보너스 번호 관리
- [x] 보너스 번호 중복 검증 (당첨 번호와)
- [x] 번호 조회 메서드 (getter)

### **서비스 계층 (Service)**

#### LottoMachine 클래스

- [ ] 로또 발행 (랜덤 번호 6개 생성)
- [ ] 로또 여러 장 발행
- [ ] MissionUtils.Random.pickUniqueNumbersInRange 활용

#### LottoMatcher 클래스

- [ ] 당첨 번호와 로또 비교 (일치 개수 계산)
- [ ] 보너스 번호 일치 여부 확인
- [ ] 당첨 등급 판정 (1~5등)

#### LottoStatistics 클래스

- [ ] 여러 로또의 당첨 통계 집계 (등급별 개수)
- [ ] 총 수익률 계산 (소수점 둘째 자리 반올림)
- [ ] 당첨금액 상수 관리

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

- [ ] 입력 및 검증 파이프라인
- [ ] 게임 진행 및 출력 조율
- [ ] 에러 처리 (try-catch)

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

## 라이브러리

### MissionUtils API 사용

#### Random API

```javascript
// 1에서 45 사이의 중복되지 않은 정수 6개 반환
MissionUtils.Random.pickUniqueNumbersInRange(1, 45, 6);
```

#### Console API

```javascript
// 사용자 입력 받기
const input = await MissionUtils.Console.readLineAsync(
  '구입금액을 입력해 주세요.\n'
);

// 출력
MissionUtils.Console.print('8개를 구매했습니다.');
```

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

## Dev-log

> [!IMPORTANT]
> 이번 미션은 **도메인 모델 설계**와 **당첨 로직 분리**에 집중합니다.<br>
> Week02의 계층 분리 경험을 바탕으로 더 명확한 책임 분리를 추구합니다.

### **주요 고민사항**

- **Lotto 클래스 확장**: 제약사항 내에서 필요한 기능 추가
- **책임 분리**: LottoMachine(발행) vs LottoMatcher(판정) vs LottoStatistics(통계)
- **WinningNumbers 설계**: 도메인 엔티티로 분리 vs LottoMatcher 내부 보조 클래스
- **검증 위치**: Lotto 내부 검증 vs LottoValidator
- **수익률 계산**: 반올림 로직 구현
- **YAGNI 원칙**: 불필요한 추상화 지양, 간단한 구조 유지

### **예상 구조**

```
src/
├── domain/
│   ├── Lotto.js
│   ├── WinningNumbers.js
│   └── LottoValidator.js
├── service/
│   ├── LottoMachine.js
│   ├── LottoMatcher.js
│   └── LottoStatistics.js
├── view/
│   ├── InputView.js
│   ├── OutputView.js
│   └── validator/
│       └── InputValidator.js
├── App.js
└── index.js
```

---

### 👨‍💻 개발자

[mindaaaa](https://github.com/mindaaaa)
