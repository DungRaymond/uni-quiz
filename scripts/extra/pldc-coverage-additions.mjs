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

add(321, 'chuong-4', 'Khẳng định nào mô tả đầy đủ nhất về quan hệ pháp luật?', [
  'Là quan hệ xã hội được quy phạm pháp luật điều chỉnh, trong đó các bên có quyền và nghĩa vụ pháp lý được Nhà nước bảo đảm thực hiện.',
  'Là mọi quan hệ giữa hai cá nhân trong đời sống gia đình.',
  'Là quan hệ chỉ phát sinh khi có tranh chấp được Tòa án thụ lý.',
  'Là quan hệ đạo đức được cộng đồng thừa nhận.',
], 0,
  'Quan hệ pháp luật là quan hệ xã hội được quy phạm pháp luật điều chỉnh; các bên tham gia có quyền và nghĩa vụ pháp lý cụ thể, được Nhà nước bảo đảm thực hiện.',
  ['Quan hệ pháp luật không chỉ giới hạn trong quan hệ gia đình mà bao gồm nhiều lĩnh vực xã hội.', 'Quan hệ pháp luật có thể phát sinh bình thường mà không cần có tranh chấp hoặc vụ án.', 'Quan hệ đạo đức không đương nhiên là quan hệ pháp luật nếu chưa được quy phạm pháp luật điều chỉnh.']);

add(322, 'chuong-4', 'Đặc điểm nào sau đây KHÔNG phải là đặc điểm cơ bản của quan hệ pháp luật?', [
  'Có tính ý chí.',
  'Có tính cụ thể, xác định.',
  'Nội dung thể hiện thành quyền và nghĩa vụ pháp lý.',
  'Luôn phát sinh từ một bản án đã có hiệu lực pháp luật.',
], 3,
  'Quan hệ pháp luật có tính ý chí, tính cụ thể và nội dung là quyền, nghĩa vụ pháp lý; nó không nhất thiết phải phát sinh từ bản án.',
  ['Tính ý chí là một đặc điểm của quan hệ pháp luật.', 'Các bên và nội dung quan hệ pháp luật được xác định cụ thể.', 'Quyền chủ thể và nghĩa vụ pháp lý là nội dung của quan hệ pháp luật.']);

add(323, 'chuong-4', 'Khách thể của quan hệ pháp luật được hiểu là gì?', [
  'Lợi ích vật chất hoặc phi vật chất mà các chủ thể hướng tới.',
  'Cơ quan nhà nước luôn tham gia thủ tục.',
  'Chỉ là người ký hợp đồng.',
  'Chỉ là văn bản ghi nhận giao dịch.',
], 0,
  'Khách thể là lợi ích vật chất hoặc phi vật chất, hoặc đối tượng mà các chủ thể mong muốn đạt được khi tham gia quan hệ pháp luật.',
  ['Cơ quan nhà nước có thể không phải là chủ thể của quan hệ được xét.', 'Người ký hợp đồng thường là chủ thể, không phải khách thể.', 'Văn bản có thể là phương tiện ghi nhận nhưng không đồng nhất với khách thể.']);

add(324, 'chuong-4', 'Một sự kiện thực tế được công nhận là sự kiện pháp lý khi nào?', [
  'Khi được nhiều người biết đến.',
  'Khi gây ra thiệt hại vật chất.',
  'Khi được đăng trên mạng xã hội.',
  'Khi phù hợp với điều kiện được quy phạm pháp luật dự liệu và làm phát sinh, thay đổi hoặc chấm dứt quan hệ pháp luật.',
], 3,
  'Sự kiện pháp lý phải thuộc điều kiện mà quy phạm pháp luật dự liệu và có khả năng làm phát sinh, thay đổi hoặc chấm dứt quan hệ pháp luật cụ thể.',
  ['Mức độ được biết đến không quyết định một sự kiện có phải sự kiện pháp lý hay không.', 'Có sự kiện pháp lý không gây thiệt hại nhưng vẫn làm phát sinh quyền, nghĩa vụ.', 'Việc đăng tải trên mạng không tạo ra tư cách pháp lý cho mọi sự kiện.']);

add(325, 'chuong-4', 'Cá nhân nào sau đây có thể là chủ thể của quan hệ pháp luật theo phạm vi pháp luật cho phép?', [
  'Chỉ công dân Việt Nam.',
  'Chỉ người nước ngoài đang cư trú hợp pháp.',
  'Công dân Việt Nam, người nước ngoài hoặc người không quốc tịch tùy quan hệ pháp luật.',
  'Chỉ người đã đủ 18 tuổi.',
], 2,
  'Cá nhân có thể là công dân Việt Nam, người nước ngoài hoặc người không quốc tịch; quyền tham gia cụ thể phụ thuộc quy định của từng quan hệ pháp luật.',
  ['Công dân Việt Nam không phải nhóm cá nhân duy nhất có thể tham gia quan hệ pháp luật.', 'Người nước ngoài không phải nhóm duy nhất và quyền của họ phụ thuộc quy định pháp luật.', 'Người chưa đủ 18 tuổi vẫn có năng lực pháp luật và có thể tham gia quan hệ pháp luật trong phạm vi phù hợp.']);

add(326, 'chuong-5', 'Vi phạm pháp luật được hiểu đúng nhất là hành vi nào?', [
  'Mọi hành vi bị dư luận không thích.',
  'Mọi hành vi gây thiệt hại dù không có lỗi.',
  'Hành vi trái đạo đức nhưng không trái quy định pháp luật.',
  'Hành vi trái pháp luật, có lỗi, do chủ thể có năng lực trách nhiệm pháp lý thực hiện và xâm hại quan hệ được pháp luật bảo vệ.',
], 3,
  'Vi phạm pháp luật phải hội đủ các dấu hiệu: là hành vi xác định, trái pháp luật, có lỗi, do chủ thể có năng lực trách nhiệm pháp lý thực hiện và xâm hại quan hệ xã hội được pháp luật bảo vệ.',
  ['Đánh giá đạo đức hoặc dư luận không đủ để kết luận có vi phạm pháp luật.', 'Lỗi là dấu hiệu bắt buộc; thiệt hại không phải lúc nào cũng là điều kiện duy nhất.', 'Hành vi trái đạo đức nhưng không trái pháp luật chưa phải là vi phạm pháp luật.']);

add(327, 'chuong-5', 'Thời gian, địa điểm, công cụ và phương tiện thực hiện hành vi thuộc yếu tố nào của cấu thành vi phạm pháp luật?', [
  'Khách thể.',
  'Mặt khách quan.',
  'Mặt chủ quan.',
  'Chủ thể.',
], 1,
  'Thời gian, địa điểm, công cụ, phương tiện và các biểu hiện bên ngoài khác thuộc mặt khách quan của vi phạm pháp luật.',
  ['Khách thể là quan hệ xã hội được pháp luật bảo vệ bị xâm hại.', 'Mặt chủ quan phản ánh lỗi, động cơ và mục đích của chủ thể.', 'Chủ thể là cá nhân hoặc tổ chức có năng lực trách nhiệm pháp lý.']);

add(328, 'chuong-5', 'Dấu hiệu quan hệ nhân quả trong mặt khách quan đòi hỏi điều gì?', [
  'Chỉ cần hậu quả xảy ra sau hành vi bất kỳ.',
  'Chỉ cần nhiều người cho rằng chủ thể có lỗi.',
  'Hậu quả là kết quả do hành vi trái pháp luật gây ra và giữa hành vi với hậu quả có mối liên hệ phù hợp.',
  'Chỉ cần chủ thể có động cơ xấu.',
], 2,
  'Quan hệ nhân quả yêu cầu chứng minh hậu quả là kết quả của hành vi trái pháp luật, không chỉ đơn giản là hậu quả xảy ra sau hành vi.',
  ['Trình tự thời gian một mình không chứng minh quan hệ nhân quả.', 'Dư luận không thay thế việc xác định quan hệ nhân quả bằng chứng cứ.', 'Động cơ thuộc mặt chủ quan và không tự chứng minh hậu quả do hành vi gây ra.']);

add(329, 'chuong-5', 'Đặc điểm nào phù hợp với trách nhiệm pháp lý?', [
  'Là hậu quả bất lợi do pháp luật quy định, được áp dụng theo căn cứ và trình tự luật định đối với chủ thể vi phạm.',
  'Là mọi sự không hài lòng của người bị hại.',
  'Chỉ phát sinh khi có thiệt hại về tiền.',
  'Do cá nhân tùy ý đặt ra ngoài quy định pháp luật.',
], 0,
  'Trách nhiệm pháp lý là hậu quả bất lợi được pháp luật quy định, do chủ thể có thẩm quyền áp dụng theo căn cứ và trình tự luật định.',
  ['Cảm xúc của người bị hại không tự nó tạo thành trách nhiệm pháp lý.', 'Một số trách nhiệm không đòi hỏi thiệt hại tiền cụ thể, như một số hình thức kỷ luật.', 'Trách nhiệm pháp lý phải dựa trên quy định và thẩm quyền pháp luật.']);

add(330, 'chuong-5', 'Cơ quan nào có thẩm quyền duy nhất ban hành bản án kết tội và quyết định hình phạt trong vụ án hình sự?', [
  'Cơ quan điều tra.',
  'Tòa án.',
  'Viện kiểm sát.',
  'Ủy ban nhân dân.',
], 1,
  'Cơ quan điều tra điều tra vụ án, Viện kiểm sát thực hành quyền công tố và truy tố; chỉ Tòa án có thẩm quyền xét xử, ban hành bản án kết tội và quyết định hình phạt.',
  ['Cơ quan điều tra không có quyền tuyên bản án hoặc quyết định hình phạt.', 'Viện kiểm sát buộc tội và truy tố nhưng không thay Tòa án tuyên án.', 'Ủy ban nhân dân là cơ quan hành chính, không xét xử vụ án hình sự.']);

add(331, 'chuong-6', 'Đặc điểm nào sau đây thuộc về hệ thống pháp luật?', [
  'Tính khách quan, tính thống nhất và đồng bộ, tính ổn định tương đối.',
  'Chỉ tồn tại trong các bản án cá biệt.',
  'Không liên quan đến sự phát triển kinh tế – xã hội.',
  'Luôn bất biến, không thể được sửa đổi.',
], 0,
  'Hệ thống pháp luật có tính khách quan, thống nhất và đồng bộ, đồng thời có tính ổn định tương đối phù hợp với sự phát triển kinh tế – xã hội.',
  ['Bản án cá biệt không phải toàn bộ hệ thống pháp luật.', 'Hệ thống pháp luật tồn tại và phát triển trong mối liên hệ với đời sống kinh tế – xã hội.', 'Pháp luật có thể được sửa đổi khi điều kiện xã hội thay đổi.']);

add(332, 'chuong-6', 'Thứ tự cấu trúc từ nhỏ đến lớn của hệ thống pháp luật Việt Nam được mô tả đúng là:', [
  'Ngành luật – quy phạm pháp luật – chế định pháp luật – hệ thống pháp luật.',
  'Quy phạm pháp luật – chế định pháp luật – ngành luật – hệ thống pháp luật.',
  'Hệ thống pháp luật – ngành luật – chế định pháp luật – quy phạm pháp luật.',
  'Chế định pháp luật – quy phạm pháp luật – hệ thống pháp luật – ngành luật.',
], 1,
  'Quy phạm pháp luật là đơn vị nhỏ; các quy phạm liên kết thành chế định, các chế định hợp thành ngành luật và các ngành luật tạo thành hệ thống pháp luật.',
  ['Phương án này đảo thứ tự giữa ngành luật và các bộ phận cấu thành nhỏ hơn.', 'Phương án đi từ lớn đến nhỏ, không đúng yêu cầu từ nhỏ đến lớn.', 'Chế định được hình thành từ các quy phạm, không đứng trước quy phạm.']);

add(333, 'chuong-6', 'Đối tượng điều chỉnh của Luật Hành chính là gì?', [
  'Quan hệ xã hội phát sinh chủ yếu trong hoạt động quản lý hành chính nhà nước.',
  'Chỉ quan hệ thừa kế tài sản.',
  'Chỉ quan hệ giữa người phạm tội và người bị hại.',
  'Chỉ quan hệ giữa các thương nhân bình đẳng.',
], 0,
  'Luật Hành chính điều chỉnh các quan hệ xã hội phát sinh trong hoạt động quản lý hành chính nhà nước và một số quan hệ quản lý cụ thể do pháp luật quy định.',
  ['Thừa kế thuộc Luật Dân sự.', 'Quan hệ hình sự phát sinh chủ yếu giữa Nhà nước và người phạm tội.', 'Quan hệ thương mại bình đẳng thuộc lĩnh vực dân sự, thương mại.']);

add(334, 'chuong-6', 'Phương pháp điều chỉnh đặc trưng của Luật Hành chính là gì?', [
  'Bình đẳng tuyệt đối và tự do thỏa thuận như hợp đồng dân sự.',
  'Mệnh lệnh – phục tùng trong quan hệ quản lý hành chính.',
  'Chỉ dùng hòa giải tự nguyện.',
  'Chỉ dùng phong tục tập quán.',
], 1,
  'Luật Hành chính chủ yếu sử dụng phương pháp mệnh lệnh – phục tùng do một bên thực hiện quyền quản lý nhà nước.',
  ['Bình đẳng, tự do thỏa thuận là phương pháp điển hình của Luật Dân sự.', 'Hòa giải có thể được sử dụng trong một số vụ việc nhưng không phải phương pháp đặc trưng duy nhất.', 'Phong tục không phải phương pháp điều chỉnh chủ yếu của Luật Hành chính.']);

add(335, 'chuong-6', 'Phát biểu nào phân biệt đúng cán bộ, công chức và viên chức?', [
  'Cán bộ giữ chức vụ theo nhiệm kỳ; công chức được tuyển dụng, bổ nhiệm trong cơ quan nhà nước; viên chức làm việc theo hợp đồng tại đơn vị sự nghiệp công lập.',
  'Cả ba nhóm đều do cử tri trực tiếp bầu.',
  'Viên chức luôn hưởng lương trực tiếp từ ngân sách nhà nước như cán bộ.',
  'Công chức chỉ làm việc cho doanh nghiệp tư nhân.',
], 0,
  'Cán bộ giữ chức vụ theo nhiệm kỳ; công chức được tuyển dụng, bổ nhiệm trong cơ quan, tổ chức thuộc hệ thống chính trị; viên chức làm việc theo hợp đồng tại đơn vị sự nghiệp công lập.',
  ['Cán bộ có thể được bầu, phê chuẩn hoặc bổ nhiệm; công chức và viên chức không phải đều do cử tri bầu.', 'Viên chức hưởng lương từ quỹ lương của đơn vị sự nghiệp công lập theo quy định.', 'Công chức làm việc trong cơ quan, tổ chức thuộc khu vực công theo luật định, không phải chỉ ở doanh nghiệp tư nhân.']);

add(336, 'chuong-6', 'Dấu hiệu nào là dấu hiệu của tội phạm theo Bộ luật Hình sự?', [
  'Chỉ cần bị dư luận lên án.',
  'Nguy hiểm cho xã hội, được quy định trong Bộ luật Hình sự, có lỗi và phải chịu xử lý hình sự theo luật.',
  'Chỉ cần gây thiệt hại vật chất dù pháp luật không quy định.',
  'Chỉ cần người bị hại yêu cầu.',
], 1,
  'Tội phạm phải là hành vi nguy hiểm cho xã hội, được Bộ luật Hình sự quy định, do chủ thể có lỗi thực hiện và phải bị xử lý hình sự theo luật.',
  ['Dư luận không thay thế dấu hiệu pháp lý của tội phạm.', 'Thiệt hại vật chất một mình không đủ nếu hành vi không được Bộ luật Hình sự quy định.', 'Yêu cầu của người bị hại không phải điều kiện duy nhất để xác định mọi tội phạm.']);

add(337, 'chuong-6', 'Người từ đủ 16 tuổi trở lên chịu trách nhiệm hình sự như thế nào theo quy định chung?', [
  'Chỉ về vi phạm hành chính.',
  'Chỉ về tội phạm ít nghiêm trọng.',
  'Về mọi tội phạm, trừ trường hợp Bộ luật Hình sự có quy định khác.',
  'Không chịu trách nhiệm nếu chưa đủ 18 tuổi.',
], 2,
  'Theo quy định chung, người từ đủ 16 tuổi trở lên phải chịu trách nhiệm hình sự về mọi tội phạm, trừ trường hợp Bộ luật Hình sự quy định khác.',
  ['Trách nhiệm hình sự không bị giới hạn thành trách nhiệm hành chính ở nhóm tuổi này.', 'Người từ đủ 16 tuổi không chỉ chịu trách nhiệm về tội ít nghiêm trọng.', 'Người dưới 18 tuổi vẫn có thể chịu trách nhiệm hình sự theo quy định riêng.']);

add(338, 'chuong-6', 'Các giai đoạn thực hiện tội phạm thường được phân biệt như thế nào?', [
  'Chuẩn bị phạm tội, phạm tội chưa đạt và tội phạm hoàn thành.',
  'Khởi kiện, hòa giải và thi hành án dân sự.',
  'Điều tra, xử phạt hành chính và cấp giấy phép.',
  'Đàm phán, ký kết và thanh lý hợp đồng.',
], 0,
  'Lý luận hình sự phân biệt giai đoạn chuẩn bị phạm tội, phạm tội chưa đạt và tội phạm hoàn thành; hậu quả pháp lý của từng giai đoạn do Bộ luật Hình sự quy định.',
  ['Đây là các bước có thể gặp trong tố tụng dân sự, không phải các giai đoạn thực hiện tội phạm.', 'Đây là các hoạt động thuộc lĩnh vực hành chính hoặc tố tụng, không phải phân loại giai đoạn phạm tội.', 'Đây là quá trình của hợp đồng dân sự, không phải quá trình thực hiện tội phạm.']);

add(339, 'chuong-6', 'Hình phạt nào là hình phạt chính chỉ áp dụng đối với cá nhân phạm tội đặc biệt nghiêm trọng?', [
  'Tử hình.',
  'Cảnh cáo hành chính.',
  'Tạm giữ tang vật.',
  'Buộc khôi phục tình trạng ban đầu.',
], 0,
  'Tử hình là hình phạt đặc biệt nghiêm khắc, chỉ áp dụng đối với cá nhân trong những trường hợp đặc biệt nghiêm trọng theo Bộ luật Hình sự.',
  ['Cảnh cáo hành chính thuộc xử lý vi phạm hành chính, không phải hình phạt hình sự.', 'Tạm giữ tang vật là biện pháp bảo đảm xử lý hành chính.', 'Khôi phục tình trạng ban đầu là biện pháp khắc phục hậu quả hành chính.']);

add(340, 'chuong-6', 'Theo Bộ luật Dân sự, tài sản bao gồm những loại nào?', [
  'Chỉ có nhà đất.',
  'Vật, tiền, giấy tờ có giá và quyền tài sản.',
  'Chỉ có tiền mặt.',
  'Chỉ có quyền sử dụng đất.',
], 1,
  'Tài sản gồm vật, tiền, giấy tờ có giá và quyền tài sản; ngoài ra còn có thể phân loại thành động sản, bất động sản, tài sản hiện có và tài sản hình thành trong tương lai.',
  ['Nhà đất chỉ là một nhóm tài sản, không bao quát toàn bộ khái niệm.', 'Tiền chỉ là một trong các loại tài sản.', 'Quyền sử dụng đất chỉ là một dạng quyền tài sản, không phải toàn bộ tài sản.']);

add(341, 'chuong-6', 'Quyền sở hữu gồm những quyền năng cơ bản nào?', [
  'Chiếm hữu, sử dụng và định đoạt.',
  'Khiếu nại, tố cáo và khởi tố.',
  'Điều tra, truy tố và xét xử.',
  'Bầu cử, ứng cử và biểu quyết.',
], 0,
  'Quyền sở hữu gồm quyền chiếm hữu, quyền sử dụng và quyền định đoạt tài sản theo quy định pháp luật.',
  ['Khiếu nại, tố cáo và khởi tố là các quyền hoặc hoạt động tố tụng, không phải ba quyền năng sở hữu.', 'Điều tra, truy tố, xét xử thuộc lĩnh vực tố tụng hình sự.', 'Bầu cử, ứng cử và biểu quyết là quyền chính trị.']);

add(342, 'chuong-6', 'Điều kiện cơ bản để hợp đồng dân sự có hiệu lực gồm nội dung nào?', [
  'Chủ thể có năng lực phù hợp, tự nguyện, mục đích và nội dung hợp pháp; hình thức đúng khi luật yêu cầu.',
  'Chỉ cần một bên muốn ký.',
 'Mọi hợp đồng đều phải được công chứng.',
  'Chỉ cần có lời hứa miệng dù pháp luật bắt buộc văn bản.',
], 0,
  'Hợp đồng cần đáp ứng điều kiện về năng lực chủ thể, sự tự nguyện, mục đích và nội dung không vi phạm điều cấm, cùng hình thức khi pháp luật yêu cầu.',
  ['Hợp đồng là sự thỏa thuận của các bên, không chỉ phụ thuộc ý chí một bên.', 'Không phải mọi hợp đồng đều bắt buộc công chứng.', 'Nếu luật yêu cầu văn bản hoặc hình thức đặc biệt thì lời hứa miệng không đủ.']);

add(343, 'chuong-6', 'Trách nhiệm bồi thường thiệt hại ngoài hợp đồng thường cần những căn cứ nào?', [
  'Chỉ cần có quan hệ thân thích.',
  'Hành vi trái pháp luật, thiệt hại, lỗi và quan hệ nhân quả, trừ trường hợp luật quy định khác.',
  'Chỉ cần người bị hại yêu cầu trên mạng xã hội.',
  'Chỉ cần có hợp đồng mua bán giữa hai bên.',
], 1,
  'Bồi thường ngoài hợp đồng thường dựa trên hành vi trái pháp luật, thiệt hại thực tế, lỗi và mối quan hệ nhân quả giữa hành vi với thiệt hại, trừ ngoại lệ luật định.',
  ['Quan hệ thân thích không phải căn cứ chung làm phát sinh trách nhiệm bồi thường.', 'Yêu cầu phải dựa trên căn cứ pháp lý và chứng cứ, không chỉ là bài đăng trên mạng.', 'Có hợp đồng thì trách nhiệm thường được xem xét theo vi phạm hợp đồng, không phải ngoài hợp đồng.']);

add(344, 'chuong-6', 'Thừa kế theo pháp luật được áp dụng trong trường hợp nào?', [
  'Luôn áp dụng trước mọi di chúc hợp pháp.',
  'Khi không có di chúc, di chúc không hợp pháp hoặc thuộc trường hợp pháp luật quy định phải chia theo pháp luật.',
  'Chỉ khi người chết không có tài sản.',
  'Chỉ khi tất cả người thân đồng ý bằng miệng.',
], 1,
  'Thừa kế theo pháp luật được áp dụng khi không có di chúc, di chúc không hợp pháp hoặc trong các trường hợp khác do Bộ luật Dân sự quy định.',
  ['Di chúc hợp pháp thường là căn cứ ưu tiên để chia thừa kế theo di chúc.', 'Không có tài sản thì không đặt ra việc chia di sản, nhưng đó không phải điều kiện áp dụng thừa kế theo pháp luật.', 'Sự đồng ý bằng miệng của người thân không thay thế điều kiện pháp luật.']);

add(345, 'chuong-6', 'Theo Luật Phòng, chống tham nhũng, tham nhũng được hiểu là gì?', [
  'Hành vi của người có chức vụ, quyền hạn đã lợi dụng chức vụ, quyền hạn đó vì vụ lợi.',
  'Mọi tranh chấp hợp đồng giữa hai doanh nghiệp.',
  'Mọi hành vi vi phạm nội quy của sinh viên.',
  'Mọi sai sót vô ý trong đời sống cá nhân.',
], 0,
  'Tham nhũng là hành vi của người có chức vụ, quyền hạn đã lợi dụng chức vụ, quyền hạn đó vì vụ lợi.',
  ['Tranh chấp hợp đồng là quan hệ dân sự hoặc thương mại, không đương nhiên là tham nhũng.', 'Vi phạm nội quy sinh viên không có dấu hiệu lợi dụng chức vụ, quyền hạn vì vụ lợi.', 'Sai sót vô ý của cá nhân không đương nhiên là hành vi tham nhũng.']);

add(346, 'chuong-6', 'Hành vi nào sau đây là một hành vi tham nhũng điển hình?', [
  'Nhận hối lộ để giải quyết công việc thuộc thẩm quyền.',
  'Tự nguyện nộp thuế đúng hạn.',
  'Thực hiện đúng quy trình đấu thầu công khai.',
  'Từ chối nhận lợi ích không hợp pháp.',
], 0,
  'Nhận hối lộ là hành vi tham nhũng khi người có chức vụ, quyền hạn nhận lợi ích để làm hoặc không làm một việc vì vụ lợi.',
  ['Nộp thuế đúng hạn là hành vi chấp hành nghĩa vụ pháp luật.', 'Đấu thầu công khai, đúng quy trình là biện pháp tăng minh bạch và phòng ngừa tham nhũng.', 'Từ chối lợi ích không hợp pháp phù hợp với yêu cầu liêm chính, không phải hành vi tham nhũng.']);

add(347, 'chuong-6', 'Xung đột lợi ích trong phòng, chống tham nhũng là tình huống nào?', [
  'Lợi ích của người có chức vụ, quyền hạn hoặc người thân có thể tác động không đúng đến việc thực hiện nhiệm vụ, công vụ.',
  'Hai bên ký hợp đồng dân sự hoàn toàn tự nguyện và minh bạch.',
  'Cơ quan công khai ngân sách theo quy định.',
  'Công chức nghỉ phép đúng chế độ.',
], 0,
  'Xung đột lợi ích là tình huống trong đó lợi ích của người có chức vụ, quyền hạn hoặc người thân có thể tác động không đúng đến việc thực hiện nhiệm vụ, công vụ.',
  ['Hợp đồng dân sự minh bạch không đương nhiên là xung đột lợi ích.', 'Công khai ngân sách là biện pháp minh bạch, không phải xung đột lợi ích.', 'Nghỉ phép đúng chế độ không tạo ra xung đột lợi ích.']);

add(348, 'chuong-6', 'Biện pháp nào góp phần phòng ngừa tham nhũng trong cơ quan, tổ chức?', [
  'Công khai, minh bạch hoạt động; kiểm soát xung đột lợi ích; thực hiện quy tắc ứng xử và chuyển đổi vị trí công tác khi luật yêu cầu.',
  'Che giấu thông tin về ngân sách.',
  'Cho phép người có chức vụ tự quyết định mọi việc không kiểm tra.',
  'Cấm người dân giám sát hoạt động công vụ.',
], 0,
  'Công khai, minh bạch, quy tắc ứng xử, kiểm soát xung đột lợi ích và chuyển đổi vị trí công tác trong trường hợp luật định là các biện pháp phòng ngừa tham nhũng.',
  ['Che giấu thông tin làm giảm minh bạch và tăng nguy cơ tham nhũng.', 'Thiếu kiểm soát quyền lực làm tăng nguy cơ lạm dụng chức vụ.', 'Giám sát xã hội là một cơ chế góp phần phòng ngừa tham nhũng.']);

add(349, 'chuong-6', 'Mục đích của việc kê khai tài sản, thu nhập của người có nghĩa vụ kê khai là gì?', [
  'Góp phần minh bạch và kiểm soát biến động tài sản, thu nhập để phòng ngừa tham nhũng.',
  'Tự động tước quyền sở hữu toàn bộ tài sản.',
  'Thay thế hoàn toàn hoạt động điều tra tội phạm.',
  'Cho phép người kê khai không cần giải trình nguồn tài sản bất thường.',
], 0,
  'Kê khai tài sản, thu nhập nhằm minh bạch và hỗ trợ kiểm soát biến động tài sản, thu nhập, qua đó phòng ngừa và phát hiện tham nhũng theo luật định.',
  ['Kê khai không đồng nghĩa với tự động tước quyền sở hữu tài sản hợp pháp.', 'Kê khai là biện pháp phòng ngừa, không thay thế toàn bộ điều tra.', 'Biến động bất thường vẫn có thể phải được giải trình, xác minh theo quy định.']);

add(350, 'chuong-6', 'Người tố cáo hành vi tham nhũng được pháp luật bảo vệ như thế nào?', [
  'Được bảo vệ bí mật thông tin, tính mạng, sức khỏe, tài sản, danh dự và quyền, lợi ích hợp pháp khi đáp ứng điều kiện luật định.',
  'Đương nhiên được miễn mọi trách nhiệm dù tố cáo sai cố ý.',
  'Không được giữ bí mật danh tính.',
  'Chỉ được bảo vệ nếu người bị tố cáo đồng ý.',
], 0,
  'Pháp luật có cơ chế bảo vệ người tố cáo, người phản ánh, báo cáo về hành vi tham nhũng, trong đó có bảo vệ bí mật thông tin và an toàn, quyền lợi hợp pháp theo điều kiện luật định.',
  ['Tố cáo sai sự thật cố ý vẫn có thể bị xử lý; bảo vệ không đồng nghĩa miễn mọi trách nhiệm.', 'Bảo vệ bí mật thông tin là một nội dung quan trọng của cơ chế bảo vệ.', 'Việc bảo vệ do pháp luật và cơ quan có thẩm quyền quyết định, không phụ thuộc sự đồng ý của người bị tố cáo.']);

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
