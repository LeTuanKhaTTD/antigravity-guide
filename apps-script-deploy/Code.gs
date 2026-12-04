/**
 * Google Apps Script Web App Entrypoint
 * Dự án: Cẩm nang Google Antigravity × Google Workspace
 *
 * Cách triển khai nhanh (Deploy):
 * 1. Tạo dự án mới tại https://script.google.com
 * 2. Dán nội dung file này vào `Code.gs`
 * 3. Bấm dấu (+) bên cạnh mục Files → chọn HTML → đặt tên chính xác là `Index` (tạo ra `Index.html`)
 * 4. Dán toàn bộ nội dung file `Index.html` vào đó rồi bấm Lưu (Ctrl + S)
 * 5. Bấm nút "Triển khai" (Deploy) → "Tùy chọn triển khai mới" (New deployment)
 *    - Chọn loại (Select type): Ứng dụng web (Web app)
 *    - Thực thi dưới dạng (Execute as): Tôi (Me)
 *    - Người có quyền truy cập (Who has access): Bất kỳ ai (Anyone) hoặc nội bộ tổ chức của bạn
 * 6. Bấm "Triển khai" (Deploy) và mở link Web App nhận được!
 */

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Hướng dẫn sử dụng Google Antigravity – Tự động hóa Google Apps Script, Sheets & Slides')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
