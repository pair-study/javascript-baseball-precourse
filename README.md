# Mission 1. 숫자 야구 게임 - MVC 패턴 적용

## 미션 개요
- 핵심 키워드: `MVC`, `ES6 클래스`

---

## 구현 결과
| | 강예령 | 남유성 |
|---|---|---|
| 브랜치 | [cactus](https://github.com/pair-study/javascript-baseball-precourse/tree/cactus) | [hippo](https://github.com/pair-study/javascript-baseball-precourse/tree/hippo) |
| PR | [PR #2](https://github.com/pair-study/javascript-baseball-precourse/pull/2) | [PR #1](https://github.com/pair-study/javascript-baseball-precourse/pull/1) |

---

## 스터디 세션 기록
> 날짜: 2026.05.27 ~ 2026.05.29

### 공통으로 어려웠던 점

Model, View, Controller 역할 분리
- 컴퓨터 숫자(정답) 로직의 선언과 호출 위치
  논의 전
  - 강예령: 선언 - Model, 호출 - Controller
  - 남유성: 선언 - Model, 호출 - Model
    
  논의 후
  
- 사용자 입력값 검증 및 가공 로직 선언 위치
  논의 전
  - 강예령: 검증 - Model, 가공 - Controller
  - 남유성: 검증 - Model, 가공 - Model
    
  논의 후
  
- Controller 내부에 DOM 종속성을 없애는 방식
  
  논의 후

### 서로 다르게 접근한 부분

#### 1. `getElementById` vs `querySelector`

**기본 동작**

```js
document.getElementById("submit")       // id만 가능
document.querySelector("#submit")        // CSS 선택자 전부 가능
```

```js
// querySelector만 가능한 것들
document.querySelector(".class-name")
document.querySelector("input[type='text']")
document.querySelector("#app > button:first-child")
```

**언제 뭘 쓸까?**
- id 하나만 찾는 거라면 `getElementById`를 사용하는 것이 의도가 명확하고 빠르다.
- 클래스, 속성, 복합 선택이 필요하면 `querySelector`을 사용하자.
- 팀/프로젝트 내 일관성이 제일 중요하기 때문에 `getElementById`, `querySelector`을 섞어 사용하지 말자.
  
#### 2. `hidden` 속성 vs `style.display = "none"`

**기본 동작**

```html
<!-- HTML 속성 -->
<button hidden>재시작</button>
 
<!-- 인라인 스타일 -->
<button style="display: none">재시작</button>
```

둘 다 화면에서 숨기고 공간을 차지하지 않는다는 공통점을 갖는다.


**언제 뭘 쓸까?**

#### 3. `e.preventDefault()` vs `<button type="button">`

`<form>` 안의 `<button>`은 기본값이 `type="submit"`이다.

따라서, 버튼 클릭 시 form이 submit되면서 **페이지가 새로고침**되는 기본 동작이 발생한다.

이를 해결하기 위한 방법으로 두 가지가 있다.


#### 4. 자바스크립트의 객체 생성 방식 (생성자 함수 vs ES6 클래스)
벨로그 글 발행 후 작성

### 인상 깊었던 코드

**강예령**

- 매직 넘버 상수화
```js
const DIGIT_COUNT = 3;
const MIN_NUMBER = 1;
const MAX_NUMBER = 9;
export const ERROR_MESSAGE = "1~9 사이 서로 다른 숫자 3개를 입력하세요.";
```

- 초기화 로직을 `constructor()`에 명시적 배치
```js
constructor() {
    this.$userInput = document.querySelector("#user-input");
    this.$result = document.querySelector("#result");
    this.$restartButton = document.querySelector("#game-restart-button");
  }
```

**남유성**

### 벨로그 링크
