import { loadEnvFile } from 'node:process';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { supabaseRequest, loadBank } from '../../lib/supabase.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const chapterNames = {
  'chuong-4': 'Quan hệ pháp luật',
  'chuong-5': 'Vi phạm pháp luật và trách nhiệm pháp lý',
  'chuong-6': 'Các ngành luật trong hệ thống pháp luật Việt Nam',
};

const additions = [];
function add(number, chapterId, prompt, options, correctIndex, explanation, wrongExplanations) {
  const keys = ['A', 'B', 'C', 'D'];
  const optionExplanations = {};
  let wrongIndex = 0;
  options.forEach((_, index) => {
    if (index !== correctIndex) optionExplanations[keys[index]] = wrongExplanations[wrongIndex++];
  });
  additions.push({
    id: `pldc-chat-${String(number).padStart(3, '0')}`,
    subject: 'pldc',
    chapterId,
    chapterName: chapterNames[chapterId],
    sourceNumber: number,
    prompt,
    options: options.map((text, index) => ({ key: keys[index], text })),
    optionExplanations,
    correctKey: keys[correctIndex],
    explanation,
    active: true,
    exclusionReason: null,
    kind: 'coverage',
  });
}

// === Chương 4: 5 câu (321..325) ===
add(321, 'chuong-4', 'Khẳng định nào mô tả đầy đủ nhất về khái niệm quan hệ pháp luật?', [
  'Là quan hệ xã hội được quy phạm pháp luật điều chỉnh, trong đó quyền và nghĩa vụ của các bên được Nhà nước bảo đảm thực hiện.',
  'Là mọi quan hệ giao tiếp giữa hai cá nhân trong đời sống gia đình và cộng đồng dân cư hằng ngày.',
  'Là quan hệ chỉ hình thành khi một bên nộp đơn khởi kiện và được Tòa án có thẩm quyền thụ lý.',
  'Là quan hệ được duy trì bằng chuẩn mực đạo đức và phong tục truyền thống của địa phương.',
], 0,
  'Quan hệ pháp luật hình thành khi quy phạm pháp luật điều chỉnh một quan hệ xã hội cụ thể gắn với sự kiện pháp lý, qua đó làm phát sinh quyền chủ thể và nghĩa vụ pháp lý được Nhà nước bảo đảm thi hành.',
  [
    'Nhiều quan hệ giao tiếp gia đình hoặc bạn bè chỉ chịu sự điều chỉnh của tình cảm, đạo đức khi không có quy phạm pháp luật tác động.',
    'Phần lớn quan hệ pháp luật như mua bán, kết hôn hay lao động phát sinh bình thường từ hợp đồng hoặc đăng ký hợp pháp mà không cần tranh chấp ra Tòa án.',
    'Quan hệ đạo đức hoặc phong tục chưa được Nhà nước thừa nhận thành quy phạm pháp luật thì không tạo ra quyền và nghĩa vụ pháp lý bắt buộc.',
  ]);

add(322, 'chuong-4', 'Đặc điểm nào sau đây KHÔNG phải là đặc điểm cơ bản của quan hệ pháp luật?', [
  'Có tính ý chí của Nhà nước và các chủ thể tham gia.',
  'Các bên chủ thể và quyền, nghĩa vụ pháp lý được xác định cụ thể.',
  'Nội dung quan hệ thể hiện thành quyền chủ thể và nghĩa vụ pháp lý tương ứng.',
  'Luôn chỉ phát sinh sau khi có một bản án đã có hiệu lực pháp luật của Tòa án.',
], 3,
  'Quan hệ pháp luật mang tính ý chí, tính cụ thể và có nội dung là quyền, nghĩa vụ pháp lý; phần lớn quan hệ pháp luật phát sinh từ hợp đồng, hành vi hành chính hoặc sự biến chứ không đòi hỏi phải có bản án.',
  [
    'Tính ý chí thể hiện ở ý chí của Nhà nước thông qua quy phạm pháp luật và ý chí tự nguyện của các bên khi tham gia giao dịch.',
    'Mỗi quan hệ pháp luật đều gắn với những cá nhân, tổ chức cụ thể cùng phạm vi quyền và nghĩa vụ xác định.',
    'Quyền chủ thể và nghĩa vụ pháp lý là hai mặt thống nhất tạo nên nội dung của quan hệ pháp luật.',
  ]);

add(323, 'chuong-4', 'Trong cấu trúc quan hệ pháp luật, "khách thể của quan hệ pháp luật" dùng để chỉ yếu tố nào?', [
  'Các cơ quan nhà nước thực hiện thủ tục đăng ký hoặc cấp phép.',
  'Lợi ích vật chất, tinh thần hoặc đối tượng mà các chủ thể hướng tới khi tham gia quan hệ.',
  'Các cá nhân, tổ chức trực tiếp ký kết và thực hiện hợp đồng.',
  'Văn bản hợp đồng hoặc giấy chứng nhận ghi nhận sự kiện pháp lý.',
], 1,
  'Khách thể là cái mà các chủ thể mong muốn đạt được nhằm thỏa mãn nhu cầu khi xác lập quan hệ pháp luật (như quyền sở hữu tài sản, dịch vụ vận chuyển, giá trị danh dự hoặc trật tự quản lý).',
  [
    'Cơ quan cấp phép là chủ thể mang quyền lực công tham gia quan hệ hành chính chứ không phải khách thể.',
    'Cá nhân hoặc tổ chức ký kết hợp đồng giữ vai trò là chủ thể tham gia quan hệ pháp luật.',
    'Hợp đồng hay giấy chứng nhận là hình thức ghi nhận giao dịch hoặc sự kiện pháp lý, không phải lợi ích khách thể hướng tới.',
  ]);

add(324, 'chuong-4', 'Căn cứ vào hậu quả pháp lý mà sự kiện pháp lý gây ra đối với một quan hệ pháp luật cụ thể, sự kiện pháp lý được chia thành những loại nào?', [
  'Sự kiện làm phát sinh, sự kiện làm thay đổi và sự kiện làm chấm dứt quan hệ pháp luật.',
  'Sự kiện hợp pháp, sự kiện bất hợp pháp và sự kiện không có lỗi.',
  'Sự kiện xảy ra ở trung ương, sự kiện xảy ra ở địa phương và sự kiện ở nước ngoài.',
  'Sự kiện thuộc luật công, sự kiện thuộc luật tư và sự kiện thuộc luật tố tụng.',
], 0,
  'Theo phân loại dựa trên hậu quả pháp lý, sự kiện pháp lý gồm ba nhóm: làm phát sinh quan hệ (như ký hợp đồng lao động), làm thay đổi quan hệ (ký phụ lục điều chỉnh lương) và làm chấm dứt quan hệ (hết hạn hợp đồng hoặc cá nhân chết).',
  [
    'Hợp pháp hay bất hợp pháp là cách phân loại riêng đối với hành vi pháp lý, không phải phân loại theo hậu quả đối với quan hệ pháp luật.',
    'Địa bàn trung ương hay địa phương không phải tiêu chí học thuật dùng để phân loại sự kiện pháp lý.',
    'Luật công hay luật tư là cách phân chia các ngành luật trong hệ thống pháp luật chứ không phải phân loại sự kiện pháp lý.',
  ]);

add(325, 'chuong-4', 'Nhóm cá nhân nào sau đây có thể trở thành chủ thể của quan hệ pháp luật tại Việt Nam trong phạm vi pháp luật quy định?', [
  'Chỉ những người mang quốc tịch Việt Nam và đã đủ 18 tuổi.',
  'Chỉ công dân Việt Nam đang cư trú thường xuyên tại trong nước.',
  'Công dân Việt Nam, người nước ngoài và người không quốc tịch tùy thuộc từng quan hệ pháp luật.',
  'Chỉ người nước ngoài có giấy phép đầu tư kinh doanh dài hạn.',
], 2,
  'Theo lý luận chung và pháp luật Việt Nam, cá nhân là chủ thể quan hệ pháp luật gồm công dân Việt Nam, người nước ngoài và người không quốc tịch; phạm vi quyền và nghĩa vụ cụ thể (như quyền bầu cử hay giao dịch dân sự) tùy thuộc quy định từng ngành luật.',
  [
    'Người chưa đủ 18 tuổi vẫn có năng lực pháp luật từ khi sinh ra và có thể tham gia nhiều quan hệ pháp luật thông qua đại diện hoặc trong phạm vi lứa tuổi.',
    'Công dân Việt Nam ở nước ngoài cũng như người nước ngoài tại Việt Nam vẫn tham gia nhiều quan hệ pháp luật theo luật định.',
    'Công dân Việt Nam là nhóm chủ thể đông đảo và chủ yếu nhất trong hầu hết các quan hệ pháp luật tại Việt Nam.',
  ]);

// === Chương 5: 5 câu (326..330) ===
add(326, 'chuong-5', 'Một hành vi chỉ được xác định là vi phạm pháp luật khi hội tụ đầy đủ các dấu hiệu nào?', [
  'Là hành vi bị dư luận xã hội phê phán gay gắt nhưng chưa có quy phạm pháp luật điều chỉnh.',
  'Là hành vi gây thiệt hại tài sản trên thực tế bất kể người thực hiện có lỗi hay không.',
  'Là hành vi trái với chuẩn mực đạo đức truyền thống nhưng phù hợp quy định pháp luật hiện hành.',
  'Là hành vi xác định của con người, trái pháp luật, có lỗi, do chủ thể có năng lực trách nhiệm pháp lý thực hiện.',
], 3,
  'Vi phạm pháp luật phải thỏa mãn đồng thời bốn dấu hiệu pháp lý bắt buộc: hành vi xác định của con người, tính trái pháp luật, tính có lỗi và năng lực trách nhiệm pháp lý của chủ thể thực hiện.',
  [
    'Hành vi bị dư luận phê phán nhưng chưa bị pháp luật cấm hoặc điều chỉnh không phải là vi phạm pháp luật.',
    'Thiếu yếu tố lỗi (như sự kiện bất ngờ, bất khả kháng hoặc người mất khả năng nhận thức) thì không kết luận là vi phạm pháp luật.',
    'Chuẩn mực đạo đức và pháp luật có phạm vi khác nhau; hành vi không trái quy phạm pháp luật không bị coi là vi phạm pháp luật.',
  ]);

add(327, 'chuong-5', 'Thời gian, địa điểm, công cụ và phương tiện thực hiện hành vi trái pháp luật thuộc yếu tố nào trong cấu thành vi phạm pháp luật?', [
  'Khách thể của vi phạm pháp luật.',
  'Mặt khách quan của vi phạm pháp luật.',
  'Mặt chủ quan của vi phạm pháp luật.',
  'Chủ thể của vi phạm pháp luật.',
], 1,
  'Mặt khách quan bao gồm toàn bộ những biểu hiện bên ngoài của vi phạm pháp luật: hành vi trái pháp luật, hậu quả thiệt hại, quan hệ nhân quả cùng thời gian, địa điểm, công cụ và phương tiện thực hiện.',
  [
    'Khách thể là quan hệ xã hội được pháp luật bảo vệ bị hành vi vi phạm xâm hại, không phải công cụ hay địa điểm.',
    'Mặt chủ quan chỉ phản ánh trạng thái tâm lý bên trong gồm lỗi, động cơ và mục đích của người vi phạm.',
    'Chủ thể là cá nhân hoặc tổ chức có năng lực trách nhiệm pháp lý đã thực hiện hành vi.',
  ]);

add(328, 'chuong-5', 'Điểm khác biệt mấu chốt để phân biệt "lỗi vô ý do cẩu thả" với "sự kiện bất ngờ" theo Bộ luật Hình sự là gì?', [
  'Người vô ý do cẩu thả tuy không thấy trước hậu quả nhưng pháp luật buộc phải thấy trước và có thể thấy trước; người gặp sự kiện bất ngờ không thể thấy trước và không buộc phải thấy trước.',
  'Người vô ý do cẩu thả luôn mong muốn hậu quả xảy ra; người gặp sự kiện bất ngờ chỉ để mặc hậu quả.',
  'Sự kiện bất ngờ chỉ áp dụng cho tổ chức kinh doanh; lỗi vô ý do cẩu thả chỉ áp dụng cho công chức.',
  'Lỗi vô ý do cẩu thả không bao giờ gây ra thiệt hại; sự kiện bất ngờ luôn làm phát sinh trách nhiệm hình sự.',
], 0,
  'Theo Điều 11 và Điều 20 Bộ luật Hình sự năm 2015, cả hai trường hợp chủ thể đều không thấy trước khả năng gây hậu quả nguy hại, nhưng lỗi vô ý do cẩu thả vẫn bị truy cứu vì đáng lẽ phải thấy và có thể thấy, còn sự kiện bất ngờ thì được loại trừ lỗi.',
  [
    'Thái độ mong muốn hậu quả là cố ý trực tiếp, còn để mặc hậu quả là cố ý gián tiếp — không phải đặc điểm của vô ý cẩu thả hay sự kiện bất ngờ.',
    'Cả hai khái niệm đều áp dụng để đánh giá lỗi của cá nhân trong đời sống xã hội chứ không phân chia theo tổ chức hay công chức.',
    'Ngược lại, cả hai đều có hậu quả nguy hại xảy ra trên thực tế, nhưng chỉ người có lỗi vô ý do cẩu thả mới phải chịu trách nhiệm pháp lý.',
  ]);

add(329, 'chuong-5', 'Đặc điểm nào sau đây phản ánh đúng bản chất của trách nhiệm pháp lý?', [
  'Là cảm xúc bức xúc của người bị thiệt hại trước khi cơ quan chức năng vào cuộc.',
  'Chỉ phát sinh khi thiệt hại quy đổi được thành một khoản tiền cụ thể.',
  'Là hậu quả bất lợi do pháp luật quy định, được chủ thể có thẩm quyền áp dụng theo căn cứ và trình tự luật định.',
  'Do từng tập thể dân cư tự thỏa thuận đặt ra chế tài ngoài quy định của pháp luật.',
], 2,
  'Trách nhiệm pháp lý luôn gắn với cơ sở là vi phạm pháp luật, mang tính cưỡng chế nhà nước hoặc chế tài được pháp luật thừa nhận và chỉ do chủ thể có thẩm quyền áp dụng theo đúng trình tự, thủ tục luật định.',
  [
    'Cảm xúc chủ quan của người bị hại không phải là biện pháp chế tài hay trách nhiệm pháp lý chính thức.',
    'Nhiều vi phạm hành chính hoặc kỷ luật vẫn bị xử lý trách nhiệm pháp lý dù chưa gây ra thiệt hại vật chất bằng tiền.',
    'Các hình thức trách nhiệm pháp lý phải do pháp luật quy định rõ ràng chứ không thể tự ý đặt ra ngoài khuôn khổ luật định.',
  ]);

add(330, 'chuong-5', 'Khi so sánh trách nhiệm kỷ luật với trách nhiệm hành chính, điểm khác biệt cơ bản về thẩm quyền áp dụng là gì?', [
  'Trách nhiệm kỷ luật chỉ do Tòa án tuyên bằng bản án; trách nhiệm hành chính chỉ do doanh nghiệp áp dụng.',
  'Trách nhiệm kỷ luật do người đứng đầu cơ quan, đơn vị hoặc người sử dụng lao động áp dụng trong quan hệ nội bộ; trách nhiệm hành chính do cơ quan, người có thẩm quyền quản lý nhà nước áp dụng.',
  'Trách nhiệm kỷ luật chỉ áp dụng cho tội phạm hình sự; trách nhiệm hành chính chỉ áp dụng cho hợp đồng dân sự.',
  'Cả hai loại trách nhiệm đều chỉ có duy nhất một hình thức xử lý là phạt tiền nộp ngân sách.',
], 1,
  'Trách nhiệm kỷ luật phát sinh trên cơ sở vi phạm nội quy, quy chế công vụ hoặc lao động trong tổ chức nên thuộc thẩm quyền thủ trưởng đơn vị hoặc người sử dụng lao động; trách nhiệm hành chính bảo vệ trật tự quản lý công cộng do cơ quan nhà nước có thẩm quyền xử phạt.',
  [
    'Tòa án là cơ quan xét xử các vụ án hình sự, dân sự, hành chính; kỷ luật nội bộ thuộc thẩm quyền thủ trưởng cơ quan hoặc người sử dụng lao động.',
    'Tội phạm thuộc trách nhiệm hình sự và vi phạm hợp đồng thuộc trách nhiệm dân sự, không trùng với kỷ luật hay xử phạt hành chính.',
    'Kỷ luật gồm khiển trách, cảnh cáo, hạ bậc lương, buộc thôi việc hoặc sa thải chứ không phạt tiền nộp ngân sách nhà nước.',
  ]);

// === Chương 6: 20 câu (331..350, gồm 6 câu phòng chống tham nhũng 345..350) ===
add(331, 'chuong-6', 'Những đặc điểm cơ bản nào đặc trưng cho hệ thống pháp luật trong lý luận nhà nước và pháp luật?', [
  'Tính khách quan, tính thống nhất, tính đồng bộ và tính ổn định tương đối.',
  'Chỉ tồn tại rải rác trong các bản án cá biệt của Tòa án địa phương.',
  'Hoàn toàn tách rời khỏi điều kiện phát triển kinh tế – xã hội của quốc gia.',
  'Mang tính bất biến tuyệt đối, không bao giờ được sửa đổi hoặc bổ sung.',
], 0,
  'Hệ thống pháp luật phản ánh cấu trúc khách quan của các quan hệ xã hội, đòi hỏi sự thống nhất nội tại giữa các ngành luật, sự đồng bộ trong điều chỉnh và tính ổn định tương đối để tạo an toàn pháp lý.',
  [
    'Bản án cá biệt chỉ giải quyết vụ việc cụ thể chứ không cấu thành toàn bộ hệ thống quy phạm pháp luật quốc gia.',
    'Pháp luật luôn chịu sự quy định của cơ sở kinh tế – xã hội và phục vụ định hướng phát triển đất nước.',
    'Pháp luật luôn được sửa đổi, bổ sung và hoàn thiện để theo kịp những biến đổi của đời sống xã hội.',
  ]);

add(332, 'chuong-6', 'Thứ tự cấu trúc từ cấp độ nhỏ nhất đến lớn nhất của hệ thống pháp luật Việt Nam là gì?', [
  'Ngành luật – quy phạm pháp luật – chế định pháp luật – hệ thống pháp luật.',
  'Hệ thống pháp luật – ngành luật – chế định pháp luật – quy phạm pháp luật.',
  'Quy phạm pháp luật – chế định pháp luật – ngành luật – hệ thống pháp luật.',
  'Chế định pháp luật – quy phạm pháp luật – hệ thống pháp luật – ngành luật.',
], 2,
  'Quy phạm pháp luật là tế bào cơ bản nhất; tập hợp các quy phạm điều chỉnh nhóm quan hệ cùng loại tạo thành chế định pháp luật; các chế định hợp thành ngành luật và toàn bộ các ngành luật tạo thành hệ thống pháp luật.',
  [
    'Ngành luật là đơn vị lớn hơn gồm nhiều chế định và nhiều quy phạm pháp luật hợp thành, không thể đứng ở vị trí nhỏ nhất.',
    'Thứ tự này đi theo chiều từ lớn đến nhỏ, ngược với yêu cầu sắp xếp từ nhỏ nhất đến lớn nhất.',
    'Chế định pháp luật được cấu tạo từ nhiều quy phạm pháp luật nên không thể nhỏ hơn quy phạm pháp luật.',
  ]);

add(333, 'chuong-6', 'Đối tượng điều chỉnh chủ yếu của ngành Luật Hành chính Việt Nam là nhóm quan hệ xã hội nào?', [
  'Các quan hệ tài sản và nhân thân giữa các thương nhân kinh doanh bình đẳng.',
  'Các quan hệ xã hội phát sinh trong hoạt động chấp hành, điều hành và quản lý hành chính nhà nước.',
  'Các quan hệ về chia di sản thừa kế theo di chúc và theo pháp luật.',
  'Các quan hệ giữa Nhà nước và người thực hiện hành vi phạm tội hình sự.',
], 1,
  'Luật Hành chính tập trung điều chỉnh các quan hệ quản lý công phát sinh trong hoạt động của hệ thống cơ quan hành chính nhà nước từ trung ương đến địa phương và hoạt động tổ chức thực thi pháp luật.',
  [
    'Quan hệ kinh doanh bình đẳng giữa các thương nhân thuộc phạm vi điều chỉnh của Luật Thương mại và Luật Dân sự.',
    'Quan hệ thừa kế tài sản thuộc chế định dân sự do Bộ luật Dân sự điều chỉnh.',
    'Quan hệ giữa Nhà nước và người phạm tội thuộc đối tượng điều chỉnh của ngành Luật Hình sự.',
  ]);

add(334, 'chuong-6', 'Phương pháp điều chỉnh đặc trưng của ngành Luật Hành chính là gì?', [
  'Bình đẳng về địa vị pháp lý và tự do thỏa thuận giữa các bên.',
  'Hòa giải tự nguyện kết hợp trọng tài thương mại độc lập.',
  'Mệnh lệnh đơn phương – phục tùng gắn với quyền lực công trong quản lý nhà nước.',
  'Áp dụng thuần túy tập quán truyền thống tại từng cộng đồng dân cư.',
], 2,
  'Trong quan hệ quản lý hành chính, cơ quan nhà nước nhân danh quyền lực công ban hành quyết định hành chính có hiệu lực bắt buộc thi hành đối với đối tượng chịu sự quản lý, thể hiện phương pháp mệnh lệnh – phục tùng.',
  [
    'Bình đẳng và tự do thỏa thuận là phương pháp điều chỉnh đặc trưng của Luật Dân sự và Luật Thương mại.',
    'Trọng tài thương mại giải quyết tranh chấp kinh doanh theo thỏa thuận bình đẳng chứ không phải phương pháp điều chỉnh hành chính.',
    'Luật Hành chính điều chỉnh bằng văn bản quy phạm pháp luật thành văn rõ ràng, không dựa vào tập quán truyền thống.',
  ]);

add(335, 'chuong-6', 'Điểm khác biệt cơ bản giữa cán bộ, công chức và viên chức theo pháp luật Việt Nam hiện hành là gì?', [
  'Cả ba nhóm đều được hình thành thông qua hình thức cử tri bỏ phiếu bầu trực tiếp theo nhiệm kỳ.',
  'Viên chức hưởng lương hoàn toàn từ nguồn đóng góp tự nguyện của khách hàng mà không qua đơn vị sự nghiệp.',
  'Công chức chỉ làm việc tại các doanh nghiệp tư nhân và công ty cổ phần ngoài nhà nước.',
  'Cán bộ giữ chức vụ theo nhiệm kỳ qua bầu cử, phê chuẩn, bổ nhiệm; công chức làm việc thường xuyên trong cơ quan nhà nước; viên chức làm việc theo hợp đồng tại đơn vị sự nghiệp công lập.',
], 3,
  'Pháp luật phân định rõ: cán bộ gắn với chức vụ bầu cử hoặc phê chuẩn theo nhiệm kỳ trong hệ thống chính trị; công chức được tuyển dụng vào biên chế cơ quan nhà nước, tổ chức chính trị; còn viên chức làm việc theo hợp đồng làm việc tại đơn vị sự nghiệp công lập (trường học, bệnh viện công).',
  [
    'Chỉ cán bộ ở một số chức danh dân cử mới hình thành qua bầu cử; công chức và viên chức được hình thành qua tuyển dụng thi tuyển hoặc xét tuyển.',
    'Viên chức làm việc trong đơn vị sự nghiệp công lập và hưởng lương từ quỹ lương của đơn vị sự nghiệp công lập theo quy định.',
    'Nhân sự làm việc tại doanh nghiệp tư nhân thuộc đối tượng điều chỉnh của Bộ luật Lao động chứ không phải công chức nhà nước.',
  ]);

add(336, 'chuong-6', 'Theo Điều 8 Bộ luật Hình sự năm 2015, dấu hiệu nào sau đây bắt buộc phải có để một hành vi bị coi là tội phạm?', [
  'Hành vi bị dư luận cộng đồng chỉ trích gay gắt trên các diễn đàn công cộng.',
  'Hành vi nguy hiểm cho xã hội, được quy định trong Bộ luật Hình sự, có lỗi và do chủ thể có năng lực trách nhiệm hình sự thực hiện.',
  'Hành vi gây thiệt hại tài sản từ một trăm nghìn đồng trở lên dù không có quy định trong Bộ luật Hình sự.',
  'Hành vi chỉ cần có đơn yêu cầu xử lý của người bị thiệt hại gửi tới cơ quan công an.',
], 1,
  'Theo nguyên tắc pháp chế hình sự, chỉ người nào phạm một tội đã được Bộ luật Hình sự quy định mới phải chịu trách nhiệm hình sự; hành vi phải có tính nguy hiểm đáng kể cho xã hội và có lỗi.',
  [
    'Sự lên án của dư luận xã hội không thể thay thế căn cứ pháp lý được quy định rõ trong Bộ luật Hình sự.',
    'Nếu Bộ luật Hình sự không quy định hành vi đó là tội phạm thì dù có thiệt hại cũng chỉ xem xét trách nhiệm dân sự hoặc hành chính tương ứng.',
    'Đơn yêu cầu của người bị hại chỉ là điều kiện khởi tố với một số tội danh đặc thù, không phải định nghĩa dấu hiệu chung của tội phạm.',
  ]);

add(337, 'chuong-6', 'Theo khoản 2 Điều 12 Bộ luật Hình sự năm 2015 (sửa đổi, bổ sung năm 2017), người từ đủ 14 tuổi đến dưới 16 tuổi phải chịu trách nhiệm hình sự trong trường hợp nào?', [
  'Chịu trách nhiệm hình sự về mọi tội phạm không phân biệt mức độ nghiêm trọng.',
  'Không phải chịu trách nhiệm hình sự về bất kỳ hành vi nào cho tới khi đủ 18 tuổi.',
  'Chỉ phải chịu trách nhiệm hình sự về tội phạm rất nghiêm trọng hoặc tội phạm đặc biệt nghiêm trọng thuộc danh mục điều luật quy định.',
  'Chỉ phải chịu trách nhiệm hình sự nếu có sự đồng ý bằng văn bản của cha mẹ hoặc người giám hộ.',
], 2,
  'Khoản 2 Điều 12 Bộ luật Hình sự năm 2015 (sửa đổi năm 2017) quy định người từ đủ 14 tuổi đến dưới 16 tuổi chỉ phải chịu trách nhiệm hình sự về tội phạm rất nghiêm trọng, tội phạm đặc biệt nghiêm trọng quy định tại một số điều luật liệt kê cụ thể (như giết người, hiếp dâm, cướp tài sản, mua bán trái phép chất ma túy...).',
  [
    'Quy định chịu trách nhiệm hình sự về mọi tội phạm chỉ bắt đầu áp dụng từ mốc đủ 16 tuổi trở lên.',
    'Pháp luật vẫn truy cứu trách nhiệm hình sự đối với người từ đủ 14 tuổi khi thực hiện một số tội danh đặc thù rất nghiêm trọng hoặc đặc biệt nghiêm trọng.',
    'Trách nhiệm hình sự do luật định và cơ quan tiến hành tố tụng xác định, không phụ thuộc sự đồng ý của gia đình người phạm tội.',
  ]);

add(338, 'chuong-6', 'Trong khoa học Luật Hình sự, các giai đoạn thực hiện tội phạm cố ý được phân chia theo trình tự nào?', [
  'Chuẩn bị phạm tội, phạm tội chưa đạt và tội phạm hoàn thành.',
  'Thụ lý đơn khởi kiện, hòa giải tại tòa và thi hành án dân sự.',
  'Lập biên bản kiểm tra, ra quyết định xử phạt hành chính và cưỡng chế thi hành.',
  'Đề nghị giao kết hợp đồng, chấp nhận đề nghị và thanh lý hợp đồng.',
], 0,
  'Điều 14 và Điều 15 Bộ luật Hình sự phân biệt giai đoạn chuẩn bị phạm tội (tìm kiếm, sửa soạn công cụ, phương tiện), phạm tội chưa đạt (đã thực hiện hành vi nhưng chưa hoàn thành do nguyên nhân ngoài ý muốn) và tội phạm hoàn thành.',
  [
    'Thụ lý, hòa giải và thi hành án là trình tự giải quyết vụ việc trong tố tụng dân sự, không phải giai đoạn phạm tội.',
    'Lập biên bản và xử phạt thuộc trình tự xử lý vi phạm hành chính.',
    'Đề nghị giao kết và thanh lý hợp đồng là các bước của giao dịch dân sự và thương mại.',
  ]);

add(339, 'chuong-6', 'Theo Điều 27 Bộ luật Hình sự năm 2015, thời hiệu truy cứu trách nhiệm hình sự đối với tội phạm ít nghiêm trọng và tội phạm nghiêm trọng lần lượt là bao nhiêu năm?', [
  '02 năm đối với tội phạm ít nghiêm trọng và 03 năm đối với tội phạm nghiêm trọng.',
  '05 năm đối với tội phạm ít nghiêm trọng và 10 năm đối với tội phạm nghiêm trọng.',
  '15 năm đối với tội phạm ít nghiêm trọng và 20 năm đối với tội phạm nghiêm trọng.',
  'Không áp dụng thời hiệu đối với cả tội phạm ít nghiêm trọng và tội phạm nghiêm trọng.',
], 1,
  'Điều 27 Bộ luật Hình sự năm 2015 quy định bốn mốc thời hiệu truy cứu trách nhiệm hình sự tính từ ngày tội phạm được thực hiện: 5 năm (ít nghiêm trọng), 10 năm (nghiêm trọng), 15 năm (rất nghiêm trọng) và 20 năm (đặc biệt nghiêm trọng).',
  [
    'Mốc 01 năm là thời hiệu xử phạt vi phạm hành chính thông thường, còn mốc 02 năm áp dụng cho một số lĩnh vực đặc thù như thuế, đất đai, môi trường theo khoản 1 Điều 6 Luật Xử lý vi phạm hành chính, không phải thời hiệu truy cứu trách nhiệm hình sự.',
    'Mốc 15 năm áp dụng cho tội phạm rất nghiêm trọng và 20 năm áp dụng cho tội phạm đặc biệt nghiêm trọng.',
    'Pháp luật chỉ không áp dụng thời hiệu truy cứu đối với một số tội phạm đặc thù như xâm phạm an ninh quốc gia hoặc phá hoại hòa bình.',
  ]);

add(340, 'chuong-6', 'Theo Điều 105 Bộ luật Dân sự năm 2015, khái niệm "tài sản" bao gồm những thành phần nào?', [
  'Chỉ bao gồm bất động sản là đất đai và công trình gắn liền với đất.',
  'Chỉ bao gồm tiền mặt do Ngân hàng Nhà nước phát hành và vàng miếng.',
  'Chỉ bao gồm quyền sử dụng đất và cổ phần tại công ty cổ phần.',
  'Bao gồm vật, tiền, giấy tờ có giá và quyền tài sản.',
], 3,
  'Điều 105 Bộ luật Dân sự năm 2015 định nghĩa tài sản gồm bốn nhóm: vật, tiền, giấy tờ có giá (như cổ phiếu, trái phiếu, séc) và quyền tài sản (quyền trị giá được bằng tiền như quyền sử dụng đất, quyền sở hữu trí tuệ, quyền đòi nợ).',
  [
    'Bất động sản chỉ là một cách phân loại vật và quyền tài sản gắn với đất đai, chưa bao quát tiền và giấy tờ có giá.',
    'Tiền mặt chỉ là một trong bốn nhóm cấu thành khái niệm tài sản theo Bộ luật Dân sự.',
    'Quyền sử dụng đất và cổ phần chỉ là các ví dụ cụ thể thuộc nhóm quyền tài sản và giấy tờ có giá.',
  ]);

add(341, 'chuong-6', 'Nội dung của quyền sở hữu theo Bộ luật Dân sự năm 2015 bao gồm ba quyền năng cơ bản nào?', [
  'Quyền chiếm hữu, quyền sử dụng và quyền định đoạt.',
  'Quyền khiếu nại, quyền tố cáo và quyền khởi kiện.',
  'Quyền điều tra, quyền truy tố và quyền xét xử.',
  'Quyền bầu cử, quyền ứng cử và quyền biểu quyết.',
], 0,
  'Điều 158 Bộ luật Dân sự năm 2015 quy định quyền sở hữu bao gồm quyền chiếm hữu (nắm giữ, chi phối tài sản), quyền sử dụng (khai thác công dụng, hưởng hoa lợi, lợi tức) và quyền định đoạt (chuyển giao quyền sở hữu, từ bỏ, tiêu dùng hoặc tiêu hủy tài sản).',
  [
    'Khiếu nại, tố cáo và khởi kiện là các quyền bảo vệ quyền lợi hợp pháp của công dân trước cơ quan có thẩm quyền.',
    'Điều tra, truy tố và xét xử là các giai đoạn và chức năng trong tố tụng hình sự.',
    'Bầu cử, ứng cử và biểu quyết thuộc nhóm quyền chính trị của công dân theo Hiến pháp.',
  ]);

add(342, 'chuong-6', 'Theo Điều 117 Bộ luật Dân sự năm 2015, giao dịch dân sự có hiệu lực khi có đủ các điều kiện nào sau đây?', [
  'Chỉ cần một bên lập giấy cam kết đơn phương bất kể bên kia có đồng ý hay không.',
  'Chủ thể có năng lực phù hợp, hoàn toàn tự nguyện, mục đích và nội dung không vi phạm điều cấm của luật, không trái đạo đức xã hội, và hình thức đúng khi luật quy định.',
  'Mọi giao dịch mua bán bất kỳ giá trị nào đều bắt buộc phải công chứng tại phòng công chứng.',
  'Hai bên chỉ cần trao đổi qua điện thoại ngay cả khi luật chuyên ngành bắt buộc lập thành văn bản có công chứng.',
], 1,
  'Điều 117 Bộ luật Dân sự năm 2015 quy định ba điều kiện chung về chủ thể, ý chí tự nguyện và nội dung/mục đích hợp pháp; hình thức chỉ là điều kiện có hiệu lực trong trường hợp luật có quy định (như chuyển nhượng quyền sử dụng đất).',
  [
    'Hợp đồng dân sự là sự thỏa thuận thống nhất ý chí giữa các bên chứ không thể hình thành chỉ từ ý chí đơn phương ép buộc.',
    'Pháp luật tôn trọng sự đơn giản trong giao dịch thông thường; công chứng chỉ bắt buộc với một số giao dịch đặc thù như nhà đất.',
    'Khi luật quy định hình thức là điều kiện có hiệu lực (văn bản, công chứng) mà các bên vi phạm thì giao dịch có thể bị tuyên bố vô hiệu.',
  ]);

add(343, 'chuong-6', 'Theo Bộ luật Dân sự năm 2015, trách nhiệm bồi thường thiệt hại ngoài hợp đồng thông thường phát sinh khi có những yếu tố nào?', [
  'Chỉ cần hai bên có quan hệ họ hàng hoặc cùng làm việc trong một cơ quan.',
  'Hành vi xâm phạm trái pháp luật, thiệt hại thực tế xảy ra và mối quan hệ nhân quả giữa hành vi với thiệt hại.',
  'Chỉ cần bên bị thiệt hại đăng bài yêu cầu bồi thường công khai trên các phương tiện truyền thông.',
  'Chỉ áp dụng khi giữa người gây thiệt hại và người bị thiệt hại đã ký sẵn hợp đồng mua bán hàng hóa.',
], 1,
  'Khoản 1 Điều 584 Bộ luật Dân sự năm 2015 quy định ba căn cứ phát sinh trách nhiệm bồi thường thiệt hại ngoài hợp đồng gồm hành vi xâm phạm, thiệt hại thực tế và mối quan hệ nhân quả; lỗi không còn là điều kiện bắt buộc bên bị thiệt hại phải chứng minh mà chỉ xét khi miễn trách nhiệm theo khoản 2 Điều 584 (bất khả kháng hoặc hoàn toàn do lỗi bên bị thiệt hại).',
  [
    'Quan hệ họ hàng hay đồng nghiệp không phải căn cứ pháp lý làm phát sinh nghĩa vụ bồi thường thiệt hại ngoài hợp đồng.',
    'Nghĩa vụ bồi thường chỉ được xác lập dựa trên chứng cứ khách quan và quy định pháp luật chứ không dựa vào phát ngôn trên truyền thông.',
    'Khi đã có hợp đồng và vi phạm chính nghĩa vụ hợp đồng thì giải quyết theo trách nhiệm vi phạm hợp đồng thay vì ngoài hợp đồng.',
  ]);

add(344, 'chuong-6', 'Theo Điều 652 Bộ luật Dân sự năm 2015, "thừa kế thế vị" xảy ra trong trường hợp nào sau đây?', [
  'Khi con của người để lại di sản chết trước hoặc cùng một thời điểm với người để lại di sản, thì cháu được hưởng phần di sản mà cha hoặc mẹ của cháu được hưởng nếu còn sống.',
  'Khi người lập di chúc còn sống nhưng tự ý nhờ bạn thân nhận thay tài sản hộ con cái.',
  'Khi người thừa kế theo di chúc từ chối nhận di sản thì toàn bộ tài sản tự động chuyển sang cho hàng xóm.',
  'Khi vợ hoặc chồng còn sống được hưởng gấp đôi phần di sản của các con trong mọi trường hợp.',
], 0,
  'Điều 652 Bộ luật Dân sự năm 2015 quy định chế định thừa kế thế vị theo đường thẳng xuống: nếu con chết trước hoặc cùng thời điểm với người để lại di sản thì cháu hưởng thay suất của cha/mẹ; nếu cháu cũng chết trước hoặc cùng thời điểm thì chắt hưởng thay suất của cháu.',
  [
    'Thừa kế thế vị chỉ phát sinh theo huyết thống trực hệ (cháu thế vị cha hoặc mẹ, chắt thế vị cha hoặc mẹ của chắt tức suất của cháu) khi mở thừa kế theo pháp luật, không nhờ bạn thân nhận thay.',
    'Khi người thừa kế từ chối nhận di sản hợp pháp, phần di sản đó được chia theo pháp luật chứ không phát sinh thừa kế thế vị và càng không chuyển cho hàng xóm.',
    'Những người thừa kế cùng hàng theo pháp luật (kể cả vợ, chồng và các con) được hưởng phần di sản bằng nhau chứ không nhân đôi.',
  ]);

add(345, 'chuong-6', 'Theo Luật Phòng, chống tham nhũng năm 2018, dấu hiệu bản chất nào xác định một hành vi là "tham nhũng"?', [
  'Mọi tranh chấp hợp đồng kinh tế có giá trị lớn giữa hai doanh nghiệp tư nhân.',
  'Hành vi của người có chức vụ, quyền hạn đã lợi dụng chức vụ, quyền hạn đó vì vụ lợi.',
  'Mọi sai sót hành chính do thiếu cẩn trọng trong công tác lưu trữ hồ sơ công vụ.',
  'Mọi hành vi trộm cắp tài sản cá nhân xảy ra ngoài trụ sở cơ quan nhà nước.',
], 1,
  'Theo khoản 1 Điều 3 Luật Phòng, chống tham nhũng năm 2018, tham nhũng đòi hỏi đủ ba yếu tố gắn kết: chủ thể là người có chức vụ, quyền hạn; hành vi lợi dụng chính chức vụ, quyền hạn được giao; và mục đích vụ lợi cho bản thân hoặc người khác.',
  [
    'Tranh chấp kinh tế giữa các doanh nghiệp tư nhân bình đẳng là quan hệ dân sự – thương mại, không gắn với quyền hạn công vụ.',
    'Sai sót vô ý trong lưu trữ hồ sơ không có yếu tố cố ý lợi dụng chức vụ và không có động cơ vụ lợi.',
    'Trộm cắp tài sản thông thường không phải là việc lợi dụng chức vụ, quyền hạn được giao nên thuộc nhóm tội xâm phạm sở hữu thông thường.',
  ]);

add(346, 'chuong-6', 'Trong các hành vi sau đây, hành vi nào thuộc nhóm hành vi tham nhũng theo Luật Phòng, chống tham nhũng năm 2018?', [
  'Công chức thực hiện đúng trình tự tiếp nhận hồ sơ và trả kết quả đúng hẹn cho công dân.',
  'Doanh nghiệp nộp đầy đủ nghĩa vụ thuế và công khai báo cáo tài chính theo luật định.',
  'Người có chức vụ, quyền hạn nhận tiền hối lộ để giải quyết công việc thuộc thẩm quyền trái quy định.',
  'Hội đồng đấu thầu tổ chức mở thầu công khai, minh bạch theo đúng quy trình pháp luật.',
], 2,
  'Điều 2 Luật Phòng, chống tham nhũng năm 2018 liệt kê cụ thể 12 hành vi tham nhũng trong khu vực nhà nước (như tham ô tài sản, nhận hối lộ, lạm dụng chức vụ quyền hạn chiếm đoạt tài sản...) và một số hành vi trong khu vực ngoài nhà nước.',
  [
    'Tiếp nhận và giải quyết hồ sơ đúng quy định, đúng hẹn là hành vi thi hành công vụ chuẩn mực.',
    'Kê khai, nộp thuế đầy đủ và minh bạch tài chính là nghĩa vụ tuân thủ pháp luật của doanh nghiệp.',
    'Đấu thầu công khai, đúng quy trình là giải pháp phòng ngừa tham nhũng chứ không phải hành vi tham nhũng.',
  ]);

add(347, 'chuong-6', 'Theo Luật Phòng, chống tham nhũng năm 2018, tình huống nào được xác định là "xung đột lợi ích"?', [
  'Hai doanh nghiệp tư nhân cạnh tranh giành khách hàng trong cùng một lĩnh vực kinh doanh.',
  'Tình huống trong đó lợi ích của người có chức vụ, quyền hạn hoặc của người thân thích của họ tác động hoặc sẽ tác động không đúng đến việc thực hiện nhiệm vụ, công vụ.',
  'Trường hợp người có chức vụ, quyền hạn đã trực tiếp chiếm đoạt xong tiền ngân sách nhà nước.',
  'Tình huống một công chức làm việc thêm giờ vào cuối tuần theo quyết định điều động hợp pháp của cơ quan.',
], 1,
  'Khoản 8 Điều 3 Luật Phòng, chống tham nhũng năm 2018 định nghĩa xung đột lợi ích là tình huống mà lợi ích cá nhân hoặc của người thân thích (như ký quyết định đấu thầu cho công ty do vợ/con làm chủ) có nguy cơ làm sai lệch tính khách quan khi thực thi công vụ; kiểm soát xung đột lợi ích giúp ngăn ngừa tham nhũng từ sớm trước khi vi phạm xảy ra.',
  [
    'Cạnh tranh giữa các doanh nghiệp tư nhân là quan hệ thị trường do Luật Cạnh tranh điều chỉnh, không phải xung đột lợi ích công vụ.',
    'Chiếm đoạt xong tiền ngân sách nhà nước là hành vi tham ô tài sản đã hoàn thành chứ không chỉ dừng ở tình huống xung đột lợi ích.',
    'Làm thêm giờ theo phân công công vụ hợp pháp không tạo ra mâu thuẫn giữa lợi ích cá nhân và nghĩa vụ công vụ.',
  ]);

add(348, 'chuong-6', 'Nhóm biện pháp nào sau đây thuộc hệ thống các biện pháp PHÒNG NGỪA tham nhũng theo Luật Phòng, chống tham nhũng năm 2018?', [
  'Che giấu thông tin ngân sách và hạn chế tối đa việc công khai thủ tục hành chính.',
  'Giao toàn quyền quyết định đơn phương cho người đứng đầu mà không cần thanh tra, kiểm tra.',
  'Công khai, minh bạch hoạt động; thực hiện quy tắc ứng xử; kiểm soát xung đột lợi ích và chuyển đổi vị trí công tác.',
  'Chỉ xử lý kỷ luật nội bộ kín đáo khi vi phạm xảy ra mà không cần cơ chế giám sát xã hội.',
], 2,
  'Chương II Luật Phòng, chống tham nhũng năm 2018 quy định các nhóm giải pháp phòng ngừa trọng tâm gồm: công khai minh bạch tổ chức và hoạt động, xây dựng định mức tiêu chuẩn, thực hiện quy tắc ứng xử, chuyển đổi vị trí công tác, cải cách hành chính và kiểm soát tài sản, thu nhập.',
  [
    'Che giấu thông tin làm suy giảm tính minh bạch và tạo kẽ hở dễ phát sinh tiêu cực, tham nhũng.',
    'Thiếu cơ chế thanh tra, kiểm tra và kiểm soát quyền lực sẽ làm gia tăng nguy cơ lạm quyền.',
    'Xử lý kín đáo và thiếu giám sát xã hội đi ngược nguyên tắc công khai, minh bạch và phát huy vai trò giám sát của nhân dân.',
  ]);

add(349, 'chuong-6', 'Mục đích chính của việc kê khai tài sản, thu nhập đối với người có nghĩa vụ kê khai theo Luật Phòng, chống tham nhũng là gì?', [
  'Tự động sung công và tước quyền sở hữu toàn bộ tài sản hợp pháp của người kê khai.',
  'Thay thế hoàn toàn hoạt động điều tra, truy tố và xét xử của các cơ quan tố tụng hình sự.',
  'Miễn trừ nghĩa vụ giải trình nguồn gốc tài sản tăng thêm cho cán bộ, công chức.',
  'Bảo đảm tính minh bạch và kiểm soát biến động tài sản, thu nhập nhằm phòng ngừa, phát hiện tham nhũng.',
], 3,
  'Điều 30 đến Điều 53 Luật Phòng, chống tham nhũng năm 2018 thiết lập cơ chế kê khai và kiểm soát tài sản, thu nhập nhằm theo dõi biến động tài sản hợp pháp, phát hiện sớm dấu hiệu bất thường và yêu cầu giải trình nguồn gốc khi cần thiết.',
  [
    'Kê khai tài sản không làm mất quyền sở hữu hợp pháp đối với tài sản có nguồn gốc chính đáng của cán bộ, công chức.',
    'Kê khai là biện pháp phòng ngừa, phát hiện ban đầu; khi có dấu hiệu tội phạm vẫn phải điều tra, truy tố và xét xử theo tố tụng hình sự.',
    'Ngược lại, khi có biến động tài sản tăng thêm từ 300 triệu đồng trở lên hoặc có dấu hiệu bất thường, người kê khai bắt buộc phải giải trình nguồn gốc.',
  ]);

add(350, 'chuong-6', 'Theo Luật Phòng, chống tham nhũng và pháp luật về tố cáo, người tố cáo hành vi tham nhũng được bảo vệ như thế nào?', [
  'Đương nhiên được miễn mọi trách nhiệm pháp lý ngay cả khi cố ý bịa đặt, vu khống sai sự thật.',
  'Chỉ được áp dụng biện pháp bảo vệ nếu người bị tố cáo ký văn bản đồng ý.',
  'Được giữ bí mật thông tin cá nhân và bảo vệ tính mạng, sức khỏe, tài sản, danh dự, vị trí công tác theo luật định.',
  'Phải công khai họ tên và địa chỉ cư trú lên cổng thông tin trước khi cơ quan chức năng xác minh.',
], 2,
  'Điều 67 Luật Phòng, chống tham nhũng năm 2018 và Luật Tố cáo quy định bảo vệ toàn diện người tố cáo trung thực (giữ bí mật danh tính, bảo vệ tính mạng, sức khỏe, tài sản, uy tín và vị trí việc làm) để khuyến khích người dân đấu tranh chống tham nhũng.',
  [
    'Pháp luật chỉ bảo vệ người tố cáo trung thực; người cố ý tố cáo sai sự thật để vu khống vẫn bị xử lý kỷ luật, hành chính hoặc hình sự.',
    'Quyết định áp dụng biện pháp bảo vệ thuộc thẩm quyền cơ quan công quyền có trách nhiệm chứ không bao giờ phụ thuộc ý chí của người bị tố cáo.',
    'Việc công khai danh tính người tố cáo khi chưa được phép đi ngược nguyên tắc giữ bí mật thông tin và có thể gây nguy hiểm cho họ.',
  ]);

const quote = (value) => `'${JSON.stringify(value).replaceAll("'", "''")}'::jsonb`;
function sqlFor(question) {
  const data = {
    subject: question.subject,
    chapterId: question.chapterId,
    chapterName: question.chapterName,
    sourceNumber: question.sourceNumber,
    prompt: question.prompt,
    options: question.options,
    optionExplanations: question.optionExplanations,
    kind: question.kind,
  };
  return `insert into public.questions (id, data, active, exclusion_reason) values ('${question.id}', ${quote(data)}, true, null) on conflict (id) do update set data = excluded.data, active = excluded.active, exclusion_reason = excluded.exclusion_reason;\n`
    + `insert into public.question_answer_keys (question_id, correct_key, explanation) values ('${question.id}', '${question.correctKey}', '${question.explanation.replaceAll("'", "''")}') on conflict (question_id) do update set correct_key = excluded.correct_key, explanation = excluded.explanation;\n`;
}

export { additions };

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  loadEnvFile(path.join(root, '.env.local'));
  const sqlPath = path.join(root, 'supabase', 'seed-pldc-chat-coverage.sql');
  await writeFile(sqlPath, `-- Supplemental PLDC coverage seed: ${additions.length} questions.\nbegin;\n${additions.map(sqlFor).join('')}commit;\n`, 'utf8');
  if (process.argv.includes('--sql-only')) {
    console.log(`Đã tạo ${sqlPath} với ${additions.length} câu bổ sung.`);
    process.exit(0);
  }
  const questionRows = additions.map((question) => ({
    id: question.id,
    data: {
      subject: question.subject,
      chapterId: question.chapterId,
      chapterName: question.chapterName,
      sourceNumber: question.sourceNumber,
      prompt: question.prompt,
      options: question.options,
      optionExplanations: question.optionExplanations,
      kind: question.kind,
    },
    active: true,
    exclusion_reason: null,
  }));
  const answerRows = additions.map((question) => ({
    question_id: question.id,
    correct_key: question.correctKey,
    explanation: question.explanation,
  }));
  const questionsResponse = await supabaseRequest('questions?on_conflict=id', {
    method: 'POST',
    headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
    body: JSON.stringify(questionRows),
  });
  if (!questionsResponse.ok) throw new Error('Không thể import câu hỏi PLĐC.');
  const answersResponse = await supabaseRequest('question_answer_keys?on_conflict=question_id', {
    method: 'POST',
    headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
    body: JSON.stringify(answerRows),
  });
  if (!answersResponse.ok) throw new Error('Không thể import đáp án PLĐC.');
  const bank = await loadBank('pldc');
  const missing = additions.filter((question) => !bank.some((actual) => actual.id === question.id));
  if (missing.length) throw new Error(`Thiếu sau import: ${missing.map((question) => question.id).join(', ')}`);
  console.log(`Đã import ${additions.length} câu bổ sung; PLĐC hiện có ${bank.length} câu.`);
}
