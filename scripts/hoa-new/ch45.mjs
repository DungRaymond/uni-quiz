import { form, mcq, fmt, r, R, F } from './lib.mjs';

// ===== Chương 4: nhiệt động hóa học =====
const ND = 'hvc-nhiet-dong';
{
  const g = 50 - 300 * 0.120;
  form(ND, 'Một quá trình có ΔH° = +50 kJ/mol và ΔS° = +120 J/(mol·K). Tính ΔG° ở 300 K (kJ/mol), điền kết quả nguyên.',
    [['dg', 'ΔG°', 'integer', g, 'kJ/mol']],
    `Đổi $\\Delta S^\\circ = +120\\text{ J/(mol·K)} = +0{,}120\\text{ kJ/(mol·K)}$. Thay vào $\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ = 50 - 300 \\times 0{,}120 = 50 - 36 = ${g}\\text{ kJ/mol}$ ($> 0$ nên không tự phát).`);
}
{
  const t = 40700 / 109.1;
  form(ND, 'Quá trình hóa hơi của nước có ΔH = +40,7 kJ/mol và ΔS = +109,1 J/(mol·K). Tính nhiệt độ cân bằng pha T = ΔH/ΔS (K), làm tròn đến số nguyên.',
    [['t', 'Nhiệt độ cân bằng', 'integer', Math.round(t), 'K']],
    `Tại cân bằng lỏng–hơi $\\Delta G = 0$, nên nhiệt độ sôi cân bằng là $T = \\Delta H / \\Delta S = 40\\,700 / 109{,}1 \\approx ${fmt(t, 1)}\\text{ K} \\approx ${Math.round(t)}\\text{ K}$ ($100^\\circ\\text{C}$ ở $1\\text{ atm}$).`);
}
{
  const h = -393.5 + 2 * -285.8 - -890.3;
  form(ND, 'Biết ΔH°s của CO₂(k) = −393,5; H₂O(l) = −285,8 và nhiệt đốt cháy CH₄ là ΔH°c = −890,3 kJ/mol. Tính ΔH°s của CH₄ (kJ/mol), làm tròn đến 1 chữ số thập phân.',
    [['h', 'ΔH°s của CH₄', 'number', r(h, 1), 'kJ/mol', 0.1]],
    `Phản ứng CH₄ + 2O₂ → CO₂ + 2H₂O có ΔH°c = ΔH°s(CO₂) + 2ΔH°s(H₂O) − ΔH°s(CH₄). Suy ra ΔH°s(CH₄) = −393,5 − 571,6 + 890,3 = ${fmt(h, 1)} kJ/mol.`);
}
{
  const q = 200 * 4.18 * 15 / 1000;
  form(ND, 'Đun nóng 200 g nước (c = 4,18 J/(g·K)) tăng thêm 15 K. Tính nhiệt lượng nước nhận được (kJ), làm tròn đến 2 chữ số thập phân.',
    [['q', 'Nhiệt lượng', 'number', r(q), 'kJ', 0.01]],
    `Áp dụng công thức nhiệt lượng thu vào đẳng áp $q = m \\cdot c \\cdot \\Delta T = 200 \\times 4{,}18 \\times 15 = 12\\,540\\text{ J} = ${fmt(q)}\\text{ kJ}$ (nước nhận nhiệt nên $q > 0$).`);
}
{
  const g = -R * 298 * Math.log(1e5) / 1000;
  form(ND, 'Một phản ứng có hằng số cân bằng K = 10⁵ ở 298 K. Tính ΔG° = −RT·lnK (kJ/mol; R = 8,314 J/(mol·K)), làm tròn đến 1 chữ số thập phân.',
    [['dg', 'ΔG°', 'number', r(g, 1), 'kJ/mol', 0.1]],
    `ΔG° = −8,314 × 298 × ln(10⁵)/1000 = −8,314 × 298 × 11,513/1000 ≈ ${fmt(g, 1)} kJ/mol. ΔG° âm lớn nên cân bằng lệch mạnh về phía sản phẩm.`);
}
{
  const s = 6010 / 273.15;
  form(ND, 'Nhiệt nóng chảy của nước đá ở 273,15 K là 6,01 kJ/mol. Tính ΔS nóng chảy (J/(mol·K)), làm tròn đến 1 chữ số thập phân.',
    [['ds', 'ΔS nóng chảy', 'number', r(s, 1), 'J/(mol·K)', 0.1]],
    `Tại điểm nóng chảy ΔG = 0 nên ΔS = ΔH/T = 6010/273,15 ≈ ${fmt(s, 1)} J/(mol·K). ΔS dương vì trật tự tinh thể bị phá vỡ khi nóng chảy.`);
}
form(ND, 'Một hệ hấp thụ nhiệt 150 J và thực hiện công 60 J lên môi trường. Tính biến thiên nội năng ΔU (J) theo nguyên lý I.',
  [['du', 'ΔU', 'integer', 90, 'J']],
  'Theo nguyên lý I nhiệt động học $\\Delta U = Q + W$: hệ nhận nhiệt nên $Q = +150\\text{ J}$ và thực hiện công lên môi trường nên $W = -60\\text{ J}$, suy ra $\\Delta U = 150 - 60 = +90\\text{ J}$.');
{
  const w = -2 * 101.325;
  form(ND, 'Một khí giãn nở đẳng áp ở 1 atm, thể tích tăng thêm 2,0 L. Tính công hệ thực hiện W = −PΔV theo J (1 L·atm = 101,325 J), làm tròn đến số nguyên.',
    [['w', 'Công W của hệ', 'integer', Math.round(w), 'J']],
    `Công giãn nở đẳng áp tính theo $W = -P\\Delta V = -1 \\times 2{,}0\\text{ L·atm}$. Quy đổi sang Jun: $W = -2{,}0 \\times 101{,}325 = ${fmt(w, 1)}\\text{ J} \\approx ${Math.round(w)}\\text{ J}$ (dấu âm biểu thị hệ sinh công).`);
}
{
  const g = -10 + R * 298 * Math.log(10) / 1000;
  form(ND, 'Một phản ứng có ΔG° = −10,0 kJ/mol ở 298 K và thương số phản ứng Q = 10. Tính ΔG = ΔG° + RT·lnQ (kJ/mol), làm tròn đến 2 chữ số thập phân.',
    [['dg', 'ΔG', 'number', r(g), 'kJ/mol', 0.05]],
    `RT·lnQ = 8,314 × 298 × ln10/1000 = 5,705 kJ/mol. Vậy ΔG = −10,0 + 5,71 = ${fmt(g)} kJ/mol; ΔG vẫn âm nhưng gần 0 hơn vì hệ đã tiến gần cân bằng.`);
}
{
  const s = 50000 / 298;
  form(ND, 'Một phản ứng tỏa nhiệt ΔH = −50,0 kJ ở 298 K, môi trường nhận nhiệt thuận nghịch. Tính ΔS_môi trường = −ΔH/T (J/K), làm tròn đến 1 chữ số thập phân.',
    [['ds', 'ΔS môi trường', 'number', r(s, 1), 'J/K', 0.2]],
    `ΔS_mt = −ΔH/T = 50 000/298 ≈ ${fmt(s, 1)} J/K. Phản ứng tỏa nhiệt làm tăng entropy môi trường, góp phần làm tăng entropy của vũ trụ.`);
}
{
  const c = 2.5 * R;
  form(ND, 'Khí lý tưởng đơn nguyên tử có Cp = (5/2)R. Tính Cp (J/(mol·K)) với R = 8,314, làm tròn đến 1 chữ số thập phân.',
    [['cp', 'Cp', 'number', r(c, 1), 'J/(mol·K)', 0.05]],
    `Khí đơn nguyên tử có $C_V = \\frac{3}{2}R$ và theo hệ thức Mayer $C_p - C_V = R \\Rightarrow C_p = \\frac{5}{2}R = 2{,}5 \\times 8{,}314 = ${fmt(c, 2)} \\approx ${fmt(c, 1)}\\text{ J/(mol·K)}$.`);
}
form(ND, 'Với phản ứng Fe₂O₃ + 2Al → Al₂O₃ + 2Fe biết ΔH°s(Fe₂O₃) = −824,2 và ΔH°s(Al₂O₃) = −1675,7 kJ/mol. Tính ΔH° của phản ứng (kJ), làm tròn đến 1 chữ số thập phân.',
  [['h', 'ΔH° phản ứng', 'number', -851.5, 'kJ', 0.1]],
  'ΔH° = ΔH°s(Al₂O₃) − ΔH°s(Fe₂O₃) = −1675,7 − (−824,2) = −851,5 kJ (các đơn chất có ΔH°s = 0). Phản ứng nhiệt nhôm tỏa nhiệt rất mạnh.');
form(ND, 'Một động cơ nhiệt lý tưởng (Carnot) làm việc giữa nguồn nóng 400 K và nguồn lạnh 300 K. Tính hiệu suất tối đa theo phần trăm.',
  [['eta', 'Hiệu suất', 'integer', 25, '%']],
  'Theo chu trình Carnot thuận nghịch, hiệu suất nhiệt cực đại chỉ phụ thuộc hai nhiệt độ tuyệt đối: $\\eta = 1 - \\frac{T_{\\text{lạnh}}}{T_{\\text{nóng}}} = 1 - \\frac{300}{400} = 0{,}25$, tức $25\\%$.');
form(ND, 'Phản ứng có ΔH = −80 kJ và ΔS = −200 J/K. Phản ứng chỉ tự phát khi nhiệt độ thấp hơn bao nhiêu K?',
  [['t', 'Nhiệt độ giới hạn', 'integer', 400, 'K']],
  'ΔG = ΔH − TΔS < 0 ⇔ −80 000 + 200T < 0 ⇔ T < 400 K. Với ΔH < 0 và ΔS < 0, phản ứng chỉ tự phát ở nhiệt độ thấp.');

// ===== Chương 5: động học & cân bằng =====
const DH = 'hvc-dong-hoc-cb';
{
  const t = Math.LN2 / 0.0231;
  form(DH, 'Một dược chất phân hủy bậc 1 với k = 0,0231 h⁻¹. Tính chu kỳ bán hủy t₁/₂ = ln2/k (giờ), làm tròn đến số nguyên.',
    [['t', 't₁/₂', 'integer', Math.round(t), 'giờ']],
    `Đối với phản ứng phân hủy bậc 1, chu kỳ bán hủy không phụ thuộc nồng độ đầu và bằng $t_{1/2} = \\frac{\\ln 2}{k} = \\frac{0{,}693}{0{,}0231} \\approx ${fmt(t, 1)}\\text{ giờ} \\approx ${Math.round(t)}\\text{ giờ}$.`);
}
{
  const t = 0.1054 / 0.005;
  form(DH, 'Thuốc phân hủy bậc 1 với k = 0,005 ngày⁻¹. Tính hạn dùng t₉₀ = 0,1054/k (ngày), làm tròn đến 1 chữ số thập phân.',
    [['t', 't₉₀', 'number', r(t, 1), 'ngày', 0.1]],
    `Hạn dùng $t_{90}$ là thời gian để hàm lượng hoạt chất giảm từ $100\\%$ xuống còn $90\\%$: $t_{90} = \\frac{\\ln(1/0{,}9)}{k} = \\frac{0{,}1054}{0{,}005} = ${fmt(t, 2)} \\approx ${fmt(t, 1)}\\text{ ngày}$.`);
}
form(DH, 'Một thuốc có chu kỳ bán hủy 6 giờ (bậc 1). Sau 18 giờ, 80 mg thuốc ban đầu còn lại bao nhiêu mg?',
  [['m', 'Khối lượng còn lại', 'integer', 10, 'mg']],
  'Khoảng thời gian $18\\text{ giờ}$ tương ứng đúng $18 / 6 = 3$ chu kỳ bán hủy liên tiếp. Sau mỗi chu kỳ lượng thuốc giảm một nửa nên còn lại $80 \\times (1/2)^3 = 80 / 8 = 10\\text{ mg}$.');
{
  const ea = R * Math.LN2 / (1 / 298 - 1 / 308) / 1000;
  form(DH, 'Hằng số tốc độ tăng gấp đôi khi nhiệt độ tăng từ 298 K lên 308 K. Tính năng lượng hoạt hóa Ea (kJ/mol) với R = 8,314 J/(mol·K), làm tròn đến 1 chữ số thập phân.',
    [['ea', 'Ea', 'number', r(ea, 1), 'kJ/mol', 0.2]],
    `Từ phương trình Arrhenius dạng tích phân $\\ln(k_2/k_1) = \\frac{E_a}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$, thay $k_2/k_1 = 2$ tính được $E_a = \\frac{8{,}314 \\times \\ln 2}{1/298 - 1/308} / 1\\,000 = ${fmt(ea, 2)} \\approx ${fmt(ea, 1)}\\text{ kJ/mol}$.`);
}
form(DH, 'Phản ứng có hệ số nhiệt độ van \'t Hoff γ = 3. Khi tăng nhiệt độ thêm 20 °C, tốc độ phản ứng tăng bao nhiêu lần?',
  [['lan', 'Số lần tăng', 'integer', 9, 'lần']],
  'Áp dụng quy tắc van \'t Hoff về ảnh hưởng nhiệt độ: $\\frac{v_2}{v_1} = \\gamma^{\\Delta T / 10} = 3^{20/10} = 3^2 = 9\\text{ lần}$ (mỗi bước tăng $10^\\circ\\text{C}$ tốc độ tăng $3$ lần).');
form(DH, 'Phản ứng bậc 0 có [A]₀ = 0,50 M và k = 0,010 M/phút. Tính thời gian để chất A phản ứng hết (phút).',
  [['t', 'Thời gian', 'integer', 50, 'phút']],
  'Động học bậc 0 tuân theo phương trình $[A]_t = [A]_0 - k t$. Chất A phản ứng hết khi $[A]_t = 0$, ứng với thời gian $t = [A]_0 / k = 0{,}50 / 0{,}010 = 50\\text{ phút}$.');
form(DH, 'Tốc độ phản ứng tăng gấp đôi khi nồng độ A tăng gấp đôi và tăng gấp bốn khi nồng độ B tăng gấp đôi. Hãy điền bậc riêng phần theo A và theo B.',
  [['bac_a', 'Bậc theo A', 'integer', 1], ['bac_b', 'Bậc theo B', 'integer', 2]],
  'Nếu v ∝ [A]^a thì gấp đôi [A] làm v tăng 2^a lần: 2^a = 2 nên a = 1. Tương tự 2^b = 4 nên b = 2. Bậc tổng là 3.');
{
  const k = 0.06 ** 2 / 0.04;
  form(DH, 'Cân bằng N₂O₄ ⇌ 2NO₂ có [NO₂] = 0,060 M và [N₂O₄] = 0,040 M. Tính Kc, làm tròn đến 2 chữ số thập phân.',
    [['kc', 'Kc', 'number', r(k), undefined, 0.01]],
    `Theo định luật tác dụng khối lượng tại cân bằng $\\text{N}_2\\text{O}_4 \\rightleftharpoons 2\\text{NO}_2$, biểu thức hằng số cân bằng là $K_c = \\frac{[\\text{NO}_2]^2}{[\\text{N}_2\\text{O}_4]} = \\frac{(0{,}060)^2}{0{,}040} = ${fmt(k)}$.`);
}
form(DH, 'Với phản ứng N₂ + 3H₂ ⇌ 2NH₃, hãy điền Δn (hiệu số mol khí sản phẩm trừ chất đầu) dùng trong hệ thức Kp = Kc(RT)^Δn.',
  [['dn', 'Δn', 'integer', -2]],
  'Trong hệ thức $K_p = K_c(RT)^{\\Delta n}$, $\\Delta n$ là hiệu tổng hệ số tỉ lượng các chất khí ở vế sản phẩm trừ vế chất đầu: $\\Delta n = 2 - (1 + 3) = -2$.');
{
  // A <=> B, K = 4, [A]0 = 1.0 -> [B] = 0.8
  form(DH, 'Cân bằng A ⇌ B có K = 4, ban đầu [A] = 1,0 M và [B] = 0. Tính [B] tại cân bằng (M), làm tròn đến 1 chữ số thập phân.',
    [['b', '[B] cân bằng', 'number', 0.8, 'M', 0.01]],
    'Gọi $x$ (M) là nồng độ $A$ đã chuyển thành $B$ khi đạt cân bằng: khi đó $[A] = 1{,}0 - x$ và $[B] = x$. Từ $K = \\frac{x}{1{,}0 - x} = 4 \\Rightarrow x = 4 - 4x \\Rightarrow x = 0{,}8\\text{ M}$.');
}
{
  const p = Math.exp(-0.1 * 7) * 100;
  form(DH, 'Một thuốc phân hủy bậc 1 với k = 0,10 ngày⁻¹. Sau 7 ngày, còn lại bao nhiêu phần trăm? Làm tròn đến 1 chữ số thập phân.',
    [['p', 'Phần trăm còn lại', 'number', r(p, 1), '%', 0.2]],
    `Theo phương trình phân hủy bậc 1, tỉ lệ nồng độ còn lại là $C / C_0 = e^{-kt} = e^{-0{,}10 \\times 7} = e^{-0{,}7} = ${fmt(p / 100, 4)}$, tức còn lại khoảng ${fmt(p, 1)}\\%$ hàm lượng ban đầu.`);
}
{
  const k = Math.exp(5710 / (R * 298));
  form(DH, 'Một phản ứng có ΔG° = −5,71 kJ/mol ở 298 K. Tính hằng số cân bằng K = exp(−ΔG°/RT), làm tròn đến 1 chữ số thập phân.',
    [['k', 'K', 'number', r(k, 1), undefined, 0.2]],
    `Từ $\\Delta G^\\circ = -RT\\ln K$ suy ra $\\ln K = \\frac{-\\Delta G^\\circ}{RT} = \\frac{5\\,710}{8{,}314 \\times 298} = 2{,}305$, nên $K = e^{2{,}305} \\approx ${fmt(k, 1)}$ ($\\Delta G^\\circ \\approx -5{,}7\\text{ kJ/mol}$ ứng với mỗi bậc $10$ của $K$).`);
}
form(DH, 'Phản ứng có chu kỳ bán hủy không phụ thuộc nồng độ đầu. Hãy điền bậc của phản ứng.',
  [['bac', 'Bậc phản ứng', 'integer', 1]],
  'Chỉ với phản ứng bậc 1 chu kỳ bán hủy t₁/₂ = ln2/k mới không phụ thuộc nồng độ đầu; bậc 0 và bậc 2 đều có t₁/₂ phụ thuộc [A]₀.');
mcq(DH, 'Với phản ứng bậc 1, đồ thị nào sau đây là đường thẳng?',
  ['ln[A] theo thời gian t', '[A] theo thời gian t', '1/[A] theo thời gian t', '[A] theo 1/t'],
  'Phương trình bậc 1 tích phân là ln[A] = ln[A]₀ − kt nên ln[A] biến thiên tuyến tính theo t, hệ số góc bằng −k.',
  ['[A] theo t là đường thẳng đối với phản ứng bậc 0 chứ không phải bậc 1.', '1/[A] theo t là đường thẳng đối với phản ứng bậc 2.', 'Đồ thị [A] theo 1/t không phải dạng tuyến tính của bất kỳ bậc đơn giản nào.']);
