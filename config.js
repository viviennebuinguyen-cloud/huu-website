/**
 * Cấu hình website 【 HƯU — 休 】
 * Bạn chỉ cần chỉnh file này khi kết nối Google Sheet hoặc bật/tắt chế độ test.
 */
window.HUU_CONFIG = {
  // Dán đường link Web App của Google Apps Script vào giữa hai dấu nháy kép dưới đây:
  GOOGLE_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbzd7NRae5mGKi8wQjmXgRxBgwGL98XJKXgD5VRXRCXIMM8XH-dXpNP_RA4gSvJi7rnPeA/exec",

  // true = Chỉ mở gửi đơn vào Thứ Sáu trong khung giờ 18:00 - 23:59 (theo giờ Việt Nam GMT+7)
  // false = Mở gửi đơn mọi lúc
  STRICT_FRIDAY_ONLY: false,
  OPEN_START_HOUR: 18,
  OPEN_END_HOUR: 23, // Mở đến hết 23:59:59

  // true = Hiện công tắc nhỏ "Mở khóa tạm để test" khi chưa phải Thứ Sáu (dùng để kiểm tra trước khi ra mắt)
  // Khi chính thức ra mắt cho khách, đổi thành false để ẩn công tắc này đi.
  SHOW_OWNER_TEST_TOGGLE: false,
};
