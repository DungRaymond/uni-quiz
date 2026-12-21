export const CANVAS = { width: 1980, height: 1840 };

export const MINDMAP_MODULES = [
  {
    id: 'module-nha-nuoc',
    label: 'Miền 1 · Nhà nước',
    shortLabel: 'Miền 1',
    quizChapterId: 'chuong-1',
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
    quizChapterId: 'chuong-2',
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
    quizChapterId: 'chuong-3',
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
    quizChapterId: 'chuong-4',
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
    quizChapterId: 'chuong-5',
    color: '#8f2d34',
    tint: '#fbf1f1',
    description:
      'Miền xử lý sai lệch khi chủ thể có năng lực hành vi thực hiện hành vi trái pháp luật có lỗi, làm phát sinh trách nhiệm pháp lý.',
    x: 32,
    y: 632,
    w: 660,
    h: 652,
  },
  {
    id: 'module-nganh-luat',
    label: 'Miền 6 · Các ngành luật Việt Nam',
    shortLabel: 'Miền 6',
    quizChapterId: 'chuong-6',
    color: '#234a7c',
    tint: '#eef3fa',
    description:
      'Miền hệ thống các ngành luật chủ yếu trong hệ thống pháp luật Việt Nam (Luật công, Luật tư) và pháp luật về phòng, chống tham nhũng.',
    x: 32,
    y: 1356,
    w: 1916,
    h: 452,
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
        type: 'Hai mặt thống nhất',
        note: 'Thống nhất giữa hai phương diện cơ bản:',
        items: [
          'Tính giai cấp: bảo vệ lợi ích của giai cấp thống trị.',
          'Tính xã hội: tổ chức và giải quyết các công việc chung của cộng đồng.',
        ],
      },
      {
        visibility: '+',
        name: 'năm đặc trưng',
        type: '5 thuộc tính cơ bản',
        note: 'Năm dấu hiệu đặc trưng riêng có của Nhà nước:',
        items: [
          'Thiết lập quyền lực công cộng đặc biệt tách rời khỏi dân cư.',
          'Phân chia và quản lý dân cư theo đơn vị hành chính lãnh thổ.',
          'Có chủ quyền quốc gia tối cao.',
          'Ban hành pháp luật và bảo đảm thực hiện bắt buộc.',
          'Quy định và thu các loại thuế dưới hình thức bắt buộc.',
        ],
      },
      {
        visibility: '-',
        name: 'hình thức',
        type: 'Hình thức Nhà nước',
        refNodeId: 'HinhThucNhaNuoc',
        note: 'Đóng gói ba yếu tố cấu thành hình thức Nhà nước:',
        items: [
          'Hình thức chính thể.',
          'Hình thức cấu trúc lãnh thổ.',
          'Chế độ chính trị.',
        ],
      },
      {
        visibility: '-',
        name: 'bộ máy',
        type: 'Bộ máy Nhà nước Việt Nam',
        refNodeId: 'BoMayNhaNuoc',
        note: 'Hệ thống cơ quan nhà nước thực thi ba nhánh quyền lực:',
        items: [
          'Quyền lập pháp.',
          'Quyền hành pháp.',
          'Quyền tư pháp.',
        ],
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
        signature: 'thực hiện hai chức năng()',
        effect: 'Triển khai đồng thời hai mặt hoạt động chủ yếu của Nhà nước:',
        items: [
          'Chức năng đối nội: quản lý và giữ gìn trật tự bên trong quốc gia.',
          'Chức năng đối ngoại: thiết lập quan hệ và bảo vệ chủ quyền với bên ngoài.',
        ],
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
        type: '2 mô hình chính thể',
        note: 'Cách thức tổ chức và trình tự thành lập cơ quan quyền lực tối cao:',
        items: [
          'Chính thể quân chủ: gồm quân chủ tuyệt đối và quân chủ hạn chế.',
          'Chính thể cộng hòa: gồm cộng hòa quý tộc và cộng hòa dân chủ (tổng thống, đại nghị, lưỡng tính).',
        ],
      },
      {
        visibility: '#',
        name: 'cấu trúc',
        type: '2 mô hình cấu trúc',
        note: 'Cách phân chia quyền lực nhà nước theo đơn vị hành chính lãnh thổ:',
        items: [
          'Nhà nước đơn nhất: có một hệ thống cơ quan quyền lực và một hệ thống pháp luật thống nhất.',
          'Nhà nước liên bang: hợp thành từ nhiều bang và tồn tại song song hệ thống pháp luật liên bang với bang.',
        ],
      },
      {
        visibility: '#',
        name: 'chế độ chính trị',
        type: '2 phương pháp cai trị',
        note: 'Tổng thể phương pháp thực hiện quyền lực nhà nước:',
        items: [
          'Chế độ dân chủ.',
          'Chế độ phản dân chủ.',
        ],
      },
    ],
    methods: [
      {
        visibility: '#',
        signature: 'xác định mô hình(quốc gia)',
        effect: 'Phân loại một Nhà nước cụ thể dựa trên ba yếu tố:',
        items: [
          'Hình thức chính thể.',
          'Hình thức cấu trúc.',
          'Chế độ chính trị.',
        ],
      },
    ],
    invariants: [
      {
        text: 'Hình thức Nhà nước luôn hợp thành từ ba yếu tố:',
        items: [
          'Hình thức chính thể.',
          'Hình thức cấu trúc.',
          'Chế độ chính trị.',
        ],
      },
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
        note: 'Nhiệm kỳ năm năm với các chức năng hiến định:',
        items: [
          'Thực hiện quyền lập hiến và lập pháp.',
          'Quyết định các vấn đề quan trọng của đất nước.',
          'Giám sát tối cao đối với hoạt động của Nhà nước.',
        ],
      },
      {
        visibility: '#',
        name: 'Chính phủ',
        type: 'Cơ quan hành chính cao nhất',
        note: 'Thực hiện quyền hành pháp và là cơ quan chấp hành của Quốc hội.',
      },
      {
        visibility: '#',
        name: 'Tòa án nhân dân',
        type: 'Cơ quan xét xử',
        note: 'Thực hiện quyền tư pháp với nhiệm vụ bảo vệ:',
        items: [
          'Công lý.',
          'Quyền con người và quyền công dân.',
          'Chế độ xã hội chủ nghĩa.',
        ],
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
        signature: 'phân công phối hợp kiểm soát()',
        effect: 'Quyền lực nhà nước là thống nhất và được tổ chức giữa ba nhánh:',
        items: [
          'Quyền lập pháp.',
          'Quyền hành pháp.',
          'Quyền tư pháp.',
        ],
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
        note: 'Ba thuộc tính cốt lõi của pháp luật:',
        items: [
          'Tính quy phạm phổ biến.',
          'Tính xác định chặt chẽ về mặt hình thức.',
          'Tính được bảo đảm thực hiện bằng Nhà nước.',
        ],
      },
      {
        visibility: '+',
        name: 'ba chức năng',
        type: '3 chức năng cơ bản',
        note: 'Ba phương diện tác động chủ yếu của pháp luật:',
        items: [
          'Chức năng điều chỉnh các quan hệ xã hội.',
          'Chức năng bảo vệ trật tự pháp luật.',
          'Chức năng giáo dục ý thức pháp luật.',
        ],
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
        signature: 'hình thành quy tắc()',
        effect: 'Hình thành bằng hai con đường chủ yếu:',
        items: [
          'Nhà nước ban hành các quy tắc xử sự mới.',
          'Nhà nước thừa nhận tập quán hoặc án lệ sẵn có.',
        ],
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
      {
        text: 'Ở Việt Nam, nguồn pháp luật được sử dụng theo thứ tự:',
        items: [
          'Văn bản quy phạm pháp luật giữ vai trò chủ yếu.',
          'Án lệ được sử dụng bổ trợ trong xét xử.',
          'Tập quán pháp được áp dụng khi luật dẫn chiếu.',
        ],
      },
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
        note: 'Thẩm quyền ban hành văn bản ở trung ương:',
        items: [
          'Quốc hội: Hiến pháp, Luật và Nghị quyết.',
          'Ủy ban Thường vụ Quốc hội: Pháp lệnh và Nghị quyết.',
          'Chính phủ: Nghị định và Nghị quyết.',
          'Thủ tướng Chính phủ: Quyết định.',
          'Bộ trưởng và Thủ trưởng cơ quan ngang Bộ: Thông tư.',
        ],
      },
      {
        visibility: '+',
        name: 'cấp địa phương',
        type: '2 cơ quan địa phương',
        note: 'Thẩm quyền ban hành văn bản ở địa phương:',
        items: [
          'Hội đồng nhân dân: ban hành Nghị quyết.',
          'Ủy ban nhân dân: ban hành Quyết định.',
        ],
      },
      {
        visibility: '+',
        name: 'hiệu lực ba phương diện',
        type: '3 phương diện hiệu lực',
        note: 'Xác định giới hạn tác động của văn bản:',
        items: [
          'Hiệu lực theo thời gian.',
          'Hiệu lực theo không gian.',
          'Hiệu lực theo đối tượng áp dụng.',
        ],
      },
    ],
    methods: [
      {
        visibility: '+',
        signature: 'ưu tiên áp dụng khi xung đột()',
        effect: 'Nguyên tắc xử lý khi có quy định khác nhau:',
        items: [
          'Ưu tiên văn bản có hiệu lực pháp lý cao hơn.',
          'Nếu cùng cơ quan ban hành thì ưu tiên văn bản ban hành sau.',
          'Ưu tiên luật chuyên ngành trước luật chung.',
          'Ưu tiên điều ước quốc tế mà Việt Nam là thành viên.',
        ],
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
        type: '3 căn cứ phân loại',
        note: 'Phân loại quy phạm pháp luật theo ba căn cứ:',
        items: [
          'Theo tính chất mệnh lệnh: dứt khoát, không dứt khoát và hướng dẫn.',
          'Theo cách thức xử sự.',
          'Theo cách thể hiện nội dung: định nghĩa, điều chỉnh và bảo vệ.',
        ],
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
      {
        text: 'Cấu trúc đầy đủ của quy phạm pháp luật gồm ba bộ phận:',
        items: [
          'Giả định.',
          'Quy định.',
          'Chế tài.',
        ],
      },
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
        type: '4 loại chế tài',
        note: 'Bốn loại chế tài tương ứng với bốn loại trách nhiệm pháp lý:',
        items: [
          'Chế tài hình sự.',
          'Chế tài hành chính.',
          'Chế tài dân sự.',
          'Chế tài kỷ luật.',
        ],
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
        signature: 'lọc chủ thể và hoàn cảnh()',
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
        type: '3 dạng quy định',
        note: 'Ba cách nêu quy tắc xử sự trong bộ phận quy định:',
        items: [
          'Quy định bắt buộc phải làm.',
          'Quy định cấm thực hiện hành vi.',
          'Quy định tùy nghi cho phép lựa chọn phương án.',
        ],
      },
    ],
    methods: [
      {
        visibility: '#',
        signature: 'xác định quyền và nghĩa vụ()',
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
        type: '2 nhóm theo ý chí',
        note: 'Phân loại theo mối quan hệ với ý chí chủ thể:',
        items: [
          'Sự biến pháp lý: không phụ thuộc ý chí con người (ví dụ: thiên tai, qua đời).',
          'Hành vi pháp lý: phụ thuộc ý chí con người (gồm hành vi hợp pháp và bất hợp pháp).',
        ],
      },
      {
        visibility: '+',
        name: 'theo hậu quả',
        type: '3 tác động vòng đời',
        note: 'Tác động trực tiếp đến quan hệ pháp luật:',
        items: [
          'Làm phát sinh quan hệ pháp luật mới.',
          'Làm thay đổi nội dung hoặc chủ thể quan hệ.',
          'Làm chấm dứt quan hệ pháp luật hiện có.',
        ],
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
        note: 'Khả năng xử sự của chủ thể được pháp luật cho phép và bảo vệ:',
        items: [
          'Tự thực hiện hành vi theo quy định.',
          'Yêu cầu bên có nghĩa vụ thực hiện hoặc kiềm chế.',
          'Yêu cầu cơ quan nhà nước có thẩm quyền bảo vệ khi bị xâm hại.',
        ],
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
        type: '3 nhóm cá nhân',
        note: 'Nhóm chủ thể cá nhân gồm:',
        items: [
          'Công dân Việt Nam.',
          'Người nước ngoài.',
          'Người không quốc tịch.',
        ],
      },
      {
        visibility: '+',
        name: 'tổ chức',
        type: '2 nhóm tổ chức',
        note: 'Nhóm chủ thể tổ chức gồm:',
        items: [
          'Pháp nhân thương mại theo Bộ luật Dân sự.',
          'Pháp nhân phi thương mại theo Bộ luật Dân sự.',
          'Tổ chức khác không có tư cách pháp nhân.',
        ],
      },
      {
        visibility: '-',
        name: 'năng lực',
        type: 'Năng lực chủ thể',
        refNodeId: 'NangLucChuThe',
        note: 'Điều kiện bắt buộc gồm hai thành phần:',
        items: [
          'Năng lực pháp luật.',
          'Năng lực hành vi.',
        ],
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
        type: '3 nhóm khách thể',
        note: 'Ba nhóm lợi ích mà các chủ thể hướng tới:',
        items: [
          'Lợi ích vật chất: tài sản và tiền bạc.',
          'Lợi ích tinh thần: danh dự và quyền tác giả.',
          'Hành vi hoặc dịch vụ phục vụ của chủ thể khác.',
        ],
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
        type: '4 loại trách nhiệm',
        note: 'Bốn loại trách nhiệm pháp lý tương ứng:',
        items: [
          'Trách nhiệm hình sự: do Tòa án tuyên phạt.',
          'Trách nhiệm hành chính: phạt tiền và xử phạt hành chính.',
          'Trách nhiệm dân sự: bồi thường thiệt hại.',
          'Trách nhiệm kỷ luật: cơ quan hoặc tổ chức xử lý nội bộ.',
        ],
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
        type: '4 dấu hiệu bắt buộc',
        note: 'Suy nghĩ chưa bộc lộ thành hành động cụ thể không bị xem là vi phạm pháp luật; cần đủ bốn dấu hiệu:',
        items: [
          'Là hành vi xác định của con người.',
          'Trái với quy định của pháp luật.',
          'Có lỗi của chủ thể thực hiện.',
          'Do chủ thể có năng lực trách nhiệm pháp lý thực hiện.',
        ],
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
        note: 'Trạng thái tâm lý bên trong gồm ba yếu tố:',
        items: [
          'Lỗi.',
          'Động cơ.',
          'Mục đích.',
        ],
      },
      {
        visibility: '+',
        name: 'bốn loại vi phạm',
        type: '4 loại vi phạm',
        note: 'Phân loại theo tính chất và mức độ nguy hiểm cho xã hội:',
        items: [
          'Vi phạm pháp luật hình sự (tội phạm).',
          'Vi phạm pháp luật hành chính.',
          'Vi phạm pháp luật dân sự.',
          'Vi phạm kỷ luật.',
        ],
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
      {
        text: 'Cấu thành vi phạm pháp luật luôn gồm đủ bốn yếu tố:',
        items: [
          'Mặt khách quan.',
          'Mặt chủ quan.',
          'Chủ thể.',
          'Khách thể.',
        ],
      },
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
        type: '3 yếu tố cơ bản',
        note: 'Ba yếu tố trọng tâm của mặt khách quan:',
        items: [
          'Hành vi trái pháp luật.',
          'Hậu quả thiệt hại cho xã hội.',
          'Mối quan hệ nhân quả giữa hành vi và hậu quả.',
        ],
      },
      {
        visibility: '#',
        name: 'yếu tố khác',
        type: 'Bối cảnh thực hiện',
        note: 'Các yếu tố đi kèm hoàn cảnh thực hiện hành vi:',
        items: [
          'Thời gian thực hiện hành vi.',
          'Địa điểm thực hiện hành vi.',
          'Công cụ và phương tiện thực hiện.',
        ],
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
        type: '4 hình thái lỗi',
        note: 'Lỗi được phân chia thành bốn hình thái:',
        items: [
          'Lỗi cố ý trực tiếp.',
          'Lỗi cố ý gián tiếp.',
          'Lỗi vô ý vì quá tự tin.',
          'Lỗi vô ý do cẩu thả.',
        ],
      },
      {
        visibility: '#',
        name: 'động cơ và mục đích',
        type: 'Tâm lý thúc đẩy',
        note: 'Hai yếu tố tâm lý bổ trợ cho lỗi:',
        items: [
          'Động cơ: động lực thúc đẩy bên trong.',
          'Mục đích: kết quả trong ý thức mà chủ thể hướng tới.',
        ],
      },
    ],
    methods: [
      {
        visibility: '#',
        signature: 'phân loại lỗi()',
        effect: 'Phân biệt bốn hình thái lỗi cụ thể:',
        items: [
          'Cố ý trực tiếp.',
          'Cố ý gián tiếp.',
          'Vô ý vì quá tự tin.',
          'Vô ý do cẩu thả.',
        ],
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

  // ==================== MIỀN 6: CÁC NGÀNH LUẬT VIỆT NAM ====================
  {
    id: 'HeThongNganhLuat',
    moduleId: 'module-nganh-luat',
    stereotype: 'Class',
    visibility: 'public',
    isCoreLoop: true,
    name: 'Hệ thống ngành luật Việt Nam',
    codeName: 'HeThongNganhLuat',
    summary:
      'Chỉnh thể thống nhất gồm các ngành luật công, luật tư và phòng, chống tham nhũng phân chia theo đối tượng và phương pháp điều chỉnh.',
    attributes: [
      {
        visibility: '+',
        name: 'cấu trúc ba tầng',
        type: '3 cấp hệ thống',
        note: 'Thứ tự cấu trúc từ nhỏ đến lớn của hệ thống pháp luật:',
        items: [
          'Quy phạm pháp luật là đơn vị tế bào nhỏ nhất.',
          'Chế định pháp luật tập hợp quy phạm điều chỉnh nhóm quan hệ cùng loại.',
          'Ngành luật điều chỉnh một lĩnh vực quan hệ xã hội đặc thù.',
        ],
      },
      {
        visibility: '+',
        name: 'hai tiêu chí phân ngành',
        type: '2 tiêu chí nền tảng',
        note: 'Căn cứ khoa học để phân định ranh giới các ngành luật:',
        items: [
          'Đối tượng điều chỉnh: nhóm quan hệ xã hội cùng tính chất.',
          'Phương pháp điều chỉnh: mệnh lệnh quyền uy hoặc bình đẳng thỏa thuận.',
        ],
      },
      {
        visibility: '+',
        name: 'phân nhóm công và tư',
        type: '2 lĩnh vực lớn',
        note: 'Hai nhóm ngành luật cơ bản theo tính chất lợi ích và chủ thể:',
        items: [
          'Luật công: Hiến pháp, Hành chính, Hình sự, Tố tụng.',
          'Luật tư: Dân sự, Thương mại, Hôn nhân và gia đình, Lao động.',
        ],
      },
      {
        visibility: '-',
        name: 'phân hệ công nền tảng',
        type: 'Luật Hiến pháp và Hành chính',
        refNodeId: 'LuatHienPhapHanhChinh',
        note: 'Đóng gói ngành luật chủ đạo và quản lý hành chính nhà nước.',
      },
      {
        visibility: '-',
        name: 'phân hệ hình sự',
        type: 'Luật Hình sự',
        refNodeId: 'LuatHinhSu',
        note: 'Đóng gói tội phạm, đồng phạm, hình phạt và thời hiệu.',
      },
      {
        visibility: '-',
        name: 'phân hệ dân sự',
        type: 'Luật Dân sự',
        refNodeId: 'LuatDanSu',
        note: 'Đóng gói tài sản, sở hữu, giao dịch, bồi thường và thừa kế.',
      },
      {
        visibility: '-',
        name: 'phân hệ lao động kinh doanh',
        type: 'Lao động – Gia đình – Kinh doanh',
        refNodeId: 'LuatLaoDongGiaDinhKinhDoanh',
        note: 'Đóng gói lao động, hôn nhân gia đình, thương mại và sở hữu trí tuệ.',
      },
      {
        visibility: '-',
        name: 'phân hệ phòng chống tham nhũng',
        type: 'Phòng chống tham nhũng',
        refNodeId: 'PhongChongThamNhung',
        note: 'Đóng gói nhận diện tham nhũng, phòng ngừa và bảo vệ người tố cáo.',
      },
    ],
    methods: [
      {
        visibility: '+',
        signature: 'phân ngành điều chỉnh(quan hệ)',
        refNodeIds: ['QuanHePhapLuat'],
        effect: 'Phân bổ các quan hệ pháp luật vào đúng ngành luật công hoặc luật tư tương ứng.',
      },
      {
        visibility: '+',
        signature: 'xác định vi phạm(hành vi)',
        refNodeIds: ['ViPhamPhapLuat'],
        effect: 'Đối chiếu dấu hiệu hành vi với cấu thành vi phạm chuyên ngành để định danh pháp lý.',
      },
      {
        visibility: '+',
        signature: 'quy định chế tài(trách nhiệm)',
        refNodeIds: ['TrachNhiemPhapLy'],
        effect: 'Cung cấp khung chế tài và biện pháp xử lý đặc thù cho từng ngành luật.',
      },
    ],
    invariants: [
      'Cấu trúc hệ thống pháp luật sắp xếp từ quy phạm pháp luật đến chế định pháp luật, ngành luật và toàn hệ thống.',
      'Luật Hiến pháp là ngành luật chủ đạo, giữ vai trò nền tảng cho mọi ngành luật khác.',
      'Hai tiêu chí phân định các ngành luật là đối tượng điều chỉnh và phương pháp điều chỉnh.',
    ],
    x: 740,
    y: 1408,
    w: 500,
    h: 170,
  },
  {
    id: 'LuatHienPhapHanhChinh',
    moduleId: 'module-nganh-luat',
    stereotype: 'Component',
    visibility: 'internal',
    name: 'Luật Hiến pháp và Hành chính',
    codeName: 'LuatHienPhapHanhChinh',
    summary:
      'Ngành luật chủ đạo về chế độ nhà nước cùng ngành luật quản lý hành chính nhà nước và xử lý vi phạm hành chính.',
    attributes: [
      {
        visibility: '#',
        name: 'nền tảng hiến định',
        type: 'Luật Hiến pháp',
        note: 'Quy định các chế định gốc của Nhà nước theo Hiến pháp năm 2013:',
        items: [
          'Kinh tế thị trường định hướng xã hội chủ nghĩa tại Điều 51.',
          'Quyền bầu cử từ đủ 18 tuổi và ứng cử từ đủ 21 tuổi.',
          'Tổ chức bộ máy nhà nước và quyền cơ bản của công dân.',
        ],
      },
      {
        visibility: '#',
        name: 'quản lý hành chính',
        type: 'Luật Hành chính',
        note: 'Điều chỉnh quan hệ chấp hành – điều hành bằng phương pháp mệnh lệnh phục tùng:',
        items: [
          'Xử phạt vi phạm hành chính, khắc phục hậu quả và bốn biện pháp xử lý hành chính.',
          'Biện pháp ngăn chặn như tạm giữ giấy phép hành nghề.',
          'Phân biệt cán bộ (bầu cử), công chức (biên chế) và viên chức (hợp đồng làm việc).',
        ],
      },
    ],
    methods: [
      {
        visibility: '#',
        signature: 'tổ chức công vụ và xử phạt()',
        effect: 'Thiết lập trật tự quản lý hành chính nhà nước và áp dụng chế tài hành chính đúng thẩm quyền.',
      },
    ],
    invariants: [
      'Luật Hiến pháp có hiệu lực pháp lý cao nhất và là nguồn gốc của toàn bộ hệ thống ngành luật.',
      'Trục xuất và phạt tiền là hình thức xử phạt hành chính; đưa vào cơ sở cai nghiện bắt buộc là biện pháp xử lý hành chính.',
    ],
    x: 56,
    y: 1618,
    w: 354,
    h: 168,
  },
  {
    id: 'LuatHinhSu',
    moduleId: 'module-nganh-luat',
    stereotype: 'Component',
    visibility: 'internal',
    name: 'Luật Hình sự',
    codeName: 'LuatHinhSu',
    summary:
      'Ngành luật quy định tội phạm, chủ thể chịu trách nhiệm hình sự, đồng phạm, hệ thống hình phạt và thời hiệu truy cứu.',
    attributes: [
      {
        visibility: '#',
        name: 'tội phạm và chủ thể',
        type: 'Bộ luật Hình sự năm 2015',
        note: 'Cấu thành tội phạm và hai nhóm chủ thể chịu trách nhiệm hình sự:',
        items: [
          'Tội phạm có tính nguy hiểm đáng kể cho xã hội; chia thành bốn mức độ nghiêm trọng.',
          'Cá nhân từ đủ 16 tuổi chịu mọi tội; từ đủ 14 đến dưới 16 chịu tội rất hoặc đặc biệt nghiêm trọng luật định.',
          'Pháp nhân thương mại chịu trách nhiệm hình sự theo danh mục tại Điều 76.',
        ],
      },
      {
        visibility: '#',
        name: 'giai đoạn và hình phạt',
        type: 'Đồng phạm và chế tài',
        note: 'Phân hóa vai trò phạm tội và hệ thống hình phạt:',
        items: [
          'Ba giai đoạn cố ý: chuẩn bị phạm tội, phạm tội chưa đạt và tội phạm hoàn thành.',
          'Bốn vai trò đồng phạm: người thực hành, người tổ chức, người xúi giục và người giúp sức.',
          'Thời hiệu truy cứu: 5 năm, 10 năm, 15 năm và 20 năm tương ứng bốn loại tội phạm.',
        ],
      },
    ],
    methods: [
      {
        visibility: '#',
        signature: 'xét xử kết tội và giáo dục()',
        effect: 'Chỉ Tòa án có quyền ban hành bản án kết tội; xử lý người dưới 18 tuổi chủ yếu nhằm mục đích giáo dục.',
      },
    ],
    invariants: [
      'Không áp dụng hình phạt tử hình đối với người dưới 18 tuổi, phụ nữ có thai hoặc đang nuôi con dưới 36 tháng tuổi và người đủ 75 tuổi trở lên.',
    ],
    x: 434,
    y: 1618,
    w: 354,
    h: 168,
  },
  {
    id: 'LuatDanSu',
    moduleId: 'module-nganh-luat',
    stereotype: 'Component',
    visibility: 'internal',
    name: 'Luật Dân sự',
    codeName: 'LuatDanSu',
    summary:
      'Ngành luật tư điều chỉnh quan hệ tài sản và nhân thân trên nguyên tắc bình đẳng, tự nguyện thỏa thuận và tự chịu trách nhiệm.',
    attributes: [
      {
        visibility: '#',
        name: 'tài sản và giao dịch',
        type: 'Bộ luật Dân sự năm 2015',
        note: 'Tài sản, quyền sở hữu và hiệu lực giao dịch dân sự:',
        items: [
          'Tài sản gồm bốn nhóm tại Điều 105: vật, tiền, giấy tờ có giá và quyền tài sản.',
          'Quyền sở hữu gồm quyền chiếm hữu, quyền sử dụng và quyền định đoạt.',
          'Giao dịch có hiệu lực theo Điều 117 và hợp đồng song vụ đặt nghĩa vụ đối ứng hai bên.',
        ],
      },
      {
        visibility: '#',
        name: 'bồi thường và thừa kế',
        type: 'Nghĩa vụ và di sản',
        note: 'Bồi thường thiệt hại ngoài hợp đồng và thừa kế:',
        items: [
          'Bồi thường ngoài hợp đồng theo khoản 1 Điều 584 dựa trên hành vi xâm phạm, thiệt hại và quan hệ nhân quả.',
          'Thừa kế theo di chúc và theo pháp luật gồm ba hàng thừa kế.',
          'Người thừa kế không phụ thuộc di chúc hưởng hai phần ba một suất (Điều 644) và thừa kế thế vị (Điều 652).',
        ],
      },
    ],
    methods: [
      {
        visibility: '#',
        signature: 'bảo vệ quyền bình đẳng()',
        effect: 'Giải quyết tranh chấp dân sự tại Tòa án trên cơ sở tôn trọng tự do cam kết không trái điều cấm của luật.',
      },
    ],
    invariants: [
      'Pháp nhân phải đáp ứng đủ bốn điều kiện tại Điều 74 Bộ luật Dân sự năm 2015.',
    ],
    x: 812,
    y: 1618,
    w: 354,
    h: 168,
  },
  {
    id: 'LuatLaoDongGiaDinhKinhDoanh',
    moduleId: 'module-nganh-luat',
    stereotype: 'Component',
    visibility: 'internal',
    name: 'Lao động – Gia đình – Kinh doanh',
    codeName: 'LuatLaoDongGiaDinhKinhDoanh',
    summary:
      'Nhóm ngành luật điều chỉnh quan hệ lao động, hôn nhân và gia đình, hoạt động kinh doanh thương mại và sở hữu trí tuệ.',
    attributes: [
      {
        visibility: '#',
        name: 'lao động và gia đình',
        type: 'Bảo vệ người yếu thế',
        note: 'Quy định cốt lõi của Bộ luật Lao động năm 2019 và Luật Hôn nhân và gia đình năm 2014:',
        items: [
          'Hợp đồng lao động xác định theo bản chất trả công và quản lý giám sát (Điều 13); làm việc tối đa 8 giờ mỗi ngày và 48 giờ mỗi tuần.',
          'Điều kiện tuổi kết hôn: nam từ đủ 20 tuổi trở lên, nữ từ đủ 18 tuổi trở lên.',
        ],
      },
      {
        visibility: '#',
        name: 'thương mại và trí tuệ',
        type: 'Kinh doanh và sáng tạo',
        note: 'Quy định về doanh nghiệp, thương mại và sở hữu trí tuệ:',
        items: [
          'Mức phạt vi phạm hợp đồng thương mại không quá tám phần trăm giá trị phần nghĩa vụ bị vi phạm.',
          'Doanh nghiệp tư nhân không có tư cách pháp nhân; phần mềm máy tính được bảo hộ quyền tác giả.',
        ],
      },
    ],
    methods: [
      {
        visibility: '#',
        signature: 'điều chỉnh hợp đồng chuyên biệt()',
        effect: 'Kết hợp tự do thỏa thuận với các chuẩn mực bảo vệ người lao động, gia đình và cạnh tranh lành mạnh.',
      },
    ],
    invariants: [
      'Tên gọi hợp đồng không làm mất bản chất hợp đồng lao động nếu có việc làm trả công và sự quản lý giám sát.',
    ],
    x: 1190,
    y: 1618,
    w: 354,
    h: 168,
  },
  {
    id: 'PhongChongThamNhung',
    moduleId: 'module-nganh-luat',
    stereotype: 'Component',
    visibility: 'internal',
    name: 'Phòng, chống tham nhũng',
    codeName: 'PhongChongThamNhung',
    summary:
      'Cơ chế nhận diện hành vi tham nhũng, kiểm soát xung đột lợi ích, phòng ngừa minh bạch và bảo vệ người tố cáo.',
    attributes: [
      {
        visibility: '#',
        name: 'ba dấu hiệu bản chất',
        type: 'Luật năm 2018',
        note: 'Theo khoản 1 Điều 3 Luật Phòng, chống tham nhũng năm 2018:',
        items: [
          'Chủ thể là người có chức vụ, quyền hạn.',
          'Hành vi lợi dụng chức vụ, quyền hạn được giao.',
          'Mục đích vì vụ lợi cho bản thân hoặc người khác.',
        ],
      },
      {
        visibility: '#',
        name: 'phòng ngừa và bảo vệ',
        type: 'Kiểm soát quyền lực',
        note: 'Hành vi điển hình và các biện pháp phòng ngừa đồng bộ:',
        items: [
          'Tham ô tài sản quản lý, nhận hối lộ, lạm dụng chức vụ và xung đột lợi ích.',
          'Công khai minh bạch, chuyển đổi vị trí công tác và kê khai kiểm soát tài sản, thu nhập.',
          'Bảo vệ bí mật thông tin, tính mạng, sức khỏe và vị trí công tác của người tố cáo.',
        ],
      },
    ],
    methods: [
      {
        visibility: '#',
        signature: 'phòng ngừa và xử lý vụ lợi()',
        effect: 'Ngăn chặn lạm quyền thông qua kiểm soát tài sản, xung đột lợi ích và xử lý nghiêm hành vi tham nhũng.',
      },
    ],
    invariants: [
      'Tham nhũng có thể xảy ra ở cả cơ quan nhà nước lẫn doanh nghiệp, tổ chức khu vực ngoài nhà nước theo luật định.',
    ],
    x: 1568,
    y: 1618,
    w: 356,
    h: 168,
  },
];

export const MINDMAP_EDGES = [
  // ==================== GLOBAL 7-EDGE CLOSED CORE LOOP ====================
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
    to: 'HeThongNganhLuat',
    fromSide: 'bottom',
    toSide: 'top',
    kind: 'association',
    label: 'phân ngành điều chỉnh',
    isCoreLoop: true,
    waypoints: [
      [1528, 1038],
      [1528, 1320],
      [1100, 1320],
    ],
    explanation:
      'Các quan hệ pháp luật được phân bổ vào các ngành luật công và luật tư tương ứng với đối tượng và phương pháp điều chỉnh.',
  },
  {
    id: 'loop-5',
    from: 'HeThongNganhLuat',
    to: 'ViPhamPhapLuat',
    fromSide: 'left',
    toSide: 'right',
    kind: 'dependency',
    label: 'xác định hành vi vi phạm',
    isCoreLoop: true,
    waypoints: [
      [724, 1493],
      [724, 900],
    ],
    explanation:
      'Mỗi ngành luật xác định ranh giới hành vi hợp pháp và cấu thành vi phạm pháp luật đặc thù trong lĩnh vực của mình.',
  },
  {
    id: 'loop-6',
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
    id: 'loop-7',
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
  {
    id: 'm6-hphc',
    from: 'HeThongNganhLuat',
    to: 'LuatHienPhapHanhChinh',
    fromSide: 'bottom',
    toSide: 'top',
    kind: 'composition',
    label: 'luật công nền tảng',
    waypoints: [
      [990, 1598],
      [233, 1598],
    ],
    explanation: 'Luật Hiến pháp và Luật Hành chính thiết lập khung hiến định và trật tự quản lý hành chính nhà nước.',
  },
  {
    id: 'm6-hs',
    from: 'HeThongNganhLuat',
    to: 'LuatHinhSu',
    fromSide: 'bottom',
    toSide: 'top',
    kind: 'composition',
    label: 'tội phạm và hình phạt',
    waypoints: [
      [990, 1598],
      [611, 1598],
    ],
    explanation: 'Luật Hình sự quy định tội phạm, chủ thể chịu trách nhiệm hình sự và hệ thống hình phạt nghiêm khắc nhất.',
  },
  {
    id: 'm6-ds',
    from: 'HeThongNganhLuat',
    to: 'LuatDanSu',
    fromSide: 'bottom',
    toSide: 'top',
    kind: 'composition',
    label: 'tài sản và thừa kế',
    explanation: 'Luật Dân sự là ngành luật tư nền tảng điều chỉnh tài sản, hợp đồng, bồi thường và thừa kế.',
  },
  {
    id: 'm6-ldgd',
    from: 'HeThongNganhLuat',
    to: 'LuatLaoDongGiaDinhKinhDoanh',
    fromSide: 'bottom',
    toSide: 'top',
    kind: 'composition',
    label: 'lao động và kinh doanh',
    waypoints: [
      [990, 1598],
      [1367, 1598],
    ],
    explanation: 'Nhóm ngành luật chuyên biệt điều chỉnh quan hệ lao động, hôn nhân gia đình, thương mại và sở hữu trí tuệ.',
  },
  {
    id: 'm6-pctn',
    from: 'HeThongNganhLuat',
    to: 'PhongChongThamNhung',
    fromSide: 'bottom',
    toSide: 'top',
    kind: 'composition',
    label: 'phòng ngừa tham nhũng',
    waypoints: [
      [990, 1598],
      [1746, 1598],
    ],
    explanation: 'Pháp luật phòng, chống tham nhũng kiểm soát chức vụ quyền hạn, xung đột lợi ích và bảo vệ người tố cáo.',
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
  {
    id: 'cross-qh-vp',
    from: 'QuanHePhapLuat',
    to: 'ViPhamPhapLuat',
    fromSide: 'left',
    toSide: 'right',
    kind: 'dependency',
    label: 'xâm hại nghĩa vụ',
    explanation: 'Khi chủ thể có lỗi xâm hại nghĩa vụ pháp lý trong quan hệ pháp luật thì hành vi trở thành vi phạm pháp luật.',
  },
  {
    id: 'cross-htnl-tn',
    from: 'HeThongNganhLuat',
    to: 'TrachNhiemPhapLy',
    fromSide: 'left',
    toSide: 'bottom',
    kind: 'association',
    label: 'chế tài từng ngành',
    waypoints: [
      [363, 1493],
      [363, 1320],
      [363, 960],
    ],
    explanation: 'Mỗi ngành luật xác định khung chế tài hình sự, hành chính, dân sự hoặc kỷ luật tương ứng với trách nhiệm pháp lý.',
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
    errors.push('Vòng lặp cốt lõi toàn cục chưa khép kín đầy đủ cả sáu miền.');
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
