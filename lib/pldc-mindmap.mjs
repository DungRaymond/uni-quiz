export const CANVAS = { width: 1980, height: 1320 };

export const MINDMAP_MODULES = [
  {
    id: 'module-nha-nuoc',
    label: 'Miền 1 · Nhà nước',
    shortLabel: 'Miền 1',
    quizChapterId: 'nha-nuoc',
    color: '#174b37',
    tint: '#eef5f0',
    description:
      'Miền nguồn gốc, bản chất giai cấp – xã hội, năm đặc trưng, các kiểu lịch sử và bộ máy quyền lực công cộng của Nhà nước.',
    x: 32,
    y: 36,
    w: 616,
    h: 524,
  },
  {
    id: 'module-phap-luat',
    label: 'Miền 2 · Pháp luật',
    shortLabel: 'Miền 2',
    quizChapterId: 'phap-luat',
    color: '#1f5c6b',
    tint: '#eef5f7',
    description:
      'Miền hệ thống quy tắc xử sự chung do Nhà nước ban hành hoặc thừa nhận, bảo đảm thực hiện bằng quyền lực nhà nước.',
    x: 712,
    y: 36,
    w: 428,
    h: 524,
  },
  {
    id: 'module-quy-pham',
    label: 'Miền 3 · Quy phạm và Văn bản',
    shortLabel: 'Miền 3',
    quizChapterId: 'quan-he-phap-luat',
    color: '#7a5318',
    tint: '#faf5eb',
    description:
      'Miền cấu trúc tế bào của pháp luật gồm giả định, quy định, chế tài và hệ thống văn bản quy phạm pháp luật theo thứ bậc hiệu lực.',
    x: 1204,
    y: 36,
    w: 744,
    h: 668,
  },
  {
    id: 'module-quan-he',
    label: 'Miền 4 · Quan hệ pháp luật',
    shortLabel: 'Miền 4',
    quizChapterId: 'vi-pham-phap-luat',
    color: '#4d3b78',
    tint: '#f4f1fa',
    description:
      'Miền hiện thực hóa quy phạm pháp luật thành quyền và nghĩa vụ cụ thể giữa các chủ thể thông qua sự kiện pháp lý.',
    x: 756,
    y: 768,
    w: 1192,
    h: 516,
  },
  {
    id: 'module-vi-pham',
    label: 'Miền 5 · Vi phạm và Trách nhiệm',
    shortLabel: 'Miền 5',
    quizChapterId: 'he-thong-phap-luat',
    color: '#8f2d34',
    tint: '#fbf1f1',
    description:
      'Miền xử lý sai lệch khi chủ thể có năng lực hành vi thực hiện hành vi trái pháp luật có lỗi, làm phát sinh trách nhiệm pháp lý.',
    x: 32,
    y: 632,
    w: 660,
    h: 652,
  },
];

export const MINDMAP_NODES = [
  // ==================== MIỀN 1: NHÀ NƯỚC ====================
  {
    id: 'NhaNuoc',
    moduleId: 'module-nha-nuoc',
    stereotype: 'Class',
    visibility: 'public',
    isCoreLoop: true,
    name: 'Nhà nước',
    codeName: 'NhaNuoc',
    summary:
      'Tổ chức quyền lực chính trị đặc biệt, có bộ máy chuyên làm nhiệm vụ cưỡng chế và quản lý xã hội trên một lãnh thổ xác định.',
    attributes: [
      {
        visibility: '+',
        name: 'bản chất',
        type: 'Giai cấp và xã hội',
        note: 'Thống nhất giữa tính giai cấp (bảo vệ giai cấp thống trị) và tính xã hội (giải quyết công việc chung).',
      },
      {
        visibility: '+',
        name: 'năm đặc trưng',
        type: '5 thuộc tính cơ bản',
        note: 'Quyền lực công cộng đặc biệt; phân chia dân cư theo lãnh thổ; chủ quyền quốc gia; ban hành pháp luật; thu thuế bắt buộc.',
      },
      {
        visibility: '-',
        name: 'hình thức',
        type: 'Hình thức Nhà nước',
        refNodeId: 'HinhThucNhaNuoc',
        note: 'Đóng gói cách tổ chức chính thể, cấu trúc lãnh thổ và chế độ chính trị.',
      },
      {
        visibility: '-',
        name: 'bộ máy',
        type: 'Bộ máy Nhà nước Việt Nam',
        refNodeId: 'BoMayNhaNuoc',
        note: 'Hệ thống cơ quan nhà nước thực thi quyền lập pháp, hành pháp, tư pháp.',
      },
      {
        visibility: '+',
        name: 'kiểu lịch sử',
        type: 'Kiểu lịch sử',
        refNodeId: 'KieuLichSu',
        note: 'Gắn với hình thái kinh tế - xã hội tương ứng.',
      },
    ],
    methods: [
      {
        visibility: '+',
        signature: 'ban hành pháp luật()',
        refNodeIds: ['PhapLuat'],
        effect: 'Đặt ra hoặc thừa nhận các quy tắc xử sự chung có tính bắt buộc.',
      },
      {
        visibility: '+',
        signature: 'thực hiện chức năng(đối nội, đối ngoại)',
        effect: 'Triển khai hai mặt hoạt động chủ yếu để giữ trật tự trong nước và đối ngoại quốc tế.',
      },
      {
        visibility: '+',
        signature: 'cưỡng chế khôi phục(trách nhiệm)',
        refNodeIds: ['TrachNhiemPhapLy'],
        effect: 'Khép kín vòng nhân quả khi áp dụng biện pháp cưỡng chế nhà nước đối với chủ thể vi phạm.',
      },
    ],
    invariants: [
      'Nhà nước không tồn tại trong xã hội cộng sản nguyên thủy; chỉ ra đời khi xuất hiện tư hữu và phân hóa giai cấp.',
      'Chủ quyền quốc gia và quyền quy định, thu thuế bắt buộc là dấu hiệu riêng có của Nhà nước.',
      'Chức năng đối nội giữ vai trò quyết định, chi phối chức năng đối ngoại.',
    ],
    x: 56,
    y: 90,
    w: 286,
    h: 196,
  },
  {
    id: 'KieuLichSu',
    moduleId: 'module-nha-nuoc',
    stereotype: 'Enum',
    visibility: 'public',
    name: 'Kiểu lịch sử',
    codeName: 'KieuLichSu',
    summary:
      'Bốn kiểu Nhà nước và bốn kiểu pháp luật kế tiếp nhau trong lịch sử theo học thuyết Mác – Lênin.',
    attributes: [
      {
        visibility: '+',
        name: 'Chủ nô',
        type: 'Kiểu thứ nhất',
        note: 'Kiểu đầu tiên trong lịch sử; mâu thuẫn giữa chủ nô và nô lệ.',
      },
      {
        visibility: '+',
        name: 'Phong kiến',
        type: 'Kiểu thứ hai',
        note: 'Mâu thuẫn giữa địa chủ phong kiến và nông dân; gắn với đẳng cấp.',
      },
      {
        visibility: '+',
        name: 'Tư sản',
        type: 'Kiểu thứ ba',
        note: 'Mâu thuẫn giữa giai cấp tư sản và giai cấp vô sản.',
      },
      {
        visibility: '+',
        name: 'Xã hội chủ nghĩa',
        type: 'Kiểu thứ tư',
        note: 'Kiểu Nhà nước và pháp luật bảo vệ lợi ích của nhân dân lao động.',
      },
    ],
    methods: [
      {
        visibility: '+',
        signature: 'phân biệt theo(hình thái kinh tế - xã hội)',
        effect: 'Xác định kiểu Nhà nước và kiểu pháp luật dựa trên cơ sở kinh tế và bản chất giai cấp.',
      },
    ],
    invariants: [
      'Lịch sử xã hội loài người có bốn kiểu Nhà nước và bốn kiểu pháp luật tương ứng.',
      'Kiểu Nhà nước Cộng hòa xã hội chủ nghĩa Việt Nam hiện nay là kiểu xã hội chủ nghĩa.',
    ],
    x: 378,
    y: 104,
    w: 244,
    h: 168,
  },
  {
    id: 'HinhThucNhaNuoc',
    moduleId: 'module-nha-nuoc',
    stereotype: 'Component',
    visibility: 'internal',
    name: 'Hình thức Nhà nước',
    codeName: 'HinhThucNhaNuoc',
    summary:
      'Cách thức tổ chức quyền lực nhà nước và phương pháp thực hiện quyền lực nhà nước trên thực tế.',
    attributes: [
      {
        visibility: '#',
        name: 'chính thể',
        type: 'Quân chủ | Cộng hòa',
        note: 'Quân chủ (tuyệt đối, hạn chế) hoặc Cộng hòa (quý tộc, dân chủ: tổng thống, đại nghị, lưỡng tính).',
      },
      {
        visibility: '#',
        name: 'cấu trúc',
        type: 'Đơn nhất | Liên bang',
        note: 'Đơn nhất (một hệ thống cơ quan thống nhất) hoặc Liên bang (nhiều bang hợp thành, hai hệ thống pháp luật).',
      },
      {
        visibility: '#',
        name: 'chế độ chính trị',
        type: 'Dân chủ | Phản dân chủ',
        note: 'Tổng thể phương pháp và thủ đoạn thực hiện quyền lực nhà nước.',
      },
    ],
    methods: [
      {
        visibility: '#',
        signature: 'xác định mô hình(quốc gia)',
        effect: 'Phân loại chính thể, cấu trúc lãnh thổ và chế độ chính trị của một Nhà nước cụ thể.',
      },
    ],
    invariants: [
      'Hình thức Nhà nước luôn hợp thành từ ba yếu tố: hình thức chính thể, hình thức cấu trúc và chế độ chính trị.',
      'Chính thể quân chủ tuyệt đối phổ biến ở thời kỳ phong kiến và chủ nô.',
    ],
    x: 56,
    y: 356,
    w: 274,
    h: 176,
  },
  {
    id: 'BoMayNhaNuoc',
    moduleId: 'module-nha-nuoc',
    stereotype: 'Component',
    visibility: 'internal',
    name: 'Bộ máy Nhà nước Việt Nam',
    codeName: 'BoMayNhaNuoc',
    summary:
      'Hệ thống cơ quan nhà nước Cộng hòa xã hội chủ nghĩa Việt Nam theo Hiến pháp năm 2013.',
    attributes: [
      {
        visibility: '#',
        name: 'Quốc hội',
        type: 'Cơ quan quyền lực cao nhất',
        note: 'Thực hiện quyền lập hiến, lập pháp, quyết định vấn đề quan trọng và giám sát tối cao; nhiệm kỳ năm năm.',
      },
      {
        visibility: '#',
        name: 'Chính phủ',
        type: 'Cơ quan hành chính cao nhất',
        note: 'Thực hiện quyền hành pháp, là cơ quan chấp hành của Quốc hội.',
      },
      {
        visibility: '#',
        name: 'Tòa án nhân dân',
        type: 'Cơ quan xét xử',
        note: 'Thực hiện quyền tư pháp; bảo vệ công lý, quyền con người và chế độ.',
      },
      {
        visibility: '#',
        name: 'Hội đồng nhân dân',
        type: 'Cơ quan quyền lực địa phương',
        note: 'Do nhân dân địa phương trực tiếp bầu ra.',
      },
    ],
    methods: [
      {
        visibility: '#',
        signature: 'phân công, phối hợp, kiểm soát()',
        effect: 'Quyền lực nhà nước là thống nhất, có sự phân công, phối hợp, kiểm soát giữa lập pháp, hành pháp, tư pháp.',
      },
    ],
    invariants: [
      'Bảo đảm sự lãnh đạo của Đảng Cộng sản Việt Nam là nguyên tắc tổ chức và hoạt động xuyên suốt.',
      'Thủ tướng Chính phủ do Quốc hội bầu ra trong số đại biểu Quốc hội theo đề nghị của Chủ tịch nước.',
    ],
    x: 358,
    y: 356,
    w: 264,
    h: 176,
  },

  // ==================== MIỀN 2: PHÁP LUẬT ====================
  {
    id: 'PhapLuat',
    moduleId: 'module-phap-luat',
    stereotype: 'Class',
    visibility: 'public',
    isCoreLoop: true,
    name: 'Pháp luật',
    codeName: 'PhapLuat',
    summary:
      'Hệ thống các quy tắc xử sự chung do Nhà nước ban hành hoặc thừa nhận, được bảo đảm thực hiện bằng quyền lực nhà nước.',
    attributes: [
      {
        visibility: '+',
        name: 'ba thuộc tính',
        type: '3 đặc trưng cơ bản',
        note: 'Tính quy phạm phổ biến; tính xác định chặt chẽ về mặt hình thức; tính được bảo đảm thực hiện bằng Nhà nước.',
      },
      {
        visibility: '+',
        name: 'ba chức năng',
        type: 'Điều chỉnh | Bảo vệ | Giáo dục',
        note: 'Điều chỉnh quan hệ xã hội, bảo vệ trật tự pháp luật và tác động giáo dục ý thức pháp luật.',
      },
      {
        visibility: '-',
        name: 'hình thức',
        type: 'Hình thức pháp luật',
        refNodeId: 'HinhThucPhapLuat',
        note: 'Đóng gói phương thức tồn tại bên ngoài của các quy tắc pháp luật.',
      },
      {
        visibility: '+',
        name: 'kiểu pháp luật',
        type: 'Kiểu lịch sử',
        refNodeId: 'KieuLichSu',
        note: 'Đồng bộ với bốn kiểu Nhà nước trong lịch sử.',
      },
    ],
    methods: [
      {
        visibility: '+',
        signature: 'cấu thành từ(quy phạm)',
        refNodeIds: ['QuyPhamPhapLuat'],
        effect: 'Tổ chức hệ thống quy tắc xử sự từ đơn vị tế bào nhỏ nhất là quy phạm pháp luật.',
      },
      {
        visibility: '+',
        signature: 'hình thành qua(ban hành, thừa nhận)',
        effect: 'Hình thành bằng con đường Nhà nước ban hành mới hoặc thừa nhận tập quán, án lệ sẵn có.',
      },
    ],
    invariants: [
      'Nhà nước và pháp luật cùng ra đời và tồn tại song hành; không xuất hiện trong xã hội cộng sản nguyên thủy.',
      'Tính cưỡng chế nhà nước là ưu thế nổi bật giúp phân biệt pháp luật với đạo đức hay tập quán thông thường.',
      'Mỗi kiểu pháp luật đều phản ánh đồng thời tính giai cấp và giá trị xã hội.',
    ],
    x: 744,
    y: 90,
    w: 364,
    h: 196,
  },
  {
    id: 'HinhThucPhapLuat',
    moduleId: 'module-phap-luat',
    stereotype: 'Abstract',
    visibility: 'public',
    name: 'Hình thức pháp luật',
    codeName: 'HinhThucPhapLuat',
    summary:
      'Phương thức tồn tại và biểu hiện ra bên ngoài của ý chí nhà nước dưới dạng nguồn pháp luật hợp pháp.',
    attributes: [
      {
        visibility: '+',
        name: 'tập quán pháp',
        type: 'Nguồn cổ điển',
        note: 'Hình thức xuất hiện sớm nhất; Nhà nước thừa nhận tập quán sẵn có thành quy tắc bắt buộc.',
      },
      {
        visibility: '+',
        name: 'tiền lệ pháp',
        type: 'Án lệ xét xử',
        note: 'Thừa nhận bản án, quyết định xét xử trước đó làm khuôn mẫu cho vụ việc tương tự.',
      },
      {
        visibility: '+',
        name: 'văn bản quy phạm',
        type: 'Nguồn chủ yếu',
        note: 'Hình thức phổ biến và giữ vai trò chủ yếu trong hệ thống pháp luật Việt Nam hiện nay.',
      },
    ],
    methods: [
      {
        visibility: '+',
        signature: 'cung cấp nguồn chính thức()',
        effect: 'Xác định căn cứ pháp lý hợp lệ để giải quyết các quan hệ và tranh chấp trong xã hội.',
      },
    ],
    invariants: [
      'Cần phân biệt rạch ròi kiểu pháp luật (bản chất giai cấp) với hình thức pháp luật (nguồn biểu hiện).',
      'Việt Nam chủ yếu sử dụng văn bản quy phạm pháp luật, đồng thời có kết hợp án lệ và tập quán pháp.',
    ],
    x: 744,
    y: 356,
    w: 364,
    h: 176,
  },

  // ==================== MIỀN 3: QUY PHẠM VÀ VĂN BẢN ====================
  {
    id: 'VanBanQuyPhamPhapLuat',
    moduleId: 'module-quy-pham',
    stereotype: 'Class',
    visibility: 'public',
    name: 'Văn bản quy phạm pháp luật',
    codeName: 'VanBanQuyPhamPhapLuat',
    summary:
      'Văn bản chứa quy phạm pháp luật, được ban hành đúng thẩm quyền, hình thức, trình tự, thủ tục theo luật định.',
    attributes: [
      {
        visibility: '+',
        name: 'cấp trung ương',
        type: 'Thẩm quyền ban hành',
        note: 'Quốc hội (Hiến pháp, Luật, Nghị quyết); Ủy ban Thường vụ Quốc hội (Pháp lệnh, Nghị quyết); Chính phủ (Nghị định); Thủ tướng Chính phủ (Quyết định); Bộ trưởng (Thông tư).',
      },
      {
        visibility: '+',
        name: 'cấp địa phương',
        type: 'Nghị quyết | Quyết định',
        note: 'Hội đồng nhân dân ban hành Nghị quyết; Ủy ban nhân dân ban hành Quyết định.',
      },
      {
        visibility: '+',
        name: 'hiệu lực ba phương diện',
        type: 'Thời gian, không gian, đối tượng',
        note: 'Xác định thời điểm có hiệu lực, phạm vi lãnh thổ và nhóm chủ thể chịu sự điều chỉnh.',
      },
    ],
    methods: [
      {
        visibility: '+',
        signature: 'ưu tiên áp dụng khi xung đột()',
        effect:
          'Ưu tiên văn bản có hiệu lực pháp lý cao hơn; cùng cấp thì ưu tiên văn bản ban hành sau; ưu tiên luật chuyên ngành và điều ước quốc tế.',
      },
      {
        visibility: '+',
        signature: 'hồi tố có lợi()',
        effect: 'Chỉ áp dụng hiệu lực trở về trước trong trường hợp thật cần thiết và có lợi cho đối tượng.',
      },
    ],
    invariants: [
      'Hiến pháp do Quốc hội ban hành và có hiệu lực pháp lý cao nhất trong hệ thống văn bản.',
      'Văn bản quy phạm pháp luật phải chứa quy tắc xử sự chung, áp dụng nhiều lần trong thực tiễn.',
    ],
    x: 1240,
    y: 90,
    w: 672,
    h: 156,
  },
  {
    id: 'QuyPhamPhapLuat',
    moduleId: 'module-quy-pham',
    stereotype: 'Class',
    visibility: 'public',
    isCoreLoop: true,
    name: 'Quy phạm pháp luật',
    codeName: 'QuyPhamPhapLuat',
    summary:
      'Quy tắc xử sự chung mang tính bắt buộc do Nhà nước đặt ra hoặc thừa nhận và bảo đảm thực hiện; tế bào cơ bản của pháp luật.',
    attributes: [
      {
        visibility: '-',
        name: 'giả định',
        type: 'Giả định',
        refNodeId: 'GiaDinh',
        note: 'Bộ phận xác định chủ thể, điều kiện và hoàn cảnh áp dụng.',
      },
      {
        visibility: '-',
        name: 'quy định',
        type: 'Quy định',
        refNodeId: 'QuyDinh',
        note: 'Bộ phận nêu quyền, nghĩa vụ hoặc cách xử sự của chủ thể.',
      },
      {
        visibility: '+',
        name: 'chế tài',
        type: 'Chế tài',
        refNodeId: 'CheTai',
        note: 'Bộ phận dự kiến hậu quả pháp lý bất lợi khi chủ thể không tuân thủ.',
      },
      {
        visibility: '+',
        name: 'phân loại',
        type: 'Mệnh lệnh | Xử sự | Nội dung',
        note: 'Chia theo tính chất mệnh lệnh (dứt khoát, không dứt khoát, hướng dẫn), cách xử sự và cách thể hiện nội dung.',
      },
    ],
    methods: [
      {
        visibility: '+',
        signature: 'điều chỉnh(quan hệ)',
        refNodeIds: ['QuanHePhapLuat'],
        effect: 'Trực tiếp tạo khuôn mẫu quyền và nghĩa vụ cho các quan hệ xã hội trở thành quan hệ pháp luật.',
      },
      {
        visibility: '+',
        signature: 'dự liệu điều kiện(sự kiện)',
        refNodeIds: ['SuKienPhapLy'],
        effect: 'Gắn điều kiện trong giả định với các sự kiện thực tế làm phát sinh hệ quả pháp lý.',
      },
    ],
    invariants: [
      'Cấu trúc đầy đủ gồm ba bộ phận: giả định, quy định và chế tài.',
      'Một quy phạm pháp luật có thể được phân loại đồng thời theo nhiều căn cứ khác nhau.',
    ],
    x: 1388,
    y: 294,
    w: 376,
    h: 174,
  },
  {
    id: 'CheTai',
    moduleId: 'module-quy-pham',
    stereotype: 'Component',
    visibility: 'public',
    name: 'Chế tài',
    codeName: 'CheTai',
    summary:
      'Bộ phận của quy phạm pháp luật dự kiến các biện pháp tác động bất lợi mà Nhà nước sẽ áp dụng đối với chủ thể vi phạm.',
    attributes: [
      {
        visibility: '+',
        name: 'bốn loại chính',
        type: 'Hình sự | Hành chính | Dân sự | Kỷ luật',
        note: 'Tương ứng với bốn loại trách nhiệm pháp lý trong hệ thống pháp luật.',
      },
    ],
    methods: [
      {
        visibility: '+',
        signature: 'cung cấp nội dung(trách nhiệm)',
        refNodeIds: ['TrachNhiemPhapLy'],
        effect: 'Quy định trực tiếp loại và mức độ trách nhiệm pháp lý mà cơ quan có thẩm quyền áp dụng.',
      },
    ],
    invariants: [
      'Nội dung của trách nhiệm pháp lý luôn được quy định trước trong bộ phận chế tài của quy phạm pháp luật.',
      'Chế tài hình sự chỉ áp dụng đối với hành vi phạm tội do Bộ luật Hình sự quy định.',
    ],
    x: 1232,
    y: 520,
    w: 218,
    h: 158,
  },
  {
    id: 'GiaDinh',
    moduleId: 'module-quy-pham',
    stereotype: 'Component',
    visibility: 'internal',
    name: 'Giả định',
    codeName: 'GiaDinh',
    summary:
      'Bộ phận xác định phạm vi tác động của quy phạm pháp luật bằng việc nêu rõ chủ thể và hoàn cảnh cụ thể.',
    attributes: [
      {
        visibility: '#',
        name: 'phạm vi',
        type: 'Ai và hoàn cảnh nào',
        note: 'Trả lời câu hỏi “Ai, trong điều kiện, hoàn cảnh nào?”.',
      },
    ],
    methods: [
      {
        visibility: '#',
        signature: 'lọc chủ thể, hoàn cảnh()',
        effect: 'Xác định đúng đối tượng chịu sự điều chỉnh trước khi áp dụng quy tắc xử sự.',
      },
    ],
    invariants: [
      'Mọi quy phạm pháp luật điều chỉnh đều cần xác định rõ chủ thể và điều kiện hoàn cảnh trong phần giả định.',
    ],
    x: 1472,
    y: 520,
    w: 218,
    h: 158,
  },
  {
    id: 'QuyDinh',
    moduleId: 'module-quy-pham',
    stereotype: 'Component',
    visibility: 'internal',
    name: 'Quy định',
    codeName: 'QuyDinh',
    summary:
      'Bộ phận cốt lõi nêu cách thức xử sự mà chủ thể được phép làm, buộc phải làm hoặc bị cấm làm.',
    attributes: [
      {
        visibility: '#',
        name: 'ba dạng xử sự',
        type: 'Bắt buộc | Cấm | Tùy nghi',
        note: 'Bắt buộc làm; cấm thực hiện hành vi; hoặc tùy nghi lựa chọn phương án xử sự.',
      },
    ],
    methods: [
      {
        visibility: '#',
        signature: 'xác định quyền, nghĩa vụ()',
        effect: 'Chuyển hóa mệnh lệnh của Nhà nước thành khuôn mẫu quyền và nghĩa vụ cụ thể.',
      },
    ],
    invariants: [
      'Quy định tùy nghi cho phép chủ thể tự do lựa chọn cách xử sự trong giới hạn pháp luật cho phép.',
    ],
    x: 1712,
    y: 520,
    w: 210,
    h: 158,
  },

  // ==================== MIỀN 4: QUAN HỆ PHÁP LUẬT ====================
  {
    id: 'SuKienPhapLy',
    moduleId: 'module-quan-he',
    stereotype: 'Event',
    visibility: 'public',
    name: 'Sự kiện pháp lý',
    codeName: 'SuKienPhapLy',
    summary:
      'Những tình huống, sự kiện thực tế được pháp luật gắn với việc làm phát sinh, thay đổi hoặc chấm dứt quan hệ pháp luật.',
    attributes: [
      {
        visibility: '+',
        name: 'theo ý chí',
        type: 'Sự biến | Hành vi',
        note: 'Sự biến (không phụ thuộc ý chí con người, như thiên tai, qua đời) và hành vi (hợp pháp hoặc bất hợp pháp).',
      },
      {
        visibility: '+',
        name: 'theo hậu quả',
        type: 'Phát sinh | Thay đổi | Chấm dứt',
        note: 'Tác động trực tiếp đến vòng đời của một quan hệ pháp luật cụ thể.',
      },
    ],
    methods: [
      {
        visibility: '+',
        signature: 'kích hoạt(quan hệ)',
        refNodeIds: ['QuanHePhapLuat'],
        effect: 'Đóng vai trò cầu nối chuyển quy phạm pháp luật từ trạng thái tĩnh sang quan hệ pháp luật cụ thể.',
      },
    ],
    invariants: [
      'Một sự kiện thực tế chỉ trở thành sự kiện pháp lý khi được quy phạm pháp luật dự liệu và gắn với hệ quả pháp lý.',
      'Vi phạm pháp luật chính là một dạng hành vi pháp lý bất hợp pháp.',
    ],
    x: 788,
    y: 824,
    w: 278,
    h: 172,
  },
  {
    id: 'QuanHePhapLuat',
    moduleId: 'module-quan-he',
    stereotype: 'Class',
    visibility: 'public',
    isCoreLoop: true,
    name: 'Quan hệ pháp luật',
    codeName: 'QuanHePhapLuat',
    summary:
      'Quan hệ xã hội được quy phạm pháp luật điều chỉnh, trong đó các bên có quyền và nghĩa vụ pháp lý được Nhà nước bảo đảm thực hiện.',
    attributes: [
      {
        visibility: '+',
        name: 'chủ thể',
        type: 'Chủ thể quan hệ',
        refNodeId: 'ChuTheQuanHe',
        note: 'Các bên cá nhân hoặc tổ chức tham gia quan hệ pháp luật.',
      },
      {
        visibility: '-',
        name: 'nội dung',
        type: 'Nội dung quan hệ',
        refNodeId: 'NoiDungQuanHe',
        note: 'Tổng hợp quyền chủ thể và nghĩa vụ pháp lý tương ứng giữa các bên.',
      },
      {
        visibility: '-',
        name: 'khách thể',
        type: 'Khách thể quan hệ',
        refNodeId: 'KhachTheQuanHe',
        note: 'Lợi ích vật chất, tinh thần hoặc hành vi mà các chủ thể hướng tới.',
      },
    ],
    methods: [
      {
        visibility: '+',
        signature: 'đối chiếu xâm hại(vi phạm)',
        refNodeIds: ['ViPhamPhapLuat'],
        effect: 'Khi nghĩa vụ pháp lý trong quan hệ bị xâm hại bởi hành vi trái pháp luật có lỗi thì phát sinh vi phạm pháp luật.',
      },
    ],
    invariants: [
      'Quy phạm pháp luật là cơ sở trực tiếp để hình thành quan hệ pháp luật.',
      'Quan hệ pháp luật luôn mang tính cụ thể, xác định về chủ thể, quyền và nghĩa vụ.',
    ],
    x: 1144,
    y: 820,
    w: 344,
    h: 184,
  },
  {
    id: 'NoiDungQuanHe',
    moduleId: 'module-quan-he',
    stereotype: 'Component',
    visibility: 'internal',
    name: 'Nội dung quan hệ',
    codeName: 'NoiDungQuanHe',
    summary:
      'Cặp phạm trù tương ứng không tách rời gồm quyền của chủ thể và nghĩa vụ pháp lý của các bên tham gia.',
    attributes: [
      {
        visibility: '#',
        name: 'quyền chủ thể',
        type: 'Khả năng xử sự',
        note: 'Khả năng xử sự của chủ thể được pháp luật cho phép và bảo vệ (tự thực hiện, yêu cầu bên kia, nhờ Nhà nước bảo vệ).',
      },
      {
        visibility: '#',
        name: 'nghĩa vụ pháp lý',
        type: 'Bắt buộc xử sự',
        note: 'Cách xử sự bắt buộc mà chủ thể phải thực hiện hoặc kiềm chế nhằm đáp ứng quyền của bên kia.',
      },
    ],
    methods: [
      {
        visibility: '#',
        signature: 'ràng buộc hai chiều()',
        effect: 'Quyền của bên này thường tương ứng với nghĩa vụ pháp lý của bên kia.',
      },
    ],
    invariants: [
      'Không có quyền chủ thể tách rời hoàn toàn khỏi nghĩa vụ pháp lý và sự bảo đảm của Nhà nước.',
    ],
    x: 1572,
    y: 824,
    w: 346,
    h: 168,
  },
  {
    id: 'ChuTheQuanHe',
    moduleId: 'module-quan-he',
    stereotype: 'Class',
    visibility: 'public',
    name: 'Chủ thể quan hệ',
    codeName: 'ChuTheQuanHe',
    summary:
      'Cá nhân hoặc tổ chức đáp ứng đủ điều kiện năng lực chủ thể để tham gia vào quan hệ pháp luật.',
    attributes: [
      {
        visibility: '+',
        name: 'cá nhân',
        type: 'Công dân | Người nước ngoài | Không quốc tịch',
        note: 'Bao gồm công dân Việt Nam, người nước ngoài và người không quốc tịch.',
      },
      {
        visibility: '+',
        name: 'tổ chức',
        type: 'Pháp nhân | Tổ chức khác',
        note: 'Pháp nhân (thương mại, phi thương mại theo Bộ luật Dân sự) và tổ chức không có tư cách pháp nhân.',
      },
      {
        visibility: '-',
        name: 'năng lực',
        type: 'Năng lực chủ thể',
        refNodeId: 'NangLucChuThe',
        note: 'Điều kiện bắt buộc gồm năng lực pháp luật và năng lực hành vi.',
      },
    ],
    methods: [
      {
        visibility: '+',
        signature: 'chịu trách nhiệm khi(vi phạm)',
        refNodeIds: ['ViPhamPhapLuat'],
        effect: 'Chỉ chủ thể có năng lực trách nhiệm pháp lý mới trở thành chủ thể của vi phạm pháp luật.',
      },
    ],
    invariants: [
      'Chủ thể của quan hệ pháp luật luôn thuộc hai nhóm cơ bản: cá nhân và tổ chức.',
      'Điều kiện để một tổ chức có tư cách pháp nhân được quy định tại Bộ luật Dân sự.',
    ],
    x: 788,
    y: 1072,
    w: 296,
    h: 182,
  },
  {
    id: 'NangLucChuThe',
    moduleId: 'module-quan-he',
    stereotype: 'Component',
    visibility: 'internal',
    name: 'Năng lực chủ thể',
    codeName: 'NangLucChuThe',
    summary:
      'Khả năng pháp lý của cá nhân, tổ chức được hưởng quyền, gánh nghĩa vụ và tự mình thực hiện chúng.',
    attributes: [
      {
        visibility: '#',
        name: 'năng lực pháp luật',
        type: 'Có quyền và nghĩa vụ',
        note: 'Khả năng có quyền và nghĩa vụ pháp lý do Nhà nước quy định; cá nhân có từ khi sinh ra.',
      },
      {
        visibility: '#',
        name: 'năng lực hành vi',
        type: 'Tự xác lập và thực hiện',
        note: 'Khả năng bằng hành vi của mình xác lập, thực hiện quyền và nghĩa vụ; phụ thuộc độ tuổi và nhận thức.',
      },
    ],
    methods: [
      {
        visibility: '#',
        signature: 'kiểm tra điều kiện tham gia()',
        effect: 'Đánh giá mức độ năng lực pháp luật và năng lực hành vi tương ứng của chủ thể.',
      },
    ],
    invariants: [
      'Năng lực chủ thể luôn gồm hai bộ phận thống nhất: năng lực pháp luật và năng lực hành vi.',
    ],
    x: 1152,
    y: 1080,
    w: 332,
    h: 172,
  },
  {
    id: 'KhachTheQuanHe',
    moduleId: 'module-quan-he',
    stereotype: 'Component',
    visibility: 'internal',
    name: 'Khách thể quan hệ',
    codeName: 'KhachTheQuanHe',
    summary:
      'Cái mà các chủ thể quan hệ pháp luật mong muốn đạt được và hướng tới khi tham gia quan hệ.',
    attributes: [
      {
        visibility: '#',
        name: 'ba nhóm lợi ích',
        type: 'Vật chất | Tinh thần | Hành vi',
        note: 'Tài sản, tiền bạc; danh dự, quyền tác giả; hoặc hành vi phục vụ của chủ thể khác.',
      },
    ],
    methods: [
      {
        visibility: '#',
        signature: 'định hướng mục đích()',
        effect: 'Phản ánh động lực, mục tiêu lợi ích thúc đẩy các chủ thể xác lập quan hệ pháp luật.',
      },
    ],
    invariants: [
      'Khách thể là cầu nối lợi ích giải thích vì sao các chủ thể tham gia quan hệ pháp luật.',
    ],
    x: 1572,
    y: 1080,
    w: 346,
    h: 172,
  },

  // ==================== MIỀN 5: VI PHẠM VÀ TRÁCH NHIỆM ====================
  {
    id: 'TrachNhiemPhapLy',
    moduleId: 'module-vi-pham',
    stereotype: 'Class',
    visibility: 'public',
    isCoreLoop: true,
    name: 'Trách nhiệm pháp lý',
    codeName: 'TrachNhiemPhapLy',
    summary:
      'Hậu quả pháp lý bất lợi mà Nhà nước áp dụng buộc chủ thể vi phạm pháp luật phải gánh chịu theo quy trình luật định.',
    attributes: [
      {
        visibility: '+',
        name: 'bốn loại',
        type: 'Hình sự | Hành chính | Dân sự | Kỷ luật',
        note: 'Hình sự (Tòa án tuyên phạt tù); Hành chính (phạt tiền, xử phạt); Dân sự (bồi thường thiệt hại); Kỷ luật (cơ quan xử lý).',
      },
      {
        visibility: '+',
        name: 'căn cứ nội dung',
        type: 'Chế tài',
        refNodeId: 'CheTai',
        note: 'Nội dung và mức áp dụng trách nhiệm pháp lý lấy từ bộ phận chế tài.',
      },
    ],
    methods: [
      {
        visibility: '+',
        signature: 'truy cứu theo(vi phạm)',
        refNodeIds: ['ViPhamPhapLuat'],
        effect: 'Chỉ phát sinh khi có vi phạm pháp luật làm cơ sở duy nhất.',
      },
      {
        visibility: '+',
        signature: 'nhờ Nhà nước cưỡng chế()',
        refNodeIds: ['NhaNuoc'],
        effect: 'Thực thi thông qua cơ quan nhà nước có thẩm quyền theo trình tự, thủ tục pháp luật.',
      },
    ],
    invariants: [
      'Vi phạm pháp luật là cơ sở thực tế duy nhất làm phát sinh trách nhiệm pháp lý.',
      'Trách nhiệm hình sự chỉ do Tòa án áp dụng bằng bản án có hiệu lực pháp luật.',
    ],
    x: 60,
    y: 690,
    w: 292,
    h: 196,
  },
  {
    id: 'ViPhamPhapLuat',
    moduleId: 'module-vi-pham',
    stereotype: 'Class',
    visibility: 'public',
    isCoreLoop: true,
    name: 'Vi phạm pháp luật',
    codeName: 'ViPhamPhapLuat',
    summary:
      'Hành vi xác định của con người, trái pháp luật, có lỗi, do chủ thể có năng lực trách nhiệm pháp lý thực hiện.',
    attributes: [
      {
        visibility: '+',
        name: 'bốn dấu hiệu',
        type: 'Hành vi, trái pháp luật, có lỗi, có năng lực',
        note: 'Suy nghĩ chưa bộc lộ thành hành động cụ thể không bị xem là vi phạm pháp luật.',
      },
      {
        visibility: '-',
        name: 'mặt khách quan',
        type: 'Mặt khách quan',
        refNodeId: 'MatKhachQuan',
        note: 'Biểu hiện ra bên ngoài của vi phạm pháp luật.',
      },
      {
        visibility: '-',
        name: 'mặt chủ quan',
        type: 'Mặt chủ quan',
        refNodeId: 'MatChuQuan',
        note: 'Trạng thái tâm lý bên trong gồm lỗi, động cơ, mục đích.',
      },
      {
        visibility: '+',
        name: 'bốn loại vi phạm',
        type: 'Hình sự | Hành chính | Dân sự | Kỷ luật',
        note: 'Phân loại theo tính chất và mức độ nguy hiểm cho xã hội.',
      },
    ],
    methods: [
      {
        visibility: '+',
        signature: 'làm phát sinh(trách nhiệm)',
        refNodeIds: ['TrachNhiemPhapLy'],
        effect: 'Kích hoạt nghĩa vụ gánh chịu trách nhiệm pháp lý tương ứng.',
      },
    ],
    invariants: [
      'Cấu thành vi phạm pháp luật luôn gồm đủ bốn yếu tố: mặt khách quan, mặt chủ quan, chủ thể và khách thể.',
      'Mọi tội phạm đều là vi phạm pháp luật hình sự, nhưng không phải mọi vi phạm pháp luật đều là tội phạm.',
    ],
    x: 392,
    y: 748,
    w: 274,
    h: 196,
  },
  {
    id: 'MatKhachQuan',
    moduleId: 'module-vi-pham',
    stereotype: 'Component',
    visibility: 'internal',
    name: 'Mặt khách quan',
    codeName: 'MatKhachQuan',
    summary:
      'Những biểu hiện ra bên ngoài của vi phạm pháp luật có thể nhận biết trực tiếp trong thực tế.',
    attributes: [
      {
        visibility: '#',
        name: 'ba yếu tố cơ bản',
        type: 'Hành vi, hậu quả, nhân quả',
        note: 'Hành vi trái pháp luật, hậu quả thiệt hại cho xã hội và mối quan hệ nhân quả giữa hành vi với hậu quả.',
      },
      {
        visibility: '#',
        name: 'yếu tố khác',
        type: 'Thời gian, địa điểm, công cụ',
        note: 'Hoàn cảnh, phương tiện, thủ đoạn thực hiện hành vi.',
      },
    ],
    methods: [
      {
        visibility: '#',
        signature: 'chứng minh hiện tượng bên ngoài()',
        effect: 'Xác lập hành vi trái pháp luật và thiệt hại thực tế xảy ra.',
      },
    ],
    invariants: [
      'Không có hành vi biểu hiện ra bên ngoài thì không cấu thành vi phạm pháp luật.',
    ],
    x: 60,
    y: 1068,
    w: 286,
    h: 184,
  },
  {
    id: 'MatChuQuan',
    moduleId: 'module-vi-pham',
    stereotype: 'Component',
    visibility: 'internal',
    name: 'Mặt chủ quan',
    codeName: 'MatChuQuan',
    summary:
      'Thái độ tâm lý bên trong của chủ thể đối với hành vi trái pháp luật và hậu quả do hành vi đó gây ra.',
    attributes: [
      {
        visibility: '#',
        name: 'bốn hình thái lỗi',
        type: 'Cố ý (2) | Vô ý (2)',
        note: 'Lỗi cố ý (trực tiếp, gián tiếp) và lỗi vô ý (vì quá tự tin, do cẩu thả).',
      },
      {
        visibility: '#',
        name: 'động cơ, mục đích',
        type: 'Nguyên nhân và kết quả',
        note: 'Động cơ là động lực thúc đẩy bên trong; mục đích là kết quả trong ý thức mà chủ thể hướng tới.',
      },
    ],
    methods: [
      {
        visibility: '#',
        signature: 'phân loại lỗi()',
        effect: 'Phân biệt cố ý trực tiếp, cố ý gián tiếp, vô ý vì quá tự tin và vô ý do cẩu thả.',
      },
    ],
    invariants: [
      'Lỗi là yếu tố bắt buộc trong mặt chủ quan của mọi vi phạm pháp luật.',
      'Động cơ trả lời câu hỏi “vì sao làm”, còn mục đích trả lời “làm để đạt kết quả gì”.',
    ],
    x: 380,
    y: 1068,
    w: 286,
    h: 184,
  },
];

export const MINDMAP_EDGES = [
  // ==================== GLOBAL 6-EDGE CLOSED CORE LOOP ====================
  {
    id: 'loop-1',
    from: 'NhaNuoc',
    to: 'PhapLuat',
    fromSide: 'right',
    toSide: 'left',
    kind: 'association',
    label: 'ban hành và bảo đảm',
    isCoreLoop: true,
    explanation:
      'Nhà nước đặt ra hoặc thừa nhận pháp luật và bảo đảm thực hiện bằng quyền lực nhà nước.',
  },
  {
    id: 'loop-2',
    from: 'PhapLuat',
    to: 'QuyPhamPhapLuat',
    fromSide: 'right',
    toSide: 'left',
    kind: 'aggregation',
    label: 'cấu thành từ tế bào',
    isCoreLoop: true,
    explanation:
      'Hệ thống pháp luật được tổ chức từ các đơn vị tế bào cơ bản là quy phạm pháp luật.',
  },
  {
    id: 'loop-3',
    from: 'QuyPhamPhapLuat',
    to: 'QuanHePhapLuat',
    fromSide: 'bottom',
    toSide: 'top',
    kind: 'association',
    label: 'điều chỉnh trực tiếp',
    isCoreLoop: true,
    curveOffset: 76,
    explanation:
      'Quy phạm pháp luật là cơ sở trực tiếp biến quan hệ xã hội thành quan hệ pháp luật có quyền và nghĩa vụ cụ thể.',
  },
  {
    id: 'loop-4',
    from: 'QuanHePhapLuat',
    to: 'ViPhamPhapLuat',
    fromSide: 'left',
    toSide: 'right',
    kind: 'dependency',
    label: 'xâm hại nghĩa vụ',
    isCoreLoop: true,
    explanation:
      'Khi chủ thể có lỗi xâm hại nghĩa vụ pháp lý trong quan hệ pháp luật thì hành vi trở thành vi phạm pháp luật.',
  },
  {
    id: 'loop-5',
    from: 'ViPhamPhapLuat',
    to: 'TrachNhiemPhapLy',
    fromSide: 'left',
    toSide: 'right',
    kind: 'association',
    label: 'cơ sở duy nhất',
    isCoreLoop: true,
    explanation:
      'Vi phạm pháp luật là cơ sở thực tế duy nhất làm phát sinh trách nhiệm pháp lý.',
  },
  {
    id: 'loop-6',
    from: 'TrachNhiemPhapLy',
    to: 'NhaNuoc',
    fromSide: 'top',
    toSide: 'bottom',
    kind: 'association',
    label: 'cưỡng chế khôi phục',
    isCoreLoop: true,
    explanation:
      'Nhà nước sử dụng bộ máy cưỡng chế thực thi trách nhiệm pháp lý, khôi phục trật tự pháp luật và khép kín vòng nhân quả.',
  },

  // ==================== INTERNAL ENCAPSULATED EDGES ====================
  {
    id: 'm1-hinhthuc',
    from: 'NhaNuoc',
    to: 'HinhThucNhaNuoc',
    fromSide: 'bottom',
    toSide: 'top',
    kind: 'composition',
    label: 'hình thức tổ chức',
    explanation: 'Hình thức Nhà nước là bộ phận cấu thành nội tại của mỗi Nhà nước.',
  },
  {
    id: 'm1-bomay',
    from: 'NhaNuoc',
    to: 'BoMayNhaNuoc',
    fromSide: 'bottom',
    toSide: 'top',
    kind: 'composition',
    label: 'bộ máy thực thi',
    explanation: 'Bộ máy Nhà nước đóng gói hệ thống cơ quan quyền lực, hành pháp và tư pháp.',
  },
  {
    id: 'm1-kieu',
    from: 'NhaNuoc',
    to: 'KieuLichSu',
    fromSide: 'right',
    toSide: 'left',
    kind: 'association',
    label: 'thuộc kiểu lịch sử',
    explanation: 'Mỗi Nhà nước thuộc một trong bốn kiểu lịch sử tương ứng với hình thái kinh tế - xã hội.',
  },
  {
    id: 'm2-hinhthuc',
    from: 'PhapLuat',
    to: 'HinhThucPhapLuat',
    fromSide: 'bottom',
    toSide: 'top',
    kind: 'composition',
    label: 'biểu hiện qua nguồn',
    explanation: 'Hình thức pháp luật là phương thức tồn tại bên ngoài của nội dung pháp luật.',
  },
  {
    id: 'm3-vanban',
    from: 'VanBanQuyPhamPhapLuat',
    to: 'QuyPhamPhapLuat',
    fromSide: 'bottom',
    toSide: 'top',
    kind: 'aggregation',
    label: 'chứa đựng quy tắc',
    explanation: 'Văn bản quy phạm pháp luật là vỏ chứa nhiều quy phạm pháp luật có hiệu lực bắt buộc chung.',
  },
  {
    id: 'm3-chetai',
    from: 'QuyPhamPhapLuat',
    to: 'CheTai',
    fromSide: 'bottom',
    toSide: 'top',
    kind: 'composition',
    label: 'bộ phận chế tài',
    explanation: 'Chế tài dự kiến hậu quả pháp lý bất lợi khi chủ thể vi phạm quy phạm.',
  },
  {
    id: 'm3-giadinh',
    from: 'QuyPhamPhapLuat',
    to: 'GiaDinh',
    fromSide: 'bottom',
    toSide: 'top',
    kind: 'composition',
    label: 'bộ phận giả định',
    explanation: 'Giả định xác định ai và trong hoàn cảnh nào chịu tác động của quy phạm.',
  },
  {
    id: 'm3-quydinh',
    from: 'QuyPhamPhapLuat',
    to: 'QuyDinh',
    fromSide: 'bottom',
    toSide: 'top',
    kind: 'composition',
    label: 'bộ phận quy định',
    explanation: 'Quy định nêu quy tắc xử sự bắt buộc, cấm đoán hoặc tùy nghi.',
  },
  {
    id: 'm4-sukien',
    from: 'SuKienPhapLy',
    to: 'QuanHePhapLuat',
    fromSide: 'right',
    toSide: 'left',
    kind: 'association',
    label: 'phát sinh / chấm dứt',
    explanation: 'Sự kiện pháp lý làm phát sinh, thay đổi hoặc chấm dứt quan hệ pháp luật.',
  },
  {
    id: 'm4-chuthe',
    from: 'QuanHePhapLuat',
    to: 'ChuTheQuanHe',
    fromSide: 'bottom',
    toSide: 'left',
    kind: 'composition',
    label: 'các bên tham gia',
    explanation: 'Chủ thể là thành phần cấu tạo không thể thiếu của quan hệ pháp luật.',
  },
  {
    id: 'm4-noidung',
    from: 'QuanHePhapLuat',
    to: 'NoiDungQuanHe',
    fromSide: 'right',
    toSide: 'left',
    kind: 'composition',
    label: 'quyền và nghĩa vụ',
    explanation: 'Nội dung quan hệ pháp luật gồm quyền chủ thể và nghĩa vụ pháp lý.',
  },
  {
    id: 'm4-khachthe',
    from: 'QuanHePhapLuat',
    to: 'KhachTheQuanHe',
    fromSide: 'bottom',
    toSide: 'top',
    kind: 'composition',
    label: 'lợi ích hướng tới',
    explanation: 'Khách thể là lợi ích vật chất, tinh thần hoặc hành vi mà các bên hướng tới.',
  },
  {
    id: 'm4-nangluc',
    from: 'ChuTheQuanHe',
    to: 'NangLucChuThe',
    fromSide: 'right',
    toSide: 'left',
    kind: 'composition',
    label: 'điều kiện chủ thể',
    explanation: 'Năng lực chủ thể gồm năng lực pháp luật và năng lực hành vi.',
  },
  {
    id: 'm5-khachquan',
    from: 'ViPhamPhapLuat',
    to: 'MatKhachQuan',
    fromSide: 'bottom',
    toSide: 'top',
    kind: 'composition',
    label: 'biểu hiện bên ngoài',
    explanation: 'Mặt khách quan phản ánh hành vi trái pháp luật, hậu quả và quan hệ nhân quả.',
  },
  {
    id: 'm5-chuquan',
    from: 'ViPhamPhapLuat',
    to: 'MatChuQuan',
    fromSide: 'bottom',
    toSide: 'top',
    kind: 'composition',
    label: 'tâm lý bên trong',
    explanation: 'Mặt chủ quan phản ánh lỗi, động cơ và mục đích của chủ thể vi phạm.',
  },

  // ==================== PUBLIC-INTERFACE CROSS-MODULE EDGES ====================
  {
    id: 'cross-pl-kieu',
    from: 'PhapLuat',
    to: 'KieuLichSu',
    fromSide: 'left',
    toSide: 'right',
    kind: 'association',
    label: 'tương ứng kiểu',
    explanation: 'Pháp luật mang bản chất giai cấp tương ứng với bốn kiểu Nhà nước trong lịch sử.',
  },
  {
    id: 'cross-vb-ht',
    from: 'VanBanQuyPhamPhapLuat',
    to: 'HinhThucPhapLuat',
    fromSide: 'left',
    toSide: 'right',
    kind: 'inheritance',
    label: 'hình thức chủ yếu',
    explanation: 'Văn bản quy phạm pháp luật là dạng cụ thể chủ yếu của hình thức pháp luật ở Việt Nam.',
  },
  {
    id: 'cross-qp-sk',
    from: 'QuyPhamPhapLuat',
    to: 'SuKienPhapLy',
    fromSide: 'bottom',
    toSide: 'top',
    kind: 'dependency',
    label: 'dự liệu điều kiện',
    curveOffset: -72,
    explanation: 'Sự kiện thực tế chỉ trở thành sự kiện pháp lý khi được quy phạm pháp luật dự liệu.',
  },
  {
    id: 'cross-ct-tn',
    from: 'CheTai',
    to: 'TrachNhiemPhapLy',
    fromSide: 'left',
    toSide: 'right',
    kind: 'association',
    label: 'quy định nội dung chế tài',
    waypoints: [
      [1184, 596],
      [718, 596],
      [428, 618],
    ],
    explanation: 'Chế tài trong quy phạm pháp luật xác định trước nội dung và mức độ trách nhiệm pháp lý.',
  },
  {
    id: 'cross-vp-sk',
    from: 'ViPhamPhapLuat',
    to: 'SuKienPhapLy',
    fromSide: 'right',
    toSide: 'left',
    kind: 'inheritance',
    label: 'hành vi bất hợp pháp',
    explanation: 'Vi phạm pháp luật là một trường hợp cụ thể của sự kiện pháp lý thuộc nhóm hành vi bất hợp pháp.',
  },
  {
    id: 'cross-chuthe-vp',
    from: 'ChuTheQuanHe',
    to: 'ViPhamPhapLuat',
    fromSide: 'left',
    toSide: 'right',
    kind: 'dependency',
    label: 'năng lực chịu trách nhiệm',
    explanation: 'Chủ thể tham gia quan hệ pháp luật khi có năng lực trách nhiệm pháp lý mới có thể là chủ thể vi phạm.',
  },
];

function rectsOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export function validateMindmapClosure() {
  const errors = [];
  const moduleById = new Map();
  for (const mod of MINDMAP_MODULES) {
    if (moduleById.has(mod.id)) errors.push(`Trùng mã miền: ${mod.id}`);
    moduleById.set(mod.id, mod);
    if (mod.x < 0 || mod.y < 0 || mod.x + mod.w > CANVAS.width || mod.y + mod.h > CANVAS.height) {
      errors.push(`Miền ${mod.id} vượt ngoài khung canvas.`);
    }
  }

  for (let i = 0; i < MINDMAP_MODULES.length; i++) {
    for (let j = i + 1; j < MINDMAP_MODULES.length; j++) {
      if (rectsOverlap(MINDMAP_MODULES[i], MINDMAP_MODULES[j])) {
        errors.push(`Hai miền chồng lấn hình học: ${MINDMAP_MODULES[i].id} và ${MINDMAP_MODULES[j].id}`);
      }
    }
  }

  const nodeById = new Map();
  for (const node of MINDMAP_NODES) {
    if (nodeById.has(node.id)) errors.push(`Trùng mã lớp: ${node.id}`);
    nodeById.set(node.id, node);
    const mod = moduleById.get(node.moduleId);
    if (!mod) {
      errors.push(`Lớp ${node.id} tham chiếu miền không tồn tại: ${node.moduleId}`);
    } else if (
      node.x < mod.x ||
      node.y < mod.y ||
      node.x + node.w > mod.x + mod.w ||
      node.y + node.h > mod.y + mod.h
    ) {
      errors.push(`Lớp ${node.id} vượt ngoài biên bao đóng của ${mod.id}.`);
    }
  }

  for (let i = 0; i < MINDMAP_NODES.length; i++) {
    for (let j = i + 1; j < MINDMAP_NODES.length; j++) {
      if (rectsOverlap(MINDMAP_NODES[i], MINDMAP_NODES[j])) {
        errors.push(`Hai lớp chồng lấn: ${MINDMAP_NODES[i].id} và ${MINDMAP_NODES[j].id}`);
      }
    }
  }

  let boundaryLeaks = 0;
  for (const node of MINDMAP_NODES) {
    for (const attr of node.attributes) {
      if (!attr.refNodeId) continue;
      const target = nodeById.get(attr.refNodeId);
      if (!target) {
        errors.push(`Thuộc tính ${node.id}.${attr.name} tham chiếu lớp không tồn tại: ${attr.refNodeId}`);
      } else if (target.moduleId !== node.moduleId && target.visibility !== 'public') {
        boundaryLeaks++;
        errors.push(`Rò rỉ biên đóng gói ở thuộc tính ${node.id}.${attr.name} -> ${target.id} (internal).`);
      }
    }
    for (const method of node.methods) {
      for (const refId of method.refNodeIds ?? []) {
        const target = nodeById.get(refId);
        if (!target) {
          errors.push(`Phương thức ${node.id}.${method.signature} tham chiếu lớp không tồn tại: ${refId}`);
        } else if (target.moduleId !== node.moduleId && target.visibility !== 'public') {
          boundaryLeaks++;
          errors.push(`Rò rỉ biên đóng gói ở phương thức ${node.id}.${method.signature} -> ${target.id} (internal).`);
        }
      }
    }
  }

  const edgeIds = new Set();
  let crossModuleEdges = 0;
  for (const edge of MINDMAP_EDGES) {
    if (edgeIds.has(edge.id)) errors.push(`Trùng mã liên kết: ${edge.id}`);
    edgeIds.add(edge.id);
    const fromNode = nodeById.get(edge.from);
    const toNode = nodeById.get(edge.to);
    if (!fromNode || !toNode) {
      errors.push(`Liên kết ${edge.id} có đầu mút không tồn tại.`);
      continue;
    }
    if (fromNode.moduleId !== toNode.moduleId) {
      crossModuleEdges++;
      if (fromNode.visibility !== 'public' || toNode.visibility !== 'public') {
        boundaryLeaks++;
        errors.push(`Rò rỉ biên đóng gói ở liên kết ${edge.id}: ${fromNode.id} (${fromNode.visibility}) -> ${toNode.id} (${toNode.visibility}).`);
      }
    }
  }

  // Verify global closed causal cycle covers all 5 modules
  const loopEdges = MINDMAP_EDGES.filter((edge) => edge.isCoreLoop);
  const loopModules = new Set();
  const nextByFrom = new Map();
  for (const edge of loopEdges) {
    nextByFrom.set(edge.from, edge.to);
    const fromNode = nodeById.get(edge.from);
    if (fromNode) loopModules.add(fromNode.moduleId);
  }
  let cursor = 'NhaNuoc';
  const visitedLoop = new Set();
  while (cursor && !visitedLoop.has(cursor)) {
    visitedLoop.add(cursor);
    cursor = nextByFrom.get(cursor);
  }
  if (cursor !== 'NhaNuoc' || visitedLoop.size !== loopEdges.length || loopModules.size !== MINDMAP_MODULES.length) {
    errors.push('Vòng lặp cốt lõi toàn cục chưa khép kín đầy đủ cả năm miền.');
  }

  // Verify graph connectivity (no orphan nodes)
  const adjacency = new Map(MINDMAP_NODES.map((n) => [n.id, new Set()]));
  for (const edge of MINDMAP_EDGES) {
    adjacency.get(edge.from)?.add(edge.to);
    adjacency.get(edge.to)?.add(edge.from);
  }
  const reachable = new Set();
  const queue = ['NhaNuoc'];
  while (queue.length > 0) {
    const current = queue.shift();
    if (!current || reachable.has(current)) continue;
    reachable.add(current);
    for (const neighbor of adjacency.get(current) ?? []) {
      if (!reachable.has(neighbor)) queue.push(neighbor);
    }
  }
  for (const node of MINDMAP_NODES) {
    if (!reachable.has(node.id)) errors.push(`Lớp ${node.id} bị cô lập khỏi đồ thị khép kín.`);
  }

  return {
    ok: errors.length === 0,
    errors,
    stats: {
      moduleCount: MINDMAP_MODULES.length,
      nodeCount: MINDMAP_NODES.length,
      publicCount: MINDMAP_NODES.filter((n) => n.visibility === 'public').length,
      internalCount: MINDMAP_NODES.filter((n) => n.visibility === 'internal').length,
      edgeCount: MINDMAP_EDGES.length,
      crossModuleEdges,
      boundaryLeaks,
      coreLoopModules: loopModules.size,
    },
  };
}

export function getNodeClosure(nodeId) {
  const node = MINDMAP_NODES.find((item) => item.id === nodeId);
  if (!node) return null;
  const mod = MINDMAP_MODULES.find((item) => item.id === node.moduleId) ?? null;
  const incoming = MINDMAP_EDGES.filter((edge) => edge.to === node.id);
  const outgoing = MINDMAP_EDGES.filter((edge) => edge.from === node.id);
  const neighborIds = [...new Set([
    ...incoming.map((edge) => edge.from),
    ...outgoing.map((edge) => edge.to),
  ])];
  const internalPeers = MINDMAP_NODES.filter((item) => item.moduleId === node.moduleId && item.id !== node.id);
  return { node, module: mod, incoming, outgoing, neighborIds, internalPeers };
}

export function clampMindmapViewBox(next) {
  const minW = 540;
  const maxW = CANVAS.width * 1.15;
  const w = Math.max(minW, Math.min(maxW, next.w));
  const h = (w / CANVAS.width) * CANVAS.height;
  const x = Math.max(-180, Math.min(CANVAS.width - w + 180, next.x));
  const y = Math.max(-140, Math.min(CANVAS.height - h + 140, next.y));
  return { x, y, w, h };
}

export function computePinchViewBox({ origViewBox, rect, startMid, curMid, startDist, curDist }) {
  const safeWidth = Math.max(1, rect.width);
  const safeHeight = Math.max(1, rect.height);
  const origScale = Math.min(safeWidth / origViewBox.w, safeHeight / origViewBox.h);
  const origOffsetX = rect.left + (safeWidth - origViewBox.w * origScale) / 2;
  const origOffsetY = rect.top + (safeHeight - origViewBox.h * origScale) / 2;

  const focalX = origViewBox.x + (startMid.x - origOffsetX) / origScale;
  const focalY = origViewBox.y + (startMid.y - origOffsetY) / origScale;

  const ratio = Math.max(10, startDist) / Math.max(10, curDist);
  const clampedW = Math.max(540, Math.min(CANVAS.width * 1.15, origViewBox.w * ratio));
  const clampedH = (clampedW / CANVAS.width) * CANVAS.height;

  const nextScale = Math.min(safeWidth / clampedW, safeHeight / clampedH);
  const nextOffsetX = rect.left + (safeWidth - clampedW * nextScale) / 2;
  const nextOffsetY = rect.top + (safeHeight - clampedH * nextScale) / 2;

  const nextX = focalX - (curMid.x - nextOffsetX) / nextScale;
  const nextY = focalY - (curMid.y - nextOffsetY) / nextScale;

  return clampMindmapViewBox({ x: nextX, y: nextY, w: clampedW, h: clampedH });
}
