# Work Log — Uni Quiz Webapp

> Nhật ký trạng thái hiện tại và lịch sử các cột mốc chính của dự án tại `F:\uni\webapp` (cập nhật: 2026-12-22).

## 0. Cross-Bank Accuracy Audit & Pause Checkpoint (2026-12-21)

### Completed & Deployed / Committed in This Pass
- **Temporary takedown of `pldc-hard` from live UI & API:** Removed `pldc-hard` from `SUBJECTS` / `SUBJECT_IDS` / `loadBank` / `app/home.tsx` / `app/quiz.tsx`, and moved the OOP mind map entry to `pldc` (`app/pldc/mindmap/mindmap-client.tsx`). `GET /api/quiz/bank?subject=pldc-hard` returns `400`; static `data/pldc-hard-bank.json`, `data/pldc-hard/*`, `scripts/build-pldc-hard.mjs`, and `PLDC_HARD_CHAPTERS` remain preserved in-repo.
- **PLDC (`pldc-chat-001..350`) critical fixes & live Supabase sync:**
  - Fixed wrong `correctKey` + swapped `optionExplanations` on `pldc-chat-162` (`B -> A`) and `pldc-chat-166` (`C -> A`), simplified prompt & fixed misaligned `optionExplanations` on `pldc-chat-234`, polished `015, 021, 023, 030, 127, 148, 178, 180, 193, 243, 307, 316`, stripped temporal caveats (`008, 012`) & meta-text, replaced strawman distractors, and overhauled `321..350` (incl. `339, 343, 344, 347`).
  - Regenerated `supabase/seed-pldc-chat-coverage.sql` and synced all **350 `pldc-chat` rows** to live Supabase.
- **Full line-by-line semantic & factual audit of all 1,852 active questions across all 5 active banks (`pldc` 350, `hoa-vo-co` 627, `ly-duoc-hard` 315, `modul-y-duoc` 420, `ly-duoc` 140) completed.**
- **Phase 3 — `ly-duoc` (`140 -> 200`) & `ly-duoc-hard` (`315 -> 420`) overhaul & expansion completed (2026-12-26):**
  - Fixed all 7 bugs (`ly-duoc-h-310` `20 mCi`, `ly-duoc-h-295` literal `\t`, `219, 223, 233, 242, 250`), 6 physics imprecisions (`260, 293, 300, 306, 047, 042`), and all 25 terse `optionExplanations` (`< 45` chars) in `data/ly-duoc-hard/*.json`, plus `Câu 95` wording nit in `F:\uni\lý-dược\ngan_hang_cau_hoi_ly_duoc.md` (preserving `Câu 1..71` verbatim).
  - Expanded `ly-duoc-hard` (`315 -> 420` questions, `60`/chapter via `ch1-d.json..ch7-d.json`), raised `build-ly-duoc-hard.mjs` wrong-explanation floor to `45` chars and banned literal `\t` characters, and added regression assertions in `tests/quiz.test.mjs`.
  - Expanded `ly-duoc` (`140 -> 200` questions with `Câu 141..200`), regenerated `supabase/seed.sql`, and synced all **200 `ly-duoc` rows** to live Supabase (`550` total live rows with `350 pldc-chat`).
- **Phase 1 `pldc` explanation/factual overhaul completed:** applied the prepared legal/factual corrections and explanation upgrades to `supabase/seed-pldc-chat.sql`; all 320 curated rows passed the strict validator, legacy `kind` metadata was preserved, and the combined 350-row bank was upserted and read back from live Supabase without mismatches.
- **Follow-up PLĐC semantic/legal audit completed:** corrected the wrong key and option text at `227`, malformed khách thể question `290`, typo at `230`, eight mismatched explanations (`014, 081, 082, 088, 091, 141, 144, 154`), and narrowed `268`/`303` to legally precise formulations. Updated obsolete VBQPPL references to the 2025 law and removed the outdated 2008 road-law citation.
- **PLDC-only regression repair & Supabase re-sync completed (2026-12-22):** repaired all 72 affected `pldc-chat` items in `supabase/seed-pldc-chat.sql` (including broken prompt/key/explanation mismatches at `018, 054, 066, 073, 075, 078, 080, 081, 084, 122, 123, 125, 135, 139, 143, 145, 148, 149, 151, 155, 160, 164, 176, 183, 213, 225`, scrambled `optionExplanations` across `072, 114, 115, 116, 120, 124, 126, 131–164, 190, 207–215, 221, 224, 226, 229, 241, 250, 283`, and Luật Ban hành văn bản quy phạm pháp luật năm 2025 Điều 4 / Điều 57 alignment on `077, 078, 081, 083, 084, 087, 163, 170, 275`), leaving 0 `optionExplanations` under 45 chars, added regression assertions in `tests/quiz.test.mjs`, and re-synced all 350 `pldc-chat` rows to live Supabase.
- **OOP Mind Maps for All Active Subjects (`ly-duoc`, `ly-duoc-hard`, `hoa-vo-co`, `modul-y-duoc`, `pldc`):**
  - Extracted shared engine [`lib/mindmap-engine.mjs`](lib/mindmap-engine.mjs) + [`lib/mindmap-engine.d.mts`](lib/mindmap-engine.d.mts), shared interactive viewer [`app/components/oop-mindmap-viewer.tsx`](app/components/oop-mindmap-viewer.tsx), and central registry [`lib/mindmaps.mjs`](lib/mindmaps.mjs).
  - Created [`lib/ly-duoc-mindmap.mjs`](lib/ly-duoc-mindmap.mjs) (`7 miền, 21 lớp, 26 quan hệ, 120 ý chi tiết`), [`lib/hoa-vo-co-mindmap.mjs`](lib/hoa-vo-co-mindmap.mjs) (`7 miền, 21 lớp, 26 quan hệ, 125 ý chi tiết`), and [`lib/modul-y-duoc-mindmap.mjs`](lib/modul-y-duoc-mindmap.mjs) (`6 miền, 18 lớp, 25 quan hệ, 121 ý chi tiết`), each with strict OOP encapsulation (`0` boundary leaks), 0 abbreviations, PLDC-grade depth (`3` attributes, `2` methods, `2` invariants per node), fixed-radius rounded corridor routing (`0` node crossings, `0` clipped/overlapping labels, `0` shared cross-module ports), and a closed causal loop.
  - Added dynamic route [`app/mindmap/[subject]/page.tsx`](app/mindmap/[subject]/page.tsx) (redirecting `/mindmap/pldc` to `/pldc/mindmap` and keying `<OopMindmapViewer>` by `subjectId`) and wired [`app/home.tsx`](app/home.tsx) via `getMindmapHref(selectedSubject)` so every active subject opens its OOP mind map.
- **PLDC OOP Mind Map expanded with Chương 6 (`Miền 6 · Các ngành luật Việt Nam`):** added `module-nganh-luat` (`chuong-6`) with 1 public facade (`HeThongNganhLuat`) and 5 internal components (`LuatHienPhapHanhChinh`, `LuatHinhSu`, `LuatDanSu`, `LuatLaoDongGiaDinhKinhDoanh`, `PhongChongThamNhung`), expanding the map to **6 miền, 27 lớp, 35 quan hệ, 0 rò rỉ biên, 0 từ viết tắt** with a 7-edge closed clockwise causal loop.

- **Phase 4 — `modul-y-duoc` (420 câu) deep overhaul completed:**
  - Fixed literal TAB/LaTeX escape in `ydcs1-230` (`ch5.json`), 3 stem bugs (`ydcs1-138, 173, 212`) + `ydcs1-338.D` renal EPO nuance, 5 misaligned/duplicated `optionExplanations` (`161.C, 180.D, 234.B&D, 258.D, 275.D`), and replaced 10 redundant clone questions (`039, 080, 088, 090, 139, 188, 326, 342, 390, 415`).
  - Stripped all 93 textbook/page/slide meta-references (`tr. 55/80/84`, `câu 55`, `hình đề`, `bẫy đề`, `theo giáo trình/đề cương/sách giáo khoa`), balanced option lengths, replaced strawman distractors, upgraded all terse/generic `optionExplanations` (`>= 48` chars) and tautological main `explanation`s (`>= 135` chars, incl. `ydcs1-313`).
  - Hardened `scripts/build-modul-y-duoc.mjs` and `tests/quiz.test.mjs`, and rebuilt `data/modul-y-duoc-bank.json`.

### Paused — Resume Checklist (No Re-Audit Needed)
- **Phase 2 — `hoa-vo-co` (`F:\uni\hoa-vo-co-duoc-quiz.csv` -> `python scripts/import-hoa-vo-co.py`):**
  - `0` wrong `correctKey`s or `form` numeric answers across all 627 active questions.
  - Fix 19 chem/math/LaTeX/typo bugs (`054, 078, 171, 181, 208, 213, 215, 221, 227, 263` replace `NH3` with `PH3`, `279, 309, 337, 361, 387, 459, 475` broken `$49{,}7\%$`, `519, 565`, typos `056, 057-059, 123, 177, 537`), replace 99 boilerplate OEs in `188..220`, fix misaligned OEs (`173, 174, 175, 179, 180, 182, 184`) and option-letter refs (`004, 008, 018, 028, 056`), enrich thin/tautological explanations (`022, 027, 056, 073, 076, 078, 086, 091, 097, 099, 100, 115, 116, 119, 139, 142, 169, 170, 171, 175, 177, 229, 508, 509, 512`) & terse OEs (`<45` chars + generic `333..400`).
- **Phase 5–6:** Add regression guardrails in `tests/quiz.test.mjs` and run full verification (`import-hoa-vo-co.py --check`, `check:questions`, `check:ly-duoc-hard`, `check:modul-y-duoc`, `typecheck`, `test`, `build`, `test:smoke`, `check:supabase`).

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

## 2. Hiện trạng các bộ ngân hàng câu hỏi

Tổng quy mô đang hoạt động: **1.852 câu khả dụng** trên 5 môn (1.853 câu nguồn, giữ nguyên câu `#20` ở `hoa-vo-co` trạng thái `active: false`). Bộ `pldc-hard` (600 câu) đang tạm gỡ khỏi UI/API và lưu trữ nguyên trạng trong repo.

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
| `pldc` | Pháp luật đại cương | Supabase (`data->>subject=eq.pldc&id=like.pldc-chat-*`) | 350 | **350** | 6 chương (`52 / 52 / 52 / 52 / 52 / 90` — gồm `001..320` + 30 câu coverage `321..350`), 100% có `optionExplanations`, 0 từ viết tắt |
| `pldc-hard` *(tạm gỡ)* | Pháp luật đại cương · Nâng cao & Đánh đố | Lưu trữ tĩnh (`data/pldc-hard-bank.json`, chưa phục vụ runtime) | 600 | — | Tạm ngưng khỏi UI & API theo kế hoạch; giữ nguyên 5 chương × 120 câu |

## 3. Nhật ký công việc gần nhất

### 2026-12-22 — Hoàn tất Phase 1 nâng cấp giải thích `pldc`
- Chạy patch Phase 1 cho `supabase/seed-pldc-chat.sql`: sửa các điểm pháp lý/thực tế, loại meta-text, làm giàu giải thích nền và chuẩn hóa `optionExplanations`; **145 câu được xử lý, 320/320 câu curated vượt qua validator**.
- Bảo toàn trường metadata `kind` của 215 câu cũ; đồng bộ và đối chiếu thành công toàn bộ **350 câu `pldc-chat`** trên Supabase.
- Xác minh: `npm test` **42/42**, `npm run typecheck`, `npm run build`, `npm run check:supabase` đều PASS; RLS vẫn chặn truy cập ẩn danh.

### 2026-12-22 — Sửa lỗi semantic và rủi ro pháp lý `pldc`
- Audit phát hiện và sửa sai `correctKey` ở `227`, phương án hỏng ở `290`, lỗi chủ thể ở `230`, cùng các giải thích lệch nội dung tại `014, 081, 082, 088, 091, 141, 144, 154`.
- Cập nhật các câu về Luật Ban hành văn bản quy phạm pháp luật sang Luật năm 2025; bỏ viện dẫn Luật Giao thông đường bộ 2008 và loại các số điều cũ có nguy cơ gây hiểu sai.
- Thêm regression guardrails vào `tests/quiz.test.mjs`; kiểm tra sâu **350/350 câu**, sync Supabase và đối chiếu không phụ thuộc thứ tự key JSONB: **0 mismatch**.

### 2026-12-22 — Checkpoint chuẩn hóa giải thích theo `why/when/where/which`
- Theo yêu cầu mới, mục tiêu tiếp theo là rà soát **toàn bộ 350 câu `pldc-chat`**, không chỉ sửa các lỗi đáp án/pháp lý: mỗi giải thích cần nêu vì sao đáp án đúng và bổ sung thời điểm, phạm vi/địa điểm, điều kiện hoặc đối tượng áp dụng khi câu hỏi có yêu cầu tương ứng.
- Đã nâng cấp riêng `pldc-chat-162`: giải thích nguyên tắc bãi bỏ một phần, thời điểm từ khi văn bản mới có hiệu lực, phạm vi chỉ ở Điều 8 và lý do các phương án `B/C/D` sai. Bản sửa đã được sync, kiểm tra và push trong commit `5cd280f`.
- Đã chạy audit heuristic trên cả **350/350 câu** (`320` câu seed + `30` câu coverage): xác định **240 ứng viên** cần đọc/rà soát sâu hơn. Trong đó có **85 câu** chưa chứa tín hiệu nhân quả rõ ràng theo heuristic; đây là danh sách sàng lọc, chưa phải kết luận mọi câu đều sai.
- **Chưa thực hiện bulk rewrite** các explanation còn lại, chưa sync/commit thêm sau `5cd280f`. Không được coi kết quả heuristic là căn cứ tự động thay đổi nội dung pháp lý; cần rà soát theo từng nhóm chủ đề và bảo toàn đáp án đúng, phạm vi áp dụng, mốc thời gian và căn cứ luật hiện hành.
- Bước tiếp theo: phân loại 240 ứng viên theo `why/when/where/which`, viết lại explanation có căn cứ và phản biện distractor phù hợp, thêm regression tests cho rubric mới, chạy lại toàn bộ test/typecheck/build, sync và read-back đủ 350 câu rồi mới commit/push.

### 2026-12-21 — Kiểm toán chất lượng `pldc` (350 câu) & tạm ngưng `pldc-hard`
- **Tạm ngưng `pldc-hard` khỏi UI & API (`lib/subjects.mjs`, `lib/subjects.d.mts`, `lib/bank.ts`, `app/quiz.tsx`, `app/home.tsx`, `app/pldc/mindmap/mindmap-client.tsx`):**
  - Gỡ `pldc-hard` khỏi `SUBJECTS` và `SubjectId`, bỏ bundle tĩnh `pldc-hard-bank.json` trên server (`GET /api/quiz/bank?subject=pldc-hard` trả HTTP `400`), chuyển liên kết `/pldc/mindmap` sang `/?subject=pldc` kèm ánh xạ 5 chương OOP về `chuong-1..chuong-5`. Dữ liệu `data/pldc-hard*` và `scripts/build-pldc-hard.mjs` được giữ nguyên để mở lại khi cần.
- **Sửa lỗi & làm sạch ngân hàng `pldc` (`supabase/seed-pldc-chat.sql`, `scripts/extra/pldc-coverage-additions.mjs`, `supabase/seed-pldc-chat-coverage.sql`):**
  - Sửa sai đáp án + đảo ngược `optionExplanations` ở `pldc-chat-162` (`B -> A`) và `pldc-chat-166` (`C -> A`); sửa lệch key `optionExplanations` và rút gọn đề `pldc-chat-234` (Điều 644 BLDS 2015).
  - Tinh chỉnh `pldc-chat-015`, `021`, `023`, `030`, `127`, `148`, `178`, `180`, `193`, `243`, `307`, `316`; bỏ toàn bộ cụm mốc thời gian lỗi thời (`008`, `012`), lời dẫn meta (`072..096`, `163`, `199`, `231`), và thay thế các phương án nhiễu quá ngô nghê (`168`, `171`, `176`, `188`, `261`, `284`, `303`, `309`).
  - Nâng cấp toàn bộ 30 câu coverage `pldc-chat-321..350`: cân bằng lại phân bố đáp án (`A:7, B:8, C:8, D:7`), thay 6 câu gần trùng (`324, 328, 330, 337, 339, 344`), sửa `347` (*Xung đột lợi ích*) và các câu còn phương án nhiễu yếu / giải thích chép lại đáp án.
  - Đồng bộ lại toàn bộ **350 câu `pldc-chat`** lên live Supabase (tổng **490 hàng** = 140 `ly-duoc` + 350 `pldc-chat`).

### 2026-12-20 — Mở rộng toàn bộ ngân hàng & điền kết quả Hóa vô cơ (`3019fa0`)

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
- `npm.cmd test`: **42/42 tests** PASS.
- `npm.cmd run build` & `npm.cmd run test:smoke`: PASS.
- `npm.cmd run check:supabase`: **490/490** hàng đồng bộ (`140 ly-duoc` + `350 pldc-chat`), `anon` bị chặn trên cả 3 bảng (`questions`, `question_answer_keys`, `quiz_attempts`).
