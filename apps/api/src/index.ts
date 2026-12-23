import express from "express";
// Import schema hợp đồng chung từ @helpdesk/shared để API và Web dùng cùng một cấu trúc dữ liệu.
import { healthResponseSchema } from "@helpdesk/shared";

const app = express();

// process.env.PORT luôn có kiểu string | undefined nên ép về number để truyền vào app.listen().
const port = Number(process.env.PORT ?? 3001);

// Route kiểm tra server sống; dùng `_req` để báo hiệu tham số request hiện chưa dùng.
app.get("/health", (_req, res) => {
  // Dùng .parse() để kiểm chứng dữ liệu trả về khớp đúng hợp đồng ở runtime (bắt lỗi sớm nếu sửa nhầm field/kiểu).
  const payload = healthResponseSchema.parse({
    status: "ok",
    // Tạm để "down" vì Bước 7 mới nối PostgreSQL và chạy `SELECT 1`.
    db: "down",
    timestamp: new Date().toISOString(),
  });

  res.status(200).json(payload);
});

app.listen(port, () => {
  console.log(`[api] listening on http://localhost:${port}`);
}); 