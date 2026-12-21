# Uni · Hệ thống luyện tập & thi thử Đại học

Next.js `16.4.6` (App Router) + React `19.3.1` + TypeScript `5.9`. CSS thuần, KaTeX hiển thị công thức toán/hóa nội tuyến.

## 5 bộ môn đang hoạt động (1.852 câu khả dụng)

- **Khối Y – Dược:**
  - **Lý – Dược** (`ly-duoc`): **140 câu** trắc nghiệm A–D (nguồn Supabase `id=like.ly-duoc-*`).
  - **Lý – Dược · Nâng cao & Đánh đố** (`ly-duoc-hard`): **315 câu** (7 chương × 45 câu, JSON tĩnh).
  - **Hóa vô cơ – Dược** (`hoa-vo-co`): **628 câu nguồn / 627 câu khả dụng** (loại trừ câu `#20`), gồm **462 câu trắc nghiệm A–D** + **165 câu tự luận điền kết quả** (số nguyên & số thập phân), chia **7 chương** (JSON tĩnh).
  - **Module Y Dược (YDCS1 – P1)** (`modul-y-duoc`): **420 câu** (6 chương, JSON tĩnh).
- **Khối Đại cương:**
  - **Pháp luật đại cương** (`pldc`): **350 câu** (6 chương, nguồn Supabase `data->>subject=eq.pldc&id=like.pldc-chat-*`), kèm sơ đồ tư duy OOP tại `/pldc/mindmap`.
- **Tạm ngưng:** **Pháp luật đại cương · Nâng cao & Đánh đố** (`pldc-hard`, 600 câu) tạm gỡ khỏi giao diện và API theo kế hoạch (vẫn lưu giữ dữ liệu tại `data/pldc-hard*`).

## Trạng thái rà soát giải thích `pldc`

- Ngân hàng `pldc` hiện có đủ **350/350 câu** và đã đồng bộ với Supabase.
- Câu `pldc-chat-162` đã được nâng cấp giải thích theo hướng nêu rõ **why/when/where/which**: lý do đáp án đúng, thời điểm văn bản mới có hiệu lực, phạm vi chỉ bãi bỏ Điều 8 và lý do các phương án còn lại sai.
- Audit heuristic toàn bộ 350 câu đã xác định **240 ứng viên** cần đọc/rà soát sâu hơn; **85 câu** chưa có tín hiệu nhân quả rõ ràng theo heuristic. Đây là danh sách sàng lọc, không phải kết luận tự động rằng các câu đều sai.
- Việc chuẩn hóa explanation hàng loạt chưa thực hiện; cần rà soát thủ công theo chủ đề, bảo toàn đáp án đúng và căn cứ pháp lý hiện hành trước khi sync tiếp.

## Chạy local

Yêu cầu Node.js `22.9+` (khuyến nghị Node.js `24 LTS`) và Python 3 (nếu cần chạy script kiểm tra/import Hóa vô cơ).

```powershell
Set-Location 'F:\uni\webapp'
npm.cmd ci
# Điền .env.local theo .env.example trước khi kiểm tra Supabase.
npm.cmd run check:supabase
npm.cmd run dev
```

Mở `http://localhost:3000` (và `/pldc/mindmap` hoặc `/mindmap/<subject>` cho sơ đồ tư duy hướng đối tượng của từng môn đang hoạt động).

## Tính năng học & thi thử

- **Rút đề thông minh theo tiến độ (`localStorage`):** Mỗi lượt rút tối đa **40 câu** chưa làm trong ngân hàng đã chọn (`sampleUnseenQuestions`), tách riêng theo môn, theo chương và theo dạng câu (ở môn Hóa vô cơ: *Tất cả / Trắc nghiệm A–D / Tự luận điền kết quả*).
- **Tự luận điền kết quả (`hoa-vo-co`):** Hỗ trợ nhập số nguyên và số thập phân với dấu `,` hoặc `.` (ví dụ `4,76` hoặc `4.76`), hiển thị đơn vị và đối chiếu theo dung sai chuẩn xác.
- **Chế độ luyện tập tức thì:** Chấm và hiện giải thích đúng + giải thích lý do sai cho từng phương án ngay sau khi chọn/nhập.
- **Chế độ thi thử:** Đếm ngược **20 phút** hoặc **30 phút**, chấm điểm tự động thang 10 và xem lại chi tiết bài làm.
- **Cache thiết bị:** `GET /api/quiz/bank?subject=<id>` trả dữ liệu kèm `ETag` (`Cache-Control: no-store`). Khi ngoại tuyến hoặc lỗi mạng, app giữ nguyên cache đã tải trước đó.

## Kiểm tra và build dữ liệu

```powershell
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
npm.cmd run test:smoke
```

Kiểm tra / tái tạo từng ngân hàng câu hỏi:

```powershell
npm.cmd run check:questions       # Lý – Dược (140 câu -> supabase/seed.sql)
npm.cmd run check:ly-duoc-hard    # Lý – Dược nâng cao (315 câu)
npm.cmd run check:modul-y-duoc    # Module Y Dược (420 câu)
npm.cmd run check:pldc-hard       # PLDC nâng cao (600 câu)
python scripts/import-hoa-vo-co.py --check   # Hóa vô cơ (627/628 câu khả dụng)
```

Bộ test hiện có **42 unit test** (`tests/*.test.mjs`) và **production smoke test** (`tests/smoke.mjs`, chạy với mock Supabase riêng `tests/supabase-mock.mjs` và kiểm tra toàn bộ công thức KaTeX lẫn rò rỉ client bundle).

## Supabase

- Migration nằm tại `supabase/migrations/` (`001_quiz_schema.sql` và `002_import_question_bank.sql`).
- Hai bảng `public.questions` và `public.question_answer_keys` bật RLS, chặn hoàn toàn `anon` và `authenticated`; chỉ Next.js server dùng `SUPABASE_SERVICE_ROLE_KEY`.
- `npm.cmd run sync:supabase` upsert bộ `ly-duoc` (140 câu) qua RPC `import_question_bank` và đối chiếu từng trường.
- `supabase/seed-pldc-chat.sql` chứa seed SQL gốc cho 320 câu `pldc-chat`; chạy thêm `supabase/seed-pldc-chat-coverage.sql` để nạp 30 câu bổ sung về các khoảng trống chương 4–6 và phòng, chống tham nhũng.
- Trạng thái live hiện tại (`rjlcdoysrroxgyzqufno.supabase.co`): đã đồng bộ đủ **490 câu** (`140 ly-duoc` + `350 pldc-chat`), xác minh qua `npm.cmd run check:supabase`.

## Deploy Vercel

- Repository Git: `https://github.com/DungRaymond/uni-quiz.git` (root repo là `webapp`).
- Framework Preset: **Next.js**, Install Command: `npm ci`, Build Command: `npm run build`, Node.js: `24.x`.
- Cấu hình Environment Variables trên Vercel: `NEXT_PUBLIC_SUPABASE_URL` (hoặc `SUPABASE_URL`) và `SUPABASE_SERVICE_ROLE_KEY`. Không commit `.env.local` hoặc `node_modules`.
