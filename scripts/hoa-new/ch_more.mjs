import { form, mcq, fmt, r, R, F } from './lib.mjs';

const NT = 'hvc-nguyen-tu';
const LK = 'hvc-lien-ket';
const DC = 'hvc-dai-cuong';
const ND = 'hvc-nhiet-dong';
const DH = 'hvc-dong-hoc-cb';
const DD = 'hvc-dung-dich-dien-hoa';
const PC = 'hvc-phuc-chat';

// ===== CHƯƠNG 1: +5 form, +2 mcq =====
form(NT, 'Nguyên tử Zn ($Z = 30$) có cấu hình $[\\text{Ar}]3d^{10}4s^2$. Khi tạo ion $\\text{Zn}^{2+}$, ion này có bao nhiêu electron phân lớp $3d$ và bao nhiêu electron độc thân?',
  [['e_3d', 'Số electron 3d', 'integer', 10], ['doc_than', 'Electron độc thân', 'integer', 0]],
  'Khi ion hóa kim loại chuyển tiếp dãy 1, các electron $4s$ bị tách trước $3d$. Do đó $\\text{Zn}^{2+}$ có cấu hình $[\\text{Ar}]3d^{10}$ (cả $5$ orbital $3d$ đều đã ghép đôi), nên số electron $3d$ bằng $10$ và số electron độc thân bằng $0$.');
{
  const zEff = 17 - (2 * 1.0 + 8 * 0.85 + 6 * 0.35);
  form(NT, 'Theo quy tắc chắn Slater, tính điện tích hạt nhân hiệu dụng $Z^*$ tác dụng lên một electron $3p$ của nguyên tử clo ($Z = 17$; $1s^22s^22p^63s^23p^5$). Làm tròn đến 2 chữ số thập phân.',
    [['z_hd', 'Z*', 'number', r(zEff), undefined, 0.01]],
    `Với electron $3p$, các electron cùng nhóm $(3s, 3p)$ gồm $6$ electron chắn $6 \\times 0{,}35 = 2{,}10$; $8$ electron lớp $n = 2$ chắn $8 \\times 0{,}85 = 6{,}80$; $2$ electron lớp $n = 1$ chắn $2 \\times 1{,}00 = 2{,}00$. Tổng $\\sigma = 10{,}90 \\Rightarrow Z^* = 17 - 10{,}90 = ${fmt(zEff)}$.`);
}
form(NT, 'Nguyên tử X ở chu kỳ $4$, nhóm $\\text{VIA}$ (nhóm $16$, Selen, cấu hình $[\\text{Ar}]3d^{10}4s^24p^4$). Hãy điền số hiệu nguyên tử $Z$ và số electron độc thân ở trạng thái cơ bản của X.',
  [['z', 'Số hiệu Z', 'integer', 34], ['doc_than', 'Electron độc thân', 'integer', 2]],
  'Tổng số electron của $[\\text{Ar}]3d^{10}4s^24p^4$ là $18 + 10 + 2 + 4 = 34$ (Se). Phân lớp $4p^4$ có $1$ orbital ghép đôi và $2$ orbital chứa $1$ electron theo quy tắc Hund nên có $2$ electron độc thân.');
{
  const m = 79 * 0.5069 + 81 * 0.4931;
  form(NT, 'Brom tự nhiên gồm $50{,}69\\%$ đồng vị $^{79}\\text{Br}$ và $49{,}31\\%$ đồng vị $^{81}\\text{Br}$. Tính nguyên tử khối trung bình của brom, làm tròn đến 2 chữ số thập phân.',
    [['m', 'Nguyên tử khối TB', 'number', r(m), undefined, 0.01]],
    `Nguyên tử khối trung bình bằng $79 \\times 0{,}5069 + 81 \\times 0{,}4931 = ${fmt(m, 4)} \\approx ${fmt(m)}$. Hai đồng vị có tỉ lệ gần $1:1$ nên khối lượng trung bình gần chính giữa $79$ và $81$.`);
}
form(NT, 'Cho các nhận xét về bảng tuần hoàn và cấu tạo nguyên tử:\n(1) Nguyên tử có bộ số lượng tử $(3, 1, 0, +1/2)$ thuộc phân lớp $3p$.\n(2) Trong cùng một chu kỳ từ trái sang phải, bán kính nguyên tử nhóm A nhìn chung tăng.\n(3) Ion $\\text{Ca}^{2+}$ ($Z=20$) đẳng electron với $\\text{Cl}^-$ ($Z=17$).\n(4) Nguyên lý Pauli cho phép tối đa $2$ electron cùng spin nằm trong một orbital.\nCó bao nhiêu nhận xét ĐÚNG?',
  [['so_dung', 'Số nhận xét đúng', 'integer', 2]],
  'Nhận xét (1) đúng ($n=3, l=1$ là $3p$); (3) đúng (đều có $18$ electron). Nhận xét (2) sai vì bán kính nhóm A nhìn chung giảm từ trái sang phải khi $Z^*$ tăng; (4) sai vì hai electron cùng AO phải có spin đối song. Tổng cộng có $2$ nhận xét đúng.');

mcq(NT, 'Trong các tiểu phân đẳng electron $\\text{N}^{3-}$, $\\text{O}^{2-}$, $\\text{F}^-$, $\\text{Na}^+$, $\\text{Mg}^{2+}$, tiểu phân nào có bán kính lớn nhất?',
  ['$\\text{N}^{3-}$', '$\\text{O}^{2-}$', '$\\text{Na}^+$', '$\\text{Mg}^{2+}$'],
  'Cả năm tiểu phân đều có cùng cấu hình $1s^22s^22p^6$ ($10$ electron). Khi số electron như nhau, hạt nhân nào có số proton $Z$ nhỏ nhất ($Z = 7$ ở nitơ) hút vỏ electron yếu nhất nên $\\text{N}^{3-}$ có bán kính lớn nhất.',
  ['Oxy có $Z = 8$ hút $10$ electron mạnh hơn nitơ ($Z = 7$) nên bán kính $\\text{O}^{2-}$ nhỏ hơn $\\text{N}^{3-}$.', 'Natri có $Z = 11$ hút $10$ electron rất mạnh khiến cation $\\text{Na}^+$ co nhỏ đáng kể so với các anion.', 'Magie có $Z = 12$ lớn nhất trong dãy nên $\\text{Mg}^{2+}$ có bán kính nhỏ nhất chứ không phải lớn nhất.']);
mcq(NT, 'Trong chu kỳ $2$, năng lượng ion hóa thứ nhất $I_1$ của $\\text{Be}$ ($Z=4$) lớn hơn $\\text{B}$ ($Z=5$) và của $\\text{N}$ ($Z=7$) lớn hơn $\\text{O}$ ($Z=8$) chủ yếu do nguyên nhân nào?',
  ['Cấu hình bão hòa phân lớp $2s^2$ ở $\\text{Be}$ và bán bão hòa $2p^3$ ở $\\text{N}$ bền vững hơn.', 'Bán kính nguyên tử của $\\text{B}$ và $\\text{O}$ lớn hơn nhiều so với $\\text{Be}$ và $\\text{N}$.', 'Phân lớp $2p$ có năng lượng thấp hơn phân lớp $2s$ nên electron $2p$ khó tách hơn.', 'Hiệu ứng chắn của electron $1s$ đối với lớp ngoài giảm đột ngột tại $\\text{B}$ và $\\text{O}$.'],
  'Tách electron đầu tiên của $\\text{B}$ là tách electron $2p^1$ mức năng lượng cao hơn và bị $2s^2$ chắn tốt hơn so với tách khỏi phân lớp bão hòa $2s^2$ của $\\text{Be}$. Tương tự, $\\text{N}$ ($2p^3$) bán bão hòa đối xứng bền, còn $\\text{O}$ ($2p^4$) có cặp electron ghép đôi đẩy nhau nên dễ tách $1$ electron hơn.',
  ['Trong một chu kỳ, bán kính nguyên tử giảm dần từ trái sang phải nên bán kính $\\text{B}$ nhỏ hơn $\\text{Be}$ và $\\text{O}$ nhỏ hơn $\\text{N}$.', 'Trong nguyên tử nhiều electron, năng lượng phân lớp $2p$ cao hơn $2s$, nên electron $2p$ ở $\\text{B}$ thực chất dễ tách hơn $2s$ của $\\text{Be}$.', 'Hai electron $1s$ nằm ở lớp trong chắn tương tự cho cả chu kỳ $2$, không có sự sụt giảm đột ngột tại $\\text{B}$ hay $\\text{O}$.']);

// ===== CHƯƠNG 2: +6 form, +2 mcq =====
form(LK, 'Ion phức hoặc phân tử có công thức tổng quát $\\text{XeOF}_4$ gồm nguyên tử $\\text{Xe}$ trung tâm liên kết với $1$ $\\text{O}$ (nối đôi $\\text{Xe}=\\text{O}$) và $4$ $\\text{F}$. Hãy điền số miền liên kết, số cặp electron tự do trên $\\text{Xe}$ và tổng số miền electron quanh $\\text{Xe}$.',
  [['lk', 'Số miền liên kết', 'integer', 5], ['td', 'Cặp tự do trên Xe', 'integer', 1], ['tong', 'Tổng miền electron', 'integer', 6]],
  '$\\text{Xe}$ có $8$ electron hóa trị, dùng $2$ electron tạo liên kết đôi với $\\text{O}$ ($1$ miền liên kết) và $4$ electron tạo $4$ liên kết đơn với $\\text{F}$ ($4$ miền liên kết), còn lại $2$ electron tương ứng $1$ cặp tự do. Tổng cộng có $5 + 1 = 6$ miền electron (dạng $\\text{AX}_5\\text{E}_1$, tháp đáy vuông).');
form(LK, 'Tính điện tích hình thức của nguyên tử trung tâm $\\text{P}$ trong ion photphat $\\text{PO}_4^{3-}$ khi viết theo cấu trúc bát tử hoàn chỉnh gồm $4$ liên kết đơn $\\text{P}-\\text{O}$ (không có liên kết đôi). Điền giá trị nguyên.',
  [['fc', 'Điện tích hình thức P', 'integer', 1]],
  'Nguyên tử $\\text{P}$ thuộc nhóm $\\text{VA}$ nên có $5$ electron hóa trị. Trong cấu trúc $4$ liên kết đơn, $\\text{P}$ không có cặp tự do và có $4$ liên kết nên điện tích hình thức bằng $5 - 0 - 4 = +1$ (trong khi mỗi $\\text{O}$ mang $-1$).');
form(LK, 'Theo thuyết MO, ion nitrosoni $\\text{NO}^+$ có bao nhiêu electron hóa trị, số electron trên các MO liên kết và bậc liên kết?',
  [['ht', 'Electron hóa trị', 'integer', 10], ['lk', 'Electron MO liên kết', 'integer', 8], ['bo', 'Bậc liên kết', 'integer', 3]],
  'Nitơ góp $5$, oxy góp $6$ và điện tích $+1$ trừ $1$ nên $\\text{NO}^+$ có $10$ electron hóa trị (đẳng electron với $\\text{CO}$ và $\\text{N}_2$). Cấu hình gồm $8$ electron trên MO liên kết ($\\sigma_{2s}, \\pi_{2p}, \\sigma_{2p}$) và $2$ trên $\\sigma^*_{2s}$, suy ra bậc liên kết $(8-2)/2 = 3$.');
form(LK, 'Trong phân tử cafein ($\\text{C}_8\\text{H}_{10}\\text{N}_4\\text{O}_2$, chứa $2$ vòng ngưng tụ và $2$ nhóm $\\text{C}=\\text{O}$, $1$ nối đôi $\\text{C}=\\text{C}$, $1$ nối đôi $\\text{C}=\\text{N}$), hãy đếm tổng số liên kết $\\sigma$ và số liên kết $\\pi$ trong phân tử.',
  [['sigma', 'Số liên kết σ', 'integer', 25], ['pi', 'Số liên kết π', 'integer', 4]],
  'Tổng số nguyên tử là $8 + 10 + 4 + 2 = 24$ và cấu trúc có $2$ vòng nên số liên kết $\\sigma = 24 - 1 + 2 = 25$. Số liên kết $\\pi$ gồm $2$ (trong $2$ nhóm $\\text{C}=\\text{O}$) $+ 1$ ($\\text{C}=\\text{C}$) $+ 1$ ($\\text{C}=\\text{N}$) $= 4$.');
{
  const mu = Math.sqrt(2 * 4);
  form(LK, 'Một phân tử $\\text{O}_2$ ở trạng thái cơ bản có $2$ electron độc thân trên cặp orbital $\\pi^*_{2p}$. Tính momen từ chỉ spin $\\mu_s = \\sqrt{n(n+2)}$ (BM) của $\\text{O}_2$, làm tròn đến 2 chữ số thập phân.',
    [['mu', 'Momen từ μ_s', 'number', r(mu), 'BM', 0.02]],
    `Với $n = 2$ electron độc thân, momen từ chỉ spin của phân tử $\\text{O}_2$ là $\\mu_s = \\sqrt{2(2+2)} = \\sqrt{8} = ${fmt(mu)}$ BM, khẳng định tính thuận từ mạnh của oxy lỏng.`);
}
form(LK, 'Xét các chất sau ở điều kiện thường: $\\text{HF}$, $\\text{NH}_3$, $\\text{H}_2\\text{O}$, $\\text{CH}_4$, $\\text{C}_2\\text{H}_5\\text{OH}$, $\\text{CO}_2$. Có bao nhiêu chất tạo được liên kết hydro giữa các phân tử cùng loại?',
  [['so', 'Số chất tạo LKH', 'integer', 4]],
  'Liên kết hydro giữa các phân tử cùng loại đòi hỏi vừa có nguyên tử $\\text{H}$ gắn với nguyên tử độ âm điện lớn kích thước nhỏ ($\\text{F}, \\text{O}, \\text{N}$) vừa có cặp electron tự do. Các chất thỏa mãn là $\\text{HF}$, $\\text{NH}_3$, $\\text{H}_2\\text{O}$ và $\\text{C}_2\\text{H}_5\\text{OH}$ ($4$ chất); $\\text{CH}_4$ và $\\text{CO}_2$ không tạo được.');

mcq(LK, 'Vì sao nhiệt độ sôi của $\\text{H}_2\\text{O}$ ($100^\\circ\\text{C}$) cao hơn $\\text{HF}$ ($19{,}5^\\circ\\text{C}$) dù độ âm điện của $\\text{F}$ lớn hơn $\\text{O}$?',
  ['Mỗi phân tử $\\text{H}_2\\text{O}$ tạo được trung bình số liên kết hydro nhiều gấp đôi (lên tới $4$) tạo mạng không gian ba chiều, còn $\\text{HF}$ chỉ tạo chuỗi ziczac.', 'Phân tử khối của $\\text{H}_2\\text{O}$ lớn hơn nhiều so với phân tử khối của $\\text{HF}$.', 'Liên kết cộng hóa trị $\\text{O}-\\text{H}$ phân cực mạnh hơn liên kết $\\text{H}-\\text{F}$.', 'Ở trạng thái lỏng, $\\text{HF}$ phân ly hoàn toàn thành ion nên dễ bay hơi hơn.'],
  'Mỗi $\\text{H}_2\\text{O}$ có $2$ nguyên tử $\\text{H}$ cho và $2$ cặp electron tự do nhận, hình thành mạng lưới liên kết hydro không gian ba chiều ($4$ liên kết quanh mỗi phân tử). Ngược lại $\\text{HF}$ chỉ có $1\\text{ H}$ linh động nên tạo chuỗi mạch thẳng hoặc vòng nhỏ, cần ít năng lượng hơn để phá vỡ khi sôi.',
  ['Phân tử khối của $\\text{H}_2\\text{O}$ ($18$) thực chất còn nhỏ hơn $\\text{HF}$ ($20$) nên yếu tố khối lượng không giải thích được.', 'Flo có độ âm điện $4{,}0$ lớn hơn oxy $3{,}5$, nên liên kết đơn lẻ $\\text{H}-\\text{F}$ phân cực hơn $\\text{O}-\\text{H}$.', 'Nếu một chất phân ly thành ion mạnh thì lực hút tĩnh điện càng lớn làm tăng nhiệt độ sôi, không làm giảm.']);
mcq(LK, 'Trong bốn hợp chất $\\text{CH}_4$, $\\text{NH}_3$, $\\text{H}_2\\text{O}$ và $\\text{NF}_3$, góc liên kết giảm dần theo thứ tự nào sau đây?',
  ['$\\text{CH}_4\\ (109{,}5^\\circ) > \\text{NH}_3\\ (107^\\circ) > \\text{H}_2\\text{O}\\ (104{,}5^\\circ) > \\text{NF}_3\\ (102{,}5^\\circ)$', '$\\text{H}_2\\text{O} > \\text{NH}_3 > \\text{CH}_4 > \\text{NF}_3$', '$\\text{CH}_4 > \\text{H}_2\\text{O} > \\text{NH}_3 > \\text{NF}_3$', '$\\text{NF}_3 > \\text{NH}_3 > \\text{H}_2\\text{O} > \\text{CH}_4$'],
  'Cả bốn phân tử đều có $4$ miền electron quanh nguyên tử trung tâm. Cặp tự do đẩy mạnh hơn cặp liên kết nên góc giảm từ $\\text{CH}_4$ ($0$ cặp tự do) đến $\\text{NH}_3$ ($1$ cặp) và $\\text{H}_2\\text{O}$ ($2$ cặp). Ở $\\text{NF}_3$, các nguyên tử $\\text{F}$ âm điện cao kéo mật độ electron ra xa $\\text{N}$, làm giảm lực đẩy giữa các cặp liên kết nên góc nhỏ hơn $\\text{NH}_3$ và thậm chí nhỏ hơn $\\text{H}_2\\text{O}$.',
  ['Thứ tự này xếp đảo ngược tác dụng nén góc của các cặp electron tự do.', 'Nước có $2$ cặp tự do nén góc mạnh hơn amoniac chỉ có $1$ cặp tự do.', 'Sự có mặt của cặp tự do và nguyên tử F hút mật độ electron luôn làm góc nhỏ hơn $109{,}5^\\circ$ của tứ diện đều.']);

// ===== CHƯƠNG 3: +7 form, +20 mcq (tăng mạnh chương 3 từ 47 -> 74) =====
form(DC, 'Dịch truyền tĩnh mạch Ringer lactat chứa $0{,}30\\text{ g}$ $\\text{KCl}$ ($M = 74{,}55\\text{ g/mol}$) trong $1\\,000\\text{ mL}$ dung dịch. Tính nồng độ ion $\\text{K}^+$ theo đơn vị $\\text{mmol/L}$ ($\\text{mEq/L}$), làm tròn đến 2 chữ số thập phân.',
  [['c_k', 'Nồng độ K⁺', 'number', r(300 / 74.55), 'mmol/L', 0.02]],
  `Khối lượng $\\text{KCl}$ trong $1\\text{ L}$ là $300\\text{ mg}$. Số milimol $\\text{KCl}$ (cũng là số milimol $\\text{K}^+$) bằng $300 / 74{,}55 = ${(300 / 74.55).toFixed(3).replace('.', ',')} \\approx ${fmt(300 / 74.55)}$ mmol/L.`);
{
  const p = (1.5 * 0.082 * 300) / 5.0;
  form(DC, 'Nạp $1{,}50\\text{ mol}$ khí lý tưởng vào bình kín dung tích $5{,}00\\text{ L}$ ở $27^\\circ\\text{C}$ ($300\\text{ K}$). Tính áp suất khí trong bình (atm; lấy $R = 0{,}082\\text{ atm·L/(mol·K)}$), làm tròn đến 2 chữ số thập phân.',
    [['p', 'Áp suất P', 'number', r(p), 'atm', 0.02]],
    `Áp dụng phương trình trạng thái khí lý tưởng $P = nRT/V = 1{,}50 \\times 0{,}082 \\times 300 / 5{,}00 = ${fmt(p)}$ atm.`);
}
{
  const m = 4.0 * 1.12 * 37.5 / 100;
  form(DC, 'Một bệnh nhân cân nặng $75\\text{ kg}$ được chỉ định tiêm tĩnh mạch kháng sinh với liều $4{,}0\\text{ mg/kg}$ từ ống thuốc có hàm lượng $100\\text{ mg/mL}$. Tính thể tích thuốc (mL) cần rút cho một liều, làm tròn đến 1 chữ số thập phân. (Gợi ý: $4{,}0 \\times 75 = 300\\text{ mg}$).',
    [['v', 'Thể tích thuốc', 'number', 3.0, 'mL', 0.05]],
    'Tổng liều cần dùng là $4{,}0 \\times 75 = 300\\text{ mg}$. Với nồng độ $100\\text{ mg/mL}$, thể tích thuốc cần rút là $V = 300 / 100 = 3{,}0\\text{ mL}$.');
}
{
  const v2 = (1.0 * 2.0 / 300) * 450 / 1.5;
  form(DC, 'Một lượng khí lý tưởng chiếm thể tích $2{,}00\\text{ L}$ ở $300\\text{ K}$ và $1{,}00\\text{ atm}$. Đưa khí đến $450\\text{ K}$ và áp suất $1{,}50\\text{ atm}$, thể tích mới bằng bao nhiêu lít? Làm tròn đến 1 chữ số thập phân.',
    [['v2', 'Thể tích V₂', 'number', r(v2, 1), 'L', 0.05]],
    `Theo phương trình kết hợp $\\frac{P_1V_1}{T_1} = \\frac{P_2V_2}{T_2}$, suy ra $V_2 = V_1 \\cdot \\frac{P_1}{P_2} \\cdot \\frac{T_2}{T_1} = 2{,}00 \\times \\frac{1{,}00}{1{,}50} \\times \\frac{450}{300} = ${fmt(v2, 1)}$ L.`);
}
{
  const rate = Math.sqrt(32 / 2);
  form(DC, 'Theo định luật khuếch tán Graham, tốc độ khuếch tán của khí tỉ lệ nghịch với căn bậc hai khối lượng mol ($v_1/v_2 = \\sqrt{M_2/M_1}$). Khí $\\text{H}_2$ ($M=2$) khuếch tán nhanh gấp mấy lần khí $\\text{O}_2$ ($M=32$) ở cùng điều kiện?',
    [['lan', 'Tỉ số tốc độ', 'integer', rate, 'lần']],
    'Áp dụng định luật Graham ở cùng điều kiện nhiệt độ và áp suất: $\\frac{v_{\\text{H}_2}}{v_{\\text{O}_2}} = \\sqrt{\\frac{32}{2}} = \\sqrt{16} = 4\\text{ lần}$ vì phân tử nhẹ hơn chuyển động nhanh hơn.');
}
form(DC, 'Trộn $100\\text{ g}$ dung dịch $\\text{NaCl } 10\\%$ (kl/kl) với $100\\text{ g}$ dung dịch $\\text{NaCl } 20\\%$ (kl/kl). Tính nồng độ phần trăm ($C\\%$ kl/kl) của dung dịch thu được, làm tròn đến số nguyên.',
  [['c', 'Nồng độ C%', 'integer', 15, '%']],
  'Tổng khối lượng $\\text{NaCl}$ là $10 + 20 = 30\\text{ g}$; tổng khối lượng dung dịch là $100 + 100 = 200\\text{ g}$. Nồng độ $C\\% = (30 / 200) \\times 100\\% = 15\\%$.');
{
  const cm = 18 / 180 / 0.2;
  form(DC, 'Hòa tan $18{,}0\\text{ g}$ glucose ($M = 180\\text{ g/mol}$) vào $200\\text{ g}$ nước nguyên chất. Tính nồng độ molan ($C_m$, mol/kg dung môi) của dung dịch, làm tròn đến 1 chữ số thập phân.',
    [['cm', 'Nồng độ molan', 'number', r(cm, 1), 'mol/kg', 0.05]],
    `Số mol glucose $n = 18{,}0 / 180 = 0{,}10\\text{ mol}$. Khối lượng dung môi là $0{,}200\\text{ kg}$, suy ra $C_m = 0{,}10 / 0{,}200 = ${fmt(cm, 1)}$ mol/kg.`);
}

mcq(DC, 'Theo định luật Dalton về áp suất riêng phần, trong một hỗn hợp khí lý tưởng không phản ứng hóa học với nhau, áp suất toàn phần bằng:',
  ['Tổng áp suất riêng phần của từng khí thành phần trong hỗn hợp.', 'Trung bình cộng áp suất riêng phần của các khí thành phần.', 'Tích của phần mol với nhiệt độ tuyệt đối của bình chứa.', 'Hiệu giữa áp suất khí nặng nhất và khí nhẹ nhất.'],
  'Định luật Dalton phát biểu $P_{\\text{tổng}} = \\sum P_i$, trong đó áp suất riêng phần $P_i = x_i P_{\\text{tổng}}$ đúng bằng áp suất mà khí $i$ tạo ra nếu chiếm toàn bộ thể tích bình ở cùng nhiệt độ.',
  ['Nếu lấy trung bình cộng thì càng nhiều khí áp suất tổng càng giảm, mâu thuẫn với thực nghiệm.', 'Tích phần mol và nhiệt độ không có đơn vị của áp suất và không tuân theo $PV = nRT$.', 'Áp suất các khí cộng hưởng đóng góp va chạm lên thành bình chứ không triệt tiêu nhau.']);

mcq(DC, 'Khí thực tuân theo gần đúng phương trình khí lý tưởng nhất trong điều kiện nào sau đây?',
  ['Áp suất thấp và nhiệt độ cao.', 'Áp suất rất cao và nhiệt độ rất thấp.', 'Áp suất rất cao và thể tích bình rất nhỏ.', 'Gần điểm hóa lỏng của chất khí.'],
  'Ở áp suất thấp, khoảng cách giữa các phân tử lớn nên thể tích riêng của phân tử không đáng kể; ở nhiệt độ cao, động năng lớn làm lực tương tác hút giữa các phân tử trở nên không đáng kể, nên khí thực tiến gần khí lý tưởng.',
  ['Ở áp suất cao và nhiệt độ thấp, các phân tử ở sát nhau và chuyển động chậm nên sai lệch khỏi khí lý tưởng rất lớn.', 'Thể tích bình rất nhỏ và áp suất cao khiến thể tích bản thân phân tử không thể bỏ qua.', 'Gần điểm hóa lỏng, lực hút liên phân tử mạnh đến mức sắp ngưng tụ thành lỏng nên không thể coi là khí lý tưởng.']);

mcq(DC, 'Sự khác biệt cốt lõi giữa nồng độ mol ($C_M$, mol/L) và nồng độ molan ($C_m$, mol/kg) là:',
  ['$C_M$ tính theo thể tích dung dịch nên thay đổi theo nhiệt độ, còn $C_m$ tính theo khối lượng dung môi nên không đổi theo nhiệt độ.', '$C_M$ chỉ áp dụng cho chất điện ly, còn $C_m$ chỉ áp dụng cho chất không điện ly.', '$C_m$ luôn nhỏ hơn $C_M$ đối với mọi loại dung dịch nước ở mọi nồng độ.', '$C_M$ dùng khối lượng chất tan, còn $C_m$ dùng thể tích chất tan.'],
  'Thể tích dung dịch giãn nở khi nhiệt độ thay đổi làm $C_M$ phụ thuộc nhiệt độ, trong khi khối lượng dung môi (kg) bất biến theo nhiệt độ nên $C_m$ rất hữu ích khi khảo sát tính chất nhiệt động của dung dịch như độ hạ điểm đông.',
  ['Cả $C_M$ và $C_m$ đều áp dụng chung cho mọi chất tan điện ly lẫn không điện ly.', 'Trong dung dịch nước rất loãng có khối lượng riêng nhỏ hơn $1$ hoặc nhiều chất tan chiếm chỗ, $C_m$ có thể lớn hơn $C_M$.', 'Cả hai loại nồng độ đều đặt số mol chất tan ở tử số, chỉ khác nhau ở mẫu số.']);

mcq(DC, 'Trong phản ứng oxy hóa – khử $2\\text{KMnO}_4 + 10\\text{FeSO}_4 + 8\\text{H}_2\\text{SO}_4 \\rightarrow \\text{K}_2\\text{SO}_4 + 2\\text{MnSO}_4 + 5\\text{Fe}_2(\\text{SO}_4)_3 + 8\\text{H}_2\\text{O}$, đương lượng gam của $\\text{FeSO}_4$ ($M = 152\\text{ g/mol}$) bằng:',
  ['$152\\text{ g/đương lượng}$ vì mỗi $\\text{Fe}^{2+}$ chỉ nhường $1$ electron thành $\\text{Fe}^{3+}$.', '$76\\text{ g/đương lượng}$ vì hệ số $\\text{Fe}_2(\\text{SO}_4)_3$ có hai nguyên tử sắt.', '$30{,}4\\text{ g/đương lượng}$ vì có $5$ cặp electron trao đổi.', '$304\\text{ g/đương lượng}$ vì phân tử sản phẩm chứa $2$ nguyên tử sắt.'],
  'Trong phản ứng oxy hóa – khử, đương lượng gam bằng khối lượng mol chia cho số electron một đơn vị công thức cho hoặc nhận. $\\text{Fe}^{2+} \\rightarrow \\text{Fe}^{3+} + 1e^-$ nên $n_e = 1$ và $Đ(\\text{FeSO}_4) = 152/1 = 152\\text{ g/đương lượng}$.',
  ['Chỉ số $2$ trong công thức sản phẩm $\\text{Fe}_2(\\text{SO}_4)_3$ không làm thay đổi số electron mà một mol $\\text{FeSO}_4$ nhường.', 'Số $5$ là hệ số cân bằng của muối sắt(III), không phải số electron một mol $\\text{FeSO}_4$ nhường.', 'Không nhân đôi $M$ của chất tham gia theo chỉ số sản phẩm khi tính đương lượng gam.']);

mcq(DC, 'Trong phản ứng $\\text{H}_3\\text{PO}_4 + \\text{NaOH} \\rightarrow \\text{NaH}_2\\text{PO}_4 + \\text{H}_2\\text{O}$, đương lượng gam của $\\text{H}_3\\text{PO}_4$ ($M = 98\\text{ g/mol}$) bằng:',
  ['$98\\text{ g/đương lượng}$ vì mỗi phân tử $\\text{H}_3\\text{PO}_4$ chỉ trao đổi $1$ ion $\\text{H}^+$.', '$49\\text{ g/đương lượng}$ vì vẫn còn hai nguyên tử hydro chưa phản ứng.', '$32{,}7\\text{ g/đương lượng}$ vì $\\text{H}_3\\text{PO}_4$ là axit ba nấc.', '$196\\text{ g/đương lượng}$ vì phản ứng tạo một mol nước.'],
  'Đương lượng gam của axit phụ thuộc phản ứng cụ thể: bằng khối lượng mol chia cho số $\\text{H}^+$ thực sự trao đổi. Ở đây tạo $\\text{H}_2\\text{PO}_4^-$, tức chỉ $1\\text{ H}^+$ bị trung hòa nên $Đ = 98/1 = 98\\text{ g/đương lượng}$.',
  ['$49$ là đương lượng gam khi tạo muối $\\text{HPO}_4^{2-}$ (trao đổi $2\\text{ H}^+$), không đúng cho phản ứng này.', '$32{,}7 = 98/3$ chỉ đúng khi trung hòa hoàn toàn cả ba nấc tạo $\\text{PO}_4^{3-}$.', 'Đương lượng gam không bao giờ lớn hơn khối lượng mol trong phản ứng axit–bazơ đơn giản.']);

mcq(DC, 'Nếu pha loãng một dung dịch từ thể tích $V_1$ lên thể tích $V_2$ bằng cách chỉ thêm dung môi nguyên chất, đại lượng nào sau đây KHÔNG thay đổi?',
  ['Số mol chất tan ($n = C_1V_1 = C_2V_2$).', 'Nồng độ mol của dung dịch ($C_M$).', 'Áp suất thẩm thấu của dung dịch.', 'Khối lượng riêng của dung dịch (nếu khác dung môi).'],
  'Khi thêm dung môi nguyên chất mà không thêm hay bớt chất tan, tổng số mol chất tan bảo toàn ($C_1V_1 = C_2V_2$). Thể tích tăng kéo theo nồng độ mol và áp suất thẩm thấu đều giảm xuống.',
  ['Thể tích tăng mà số mol giữ nguyên làm nồng độ mol giảm tỉ lệ nghịch với thể tích.', 'Áp suất thẩm thấu tỉ lệ thuận với nồng độ chất tan nên cũng giảm khi pha loãng.', 'Khối lượng riêng thay đổi tiến gần hơn tới khối lượng riêng của dung môi nguyên chất.']);

mcq(DC, 'Trong phân tích kiểm nghiệm dược phẩm, nồng độ $1\\text{ ppm}$ (part per million) của một tạp chất trong dung dịch nước loãng tương ứng gần nhất với:',
  ['$1\\text{ mg}$ chất tan trong $1\\text{ L}$ dung dịch (hoặc $1\\text{ mg/kg}$).', '$1\\text{ g}$ chất tan trong $1\\text{ L}$ dung dịch.', '$1\\,\\mu\\text{g}$ chất tan trong $1\\text{ L}$ dung dịch.', '$0{,}1\\text{ g}$ chất tan trong $100\\text{ mL}$ dung dịch.'],
  'Một phần triệu ($10^{-6}$) theo khối lượng là $1\\text{ mg}/1\\text{ kg}$ ($10^{-3}\\text{ g}/10^3\\text{ g} = 10^{-6}$). Vì $1\\text{ L}$ dung dịch nước loãng có khối lượng xấp xỉ $1\\text{ kg}$ nên $1\\text{ ppm} \\approx 1\\text{ mg/L}$.',
  ['$1\\text{ g/L}$ tương ứng tỉ lệ $1/1\\,000 = 1\\,000\\text{ ppm}$, tức lớn hơn một nghìn lần.', '$1\\,\\mu\\text{g/L}$ tương ứng tỉ lệ $10^{-9}$, tức $1\\text{ ppb}$ (một phần tỉ).', '$0{,}1\\text{ g}/100\\text{ mL}$ là dung dịch $0{,}1\\%$ hay $1\\text{ g/L} = 1\\,000\\text{ ppm}$.']);

mcq(DC, 'Khi một dung dịch $\\text{HCl}$ đặc có khối lượng riêng $1{,}18\\text{ g/mL}$ và nồng độ $36\\%$ (kl/kl), biểu thức tính nồng độ mol của dung dịch này ($M_{\\text{HCl}} = 36{,}46\\text{ g/mol}$) là:',
  ['$C_M = \\frac{10 \\times C\\% \\times d}{M} = \\frac{10 \\times 36 \\times 1{,}18}{36{,}46}$', '$C_M = \\frac{C\\% \\times d}{10 \\times M}$', '$C_M = \\frac{100 \\times M}{C\\% \\times d}$', '$C_M = \\frac{C\\% \\times M}{10 \\times d}$'],
  'Xét $1\\text{ L}$ ($1\\,000\\text{ mL}$) dung dịch: khối lượng dung dịch là $1\\,000 \\cdot d$ (g), khối lượng chất tan là $1\\,000 \\cdot d \\cdot \\frac{C\\%}{100} = 10 \\cdot C\\% \\cdot d$ (g). Chia cho $M$ thu được $C_M = 10 \\cdot C\\% \\cdot d / M$.',
  ['Hệ số chuyển đổi $1\\,000\\text{ mL} / 100\\%$ bằng $10$ ở tử số chứ không phải chia $10$ ở mẫu số.', 'Nghịch đảo phân số cho đơn vị là $\\text{L/mol}$ chứ không phải nồng độ $\\text{mol/L}$.', 'Để tính số mol phải chia khối lượng chất tan cho $M$ chứ không phải nhân $M$ ở tử số.']);

mcq(DC, 'Số chữ số có nghĩa của phép đo khối lượng $0{,}04050\\text{ g}$ trên cân phân tích là:',
  ['$4$ chữ số có nghĩa.', '$5$ chữ số có nghĩa.', '$6$ chữ số có nghĩa.', '$3$ chữ số có nghĩa.'],
  'Các số $0$ đứng bên trái chữ số khác $0$ đầu tiên ($0{,}0...$) chỉ dùng để định vị dấu thập phân nên không có nghĩa. Kể từ chữ số $4$ trở đi gồm $4, 0, 5, 0$ (số $0$ tận cùng sau dấu thập phân có nghĩa), nên có đúng $4$ chữ số có nghĩa.',
  ['Số $0$ đứng ngay trước chữ số $4$ không phải chữ số có nghĩa nên không đếm được $5$.', 'Hai chữ số $0$ đầu tiên chỉ xác định bậc độ lớn của đơn vị, không phản ánh độ chính xác phép cân.', 'Số $0$ nằm giữa $4$ và $5$ và số $0$ cuối sau dấu thập phân đều là chữ số có nghĩa nên không phải chỉ có $3$.']);

mcq(DC, 'Định luật thành phần không đổi (Proust) khẳng định điều gì về một hợp chất hóa học tinh khiết?',
  ['Một hợp chất tinh khiết luôn chứa cùng các nguyên tố hóa hợp theo cùng một tỉ lệ khối lượng xác định, không phụ thuộc nguồn gốc điều chế.', 'Khối lượng sản phẩm luôn bằng khối lượng chất phản ứng trong mọi bình hở.', 'Hai nguyên tố bất kỳ chỉ tạo được tối đa một hợp chất duy nhất với nhau.', 'Thể tích các chất khí phản ứng luôn có tỉ lệ số nguyên đơn giản nếu tính cả chất rắn.'],
  'Định luật Proust (thành phần không đổi) nêu rằng dù điều chế trong phòng thí nghiệm hay chiết từ tự nhiên, cùng một hợp chất tinh khiết luôn có thành phần phần trăm khối lượng các nguyên tố như nhau.',
  ['Đó là nội dung biến dạng sai của định luật bảo toàn khối lượng (vốn chỉ đúng cho hệ kín).', 'Hai nguyên tố có thể tạo nhiều hợp chất khác nhau (như $\\text{CO}$ và $\\text{CO}_2$), tuân theo định luật tỉ lệ bội Dalton.', 'Định luật tỉ lệ thể tích Gay-Lussac chỉ áp dụng cho các chất khí ở cùng điều kiện $T, P$, không áp dụng cho chất rắn.']);

mcq(DC, 'Ở cùng điều kiện nhiệt độ và áp suất, $1\\text{ lít}$ khí $\\text{N}_2$ và $1\\text{ lít}$ khí $\\text{O}_2$ có đặc điểm nào giống nhau theo giả thuyết Avogadro?',
  ['Chứa cùng số phân tử (và cùng số mol).', 'Có cùng khối lượng tính bằng gam.', 'Có cùng khối lượng riêng.', 'Có cùng vận tốc chuyển động nhiệt trung bình của phân tử.'],
  'Định luật Avogadro khẳng định các chất khí lý tưởng có cùng thể tích ở cùng điều kiện nhiệt độ và áp suất sẽ chứa cùng số mol và do đó cùng số phân tử ($N = n \\cdot N_A$).',
  ['Vì khối lượng mol của $\\text{N}_2$ ($28$) và $\\text{O}_2$ ($32$) khác nhau nên cùng số mol sẽ cho khối lượng khác nhau.', 'Cùng thể tích nhưng khối lượng khác nhau nên khối lượng riêng của $\\text{O}_2$ lớn hơn $\\text{N}_2$.', 'Ở cùng nhiệt độ, phân tử nhẹ hơn ($\\text{N}_2$) có vận tốc trung bình lớn hơn phân tử nặng hơn ($\\text{O}_2$).']);

mcq(DC, 'Một nguyên tố X tạo với oxy hai oxit có công thức $\\text{XO}$ và $\\text{XO}_2$. Với cùng khối lượng nguyên tố X, tỉ lệ khối lượng oxy kết hợp trong hai oxit lần lượt là $1 : 2$. Điều này minh họa trực tiếp định luật nào?',
  ['Định luật tỉ lệ bội (Dalton).', 'Định luật bảo toàn khối lượng (Lavoisier).', 'Định luật tuần hoàn (Mendeleev).', 'Định luật khí lý tưởng (Clapeyron).'],
  'Khi hai nguyên tố tạo nhiều hơn một hợp chất, các khối lượng của nguyên tố thứ hai kết hợp với một khối lượng cố định của nguyên tố thứ nhất luôn tỉ lệ với nhau như các số nguyên nhỏ; đó là định luật tỉ lệ bội của Dalton.',
  ['Định luật bảo toàn khối lượng chỉ xét tổng khối lượng trước và sau phản ứng hóa học, không so sánh thành phần hai hợp chất.', 'Định luật tuần hoàn nói về sự biến thiên tuần hoàn tính chất các nguyên tố theo điện tích hạt nhân.', 'Định luật khí lý tưởng liên hệ áp suất, thể tích, số mol và nhiệt độ của chất khí.']);

mcq(DC, 'Theo hệ đơn vị SI chuẩn, áp suất được biểu diễn bằng đơn vị Pascal ($\\text{Pa}$). Mối quy đổi đúng giữa các đơn vị áp suất thường dùng là:',
  ['$1\\text{ atm} = 101\\,325\\text{ Pa} = 760\\text{ mmHg}$', '$1\\text{ atm} = 1\\,000\\text{ Pa} = 100\\text{ mmHg}$', '$1\\text{ bar} = 101\\,325\\text{ Pa} = 760\\text{ Torr}$', '$1\\text{ mmHg} = 101\\,325\\text{ Pa}$'],
  'Áp suất khí quyển chuẩn $1\\text{ atm}$ tương đương chiều cao cột thủy ngân $760\\text{ mmHg}$ ($760\\text{ Torr}$) và bằng chính xác $101\\,325\\text{ Pa} \\approx 101{,}3\\text{ kPa}$.',
  ['$1\\,000\\text{ Pa}$ là $1\\text{ kPa}$, nhỏ hơn $1\\text{ atm}$ hơn một trăm lần.', '$1\\text{ bar}$ được định nghĩa chính xác bằng $10^5\\text{ Pa} = 100\\,000\\text{ Pa}$, hơi nhỏ hơn $1\\text{ atm}$ một chút.', 'Giá trị $101\\,325\\text{ Pa}$ là của $1\\text{ atm}$, còn $1\\text{ mmHg}$ chỉ bằng khoảng $133{,}3\\text{ Pa}$.']);

mcq(DC, 'Khi chuyển đổi nồng độ từ phần trăm khối lượng/thể tích ($\\%\\text{ w/v}$, tức số gam chất tan trong $100\\text{ mL}$ dung dịch) sang $\\text{mg/mL}$, hệ số nhân đúng là:',
  ['Nhân với $10$ (ví dụ dung dịch $1\\%\\text{ w/v} = 10\\text{ mg/mL}$).', 'Nhân với $100$ (ví dụ $1\\%\\text{ w/v} = 100\\text{ mg/mL}$).', 'Chia cho $10$ (ví dụ $1\\%\\text{ w/v} = 0{,}1\\text{ mg/mL}$).', 'Giữ nguyên giá trị số (ví dụ $1\\%\\text{ w/v} = 1\\text{ mg/mL}$).'],
  '$1\\%\\text{ w/v}$ nghĩa là $1\\text{ g}/100\\text{ mL} = 1\\,000\\text{ mg}/100\\text{ mL} = 10\\text{ mg/mL}$. Quy tắc nhân $10$ rất hữu ích khi tính liều tiêm trong dược lâm sàng, như lidocain $2\\%$ tương đương $20\\text{ mg/mL}$.',
  ['$1\\,000\\text{ mg}$ chia cho $100\\text{ mL}$ cho kết quả $10\\text{ mg/mL}$, không phải $100\\text{ mg/mL}$.', 'Chia cho $10$ cho $0{,}1\\text{ mg/mL}$, tức nhầm với dung dịch $0{,}01\\%$.', '$1\\text{ mg/mL}$ chỉ tương đương dung dịch $0{,}1\\%\\text{ w/v}$ ($100\\text{ mg}/100\\text{ mL}$).']);

mcq(DC, 'Chuẩn độ $25{,}0\\text{ mL}$ dung dịch $\\text{HCl}$ chưa biết nồng độ cần vừa đủ $20{,}0\\text{ mL}$ dung dịch $\\text{NaOH } 0{,}100\\text{ N}$. Nếu thay $\\text{HCl}$ bằng dung dịch $\\text{H}_2\\text{SO}_4$ có CÙNG nồng độ đương lượng $N$ và cùng thể tích $25{,}0\\text{ mL}$, thể tích $\\text{NaOH } 0{,}100\\text{ N}$ cần dùng sẽ:',
  ['Không đổi, vẫn là $20{,}0\\text{ mL}$ vì phương trình đương lượng $N_1V_1 = N_2V_2$ đã tính sẵn hóa trị.', 'Tăng gấp đôi lên $40{,}0\\text{ mL}$ vì $\\text{H}_2\\text{SO}_4$ có hai nguyên tử hydro.', 'Giảm một nửa xuống $10{,}0\\text{ mL}$ vì mỗi phân tử $\\text{H}_2\\text{SO}_4$ mạnh gấp đôi $\\text{HCl}$.', 'Phụ thuộc vào nhiệt độ phòng thí nghiệm nên không tính được.'],
  'Ưu điểm lớn của nồng độ đương lượng ($N$) là phản ứng luôn xảy ra theo tỉ lệ $1:1$ về số đương lượng gam: $N_{\\text{axit}}V_{\\text{axit}} = N_{\\text{bazơ}}V_{\\text{bazơ}}$. Vì đề đã cho cùng $N$, thể tích bazơ cần dùng hoàn toàn như nhau ($20{,}0\\text{ mL}$).',
  ['Chỉ tăng gấp đôi nếu hai axit có cùng nồng độ MOL ($M$), còn ở đây đề cho cùng nồng độ ĐƯƠNG LƯỢNG ($N$).', 'Không thể giảm thể tích bazơ khi số đương lượng $\\text{H}^+$ cần trung hòa không đổi.', 'Số mol $\\text{H}^+$ phản ứng trung hòa hoàn toàn không phụ thuộc độ thay đổi nhỏ của nhiệt độ phòng.']);

mcq(DC, 'Hệ thức đúng cho áp suất thủy tĩnh của cột chất lỏng có khối lượng riêng $\\rho$, chiều cao $h$ trong bình mở ra khí quyển áp suất $P_0$ là:',
  ['$P = P_0 + \\rho g h$', '$P = P_0 + \\rho h / g$', '$P = P_0 - \\rho g h$', '$P = \\rho g V$'],
  'Áp suất tại đáy cột chất lỏng bằng áp suất khí quyển trên mặt thoáng cộng áp suất do trọng lượng cột chất lỏng trên một đơn vị diện tích gây ra: $\\Delta P = F/S = (\\rho S h g)/S = \\rho g h$.',
  ['Chia cho gia tốc trọng trường $g$ làm sai thứ nguyên của áp suất.', 'Áp suất tại đáy luôn lớn hơn áp suất trên mặt thoáng do phải đỡ trọng lượng cột chất lỏng phía trên.', 'Biểu thức $\\rho g V$ là trọng lượng toàn phần (lực, đơn vị Newton), không phải áp suất (N/m²).']);

mcq(DC, 'Một khí lý tưởng ban đầu ở $27^\\circ\\text{C}$ ($300\\text{ K}$) trong bình kín thể tích không đổi. Muốn áp suất khí trong bình tăng gấp đôi thì phải đun nóng khí đến nhiệt độ nào?',
  ['$327^\\circ\\text{C}$ ($600\\text{ K}$).', '$54^\\circ\\text{C}$ ($327\\text{ K}$).', '$150^\\circ\\text{C}$ ($423\\text{ K}$).', '$600^\\circ\\text{C}$ ($873\\text{ K}$).'],
  'Trong bình kín đẳng tích, $P \\propto T$ với $T$ tính theo thang Kelvin. Muốn $P$ tăng gấp đôi thì $T_2 = 2 T_1 = 2 \\times 300 = 600\\text{ K}$, quy đổi sang độ Celsius là $600 - 273 = 327^\\circ\\text{C}$.',
  ['Nhân đôi $27^\\circ\\text{C}$ thành $54^\\circ\\text{C}$ là sai lầm phổ biến vì công thức khí lý tưởng bắt buộc dùng thang nhiệt độ tuyệt đối Kelvin.', 'Giá trị $150^\\circ\\text{C}$ không tương ứng với phép nhân đôi $300\\text{ K}$ cũng như $27^\\circ\\text{C}$.', 'Nhiệt độ $600$ phải mang đơn vị Kelvin chứ không phải độ Celsius.']);

mcq(DC, 'Khi trộn $100\\text{ mL}$ dung dịch $\\text{HCl } 0{,}20\\text{ M}$ với $100\\text{ mL}$ nước cất (coi thể tích cộng tính), nồng độ $\\text{HCl}$ mới thu được là:',
  ['$0{,}10\\text{ M}$.', '$0{,}20\\text{ M}$.', '$0{,}40\\text{ M}$.', '$0{,}05\\text{ M}$.'],
  'Thể tích tăng gấp đôi từ $100\\text{ mL}$ lên $200\\text{ mL}$ trong khi số mol $\\text{HCl}$ không đổi, nên nồng độ giảm một nửa: $C_2 = 0{,}20 \\times 100 / 200 = 0{,}10\\text{ M}$.',
  ['Nồng độ không thể giữ nguyên khi đã thêm $100\\text{ mL}$ nước cất làm tăng thể tích dung dịch.', 'Pha loãng bằng nước làm giảm nồng độ chứ không bao giờ làm tăng gấp đôi lên $0{,}40\\text{ M}$.', 'Giảm xuống $0{,}05\\text{ M}$ chỉ xảy ra khi pha loãng tăng thể tích lên gấp $4$ lần ($400\\text{ mL}$).']);

mcq(DC, 'Ý nghĩa của số Avogadro $N_A \\approx 6{,}022 \\times 10^{23}\\text{ mol}^{-1}$ là:',
  ['Số thực thể vi mô (nguyên tử, phân tử hoặc ion) có trong đúng $1\\text{ mol}$ chất bất kỳ.', 'Số gam có trong một phân tử hợp chất hữu cơ.', 'Thể tích tính bằng lít của $1\\text{ mol}$ chất khí ở điều kiện chuẩn.', 'Khối lượng của một nguyên tử cacbon-12 tính theo kilôgam.'],
  'Mol là đơn vị đo lượng chất chứa đúng $N_A = 6{,}022 \\times 10^{23}$ hạt vi mô sơ cấp (nguyên tử, phân tử, ion hoặc electron), bất kể bản chất hóa học hay trạng thái vật lý của chất.',
  ['Khối lượng một phân tử tính theo gam nhỏ cỡ $10^{-23}\\text{ g}$, hoàn toàn không phải $10^{23}$.', 'Thể tích mol khí ở $0^\\circ\\text{C}, 1\\text{ atm}$ là $22{,}4\\text{ L/mol}$, không phải hằng số Avogadro.', 'Khối lượng một nguyên tử $^{12}\\text{C}$ cỡ $1{,}99 \\times 10^{-26}\\text{ kg}$, nghịch đảo của $1000 N_A$ với hệ số $12$.']);

mcq(DC, 'Trong phép phân tích trọng lượng, để thu hồi hoàn toàn $0{,}10\\text{ mol}$ $\\text{Ba}^{2+}$ dưới dạng kết tủa $\\text{BaSO}_4$ ($M = 233{,}4\\text{ g/mol}$), khối lượng kết tủa lý thuyết thu được sau nung khô là:',
  ['$23{,}34\\text{ g}$.', '$2{,}334\\text{ g}$.', '$233{,}4\\text{ g}$.', '$11{,}67\\text{ g}$.'],
  'Theo phương trình $\\text{Ba}^{2+} + \\text{SO}_4^{2-} \\rightarrow \\text{BaSO}_4\\downarrow$, $0{,}10\\text{ mol}$ $\\text{Ba}^{2+}$ tạo ra $0{,}10\\text{ mol}$ $\\text{BaSO}_4$. Khối lượng kết tủa bằng $0{,}10 \\times 233{,}4 = 23{,}34\\text{ g}$.',
  ['$2{,}334\\text{ g}$ tương ứng với $0{,}01\\text{ mol}$ $\\text{Ba}^{2+}$, lệch $10$ lần.', '$233{,}4\\text{ g}$ là khối lượng của $1{,}00\\text{ mol}$ kết tủa, gấp $10$ lần đề bài.', '$11{,}67\\text{ g}$ tương ứng với $0{,}05\\text{ mol}$, tức chia nhầm cho $2$.']);

mcq(DC, 'Đơn vị của hằng số khí lý tưởng $R$ tương ứng với giá trị số $8{,}314$ là:',
  ['$\\text{J/(mol·K)}$ (hoặc $\\text{kPa·L/(mol·K)}$).', '$\\text{atm·L/(mol·K)}$.', '$\\text{cal/(mol·K)}$.', '$\\text{mmHg·L/(mol·K)}$.'],
  'Trong hệ đơn vị SI ($P$ tính theo $\\text{Pa}$, $V$ tính theo $\\text{m}^3$), $R = 8{,}314\\text{ Pa·m}^3/(\\text{mol·K}) = 8{,}314\\text{ J/(mol·K)}$, chuyên dùng trong các phương trình nhiệt động học $\\Delta G^\\circ = -RT\\ln K$ hay Arrhenius.',
  ['Khi áp suất tính bằng $\\text{atm}$ và thể tích bằng $\\text{L}$, giá trị của $R$ là $0{,}08206\\text{ atm·L/(mol·K)}$.', 'Khi tính theo calo, $R = 8{,}314 / 4{,}184 \\approx 1{,}987\\text{ cal/(mol·K)}$.', 'Khi tính bằng $\\text{mmHg·L/(mol·K)}$, $R = 0{,}08206 \\times 760 \\approx 62{,}36$.']);

mcq(DC, 'Để pha $500\\text{ mL}$ dung dịch đệm có pH xác định cần cân chính xác chất rắn tinh khiết đến $0{,}1\\text{ mg}$, dụng cụ đo thể tích nào bảo đảm độ chính xác cao nhất?',
  ['Bình định mức $500\\text{ mL}$ (hòa tan trong cốc rồi chuyển vào bình định mức và định mức tới vạch).', 'Cốc có mỏ chia vạch $500\\text{ mL}$.', 'Bình tam giác $500\\text{ mL}$.', 'Ống đong chia vạch $500\\text{ mL}$.'],
  'Bình định mức (volumetric flask) được hiệu chuẩn chính xác ở cổ hẹp cho một thể tích duy nhất (sai số cỡ $\\pm 0{,}1 - 0{,}25\\text{ mL}$ cho bình $500\\text{ mL}$), là dụng cụ chuẩn mực để pha dung dịch chuẩn độ và dung dịch nồng độ chính xác.',
  ['Vạch chia trên cốc có mỏ chỉ mang tính ước lượng sơ bộ với sai số lên tới $5\\% - 10\\%$.', 'Bình tam giác dùng để chuẩn độ chứ không dùng để đong thể tích chính xác.', 'Ống đong có độ chính xác tốt hơn cốc nhưng vẫn thô hơn nhiều so với bình định mức chuẩn.']);

mcq(DC, 'Một khí có khối lượng riêng $1{,}25\\text{ g/L}$ ở điều kiện $0^\\circ\\text{C}$ và $1\\text{ atm}$ ($V_m = 22{,}4\\text{ L/mol}$). Khối lượng mol gần đúng của khí này bằng:',
  ['$28{,}0\\text{ g/mol}$ (phù hợp với $\\text{N}_2$ hoặc $\\text{CO}$).', '$32{,}0\\text{ g/mol}$.', '$44{,}0\\text{ g/mol}$.', '$16{,}0\\text{ g/mol}$.'],
  'Khối lượng của $1\\text{ mol}$ ($22{,}4\\text{ L}$ ở điều kiện chuẩn) bằng $M = d \\cdot V_m = 1{,}25 \\times 22{,}4 = 28{,}0\\text{ g/mol}$.',
  ['$32{,}0\\text{ g/mol}$ sẽ cho khối lượng riêng $32/22{,}4 \\approx 1{,}43\\text{ g/L}$ (như $\\text{O}_2$).', '$44{,}0\\text{ g/mol}$ ứng với khối lượng riêng $44/22{,}4 \\approx 1{,}96\\text{ g/L}$ (như $\\text{CO}_2$).', '$16{,}0\\text{ g/mol}$ ứng với khối lượng riêng $16/22{,}4 \\approx 0{,}71\\text{ g/L}$ (như $\\text{CH}_4$).']);

mcq(DC, 'Nồng độ mol của nguyên tử $\\text{Cl}^-$ có trong $250\\text{ mL}$ dung dịch chứa đồng thời $\\text{NaCl } 0{,}20\\text{ M}$ và $\\text{CaCl}_2\\ 0{,}15\\text{ M}$ (coi điện ly hoàn toàn) là:',
  ['$0{,}50\\text{ M}$.', '$0{,}35\\text{ M}$.', '$0{,}125\\text{ M}$.', '$0{,}65\\text{ M}$.'],
  'Mỗi mol $\\text{NaCl}$ cho $1\\text{ mol Cl}^-$ ($0{,}20\\text{ M}$) và mỗi mol $\\text{CaCl}_2$ cho $2\\text{ mol Cl}^-$ ($2 \\times 0{,}15 = 0{,}30\\text{ M}$). Tổng nồng độ ion clorua không phụ thuộc thể tích mẫu lấy và bằng $0{,}20 + 0{,}30 = 0{,}50\\text{ M}$.',
  ['$0{,}35\\text{ M}$ là do quên nhân $2$ số ion $\\text{Cl}^-$ sinh ra từ mỗi phân tử $\\text{CaCl}_2$.', '$0{,}125\\text{ M}$ là số mol chứ không phải nồng độ mol ($0{,}50 \\times 0{,}25\\text{ L} = 0{,}125\\text{ mol}$).', '$0{,}65\\text{ M}$ cộng thừa một lần nồng độ của cation $\\text{Ca}^{2+}$.']);

mcq(DC, 'Khi trộn $100\\text{ mL}$ dung dịch $\\text{HCl } 0{,}30\\text{ M}$ với $200\\text{ mL}$ dung dịch $\\text{HCl } 0{,}15\\text{ M}$ (thể tích cộng tính), nồng độ $\\text{HCl}$ trong dung dịch thu được là:',
  ['$0{,}20\\text{ M}$.', '$0{,}45\\text{ M}$.', '$0{,}225\\text{ M}$.', '$0{,}15\\text{ M}$.'],
  'Tổng số mol $\\text{HCl}$ là $0{,}10 \\times 0{,}30 + 0{,}20 \\times 0{,}15 = 0{,}030 + 0{,}030 = 0{,}060\\text{ mol}$ trong tổng thể tích $0{,}300\\text{ L}$. Nồng độ sau trộn bằng $0{,}060 / 0{,}300 = 0{,}20\\text{ M}$.',
  ['Không thể cộng trực tiếp hai nồng độ với nhau khi tổng thể tích đã tăng lên $300\\text{ mL}$.', '$0{,}225\\text{ M}$ là trung bình cộng không trọng số, chỉ đúng khi trộn hai thể tích bằng nhau.', '$0{,}15\\text{ M}$ bỏ qua lượng $\\text{HCl}$ đậm đặc hơn từ $100\\text{ mL}$ ban đầu.']);

mcq(DC, 'Một ống thuốc nhỏ mắt dung tích $10\\text{ mL}$ chứa $50\\text{ mg}$ hoạt chất. Nồng độ phần trăm ($\\%\\text{ w/v}$) của hoạt chất trong chế phẩm là:',
  ['$0{,}5\\%$.', '$5{,}0\\%$.', '$0{,}05\\%$.', '$2{,}0\\%$.'],
  '$50\\text{ mg} = 0{,}050\\text{ g}$ trong $10\\text{ mL}$, quy về $100\\text{ mL}$ sẽ là $0{,}050 \\times 10 = 0{,}50\\text{ g}$, tức nồng độ $0{,}5\\%\\text{ w/v}$.',
  ['$5{,}0\\%$ tương ứng $500\\text{ mg}$ trong $10\\text{ mL}$, gấp $10$ lần lượng thực tế.', '$0{,}05\\%$ tương ứng $5\\text{ mg}$ trong $10\\text{ mL}$, nhỏ hơn $10$ lần.', '$2{,}0\\%$ tương ứng $200\\text{ mg}$ trong $10\\text{ mL}$.']);

mcq(DC, 'Biết khối lượng mol của nước là $18{,}0\\text{ g/mol}$. Số phân tử nước có trong $18{,}0\\text{ mL}$ nước tinh khiết ở $4^\\circ\\text{C}$ ($d = 1{,}00\\text{ g/mL}$) là:',
  ['$6{,}022 \\times 10^{23}$ phân tử.', '$3{,}011 \\times 10^{23}$ phân tử.', '$1{,}204 \\times 10^{24}$ phân tử.', '$1{,}807 \\times 10^{24}$ phân tử.'],
  'Khối lượng của $18{,}0\\text{ mL}$ nước là $18{,}0\\text{ g}$, ứng với đúng $n = 18{,}0 / 18{,}0 = 1{,}00\\text{ mol}$, do đó chứa đúng $1 \\times N_A = 6{,}022 \\times 10^{23}$ phân tử nước.',
  ['$3{,}011 \\times 10^{23}$ chỉ tương ứng $0{,}5\\text{ mol}$ ($9\\text{ g}$ nước).', '$1{,}204 \\times 10^{24}$ tương ứng $2\\text{ mol}$ ($36\\text{ g}$ nước), tức gấp đôi số phân tử nước nhưng trùng với số nguyên tử hydro.', '$1{,}807 \\times 10^{24}$ tương ứng $3\\text{ mol}$ phân tử (chính là tổng số nguyên tử H và O trong $1\\text{ mol}$ $\\text{H}_2\\text{O}$).']);

// ===== CHƯƠNG 4: +6 form, +7 mcq =====
form(ND, 'Cho phản ứng tổng hợp $\\text{NH}_3$: $\\text{N}_2(k) + 3\\text{H}_2(k) \\rightarrow 2\\text{NH}_3(k)$ có $\\Delta H^\\circ = -92{,}4\\text{ kJ}$. Tính biến thiên nội năng $\\Delta U^\\circ = \\Delta H^\\circ - \\Delta n_{\\text{khí}}RT$ ở $298\\text{ K}$ ($R = 8{,}314\\text{ J/(mol·K)}$), làm tròn đến 1 chữ số thập phân.',
  [['du', 'ΔU°', 'number', r(-92.4 - (-2 * R * 298 / 1000), 1), 'kJ', 0.1]],
  `Ta có $\\Delta n_{\\text{khí}} = 2 - (1 + 3) = -2\\text{ mol}$. $\\Delta n_{\\text{khí}}RT = -2 \\times 8{,}314 \\times 298 / 1\\,000 = -4{,}955\\text{ kJ}$. Vậy $\\Delta U^\\circ = -92{,}4 - (-4{,}96) = ${fmt(-92.4 - (-2 * R * 298 / 1000), 1)}$ kJ.`);
{
  const h = -571.6 / 2; // 2H2 + O2 -> 2H2O is -571.6
  form(ND, 'Phản ứng $2\\text{H}_2(k) + \\text{O}_2(k) \\rightarrow 2\\text{H}_2\\text{O}(l)$ tỏa ra $571{,}6\\text{ kJ}$. Tính nhiệt sinh chuẩn $\\Delta H^\\circ_s$ của $\\text{H}_2\\text{O}(l)$ (kJ/mol), làm tròn đến 1 chữ số thập phân.',
    [['h', 'ΔH°s của H₂O(l)', 'number', r(h, 1), 'kJ/mol', 0.1]],
    `Phương trình đã cho tạo $2\\text{ mol}$ $\\text{H}_2\\text{O}(l)$ từ các đơn chất bền ở trạng thái chuẩn với $\\Delta H^\\circ = -571{,}6\\text{ kJ}$, suy ra $\\Delta H^\\circ_s(\\text{H}_2\\text{O}, l) = -571{,}6 / 2 = ${fmt(h, 1)}$ kJ/mol.`);
}
{
  const s = -163.2 - 130.7 - 0.5 * 205.2;
  // Wait let's use simple exact integer entropy values for a clean textbook problem!
  // 2 CO(g) + O2(g) -> 2 CO2(g): S°(CO)=198, S°(O2)=205, S°(CO2)=214 J/(mol·K) -> 2*214 - (2*198 + 205) = 428 - 601 = -173 J/K
  form(ND, 'Cho $S^\\circ(\\text{CO}) = 198$, $S^\\circ(\\text{O}_2) = 205$ và $S^\\circ(\\text{CO}_2) = 214\\text{ J/(mol·K)}$. Tính $\\Delta S^\\circ$ của phản ứng $2\\text{CO}(k) + \\text{O}_2(k) \\rightarrow 2\\text{CO}_2(k)$ (J/K), điền giá trị nguyên.',
    [['ds', 'ΔS°', 'integer', -173, 'J/K']],
    '$\\Delta S^\\circ = 2S^\\circ(\\text{CO}_2) - [2S^\\circ(\\text{CO}) + S^\\circ(\\text{O}_2)] = 2 \\times 214 - (2 \\times 198 + 205) = 428 - 601 = -173\\text{ J/K}$. Dấu âm phù hợp với việc tổng số mol khí giảm từ $3$ xuống $2$.');
}
form(ND, 'Cho chu trình nhiệt động: $\\text{A} \\xrightarrow{\\Delta H_1 = -40\\text{ kJ}} \\text{B} \\xrightarrow{\\Delta H_2 = +15\\text{ kJ}} \\text{C}$. Theo định luật Hess, biến thiên enthalpy $\\Delta H$ của quá trình $\\text{C} \\rightarrow \\text{A}$ bằng bao nhiêu kJ?',
  [['dh', 'ΔH (C → A)', 'integer', 25, 'kJ']],
  'Đi theo chiều $\\text{A} \\rightarrow \\text{C}$ có $\\Delta H_{\\text{A}\\to\\text{C}} = \\Delta H_1 + \\Delta H_2 = -40 + 15 = -25\\text{ kJ}$. Đảo ngược chiều thành $\\text{C} \\rightarrow \\text{A}$ sẽ đổi dấu thành $+25\\text{ kJ}$.');
{
  const dt = 0.0528 * 1000 / 2.2 / 100; // Wait let's use nice clean numbers: Q = 4.18 kJ, m = 200 g, c = 4.18 -> dT = 5 K!
  form(ND, 'Một nhiệt lượng kế chứa $200\\text{ g}$ nước ($c = 4{,}18\\text{ J/(g·K)}$) ở $25{,}0^\\circ\\text{C}$. Khi thực hiện phản ứng tỏa ra đúng $4{,}18\\text{ kJ}$ làm nóng lượng nước này, nhiệt độ cuối cùng của nước là bao nhiêu $^\\circ\\text{C}$? Điền kết quả nguyên.',
    [['t', 'Nhiệt độ cuối', 'integer', 30, '°C']],
    'Nhiệt độ tăng $\\Delta T = Q / (m \\cdot c) = 4\\,180 / (200 \\times 4{,}18) = 5\\,^\\circ\\text{C}$. Vậy nhiệt độ cuối cùng bằng $25 + 5 = 30^\\circ\\text{C}$.');
}
form(ND, 'Một hệ thực hiện chu trình khép kín gồm bốn bước có công lần lượt là $+50\\text{ J}$, $-120\\text{ J}$, $+40\\text{ J}$ và $-30\\text{ J}$. Vì nội năng $U$ là hàm trạng thái nên $\\Delta U_{\\text{chu trình}} = 0$. Tính tổng nhiệt lượng $Q$ (J) mà hệ trao đổi trong cả chu trình.',
  [['q', 'Tổng nhiệt lượng Q', 'integer', 60, 'J']],
  'Tổng công $W = 50 - 120 + 40 - 30 = -60\\text{ J}$. Theo nguyên lý I cho cả chu trình, $\\Delta U = Q + W = 0 \\Rightarrow Q = -W = +60\\text{ J}$ (hệ nhận thực $60\\text{ J}$ nhiệt).');

mcq(ND, 'Sự khác nhau giữa hàm trạng thái và hàm quá trình trong nhiệt động học là:',
  ['Biến thiên hàm trạng thái ($U, H, S, G$) chỉ phụ thuộc trạng thái đầu và cuối, còn hàm quá trình ($q, w$) phụ thuộc đường đi.', 'Hàm trạng thái luôn dương, còn hàm quá trình luôn âm.', 'Hàm quá trình chỉ tồn tại ở chất khí, còn hàm trạng thái chỉ có ở chất rắn.', 'Biến thiên hàm trạng thái trên mọi chu trình khép kín luôn khác $0$.'],
  'Nội năng $U$, enthalpy $H$, entropy $S$ và năng lượng tự do $G$ là các hàm trạng thái nên độ biến thiên $\\Delta X = X_{\\text{cuối}} - X_{\\text{đầu}}$ không phụ thuộc cách thực hiện. Ngược lại, nhiệt $q$ và công $w$ phụ thuộc quá trình thuận nghịch hay bất thuận nghịch, đẳng tích hay đẳng áp.',
  ['Cả hàm trạng thái lẫn hàm quá trình đều có thể mang dấu âm, dương hoặc bằng không tùy quá trình.', 'Nhiệt, công và các hàm trạng thái áp dụng chung cho mọi trạng thái vật chất rắn, lỏng, khí.', 'Trên một chu trình khép kín trở lại đúng trạng thái đầu, biến thiên của mọi hàm trạng thái đều bằng $0$.']);
mcq(ND, 'Vì sao khi pha loãng hoặc hòa tan đa số quá trình thực tế trong ống nghiệm mở tại phòng thí nghiệm, người ta dùng biến thiên enthalpy $\\Delta H$ làm thước đo nhiệt trao đổi?',
  ['Vì ở áp suất khí quyển không đổi và chỉ có công giãn nở, nhiệt lượng trao đổi $q_p$ bằng đúng $\\Delta H$.', 'Vì trong bình hở nội năng $U$ luôn giữ nguyên không đổi.', 'Vì entropy của môi trường luôn bằng không trong phòng thí nghiệm.', 'Vì $\\Delta H$ không phụ thuộc vào lượng chất phản ứng.'],
  'Từ $H = U + PV$, ở áp suất không đổi và chỉ có công thể tích $w = -P\\Delta V$, ta có $\\Delta H = \\Delta U + P\\Delta V = (q_p - P\\Delta V) + P\\Delta V = q_p$. Do đó đo nhiệt lượng phản ứng trong bình hở đẳng áp chính là đo $\\Delta H$.',
  ['Trong bình hở đẳng áp, $\\Delta U = q_p + w$ vẫn thay đổi chứ không bằng $0$ (chỉ $q_v = \\Delta U$ mới dùng khi đẳng tích).', 'Một quá trình tỏa hay thu nhiệt luôn làm thay đổi entropy môi trường xung quanh.', 'Enthalpy $H$ là đại lượng khuếch độ (extensive) nên $\\Delta H$ tỉ lệ thuận với số mol chất phản ứng.']);
mcq(ND, 'Đối với phản ứng có $\\Delta H > 0$ và $\\Delta S < 0$, nhận định nào về tính tự phát ở áp suất và nhiệt độ không đổi là đúng?',
  ['$\\Delta G > 0$ ở mọi nhiệt độ dương nên phản ứng không tự phát theo chiều thuận tại mọi nhiệt độ.', 'Phản ứng luôn tự phát ở mọi nhiệt độ.', 'Phản ứng tự phát ở nhiệt độ cao và không tự phát ở nhiệt độ thấp.', 'Phản ứng chỉ tự phát khi đạt áp suất thật lớn.'],
  'Theo $\\Delta G = \\Delta H - T\\Delta S$: với $\\Delta H > 0$, $\\Delta S < 0$ và $T > 0\\text{ K}$, số hạng $-T\\Delta S$ luôn dương, khiến $\\Delta G$ luôn dương. Do đó chỉ chiều nghịch mới tự phát.',
  ['Tự phát ở mọi nhiệt độ chỉ xảy ra khi $\\Delta H < 0$ và $\\Delta S > 0$.', 'Tự phát ở nhiệt độ cao là tính chất của trường hợp $\\Delta H > 0$ và $\\Delta S > 0$.', 'Tiêu chuẩn $\\Delta G$ xét ở áp suất và nhiệt độ không đổi; dấu $\\Delta G$ phụ thuộc $\\Delta H$ và $\\Delta S$.']);
mcq(ND, 'Cho một phản ứng tỏa nhiệt có $\\Delta H = -40\\text{ kJ}$ và làm giảm độ hỗn loạn với $\\Delta S = -100\\text{ J/K}$. Kết luận đúng về chiều tự phát là:',
  ['Phản ứng tự phát ở nhiệt độ thấp ($T < 400\\text{ K}$) và không tự phát khi $T > 400\\text{ K}$.', 'Phản ứng tự phát ở mọi nhiệt độ.', 'Phản ứng chỉ tự phát khi $T > 400\\text{ K}$.', 'Phản ứng không tự phát ở mọi nhiệt độ.'],
  'Tại $\\Delta G = 0$, $T = \\Delta H/\\Delta S = (-40\\,000)/(-100) = 400\\text{ K}$. Khi $T < 400\\text{ K}$, $|T\\Delta S| < |\\Delta H|$ nên $\\Delta G < 0$ và phản ứng tự phát.',
  ['Vì $\\Delta S < 0$, ở nhiệt độ đủ cao $-T\\Delta S$ dương lớn hơn $\\Delta H$ làm $\\Delta G > 0$, không thể tự phát mọi $T$.', 'Khi $T > 400\\text{ K}$, $\\Delta G$ trở nên dương nên phản ứng không tự phát theo chiều thuận.', 'Vì $\\Delta H < 0$, yếu tố enthalpy thúc đẩy phản ứng tự phát khi nhiệt độ đủ thấp.']);
mcq(ND, 'Giá trị nhiệt sinh chuẩn $\\Delta H^\\circ_s$ của đơn chất nào sau đây ở $25^\\circ\\text{C}, 1\\text{ bar}$ bằng $0\\text{ kJ/mol}$?',
  ['$\\text{O}_2$ khí và cacbon dạng graphit (than chì).', '$\\text{O}_3$ khí (ozon) và cacbon dạng kim cương.', 'Nguyên tử oxy tự do $\\text{O}(k)$ và $\\text{H}_2\\text{O}(l)$.', 'Khí $\\text{CO}_2$ và muối ăn $\\text{NaCl}(r)$.'],
  'Theo quy ước nhiệt động học, nhiệt sinh chuẩn $\\Delta H^\\circ_s$ của mỗi nguyên tố ở dạng thù hình bền nhất tại điều kiện chuẩn bằng $0$. Với oxy là $\\text{O}_2(k)$ và với cacbon là than chì (graphit), không phải ozon hay kim cương.',
  ['Ozon $\\text{O}_3$ và kim cương kém bền hơn $\\text{O}_2$ và graphit ở điều kiện chuẩn nên có $\\Delta H^\\circ_s > 0$.', 'Nguyên tử oxy đơn lẻ $\\text{O}(k)$ có năng lượng cao hơn $\\text{O}_2$, còn $\\text{H}_2\\text{O}$ là hợp chất có $\\Delta H^\\circ_s = -285{,}8\\text{ kJ/mol}$.', '$\\text{CO}_2$ và $\\text{NaCl}$ đều là hợp chất được tạo thành từ các đơn chất tỏa nhiệt nên $\\Delta H^\\circ_s < 0$.']);
mcq(ND, 'Nhiệt độ tối thiểu có ý nghĩa vật lý của thang Kelvin ($0\\text{ K}$, độ không tuyệt đối) tương ứng với giá trị nào trên thang Celsius?',
  ['$-273{,}15^\\circ\\text{C}$.', '$0^\\circ\\text{C}$.', '$-100^\\circ\\text{C}$.', '$-373{,}15^\\circ\\text{C}$.'],
  'Hệ thức quy đổi là $T(\\text{K}) = t(^\\circ\\text{C}) + 273{,}15$. Tại $T = 0\\text{ K}$ ta có $t = -273{,}15^\\circ\\text{C}$, mốc mà tại đó tinh thể hoàn hảo có entropy tiến tới $0$ theo định luật III nhiệt động học.',
  ['$0^\\circ\\text{C}$ ứng với $273{,}15\\text{ K}$, là điểm đóng băng của nước ở $1\\text{ atm}$.', '$-100^\\circ\\text{C}$ ứng với $173{,}15\\text{ K}$, chưa phải độ không tuyệt đối.', '$-373{,}15^\\circ\\text{C}$ là kết quả trừ nhầm thêm $100$ đơn vị.']);
mcq(ND, 'Theo định luật II nhiệt động học đối với một quá trình bất kỳ diễn ra trong hệ cô lập (hoặc xét toàn bộ hệ cộng môi trường), điều kiện tự phát là:',
  ['$\\Delta S_{\\text{vũ trụ}} = \\Delta S_{\\text{hệ}} + \\Delta S_{\\text{môi trường}} > 0$.', '$\\Delta S_{\\text{hệ}}$ bắt buộc luôn dương ngay cả khi hệ tỏa nhiều nhiệt ra ngoài.', '$\\Delta S_{\\text{môi trường}}$ luôn bằng $0$.', '$\\Delta H_{\\text{hệ}}$ bắt buộc luôn âm.'],
  'Định luật II khẳng định mọi quá trình tự phát làm tăng tổng entropy của vũ trụ ($\\Delta S_{\\text{hệ}} + \\Delta S_{\\text{môi trường}} > 0$). Do đó một quá trình làm giảm entropy của hệ (như nước đóng băng dưới $0^\\circ\\text{C}$) vẫn tự phát miễn là nhiệt tỏa ra làm $\\Delta S_{\\text{môi trường}}$ tăng nhiều hơn.',
  ['Nhiều phản ứng tự phát (như đóng băng ở $-10^\\circ\\text{C}$) có $\\Delta S_{\\text{hệ}} < 0$ nhưng tổng $\\Delta S_{\\text{vũ trụ}}$ vẫn dương.', 'Hệ không cô lập luôn trao đổi nhiệt với môi trường làm entropy môi trường thay đổi theo $-q/T$.', 'Quá trình thu nhiệt ($\\Delta H > 0$) như hòa tan $\\text{NH}_4\\text{NO}_3$ vẫn tự phát nếu $T\\Delta S > \\Delta H$.']);

// ===== CHƯƠNG 5: +6 form, +15 mcq =====
{
  const t = (Math.log(10 / 2.5) / 0.1386); // ln(4)/0.1386 = 10.0
  form(DH, 'Một kháng sinh phân hủy theo động học bậc 1 với hằng số tốc độ $k = 0{,}1386\\text{ giờ}^{-1}$ ($t_{1/2} = 5\\text{ giờ}$). Sau bao nhiêu giờ nồng độ thuốc trong máu giảm từ $10\\text{ mg/L}$ xuống còn $2{,}5\\text{ mg/L}$?',
    [['t', 'Thời gian', 'integer', Math.round(t), 'giờ']],
    'Nồng độ giảm từ $10$ xuống $2{,}5\\text{ mg/L}$ là giảm đi $4$ lần ($10 \\rightarrow 5 \\rightarrow 2{,}5$), ứng với đúng $2$ chu kỳ bán thải: $t = 2 \\times 5 = 10\\text{ giờ}$.');
}
{
  const c2 = 0.40 - 0.005 * 30;
  form(DH, 'Một hỗn dịch thuốc phân hủy theo phản ứng bậc 0 với $k_0 = 0{,}005\\text{ M/ngày}$ và nồng độ ban đầu $C_0 = 0{,}40\\text{ M}$. Tính nồng độ còn lại sau $30\\text{ ngày}$ (M), làm tròn đến 2 chữ số thập phân.',
    [['c', 'Nồng độ còn lại', 'number', r(c2), 'M', 0.01]],
    `Theo phương trình động học bậc 0 (tốc độ phân hủy không đổi theo nồng độ): $[A]_t = [A]_0 - k_0 t = 0{,}40 - 0{,}005 \\times 30 = 0{,}40 - 0{,}15 = ${fmt(c2)}\\text{ M}$.`);
}
{
  const t90 = 0.1 * 0.50 / 0.0025;
  form(DH, 'Trong bào chế hỗn dịch phân hủy bậc 0 ($k_0 = 0{,}0025\\text{ M/tháng}$, $[A]_0 = 0{,}50\\text{ M}$), hạn dùng $t_{90}$ (thời gian nồng độ giảm còn $90\\%$ ban đầu, $t_{90} = 0{,}1[A]_0/k_0$) bằng bao nhiêu tháng?',
    [['t90', 'Hạn dùng t₉₀', 'integer', Math.round(t90), 'tháng']],
    `Lượng chất mất đi là $10\\%$ của $0{,}50\\text{ M}$ tức $0{,}05\\text{ M}$. Thời gian cần thiết $t_{90} = 0{,}05 / 0{,}0025 = ${Math.round(t90)}$ tháng.`);
}
{
  const kp = 0.50 * Math.pow(0.082 * 500, 1);
  // PCl5 <=> PCl3 + Cl2: dn = +1. Let Kc = 0.050 at 500 K, R = 0.082 -> Kp = 0.050 * 41 = 2.05!
  const kpExact = 0.050 * 0.082 * 500;
  form(DH, 'Phản ứng $\\text{PCl}_5(k) \\rightleftharpoons \\text{PCl}_3(k) + \\text{Cl}_2(k)$ ở $500\\text{ K}$ có $K_c = 0{,}050$. Tính $K_p = K_c(RT)^{\\Delta n}$ (với $R = 0{,}082\\text{ atm·L/(mol·K)}$), làm tròn đến 2 chữ số thập phân.',
    [['kp', 'Hằng số Kp', 'number', r(kpExact), undefined, 0.01]],
    `Số mol khí biến thiên $\\Delta n = (1 + 1) - 1 = +1$. Suy ra $K_p = 0{,}050 \\times (0{,}082 \\times 500)^1 = 0{,}050 \\times 41 = ${fmt(kpExact)}$.`);
}
form(DH, 'Phản ứng thuận $A + B \\rightleftharpoons C$ có năng lượng hoạt hóa chiều thuận $E_{a,\\text{thuận}} = 45\\text{ kJ/mol}$ và biến thiên enthalpy $\\Delta H = -20\\text{ kJ/mol}$. Tính năng lượng hoạt hóa của phản ứng nghịch $E_{a,\\text{nghịch}}$ (kJ/mol).',
  [['ea_n', 'Ea nghịch', 'integer', 65, 'kJ/mol']],
  'Trên giản đồ năng lượng, $\\Delta H = E_{a,\\text{thuận}} - E_{a,\\text{nghịch}}$. Suy ra $E_{a,\\text{nghịch}} = E_{a,\\text{thuận}} - \\Delta H = 45 - (-20) = 65\\text{ kJ/mol}$.');
form(DH, 'Xét các tác động vào cân bằng $\\text{N}_2(k) + 3\\text{H}_2(k) \\rightleftharpoons 2\\text{NH}_3(k)$ ($\\Delta H < 0$):\n(1) Tăng áp suất chung của hệ.\n(2) Giảm nhiệt độ.\n(3) Thêm xúc tác sắt.\n(4) Lấy bớt $\\text{NH}_3$ ra khỏi hệ.\nCó bao nhiêu tác động làm cân bằng chuyển dịch theo CHIỀU THUẬN?',
  [['so', 'Số tác động', 'integer', 3]],
  'Tăng áp suất chuyển dịch về phía ít mol khí hơn ($4 \\rightarrow 2$, thuận); giảm nhiệt độ chuyển dịch theo chiều tỏa nhiệt (thuận); lấy bớt sản phẩm chuyển dịch tạo thêm sản phẩm (thuận); xúc tác chỉ giúp nhanh đạt cân bằng chứ không làm chuyển dịch. Có $3$ tác động.');

mcq(DH, 'Vì sao bảo quản vắc-xin hoặc kháng sinh dạng dung dịch ở $2\\text{--}8^\\circ\\text{C}$ giúp kéo dài đáng kể hạn dùng so với để ở nhiệt độ phòng $25\\text{--}30^\\circ\\text{C}$?',
  ['Nhiệt độ thấp làm giảm số phân tử đạt năng lượng hoạt hóa $E_a$, giảm mạnh hằng số tốc độ phân hủy $k$ theo phương trình Arrhenius.', 'Nhiệt độ thấp làm biến mất hoàn toàn năng lượng hoạt hóa $E_a$ của phản ứng.', 'Nhiệt độ thấp làm tăng bậc phản ứng lên gấp đôi.', 'Nhiệt độ thấp làm phản ứng bậc 1 chuyển thành phản ứng thuận nghịch không phân hủy.'],
  'Theo phương trình Arrhenius $k = A e^{-E_a/(RT)}$, khi $T$ giảm thì tỉ số $-E_a/(RT)$ âm hơn, tỉ lệ phân tử có đủ năng lượng vượt hàng rào $E_a$ giảm theo hàm mũ nên $k$ giảm mạnh và hạn dùng tăng lên.',
  ['Năng lượng hoạt hóa $E_a$ phụ thuộc vào bản chất phản ứng và chất xúc tác, không biến mất khi hạ nhiệt độ.', 'Hạ nhiệt độ không làm thay đổi cơ chế hay bậc động học của phản ứng.', 'Nhiệt độ bảo quản không biến phản ứng thủy phân bất thuận nghịch thành phản ứng dừng hẳn.']);

mcq(DH, 'Vai trò chính của chất xúc tác trong một phản ứng hóa học thuận nghịch là:',
  ['Hạ thấp năng lượng hoạt hóa $E_a$ theo con đường phản ứng mới, làm tăng tốc độ cả chiều thuận và chiều nghịch như nhau mà không làm dịch chuyển cân bằng.', 'Cung cấp thêm nhiệt lượng để làm phản ứng thu nhiệt trở thành tỏa nhiệt.', 'Làm thay đổi hằng số cân bằng $K$ để tăng hiệu suất cực đại.', 'Làm tăng $\\Delta G^\\circ$ theo chiều thuận để đẩy cân bằng sang phải.'],
  'Xúc tác tạo cơ chế trung gian có $E_a$ thấp hơn cho cả hai chiều với cùng một mức giảm, nên $k_{\\text{thuận}}$ và $k_{\\text{nghịch}}$ tăng cùng tỉ lệ; tỉ số $K = k_t/k_n$ và $\\Delta G^\\circ$ hoàn toàn không đổi.',
  ['Xúc tác không làm thay đổi $\\Delta H$ giữa chất đầu và sản phẩm cuối.', 'Hằng số cân bằng $K$ chỉ phụ thuộc nhiệt độ (và bản chất phản ứng), không phụ thuộc chất xúc tác.', 'Xúc tác không tác động lên các hàm trạng thái nhiệt động như $\\Delta G^\\circ$.']);

mcq(DH, 'Với phản ứng tổng quát $aA + bB \\rightarrow \\text{sản phẩm}$ có biểu thức tốc độ thực nghiệm $v = k[A]^m[B]^n$, nhận định nào đúng về $m$ và $n$?',
  ['$m$ và $n$ là bậc riêng phần được xác định từ thực nghiệm, không nhất thiết bằng hệ số tỉ lượng $a$ và $b$.', '$m$ và $n$ bắt buộc luôn bằng $a$ và $b$ cho mọi phản ứng.', '$m$ và $n$ luôn là các số nguyên dương lớn hơn $1$.', '$m$ và $n$ chỉ phụ thuộc nhiệt độ mà không phụ thuộc cơ chế phản ứng.'],
  'Hệ số tỉ lượng $a, b$ chỉ cho biết tổng thể hợp thức của phương trình, còn tốc độ do giai đoạn chậm nhất trong cơ chế quyết định. Vì vậy bậc phản ứng $m, n$ phải đo thực nghiệm (có thể bằng $0$, phân số, thậm chí âm) và chỉ trùng $a, b$ khi là phản ứng sơ cấp một bước.',
  ['Chỉ các phản ứng sơ cấp diễn ra qua đúng một bước va chạm mới có $m = a, n = b$.', 'Bậc phản ứng có thể bằng $0$ (như thủy phân thuốc dạng hỗn dịch bão hòa), phân số hoặc số nguyên.', 'Bậc phản ứng phản ánh trực tiếp cơ chế các bước sơ cấp, không đơn thuần phụ thuộc nhiệt độ.']);

mcq(DH, 'Trong động học enzym (Michaelis–Menten) cũng như bão hòa chuyển hóa thuốc (như phenytoin hoặc ethanol), khi nồng độ cơ chất $[S] \\gg K_M$, tốc độ phản ứng tiến tới bậc mấy theo nồng độ cơ chất?',
  ['Bậc $0$ (tốc độ đạt cực đại $V_{\\max}$, không phụ thuộc $[S]$ nữa).', 'Bậc $1$ (tốc độ tỉ lệ thuận với $[S]$).', 'Bậc $2$ (tốc độ tỉ lệ với $[S]^2$).', 'Bậc $-1$ (tốc độ giảm khi $[S]$ tăng).'],
  'Từ phương trình $v = \\frac{V_{\\max}[S]}{K_M + [S]}$, khi $[S] \\gg K_M$, $K_M$ ở mẫu trở nên không đáng kể nên $v \\approx V_{\\max} = \\text{hằng số}$ — tức động học bậc $0$. Điều này giải thích vì sao tăng nhẹ liều phenytoin ở liều cao có thể gây tăng vọt nồng độ huyết tương dẫn tới ngộ độc.',
  ['Bậc $1$ xảy ra ở vùng nồng độ rất thấp $[S] \\ll K_M$ khi enzym còn nhiều vị trí trống.', 'Động học bão hòa Michaelis–Menten chuyển từ bậc $1$ sang bậc $0$, không chuyển lên bậc $2$.', 'Tốc độ tiến tới giới hạn $V_{\\max}$ chứ không giảm khi không có ức chế cơ chất.']);

mcq(DH, 'Khi nồng độ một chất phản ứng giảm tuyến tính theo thời gian (đồ thị $[A]$ theo $t$ là đường thẳng dốc xuống) và chu kỳ bán hủy $t_{1/2} = [A]_0/(2k)$, phản ứng thuộc bậc nào?',
  ['Bậc $0$.', 'Bậc $1$.', 'Bậc $2$.', 'Bậc $3$.'],
  'Tốc độ $v = -d[A]/dt = k[A]^0 = k$ hằng định cho phương trình $[A] = [A]_0 - kt$, biểu diễn bằng đường thẳng, và khi $[A] = [A]_0/2$ ta rút ra $t_{1/2} = [A]_0/(2k)$.',
  ['Phản ứng bậc $1$ có $t_{1/2} = \\ln 2/k$ không phụ thuộc $[A]_0$ và đồ thị tuyến tính là $\\ln[A]$ theo $t$.', 'Phản ứng bậc $2$ có $t_{1/2} = 1/(k[A]_0)$ tỉ lệ nghịch với $[A]_0$ và đồ thị tuyến tính là $1/[A]$ theo $t$.', 'Phản ứng bậc $3$ có $t_{1/2} \\propto 1/[A]_0^2$, không tạo đồ thị $[A]$ theo $t$ tuyến tính.']);

mcq(DH, 'Với phản ứng thuận nghịch ở trạng thái cân bằng, nếu thương số phản ứng tức thời $Q_c > K_c$, hệ sẽ tự diễn biến theo chiều nào để lập lại cân bằng?',
  ['Theo chiều nghịch (tiêu thụ sản phẩm, tạo thêm chất đầu) cho đến khi $Q_c = K_c$.', 'Theo chiều thuận (tạo thêm sản phẩm) cho đến khi $Q_c$ tăng lên.', 'Đứng yên tại chỗ vì $Q_c$ không liên quan đến $K_c$.', 'Chuyển thành phản ứng một chiều hoàn toàn.'],
  'Theo $\\Delta G = RT\\ln(Q_c/K_c)$, khi $Q_c > K_c$ thì $\\Delta G > 0$, nghĩa là chiều thuận không tự phát còn chiều nghịch tự phát ($\\Delta G_{\\text{nghịch}} < 0$), làm giảm $Q_c$ về bằng $K_c$.',
  ['Chuyển dịch theo chiều thuận sẽ làm $Q_c$ tăng thêm, rời xa trạng thái cân bằng thay vì tiến về $K_c$.', 'So sánh $Q_c$ và $K_c$ là tiêu chuẩn trực tiếp dự đoán chiều chuyển dịch của hệ phản ứng.', 'Phản ứng thuận nghịch đạt cân bằng động tại $Q_c = K_c$ chứ không biến thành phản ứng một chiều.']);

mcq(DH, 'Trong sản xuất amoniac $\\text{N}_2(k) + 3\\text{H}_2(k) \\rightleftharpoons 2\\text{NH}_3(k)$ ($\\Delta H = -92{,}4\\text{ kJ}$), tại sao nhà máy công nghiệp lại vận hành ở khoảng $450^\\circ\\text{C}$ dù hạ nhiệt độ hơn nữa làm cân bằng lệch thuận mạnh hơn?',
  ['Vì ở nhiệt độ quá thấp tốc độ phản ứng quá chậm (kể cả khi có xúc tác), nên cần $450^\\circ\\text{C}$ để đạt cân bằng hài hòa giữa hiệu suất và tốc độ.', 'Vì $\\Delta H$ chuyển sang dương ở nhiệt độ cao.', 'Vì ở nhiệt độ thấp amoniac không phản ứng theo quy luật Le Chatelier.', 'Vì khí $\\text{N}_2$ chỉ tồn tại ở trạng thái khí trên $400^\\circ\\text{C}$.'],
  'Đây là bài toán tối ưu kinh tế giữa nhiệt động học và động học: chiều thuận tỏa nhiệt nên nhiệt độ thấp có lợi cho $K$, nhưng động học quá chậm ở nhiệt độ thấp. Mức $\\sim 450^\\circ\\text{C}$ kết hợp xúc tác sắt và áp suất cao tối ưu hóa sản lượng thu được mỗi giờ.',
  ['$\\Delta H$ của phản ứng tổng hợp amoniac vẫn âm trong vùng nhiệt độ công nghiệp.', 'Nguyên lý Le Chatelier luôn đúng ở mọi nhiệt độ, nhưng chỉ xét vị trí cân bằng chứ không bảo đảm tốc độ đạt cân bằng.', 'Nitơ có nhiệt độ sôi $-196^\\circ\\text{C}$ nên hoàn toàn ở trạng thái khí ở nhiệt độ thường.']);

mcq(DH, 'Đồ thị Arrhenius vẽ $\\ln k$ theo $1/T$ là một đường thẳng có hệ số góc bằng đại lượng nào sau đây?',
  ['$-E_a / R$.', '$E_a / R$.', '$-R / E_a$.', '$\\ln A$.'],
  'Lấy logarit tự nhiên phương trình Arrhenius $k = A e^{-E_a/(RT)}$ được $\\ln k = \\ln A - \\frac{E_a}{R} \\cdot \\frac{1}{T}$. Như vậy đồ thị $\\ln k$ theo $1/T$ có hệ số góc âm bằng $-E_a/R$ và tung độ gốc $\\ln A$.',
  ['Vì $E_a > 0$ và $R > 0$, hệ số góc bắt buộc mang dấu âm (tăng $T$ làm giảm $1/T$ và tăng $\\ln k$).', 'Nghịch đảo $-R/E_a$ sai thứ nguyên (cần đơn vị Kelvin để nhân với $1/T$ ra đại lượng không thứ nguyên).', '$\\ln A$ là tung độ gốc (giao điểm với trục tung tại $1/T \\to 0$), không phải hệ số góc.']);

mcq(DH, 'Cho phản ứng bậc 1 có hằng số tốc độ $k$ với đơn vị chuẩn là:',
  ['$\\text{thời gian}^{-1}$ (như $\\text{s}^{-1}$, $\\text{phút}^{-1}$, $\\text{ngày}^{-1}$).', '$\\text{mol/(L·s)}$.', '$\\text{L/(mol·s)}$.', '$\\text{L}^2/(\\text{mol}^2\\text{·s})$.'],
  'Từ phương trình tốc độ $v = k[A]$: vế trái có đơn vị $\\text{mol/(L·s)}$ và $[A]$ có đơn vị $\\text{mol/L}$, nên $k$ có đơn vị $\\text{s}^{-1}$ (hoặc $\\text{phút}^{-1}, \\text{h}^{-1}$), không phụ thuộc đơn vị nồng độ.',
  ['$\\text{mol/(L·s)}$ là đơn vị của hằng số tốc độ bậc $0$.', '$\\text{L/(mol·s)}$ là đơn vị của hằng số tốc độ bậc $2$.', '$\\text{L}^2/(\\text{mol}^2\\text{·s})$ là đơn vị của hằng số tốc độ bậc $3$.']);

mcq(DH, 'Khi một thuốc dạng viên nén tan chậm được bảo quản ở vùng khí hậu nóng ẩm ($40^\\circ\\text{C}$) thay vì vùng ôn đới ($20^\\circ\\text{C}$), nếu coi hệ số nhiệt độ van \'t Hoff $\\gamma = 2{,}5$, tốc độ phân hủy thay đổi gần nhất bao nhiêu lần?',
  ['Tăng lên khoảng $6{,}25$ lần ($2{,}5^2$).', 'Tăng lên $2{,}5$ lần.', 'Tăng lên $5{,}0$ lần.', 'Giảm đi $6{,}25$ lần.'],
  'Nhiệt độ tăng $\\Delta T = 40 - 20 = 20^\\circ\\text{C}$, tương ứng $2$ bước $10^\\circ\\text{C}$. Theo quy tắc van \'t Hoff: $v_2/v_1 = \\gamma^{\\Delta T/10} = 2{,}5^2 = 6{,}25$ lần.',
  ['$2{,}5$ lần chỉ ứng với mức tăng $10^\\circ\\text{C}$, còn ở đây nhiệt độ tăng $20^\\circ\\text{C}$.', 'Không nhân $2{,}5$ với $2$ mà phải nâng lên lũy thừa $2$.', 'Tăng nhiệt độ luôn làm tăng tốc độ phân hủy hóa học chứ không làm giảm.']);

mcq(DH, 'Một nghiên cứu ổn định cấp tốc (accelerated stability study) trên chế phẩm thuốc tiêm dùng các mốc nhiệt độ $40^\\circ\\text{C}, 50^\\circ\\text{C}, 60^\\circ\\text{C}$ nhằm mục đích chính là:',
  ['Xác định năng lượng hoạt hóa $E_a$ qua đồ thị Arrhenius để ngoại suy hằng số tốc độ phân hủy $k$ và hạn dùng $t_{90}$ tại nhiệt độ bảo quản $25^\\circ\\text{C}$.', 'Khử trùng thuốc tiêm ở nhiệt độ cao thay thế nồi hấp tiệt trùng.', 'Thay đổi cấu trúc phân tử dược chất để tăng sinh khả dụng.', 'Đo trực tiếp khối lượng mol của dung môi bằng nhiệt độ sôi.'],
  'Ở nhiệt độ bảo quản thường, sự phân hủy thuốc diễn ra quá chậm để chờ theo dõi nhiều năm trước khi đăng ký lưu hành. Thử nghiệm lão hóa cấp tốc ở nhiệt độ cao thu thập $k(T)$, dựng đồ thị Arrhenius $\\ln k$ theo $1/T$ để ngoại suy $k_{25^\\circ\\text{C}}$ và dự báo hạn dùng $t_{90}$.',
  ['Thử nghiệm ổn định theo dõi độ phân hủy hóa học ở các mức $40\\text{--}60^\\circ\\text{C}$, không phải quy trình tiệt trùng ở $121^\\circ\\text{C}$.', 'Việc giữ nguyên cấu trúc dược chất là mục tiêu của bảo quản thuốc, không phải biến đổi cấu trúc.', 'Mục đích là xác định thông số động học phân hủy, không phải phép đo nghiệm sôi tìm $M$.']);

mcq(DH, 'Cho cân bằng đồng thể $2\\text{SO}_2(k) + \\text{O}_2(k) \\rightleftharpoons 2\\text{SO}_3(k)$. Nếu giữ nguyên nhiệt độ và nén giảm thể tích bình chứa đi một nửa (tăng áp suất chung), cân bằng sẽ:',
  ['Chuyển dịch theo chiều thuận (tạo thêm $\\text{SO}_3$) vì vế phải có ít mol khí hơn ($2$ so với $3$).', 'Chuyển dịch theo chiều nghịch vì tăng áp suất đẩy phản ứng sang phía nhiều mol khí hơn.', 'Không chuyển dịch vì hằng số $K_p$ không đổi.', 'Chuyển dịch theo chiều thuận đồng thời làm tăng giá trị của $K_p$.'],
  'Giảm thể tích làm áp suất tăng, theo nguyên lý Le Chatelier hệ chống lại bằng cách chuyển dịch về phía có ít mol khí hơn ($3\\text{ mol} \\rightarrow 2\\text{ mol}$), tức chiều thuận. Giá trị $K_p$ vẫn giữ nguyên vì nhiệt độ không đổi.',
  ['Chuyển dịch theo chiều nhiều mol khí hơn chỉ xảy ra khi giảm áp suất (tăng thể tích bình).', 'Dù $K_p$ không đổi nhưng thương số áp suất $Q_p$ giảm xuống dưới $K_p$ khi nén ($Q_p \\propto 1/P$), buộc hệ dịch chuyển về phía thuận.', 'Thay đổi áp suất không làm thay đổi $K_p$; chỉ nhiệt độ mới làm thay đổi hằng số cân bằng.']);

mcq(DH, 'Trong một chuỗi phản ứng nối tiếp $A \\xrightarrow{k_1} B \\xrightarrow{k_2} C$, giai đoạn nào đóng vai trò quyết định tốc độ toàn phần của quá trình tạo sản phẩm $C$?',
  ['Giai đoạn chậm nhất (có hằng số tốc độ nhỏ nhất và hàng rào $E_a$ lớn nhất).', 'Giai đoạn nhanh nhất vì phản ứng diễn ra tức thời.', 'Luôn luôn là giai đoạn đầu tiên bất kể giá trị hằng số tốc độ.', 'Luôn luôn là giai đoạn cuối cùng bất kể giá trị hằng số tốc độ.'],
  'Tốc độ một chuỗi nối tiếp bị giới hạn bởi nút thắt cổ chai — bước chậm nhất ($k$ nhỏ nhất, $E_a$ cao nhất). Tăng tốc bất kỳ bước nhanh nào khác hầu như không làm tăng tốc độ chung nếu chưa tác động vào bước quyết định tốc độ.',
  ['Bước nhanh nhất tiêu thụ hoặc cung cấp chất gần như tức thời nên không thể làm nghẽn dòng chuyển hóa.', 'Bước đầu tiên chỉ quyết định tốc độ khi nó thực sự chậm hơn các bước còn lại.', 'Bước cuối cùng không quyết định tốc độ nếu bản thân nó diễn ra nhanh hơn các bước trước đó.']);

mcq(DH, 'Khi thêm chất trơ (như khí $\\text{Ar}$) vào một bình kín thể tích KHÔNG ĐỔI đang chứa cân bằng $2\\text{NO}_2(k) \\rightleftharpoons \\text{N}_2\\text{O}_4(k)$ ở nhiệt độ không đổi, cân bằng sẽ:',
  ['Không chuyển dịch vì áp suất riêng phần (và nồng độ mol) của từng khí phản ứng không thay đổi.', 'Chuyển dịch theo chiều thuận vì áp suất toàn phần trong bình tăng lên.', 'Chuyển dịch theo chiều nghịch vì khí trơ chiếm chỗ làm giảm va chạm.', 'Đạt trạng thái đông đặc hoàn toàn không còn phản ứng hai chiều.'],
  'Khi thêm khí trơ ở thể tích và nhiệt độ không đổi, áp suất riêng phần $P_i = n_iRT/V$ và nồng độ $C_i = n_i/V$ của $\\text{NO}_2$ và $\\text{N}_2\\text{O}_4$ giữ nguyên, do đó $Q = K$ và cân bằng không chuyển dịch.',
  ['Tăng áp suất tổng do khí trơ khi $V$ cố định không làm thay đổi phân áp của các khí phản ứng; chỉ nén giảm $V$ mới dịch chuyển cân bằng.', 'Trong mô hình khí lý tưởng ở thể tích cố định, khí trơ không làm biến đổi thế hóa học các khí phản ứng.', 'Cân bằng động hai chiều vẫn tiếp diễn với tốc độ thuận bằng tốc độ nghịch.']);

mcq(DH, 'Biết phản ứng phân hủy $\\text{H}_2\\text{O}_2$ khi có mặt enzym catalase có năng lượng hoạt hóa giảm từ $75\\text{ kJ/mol}$ (không xúc tác) xuống còn $8\\text{ kJ/mol}$. Điều này khẳng định:',
  ['Catalase làm tốc độ phân hủy $\\text{H}_2\\text{O}_2$ tăng lên rất nhiều bậc độ lớn ở nhiệt độ cơ thể.', 'Catalase làm phản ứng thu nhiệt chuyển thành tỏa nhiệt mạnh hơn.', 'Catalase bị tiêu hao hoàn toàn sau mỗi chu kỳ phản ứng.', 'Catalase làm $\\text{H}_2\\text{O}_2$ bền vững hơn và khó phân hủy hơn.'],
  'Vì hằng số tốc độ tỉ lệ hàm mũ $e^{-E_a/(RT)}$, việc hạ $E_a$ từ $75$ xuống $8\\text{ kJ/mol}$ ở $310\\text{ K}$ làm hệ số $e^{\\Delta E_a/(RT)}$ tăng hơn $10^{11}$ lần, giúp tế bào giải độc $\\text{H}_2\\text{O}_2$ gần như tức thời.',
  ['Enzym là chất xúc tác sinh học nên không làm thay đổi $\\Delta H$ nhiệt động của phản ứng.', 'Chất xúc tác được hoàn nguyên sau mỗi vòng xúc tác chứ không bị tiêu hao theo tỉ lượng.', 'Hạ $E_a$ làm phản ứng phân hủy diễn ra nhanh gấp hàng tỉ lần chứ không làm bền $\\text{H}_2\\text{O}_2$.']);

// ===== CHƯƠNG 6: +6 form, +12 mcq =====
{
  const ph = 7.21 + Math.log10(0.15 / 0.10);
  form(DD, 'Dung dịch đệm photphat dùng pha thuốc nhỏ mắt chứa $\\text{NaH}_2\\text{PO}_4\\ 0{,}10\\text{ M}$ và $\\text{Na}_2\\text{HPO}_4\\ 0{,}15\\text{ M}$ (biết $\\text{p}K_{a2} = 7{,}21$). Tính $\\text{pH}$ của dung dịch đệm, làm tròn đến 2 chữ số thập phân.',
    [['ph', 'pH dung dịch đệm', 'number', r(ph), undefined, 0.01]],
    `Theo Henderson–Hasselbalch: $\\text{pH} = \\text{p}K_{a2} + \\log\\frac{[\\text{HPO}_4^{2-}]}{[\\text{H}_2\\text{PO}_4^-]} = 7{,}21 + \\log\\frac{0{,}15}{0{,}10} = 7{,}21 + 0{,}176 = ${fmt(ph)}$.`);
}
{
  const ksp = 1.1e-10; // BaSO4 -> S = sqrt(Ksp) = 1.05e-5 -> in 10^-5 M = 1.05
  const s = Math.sqrt(ksp) * 1e5;
  form(DD, 'Biết tích số tan của $\\text{BaSO}_4$ (dùng làm chất cản quang đường tiêu hóa vì không tan) là $K_{sp} = 1{,}1 \\times 10^{-10}$. Tính độ tan mol $S$ trong nước nguyên chất theo đơn vị $10^{-5}\\text{ M}$, làm tròn đến 2 chữ số thập phân.',
    [['s', 'Độ tan S', 'number', r(s), '×10⁻⁵ M', 0.02]],
    `Với muối $\\text{BaSO}_4 \\rightleftharpoons \\text{Ba}^{2+} + \\text{SO}_4^{2-}$, $K_{sp} = S^2 \\Rightarrow S = \\sqrt{1{,}1 \\times 10^{-10}} = ${fmt(s)} \\times 10^{-5}\\text{ M}$ (rất thấp nên $\\text{Ba}^{2+}$ không hấp thu gây độc).`);
}
{
  const logK = 2 * (0.77 - 0.54) / 0.0592; // 2Fe3+ + 2I- -> 2Fe2+ + I2: n=2, dE = 0.23 V
  form(DD, 'Xét phản ứng $2\\text{Fe}^{3+} + 2\\text{I}^- \\rightleftharpoons 2\\text{Fe}^{2+} + \\text{I}_2$ với $E^\\circ(\\text{Fe}^{3+}/\\text{Fe}^{2+}) = +0{,}77\\text{ V}$ và $E^\\circ(\\text{I}_2/2\\text{I}^-) = +0{,}54\\text{ V}$ ở $25^\\circ\\text{C}$. Tính $\\log_{10} K = \\frac{n\\Delta E^\\circ}{0{,}0592}$ (với $n = 2$), làm tròn đến 2 chữ số thập phân.',
    [['logk', 'log₁₀(K)', 'number', r(logK), undefined, 0.05]],
    `$\\Delta E^\\circ = 0{,}77 - 0{,}54 = 0{,}23\\text{ V}$. Với $n = 2$ electron trao đổi, $\\log_{10} K = \\frac{2 \\times 0{,}23}{0{,}0592} = ${fmt(logK)}$, chứng tỏ cân bằng lệch mạnh về phía tạo $\\text{I}_2$.`);
}
{
  const pct = 100 / (1 + Math.pow(10, 7.4 - 8.4));
  // Lidocaine is a weak base with pKa ~ 8.0 or let's use weak base: % non-ionized = 100/(1 + 10^(pKa - pH))
  // Better: Lidocaine pKa = 7.9, pH = 7.4 -> ionized = [BH+], non-ionized = [B], [BH+]/[B] = 10^(7.9 - 7.4) = 10^0.5 = 3.162 -> %B = 100/(1 + 3.162) = 24.0%
  const pctBase = 100 / (1 + Math.pow(10, 7.9 - 7.4));
  form(DD, 'Thuốc gây tê lidocain là bazơ yếu có $\\text{p}K_a$ (của axit liên hợp) $= 7{,}9$. Ở mô bình thường có $\\text{pH} = 7{,}4$, phần trăm dạng không ion hóa thấm màng tính theo $\\%\\text{B} = \\frac{100}{1 + 10^{\\text{p}K_a - \\text{pH}}}$. Tính $\\%\\text{B}$, làm tròn đến 1 chữ số thập phân.',
    [['pct', 'Phần trăm dạng B', 'number', r(pctBase, 1), '%', 0.2]],
    `Với bazơ yếu: $\\frac{[\\text{BH}^+]}{[\\text{B}]} = 10^{\\text{p}K_a - \\text{pH}} = 10^{7{,}9 - 7{,}4} = 10^{0{,}5} = 3{,}162$. Phần trăm dạng bazơ tự do không ion hóa $\\%\\text{B} = \\frac{100}{1 + 3{,}162} = ${fmt(pctBase, 1)}\\%$ (khi mô bị viêm toan hóa, $\\%\\text{B}$ giảm mạnh làm thuốc tê kém hiệu quả).`);
}
{
  const cm = 0.52 / 1.86;
  form(DD, 'Huyết tương người có độ hạ điểm đông $\\Delta T_{\\text{đ}} = 0{,}52^\\circ\\text{C}$ ($K_{\\text{đ}}$ của nước $= 1{,}86^\\circ\\text{C}\\cdot\\text{kg/mol}$). Tính tổng độ thẩm thấu molan ($i \\cdot C_m = \\Delta T_{\\text{đ}} / K_{\\text{đ}}$) theo $\\text{Osm/kg}$, làm tròn đến 2 chữ số thập phân.',
    [['osm', 'Độ thẩm thấu', 'number', r(cm), 'Osm/kg', 0.01]],
    `Từ $\\Delta T_{\\text{đ}} = i \\cdot K_{\\text{đ}} \\cdot C_m$ ta có $i \\cdot C_m = 0{,}52 / 1{,}86 = ${fmt(cm, 4)} \\approx ${fmt(cm)}$ Osm/kg (xấp xỉ $280\\text{ mOsm/kg}$, là mốc chuẩn pha chế thuốc nhỏ mắt và dịch truyền đẳng trương).`);
}
{
  const p = 23.76 * (10 / (10 + 1)); // Raoult: 1 mol glucose + 10 mol H2O -> X_H2O = 10/11
  const p2 = 23.76 * (9 / 10); // 1 mol glucose + 9 mol H2O -> X_H2O = 0.90! Clean!
  form(DD, 'Ở $25^\\circ\\text{C}$, áp suất hơi bão hòa của nước tinh khiết là $P^\\circ = 23{,}76\\text{ mmHg}$. Hòa tan $1{,}0\\text{ mol}$ chất tan không bay hơi, không điện ly vào $9{,}0\\text{ mol}$ nước. Theo định luật Raoult $P = X_{\\text{dung môi}} P^\\circ$, tính áp suất hơi của dung dịch (mmHg), làm tròn đến 2 chữ số thập phân.',
    [['p', 'Áp suất hơi P', 'number', r(p2), 'mmHg', 0.02]],
    `Phần mol của nước $X_{\\text{H}_2\\text{O}} = \\frac{9{,}0}{9{,}0 + 1{,}0} = 0{,}90$. Theo định luật Raoult, áp suất hơi dung dịch bằng $P = 0{,}90 \\times 23{,}76 = ${fmt(p2)}$ mmHg.`);
}

mcq(DD, 'Vì sao thuốc gây tê tại chỗ (như lidocain, vốn là bazơ yếu) thường mất tác dụng hoặc giảm hiệu quả mạnh khi tiêm vào vùng mô đang bị viêm nhiễm có ổ mủ?',
  ['Mô viêm bị toan hóa ($\\text{pH}$ giảm) làm tăng tỉ lệ dạng ion hóa mang điện tích dương, khiến thuốc khó thấm qua màng lipid tế bào thần kinh.', 'Mô viêm làm tăng $\\text{pH}$ lên trên $10$ làm thuốc kết tủa hoàn toàn.', 'Chất mủ oxy hóa nhóm chức amit của lidocain ngay lập tức.', 'Mô viêm làm tăng độ thẩm thấu nên đẩy thuốc ra ngoài cơ thể qua da.'],
  'Lidocain cần dạng phân tử không ion hóa để khuếch tán xuyên màng bao myelin vào trong sợi thần kinh. Khi mô viêm bị nhiễm toan ($\\text{pH}$ giảm xuống $\\sim 6{,}0\\text{--}6{,}5$), cân bằng $\\text{B} + \\text{H}^+ \\rightleftharpoons \\text{BH}^+$ chuyển mạnh sang dạng ion hóa $\\text{BH}^+$ khó thấm màng.',
  ['Ổ viêm tạo acid lactic và sản phẩm chuyển hóa nên có môi trường axit ($\\text{pH}$ giảm), không phải kiềm mạnh.', 'Lidocain khá bền về mặt hóa học với sự thủy phân; vấn đề chính là cân bằng ion hóa phụ thuộc $\\text{pH}$.', 'Độ thẩm thấu không trực tiếp đẩy phân tử thuốc xuyên ngược qua biểu bì ra ngoài da.']);

mcq(DD, 'Dung dịch đệm đạt khả năng đệm (đệm dung, buffer capacity) TỐT NHẤT chống lại cả axit lẫn bazơ thêm vào khi:',
  ['$\\text{pH} \\approx \\text{p}K_a$ (tức $[\\text{A}^-] \\approx [\\text{HA}]$) và nồng độ các cấu tử đệm đủ lớn.', '$\\text{pH}$ chênh lệch với $\\text{p}K_a$ ít nhất $3$ đơn vị.', 'Chỉ có mặt axit yếu mà không cần bazơ liên hợp.', 'Nồng độ cặp đệm được pha thật loãng gần bằng $0$.'],
  'Theo phương trình Henderson–Hasselbalch, khả năng trung hòa đồng đều cả $\\text{H}^+$ lẫn $\\text{OH}^-$ đạt cực đại khi $[\\text{A}^-] = [\\text{HA}]$ ($\\text{pH} = \\text{p}K_a$, vùng đệm hiệu quả $\\text{p}K_a \\pm 1$), và tổng lượng axit/bazơ đệm càng lớn thì đệm dung càng cao.',
  ['Khi $\\text{pH}$ lệch khỏi $\\text{p}K_a$ tới $3$ đơn vị, tỉ lệ $[\\text{A}^-]/[\\text{HA}]$ là $1000:1$ nên gần như hết một thành phần để trung hòa.', 'Nếu thiếu một nửa của cặp axit–bazơ liên hợp thì dung dịch chỉ cản được một chiều chứ không là hệ đệm hoàn chỉnh.', 'Dung dịch đệm quá loãng có đệm dung rất thấp, dễ bị biến đổi pH khi thêm lượng nhỏ axit hoặc kiềm.']);

mcq(DD, 'Phản ứng chuẩn độ axit yếu $\\text{CH}_3\\text{COOH}$ bằng bazơ mạnh $\\text{NaOH}$ có điểm tương đương nằm ở vùng pH nào và nên chọn chất chỉ thị nào?',
  ['$\\text{pH} > 7$ (vùng kiềm nhẹ) do thủy phân $\\text{CH}_3\\text{COO}^-$; chọn phenolphtalein (đổi màu ở $\\text{pH } 8{,}2\\text{--}10{,}0$).', '$\\text{pH} = 7{,}0$ chính xác; chọn chất chỉ thị bất kỳ.', '$\\text{pH} < 7$ (vùng axit) do còn $\\text{CH}_3\\text{COOH}$; chọn metyl da cam ($\\text{pH } 3{,}1\\text{--}4{,}4$).', '$\\text{pH} = 1{,}0$ do giải phóng nhiều $\\text{H}^+$.'],
  'Tại điểm tương đương, toàn bộ axit đã chuyển thành muối $\\text{CH}_3\\text{COONa}$. Ion $\\text{CH}_3\\text{COO}^-$ thủy phân tạo $\\text{OH}^-$ nên dung dịch có tính kiềm nhẹ ($\\text{pH} \\approx 8{,}7$). Bước nhảy chuẩn độ nằm quanh $7{,}5\\text{--}10$, khớp với khoảng đổi màu của phenolphtalein.',
  ['$\\text{pH} = 7{,}0$ chỉ đúng cho chuẩn độ axit mạnh với bazơ mạnh (như $\\text{HCl} + \\text{NaOH}$).', 'Metyl da cam đổi màu ở vùng axit nên sẽ đổi màu quá sớm khi dung dịch vẫn còn hỗn hợp đệm, gây sai số rất lớn.', 'Dung dịch muối axetat tại điểm tương đương mang tính kiềm chứ không phải axit mạnh pH $1{,}0$.']);

mcq(DD, 'Cho thêm tinh thể $\\text{NaCl}$ vào dung dịch bão hòa $\\text{AgCl}$ đang có kết tủa dư ở đáy bình. Hiện tượng xảy ra theo hiệu ứng ion chung là:',
  ['Độ tan của $\\text{AgCl}$ giảm đi và có thêm một lượng nhỏ $\\text{AgCl}$ kết tủa, trong khi giá trị $K_{sp}$ không đổi ở nhiệt độ không đổi.', 'Độ tan của $\\text{AgCl}$ tăng mạnh.', 'Hằng số $K_{sp}(\\text{AgCl})$ tăng lên gấp đôi.', 'Kết tủa $\\text{AgCl}$ biến đổi thành kim loại $\\text{Ag}$.'],
  'Thêm $\\text{NaCl}$ làm tăng mạnh $[\\text{Cl}^-]$. Để tích số ion $[\\text{Ag}^+][\\text{Cl}^-]$ quay về đúng $K_{sp}$, cân bằng $\\text{AgCl}(r) \\rightleftharpoons \\text{Ag}^+ + \\text{Cl}^-$ chuyển dịch sang trái, kết tủa thêm $\\text{AgCl}$ và làm giảm nồng độ $\\text{Ag}^+$ hòa tan.',
  ['Ion chung làm cân bằng dịch chuyển theo chiều tạo kết tủa, không làm tăng độ tan ở nồng độ thông thường.', '$K_{sp}$ chỉ phụ thuộc nhiệt độ, không thay đổi khi thêm muối có ion chung.', 'Phản ứng trao đổi ion không có chất khử để khử $\\text{Ag}^+$ thành kim loại $\\text{Ag}$.']);

mcq(DD, 'Vì sao khi pha loãng dung dịch chất điện ly yếu (như $\\text{CH}_3\\text{COOH}$), độ điện ly $\\alpha$ lại TĂNG lên theo định luật pha loãng Ostwald?',
  ['Vì tăng thể tích làm giảm mật độ ion nên tần suất các ion gặp nhau để tái hợp thành phân tử giảm nhanh hơn tốc độ phân ly.', 'Vì thêm nước làm thay đổi hằng số điện ly $K_a$ tăng lên.', 'Vì axit yếu biến thành axit mạnh hoàn toàn khi nồng độ nhỏ hơn $0{,}1\\text{ M}$.', 'Vì các phân tử nước tách nhiệt lượng làm nóng dung dịch.'],
  'Từ $K_a \\approx C \\alpha^2$, khi nhiệt độ không đổi thì $K_a$ hằng định nên $\\alpha \\approx \\sqrt{K_a/C}$. Khi pha loãng ($C$ giảm), cân bằng $\\text{HA} \\rightleftharpoons \\text{H}^+ + \\text{A}^-$ chuyển dịch sang phía nhiều tiểu phân hơn nên $\\alpha$ tăng.',
  ['Hằng số $K_a$ chỉ phụ thuộc nhiệt độ và bản chất dung môi, không tăng khi pha loãng.', 'Ngay cả khi pha loãng, $\\alpha$ chỉ tiến dần tới $1$ ở độ loãng vô cùng chứ không biến thành axit mạnh ở $0{,}1\\text{ M}$.', 'Sự pha loãng không tạo bước nhảy nhiệt đủ làm thay đổi hằng số cân bằng.']);

mcq(DD, 'Trong một tế bào Galvani (pin điện hóa tự phát) đang phát điện ở mạch ngoài, quá trình nào xảy ra tại cực ANOD và cực CATOD?',
  ['Anod xảy ra quá trình oxi hóa (mang dấu âm ở pin Galvani); Catod xảy ra quá trình khử (mang dấu dương).', 'Anod xảy ra quá trình khử; Catod xảy ra quá trình oxi hóa.', 'Cả hai cực đều chỉ xảy ra quá trình khử.', 'Electron đi từ cực catod sang cực anod qua dây dẫn ngoài.'],
  'Theo định nghĩa chuẩn hóa điện hóa học (áp dụng cho cả pin và bình điện phân): quá trình OXI HÓA luôn xảy ra tại ANOD, còn quá trình KHỬ luôn xảy ra tại CATOD. Trong pin Galvani tự phát, anod giải phóng electron nên là cực âm, còn catod nhận electron nên là cực dương.',
  ['Anod luôn gắn với sự oxi hóa và catod luôn gắn với sự khử; chỉ có dấu (+/−) của điện cực mới đảo khi chuyển từ pin sang bình điện phân.', 'Phản ứng oxy hóa – khử đòi hỏi cho và nhận electron cân bằng ở hai điện cực chứ không thể chỉ khử.', 'Electron luôn chảy theo dây dẫn ngoài từ cực anod (nơi sinh ra e⁻) sang cực catod (nơi tiêu thụ e⁻).']);

mcq(DD, 'Vai trò của cầu muối (ví dụ chứa dung dịch $\\text{KCl}$ hoặc $\\text{KNO}_3$ bão hòa) trong pin điện hóa Galvani là:',
  ['Khép kín mạch điện bằng dòng ion di chuyển để duy trì trung hòa điện tích ở cả hai bán pin.', 'Tăng gấp đôi suất điện động chuẩn $E^\\circ$ của pin.', 'Ngăn không cho electron chạy qua dây dẫn ngoài.', 'Kết tủa toàn bộ ion kim loại ở điện cực dương.'],
  'Khi pin hoạt động, anod sinh thêm cation và catod tiêu thụ cation; nếu không có cầu muối, hai nửa pin nhanh chóng tích điện trái dấu làm ngưng phản ứng. Cầu muối cho ion âm và ion dương di chuyển bù trừ để giữ trung hòa điện và khép kín mạch.',
  ['Suất điện động chuẩn chỉ phụ thuộc bản chất hai cặp oxi hóa – khử chứ không bị cầu muối nhân đôi.', 'Cầu muối dẫn ion nội mạch để hỗ trợ dòng electron chạy liên tục qua dây dẫn ngoài.', 'Nếu kết tủa mất ion kim loại điện hoạt thì pin sẽ hỏng thay vì hoạt động ổn định.']);

mcq(DD, 'Ở $25^\\circ\\text{C}$, cặp điện cực nào có tính OXI HÓA của dạng oxy hóa mạnh hơn khi biết $E^\\circ(\\text{Ag}^+/\\text{Ag}) = +0{,}80\\text{ V}$, $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0{,}34\\text{ V}$, $E^\\circ(\\text{Fe}^{2+}/\\text{Fe}) = -0{,}44\\text{ V}$?',
  ['$\\text{Ag}^+$ có tính oxi hóa mạnh nhất; kim loại $\\text{Fe}$ có tính khử mạnh nhất.', '$\\text{Fe}^{2+}$ có tính oxi hóa mạnh nhất; $\\text{Ag}$ có tính khử mạnh nhất.', '$\\text{Cu}^{2+}$ có tính oxi hóa mạnh nhất trong ba ion.', 'Ba ion có tính oxi hóa bằng nhau vì đều là cation kim loại.'],
  'Thế điện cực chuẩn $E^\\circ$ càng dương thì dạng oxi hóa càng dễ nhận electron (tính oxi hóa càng mạnh) và dạng khử tương ứng càng yếu. Do $+0{,}80 > +0{,}34 > -0{,}44$, $\\text{Ag}^+$ oxi hóa mạnh nhất và $\\text{Fe}$ khử mạnh nhất.',
  ['Với $E^\\circ = -0{,}44\\text{ V}$, $\\text{Fe}^{2+}$ khó nhận electron nhất nên có tính oxi hóa yếu nhất, còn $\\text{Ag}$ hầu như không có tính khử.', 'Thế của $\\text{Cu}^{2+}/\\text{Cu}$ nhỏ hơn $+0{,}80\\text{ V}$ nên $\\text{Cu}^{2+}$ oxi hóa yếu hơn $\\text{Ag}^+$.', 'Tính oxi hóa phụ thuộc ái lực nhận electron thể hiện qua $E^\\circ$ chứ không giống nhau ở mọi cation.']);

mcq(DD, 'Tính chất tập hợp (colligative properties) của dung dịch loãng — bao gồm độ giảm áp suất hơi, độ tăng điểm sôi, độ hạ điểm đông và áp suất thẩm thấu — phụ thuộc vào yếu tố nào?',
  ['Chỉ phụ thuộc tổng số hạt chất tan hòa tan trong một lượng dung môi nhất định, không phụ thuộc bản chất hóa học của hạt đó.', 'Phụ thuộc chủ yếu vào khối lượng mol của phân tử chất tan.', 'Phụ thuộc trực tiếp vào màu sắc và mùi của chất tan.', 'Chỉ xuất hiện ở các dung dịch chất điện ly mạnh.'],
  'Các tính chất tập hợp tỷ lệ với số tiểu phân thực tế có mặt (qua hệ số van \'t Hoff $i$ và nồng độ). Do đó $1\\text{ mol}$ $\\text{NaCl}$ ($i \\approx 2$) tạo ảnh hưởng xấp xỉ gấp đôi $1\\text{ mol}$ glucose ($i = 1$) dù $\\text{NaCl}$ có khối lượng mol nhỏ hơn glucose.',
  ['Một mol đường mía ($342\\text{ g}$) và một mol urê ($60\\text{ g}$) trong cùng lượng nước cho độ hạ điểm đông xấp xỉ bằng nhau dù $M$ khác nhau rất xa.', 'Màu sắc hay mùi hương phụ thuộc cấu trúc điện tử riêng, không quyết định tính chất tập hợp.', 'Chất không điện ly như glucose, mannitol hay urê đều thể hiện đầy đủ bốn tính chất tập hợp.']);

mcq(DD, 'Tại sao tiêm tĩnh mạch một lượng lớn nước cất tinh khiết (không pha đẳng trương) lại cực kỳ nguy hiểm cho bệnh nhân?',
  ['Nước cất nhược trương làm nước ồ ạt thẩm thấu vào hồng cầu, gây trương vỡ hồng cầu (tan máu cấp).', 'Nước cất ưu trương làm hồng cầu mất nước và teo quắt ngay lập tức.', 'Nước cất làm $\\text{pH}$ máu tăng vọt lên $14$.', 'Nước cất phản ứng hóa học tạo kết tủa với hemoglobin.'],
  'Huyết tương và dịch nội bào hồng cầu có độ thẩm thấu khoảng $290\\text{ mOsm/L}$. Nước cất có độ thẩm thấu bằng $0$, tạo chênh lệch áp suất thẩm thấu khoảng $7{,}5\\text{ atm}$ đẩy nước vào hồng cầu đến khi màng tế bào vỡ tung, giải phóng $\\text{K}^+$ và hemoglobin tự do.',
  ['Mất nước teo tế bào xảy ra khi truyền dung dịch ưu trương mạnh, hoàn toàn ngược với nước cất.', 'Nước tinh khiết trung tính ($\\text{pH} \\approx 7$) và huyết tương có hệ đệm mạnh nên không thể làm pH tăng lên $14$.', 'Hemoglobin tan trong dịch nội bào và không tạo kết tủa hóa học với nước tinh khiết.']);

mcq(DD, 'Một dung dịch $\\text{HCl}$ $10^{-8}\\text{ M}$ ở $25^\\circ\\text{C}$ có giá trị $\\text{pH}$ gần nhất là:',
  ['Khoảng $6{,}98$ (rất gần $7$, vẫn mang tính axit yếu chứ không bằng $8$).', 'Bằng $8{,}00$.', 'Bằng $6{,}00$.', 'Bằng $1{,}00$.'],
  'Ở nồng độ cực loãng $10^{-8}\\text{ M}$, không thể bỏ qua sự tự điện ly của nước ($[\\text{H}^+][\\text{OH}^-] = 10^{-14}$). Dung dịch axit không bao giờ trở thành kiềm ($\\text{pH } 8$); giải phương trình cân bằng điện tích $[\\text{H}^+] = 10^{-8} + 10^{-14}/[\\text{H}^+]$ cho $[\\text{H}^+] = 1{,}05 \\times 10^{-7}\\text{ M} \\Rightarrow \\text{pH} \\approx 6{,}98$.',
  ['Lấy $-\\log(10^{-8}) = 8$ là sai lầm cổ điển khi quên cộng đóng góp $10^{-7}\\text{ M H}^+$ của chính nước.', '$\\text{pH} = 6{,}00$ ứng với nồng độ $10^{-6}\\text{ M}$, cao hơn đề bài một trăm lần.', '$\\text{pH} = 1{,}00$ ứng với dung dịch $0{,}1\\text{ M}$, đặc hơn mười triệu lần.']);

mcq(DD, 'Cân bằng điện tích trong phép điện phân dung dịch muối ăn $\\text{NaCl}$ có màng ngăn tạo ra những sản phẩm chính nào?',
  ['Khí $\\text{H}_2$ ở catot, khí $\\text{Cl}_2$ ở anot và dung dịch $\\text{NaOH}$ ở buồng catot.', 'Kim loại $\\text{Na}$ ở catot và khí $\\text{O}_2$ ở anot.', 'Chỉ thu được khí $\\text{H}_2$ và khí $\\text{O}_2$.', 'Kim loại $\\text{Na}$ ở catot và khí $\\text{Cl}_2$ ở anot.'],
  'Trong dung dịch nước, ion $\\text{Na}^+$ có thế khử rất âm ($-2{,}71\\text{ V}$) nên không bị khử; nước bị khử ở catot sinh $\\text{H}_2$ và $\\text{OH}^-$ (tạo $\\text{NaOH}$). Ở anot (điện cực trơ), $\\text{Cl}^-$ bị oxi hóa ưu tiên sinh khí $\\text{Cl}_2$.',
  ['Kim loại $\\text{Na}$ chỉ thu được khi điện phân $\\text{NaCl}$ nóng chảy không có nước, không thể tạo ra trong dung dịch nước.', 'Vì nồng độ $\\text{Cl}^-$ cao và quá thế của $\\text{O}_2$ lớn nên anot giải phóng $\\text{Cl}_2$ chứ không phải chỉ $\\text{O}_2$.', 'Không bao giờ có kim loại kiềm $\\text{Na}$ tự do hình thành trên catot trong môi trường nước.']);

// ===== CHƯƠNG 7: +4 form, +4 mcq =====
form(PC, 'Trong phức bát diện spin thấp $[\\text{Fe}(\\text{CN})_6]^{3-}$ ($\\text{Fe}^{3+}$ có cấu hình $d^5$), hãy điền số electron ở mức $t_{2g}$, số electron ở mức $e_g$ và số electron độc thân.',
  [['t2g', 'Số e ở t₂g', 'integer', 5], ['eg', 'Số e ở eg', 'integer', 0], ['doc_than', 'Số e độc thân', 'integer', 1]],
  'Phối tử $\\text{CN}^-$ tạo trường tinh thể rất mạnh ($\\Delta_o > P$), nên cả $5$ electron $d$ dồn vào $3$ orbital $t_{2g}$ thành cấu hình $t_{2g}^5e_g^0$ (hai cặp ghép đôi và một electron độc thân). Do đó phức vẫn thuận từ nhẹ với $1$ electron độc thân.');
form(PC, 'Phức chất vuông phẳng $[\\text{Pt}(\\text{NH}_3)_2\\text{Cl}_2]$ có tổng cộng bao nhiêu đồng phân hình học (cis và trans)?',
  [['so', 'Số đồng phân hình học', 'integer', 2]],
  'Phức vuông phẳng dạng $\\text{MA}_2\\text{B}_2$ có hai đồng phân hình học: đồng phân cis (hai nhóm $\\text{Cl}^-$ kề nhau góc $90^\\circ$ — tức thuốc cisplatin) và đồng phân trans (hai nhóm $\\text{Cl}^-$ đối nhau góc $180^\\circ$).');
form(PC, 'Trong hemoglobin của hồng cầu, ion trung tâm $\\text{Fe}$ ở trạng thái khử hoạt động (oxyhemoglobin/deoxyhemoglobin) có số oxi hóa là bao nhiêu và vòng porphyrin (heme) là phối tử mấy càng?',
  [['oxh', 'Số oxi hóa của Fe', 'integer', 2], ['rang', 'Số càng của vòng porphyrin', 'integer', 4]],
  'Hemoglobin chỉ gắn thuận nghịch phân tử $\\text{O}_2$ khi sắt ở trạng thái $\\text{Fe}^{2+}$ (số oxi hóa $+2$; nếu bị oxi hóa thành $\\text{Fe}^{3+}$ thành methemoglobin thì mất khả năng vận chuyển oxy). Vòng porphyrin phối trí qua $4$ nguyên tử nitơ của $4$ vòng pyrrole nên là phối tử $4$ càng.');
form(PC, 'Khi chuẩn độ xác định độ cứng toàn phần của nước ($\\text{Ca}^{2+}, \\text{Mg}^{2+}$) bằng $\\text{EDTA}$ tạo phức tỉ lệ mol $1:1$. Biết $50{,}0\\text{ mL}$ mẫu nước tiêu tốn vừa đủ $10{,}0\\text{ mL}$ dung dịch $\\text{EDTA } 0{,}010\\text{ M}$. Tính tổng nồng độ ion kim loại $(\\text{Ca}^{2+} + \\text{Mg}^{2+})$ trong mẫu theo $\\text{mmol/L}$, làm tròn đến 1 chữ số thập phân.',
  [['c', 'Nồng độ tổng', 'number', 2.0, 'mmol/L', 0.05]],
  'Phức chelat $\\text{M}^{2+} - \\text{EDTA}$ luôn có tỉ lệ $1:1$. Số milimol $\\text{EDTA}$ bằng $10{,}0 \\times 0{,}010 = 0{,}10\\text{ mmol}$ trong $0{,}050\\text{ L}$ nước, suy ra nồng độ tổng là $0{,}10 / 0{,}050 = 2{,}0\\text{ mmol/L}$.');

mcq(PC, 'Vì sao hợp chất tạo vòng càng (phức chelat, như $[\\text{Ca}(\\text{EDTA})]^{2-}$ hoặc phức chứa phối tử etylenđiamin) thường có độ bền nhiệt động lớn hơn nhiều so với phức tương tự chỉ chứa phối tử một càng?',
  ['Do hiệu ứng chelat: tạo phức từ phối tử nhiều càng làm giải phóng nhiều phân tử dung môi tự do hơn, dẫn tới tăng entropy $\\Delta S > 0$ rất thuận lợi.', 'Vì phối tử một càng không có cặp electron tự do.', 'Vì phối tử nhiều càng chuyển số oxi hóa kim loại lên $+10$.', 'Vì phức chelat không thể hòa tan trong nước ở bất kỳ pH nào.'],
  'Khi một phối tử $\\text{EDTA}$ hoặc ba phối tử $\\text{en}$ thay thế sáu phân tử $\\text{H}_2\\text{O}$ trong cầu phối trí bát diện, tổng số tiểu phân tự do trong dung dịch tăng lên rõ rệt ($\\Delta S \\gg 0$), làm $\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ$ âm sâu hơn nhiều.',
  ['Phối tử một càng như $\\text{NH}_3$ hay $\\text{H}_2\\text{O}$ đều có cặp electron tự do để tạo liên kết phối trí.', 'Phối tử nhiều càng không làm biến đổi số oxi hóa kim loại tới mức phi thực tế như $+10$.', 'Các phức như $[\\text{Ca}(\\text{EDTA})]^{2-}$ tan rất tốt trong nước nên mới dùng để thải chì/canxi qua đường nước tiểu.']);

mcq(PC, 'Trong cơ chế gắn chất chỉ thị hoặc thuốc giải độc $\\text{BAL}$ (dimercaprol, chứa hai nhóm $-\\text{SH}$) để điều trị ngộ độc thủy ngân hay asen, nguyên tắc hóa học cốt lõi là:',
  ['Tạo phức vòng chelat tan được trong nước và bền vững giữa ion kim loại nặng với nhóm $-\\text{SH}$, giúp tách kim loại khỏi enzym và đào thải qua thận.', 'Oxi hóa thủy ngân thành khí bay hơi qua phổi.', 'Phản ứng tạo kết tủa không tan tích tụ vĩnh viễn trong gan.', 'Trung hòa axit dạ dày để làm thủy ngân hết độc tính.'],
  'Thủy ngân, chì và asen có ái lực cao với nhóm thiol ($-\\text{SH}$) trên enzym thiết yếu của cơ thể. Dimercaprol cung cấp hai nhóm $-\\text{SH}$ kề nhau cạnh tranh bắt giữ ion kim loại tạo phức chelat năm cạnh bền và tan trong nước, theo nước tiểu ra ngoài.',
  ['Thủy ngân ở dạng ion tạo phức bền thải qua đường tiết niệu chứ không bị oxi hóa bay hơi qua phổi.', 'Thuốc giải độc phải tạo phức tan đào thải được chứ không phải kết tủa gây tổn thương thận và gan.', 'Tương tác độc của kim loại nặng diễn ra tại mô và enzym chứ không phải bài toán axit–bazơ dạ dày.']);

mcq(PC, 'Dung dịch thuốc thử Lugol dùng trong xét nghiệm và sát khuẩn là hỗn hợp gồm $\\text{I}_2$ hòa tan trong dung dịch $\\text{KI}$ nhờ sự tạo thành tiểu phân phức nào?',
  ['Ion triiodide $\\text{I}_3^-$ theo cân bằng $\\text{I}_2 + \\text{I}^- \\rightleftharpoons \\text{I}_3^-$.', 'Ion $\\text{IO}_3^-$ do oxi hóa hoàn toàn bởi không khí.', 'Phức $\\text{K}[\\text{I}_2]$ mang điện tích dương.', 'Muối $\\text{KI}_2$ không tan lắng xuống đáy.'],
  'Bản thân phân tử $\\text{I}_2$ không phân cực nên rất ít tan trong nước tinh khiết. Khi có mặt ion $\\text{I}^-$ từ $\\text{KI}$, $\\text{I}_2$ (axit Lewis) nhận cặp electron từ $\\text{I}^-$ (bazơ Lewis) tạo ion phức $\\text{I}_3^-$ tan tốt trong nước.',
  ['Sự tạo $\\text{IO}_3^-$ đòi hỏi môi trường kiềm hoặc chất oxi hóa mạnh chứ không tự xảy ra khi hòa tan $\\text{I}_2$ vào $\\text{KI}$.', '$\\text{K}^+$ là đối ion ở cầu ngoại, không tạo phức cation cùng $I_2$.', 'Dung dịch Lugol là dung dịch đồng nhất màu nâu đỏ chứ không tạo muối $\\text{KI}_2$ kết tủa.']);

mcq(PC, 'Khi cho dung dịch $\\text{KSCN}$ vào dung dịch chứa ion $\\text{Fe}^{3+}$, hiện tượng đặc trưng xuất hiện màu đỏ máu là do:',
  ['Tạo các phức thiocyanato sắt(III) như $[\\text{Fe}(\\text{SCN})(\\text{H}_2\\text{O})_5]^{2+}$ hấp thụ mạnh ánh sáng vùng xanh.', 'Tạo kết tủa $\\text{Fe}(\\text{OH})_3$ màu nâu đỏ không tan.', 'Phản ứng khử $\\text{Fe}^{3+}$ thành kim loại $\\text{Fe}$ đỏ.', 'Giải phóng khí $\\text{NO}_2$ màu nâu đỏ.'],
  'Ion $\\text{SCN}^-$ thay thế phối tử nước trong $[\\text{Fe}(\\text{H}_2\\text{O})_6]^{3+}$ tạo phức chuyển điện tích $[\\text{Fe}(\\text{SCN})_n(\\text{H}_2\\text{O})_{6-n}]^{3-n}$ màu đỏ máu rất đậm, nhạy đến mức dùng nhận biết vết $\\text{Fe}^{3+}$ trong kiểm nghiệm dược phẩm.',
  ['$\\text{Fe}(\\text{OH})_3$ là kết tủa nâu đỏ khi gặp kiềm ($\\text{OH}^-$), không phải dung dịch màu đỏ máu trong suốt khi gặp $\\text{SCN}^-$.', 'Không có sự khử $\\text{Fe}^{3+}$ về kim loại sắt trong phép thử này.', 'Phân tử $\\text{SCN}^-$ không giải phóng khí $\\text{NO}_2$.']);
