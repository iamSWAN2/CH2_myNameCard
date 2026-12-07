// 1. 주문 목록을 담을 `orders`를 빈 배열로 선언하세요. 새 배열로 바꿔 넣으므로 `let`을 씁니다.
let orders = [];
// 2. 폼 요소를 `form` 변수에 저장한 뒤 `submit` 이벤트를 등록하고 `event.preventDefault()`로 새로고침을 막으세요.
// 3. `Object.fromEntries(new FormData(form))`로 입력값을 객체 `data`로 만드세요.
// 4. **객체 스프레드**로 `data`에 주문번호 `no`(`orders.length + 1`)를 더한 `order` 객체를 만드세요.
// 5. **배열 스프레드**로 기존 `orders`에 `order`를 더한 새 배열을 만들어 `orders`에 다시 넣으세요. `push()`를 쓰지 않습니다.
// 6. `#order-msg`에 `김칸트님, 카페라떼 2잔 주문 완료! (주문번호 1)` 형식으로 표시하세요.
// 7. `createElement`로 `<li>`를 만들어 `#1 김칸트 - 카페라떼 x 2` 형식으로 `#order-list`에 추가하세요.
// 8. 콘솔에 `orders.length`와 `typeof order.qty`를 출력하세요.
const form = document.querySelector("#order-form");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // 2번 문항
  const data = Object.fromEntries(new FormData(form)); // 3번 문항
  const order = { ...data, no: orders.length + 1 }; // 4번 문항
  orders = [...orders, order]; // 5번 문항
  const orderMsg = document.querySelector("#order-msg"); // 6번 문항
  orderMsg.textContent = `${order.customer}님, ${order.menu} ${order.qty}잔 주문 완료! (주문번호 ${order.no})`;
  const ordered = document.createElement("li"); // 7번 문항
  ordered.textContent = `#${order.no} ${order.customer} - ${order.menu} x ${order.qty}`;
  const orderedList = document.querySelector("#order-list");
  orderedList.appendChild(ordered);
  console.log(orders.length, typeof order.qty); // 8번 문항
  form.reset();
});
// 9. `form.reset()`으로 입력칸을 비우세요.

// **확인 시나리오:** ① 김칸트 · 카페라떼 · 2잔 주문 → ② 이자바 · 아메리카노 · 1잔 주문
