import { form, mcq, fmt, r, R, F } from './lib.mjs';

// ===== Chương 6: dung dịch, acid–base, điện hóa =====
const DD = 'hvc-dung-dich-dien-hoa';
form(DD, 'Tính pH của dung dịch Ba(OH)₂ 0,05 M (bazơ mạnh, phân ly hoàn toàn) ở 25 °C, điền kết quả nguyên.',
  [['ph', 'pH', 'integer', 13]],
  'Vì $\\text{Ba(OH)}_2$ điện ly hoàn toàn cho $2\\text{ OH}^-$ mỗi phân tử nên $[\\text{OH}^-] = 2 \\times 0{,}05 = 0{,}10\\text{ M} = 10^{-1}\\text{ M}$. Suy ra $\\text{pOH} = -\\log(10^{-1}) = 1$ và $\\text{pH} = 14 - 1 = 13$.');
{
  const h = Math.sqrt(1.8e-5 * 0.1); const ph = -Math.log10(h);
  form(DD, 'Tính pH của dung dịch CH₃COOH 0,1 M, Ka = 1,8 × 10⁻⁵ (dùng gần đúng [H⁺] = √(Ka·C)), làm tròn đến 2 chữ số thập phân.',
    [['ph', 'pH', 'number', r(ph), undefined, 0.01]],
    `Do $C/K_a \\gg 400$, áp dụng công thức gần đúng cho axit yếu: $[\\text{H}^+] = \\sqrt{K_a C} = \\sqrt{1{,}8 \\times 10^{-5} \\times 0{,}1} = ${(h * 1000).toFixed(2).replace('.', ',')} \\times 10^{-3}\\text{ M}$, nên $\\text{pH} = -\\log[\\text{H}^+] = ${fmt(ph)}$.`);
}
{
  const oh = Math.sqrt(1.8e-5 * 0.1); const ph = 14 + Math.log10(oh);
  form(DD, 'Tính pH của dung dịch NH₃ 0,1 M, Kb = 1,8 × 10⁻⁵ ở 25 °C (dùng gần đúng [OH⁻] = √(Kb·C)), làm tròn đến 2 chữ số thập phân.',
    [['ph', 'pH', 'number', r(ph), undefined, 0.01]],
    `Do $C/K_b \\gg 400$, nồng độ ion hydroxit tính gần đúng bằng $[\\text{OH}^-] = \\sqrt{K_b C} = 1{,}34 \\times 10^{-3}\\text{ M}$, suy ra $\\text{pOH} = 2{,}87$ và $\\text{pH} = 14 - 2{,}87 = ${fmt(ph)}$.`);
}
{
  const ph = 4.76 + Math.log10(0.1 / 0.2);
  form(DD, 'Dung dịch đệm chứa CH₃COOH 0,20 M và CH₃COONa 0,10 M, pKa = 4,76. Tính pH theo Henderson–Hasselbalch, làm tròn đến 2 chữ số thập phân.',
    [['ph', 'pH', 'number', r(ph), undefined, 0.01]],
    `Áp dụng phương trình Henderson–Hasselbalch cho hệ đệm axetat: $\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{CH}_3\\text{COO}^-]}{[\\text{CH}_3\\text{COOH}]} = 4{,}76 + \\log\\frac{0{,}10}{0{,}20} = 4{,}76 - 0{,}30 = ${fmt(ph)}$.`);
}
{
  const ratio = Math.pow(10, 7.4 - 6.1);
  form(DD, 'Hệ đệm bicarbonate trong máu có pKa = 6,1 và pH = 7,40. Tính tỉ số [HCO₃⁻]/[CO₂ hòa tan], làm tròn đến số nguyên.',
    [['ti_so', 'Tỉ số', 'integer', Math.round(ratio)]],
    `Áp dụng Henderson–Hasselbalch cho hệ đệm sinh lý máu: $\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{HCO}_3^-]}{[\\text{CO}_2]} \\Rightarrow \\log\\text{tỉ số} = 7{,}40 - 6{,}10 = 1{,}30 \\Rightarrow \\text{tỉ số} = 10^{1{,}30} \\approx ${fmt(ratio, 1)} \\approx ${Math.round(ratio)}$.`);
}
{
  const s = Math.cbrt(1.4e-8 / 4) * 1000;
  form(DD, 'Biết Ksp(PbI₂) = 1,4 × 10⁻⁸. Tính độ tan mol S (PbI₂ ⇌ Pb²⁺ + 2I⁻) theo đơn vị 10⁻³ M, làm tròn đến 2 chữ số thập phân.',
    [['s', 'Độ tan S', 'number', r(s), '×10⁻³ M', 0.02]],
    `Theo cân bằng $\\text{PbI}_2(r) \\rightleftharpoons \\text{Pb}^{2+} + 2\\text{I}^-$, nồng độ bão hòa là $[\\text{Pb}^{2+}] = S$ và $[\\text{I}^-] = 2S$. Suy ra $K_{sp} = S(2S)^2 = 4S^3 \\Rightarrow S = \\sqrt[3]{1{,}4\\times 10^{-8}/4} = ${fmt(s)} \\times 10^{-3}\\text{ M}$.`);
}
{
  const e = 1.10 - (0.0592 / 2) * Math.log10(0.01 / 1);
  form(DD, 'Pin Zn|Zn²⁺(0,01 M)||Cu²⁺(1 M)|Cu có E° = 1,10 V. Tính suất điện động ở 25 °C theo Nernst E = E° − (0,0592/n)·logQ, làm tròn đến 2 chữ số thập phân.',
    [['e', 'E pin', 'number', r(e), 'V', 0.01]],
    `Phản ứng pin $\\text{Zn} + \\text{Cu}^{2+} \\to \\text{Zn}^{2+} + \\text{Cu}$ trao đổi $n = 2$ electron với $Q = [\\text{Zn}^{2+}]/[\\text{Cu}^{2+}] = 0{,}01$. Thay vào Nernst: $E = 1{,}10 - 0{,}0296 \\times \\log(0{,}01) = 1{,}10 + 0{,}0592 = ${fmt(e)}\\text{ V}$.`);
}
form(DD, 'Pin gồm cặp Fe³⁺/Fe²⁺ (E° = +0,77 V) và cặp Cu²⁺/Cu (E° = +0,34 V). Tính suất điện động chuẩn của pin theo mV (điền số nguyên).',
  [['e', 'E° pin', 'integer', 430, 'mV']],
  'Cặp có thế điện cực chuẩn lớn hơn đóng vai trò catod ($\\text{Fe}^{3+}/\\text{Fe}^{2+}$), cặp nhỏ hơn làm anod ($\\text{Cu}^{2+}/\\text{Cu}$). Do đó $E^\\circ_{\\text{pin}} = E^\\circ_{\\text{catod}} - E^\\circ_{\\text{anod}} = 0{,}77 - 0{,}34 = 0{,}43\\text{ V} = 430\\text{ mV}$.');
{
  const g = -2 * F * 1.10 / 1000;
  form(DD, 'Pin Daniell có n = 2 và E° = 1,10 V. Tính ΔG° = −nFE° (kJ/mol; F = 96485 C/mol), làm tròn đến số nguyên.',
    [['dg', 'ΔG°', 'integer', Math.round(g), 'kJ/mol']],
    `Áp dụng hệ thức nhiệt động – điện hóa $\\Delta G^\\circ = -nFE^\\circ = -2 \\times 96\\,485 \\times 1{,}10 / 1\\,000 = ${fmt(g, 1)}\\text{ kJ/mol} \\approx ${Math.round(g)}\\text{ kJ/mol}$ (dấu âm khẳng định pin tự phát điện).`);
}
{
  const c = 0.9 * 10 / 58.44;
  const pi = 2 * c * 0.082 * 310;
  form(DD, 'Dung dịch NaCl 0,9% (w/v; i = 2; M = 58,44) ở 37 °C (310 K). Tính áp suất thẩm thấu π = iCRT (atm; lấy R = 0,082 atm·L/(mol·K)), làm tròn đến 2 chữ số thập phân.',
    [['pi', 'π', 'number', r(pi), 'atm', 0.05]],
    `C = 9/58,44 = ${fmt(c, 3)} M. π = 2 × ${fmt(c, 3)} × 0,082 × 310 = ${fmt(pi, 3)} ≈ ${fmt(pi)} atm, xấp xỉ áp suất thẩm thấu của huyết tương (khoảng 7,7 atm).`);
}
{
  const d = 2 * 0.154 * 1.86;
  form(DD, 'Dung dịch NaCl nồng độ molan 0,154 mol/kg (i = 2, Kđ của nước = 1,86 °C·kg/mol). Tính độ hạ điểm đông ΔTđ, làm tròn đến 2 chữ số thập phân.',
    [['d', 'ΔTđ', 'number', r(d), '°C', 0.01]],
    `Áp dụng công thức độ hạ điểm đông $\\Delta T_{\\text{đ}} = i \\cdot K_{\\text{đ}} \\cdot C_m = 2 \\times 1{,}86 \\times 0{,}154 = ${fmt(d)}\\,^\\circ\\text{C}$, suy ra dung dịch đẳng trương đông ở khoảng $-0{,}57^\\circ\\text{C}$.`);
}
form(DD, 'Tính độ thẩm thấu (mOsm/L) của dung dịch NaCl 0,9% (0,154 M, i = 2), điền số nguyên.',
  [['osm', 'Độ thẩm thấu', 'integer', 308, 'mOsm/L']],
  'Mỗi mol NaCl cho 2 osmol (Na⁺ và Cl⁻): 0,154 × 2 = 0,308 Osm/L = 308 mOsm/L, gần với độ thẩm thấu huyết tương (≈ 290–300 mOsm/L).');
{
  const o = 50 / 180 * 1000;
  form(DD, 'Tính độ thẩm thấu (mOsm/L) của dung dịch glucose 5% (w/v; M = 180; không điện ly), làm tròn đến số nguyên.',
    [['osm', 'Độ thẩm thấu', 'integer', Math.round(o), 'mOsm/L']],
    `Glucose là phân tử hữu cơ không điện ly ($i = 1$): $50\\text{ g/L} \\div 180\\text{ g/mol} = ${fmt(o / 1000, 3)}\\text{ mol/L} = ${fmt(o, 1)}\\text{ mOsm/L} \\approx ${Math.round(o)}\\text{ mOsm/L}$ (đẳng trương huyết tương).`);
}
{
  const f = 1 / (1 + Math.pow(10, 2.5 - 3.5)) * 100;
  form(DD, 'Aspirin (axit yếu, pKa = 3,5) trong dịch vị pH = 2,5. Tính phần trăm dạng không ion hóa (dạng hấp thu) theo công thức %HA = 100/(1 + 10^(pH − pKa)), làm tròn đến 1 chữ số thập phân.',
    [['p', 'Phần trăm không ion hóa', 'number', r(f, 1), '%', 0.2]],
    `[A⁻]/[HA] = 10^(2,5 − 3,5) = 0,1 ⇒ phần trăm dạng HA = 100/(1 + 0,1) = ${fmt(f, 1)}%. Dạng không ion hóa dễ thấm màng nên aspirin hấp thu tốt ở dạ dày.`);
}
{
  const m = 63.5 * 2 * 965 / (2 * F);
  form(DD, 'Điện phân dung dịch CuSO₄ với dòng 2,0 A trong 965 s (Cu = 63,5; F = 96485). Tính khối lượng Cu bám vào catot, làm tròn đến 2 chữ số thập phân.',
    [['m', 'Khối lượng Cu', 'number', r(m), 'g', 0.01]],
    `Áp dụng định luật Faraday điện phân ($n = 2$ vì $\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}$): $m = \\frac{M \\cdot I \\cdot t}{n F} = \\frac{63{,}5 \\times 2{,}0 \\times 965}{2 \\times 96\\,485} = ${fmt(m)}\\text{ g}$.`);
}
{
  const ph = -Math.log10(0.02);
  form(DD, 'Tính pH của dung dịch H₂SO₄ 0,01 M (coi phân ly hoàn toàn cả hai nấc), làm tròn đến 2 chữ số thập phân.',
    [['ph', 'pH', 'number', r(ph), undefined, 0.01]],
    `Khi coi axit sunfuric phân ly hoàn toàn cả hai nấc, mỗi mol axit tạo $2\\text{ mol H}^+$ nên $[\\text{H}^+] = 2 \\times 0{,}01 = 0{,}02\\text{ M}$. Suy ra $\\text{pH} = -\\log(0{,}02) = ${fmt(ph)}$.`);
}

// ===== Chương 7: phức chất & vô cơ dược =====
const PC = 'hvc-phuc-chat';
form(PC, 'Với cisplatin [PtCl₂(NH₃)₂], hãy điền số oxi hóa và số phối trí của nguyên tử trung tâm Pt.',
  [['so_oxh', 'Số oxi hóa của Pt', 'integer', 2], ['so_pt', 'Số phối trí của Pt', 'integer', 4]],
  'Phức trung hòa: x + 2(−1) + 2(0) = 0 nên Pt có số oxi hóa +2. Có 2 Cl⁻ và 2 NH₃ đều là phối tử một càng nên số phối trí là 4 (dạng vuông phẳng).');
form(PC, 'Với phức [Co(en)₂Cl₂]⁺ (en là etylenđiamin, hai càng), hãy điền số oxi hóa và số phối trí của Co.',
  [['so_oxh', 'Số oxi hóa của Co', 'integer', 3], ['so_pt', 'Số phối trí của Co', 'integer', 6]],
  'Điện tích phức +1: x + 2(0) + 2(−1) = +1 nên x = +3. Hai phân tử en cho 2 × 2 = 4 vị trí và 2 Cl⁻ cho 2 vị trí, số phối trí là 6.');
form(PC, 'Với K₃[Fe(C₂O₄)₃] (oxalat C₂O₄²⁻ là phối tử hai càng), hãy điền số oxi hóa của Fe và số phối trí của Fe.',
  [['so_oxh', 'Số oxi hóa của Fe', 'integer', 3], ['so_pt', 'Số phối trí của Fe', 'integer', 6]],
  'Ion phức mang điện 3−: x + 3(−2) = −3 nên x = +3. Ba oxalat hai càng cho 3 × 2 = 6 liên kết, nên số phối trí là 6.');
form(PC, 'Phối tử EDTA (axit etylenđiamintetraaxetic) là phối tử có tối đa bao nhiêu răng (số vị trí phối trí)?',
  [['rang', 'Số răng', 'integer', 6]],
  'EDTA có 2 nguyên tử N và 4 nhóm cacboxylat cho cặp electron nên là phối tử 6 càng, bọc kín ion kim loại; vì vậy được dùng làm thuốc giải độc kim loại nặng và chuẩn độ complexon.');
form(PC, 'Phức bát diện [Co(NH₃)₄Cl₂]⁺ có bao nhiêu đồng phân hình học (cis/trans)?',
  [['so', 'Số đồng phân hình học', 'integer', 2]],
  'Phức dạng MA₄B₂ có hai đồng phân hình học: cis (hai Cl kề nhau, góc 90°) và trans (hai Cl đối nhau, góc 180°).');
form(PC, 'Phức bát diện dạng [MA₃B₃] có bao nhiêu đồng phân hình học (fac, mer)?',
  [['so', 'Số đồng phân hình học', 'integer', 2]],
  'Dạng MA₃B₃ có đồng phân fac (3 phối tử cùng loại chiếm một mặt tam giác) và mer (3 phối tử nằm trên một đường kinh tuyến), nên có 2 đồng phân.');
form(PC, 'Phức [Co(en)₃]³⁺ có bao nhiêu đồng phân quang học (đối quang)?',
  [['so', 'Số đồng phân quang học', 'integer', 2]],
  'Phức tris-chelat bát diện có cấu trúc chân vịt xoắn không có mặt phẳng đối xứng, tồn tại hai đối quang Δ và Λ không chồng khít nên có 2 đồng phân quang học.');
form(PC, 'Ion [Cr(H₂O)₆]³⁺ (Cr³⁺: 3d³) có bao nhiêu electron độc thân?',
  [['so', 'Số electron độc thân', 'integer', 3]],
  'Cr³⁺ có cấu hình 3d³; trong trường bát diện 3 electron chiếm 3 orbital t₂g riêng rẽ theo quy tắc Hund nên có 3 electron độc thân.');
form(PC, 'Ion Fe²⁺ (3d⁶) trong phức bát diện có bao nhiêu electron độc thân khi ở trạng thái spin cao và khi ở trạng thái spin thấp?',
  [['cao', 'Spin cao', 'integer', 4], ['thap', 'Spin thấp', 'integer', 0]],
  'Spin cao: t₂g⁴eg² có 4 electron độc thân. Spin thấp: t₂g⁶eg⁰ nên 6 electron ghép đôi hết, không có electron độc thân (nghịch từ).');
{
  const mu = Math.sqrt(5 * 7);
  form(PC, 'Tính momen từ chỉ spin μ = √(n(n+2)) (BM) của ion Fe³⁺ spin cao (5 electron độc thân), làm tròn đến 2 chữ số thập phân.',
    [['mu', 'μ', 'number', r(mu), 'BM', 0.02]],
    `Công thức momen từ chỉ spin cho ion kim loại chuyển tiếp dãy 1 là $\\mu_s = \\sqrt{n(n+2)}$ (BM). Với $n = 5$ electron độc thân thu được $\\mu_s = \\sqrt{5 \\times 7} = \\sqrt{35} = ${fmt(mu)}\\text{ BM}$.`);
}
{
  const mu = Math.sqrt(3);
  form(PC, 'Tính momen từ chỉ spin μ = √(n(n+2)) (BM) của ion Cu²⁺ (3d⁹), làm tròn đến 2 chữ số thập phân.',
    [['mu', 'μ', 'number', r(mu), 'BM', 0.02]],
    `Ion $\\text{Cu}^{2+}$ có cấu hình $3d^9$ ($4$ cặp electron ghép đôi và $n = 1$ electron độc thân), nên momen từ chỉ spin bằng $\\mu_s = \\sqrt{1(1+2)} = \\sqrt{3} = ${fmt(mu)}\\text{ BM}$.`);
}
form(PC, 'Tính năng lượng bền hóa trường tinh thể (CFSE) của ion d⁶ spin thấp trong trường bát diện, tính theo đơn vị Δo (làm tròn đến 1 chữ số thập phân; lấy giá trị đại số, bỏ qua năng lượng ghép đôi).',
  [['cfse', 'CFSE', 'number', -2.4, 'Δo', 0.05]],
  'Cấu hình t₂g⁶eg⁰: CFSE = 6 × (−0,4Δo) + 0 × (+0,6Δo) = −2,4Δo, rất bền nên các phức spin thấp d⁶ như [Fe(CN)₆]⁴⁻ trơ về động học.');
form(PC, 'Trong ion phức [Ag(NH₃)₂]⁺, hãy điền số phối trí của Ag⁺.',
  [['so', 'Số phối trí', 'integer', 2]],
  'Ag⁺ liên kết với 2 phân tử NH₃ (phối tử một càng) nên số phối trí là 2, phức có dạng thẳng và dùng trong thuốc thử Tollens.');
form(PC, 'Cân bằng phản ứng KMnO₄ + FeSO₄ + H₂SO₄ → K₂SO₄ + MnSO₄ + Fe₂(SO₄)₃ + H₂O với hệ số nguyên nhỏ nhất. Hãy điền tổng hệ số của các chất tham gia (vế trái).',
  [['tong', 'Tổng hệ số vế trái', 'integer', 20]],
  'Phương trình cân bằng: 2KMnO₄ + 10FeSO₄ + 8H₂SO₄ → K₂SO₄ + 2MnSO₄ + 5Fe₂(SO₄)₃ + 8H₂O. Tổng hệ số vế trái là 2 + 10 + 8 = 20.');
form(PC, 'Cân bằng phản ứng K₂Cr₂O₇ + KI + H₂SO₄ → Cr₂(SO₄)₃ + I₂ + K₂SO₄ + H₂O với hệ số nguyên nhỏ nhất. Hãy điền tổng hệ số của các chất tham gia.',
  [['tong', 'Tổng hệ số vế trái', 'integer', 14]],
  'Phương trình: K₂Cr₂O₇ + 6KI + 7H₂SO₄ → Cr₂(SO₄)₃ + 3I₂ + 4K₂SO₄ + 7H₂O. Tổng hệ số vế trái bằng 1 + 6 + 7 = 14.');
{
  const m = 0.1 * 20 / 2 * 253.8;
  form(PC, 'Chuẩn độ iod bằng natri thiosunfat: I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻. Để chuẩn độ hết một mẫu iod cần 20 mL Na₂S₂O₃ 0,1 N. Tính khối lượng I₂ (I₂ = 253,8) trong mẫu theo mg, làm tròn đến số nguyên.',
    [['m', 'Khối lượng I₂', 'integer', Math.round(m), 'mg']],
    `Số milimol thiosunfat đã dùng là $n(\\text{S}_2\\text{O}_3^{2-}) = 0{,}1 \\times 20 = 2{,}0\\text{ mmol}$. Theo tỉ lệ phản ứng $1:2$, số milimol $\\text{I}_2$ bằng $1{,}0\\text{ mmol}$, suy ra $m = 1{,}0 \\times 253{,}8 = ${fmt(m, 1)}\\text{ mg} \\approx ${Math.round(m)}\\text{ mg}$.`);
}
{
  const p = 5 * 18.015 / 249.68 * 100;
  form(PC, 'Tính phần trăm khối lượng nước kết tinh trong CuSO₄·5H₂O (M = 249,68; H₂O = 18,015), làm tròn đến 1 chữ số thập phân.',
    [['p', 'Phần trăm nước', 'number', r(p, 1), '%', 0.1]],
    `Mỗi mol tinh thể ngậm nước $\\text{CuSO}_4\\cdot 5\\text{H}_2\\text{O}$ chứa $5\\text{ mol H}_2\\text{O}$ tương ứng khối lượng $5 \\times 18{,}015 = 90{,}075\\text{ g}$. Phần trăm khối lượng nước bằng $(90{,}075 / 249{,}68) \\times 100\\% = ${fmt(p, 1)}\\%$.`);
}
form(PC, 'Hãy điền số oxi hóa của Cl trong HClO₄, trong NaClO và trong KClO₃.',
  [['hclo4', 'Cl trong HClO₄', 'integer', 7], ['naclo', 'Cl trong NaClO', 'integer', 1], ['kclo3', 'Cl trong KClO₃', 'integer', 5]],
  'Áp dụng quy tắc tổng số oxi hóa trong phân tử bằng $0$ (với $\\text{H}=+1, \\text{Na}=+1, \\text{K}=+1, \\text{O}=-2$): trong $\\text{HClO}_4$ là $+7$; trong $\\text{NaClO}$ là $+1$; trong $\\text{KClO}_3$ là $+5$.');
form(PC, 'Trong phức [Pt(NH₃)₆]Cl₄ hãy điền số phối tử NH₃ ở cầu nội và số ion Cl⁻ ở cầu ngoại.',
  [['nh3', 'Số NH₃ cầu nội', 'integer', 6], ['cl', 'Số Cl⁻ cầu ngoại', 'integer', 4]],
  'Ion phức [Pt(NH₃)₆]⁴⁺ chứa 6 phối tử NH₃ ở cầu nội (Pt⁴⁺ và 6 NH₃ trung hòa); điện tích 4+ được cân bằng bởi 4 ion Cl⁻ ở cầu ngoại.');
form(PC, 'Khi hòa tan K₄[Fe(CN)₆] vào nước và điện ly hoàn toàn, mỗi đơn vị công thức cho tổng cộng bao nhiêu ion?',
  [['ion', 'Số ion', 'integer', 5]],
  'K₄[Fe(CN)₆] → 4K⁺ + [Fe(CN)₆]⁴⁻ nên cho 4 + 1 = 5 ion; ion phức bền không phân ly tiếp. Do đó hệ số van \'t Hoff lý tưởng i = 5.');
{
  const m = 2 * 1000 / 58.32;
  form(PC, 'Thuốc kháng acid chứa Mg(OH)₂ (M = 58,32). Tính số mmol HCl trong dạ dày được trung hòa bởi 1,0 g Mg(OH)₂ (Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O), làm tròn đến 1 chữ số thập phân.',
    [['m', 'Số mmol HCl', 'number', r(m, 1), 'mmol', 0.1]],
    `Số milimol $\\text{Mg(OH)}_2$ là $n = 1\\,000 / 58{,}32 = 17{,}15\\text{ mmol}$. Vì mỗi phân tử bazơ trung hòa $2$ phân tử $\\text{HCl}$, số milimol axit bị trung hòa bằng $2 \\times 17{,}15 = ${fmt(m, 1)}\\text{ mmol}$.`);
}
form(PC, 'Dung dịch NaHCO₃ 8,4% (w/v; M = 84) dùng trong điều trị toan chuyển hóa có nồng độ bao nhiêu mmol/mL?',
  [['c', 'Nồng độ', 'integer', 1, 'mmol/mL']],
  'Nồng độ $8{,}4\\%$ (w/v) tương ứng $8{,}4\\text{ g}/100\\text{ mL} = 84\\text{ g/L}$. Chia cho $M = 84\\text{ g/mol}$ cho đúng $1{,}0\\text{ mol/L} = 1\\text{ mmol/mL}$ $\\text{NaHCO}_3$ (tức $1\\text{ mEq/mL}$ mỗi ion).');
mcq(PC, 'Thuốc kháng ung thư cisplatin [PtCl₂(NH₃)₂] có hoạt tính, trong khi đồng phân trans-platin không có hoạt tính chống ung thư. Hai chất này là đồng phân gì?',
  ['Đồng phân hình học (cis/trans)', 'Đồng phân ion hóa', 'Đồng phân phối trí', 'Đồng phân quang học'],
  'Cisplatin có hai Cl cạnh nhau (cis) còn trans-platin có hai Cl đối nhau. Cùng thành phần phối tử nhưng khác sự sắp xếp không gian nên là đồng phân hình học; chỉ dạng cis liên kết chéo với DNA.',
  ['Đồng phân ion hóa đòi hỏi trao đổi phối tử giữa cầu nội và cầu ngoại, không xảy ra ở phức trung hòa này.', 'Đồng phân phối trí cần cả cation và anion đều là ion phức, không phù hợp với một phức trung hòa.', 'Phức vuông phẳng MA₂B₂ có mặt phẳng đối xứng nên không có đồng phân quang học.']);
mcq(PC, 'Natri thiosunfat Na₂S₂O₃ được dùng trong dược phẩm vì tính chất nào sau đây khi phản ứng với iod?',
  ['Là chất khử, khử I₂ thành I⁻ và bị oxi hóa thành tetrationat S₄O₆²⁻', 'Là chất oxi hóa, oxi hóa I⁻ thành I₂', 'Là axit mạnh trung hòa iod', 'Là chất tạo kết tủa với iod'],
  'Thiosunfat có S ở số oxi hóa trung bình +2 nên khử được I₂ theo I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻. Phản ứng định lượng này là cơ sở của phép chuẩn độ iod–thiosunfat.',
  ['I⁻ không bị oxi hóa trong phản ứng này; chính I₂ bị khử thành I⁻ bởi thiosunfat.', 'Thiosunfat là muối của axit yếu, tính chất đặc trưng khi gặp iod là tính khử chứ không phải tính axit.', 'Sản phẩm tạo thành đều tan trong nước nên không có kết tủa với iod.']);
mcq(PC, 'Vì sao dung dịch KMnO₄ thường được chuẩn hóa trong môi trường axit sunfuric loãng chứ không dùng axit clohiđric?',
  ['HCl bị KMnO₄ oxi hóa giải phóng Cl₂, làm sai lệch kết quả chuẩn độ', 'H₂SO₄ làm KMnO₄ đổi sang màu xanh lục', 'HCl làm kết tủa Mn²⁺', 'H₂SO₄ khử Mn²⁺ thành Mn kim loại'],
  'Trong môi trường HCl, ion Cl⁻ bị KMnO₄ oxi hóa tạo Cl₂ làm tiêu hao thêm thuốc thử và gây sai số, trong khi SO₄²⁻ không bị oxi hóa nên H₂SO₄ loãng được dùng.',
  ['MnO₄⁻ chuyển sang xanh lục chỉ trong môi trường kiềm, không phải khi dùng axit sunfuric.', 'MnCl₂ tan tốt trong nước nên Mn²⁺ không bị kết tủa bởi HCl.', 'H₂SO₄ loãng không đủ khử mạnh để chuyển Mn²⁺ thành kim loại.']);
