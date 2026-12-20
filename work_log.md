# Work Log — Uni Quiz Webapp

> Nhật ký trạng thái hiện tại và lịch sử các cột mốc chính của dự án tại `F:\uni\webapp` (cập nhật: 2026-12-20).

## 1. Tổng quan kiến trúc hiện tại

- **Stack:** Next.js `16.4.6` (App Router, Turbopack), React `19.3.1`, TypeScript `5.9`, CSS thuần (`app/globals.css`), KaTeX `0.19.1` (`app/rich-text.tsx`).
- **Route chính:**
  - `/`: Trang chọn môn, chọn chương, lọc dạng câu (khi môn có nhiều dạng), bật/tắt chế độ thi thử và làm bài trực tiếp (`app/home.tsx`, `app/quiz.tsx`).
  - `/pldc/mindmap`: Sơ đồ tư duy SVG tương tác theo hướng đối tượng (OOP) và bao đóng (closure) cho môn Pháp luật đại cương (`app/pldc/mindmap/page.tsx`, `lib/pldc-mindmap.mjs`).
  - `GET /api/quiz/bank`: Trả dữ liệu câu hỏi công khai và khóa đáp án/giải thích kèm `ETag` (`Cache-Control: no-store`) cho bộ nhớ cache cục bộ của trình duyệt (`lib/question-cache.mjs`).
- **Cơ chế luyện tập & thi thử:**
  - Luyện tập tự học: Rút tối đa **40 câu/lượt** chưa từng làm bằng `sampleUnseenQuestions` lưu vết trong `localStorage` theo môn, theo chương và theo dạng câu (`mode-choice` / `mode-form`) để không lặp câu cho đến khi phủ hết ngân hàng.
  - Tự luận điền kết quả (`FormQuestion`): Hỗ trợ số nguyên (`type: 'integer'`) và số thập phân (`type: 'number'`), nhập được dấu `,` hoặc `.` cùng dấu trừ Unicode, hỗ trợ đơn vị (`unit`) và dung sai (`tolerance`), kiểm chứng bằng `validInputFields` / `matchFieldAnswer` / `formatFieldAnswer` (`lib/question-fields.mjs`).
  - Chế độ thi thử (`mockExam`): Đồng hồ đếm ngược **20 phút** hoặc **30 phút**, chấm điểm tự động theo thang 10 và xem lại từng câu (`lib/mock-exam.mjs`, `lib/quiz-time.mjs`).

## 2. Hiện trạng 6 bộ ngân hàng câu hỏi

Tổng quy mô hiện tại: **2.422 câu khả dụng** (2.423 câu nguồn, trong đó `hoa-vo-co` giữ nguyên câu `#20` ở trạng thái loại trừ `active: false`).

### Khối Y – Dược (`group: 'y-duoc'`)

| ID | Tên môn | Nguồn runtime | Tổng nguồn | Khả dụng | Cơ cấu / Chương |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `ly-duoc` | Lý – Dược | Supabase (`id=like.ly-duoc-*`) | 140 | **140** | 140 câu trắc nghiệm A–D (`F:\uni\lý-dược\ngan_hang_cau_hoi_ly_duoc.md` -> `supabase/seed.sql`) |
| `ly-duoc-hard` | Lý – Dược · Nâng cao & Đánh đố | Static JSON (`data/ly-duoc-hard-bank.json`) | 315 | **315** | 7 chương × 45 câu trắc nghiệm A–D (`data/ly-duoc-hard/ch1..ch7*.json`) |
| `hoa-vo-co` | Hóa vô cơ – Dược | Static JSON (`data/hoa-vo-co-bank.json`) | 628 | **627** | **462 trắc nghiệm A–D + 165 tự luận điền kết quả**, chia 7 chương (`94 / 124 / 81 / 84 / 75 / 84 / 85`); đồng bộ với `F:\uni\hoa-vo-co-duoc-quiz.csv` |
| `modul-y-duoc` | Module Y Dược (YDCS1 – P1) | Static JSON (`data/modul-y-duoc-bank.json`) | 420 | **420** | 6 chương (`60 / 65 / 65 / 65 / 75 / 90`) trắc nghiệm A–D (`data/modul-y-duoc/ch1..ch6*.json`) |

### Khối Đại cương (`group: 'dai-cuong'`)

| ID | Tên môn | Nguồn runtime | Tổng nguồn | Khả dụng | Cơ cấu / Chương |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `pldc` | Pháp luật đại cương | Supabase (`data->>subject=eq.pldc&id=like.pldc-chat-*`) | 320 | **320** | 6 chương (`52 / 52 / 52 / 52 / 52 / 60`), 100% có `optionExplanations`, 0 từ viết tắt (`supabase/seed-pldc-chat.sql`) |
| `pldc-hard` | Pháp luật đại cương · Nâng cao & Đánh đố | Static JSON (`data/pldc-hard-bank.json`) | 600 | **600** | 5 chương × 120 câu trắc nghiệm bẫy/tình huống, 0 từ viết tắt (`data/pldc-hard/ch1..ch5*.json`) |

## 3. Nhật ký công việc gần nhất (2026-12-20)

- **Commit `3019fa0` (`origin/main`):**
  - Mở rộng bộ máy câu điền kết quả (`lib/question-fields.mjs`, `lib/types.ts`, `lib/quiz-core.mjs`, `lib/mock-exam.mjs`, `app/home.tsx`, `app/quiz.tsx`, `app/globals.css`) để hỗ trợ số thập phân, dấu `,`/`.`, đơn vị và dung sai; thêm 7 chương và bộ lọc dạng câu cho `hoa-vo-co`.
  - Kiểm toán và mở rộng toàn bộ 6 môn:
    - `hoa-vo-co`: tăng từ 401 lên **628 câu** (627 dùng được), tăng câu điền kết quả từ 11 lên **165 câu**, sửa câu trùng/KaTeX/phương án gộp và làm giàu toàn bộ giải thích. Đồng bộ về `F:\uni\hoa-vo-co-duoc-quiz.csv`.
    - `ly-duoc`: giữ nguyên Câu 1–71, bổ sung Câu 72–140 trong `F:\uni\lý-dược\ngan_hang_cau_hoi_ly_duoc.md` và cập nhật `supabase/seed.sql`.
    - `ly-duoc-hard`: mở rộng từ 210 lên **315 câu** (45/chương) qua `ch*-b.json`, `ch*-c.json` và nâng ngưỡng tối thiểu giải thích lên 110 ký tự.
    - `modul-y-duoc`: chỉnh câu hỏi ngắn ở Chương 2, mở rộng lên **420 câu** (`60/65/65/65/75/90`) và siết kiểm tra KaTeX.
    - `pldc` (`seed-pldc-chat.sql`): bổ sung `optionExplanations` cho `pldc-chat-001..105`, sửa 4 câu trùng prompt, loại bỏ 4 viết tắt còn sót (`160, 163, 166`) và mở rộng từ 244 lên **320 câu**.
    - `pldc-hard`: mở rộng lên **600 câu** (120/chương), giữ chặt 0 từ viết tắt và 0 spoiler.
  - Cập nhật đầy đủ test trong `tests/quiz.test.mjs`, `tests/question-cache.test.mjs`, `tests/mock-exam.test.mjs`, `tests/supabase.test.mjs`, `tests/smoke.mjs`.
  - Đã sync trực tiếp lên Supabase (`rjlcdoysrroxgyzqufno.supabase.co`): **140 câu `ly-duoc`** + **320 câu `pldc-chat`** = **460 hàng** trong `questions` và `question_answer_keys`, giữ nguyên RLS chặn `anon`.

## 4. Kết quả kiểm tra xác minh mới nhất

- `python scripts/import-hoa-vo-co.py --check`: **627/628** câu khả dụng (PASS).
- `node scripts/build-ly-duoc-hard.mjs --check`: **315** câu / 7 chương (PASS).
- `node scripts/build-modul-y-duoc.mjs --check`: **420** câu / 6 chương (PASS).
- `node scripts/build-pldc-hard.mjs --check`: **600** câu / 5 chương (PASS).
- `npm.cmd run typecheck`: PASS (`tsc --noEmit`).
- `npm.cmd test`: **41/41 tests** PASS.
- `npm.cmd run build` & `npm.cmd run test:smoke`: PASS.
- `npm.cmd run check:supabase`: **460/460** hàng đồng bộ, `anon` bị chặn trên cả 3 bảng (`questions`, `question_answer_keys`, `quiz_attempts`).
