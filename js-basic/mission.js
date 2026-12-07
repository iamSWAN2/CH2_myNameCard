// 5단계 수강생 명단을 배열로

const members = [
  ["이수영", "17", "토", true, true],
  ["김칸트", "30", "화", true, false],
  ["박건강", "70", "일", false, true],
  ["최하늘", "45", "수", false, false],
];

// 1단계 변수 설정

const memberName = "이수영";
const ageText = "17";
const courseName = "수영기초";
const day = "토";
const isMember = "true";
const hasCoupon = "true";
const couponFee = 5_000;

console.log(
  `회원: ${memberName} / 나이:${ageText} / 강좌: ${courseName} (${day}요일)`,
);

// 2단계 if, elif, else를 사용해서 요금과 연령 구분
let age = Number(ageText);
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
switch (day) {
  case "토":
  case "일":
    weekendFee = 5_000;
    fee = baseFee + weekendFee;
    break;
  default:
    weekendFee = 0;
}
console.log(
  `수영기초 주말반 * 회원 -> 월 수강료 ${Math.round((totalFee = fee * 0.9 - couponFee))}원`,
);
let monthFee = 0;
// 4단계 누적 수강료
for (let i = 1; i <= 6; i++) {
  monthFee += totalFee;
  console.log(`${i}개월: ${monthFee}원`);
}
let months = 0;
let total = 0;
while (total <= 300_000) {
  total += totalFee;
  months++;
}
console.log(`${months}개월째에 누적 ${total}원으로 30만원 이상이 됩니다.`);
