/** 호이스팅(Hoisting)

변수선언;
함수선언;
변수사용;
함수호출;
*/
console.log(a);
var a = "전역변수";
// 2. let / const : 호이스팅 되고 초기화 안 됨
let bb = 20;
console.log(bb); // let 변수는 선언 되기 전에 읽으면 ReferenceError가 난다.

// 3. function : 함수 전체가 호이스팅 된다. 정상 실행
getData();
function getData() {
  console.log("Data...");
}
// 4. Arrow Function : Hoisting 불가
const login = () => {
  console.log("로그인 성공");
};
login();

// 함수 Function
/**
    function 함수명 (파라메타명, ...) {
    return 값;
    }
*/
function getWeatherData() {
  const b = "오늘 날씨";
  if (true) {
    const c = "if문 내에서 선언된 변수 ";
    console.log(b);
    console.log(c);
  }
}

getWeatherData();

console.clear();

// 함수 파라메터
function add(a, b) {
  let sum = a + b;
  return sum; // return a + b;
}

let result = add(10, 20);
console.log(result);

console.log(add(5, 2));
console.clear();

// 함수 표현식
const sub = function (a, b) {
  return a - b;
};

console.log("뺄셈 연산 : 함수 표현식", sub(10, 5));

// 화살표 함수 (Arrow Function)
console.clear();

const mul = (a, b) => a * b;

console.log("화살표 함수 : ", mul(10, 5));
console.clear();
// 기본 값
function loginWithId(userId = "방문자") {
  console.log(userId, "로그인 성공하셨습니다.");
}

loginWithId("zack");
loginWithId();

function divide(a, b) {
  if (b === 0) return null;
  return a / b;
}

// 널 병합 연산자 ??
// () ?? () 왼쪽이 null 이면 오른쪽을 반환
console.log(divide(10, 2) ?? "0으로 나눌수 없습니다.");

// 콜백 함수 (Callback Function)
// 함수를 파라메터로 전달

function repeat(time, action) {
  for (let i = 0; i < time; i++) {
    action(i);
  }
}

// repeat(5, 함수)

repeat(5, (n) => console.log(`${n} 번째 실행`));

function actionFunc(n) {
  console.log(`${n} 번째 실행`);
}
// actionFunc(10);

const fruits = ["사과", "바나나"];

console.log(fruits);
fruits.push("포도"); // Array 마지막에 추가
console.log(fruits);
fruits.unshift("딸기"); // Array 맨 앞에 추가
console.log(fruits);
console.log(fruits.length, fruits[2], fruits.at(-1));
// indexOf("검색할값") 없는 경우 -1 이 리턴
console.log(fruits.indexOf("사과"));
console.log(fruits.indexOf("망고"));

console.log(fruits.includes("망고"));

// slice(from, to) : 특정 영역을 짤라서 새로운 배열(from, to-1)로 반환
const copyArray = fruits.slice(1, 3);
console.log(copyArray);

// 객체
console.clear();

const user = {
  name: "이수환",
  age: 30,
  skills: ["HTML", "Javascript", "DB"],
};

// 객체 -> JSON 문자열 변경 : stringity (직렬화 Serialize)
const jsonStr = JSON.stringify(user);
console.log(typeof jsonStr, jsonStr);

// JSON 문자열을 -> 객체(object) : parse (역직렬화 Deserialize)
const backObj = JSON.parse(jsonStr);
console.log(backObj.name, backObj.age, backObj.skills[1]);

console.log(user.name, user.age, user.skills[0]);

// 없는 키 추가
user.email = "soo@aaa.com"; // 추가
user.age = 28; // 수정
delete user.email; // 삭제

user.skills.push("TS"); // 객체의 배열 속성에 추가
console.log(user.skills);

const products = [
  { name: "키보드", price: 3000, stock: 3 },
  { name: "마우스", price: 5000, stock: 0 },
  { name: "모니터", price: 12000, stock: 10 },
];

let total = 0;
const soldOut = [];
for (const p of products) {
  total += p.price * p.stock;
  if (p.stock === 0) soldOut.push(p.name);
}

console.log(`재고 금액 합계: ${total.toLocaleString()}원`);
console.log(`품절 상품 : ${soldOut}`);
let emptyBox = null;
console.log(typeof emptyBox);
