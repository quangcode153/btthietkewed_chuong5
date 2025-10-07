function daoNguoc(n) {
  let soAm = n < 0;     // kiểm tra số âm
  n = Math.abs(n);      // lấy trị tuyệt đối
  let rev = 0;
  while (n > 0) {
    rev = rev * 10 + n % 10;
    n = Math.floor(n / 10);
  }
  return soAm ? -rev : rev; // nếu ban đầu âm thì trả về âm
}
let a=parseInt(prompt("nhập 1 số nguyên:"));
alert(`số nguyên của bạn sau khi đảo ngược là:${daoNguoc(a)}`);
