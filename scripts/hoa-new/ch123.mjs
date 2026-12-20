import { form, mcq, fmt, r } from './lib.mjs';

// ===== Chương 1: nguyên tử & bảng tuần hoàn =====
const NT = 'hvc-nguyen-tu';
form(NT, 'Cấu hình electron của Cr (Z = 24) ở trạng thái cơ bản là [Ar]3d⁵4s¹. Hãy điền số electron độc thân của nguyên tử Cr.',
  [['doc_than', 'Số electron độc thân', 'integer', 6]],
  'Cr có cấu hình bán bão hòa [Ar]3d⁵4s¹: 5 electron 3d nằm trên 5 orbital riêng rẽ và 1 electron 4s, theo quy tắc Hund đều độc thân nên tổng cộng có 5 + 1 = 6 electron độc thân.');
form(NT, 'Ion Fe³⁺ (Fe có Z = 26) có cấu hình [Ar]3d⁵. Hãy điền số electron độc thân của ion Fe³⁺.',
  [['doc_than', 'Số electron độc thân', 'integer', 5]],
  'Fe: [Ar]3d⁶4s². Khi tạo Fe³⁺, nguyên tử mất 2 electron 4s rồi 1 electron 3d nên còn 3d⁵. Năm electron này chiếm 5 orbital d riêng rẽ theo quy tắc Hund nên có 5 electron độc thân.');
form(NT, 'Ion Cu²⁺ (Cu có Z = 29) có cấu hình [Ar]3d⁹. Hãy điền số electron độc thân của ion Cu²⁺.',
  [['doc_than', 'Số electron độc thân', 'integer', 1]],
  'Cu: [Ar]3d¹⁰4s¹. Cu²⁺ mất 1 electron 4s và 1 electron 3d nên còn 3d⁹: 4 orbital đã ghép đôi và 1 orbital chỉ có 1 electron, do đó có đúng 1 electron độc thân.');
form(NT, 'Điền số orbital nguyên tử có trong phân lớp d và số orbital có trong phân lớp f.',
  [['so_d', 'Số orbital phân lớp d', 'integer', 5], ['so_f', 'Số orbital phân lớp f', 'integer', 7]],
  'Với số lượng tử phụ l, số giá trị của m là 2l + 1. Phân lớp d có l = 2 nên có 5 orbital; phân lớp f có l = 3 nên có 7 orbital.');
form(NT, 'Số electron tối đa có thể chứa trong lớp electron thứ ba (n = 3) là bao nhiêu?',
  [['toi_da', 'Số electron tối đa', 'integer', 18]],
  'Lớp thứ n chứa tối đa 2n² electron. Với n = 3 ta có 2 × 3² = 18 electron, ứng với các phân lớp 3s (2), 3p (6) và 3d (10).');
form(NT, 'Ion ⁵⁶₂₆Fe³⁺ có bao nhiêu proton, neutron và electron? Hãy điền ba giá trị.',
  [['p', 'Số proton', 'integer', 26], ['n', 'Số neutron', 'integer', 30], ['e', 'Số electron', 'integer', 23]],
  'Số proton bằng Z = 26. Số neutron bằng A − Z = 56 − 26 = 30. Ion mang điện 3+ nên mất 3 electron so với nguyên tử trung hòa: 26 − 3 = 23 electron.');
{
  const z = 6 - (2 * 0.85 + 3 * 0.35 + 0 * 0) ; // C: 2p electron: 1s2 (0.85) + 3 others in n=2 (0.35)
  form(NT, 'Theo quy tắc Slater, hãy tính điện tích hạt nhân hiệu dụng Z* tác dụng lên một electron 2p của nguyên tử C (Z = 6; cấu hình 1s²2s²2p²). Làm tròn đến 2 chữ số thập phân.',
    [['z_hd', 'Z*', 'number', r(z), undefined, 0.01]],
    `Với electron 2p, hằng số chắn: 2 electron 1s × 0,85 = 1,70 và 3 electron còn lại của nhóm (2s, 2p) × 0,35 = 1,05, tổng σ = 2,75. Z* = Z − σ = 6 − 2,75 = ${fmt(z)}.`);
}
{
  const z = 11 - (8 * 0.85 + 2 * 1.0);
  form(NT, 'Theo quy tắc Slater, hãy tính Z* tác dụng lên electron 3s của nguyên tử Na (Z = 11; cấu hình 1s²2s²2p⁶3s¹). Làm tròn đến 1 chữ số thập phân.',
    [['z_hd', 'Z*', 'number', r(z, 1), undefined, 0.05]],
    `Electron 3s bị chắn bởi 8 electron ở lớp n = 2 (hệ số 0,85 mỗi electron: 6,80) và 2 electron 1s (hệ số 1,00 mỗi electron: 2,00), tổng σ = 8,80. Z* = 11 − 8,80 = ${fmt(z, 1)}.`);
}
{
  const e = -13.6 * 4;
  form(NT, 'Ion He⁺ (Z = 2) là hệ một electron. Tính năng lượng của electron ở mức n = 1 theo công thức E = −13,6·Z²/n² (eV). Làm tròn đến 1 chữ số thập phân.',
    [['e', 'E', 'number', e, 'eV', 0.05]],
    `Áp dụng E = −13,6 × Z²/n² = −13,6 × 2²/1² = ${fmt(e, 1)} eV. Năng lượng càng âm thì electron liên kết với hạt nhân càng chặt.`);
}
{
  const m = 35 * 0.7577 + 37 * 0.2423;
  form(NT, 'Clo tự nhiên gồm 75,77% đồng vị ³⁵Cl và 24,23% đồng vị ³⁷Cl. Tính nguyên tử khối trung bình của clo, làm tròn đến 2 chữ số thập phân.',
    [['m', 'Nguyên tử khối trung bình', 'number', r(m), undefined, 0.01]],
    `Nguyên tử khối trung bình là trung bình có trọng số theo độ phổ biến: 35 × 0,7577 + 37 × 0,2423 = ${fmt(m, 4)} ≈ ${fmt(m)}.`);
}
{
  const m = 63 * 0.6915 + 65 * 0.3085;
  form(NT, 'Đồng tự nhiên gồm 69,15% đồng vị ⁶³Cu và 30,85% đồng vị ⁶⁵Cu. Tính nguyên tử khối trung bình của đồng, làm tròn đến 2 chữ số thập phân.',
    [['m', 'Nguyên tử khối trung bình', 'number', r(m), undefined, 0.01]],
    `Trung bình có trọng số: 63 × 0,6915 + 65 × 0,3085 = ${fmt(m, 4)} ≈ ${fmt(m)}. Giá trị này gần với nguyên tử khối trung bình 63,5 thường dùng trong tính toán.`);
}
form(NT, 'Ion S²⁻ (S có Z = 16) có bao nhiêu electron?',
  [['e', 'Số electron', 'integer', 18]],
  'Nguyên tử S trung hòa có 16 electron. Ion S²⁻ nhận thêm 2 electron nên có 16 + 2 = 18 electron, đạt cấu hình bền của khí hiếm Ar.');
form(NT, 'Orbital 3p có bao nhiêu mặt nút xuyên tâm (nút cầu) và bao nhiêu mặt nút góc? Hãy điền hai giá trị.',
  [['nut_xt', 'Số nút xuyên tâm (n − l − 1)', 'integer', 1], ['nut_goc', 'Số nút góc (l)', 'integer', 1]],
  'Với n = 3 và l = 1: số nút xuyên tâm bằng n − l − 1 = 3 − 1 − 1 = 1 và số nút góc bằng l = 1; tổng số nút là n − 1 = 2.');
form(NT, 'Orbital 4f có tổng cộng bao nhiêu mặt nút (nút xuyên tâm cộng nút góc)?',
  [['tong_nut', 'Tổng số nút', 'integer', 3]],
  'Tổng số mặt nút của một orbital bằng n − 1. Với 4f ta có n = 4 nên tổng số nút là 3, gồm n − l − 1 = 0 nút xuyên tâm và l = 3 nút góc.');
form(NT, 'Nguyên tử Br (Z = 35) có bao nhiêu electron hóa trị ở lớp ngoài cùng?',
  [['hoa_tri', 'Số electron lớp ngoài cùng', 'integer', 7]],
  'Br có cấu hình [Ar]3d¹⁰4s²4p⁵. Lớp ngoài cùng n = 4 có 2 + 5 = 7 electron, phù hợp với việc Br thuộc nhóm VIIA (halogen).');
form(NT, 'Nguyên tố Sn có Z = 50 (cấu hình [Kr]4d¹⁰5s²5p²). Hãy điền chu kỳ và số thứ tự nhóm (theo hệ 1–18) của Sn.',
  [['chu_ky', 'Chu kỳ', 'integer', 5], ['nhom', 'Nhóm (1–18)', 'integer', 14]],
  'Lớp ngoài cùng có n = 5 nên Sn thuộc chu kỳ 5. Có 2 electron 5s và 2 electron 5p (nguyên tố p) nên nhóm IVA, tức nhóm 14 theo hệ 1–18.');
{
  const e = 13.6 * (1 - 1 / 4);
  form(NT, 'Electron trong nguyên tử H chuyển từ mức n = 2 về n = 1. Tính năng lượng photon phát ra theo E = 13,6·(1/n₁² − 1/n₂²) eV, làm tròn đến 1 chữ số thập phân.',
    [['e', 'Năng lượng photon', 'number', r(e, 1), 'eV', 0.05]],
    `ΔE = 13,6 × (1/1² − 1/2²) = 13,6 × 0,75 = ${fmt(e, 1)} eV. Đây là vạch đầu tiên (Lyman-α) của dãy Lyman trong vùng tử ngoại.`);
}
{
  const e = 13.6 / 9;
  form(NT, 'Tính năng lượng ion hóa của electron đang ở mức n = 3 trong nguyên tử H (theo E = 13,6/n² eV), làm tròn đến 2 chữ số thập phân.',
    [['e', 'Năng lượng ion hóa', 'number', r(e), 'eV', 0.01]],
    `Theo mô hình Bohr, electron ở mức $n = 3$ có năng lượng $E_3 = -13{,}6 / 3^2 = -${fmt(e, 3)}\\text{ eV}$. Để tách hoàn toàn electron ra vô cực ($E_\\infty = 0$) cần cung cấp năng lượng ion hóa là $|E_3| = ${fmt(e)}\\text{ eV}$.`);
}
form(NT, 'Ion Mn²⁺ (Mn có Z = 25) có cấu hình [Ar]3d⁵. Hãy điền số electron độc thân của ion này.',
  [['doc_than', 'Số electron độc thân', 'integer', 5]],
  'Mn: [Ar]3d⁵4s². Mn²⁺ mất 2 electron 4s nên còn 3d⁵, năm electron chiếm năm orbital d riêng rẽ nên có 5 electron độc thân; đây là cấu hình bán bão hòa rất bền.');
form(NT, 'Hãy điền số giá trị khác nhau của số lượng tử từ m ứng với phân lớp có l = 3.',
  [['so_m', 'Số giá trị của m', 'integer', 7]],
  'Với số lượng tử phụ l, m nhận các giá trị nguyên từ −l đến +l, tổng cộng 2l + 1 giá trị. Với l = 3 có 2 × 3 + 1 = 7 giá trị (−3, −2, −1, 0, 1, 2, 3).');

// ===== Chương 2: liên kết hóa học =====
const LK = 'hvc-lien-ket';
form(LK, 'Phân tử axetilen (C₂H₂, H–C≡C–H) có bao nhiêu liên kết σ và bao nhiêu liên kết π?',
  [['sigma', 'Số liên kết σ', 'integer', 3], ['pi', 'Số liên kết π', 'integer', 2]],
  'Axetilen H–C≡C–H có 2 liên kết σ C–H, 1 liên kết σ C–C và 2 liên kết π trong nối ba C≡C, nên tổng cộng có 3 liên kết σ và 2 liên kết π.');
form(LK, 'Aspirin (axit axetylsalixylic, C₉H₈O₄) gồm một vòng benzen mang nhóm –COOH và nhóm –OCOCH₃. Hãy điền tổng số liên kết σ và số liên kết π trong phân tử.',
  [['sigma', 'Số liên kết σ', 'integer', 21], ['pi', 'Số liên kết π', 'integer', 5]],
  'Phân tử có 21 nguyên tử (9 C + 8 H + 4 O) và một vòng, nên số liên kết σ = 21 − 1 + 1 = 21. Liên kết π gồm 3 liên kết trong vòng benzen và 2 liên kết trong hai nhóm C=O, tổng 5.');
form(LK, 'Paracetamol (C₈H₉NO₂) gồm vòng benzen mang nhóm –OH và nhóm –NH–CO–CH₃. Hãy điền số liên kết σ và số liên kết π trong phân tử.',
  [['sigma', 'Số liên kết σ', 'integer', 20], ['pi', 'Số liên kết π', 'integer', 4]],
  'Phân tử có 20 nguyên tử (8 C + 9 H + 1 N + 2 O) và một vòng, nên số liên kết σ = 20 − 1 + 1 = 20. Liên kết π gồm 3 trong vòng benzen và 1 trong nhóm C=O, tổng 4.');
form(LK, 'Axit axetic CH₃COOH có bao nhiêu liên kết σ và bao nhiêu liên kết π?',
  [['sigma', 'Số liên kết σ', 'integer', 7], ['pi', 'Số liên kết π', 'integer', 1]],
  'Phân tử có 8 nguyên tử nối với nhau không tạo vòng nên có 8 − 1 = 7 liên kết σ. Nhóm C=O có thêm 1 liên kết π, nên tổng là 7σ và 1π.');
form(LK, 'Phân tử benzen C₆H₆ có bao nhiêu liên kết σ và bao nhiêu liên kết π (tính theo công thức Kekulé)?',
  [['sigma', 'Số liên kết σ', 'integer', 12], ['pi', 'Số liên kết π', 'integer', 3]],
  'Benzen có 12 nguyên tử tạo một vòng nên số liên kết σ = 12 − 1 + 1 = 12 (6 liên kết C–C và 6 liên kết C–H). Ba nối đôi C=C cho 3 liên kết π.');
form(LK, 'Theo thuyết MO, bậc liên kết của ion superoxide O₂⁻ bằng bao nhiêu? Điền kết quả với 1 chữ số thập phân.',
  [['bac', 'Bậc liên kết', 'number', 1.5, undefined, 0.05]],
  'O₂⁻ có 13 electron hóa trị: 8 electron trên các MO liên kết và 5 electron trên các MO phản liên kết. Bậc liên kết = (8 − 5)/2 = 1,5 và còn 1 electron độc thân trên π*.');
form(LK, 'Theo thuyết MO, bậc liên kết của phân tử NO (11 electron hóa trị) bằng bao nhiêu? Điền kết quả với 1 chữ số thập phân.',
  [['bac', 'Bậc liên kết', 'number', 2.5, undefined, 0.05]],
  'NO có 11 electron hóa trị: 8 electron trên MO liên kết và 3 electron trên MO phản liên kết (σ*2s² và π*2p¹). Bậc liên kết = (8 − 3)/2 = 2,5.');
form(LK, 'Theo thuyết MO, bậc liên kết của ion CN⁻ (10 electron hóa trị, đẳng electron với N₂) bằng bao nhiêu?',
  [['bac', 'Bậc liên kết', 'integer', 3]],
  'CN⁻ đẳng electron với N₂ nên có 8 electron trên các MO liên kết và 2 electron trên σ*2s, bậc liên kết = (8 − 2)/2 = 3, tức liên kết ba bền vững.');
form(LK, 'Trong phân tử SF₄ (dạng AX₄E₁), nguyên tử S trung tâm có bao nhiêu cặp electron tự do? Trong XeF₄ (dạng AX₄E₂), nguyên tử Xe trung tâm có bao nhiêu cặp electron tự do?',
  [['sf4', 'Cặp tự do trên S trong SF₄', 'integer', 1], ['xef4', 'Cặp tự do trên Xe trong XeF₄', 'integer', 2]],
  'S có 6 electron hóa trị, dùng 4 cho 4 liên kết S–F nên còn 2 electron, tức 1 cặp tự do. Xe có 8 electron hóa trị, dùng 4 cho liên kết nên còn 4 electron, tức 2 cặp tự do.');
form(LK, 'Ion triiodide I₃⁻ có nguyên tử I trung tâm. Hãy điền số cặp electron tự do trên nguyên tử I trung tâm.',
  [['cap_tu_do', 'Số cặp electron tự do', 'integer', 3]],
  'I trung tâm có 7 electron hóa trị cộng 1 electron của điện tích âm là 8 electron; dùng 2 electron cho 2 liên kết nên còn 6 electron, tức 3 cặp tự do (dạng AX₂E₃, hình thẳng).');
form(LK, 'Hãy điền số oxi hóa của Mn trong KMnO₄, của Cr trong K₂Cr₂O₇ và của S trong Na₂S₂O₃ (S trung bình).',
  [['mn', 'Mn trong KMnO₄', 'integer', 7], ['cr', 'Cr trong K₂Cr₂O₇', 'integer', 6], ['s', 'S trong Na₂S₂O₃', 'integer', 2]],
  'KMnO₄: +1 + x + 4(−2) = 0 nên x = +7. K₂Cr₂O₇: 2(+1) + 2x + 7(−2) = 0 nên x = +6. Na₂S₂O₃: 2(+1) + 2x + 3(−2) = 0 nên x = +2.');
form(LK, 'Tổng số electron hóa trị của ion sunfat SO₄²⁻ (S: 6, O: 6 mỗi nguyên tử, cộng điện tích) là bao nhiêu?',
  [['tong', 'Tổng số electron hóa trị', 'integer', 32]],
  'Tổng electron hóa trị = 6 (S) + 4 × 6 (O) + 2 (do điện tích 2−) = 6 + 24 + 2 = 32 electron, tức 16 cặp electron phân bố trong cấu trúc Lewis.');
form(LK, 'Mỗi phân tử nước có thể tạo tối đa bao nhiêu liên kết hydro với các phân tử nước xung quanh?',
  [['lkh', 'Số liên kết hydro tối đa', 'integer', 4]],
  'Mỗi phân tử H₂O có 2 nguyên tử H có thể làm chất cho và 2 cặp electron tự do trên O làm chất nhận, nên tạo tối đa 4 liên kết hydro, giải thích mạng tứ diện của nước đá.');
form(LK, 'Hãy điền số orbital lai hóa tạo thành khi nguyên tử trung tâm lai hóa sp³d².',
  [['so_ao', 'Số orbital lai hóa', 'integer', 6]],
  'Số orbital lai hóa bằng tổng số orbital nguyên tử tham gia: 1 orbital s + 3 orbital p + 2 orbital d = 6 orbital, hướng đến 6 đỉnh của hình bát diện.');

// ===== Chương 3: định luật cơ bản, khí, nồng độ =====
const DC = 'hvc-dai-cuong';
{
  const n = 4.5 / 58.44;
  form(DC, 'Một chai dịch truyền NaCl 0,9% (khối lượng/thể tích) thể tích 500 mL chứa bao nhiêu mol NaCl? Cho M(NaCl) = 58,44 g/mol; làm tròn đến 3 chữ số thập phân.',
    [['n', 'Số mol NaCl', 'number', r(n, 3), 'mol', 0.001]],
    `Dung dịch NaCl $0{,}9\\%$ (kl/tt) chứa $0{,}9\\text{ g}$ NaCl trong $100\\text{ mL}$, nên chai $500\\text{ mL}$ chứa $0{,}9 \\times 5 = 4{,}5\\text{ g}$ NaCl. Số mol chất tan bằng $n = 4{,}5 / 58{,}44 = ${fmt(n, 4)} \\approx ${fmt(n, 3)}\\text{ mol}$.`);
}
form(DC, 'Cần bao nhiêu gam glucose để pha 250 mL dung dịch glucose 5% (khối lượng/thể tích)? Làm tròn đến 1 chữ số thập phân.',
  [['m', 'Khối lượng glucose', 'number', 12.5, 'g', 0.05]],
  'Dung dịch $5\\%$ (w/v) nghĩa là cứ $100\\text{ mL}$ dung dịch chứa $5\\text{ g}$ chất tan. Do đó để pha $250\\text{ mL}$ dung dịch glucose $5\\%$ cần cân lượng glucose là $m = 5 \\times 250 / 100 = 12{,}5\\text{ g}$ rồi hòa tan định mức vừa đủ.');
{
  const c = 50 / 180;
  form(DC, 'Dung dịch glucose 5% (w/v) có nồng độ mol bằng bao nhiêu? Cho M(glucose) = 180 g/mol; làm tròn đến 2 chữ số thập phân.',
    [['c', 'Nồng độ mol', 'number', r(c), 'mol/L', 0.01]],
    `Dung dịch glucose $5\\%$ (w/v) chứa $5\\text{ g}/100\\text{ mL} = 50\\text{ g}$ glucose trong $1\\text{ L}$. Chia cho khối lượng mol $180\\text{ g/mol}$ thu được nồng độ mol $C_M = 50 / 180 = ${fmt(c, 3)} \\approx ${fmt(c)}\\text{ mol/L}$.`);
}
form(DC, 'Cần lấy bao nhiêu mL dung dịch NaCl 9% để pha loãng thành 100 mL dung dịch NaCl 0,9%?',
  [['v', 'Thể tích cần lấy', 'integer', 10, 'mL']],
  'Áp dụng công thức pha loãng bảo toàn chất tan $C_1V_1 = C_2V_2$: $V_1 = (0{,}9 \\times 100) / 9 = 10\\text{ mL}$ dung dịch mẹ, sau đó thêm nước cất vô khuẩn đến vạch $100\\text{ mL}$.');
{
  const v = 0.082 * 300;
  form(DC, 'Tính thể tích của 1 mol khí lý tưởng ở 300 K và 1 atm (R = 0,082 atm·L/(mol·K)), làm tròn đến 1 chữ số thập phân.',
    [['v', 'Thể tích', 'number', r(v, 1), 'L', 0.1]],
    `Từ PV = nRT ta có V = nRT/P = 1 × 0,082 × 300/1 = ${fmt(v, 1)} L. Giá trị này lớn hơn 22,4 L vì nhiệt độ cao hơn 273 K.`);
}
{
  const d = 44 / (0.082 * 300);
  form(DC, 'Tính khối lượng riêng của khí CO₂ (M = 44 g/mol) ở 300 K và 1 atm theo d = PM/(RT) (với R = 0,082 atm·L/(mol·K)), làm tròn đến 2 chữ số thập phân.',
    [['d', 'Khối lượng riêng', 'number', r(d), 'g/L', 0.01]],
    `d = PM/(RT) = 1 × 44/(0,082 × 300) = ${fmt(d, 4)} ≈ ${fmt(d)} g/L, lớn hơn khối lượng riêng không khí (khoảng 1,18 g/L) nên CO₂ nặng hơn không khí.`);
}
form(DC, 'Đương lượng gam của KMnO₄ (M = 158 g/mol) khi bị khử thành Mn²⁺ trong môi trường axit là bao nhiêu? Làm tròn đến 1 chữ số thập phân.',
  [['d', 'Đương lượng gam', 'number', 31.6, 'g', 0.05]],
  'Trong môi trường axit mạnh, $\\text{MnO}_4^-$ bị khử về $\\text{Mn}^{2+}$ theo bán phản ứng $\\text{Mn}^{7+} + 5e^- \\to \\text{Mn}^{2+}$. Số electron trao đổi là $5$ nên đương lượng gam của $\\text{KMnO}_4$ bằng $M/5 = 158/5 = 31{,}6\\text{ g/đương lượng}$.');
form(DC, 'Dung dịch H₂SO₄ 0,1 M (phản ứng trao đổi hết hai H⁺) có nồng độ đương lượng bằng bao nhiêu N? Làm tròn đến 1 chữ số thập phân.',
  [['n', 'Nồng độ đương lượng', 'number', 0.2, 'N', 0.01]],
  'Mỗi phân tử $\\text{H}_2\\text{SO}_4$ cung cấp tối đa $2$ ion $\\text{H}^+$ khi trung hòa hoàn toàn ($z = 2$). Do đó nồng độ đương lượng liên hệ với nồng độ mol theo $N = C_M \\times z = 0{,}1 \\times 2 = 0{,}2\\text{ N}$.');
form(DC, 'Cần bao nhiêu mL dung dịch NaOH 0,1 N để trung hòa hoàn toàn 20 mL dung dịch HCl 0,05 N?',
  [['v', 'Thể tích NaOH', 'integer', 10, 'mL']],
  'Tại điểm tương đương chuẩn độ axit–bazơ, số đương lượng hai chất bằng nhau ($N_1V_1 = N_2V_2$). Suy ra thể tích dung dịch $\\text{NaOH}$ cần dùng là $V(\\text{NaOH}) = 0{,}05 \\times 20 / 0{,}1 = 10\\text{ mL}$.');
{
  const m = 0.1 * 0.25 * 53;
  form(DC, 'Cần cân bao nhiêu gam Na₂CO₃ (M = 106 g/mol, trao đổi 2 H⁺) để pha 250 mL dung dịch Na₂CO₃ 0,1 N? Làm tròn đến 2 chữ số thập phân.',
    [['m', 'Khối lượng Na₂CO₃', 'number', r(m), 'g', 0.01]],
    `Vì $\\text{CO}_3^{2-}$ phản ứng tối đa với $2\\text{ H}^+$, đương lượng gam của $\\text{Na}_2\\text{CO}_3$ là $Đ = 106/2 = 53\\text{ g}$. Khối lượng cần cân bằng $m = N \\times V(\\text{L}) \\times Đ = 0{,}1 \\times 0{,}25 \\times 53 = ${fmt(m, 3)} \\approx ${fmt(m)}\\text{ g}$.`);
}
form(DC, 'Phân áp của khí N₂ chiếm 78% thể tích không khí khi áp suất khí quyển là 760 mmHg bằng bao nhiêu mmHg? Làm tròn đến số nguyên.',
  [['p', 'Phân áp N₂', 'integer', 593, 'mmHg']],
  'Trong hỗn hợp khí lý tưởng, phần trăm thể tích trùng với phần mol ($x_{\\text{N}_2} = 0{,}78$). Theo định luật Dalton, áp suất riêng phần bằng $P_{\\text{N}_2} = x_{\\text{N}_2} \\cdot P_{\\text{tổng}} = 0{,}78 \\times 760 = 592{,}8 \\approx 593\\text{ mmHg}$.');
form(DC, 'Nhiệt phân hoàn toàn 25,0 g CaCO₃ (M = 100 g/mol) thu được CaO và CO₂. Tính khối lượng CO₂ (M = 44 g/mol) tạo ra.',
  [['m', 'Khối lượng CO₂', 'integer', 11, 'g']],
  'Theo phương trình $\\text{CaCO}_3 \\to \\text{CaO} + \\text{CO}_2$, số mol ban đầu là $n(\\text{CaCO}_3) = 25{,}0 / 100 = 0{,}25\\text{ mol}$, sinh ra đúng $0{,}25\\text{ mol CO}_2$ có khối lượng $m = 0{,}25 \\times 44 = 11\\text{ g}$.');
{
  const p = (2 * 55.845) / (2 * 55.845 + 3 * 15.999) * 100;
  form(DC, 'Tính phần trăm khối lượng sắt trong Fe₂O₃ (Fe = 55,845; O = 15,999), làm tròn đến 1 chữ số thập phân.',
    [['p', 'Phần trăm Fe', 'number', r(p, 1), '%', 0.1]],
    `Khối lượng mol phân tử $M(\\text{Fe}_2\\text{O}_3) = 2 \\times 55{,}845 + 3 \\times 15{,}999 = 159{,}687\\text{ g/mol}$, trong đó sắt chiếm $111{,}69\\text{ g/mol}$. Phần trăm khối lượng sắt bằng $(111{,}69 / 159{,}687) \\times 100\\% \\approx ${fmt(p, 1)}\\%$.`);
}
form(DC, 'Nước cứng chứa 40 mg Ca²⁺ trong mỗi lít. Quy đổi độ cứng sang mg CaCO₃/L (Ca = 40; CaCO₃ = 100), điền kết quả nguyên.',
  [['do_cung', 'Độ cứng', 'integer', 100, 'mg CaCO₃/L']],
  '40 mg Ca²⁺ tương ứng 40/40 = 1 mmol Ca²⁺, tức 1 mmol CaCO₃, có khối lượng 1 × 100 = 100 mg CaCO₃ trong mỗi lít.');
form(DC, 'Hòa tan 0,2 mol Na₂SO₄ vào nước, điện ly hoàn toàn. Tính số mol ion Na⁺ trong dung dịch. Điền kết quả với 1 chữ số thập phân.',
  [['n', 'Số mol Na⁺', 'number', 0.4, 'mol', 0.01]],
  'Phương trình điện ly hoàn toàn: $\\text{Na}_2\\text{SO}_4 \\to 2\\text{Na}^+ + \\text{SO}_4^{2-}$. Mỗi mol muối giải phóng $2\\text{ mol}$ cation $\\text{Na}^+$, nên $0{,}2\\text{ mol}$ muối cho $0{,}2 \\times 2 = 0{,}4\\text{ mol}$ ion $\\text{Na}^+$.');
