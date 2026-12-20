import fs from 'node:fs';
import katex from 'katex';
import { HOA_VO_CO_CHAPTERS } from '../../lib/subjects.mjs';
import { validateBank } from '../../lib/quiz-core.mjs';
import { validInputFields } from '../../lib/question-fields.mjs';
import { items } from './lib.mjs';
import './ch123.mjs';
import './ch45.mjs';
import './ch67.mjs';
import './ch_more.mjs';
import { PROMPT_UPGRADES, EXPLANATION_UPGRADES, OPTION_EXP_UPGRADES } from './polish_legacy.mjs';

const path = new URL('../../data/hoa-vo-co-bank.json', import.meta.url);
const base = JSON.parse(fs.readFileSync(path, 'utf8')).filter((q) => q.sourceNumber <= 401);
const chapters = new Map(HOA_VO_CO_CHAPTERS.map((c) => [c.id, c]));

function classify(n) {
  const rules = [
    [1, 16, 'hvc-nguyen-tu'], [17, 25, 'hvc-lien-ket'], [26, 33, 'hvc-dai-cuong'], [34, 39, 'hvc-nguyen-tu'],
    [40, 55, 'hvc-dai-cuong'], [56, 59, 'hvc-phuc-chat'], [60, 77, 'hvc-lien-ket'], [78, 78, 'hvc-nguyen-tu'],
    [79, 101, 'hvc-lien-ket'], [102, 142, 'hvc-nguyen-tu'], [143, 172, 'hvc-phuc-chat'],
    [173, 173, 'hvc-lien-ket'], [174, 180, 'hvc-dung-dich-dien-hoa'], [181, 183, 'hvc-dong-hoc-cb'],
    [184, 187, 'hvc-lien-ket'], [188, 216, 'hvc-nhiet-dong'], [217, 220, 'hvc-dung-dich-dien-hoa'],
    [221, 224, 'hvc-nhiet-dong'], [225, 225, 'hvc-dung-dich-dien-hoa'], [226, 227, 'hvc-dong-hoc-cb'],
    [228, 228, 'hvc-nguyen-tu'], [229, 231, 'hvc-dung-dich-dien-hoa'], [232, 233, 'hvc-dong-hoc-cb'],
    [234, 263, 'hvc-lien-ket'], [264, 281, 'hvc-nhiet-dong'], [282, 299, 'hvc-lien-ket'],
    [300, 317, 'hvc-phuc-chat'], [318, 319, 'hvc-nguyen-tu'], [320, 320, 'hvc-dai-cuong'],
    [321, 331, 'hvc-dong-hoc-cb'], [332, 334, 'hvc-dung-dich-dien-hoa'], [335, 335, 'hvc-dong-hoc-cb'],
    [336, 341, 'hvc-nhiet-dong'], [342, 362, 'hvc-dong-hoc-cb'], [363, 378, 'hvc-dung-dich-dien-hoa'],
    [379, 385, 'hvc-dai-cuong'], [386, 401, 'hvc-dung-dich-dien-hoa'],
  ];
  const hit = rules.find(([a, b]) => n >= a && n <= b);
  if (!hit) throw new Error(`Unmapped ${n}`);
  return hit[2];
}

const rewrite = new Map(Object.entries({
  8: ['Chọn phát biểu sai:', 'Về hàm sóng ψ và mật độ xác suất, chọn phát biểu sai:'],
  17: ['Chọn đáp án sai:', 'Về lai hóa orbital và hình học phân tử, chọn đáp án sai:'],
  28: ['Chọn đáp án đúng:', 'Về biến đổi vật lý và biến đổi hóa học, chọn đáp án đúng:'],
  30: ['Chọn đáp án đúng:', 'Về các đơn vị đo lường và tiền tố, chọn đáp án đúng:'],
  60: ['Công thức Lewis phù hợp nhất của CO₂ là?', 'Công thức Lewis nào mô tả phù hợp nhất phân tử CO₂?'],
  61: ['Điện tích hình thức của N trong NH₄⁺ là?', 'Điện tích hình thức của nguyên tử N trong ion NH₄⁺ bằng bao nhiêu?'],
  63: ['Một liên kết đôi gồm?', 'Một liên kết đôi giữa hai nguyên tử gồm những loại liên kết nào?'],
  64: ['C₂H₄ có tổng số liên kết σ và π là?', 'Phân tử C₂H₄ có bao nhiêu liên kết σ và bao nhiêu liên kết π?'],
  65: ['Sau khi hình thành, liên kết phối trí?', 'Sau khi hình thành, liên kết phối trí (cho – nhận) có đặc điểm nào sau đây?'],
  66: ['C trung tâm trong CO₂ lai hóa?', 'Nguyên tử C trung tâm trong phân tử CO₂ ở trạng thái lai hóa nào?'],
  67: ['B trong BF₃ có lai hóa và hình học?', 'Nguyên tử B trong phân tử BF₃ có kiểu lai hóa và hình học phân tử nào?'],
  69: ['Hình học của BF₃ là?', 'Theo thuyết VSEPR, phân tử BF₃ có hình học nào?'],
  70: ['Hình học của H₂O là?', 'Theo thuyết VSEPR, phân tử H₂O có hình học nào?'],
  72: ['H₂ không phân cực vì?', 'Vì sao phân tử H₂ không phân cực?'],
  85: ['Tổng số electron hóa trị của NH₄⁺ là?', 'Tổng số electron hóa trị của ion NH₄⁺ là bao nhiêu?'],
  89: ['Quay quanh C-C đơn dễ hơn C=C vì?', 'Vì sao việc quay quanh liên kết đơn C–C dễ hơn quanh liên kết đôi C=C?'],
  90: ['C trong CH₄ lai hóa?', 'Nguyên tử C trong phân tử CH₄ ở trạng thái lai hóa nào?'],
  91: ['Trong C₂H₂, mỗi C sử dụng?', 'Trong phân tử C₂H₂, mỗi nguyên tử C sử dụng những orbital nào?'],
  92: ['P trong PCl₅ có kiểu lai hóa VB cổ điển?', 'Theo thuyết VB cổ điển, nguyên tử P trong PCl₅ ở trạng thái lai hóa nào?'],
  93: ['Hình học của CO₂ là?', 'Theo thuyết VSEPR, phân tử CO₂ có hình học nào?'],
  96: ['Liên kết nào phân cực lớn nhất?', 'Trong các liên kết sau, liên kết nào phân cực mạnh nhất?'],
  99: ['MO liên kết có năng lượng?', 'So với các AO ban đầu, orbital phân tử liên kết có mức năng lượng như thế nào?'],
  101: ['O₂ thuận từ vì?', 'Theo thuyết MO, vì sao phân tử O₂ thuận từ?'],
  105: ['Giá trị l=2 tương ứng phân lớp nào?', 'Giá trị số lượng tử phụ l = 2 tương ứng với phân lớp nào?'],
  106: ['Electron 4,2,-1,+1/2 thuộc?', 'Electron có bộ bốn số lượng tử (n, l, m, s) = (4, 2, −1, +1/2) thuộc phân lớp nào?'],
}));

const out = base.map((q) => {
  const ch = chapters.get(classify(q.sourceNumber));
  let rec = { ...q };
  const { id, sourceNumber, ...rest } = rec;
  rec = { id, sourceNumber, chapterId: ch.id, chapterName: ch.name, ...rest };
  const rw = rewrite.get(String(q.sourceNumber));
  if (rw && rec.prompt === rw[0]) rec.prompt = rw[1];
  if (PROMPT_UPGRADES[q.sourceNumber]) rec.prompt = PROMPT_UPGRADES[q.sourceNumber];
  if (EXPLANATION_UPGRADES[q.sourceNumber]) rec.explanation = EXPLANATION_UPGRADES[q.sourceNumber];
  if (rec.optionExplanations) {
    rec.optionExplanations = { ...rec.optionExplanations };
    for (const k of Object.keys(rec.optionExplanations)) {
      const upgrade = OPTION_EXP_UPGRADES[`${q.sourceNumber}.${k}`];
      if (upgrade) rec.optionExplanations[k] = upgrade;
    }
  }
  return rec;
});
const byNum = (n) => out.find((q) => q.sourceNumber === n);

{
  const q = byNum(75);
  const clean = (s) => s.replaceAll('\\*', '*');
  q.prompt = 'Dấu sao (*) trong ký hiệu σ* hoặc π* của orbital phân tử chỉ loại orbital nào?';
  q.options = q.options.map((o) => ({ ...o, text: clean(o.text) }));
  q.explanation = clean(q.explanation);
  if (q.optionExplanations) for (const k of Object.keys(q.optionExplanations)) q.optionExplanations[k] = clean(q.optionExplanations[k]);
}
{
  const q = byNum(11);
  q.options[1].text = 'Năng lượng ion hóa là năng lượng giải phóng khi các ion khí kết hợp tạo thành mạng tinh thể ion.';
  q.optionExplanations.B = 'Năng lượng giải phóng khi các ion khí tạo mạng tinh thể là năng lượng mạng lưới, không phải năng lượng ion hóa.';
}
function replace(n, prompt, optionTexts, correctKey, explanation, optionExplanations) {
  const q = byNum(n);
  q.prompt = prompt;
  q.options = optionTexts.map((text, i) => ({ key: 'ABCD'[i], text }));
  q.correctKey = correctKey;
  q.explanation = explanation;
  q.optionExplanations = optionExplanations;
}
replace(79, 'Theo thuyết VSEPR, phân tử SF₄ (dạng AX₄E₁) có dạng hình học và kiểu lai hóa của nguyên tử S nào sau đây?',
  ['Hình cái bập bênh (seesaw), S lai hóa sp³d', 'Tứ diện đều, S lai hóa sp³', 'Vuông phẳng, S lai hóa sp³d²', 'Tháp đáy vuông, S lai hóa sp³d²'], 'A',
  'SF₄ có 4 cặp liên kết và 1 cặp tự do nên có 5 miền electron, tương ứng lai hóa sp³d với khung lưỡng chóp tam giác. Cặp tự do chiếm vị trí xích đạo nên phân tử có dạng cái bập bênh.',
  { B: 'Tứ diện đều ứng với 4 miền electron như CH₄, không phù hợp với 5 miền electron của SF₄.', C: 'Dạng vuông phẳng ứng với AX₄E₂ như XeF₄ và cần 6 miền electron quanh nguyên tử trung tâm.', D: 'Tháp đáy vuông ứng với AX₅E₁ như BrF₅; S trong SF₄ chỉ có 5 miền electron.' });
replace(80, 'Theo thuyết MO, ion superoxide O₂⁻ có số electron độc thân, từ tính và bậc liên kết nào sau đây?',
  ['Có 1 electron độc thân, thuận từ, bậc liên kết 1,5', 'Có 1 electron độc thân, thuận từ, bậc liên kết 2,5', 'Không có electron độc thân, nghịch từ, bậc liên kết 1,5', 'Không có electron độc thân, nghịch từ, bậc liên kết 2'], 'A',
  'O₂⁻ có 13 electron hóa trị, nghĩa là có thêm một electron vào π*2p so với O₂ nên các MO π* chứa 3 electron, còn 1 electron độc thân và ion thuận từ. Bậc liên kết = (8 − 5)/2 = 1,5.',
  { B: 'Bậc liên kết 2,5 ứng với ion O₂⁺ (mất electron phản liên kết), không phải O₂⁻ (thêm electron phản liên kết).', C: 'Ion có số electron lẻ (13) luôn còn ít nhất một electron độc thân nên không thể nghịch từ.', D: 'Tổ hợp nghịch từ với bậc liên kết 2 không phù hợp với số electron lẻ của ion O₂⁻.' });
{
  const z = 8 - (2 * 0.85 + 5 * 0.35);
  const e = -13.6 * z * z / 4;
  replace(121, 'Theo quy tắc chắn Slater, năng lượng gần đúng của một electron 2p trong nguyên tử O (Z = 8; 1s²2s²2p⁴) là:',
    [`−${e.toFixed(1).slice(1).replace('.', ',')} eV`, '−35,9 eV', '−54,4 eV', '−108,8 eV'], 'A',
    `Với electron 2p của O: 5 electron còn lại trong nhóm 2s2p chắn 5 × 0,35 = 1,75 và 2 electron 1s chắn 2 × 0,85 = 1,70, tổng σ = 3,45. Z* = 8 − 3,45 = ${z.toFixed(2).replace('.', ',')}. E = −13,6 × Z*²/n² = −13,6 × ${z.toFixed(2).replace('.', ',')}²/4 ≈ ${e.toFixed(1).replace('.', ',')} eV.`,
    { B: 'Giá trị −35,9 eV ứng với electron 2s/2p của nguyên tử C (Z* = 3,25), không phải O có Z* lớn hơn.', C: 'Giá trị −54,4 eV là năng lượng của electron 1s trong ion He⁺, không liên quan đến electron 2p của O.', D: 'Giá trị −108,8 eV bằng −13,6 × 8 là phép tính sai khi dùng thẳng Z mà không xét hiệu ứng chắn.' });
}

let next = 402;
let counter = 0;
for (const it of items) {
  const ch = chapters.get(it.chapterId);
  const head = { id: `hoa-vo-co-${String(next).padStart(3, '0')}`, sourceNumber: next, chapterId: ch.id, chapterName: ch.name, prompt: it.prompt };
  next++;
  if (it.kind === 'form') {
    out.push({ ...head, options: [], correctKey: null, explanation: it.explanation, active: true, exclusionReason: null, inputFields: it.inputFields });
  } else {
    const correctPos = counter++ % 4;
    const [correct, ...wrong] = it.options;
    const texts = [...wrong]; texts.splice(correctPos, 0, correct);
    const optionExplanations = {};
    let wi = 0;
    texts.forEach((_, i) => { if (i !== correctPos) optionExplanations['ABCD'[i]] = it.wrong[wi++]; });
    out.push({ ...head, options: texts.map((text, i) => ({ key: 'ABCD'[i], text })), correctKey: 'ABCD'[correctPos], explanation: it.explanation, active: true, exclusionReason: null, optionExplanations });
  }
}

validateBank(out);
const seenPrompts = new Map();
for (const q of out) {
  if (q.inputFields && !validInputFields(q.inputFields)) throw new Error(`bad fields ${q.id}`);
  if (q.active) {
    if (q.explanation.length < 110) throw new Error(`short explanation ${q.id} (${q.explanation.length}): ${q.explanation}`);
    const norm = q.prompt.toLowerCase().replace(/[\p{P}\p{S}\s]+/gu, ' ').trim();
    if (seenPrompts.has(norm)) throw new Error(`duplicate prompt ${q.id} vs ${seenPrompts.get(norm)}: ${q.prompt}`);
    seenPrompts.set(norm, q.id);
    if (q.optionExplanations) {
      for (const [k, v] of Object.entries(q.optionExplanations)) {
        if (v.length < 28) throw new Error(`short optExp ${q.id}.${k} (${v.length}): ${v}`);
      }
    }
  }
  const allTexts = [q.prompt, q.explanation, ...(q.options || []).map((o) => o.text), ...Object.values(q.optionExplanations || {})];
  for (const t of allTexts) {
    if (/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(t)) throw new Error(`control char in ${q.id}: ${JSON.stringify(t)}`);
    if (t.includes('$$') || t.includes('`') || t.includes('\\xrightleftharpoons')) throw new Error(`bad markup in ${q.id}`);
    for (const [, formula] of t.matchAll(/\$([^$\n]+)\$/g)) {
      katex.renderToString(formula, { throwOnError: true, trust: false, strict: 'ignore' });
    }
  }
}
fs.writeFileSync(path, `${JSON.stringify(out, null, 2)}\n`);
const forms = out.filter((q) => q.inputFields).length;
console.log(`total ${out.length}, active ${out.filter((q) => q.active).length}, form ${forms}, choice ${out.length - forms}`);
const by = {};
for (const q of out) { by[q.chapterId] = by[q.chapterId] || { all: 0, form: 0 }; by[q.chapterId].all++; if (q.inputFields) by[q.chapterId].form++; }
console.log(by);
