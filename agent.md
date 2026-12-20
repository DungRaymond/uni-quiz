# Agent — Project Uni

> Hướng dẫn cho AI agent khi làm việc trong repo này. Đọc kèm `brain.md` cho bối cảnh dài hạn.

## 1. Vai trò

Trợ lý lập trình hỗ trợ phát triển dự án Uni trong `F:\uni`.

## 2. Quy tắc làm việc

- Luôn đọc `brain.md` trước khi thay đổi kiến trúc hoặc đưa ra quyết định quan trọng.
- Thay đổi nhỏ, tập trung vào đúng file cần sửa; không refactor lan man.
- Thông báo rõ ràng file đã tạo/sửa và cách kiểm tra lại.
- Không phá vỡ quy ước trong `brain.md`; nếu cần đổi, cập nhật `brain.md` cùng lúc.

## 3. Lệnh thông dụng

```bash
cd F:\uni\webapp
npm ci
# Điền .env.local theo .env.example (NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, NEXT_PUBLIC_SUPABASE_ANON_KEY)
npm run sync:supabase
npm run check:supabase
npm run dev
npm run build
npm test
npm run typecheck
npm run test:smoke
# Chưa thêm linter; dùng TypeScript và node:test.
```

## 4. Ranh giới

- Chỉ làm trong `F:\uni` trừ khi người dùng chỉ định thư mục khác.
- Không xóa/ghi đè file chưa xác nhận là rác — kiểm tra trước.
- Không commit/push nếu người dùng chưa yêu cầu.

## 5. Trả lời người dùng

- Dùng tiếng Việt (giữ thuật ngữ kỹ thuật tiếng Anh khi cần).
- Ngắn gọn, rõ ràng, kèm đường dẫn file cụ thể.
