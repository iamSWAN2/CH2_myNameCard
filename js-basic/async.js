// console.log("1. 시작");
// // web API 비동기
// setTimeout(() => console.log("타이머 (1000ms)"), 1000);
// console.log("2. 종료");

// Promise : 비동기로 실행된 작업이 끝난 후에 그 결과를 돌려주는 역할

// const success = new Promise((resolve, reject) => {
//   // 비동기 로직처리 (시간이 많이 소모되는 작업, 서버에 1년치 데이터 요청)
//   setTimeout(() => resolve("작업실패"), 1000);
// });

// console.log("Promise 생성:", success);

// // then 콜백
// success
//   .then((result) => {
//     console.log("작업 완료 후 처리: ", result);
//     console.log("Promise의 상태: ", success); // fulfilled
//   })

//   // catch 콜백
//   .catch((error) => {
//     console.log("작업실패 후 처리: ", error);
//     console.log("Promise 상태: ", success); // rejected
//   })
//   .finally(() => console.log("비동기 처리 완료"));'';

// async / await
// async 함수
async function getScore() {
  return 100;
}

/**
    async function 함수명(){ 
    await 실행로직(); // 시간이 많이 소모되는 로직 (비동기 방식)
    }
 */

async function main() {
  // Promise가 완료될 때 까지 이함수의 실행을 기다린다
  //   const score = await getScore();
  //   console.log(score);
  const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
  // ahTTP 상태 코드 출력
  console.log(response.status);
  const user = await response.json();
  console.log(user.name);
}

// 비동기 호출
main();

// const result = getScore();
// console.log(result);
