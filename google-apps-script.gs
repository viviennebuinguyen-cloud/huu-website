/**
 * GOOGLE APPS SCRIPT CHO GOOGLE SHEET CỦA 【 HƯU — 休 】
 * 
 * Cách dùng:
 * 1. Mở Google Sheet bạn muốn lưu đơn -> Tiện ích mở rộng (Extensions) -> Apps Script.
 * 2. Xóa code mẫu cũ, dán toàn bộ đoạn code này vào và bấm Lưu.
 * 3. Bấm "Triển khai" (Deploy) -> "Tạo bản triển khai mới" (New deployment).
 *    - Chọn loại: Ứng dụng web (Web app)
 *    - Thực thi với tư cách: Tôi (Me)
 *    - Người có quyền truy cập: Bất kỳ ai (Anyone)
 * 4. Sao chép URL Web App nhận được và dán vào GOOGLE_SCRIPT_URL trong file config.js.
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var raw = e.postData && e.postData.contents ? e.postData.contents : "{}";
    var data = JSON.parse(raw);

    // Tự động tạo dòng tiêu đề nếu trang tính đang trống
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Thời gian gửi (VN)",
        "Tên / Biệt danh Anam",
        "Link Facebook",
        "Điểm bắt đầu",
        "Điểm kết thúc",
        "Thời lượng",
        "Loại phòng",
        "Nhánh Tỉnh Thức",
        "Hình thức tiếp chuyện",
        "Ngôn ngữ muốn dùng",
        "Cường độ sử dụng HĐA",
        "Vạch rõ giới hạn",
        "Cara đã chọn",
        "Bối cảnh giấc mơ trên vé"
      ]);
      sheet.getRange(1, 1, 1, 14).setFontWeight("bold");
      sheet.setFrozenRows(1);
    }

    var timestampVN = Utilities.formatDate(
      new Date(),
      "Asia/Ho_Chi_Minh",
      "dd/MM/yyyy HH:mm:ss"
    );

    sheet.appendRow([
      timestampVN,
      data.anamName || "",
      data.facebookLink || "",
      data.startTime || "",
      data.endTime || "",
      data.durationLabel || "",
      data.roomType || "",
      data.awakeMode || "-",
      data.conversationMode || "",
      data.language || "",
      data.hdaIntensity || "",
      data.boundaries || "-",
      data.caraChoice || "",
      data.dreamContext || "-"
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, message: "Đã lưu vé vào Google Sheet" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, service: "Hưu — 休 Ticket Receiver" }))
    .setMimeType(ContentService.MimeType.JSON);
}
