// Có đặt BASE_URL thì dùng, không thì chạy trên CRM 
let BASE_URL = undefined; // giả sử chưa đặt BASE_URL
const baseUrl = process.env.BASE_URL ?? 'https://crm.anhtester.com';
console.log(`Môi trường test: ${baseUrl}`);

