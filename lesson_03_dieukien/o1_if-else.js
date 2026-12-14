// let color = "blue";

// if (color === "blue") {
//     console.log("đi tiếp");
// }
// else if (color === "red") {
//     console.log("dừng lại");
// }
// else if (color === "yellow") {
//     console.log("đi chậm lại");
// }
// else {
//     console.log("chạy từ từ quan sát");
// }

// const expectedTitle = 'Perfex CRM | Anh Tester Demo - Login';
// const actualTitle = 'Perfex CRM | Anh Tester Demo - Login'; // giá trị lấy từ trang

// const isTitleCorrect = actualTitle === expectedTitle;

// if (isTitleCorrect) {
//   console.log('PASS: tiêu đề trang đăng nhập đúng');
// } else {
//   console.log('FAIL: tiêu đề trang đăng nhập sai');
//   console.log(`  Mong đợi: "${expectedTitle}"`);
//   console.log(`  Thực tế : "${actualTitle}"`);
// }


// let ENV = "dev";
// let URL = "";

// if (ENV === "dev") {  
//     URL = "https://dev.example.com";
// }
// else if (ENV === "staging") {
//     URL = "https://staging.example.com";
// }
// else if (ENV === "prod") {
//     URL = "https://www.example.com";
// }
// else {
//     console.log("Không xác định được môi trường");
// }

// // Đời thường: đủ 18 tuổi thì mua vé người lớn, chưa đủ thì vé trẻ em
// const tuoi = 20;

// // Cách 1: if...else, phải dùng let và mất 6 dòng
// let loaiVe;
// if (tuoi >= 18) {
//   loaiVe = 'vé người lớn';
// } else {
//   loaiVe = 'vé trẻ em';
// }
// console.log(loaiVe);

// // Cách 2: toán tử 3 ngôi, 1 dòng và dùng được const
// const loaiVeGon = tuoi >= 18 ? 'vé người lớn' : 'vé trẻ em';
// console.log(loaiVeGon);

// // Automation: đổi true/false thành chữ để ghi log
// const isTitleCorrect = false;
// const result = isTitleCorrect ? 'PASS' : 'FAIL';
// console.log(`Kiểm tra tiêu đề: ${result}`);

let number1 = 10;
let number2 = 20;
let number3 = 30;
console.log(`Số lớn nhất là: ${number1 > number2 ? (number1 > number3 ? number1 : number3) : (number2 > number3 ? number2 : number3)}`);
