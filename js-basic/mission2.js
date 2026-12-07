// 5단계 수강생 명단을 배열로

const members = [
  ["이수영", "17", "토", true, true],
  ["김칸트", "30", "화", true, false],
  ["박건강", "70", "일", false, true],
  ["최하늘", "45", "수", false, false],
  ["정우주", "abc", "월", false, false],
];

// 1단계 변수 설정

const memberName = "이수영";
const ageText = "17";
const course = "수영기초";
const day = "토";
const isMember = "true";
const hasCoupon = "true";

console.log(
  `회원: ${memberName} / 나이:${ageText} / 강좌: ${course} (${day}요일)`,
);

// 2단계 if, elif, else를 사용해서 요금과 연령 구분
const age = Number(ageText);
// 기본 가격
let ageGroup = "성인";
let baseFee = 40000;
console.log(typeof ageText, typeof age);
if (age >= 65) {
  // 65세 이상이면 경로, 요금 30000원
  ageGroup = "경로";
  baseFee = 30_000;
} else if (age >= 20 && age <= 64) {
  // 20세 이상 64세 이하면 성인, 요금 60000원
  ageGroup = "성인";
  baseFee = 60_000;
} else {
  // 20세 미만은 청소년, 요금 40000원
  ageGroup = "청소년";
  baseFee = 40_000;
}
console.log(`구분: ${ageGroup} / 기본 요금: ${baseFee}`);

/**
3단계 주말반과 할인
switch 문을 사용해서 주말반 추가 요금 5000원 추가
*/

let fee = 0;
let isweekend = "평일";
switch (day) {
  case "토":
  case "일":
    isweekend = "주말";
    fee = baseFee + 5000 - (isMember ? (baseFee + 5000) * 0.1 : 0);
    break;
  default:
    fee = baseFee - (isMember ? baseFee * 0.1 : 0);
    isweekend = "평일";
}

// 할인 쿠폰 적용
fee = fee - (isMember && hasCoupon ? 5000 : 0);
// 수영기초 주말반 * 회원 -> 월 수강료 35500원
console.log(
  `${course} ${isweekend}반 * ${isMember ? "회원" : "비회원"} -> 월 수강료 ${fee}원`,
);

let months = 0;
let total = 0;
while (total <= 300_000) {
  total += fee;
  months++;
}
console.log(`${months}개월째에 누적 ${total}원으로 30만원 이상이 됩니다.`);

// 5번 문제 - 요금 규칙을 함수로 나누기
// 함수 선언문으로 함수 만들기

console.log(`선언보다 위에서 선언한 getBaseFee 값:${getBaseFee(age)}`); // getBaseFee 함수 선언보다 위에 호출해서 호이스팅 확인하기

function getBaseFee(age) {
  if (Number.isNaN(Number(age))) {
    return null;
  } else {
    if (age >= 65) {
      return 30_000;
    } else if (age >= 20 && age <= 64) {
      return 60_000;
    } else {
      return 40_000;
    }
  }
}

// 함수 표현식으로 함수 만들기

const getWeekendFee = function (day) {
  switch (day) {
    case "토":
    case "일":
      return 5_000;
    default:
      return 0;
  }
};
// applyDiscount(fee, isMember, (hasCoupon = false)); 확인 질문 답변용 코드, 호이스팅으로 인해 Referenceerror가 납니다.

// 화살표 함수 만들기
const applyDiscount = (fee, isMember, hasCoupon = false) =>
  isMember ? Math.round(fee * 0.9) - (hasCoupon ? 5_000 : 0) : fee;

// 함수 선언문으로 함수 만들기
function calcFee(memberName, ageText, day, isMember, hasCoupon) {
  if (getBaseFee(Number(ageText)) === null)
    console.log(`${memberName}: 나이를 확인해 주세요.`);
  else
    return console.log(
      `${memberName}: ${applyDiscount(
        getBaseFee(Number(ageText)) + getWeekendFee(day),
        isMember,
        hasCoupon,
      )}`,
    );
}
// 이수영(member의 0번째 배열) 수강료 출력
calcFee(
  members[0][0],
  members[0][1],
  members[0][2],
  members[0][3],
  members[0][4],
);
// 김칸트(member의 1번째 배열) 수강료 출력
calcFee(members[1][0], members[1][1], members[1][2], members[1][3]);

// 정우주(member의 4번째 배열) 수강료 출력
calcFee(
  members[4][0],
  members[4][1],
  members[4][2],
  members[4][3],
  members[4][4],
);
