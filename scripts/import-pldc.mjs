import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

export const root = fileURLToPath(new URL('../', import.meta.url));
export const pldcSourceDir = process.env.PLDC_SOURCE_DIR || 'F:\\repo\\uni\\plqc';
export const pldcSources = [
  path.join(pldcSourceDir, 'de-cuong-phap-luat-dai-cuong.md'),
  path.join(pldcSourceDir, 'ngan-hang-cau-hoi-phap-luat-dai-cuong.md'),
];
export const pldcOutputPath = path.join(root, 'data/pldc-bank.json');

export const PLDC_EXCLUDED_IDS = new Set([
  'pldc-005', // Lỗi OCR cắt chữ […] ở phương án A, D và sai chính tả "từ bình"
  'pldc-006', // Đề bài bị popup che mất nội dung
  'pldc-059', // Thiếu phương án D ("Tất cả đều đúng")
  'pldc-126', // Phương án B bị cắt cụt ("Quan hệ giữa người lao động")
  'pldc-136', // Luật cũ (9-10 ngày lễ); BLLĐ 2019 là 11 ngày, không có trong A-D
  'pldc-162', // Hỏng đề: phương án B-D bị ghép nhầm từ câu khác
  'pldc-166', // Trùng lặp nội dung với pldc-128
  'pldc-238', // Lỗi biên soạn: A-C đều là hình thức pháp luật nhưng đáp án gốc ghi D
  'pldc-246', // Trùng lặp phương án C và D giống hệt nhau
  'pldc-302', // Luật cũ (BLLĐ 1994); BLLĐ 2019 thống nhất 22h-6h trên toàn quốc
  'pldc-307', // Luật cũ (10 ngày lễ); BLLĐ 2019 là 11 ngày, không có trong A-D
  'pldc-323', // Luật cũ (BLDS 2005); phương án B ghi sai ngày hiệu lực BLDS 2015
]);

export const PLDC_ANSWER_OVERRIDES = {
  'pldc-007': {
    correctKey: 'D',
    explanation: 'Cả 3 phương án A, B, C đều là nguyên tắc tổ chức và hoạt động cơ bản của bộ máy nhà nước CHXHCN Việt Nam (Hiến pháp 2013; Giáo trình PLĐC).',
  },
  'pldc-041': {
    correctKey: 'C',
    explanation: 'Theo học thuyết Mác – Lênin, nguyên nhân cốt lõi trực tiếp làm xuất hiện nhà nước là mâu thuẫn giai cấp không thể điều hòa được nên cần một tổ chức quyền lực để dập tắt xung đột giai cấp.',
  },
  'pldc-048': {
    correctKey: 'C',
    explanation: 'Theo khoản 1 Điều 73 Hiến pháp 2013, Ủy ban thường vụ Quốc hội là cơ quan thường trực của Quốc hội.',
  },
  'pldc-061': {
    correctKey: 'D',
    explanation: 'Một quan hệ xã hội trở thành quan hệ pháp luật khi có quy phạm pháp luật điều chỉnh (A) và có sự kiện pháp lý xảy ra (B).',
  },
  'pldc-062': {
    correctKey: 'D',
    explanation: 'Giới hạn xử sự do pháp luật quy định thể hiện qua cả 3 cách thức: cho phép, cấm đoán và bắt buộc.',
  },
  'pldc-082': {
    correctKey: 'D',
    explanation: 'Khẳng định sai là D: không phải mọi vi phạm pháp luật đều bị áp dụng trách nhiệm pháp lý (có trường hợp hết thời hiệu truy cứu, được miễn trách nhiệm pháp lý hoặc đại xá).',
  },
  'pldc-096': {
    correctKey: 'C',
    explanation: 'Thực hiện những gì pháp luật cho phép (quyền chủ thể) là Sử dụng pháp luật; còn Thi hành pháp luật là chủ động thực hiện nghĩa vụ bắt buộc.',
  },
  'pldc-122': {
    correctKey: 'B',
    explanation: 'Theo khoản 1 Điều 162 BLLĐ 2019 (trước đây là Điều 180 BLLĐ 2012), hợp đồng lao động đối với người giúp việc gia đình bắt buộc phải giao kết bằng văn bản.',
  },
  'pldc-132': {
    correctKey: 'D',
    explanation: 'Theo khoản 1 Điều 45 Luật An toàn, vệ sinh lao động 2015, tai nạn lao động gồm cả tai nạn khi thực hiện công việc theo yêu cầu của NSDLĐ và tai nạn trên tuyến đường đi và về hợp lý giữa nơi ở và nơi làm việc.',
  },
  'pldc-144': {
    correctKey: 'C',
    explanation: 'Ba phương pháp điều chỉnh đặc trưng của ngành Luật Lao động là thỏa thuận, mệnh lệnh và có sự tham gia của tổ chức công đoàn.',
  },
  'pldc-159': {
    correctKey: 'B',
    explanation: 'Sai. Theo Điều 613 BLDS 2015, người thừa kế theo di chúc không chỉ là cá nhân mà còn có thể là tổ chức/pháp nhân tồn tại vào thời điểm mở thừa kế.',
  },
  'pldc-161': {
    correctKey: 'B',
    explanation: 'Diện thừa kế theo pháp luật gồm quan hệ hôn nhân, huyết thống và nuôi dưỡng (hiện quy định tại Điều 651 BLDS 2015, trước đây là Điều 676 BLDS 2005), không chỉ giới hạn ở quan hệ huyết thống.',
  },
  'pldc-165': {
    correctKey: 'D',
    explanation: 'Cả hành vi ngược đãi/sỉ nhục NLĐ (Điều 8 BLLĐ 2019) và thỏa thuận cấm lao động nữ sinh con (Điều 137 BLLĐ 2019) đều trái quy định pháp luật.',
  },
  'pldc-181': {
    correctKey: 'B',
    explanation: 'Theo chủ nghĩa Mác – Lênin, Nhà nước là hiện tượng xã hội mang tính lịch sử (chỉ xuất hiện khi có tư hữu, phân hóa giai cấp và sẽ tiêu vong), không tồn tại cùng toàn bộ lịch sử xã hội loài người.',
  },
  'pldc-182': {
    correctKey: 'B',
    explanation: 'Dân cư trong xã hội cộng sản nguyên thủy được phân bố theo quan hệ huyết thống (thị tộc, bào tộc, bộ lạc).',
  },
  'pldc-192': {
    correctKey: 'C',
    explanation: 'Khẳng định sai là C: Nhà nước không tồn tại cùng lịch sử xã hội loài người vì trong chế độ cộng sản nguyên thủy chưa có Nhà nước.',
  },
  'pldc-194': {
    correctKey: 'B',
    explanation: 'Bản chất giai cấp của Nhà nước thể hiện ở việc Nhà nước là bộ máy trấn áp đặc biệt của giai cấp này đối với giai cấp khác.',
  },
  'pldc-198': {
    correctKey: 'C',
    explanation: 'Một trong các đặc trưng cơ bản của Nhà nước là có lãnh thổ và phân chia dân cư thành các đơn vị hành chính lãnh thổ (Nhà nước ban hành pháp luật, không phải nội quy/điều lệ).',
  },
  'pldc-209': {
    correctKey: 'D',
    explanation: 'Hình thức chính thể phổ biến nhất trên thế giới hiện nay là Cộng hòa dân chủ (bao hàm cộng hòa đại nghị, cộng hòa tổng thống, cộng hòa hỗn hợp...).',
  },
  'pldc-219': {
    correctKey: 'D',
    explanation: 'Các quan hệ cộng đồng trong xã hội nguyên thủy được điều chỉnh bởi hệ thống quy phạm xã hội (tập quán, đạo đức, tín điều tôn giáo).',
  },
  'pldc-221': {
    correctKey: 'D',
    explanation: 'Pháp luật là sản phẩm của Nhà nước, do Nhà nước ban hành hoặc thừa nhận và bảo đảm thực hiện.',
  },
  'pldc-259': {
    correctKey: 'B',
    explanation: 'Trách nhiệm pháp lý áp dụng cho cả cá nhân và tổ chức; việc truy cứu trách nhiệm pháp lý phải tiến hành trên cơ sở quy định của pháp luật.',
  },
  'pldc-260': {
    correctKey: 'C',
    explanation: 'Thời hiệu truy cứu trách nhiệm pháp lý nhìn chung được tính từ thời điểm hành vi vi phạm pháp luật được thực hiện (Điều 27 BLHS 2015).',
  },
  'pldc-269': {
    correctKey: 'A',
    explanation: 'Việt Nam đến nay đã có 5 bản Hiến pháp: 1946, 1959, 1980, 1992 và 2013.',
  },
  'pldc-270': {
    correctKey: 'D',
    explanation: 'Hiến pháp đang có hiệu lực hiện hành của Việt Nam là Hiến pháp năm 2013 (hiệu lực từ 01/01/2014).',
  },
  'pldc-272': {
    correctKey: 'D',
    explanation: 'Hiến pháp 1992 được thay thế bằng Hiến pháp năm 2013 (năm 2001 chỉ sửa đổi, bổ sung một số điều).',
  },
  'pldc-277': {
    correctKey: 'C',
    explanation: 'Theo Điều 94 Hiến pháp 2013, Chính phủ là cơ quan hành chính nhà nước cao nhất, thực hiện quyền hành pháp, là cơ quan chấp hành của Quốc hội.',
  },
  'pldc-283': {
    correctKey: 'A',
    explanation: 'Đảng lãnh đạo cơ quan hành chính nhà nước bằng phương pháp thuyết phục (đường lối, chủ trương, nêu gương), không dùng cưỡng chế nhà nước.',
  },
  'pldc-298': {
    correctKey: 'A',
    explanation: 'Theo Điều 20 BLLĐ 2019 (hiệu lực từ 01/01/2021), hợp đồng lao động chỉ còn 2 loại: không xác định thời hạn và xác định thời hạn (đã bỏ loại mùa vụ).',
  },
  'pldc-300': {
    correctKey: 'B',
    explanation: 'Theo Điều 14 BLLĐ 2019, hợp đồng lao động có 2 hình thức giao kết: bằng văn bản (gồm thông điệp dữ liệu điện tử) và bằng lời nói (với HĐLĐ dưới 1 tháng).',
  },
  'pldc-303': {
    correctKey: 'A',
    explanation: 'Theo khoản 2 Điều 4 Luật BHXH 2024 (hiệu lực từ 01/7/2025), BHXH tự nguyện gồm 3 chế độ: trợ cấp thai sản, hưu trí và tử tuất (trước đó Luật BHXH 2014 có 2 chế độ).',
  },
  'pldc-305': {
    correctKey: 'B',
    explanation: 'Hợp đồng lao động là chế định cơ bản thuộc ngành Luật Lao động (Bộ luật Lao động), không phải Luật Thương mại.',
  },
  'pldc-319': {
    correctKey: 'B',
    explanation: 'Theo Điều 180–181 BLDS 2015, người chiếm hữu không biết nhưng thuộc trường hợp phải biết mình không có quyền vẫn là chiếm hữu không ngay tình, nên có thể là ngay tình hoặc không ngay tình.',
  },
  'pldc-321': {
    correctKey: 'A',
    explanation: 'Theo Điều 195 BLDS 2015, người không phải là chủ sở hữu vẫn có quyền định đoạt tài sản theo ủy quyền của chủ sở hữu.',
  },
  'pldc-326': {
    correctKey: 'D',
    explanation: 'Theo Điều 3 BLDS 2015, nguyên tắc giao kết hợp đồng dân sự gồm cả tự do không trái pháp luật/đạo đức xã hội (A) và tự nguyện, bình đẳng (B).',
  },
};

export function parsePldcMarkdown(markdown) {
  const lines = markdown.split(/\r?\n/);
  const parsed = [];
  let section = '';
  let current = null;

  const flush = () => {
    if (current) {
      parsed.push(current);
      current = null;
    }
  };

  for (const line of lines) {
    if (/^##\s+/.test(line)) {
      flush();
      section = line.replace(/^##\s+/, '').trim();
      continue;
    }
    const questionMatch = line.match(/^\*\*(\d+)\.\*\*\s*(.*)$/);
    if (questionMatch) {
      flush();
      current = {
        sourceNumber: Number(questionMatch[1]),
        section,
        prompt: questionMatch[2].trim(),
        options: [],
        notes: [],
      };
      continue;
    }
    if (!current) continue;
    if (line.trim() === '---') {
      flush();
      continue;
    }
    const optionMatch = line.match(/^([a-eA-E])[.)]\s+(.+)$/);
    if (optionMatch) {
      const key = optionMatch[1].toUpperCase();
      const raw = optionMatch[2].trim();
      const isCorrect = /\[ĐÚNG\]\s*$/i.test(raw);
      const text = raw.replace(/\s*\[ĐÚNG\]\s*$/i, '').trim();
      current.options.push({ key, text, isCorrect });
      continue;
    }
    if (line.startsWith('>')) {
      const note = line.replace(/^>\s*/, '').replace(/^\*+|\*+$/g, '').trim();
      if (note) current.notes.push(note);
    }
  }
  flush();
  return parsed;
}

function isValidParsedQuestion(question) {
  if (!question.prompt || !Number.isInteger(question.sourceNumber) || question.sourceNumber < 1) return false;
  const count = question.options.length;
  if (count < 2 || count > 5) return false;
  const expectedKeys = 'ABCDE'.slice(0, count);
  if (question.options.map((option) => option.key).join('') !== expectedKeys) return false;
  if (question.options.some((option) => !option.text)) return false;
  return question.options.filter((option) => option.isCorrect).length === 1;
}

export function buildPldcBank(markdownList) {
  const normalizePrompt = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const seen = new Set();
  const bank = [];
  let rawIndex = 0;

  for (const markdown of markdownList) {
    for (const item of parsePldcMarkdown(markdown)) {
      if (!isValidParsedQuestion(item)) continue;
      const key = normalizePrompt(item.prompt);
      if (seen.has(key)) continue;
      seen.add(key);

      rawIndex += 1;
      const id = `pldc-${String(rawIndex).padStart(3, '0')}`;
      if (PLDC_EXCLUDED_IDS.has(id)) continue;

      const override = PLDC_ANSWER_OVERRIDES[id];
      const defaultCorrect = item.options.find((option) => option.isCorrect);
      const correctKey = override ? override.correctKey : defaultCorrect.key;
      if (!item.options.some((option) => option.key === correctKey)) {
        throw new Error(`Override đáp án không hợp lệ cho ${id}: ${correctKey}`);
      }

      const explanation = override
        ? override.explanation
        : item.notes.length > 0
          ? `${item.notes.join(' ')}${item.section ? ` (${item.section})` : ''}`
          : `${item.section ? `${item.section}. ` : ''}Đáp án đúng: ${defaultCorrect.key}. ${defaultCorrect.text}`;

      bank.push({
        id,
        sourceNumber: item.sourceNumber,
        prompt: item.prompt,
        options: item.options.map(({ key: optionKey, text }) => ({ key: optionKey, text })),
        correctKey,
        explanation,
        active: true,
        exclusionReason: null,
      });
    }
  }
  return bank;
}

async function main() {
  const markdownList = await Promise.all(pldcSources.map((sourcePath) => readFile(sourcePath, 'utf8')));
  const bank = buildPldcBank(markdownList);
  if (bank.length < 30) throw new Error('Ngân hàng Pháp luật đại cương phải có ít nhất 30 câu hợp lệ.');
  if (!process.argv.includes('--check')) {
    await mkdir(path.dirname(pldcOutputPath), { recursive: true });
    await writeFile(pldcOutputPath, `${JSON.stringify(bank, null, 2)}\n`, 'utf8');
  }
  console.log(`Pháp luật đại cương: ${bank.length} câu hợp lệ (đã lọc trùng, gỡ câu lỗi OCR/hỏng đề và chuẩn hóa đáp án).`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
