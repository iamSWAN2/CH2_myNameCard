const like = document.querySelector("#like");
const count = document.querySelector("#count");

// 좋아요 누적 변수
let likes = 0;

// 버튼 클릭 이벤트 선언
like.addEventListener("click", (event) => {
  likes += 1; // likes++;
  // 출력
  count.textContent = likes;
  console.log(event.type, event.target.id);
});

const memo = document.querySelector("#memo");
const len = document.querySelector("#len");

memo.addEventListener("input", (e) => {
  len.textContent = `${e.target.value.length}/50`;
});
