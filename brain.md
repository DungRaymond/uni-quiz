# Brain — Project Uni

> Bộ nhớ dài hạn của dự án. Ghi lại kiến trúc, quy ước kỹ thuật và hiện trạng mới nhất để mọi phiên làm việc đều đồng nhất.

## 1. Tổng quan

- **Tên dự án:** Uni
- **Mục tiêu:** Xây dựng hệ thống tài liệu và ngân hàng câu hỏi trắc nghiệm / tự luận điền kết quả các môn Đại học (Khối Y – Dược và Khối Đại cương).
- **Trạng thái hiện tại:** Webapp tại `F:\uni\webapp` (repo Git: `https://github.com/DungRaymond/uni-quiz.git`, nhánh `main`) hiện mở **5 bộ môn** (tổng **1.852 câu khả dụng**):
  - **Khối Y – Dược:**
    - `ly-duoc` (**Lý – Dược**): **140 câu** trắc nghiệm A–D (nguồn Supabase `id=like.ly-duoc-*`, đồng bộ từ `F:\uni\lý-dược\ngan_hang_cau_hoi_ly_duoc.md` và `supabase/seed.sql`).
    - `ly-duoc-hard` (**Lý – Dược · Nâng cao & Đánh đố**): **315 câu** (7 chương × 45 câu, bundle tĩnh tại `data/ly-duoc-hard-bank.json`).
    - `hoa-vo-co` (**Hóa vô cơ – Dược**): **628 câu nguồn / 627 câu khả dụng** (giữ nguyên câu `#20` ở trạng thái `active: false`), gồm **462 câu trắc nghiệm A–D** và **165 câu tự luận điền kết quả** (số nguyên & số thập phân), phân **7 chương** (bundle tĩnh tại `data/hoa-vo-co-bank.json`, đồng bộ với `F:\uni\hoa-vo-co-duoc-quiz.csv`).
    - `modul-y-duoc` (**Module Y Dược (YDCS1 – P1)**): **420 câu** (6 chương: `60 / 65 / 65 / 65 / 75 / 90`, bundle tĩnh tại `data/modul-y-duoc-bank.json`).
  - **Khối Đại cương:**
    - `pldc` (**Pháp luật đại cương**): **350 câu** (6 chương: `52 / 52 / 52 / 52 / 52 / 90`, nguồn Supabase `data->>subject=eq.pldc&id=like.pldc-chat-*`, seed tại `supabase/seed-pldc-chat.sql` + `supabase/seed-pldc-chat-coverage.sql`), 100% có giải thích phương án sai và 0 từ viết tắt pháp lý.
    - `pldc-hard` (**Pháp luật đại cương · Nâng cao & Đánh đố**): **600 câu** (5 chương × 120 câu, lưu trữ tại `data/pldc-hard-bank.json`) — **đang tạm ngưng** khỏi UI và API theo kế hoạch.
  - **Route bổ trợ:** `/pldc/mindmap` và `/mindmap/[subject]` (`ly-duoc`, `ly-duoc-hard`, `hoa-vo-co`, `modul-y-duoc`, `pldc`) hiển thị sơ đồ tư duy SVG tương tác theo phương pháp OOP và bao đóng nghiêm ngặt (0 rò rỉ biên, 0 từ viết tắt).
- **Nhật ký chi tiết từng đợt thay đổi:** Xem tại `F:\uni\webapp\work_log.md`.
- **Checkpoint explanation `pldc` (2026-12-22):** `pldc-chat-162` đã được viết lại theo rubric `why/when/where/which` và push ở commit `5cd280f`. Audit heuristic đủ 350 câu xác định 240 ứng viên cần rà soát sâu hơn (85 câu thiếu tín hiệu nhân quả rõ ràng); chưa thực hiện bulk rewrite, sync hoặc commit mới sau checkpoint này.

## 2. Yêu cầu & Nguyên tắc

| # | Yêu cầu | Ưu tiên | Trạng thái |
|---|---------|---------|------------|
| 1 | Tách rõ từng môn học và từng chương trong `lib/subjects.mjs` + `lib/bank.ts` | Cao | Đang duy trì |
| 2 | Mọi câu hỏi trắc nghiệm có giải thích đúng và `optionExplanations` cho từng phương án sai (không làm lộ đáp án đúng) | Cao | Đạt trên cả 4 bộ JSON tĩnh + `pldc` |
| 3 | Không từ viết tắt pháp lý trong `pldc`, `pldc-hard` và `/pldc/mindmap` (`ABBR_RE` & `chatAbbrRe`) | Cao | Đang áp dụng chặt trong build & test |
| 4 | Công thức toán/hóa chỉ dùng `$...$` nội tuyến hợp lệ với KaTeX; không dùng `$$`, thẻ HTML, backtick hay `\xrightleftharpoons` | Cao | Đang áp dụng chặt trong build & audit |
| 5 | Explanation `pldc` phải nêu lý do đáp án đúng và bổ sung thời điểm, phạm vi/địa điểm, điều kiện hoặc đối tượng khi câu hỏi yêu cầu | Cao | Đang chuẩn hóa; 240 ứng viên cần rà soát thủ công |

## 3. Kiến trúc & Quyết định (ADR)

| Ngày | Quyết định | Lý do | Trạng thái |
|------|-----------|-------|------------|
| 2026-11-13 | Tách riêng `questions` (nội dung công khai) và `question_answer_keys` (đáp án/giải thích), khóa RLS chặn `anon`/`authenticated` | Bảo toàn kỷ luật schema Supabase và ngăn truy cập trực tiếp từ client | Đang áp dụng |
| 2026-12-02 | Cache ngân hàng ở `localStorage` kèm ETag (`GET /api/quiz/bank`), rút **40 câu/lượt** không lặp bằng `sampleUnseenQuestions` | Tự học mượt trên thiết bị cá nhân, hỗ trợ lọc theo môn, chương và dạng câu | Đang áp dụng |
| 2026-12-20 | Mở rộng `FormQuestion` (`lib/question-fields.mjs`) sang số thập phân (`type: 'number'`), chấp nhận `,`/`.`, `unit`, `tolerance` | Hỗ trợ đầy đủ dạng tự luận trắc nghiệm (điền kết quả) cho `hoa-vo-co` | Đang áp dụng |

## 4. Quy ước kỹ thuật

- **Nguồn dữ liệu runtime (`lib/bank.ts`):**
  - `ly-duoc` và `pldc`: đọc từ Supabase qua REST API với `SUPABASE_SERVICE_ROLE_KEY` (không fallback về Markdown).
  - `ly-duoc-hard`, `hoa-vo-co`, `modul-y-duoc`: đọc từ các file JSON đã kiểm định trong `webapp/data/` (`pldc-hard` tạm gỡ khỏi runtime).
- **Môi trường & Deploy:**
  - Git repository đặt tại `F:\uni\webapp` (Vercel Root Directory để mặc định `.` nếu import repo `uni-quiz`, hoặc `webapp` nếu trỏ từ thư mục cha).
  - Biến môi trường cần thiết: `NEXT_PUBLIC_SUPABASE_URL` (hoặc `SUPABASE_URL`) và `SUPABASE_SERVICE_ROLE_KEY` (cùng `NEXT_PUBLIC_SUPABASE_ANON_KEY` khi chạy `npm run check:supabase`).
- **Quy tắc bảo toàn nguồn:**
  - `ly-duoc`: giữ nguyên văn 71 câu đầu (`Câu 1..71` ở `F:\uni\lý-dược\ngan_hang_cau_hoi_ly_duoc.md`); các câu mở rộng bắt đầu từ `Câu 72`.
  - `hoa-vo-co`: giữ nguyên câu `#20` ở trạng thái loại trừ (`active: false`) và giữ nguyên đáp án/khóa các câu neo được test kiểm tra trong `tests/question-cache.test.mjs`.

## 5. Thuật ngữ

- **Uni:** Không gian tài liệu và ứng dụng luyện tập trắc nghiệm Đại học (`F:\uni`).
- **Lý – Dược:** Môn Vật lý – Lý sinh Dược.
- **Tự luận điền kết quả (`form`):** Câu hỏi dùng `inputFields` nhập trực tiếp giá trị số nguyên hoặc số thập phân (chấp nhận cả dấu phẩy `,` và dấu chấm `.`).
