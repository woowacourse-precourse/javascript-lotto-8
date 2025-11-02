# javascript-lotto-precourse

## 📋 목차
- [프로젝트 소개](#🎯-프로젝트-소개)
- [핵심 설계 개념](#💡-핵심-설계-개념)
- [프로젝트 구조](#📁-프로젝트-구조)
- [동작 흐름](#🔄-동작-흐름)
- [기능 목록](#📝-기능-목록)
- [주요 구현 내용](#🎨-주요-구현-내용)
- [패턴, 순수 함수, 설계 의도](#🔍-패턴-순수-함수-설계-의도)
- [실행 예시](#🚀-실행-예시)
- [학습정리 및 회고](#💭-학습정리-및-회고)

***
 
## 🎯 프로젝트 소개

로또 게임 구현 미션입니다.  
금액을 입력하면 자동으로 로또 티켓(6자리 번호)이 발급되고,  
당첨 번호 및 보너스 번호를 입력받아 등수별 결과·수익률을 출력합니다.

***

## 💡 핵심 설계 개념

- **MVC 패턴 일부 + Factory/Strategy/Observer/Role 기반 모듈 분리**:
전통적인 MVC 프레임워크라기보다, 각 역할별 책임과 패턴을 중심으로 실제 로직과 유지보수에 초점을 맞춘 구조를 채택했습니다.

- **순수 함수·불변성**: 데이터 변경 최소화, 테스트 쉬운 설계

- **상수/에러 메시지 일원화**: constants.js, 매직넘버 배제

***

## 📁 프로젝트 구조

```
src/
├── index.js
├── App.js
├── controller/
│   └── LotteryController.js
├── model/
│   ├── Lotto.js
│   ├── LottoTicket.js
│   ├── TicketFactory.js
│   ├── WinningStrategy.js
│   ├── EventObserver.js
│   └── constants.js
├── service/
│   ├── Validator.js
│   ├── ResultCalculator.js
├── view/
│   └── ConsoleView.js

test/
├── App.test.js
├── ApplicationTest.js
├── ConsoleView.test.js
├── EventObserver.test.js
├── LottoTest.js
├── LotteryController.test.js
├── ResultCalculator.test.js
├── Validator.test.js
├── WinningStrategy.test.js
└── TicketFactory.test.js

README.md
```

***

## 🔄 동작 흐름

```
1. 구입 금액 입력 → Validator(1000원 단위/정수/1000원이상)
2. N장 랜덤 로또(TicketFactory) 발급 [1~45, 6개, 중복X, 오름차순]
3. 발급 결과 출력(ConsoleView)
4. 당첨 번호(6개) 입력/검증, 보너스 번호 입력/검증
5. 결과 계산(등수, 수익률)→ WinningStrategy/ResultCalculator
6. 등수·통계·수익률 출력, 통계 알림(EventObserver)
7. **입력 중 에러 발생시, 전체 재시작이 아니라 각 단계(금액/번호/보너스 입력)부터 즉시 재입력 처리**
```

***

## 📝 기능 목록

### 🏗️ 프로젝트 설정·상수 관리 (constants, 기본 셋업)
- [x] 상수/에러 메시지/constants.js 작성 및 연결

### 🎫 Lotto 모델 (로또 1장 도메인)
- [x] Lotto 클래스: 번호 6개 유효성/불변성 검증
- [x] getNumbers 메서드(배열 반환, 방어적 복사 등)

### 🎫 LottoTicket/Factory (티켓/생성 패턴)
- [x] LottoTicket: Lotto 인스턴스 래핑
- [x] TicketFactory: 로또 규칙(1~45, 중복 없는 6개, 오름차순 정렬) 기준의 자동 번호 생성 기능 및 검증 책임

### 🏆 WinningStrategy (등수 판별/전략 패턴)
- [x] WinningStrategy: 각 티켓별 등수 판정(6개/보너스 등 모든 판정 룰)
- [x] 등수별 집계/수익률 계산(ResultCalculator): 통계 집계 및 전체 수익률(소수점 둘째자리 반올림) 계산

### 🔍 Validator (입력·검증)
- [x] 구입 금액, 번호, 보너스, 유효성별 Validator 함수 모듈
- [x] 예외 메시지/테스트 포함

### 🖥️ ConsoleView (입출력/뷰)
- [x] readLine, print 등 콘솔 입력/출력 메서드 작성
- [x] 출력 형식 일관성, 사용자 안내 메시지/테스트

### 🎮 LotteryController (입력→검증→발급→결과 흐름)
- [x] 구입금액 입력 → 금액 유효성 검증
- [x] N장 자동 발급(TicketFactory 연결) 및 콘솔 출력
- [x] 당첨번호/보너스 입력 및 유효성 검증
- [x] 결과(등수, 수익률) 계산 및 출력

### 🧩 Observer (통계/알림 확장)
- [x] EventObserver: observer 등록/통계 알림, 이벤트 연결

### 🎯 Application 진입점/통합
- [x] App.js에서 의존성 주입 및 실행
- [x] 모든 기능 통합/최종 실행

***

## 🎨 주요 구현 내용

- **Factory**(자동 발행), **Strategy**(판정), **Observer**(통계 알림) 패턴 실전 도입
- 핵심 로직은 순수 함수화, 불변 구조 데이터 설계(배열/Object.freeze)
- 각 역할과 책임을 분명히 쪼갠 MVC+모듈 구조
- 에러/검증을 Validator와 상수 모듈로 완전 분리
- 통계 집계가 발생할 때마다 EventObserver에서 알림(event)으로 출력/후처리를 담당

### 👩‍💻 구현 책임 요약 (모듈별 상세 책임 추가)
- Lotto/LottoTicket: 불변성(중복X, 1~45, 6개), 방어복사
- TicketFactory: 번호 생성 규칙과 검증(중복·범위·정렬 책임)
- Validator: 입력값 모든 예외 처리 및 검증
- WinningStrategy: 각 티켓별 등수 판정 및 보너스 포함 규칙 전체 관리
- ResultCalculator: 통계 집계, 수익률(소수점 둘째자리) 계산
- EventObserver: 통계 집계마다 알림 처리/확장 및 후처리 기능

***

## 🔍 패턴, 순수 함수, 설계 의도

### 1. 불변성 실험에서 → 패턴 기반 구조, 순수 함수로의 확장

이전 미션에서는 **불변성(immutable)** 중심의 설계 실험을 진행했습니다.  
이를 통해 코드의 안정성, 테스트 용이성, 부작용 없는 설계의 장점 뿐만 아니라,  
현실적인 생산성과 생태계 특성 사이의 균형 필요성도 확인했습니다.

이번에는 이런 경험을 바탕으로, **유지보수성과 확장성에 중점을 둔 소프트웨어 구조**를 적용했습니다.

### 2. 주요 설계 목표와 패턴 적용

- **Factory 패턴**  
  → 객체 생성(번호/티켓 등) 책임 분리  
  → 생성과 사용의 분리로 기능 수정과 테스트가 쉽게 됨

- **Strategy 패턴**  
  → 비즈니스 로직(등수 판정, 수익률 등)을 규칙별 분리  
  → 규칙 변경에도 구조 수정 최소화

- **Observer 패턴**  
  → 통계 집계 등 주요 상태 변화시 알림/후처리 담당  
  → 관심사 분리, 기능 확장에 유리

### 3. 패턴과 순수 함수 결합

- 패턴을 적용해도 **핵심 로직(번호 생성, 판정 등)은 순수 함수**로 구현  
- 입력값 외의 데이터 의존성, 사이드이펙트 최소화  
- 컨트롤러/입출력/뷰만이 비순수 로직을 담당

### 4. 설계 과정에서의 변화

- **불변성 중심 단일 구조**에서 **패턴 기반 역할 분리**로 발전  
- 각 기능 단위별로 책임과 테스트를 분리  
- 요구사항 변경이나 예외/새 기능 추가에도 유연하게 대응  
- 데이터 안전성만이 아니라, "구조의 명확한 책임 분리"와 **실무 확장성**을 함께 고려  
- 코드 안전성과 예측성은 기본, 설계 패턴과 순수 함수 원칙을 통해  
  **유지보수, 확장, 협업까지 고려한 코드로 발전**

#### 결론  
이번 미션에서는 실제 소프트웨어 구조와 다양한 패턴, 순수 함수의 적용을 통해  
설계의 목적·장점·한계와 개선 가능성을 실전에서 실험하고 정리했습니다.

***

## 🚀 실행 예시

### ❌ 금액 입력 유효성
<img width="792" height="301" alt="스크린샷 2025-11-02 오후 5 06 20" src="https://github.com/user-attachments/assets/d4e2ea0c-7961-4e47-a615-667accd1f46e" />

### ✅ 정상 구매/티켓 발급
<img width="779" height="234" alt="스크린샷 2025-11-02 오후 5 06 35" src="https://github.com/user-attachments/assets/7121807d-c766-4b3a-a2c5-60e6e53d8b3e" />

### ❌ 당첨 번호 입력 오류 (개수 부족)
<img width="796" height="254" alt="스크린샷 2025-11-02 오후 5 07 01" src="https://github.com/user-attachments/assets/2e293169-fc9c-409c-ac09-ea3fc0b29cc0" />

### ❌ 당첨 번호 입력 오류 (중복값)
<img width="803" height="181" alt="스크린샷 2025-11-02 오후 5 07 24" src="https://github.com/user-attachments/assets/409665e5-605e-44d2-9ee0-5e5b19dedfd7" />

### ❌ 당첨 번호 입력 오류 (숫자 아님/범위 초과)
<img width="791" height="178" alt="스크린샷 2025-11-02 오후 5 07 49" src="https://github.com/user-attachments/assets/e2e50631-7a9f-44e4-aa51-9818a97a1772" />

### ❌ 보너스 번호 오류 (중복, 숫자 아님, 범위 밖)
<img width="805" height="300" alt="스크린샷 2025-11-02 오후 5 08 29" src="https://github.com/user-attachments/assets/9cc8da2c-a091-46c4-9f18-d659457de3b9" />

### ✅ 정상 입력, 결과 출력
<img width="770" height="451" alt="스크린샷 2025-11-02 오후 5 09 29" src="https://github.com/user-attachments/assets/91d16888-a06c-4bcd-aff4-132f82b15815" />

***

## 💭 학습정리 및 회고

- [회고](https://www.notion.so/3-29d1b5b802128077981addf4a14bdc07)
- [학습정리](https://www.notion.so/Factory-Strategy-Observer-29e1b5b8021280faa4bbca69993405cc)
