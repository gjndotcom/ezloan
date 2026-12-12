/* ====== DANH SÁCH KHOẢN VAY — chỉnh sửa tại đây ======
   id   : mã offer trên Leadsmatcher
   name : tên hiển thị
   cc   : mã nước của bên cho vay (VN, MX, KZ...) → chỉ hiện cho người xem ở nước đó
          "ALL" = hiện cho mọi quốc gia (chỉ dùng khi offer không rõ nước)
   from : nước gốc của bên cho vay (theo tên offer) — người xem cùng nước sẽ thấy offer này trước
   logo : tên file trong thư mục logos/ (bỏ trống = hiện chữ viết tắt)
   epc  : EPC Weekly trên Leadsmatcher (26/11/2026) — web tự xếp offer EPC cao lên đầu, KHÔNG hiển thị cho người xem
   link : DÁN LINK "Get Link" CỦA BẠN VÀO ĐÂY. Còn trống thì nút Đăng ký sẽ bị khóa.
   pin  : true = ghim lên đầu cho người xem ở nước đó
   tags : nhãn hiển thị trên thẻ; guide: hướng dẫn riêng (xem mẫu VPBank)
   Thêm offer mới: copy 1 dòng và sửa. */
window.OFFERS = [
  /* ---- VPBank: vay tín chấp (AccessTrade) — hướng dẫn theo tài liệu "Hướng dẫn luồng vay tín chấp VPBank" ---- */
  {id:"vpbank",name:"VPBank – Vay tín chấp",cc:"VN",from:"VN",pin:true,
   logo:"vpbank.svg",
   epc:0,link:"https://shorten.asia/2B4zAmf1",
   tags:["10 – 100 triệu","6 – 60 tháng","Không cần tài sản đảm bảo"],
   guide:{
    info:[["Hạn mức vay","10 – 100 triệu đồng"],["Kỳ hạn vay","6 – 60 tháng"],["Hình thức","Tín chấp, đăng ký online"],["Khu vực","Toàn quốc"]],
    req:["CCCD gắn chip","Từ 23 tuổi trở lên","Tuổi + thời gian vay không quá 70 tuổi","Có công việc và thu nhập","Không có nợ xấu, nợ quá hạn","Tài khoản thanh toán để nhận tiền giải ngân"],
    steps:[
     ["Mở link đăng ký","Bấm \"Đăng ký tại VPBank\" để vào trang đăng ký vay tín chấp online của VPBank."],
     ["Điền thông tin liên hệ","Nhập họ tên, email và số điện thoại chính chủ."],
     ["Xác thực OTP","Nhập mã OTP gửi về số điện thoại."],
     ["Chụp CCCD gắn chip","Chụp 2 mặt CCCD, hệ thống tự đọc thông tin. Kiểm tra lại và bấm xác nhận."],
     ["Thông tin cá nhân & công việc","Bổ sung thông tin cá nhân, công việc và thu nhập."],
     ["Nhận hạn mức & chọn khoản vay","Xem hạn mức đề xuất, chọn số tiền, kỳ hạn, ngày trả nợ gốc lãi hằng tháng và tài khoản nhận giải ngân."],
     ["Thông tin tham chiếu & FATCA","Nhập thông tin người tham chiếu và khai báo FATCA theo hướng dẫn."],
     ["Xác thực danh tính (eKYC)","Đã có tài khoản VPBank: xác thực sinh trắc học qua app VPBank NEO. Khách hàng mới: gọi video với nhân viên VPBank."],
     ["Ký hợp đồng điện tử","Đọc kỹ hợp đồng (lãi suất, phí, lịch trả nợ) rồi xác nhận bằng mã OTP."],
     ["Nhận tiền","Khoản vay được giải ngân tự động vào tài khoản bạn đã chọn."]],
    hours:["Khung giờ xử lý hồ sơ",["Gọi video – Thứ 2 đến Thứ 6","8:00 – 20:00"],["Gọi video – Thứ 7","8:00 – 14:00"],["Giải ngân – Thứ 2 đến Thứ 6","7:00 – 19:50"],["Giải ngân – Thứ 7","7:00 – 14:00"]],
    notesTitle:"Lưu ý khi đăng ký",
    notes:[
     "<b>Sinh trắc học:</b> bấm vào dòng chữ \"Hướng dẫn…\" trên màn hình để mở app VPBank. Không tự thoát trình duyệt rồi mở app, vì thông tin sẽ không đồng bộ về hồ sơ vay.",
     "<b>Đang có hồ sơ vay dở dang ở kênh khác:</b> chờ 7 ngày, không thao tác với hồ sơ nào, rồi đăng ký lại qua link.",
     "<b>Hệ thống báo lỗi hoặc chập chờn:</b> thử lại vào khung giờ khác.",
     "<b>Bảo hiểm không bắt buộc.</b> Nếu được gọi mời mua bảo hiểm mà bạn không có nhu cầu, hãy trả lời rõ \"Không đồng ý mua bảo hiểm\". Nếu đã bị thu phí bảo hiểm ngoài ý muốn, gọi tổng đài <b>1900 545415</b> để yêu cầu hoàn phí.",
     "<b>Phí tất toán trước hạn</b> (trả trước tối thiểu 2 triệu đồng): 5% số tiền trả trước nếu tất toán trong 12 tháng đầu, 3% từ tháng 13 đến 24, 1% sau 24 tháng.",
     "<b>Tất toán trên app VPBank NEO:</b> Khoản vay → chọn khoản vay → Quản lý → Tất toán → nhập thông tin theo yêu cầu."]
   }},
  /* ---- MoneyCat (Crezu) — vị trí 1; thông tin tóm tắt từ money-cat.net (12/2026) ---- */
  {id:178,name:"MoneyCat (Top 1 dễ duyệt)",cc:"VN",from:"VN",pin:true,top:1,
   note:"Con này nhận nợ xấu, vay được từ 500k - 10tr, duyệt lẹ lắm",
   logo:"moneycat",
   epc:0,link:"https://track.crezu.net/click?pid=8527&offer_id=178",
   tags:["500k – 10 triệu","0% lãi khách mới*","Nợ xấu vẫn nộp hồ sơ","Giải ngân 24/7"],
   guide:{
    info:[["Hạn mức vay","500.000đ – 10.000.000đ"],["Kỳ hạn","91 – 182 ngày, trả góp"],["Lãi suất","Do đối tác giải ngân quy định (ví dụ 18%/năm) + phí tư vấn, phí dịch vụ"],["Khách hàng mới","Ưu đãi 0% lãi suất*"],["Giải ngân","Nhanh nhất khoảng 5 phút, 24/7"],["Hotline","028 8889 9778 (8h – 18h T2 – T7, 8h – 17h CN)"]],
    req:["Tuổi từ 22 đến 60","Sinh sống tại Việt Nam (mọi tỉnh thành)","CCCD còn hiệu lực","Có thu nhập ổn định","Số điện thoại và email đang dùng","Tài khoản ngân hàng chính chủ"],
    steps:[
     ["Chọn số tiền","Bấm nút Đăng ký trên thẻ này. Kéo thanh chọn số tiền (500k – 10 triệu), xem ngay số tiền phải trả và ngày thanh toán."],
     ["Điền thông tin liên hệ","Họ tên đúng theo CCCD, số điện thoại và email, rồi bấm \"Đăng ký ngay\"."],
     ["Hoàn thiện hồ sơ","Khai thông tin cá nhân, công việc, thu nhập và địa chỉ đúng thực tế."],
     ["Xác minh eKYC và OTP","Chụp CCCD, xác thực khuôn mặt và nhập mã OTP gửi về điện thoại."],
     ["Xem kết quả và ký hợp đồng","Khi được duyệt, đọc kỹ số tiền, lãi, phí tư vấn, phí dịch vụ và lịch trả rồi ký hợp đồng online. Số tiền duyệt có thể thấp hơn số bạn yêu cầu."],
     ["Nhận tiền và theo dõi","Tiền chuyển vào tài khoản ngân hàng. Bạn tra cứu lịch thanh toán ngay trên web hoặc app MoneyCat."]
    ],
    table:{title:"Ví dụ chi phí thực tế (theo trang MoneyCat)",
     head:["Khoản mục","Số tiền"],
     rows:[["Số tiền vay","4.000.000đ"],["Kỳ hạn","4 tháng (trả 4 kỳ)"],["Tiền lãi (18%/năm, dư nợ giảm dần)","≈151.117đ"],["Phí tư vấn","585.000đ"],["Phí dịch vụ","630.000đ"],["<b>Tổng phải trả</b>","<b>≈5.366.117đ</b> (≈1,34 triệu/tháng)"]],
     note:"Phí tư vấn và phí dịch vụ chiếm phần lớn chi phí: tổng chi phí ≈1,37 triệu cho khoản vay 4 triệu trong 4 tháng. Lãi, phí có thể thay đổi theo thời điểm đăng ký và kết quả đánh giá tín dụng. *Ưu đãi 0% áp dụng theo chương trình cho khách hàng mới."},
    notesTitle:"Lưu ý trước khi vay",
    notes:[
     "<b>Nhìn tổng số tiền phải trả, không chỉ lãi suất.</b> Lãi 18%/năm nghe thấp, nhưng cộng phí tư vấn và phí dịch vụ thì chi phí thực tế cao hơn nhiều.",
     "MoneyCat là nền tảng kết nối; khoản vay do <b>đối tác giải ngân</b> cung cấp. Thông tin công ty ghi trên website: Công ty TNHH Dịch vụ Cầm đồ Anh Tú (Quận 8, TP.HCM).",
     "Trả nợ bằng chuyển khoản ngân hàng hoặc ví MoMo theo đúng thông tin trong hợp đồng. Không chuyển tiền cho tài khoản cá nhân lạ.",
     "Có nợ xấu vẫn nộp được hồ sơ, nhưng thời gian duyệt có thể lâu hơn và cần cung cấp thêm thông tin.",
     "Nếu cài app, chỉ tải từ trang chính thức money-cat.net."
    ]
   }},
  /* ---- VayVnd (Crezu) — vị trí 2; thông tin tóm tắt từ vayvnd.net (12/2026) ---- */
  {id:187,name:"VayVnd (Top 2 dễ duyệt)",cc:"VN",from:"VN",pin:true,top:2,
   note:"Con này siêu dễ, duyệt lần đầu có thể được 5 - 15tr",
   logo:"vayvnd",epc:0.1297,link:"https://track.crezu.net/click?pid=8527&offer_id=187",
   tags:["1 – 15 triệu","Đăng ký 1 lần, nhiều nhà đầu tư","Hủy trong 24h miễn phí","Giải ngân trong ngày"],
   guide:{
    info:[["Số tiền","1.000.000đ – 15.000.000đ"],["Kỳ hạn","Từ 61 – 90 ngày, có thể tất toán sớm"],["Lãi suất (APR)","Tối đa 20%/năm + phí tư vấn, phí phần mềm"],["Giải ngân","Nhiều hồ sơ nhận tiền trong khoảng 5 phút sau khi duyệt"],["Quyền hủy","Hủy và hoàn trả trong 24 giờ sau giải ngân, không lãi phí"],["CSKH","1900 98 89 54 (8h – 21h T2 – T7, 8h – 17h CN)"]],
    req:["Từ 18 tuổi trở lên","CCCD còn hiệu lực, ảnh chụp rõ 2 mặt","Tài khoản ngân hàng chính chủ","Số điện thoại đang dùng để nhận OTP","Thông tin cá nhân chính xác theo giấy tờ","Có thể được yêu cầu thêm sao kê lương, hợp đồng lao động hoặc bằng lái"],
    steps:[
     ["Điền thông tin vay","Bấm nút Đăng ký trên thẻ này. Chọn số tiền cần vay, nhập số điện thoại và thông tin cơ bản."],
     ["Xác minh hồ sơ","Nhập OTP, chụp CCCD 2 mặt. Hệ thống xác minh online và gửi hồ sơ đến nhiều nhà đầu tư cùng lúc."],
     ["Xem đề xuất và ký hợp đồng","Đọc kỹ số tiền được duyệt, lãi, phí tư vấn, phí phần mềm và tổng số tiền phải trả trước khi ký."],
     ["Nhận tiền","Tiền chuyển vào tài khoản ngân hàng hoặc ví điện tử. Đổi ý thì có thể hủy, hoàn trả trong 24 giờ mà không mất lãi phí."]
    ],
    table:{title:"Ví dụ chi phí thực tế (theo trang VayVnd)",
     head:["Khoản mục","Số tiền"],
     rows:[["Số tiền vay","2.000.000đ"],["Thời gian vay","90 ngày"],["Phí tư vấn","320.000đ"],["Phí truy cập phần mềm","370.000đ"],["Tiền lãi (18%/năm)","≈61.000 – 88.770đ"],["<b>Tổng phải trả</b>","<b>≈2.751.000 – 2.778.770đ</b>"]],
     note:"Trang VayVnd đưa ra hai ví dụ với tiền lãi hơi khác nhau. Phí tư vấn và phí phần mềm (690.000đ) là phần chi phí lớn nhất. Phí, lãi thay đổi theo thời điểm đăng ký và điểm tín dụng."},
    hours:["Các gói vay tham khảo",["Cơ bản: 300.000đ – 2 triệu","Từ 61 ngày, có thể tất toán sau 7 – 14 ngày"],["Linh hoạt: 2 – 5 triệu","Từ 61 ngày, có thể tất toán sau 15 – 30 ngày"],["Mở rộng: 5 – 10 triệu","Từ 61 ngày, có thể tất toán sau 30 – 90 ngày"]],
    notesTitle:"Lưu ý trước khi vay",
    notes:[
     "VayVnd là <b>nền tảng trung gian</b> do Công ty TNHH Flexio vận hành (MST 3703369156). Khoản vay do các đối tác, nhà đầu tư cấp; VayVnd không trực tiếp cho vay.",
     "<b>Tận dụng quyền hủy 24 giờ:</b> nếu thấy tổng chi phí cao hơn dự tính, bạn có thể hủy và hoàn trả trong 24 giờ sau giải ngân mà không mất lãi phí (theo hợp đồng).",
     "Khoản vay đầu thường ở mức thấp; hạn mức cao hơn tùy hồ sơ và lịch sử trả nợ.",
     "Có nợ xấu vẫn được xem xét nhưng hạn mức thường thấp.",
     "Chỉ thanh toán theo hướng dẫn chính thức trên vayvnd.net."
    ]
   }},
  /* ---- MoneyVeo (GoodAff) — vị trí 3 ---- */
  {id:"moneyveo",name:"Money Veo (Top 3 dễ duyệt)",cc:"VN",from:"VN",pin:true,top:3,
   note:"Nên đăng ký đầu tiên, dễ duyệt nhất trong các app. Dạng web nên không bị cày danh bạ, cứ yên tâm thôiii. App đang đông người đăng ký nên OTP chậm, mọi người kiên nhẫn chờ, đừng thoát app kẻo tạch hồ sơ nha",
   logo:"moneyveo",epc:0,link:"https://go.goodaff.eu/moneyveo.vn/h9w9yb7tom",
   tags:["Dạng web","500k – 30 triệu","Lãi 18,25%/năm","Tuổi 20 – 80"],
   /* thông tin tóm tắt từ moneyveo.vn (11/2026) */
   guide:{
    info:[["Hạn mức","500.000đ – 30.000.000đ"],["Kỳ hạn","62 – 180 ngày"],["Lãi suất","18,25%/năm (≈0,05%/ngày), áp dụng chung"],["Hình thức","Đăng ký trên web, không cần cài app"],["Xét duyệt","Tự động, hệ thống chạy 24/7"],["Hotline","1800 646 475 (8h – 20h, T2 – T7)"]],
    req:["Quốc tịch Việt Nam","Tuổi từ 20 đến 80","CMND hoặc CCCD","Số điện thoại di động chính chủ","Tài khoản ngân hàng để nhận tiền"],
    steps:[
     ["Chọn số tiền và thời hạn","Bấm nút Đăng ký trên thẻ này. Kéo thanh chọn số tiền và số ngày vay, xem trước tổng tiền phải trả rồi bấm \"Đăng ký\"."],
     ["Xác thực số điện thoại","Nhập số điện thoại và chờ mã OTP. <b>OTP có thể đến chậm</b>, cứ chờ, đừng thoát trang."],
     ["Điền hồ sơ","Thông tin cá nhân, CCCD, công việc, tài khoản ngân hàng. Lần đầu mất khoảng 8 phút, các lần sau khoảng 2 phút."],
     ["Chờ duyệt tự động","Hệ thống tự động xét hồ sơ, giữ điện thoại bên mình để nhận thông báo."],
     ["Nhận tiền","Tiền chuyển vào tài khoản ngân hàng ngay sau khi được duyệt và hoàn tất thủ tục."]
    ],
    table:{title:"Ví dụ chi phí (theo trang Money Veo)",
     head:["Số tiền vay","Kỳ hạn","Lãi suất","Tiền lãi","Tổng phải trả"],
     rows:[["2.000.000đ","100 ngày","18,25%/năm","100.000đ","2.100.000đ"]],
     note:"Lãi tính theo ngày (≈0,05%/ngày). Trả sớm thì tiền lãi ít hơn."},
    notesTitle:"Lưu ý",
    notes:[
     "<b>OTP có thể đến chậm</b> do đang đông người đăng ký. Hãy kiên nhẫn chờ, <b>không thoát trang</b> giữa chừng để tránh hỏng hồ sơ.",
     "Money Veo là công ty cho vay trực tiếp (Công ty TNHH Moneyveo Vietnam, TP.HCM), không phải trang so sánh.",
     "Có thể gia hạn khoản vay trên web nếu chưa kịp trả. Trả đúng hoặc trước hạn để được nâng hạn mức ở lần sau.",
     "Trả nợ miễn phí qua internet banking hoặc tại quầy ngân hàng theo thông tin trong tài khoản Money Veo của bạn."
    ]
   }},
  /* ---- Vay Xanh (Leadsmatcher) — vị trí 4; thông tin tóm tắt từ vayxanh.com (11/2026) ---- */
  {id:1178,name:"Vay Xanh – 0% lãi khoản đầu",cc:"VN",from:"VN",pin:true,
   note:"Khoản vay đầu tiên 0% lãi và phí nếu trả đủ trong 7 ngày. Vay 500k – 15tr, chỉ cần CCCD, giải ngân về ATM hoặc MoMo",
   logo:"vayxanh",epc:0,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=1178",
   tags:["0% lãi khoản đầu","500k – 15 triệu","Nợ xấu vẫn nộp hồ sơ","Giải ngân ATM/MoMo"],
   guide:{
    info:[["Hạn mức","500.000đ – 15.000.000đ"],["Kỳ hạn","91 – 120 ngày"],["Lãi suất","12% – 18,25%/năm"],["Xét duyệt","Khoảng 15 phút, cả cuối tuần"],["Khoản vay đầu","0% lãi và phí nếu tất toán trong 7 ngày"],["Giải ngân","15 phút – 24 giờ, về thẻ ATM hoặc ví MoMo"]],
    req:["Công dân Việt Nam, đang sống và làm việc tại Việt Nam","Tuổi từ 22 đến 65","CCCD chính chủ còn hiệu lực","Thu nhập từ 4 triệu đồng/tháng","SIM điện thoại và tài khoản ngân hàng chính chủ"],
    steps:[
     ["Mở trang đăng ký","Bấm nút Đăng ký trên thẻ này. Chọn số tiền muốn vay, nhập số điện thoại rồi bấm Đăng ký."],
     ["Xác thực số điện thoại","Bấm \"Nhận cuộc gọi\". Hệ thống gọi đến máy bạn, mã xác nhận là <b>6 số cuối của số gọi đến</b>."],
     ["Chọn khoản vay","Chọn số tiền và kỳ hạn phù hợp với khả năng trả của bạn."],
     ["Điền thông tin cá nhân","Họ tên, số CCCD, ngày sinh, địa chỉ cư trú, đúng như trên giấy tờ."],
     ["Điền thông tin công việc","Nghề nghiệp, nơi làm việc và thu nhập thực tế."],
     ["Thêm người tham chiếu","Số điện thoại của 1 người thân và 1 đồng nghiệp. Hãy báo trước và được họ đồng ý."],
     ["Chọn nơi nhận tiền","Thẻ ATM (tài khoản ngân hàng chính chủ) hoặc ví MoMo."],
     ["Chụp ảnh xác minh","Ảnh 2 mặt CCCD và ảnh chân dung cầm CCCD. Chụp rõ nét, đủ sáng, không lóa."],
     ["Chờ kết quả","Hồ sơ được chuyển đến đơn vị cho vay để duyệt. Nếu được duyệt, tiền về trong 15 phút đến 24 giờ. Nếu bị từ chối, bạn được báo qua điện thoại hoặc email."]
    ],
    table:{title:"Ví dụ chi phí (theo trang Vay Xanh)",
     head:["Trường hợp","Số tiền vay","Kỳ hạn","Tổng phải trả"],
     rows:[
      ["Khoản vay đầu, trả đủ trong 7 ngày","500.000đ","91 ngày","500.000đ (0đ lãi và phí)"],
      ["Khoản vay lại","2.000.000đ","91 ngày","2.365.000đ"]
     ],
     note:"Khoản vay lại: tất toán đủ trong 2 ngày đầu sau giải ngân thì không mất phí dịch vụ. Luôn xem lại tổng số tiền phải trả trước khi xác nhận."},
    notesTitle:"Lưu ý quan trọng",
    notes:[
     "Vay Xanh là <b>đơn vị kết nối</b>, không trực tiếp cho vay. Khoản vay do công ty tài chính hoặc tổ chức được phép cho vay duyệt và giải ngân.",
     "Khai thông tin <b>đúng sự thật</b>. Thông tin sai là lý do bị từ chối hay gặp nhất.",
     "Có nợ xấu vẫn gửi hồ sơ được, nhưng thời gian duyệt có thể lâu hơn và hạn mức thấp hơn.",
     "Chỉ trả nợ qua kênh chính thức ghi trên vayxanh.com. <b>Không chuyển tiền vào tài khoản cá nhân</b> nào tự xưng là nhân viên.",
     "Ứng dụng Vay Xanh chưa ra mắt. Hiện tại đăng ký trên web."
    ]
   }},
  /* ---- VPBank: mở thẻ tín dụng online (AccessTrade) — theo "Tài liệu HD mở thẻ VPBank" ---- */
  {id:"vpbankcard",name:"VPBank – Mở thẻ tín dụng online",cc:"VN",from:"VN",pin:true,
   logo:"vpbank.svg",
   epc:0,link:"https://shorten.asia/A9R32ABP",
   tags:["Hạn mức đến 100 triệu","Mở thẻ 100% online","Nhiều dòng thẻ hoàn tiền"],
   guide:{
    info:[["Hạn mức thẻ","5 – 100 triệu (tùy dòng thẻ)"],["Lãi suất thẻ","2,79% – 3,99%/tháng"],["Phí thường niên","150.000đ – 1.200.000đ (chưa VAT)"],["Phê duyệt","Kết quả sau vài phút"]],
    req:["CCCD gắn chip hoặc Căn cước mới","Độ tuổi khoảng 23 – 60","Có công việc, thu nhập ổn định (nhận cả người có lương hưu)","Chưa có thẻ tín dụng VPBank","Không có nợ xấu, nợ quá hạn","Số điện thoại chính chủ, dùng trên 1 tháng"],
    table:{title:"Các dòng thẻ có thể mở",
     head:["Dòng thẻ","Hạn mức","Lãi suất/tháng","Phí thường niên","Ưu đãi chính"],
     rows:[
      ["No.1","10 – 30 triệu","3,99%","150.000đ","Rút tiền mặt không mất phí, tích điểm, trả góp"],
      ["MC2","10 – 70 triệu","3,99%","299.000đ","Tích điểm đổi quà, trả góp"],
      ["StepUp / Lady","30 – 100 / 20 – 100 triệu","3,29%","499.000đ","Hoàn tiền, trả góp, giảm giá tại đối tác"],
      ["JCB Z","20 – 100 triệu","3,99%","399.000đ","Hoàn tiền, quà chào mừng"],
      ["Shopee / Super Shopee","5 – 100 / 15 – 100 triệu","3,99% / 3,29%","299.000đ / 499.000đ","Hoàn tiền, lượt giao hàng miễn phí"],
      ["VNA Platinum","40 – 100 triệu","2,99%","899.000đ","Tích dặm bay Vietnam Airlines"],
      ["Visa Platinum Travel","40 – 100 triệu","2,99%","899.000đ","Tích Travel Miles, trả góp"],
      ["Visa Signature Travel Miles","60 – 100 triệu","2,79%","1.200.000đ","Tích Travel Miles, miễn phí năm đầu"]],
     note:"Phí chưa gồm VAT. Điều kiện miễn phí thường niên năm đầu khác nhau theo từng thẻ. Dòng thẻ được mở tùy kết quả xét duyệt; ưu đãi có thể thay đổi — xem chi tiết tại vpbank.com.vn."},
    steps:[
     ["Mở link bằng trình duyệt","Bấm \"Đăng ký tại VPBank\". Nên mở bằng Chrome hoặc Safari; nếu đang ở Zalo/Messenger, hãy sao chép link và dán vào trình duyệt để chụp CCCD không bị lỗi."],
     ["Nhập số điện thoại & OTP","Dùng số chính chủ, đã dùng trên 1 tháng. Mã OTP nhận tối đa 4 lần trong 48 giờ."],
     ["Thông tin công việc & email","Nhập tên công ty đầy đủ (chỉ viết tắt TNHH, CTCP…). Làm tự do/kinh doanh thì ghi tên công việc, ví dụ \"Hộ kinh doanh ABC\". Nhập đúng email để nhận thông tin thẻ."],
     ["Thông tin CCCD","Quét mã QR trên CCCD hoặc tự nhập. Kiểm tra kỹ ngày cấp, ngày hết hạn, ngày sinh; người sinh năm 1995 trở về trước cần nhập số CMND cũ."],
     ["Địa chỉ hiện tại & xác nhận","Nhập đầy đủ nơi đang ở (cả số phòng nếu ở chung cư), rồi xác nhận lại toàn bộ thông tin."],
     ["Chọn dòng thẻ","Chờ duyệt sơ bộ khoảng 1 phút, sau đó vuốt để chọn dòng thẻ phù hợp."],
     ["Chụp CCCD & khuôn mặt","Chụp 2 mặt CCCD và xác thực khuôn mặt."],
     ["Thông tin bổ sung & nơi nhận thẻ","Nhập người liên hệ khẩn cấp (đã kết hôn thì là vợ/chồng; không điền chính mình) và chọn nhận thẻ tại công ty hoặc địa chỉ hiện tại."],
     ["Gọi video hoặc ký hợp đồng điện tử","Nếu được yêu cầu gọi video, link sẽ gửi qua Zalo OA VPBank về số điện thoại đăng ký. Nếu không, ký hợp đồng điện tử bằng OTP."],
     ["Nhận kết quả & kích hoạt thẻ","Kết quả cuối cùng sau khoảng 5 phút. Khi nhận thẻ, kích hoạt trên app VPBank NEO."]],
    notesTitle:"Lưu ý để hồ sơ được duyệt",
    notes:[
     "<b>Ảnh CCCD:</b> rõ nét, đặt trên mặt phẳng trơn, không lóa, không mất góc. <b>Ảnh khuôn mặt:</b> chụp chính diện, không đeo kính, không đội mũ, phía sau không có người khác.",
     "Chụp lỗi quá nhiều lần sẽ bị tạm dừng vài giờ. Nếu ảnh rõ mà ngân hàng vẫn từ chối, hồ sơ phải chờ 30 ngày mới đăng ký lại.",
     "<b>Thông tin khác với CCCD:</b> chỉ được sửa 1 lần. Nếu được yêu cầu cập nhật tại quầy, hãy ra chi nhánh VPBank cập nhật, chờ ít nhất 30 phút rồi bấm \"Đã cập nhật thông tin tại quầy\".",
     "<b>Cuộc gọi video:</b> chuẩn bị sẵn CCCD, mạng ổn định, nơi yên tĩnh; tự trả lời câu hỏi, không để người khác nhắc.",
     "<b>Lỗi camera:</b> vào Cài đặt điện thoại, cho phép trình duyệt truy cập Camera. Màn hình chụp bị đen thì tải lại trang.",
     "<b>Đăng ký dở dang:</b> có thể vào lại tại cards.vpbank.com.vn/re-enter để tiếp tục từ bước đang dừng.",
     "<b>Kích hoạt thẻ trên VPBank NEO:</b> Trang chủ → Thẻ → chọn thẻ cần kích hoạt → nhập 4 số cuối thẻ → xác thực khuôn mặt → nhập OTP. Hoặc ra quầy VPBank gần nhất để được hỗ trợ."]
   }},
  /* ---- FE CREDIT: Tiền mặt linh hoạt qua app FE Online 2.0 (AccessTrade) — theo tài liệu "Hướng dẫn chạy chiến dịch FE CREDIT APP 2.0" ---- */
  {id:"fecredit",name:"FE CREDIT – Vay qua app FE Online 2.0",cc:"VN",from:"VN",pin:true,
   logo:"fecredit",
   epc:0,link:"https://shorten.asia/bPaUdHpk",
   tags:["Tiền mặt linh hoạt","Đăng ký 100% online","Nhận tiền qua UBank"],
   guide:{
    info:[["Sản phẩm","Tiền mặt linh hoạt (FlexiMoney)"],["Ứng dụng","FE Online 2.0"],["Nhận tiền","Tài khoản UBank hoặc điểm chi hộ"],["Hình thức","Đăng ký & ký hợp đồng online"]],
    req:["CCCD gắn chip còn hạn","Đủ tuổi theo quy định của FE CREDIT","Số điện thoại chính chủ","Điện thoại có camera (nên có NFC để đọc chip CCCD)","Thông tin công việc, thu nhập và người tham chiếu"],
    steps:[
     ["Điền thông tin trên trang đăng ký","Bấm \"Đăng ký tại FE CREDIT\", điền họ tên, email, số điện thoại, số CCCD, ngày sinh rồi gửi."],
     ["Tải app FE Online 2.0","Sau khi đăng ký thành công, bấm nút \"Mở ứng dụng\" trên màn hình để tải app FE Online 2.0. Nên tải qua nút này, không tự tìm trên kho ứng dụng."],
     ["Cấp quyền cho app","Cho phép app dùng Camera, Vị trí (bắt buộc khi ký hợp đồng và nhận tiền), Thông báo và Micro. Tắt chế độ tiết kiệm pin."],
     ["Tạo tài khoản","Chọn \"Khám phá sản phẩm\" → \"Tiền mặt linh hoạt\" → \"Đăng ký\". Nhập số điện thoại, số CCCD, tích đồng ý điều khoản và nhập mã OTP."],
     ["Định danh điện tử","Chụp mặt trước CCCD, quét mã QR, chụp mặt sau rồi xác thực khuôn mặt. Cập nhật nghề nghiệp, chức vụ và địa chỉ, sau đó tạo mật khẩu."],
     ["Bắt đầu hồ sơ vay","Đăng nhập, chọn \"Khoản trả góp\" → \"Bắt đầu\". Xác nhận đồng ý xử lý dữ liệu cá nhân (bắt buộc chọn mục đích 1)."],
     ["Chọn số tiền & kỳ hạn","Kiểm tra lại CCCD, chọn \"Số tiền yêu cầu\" và \"Kỳ hạn trả góp\". Để trống ô mã giới thiệu."],
     ["Xác thực bổ sung (nếu có)","Nếu app yêu cầu: chụp khuôn mặt, CCCD hoặc áp CCCD gắn chip vào điện thoại (NFC) theo hướng dẫn."],
     ["Khai thông tin hồ sơ","Mục đích vay, nghề nghiệp, thu nhập và chi tiêu hằng tháng, thông tin công ty, địa chỉ hiện tại, học vấn, hôn nhân và người tham chiếu. Bấm gửi hồ sơ."],
     ["Mở tài khoản UBank","Đọc điều khoản, chọn \"Ký hợp đồng\" và nhập OTP để mở tài khoản thanh toán UBank nhận tiền."],
     ["Ký hợp đồng điện tử","Vào \"Khoản trả góp\" → \"Ký hợp đồng\", xác thực khuôn mặt, kiểm tra thông tin và nhập OTP."],
     ["Chọn ưu đãi khi được duyệt","Khi có thông báo phê duyệt: \"Khoản trả góp\" → \"Chọn ưu đãi\", xác thực khuôn mặt, chọn phương án phù hợp và bấm \"Xác nhận\"."],
     ["Nhận tiền","Chọn nhận tiền qua tài khoản UBank hoặc tại điểm chi hộ, xác nhận bằng OTP."]],
    notesTitle:"Lưu ý khi đăng ký",
    notes:[
     "<b>Hồ sơ không đạt nếu:</b> chưa đủ tuổi, CCCD hết hạn, hoặc ảnh CCCD bị mờ, lóa, mất góc. Hãy chụp đủ 4 góc, rõ nét, không lóa sáng.",
     "<b>Đã có tài khoản FE Online:</b> chọn \"Đăng nhập\" thay vì đăng ký mới.",
     "<b>Nhận tiền tại điểm chi hộ:</b> mang CCCD và mã bảo mật. Trong app chọn \"Nhận mã giao dịch\" rồi đọc mã cho giao dịch viên.",
     "<b>Có sẵn thẻ tín dụng FE CREDIT:</b> nếu chọn phương án làm thay đổi hạn mức thẻ, hạn mức mới áp dụng sau 1–2 ngày làm việc và không thể khôi phục hạn mức cũ.",
     "<b>Chuyển tiền từ UBank sang ngân hàng khác:</b> trong app chọn mục \"Ubank\" → \"Chuyển khoản\", nhập thông tin người nhận và xác nhận bằng Smart OTP."]
   }},
  /* ---- TNEX Finance (thuộc MSB): vay tiêu dùng online (AccessTrade) ---- */
  {id:"tnex",name:"TNEX – Vay online chỉ cần CCCD",cc:"VN",from:"VN",pin:true,
   logo:"tnex",
   epc:0,link:"https://shorten.asia/Ge99zzNB",
   tags:["Đến 30 triệu","Tối đa 15 tháng","Không cần chứng minh thu nhập"],
   guide:{
    info:[["Hạn mức tiền mặt","Đến 30 triệu đồng"],["Kỳ hạn","Tối đa 15 tháng"],["Lãi suất","24,4% – 32,5%/năm"],["Duyệt & giải ngân","Khoảng 30 phút"]],
    req:["CCCD gắn chip","Độ tuổi phù hợp: 18 – 50","Số điện thoại chính chủ","Không cần chứng minh thu nhập","Thông tin người liên hệ"],
    steps:[
     ["Điền thông tin đăng ký","Bấm \"Đăng ký tại TNEX\", nhập họ tên, số điện thoại và số tiền cần vay rồi gửi thông tin."],
     ["Chọn số tiền & thời gian vay","Chọn số tiền và kỳ hạn mong muốn, xem số tiền trả hằng tháng dự kiến."],
     ["Nhập thông tin cá nhân","Cung cấp số điện thoại, email, địa chỉ, nghề nghiệp và nhu cầu vay."],
     ["Thông tin người liên hệ","Nhập người liên hệ. Theo TNEX, người liên hệ được bảo mật và chỉ được liên hệ khi thật sự cần theo quy định của ngân hàng."],
     ["Định danh eKYC","Chụp mặt trước, mặt sau CCCD gắn chip và chụp chân dung khuôn mặt."],
     ["Xác nhận thông tin","Kiểm tra lại toàn bộ thông tin đăng ký khoản vay và xác nhận."],
     ["Duyệt & nhận tiền trên app TNEX","Tải app TNEX trên App Store hoặc CH Play. Khi được duyệt, khoản vay được giải ngân trên app."]],
    notesTitle:"Lưu ý về khoản vay",
    notes:[
     "<b>Lãi suất 24,4% – 32,5%/năm tính trên dư nợ gốc ban đầu</b>, mức cụ thể tùy xếp hạng tín dụng. Vì lãi tính trên gốc ban đầu nên chi phí thực tế cao hơn cách tính trên dư nợ giảm dần — hãy xem kỹ tổng số tiền phải trả trong hợp đồng.",
     "<b>Trả góp hằng tháng</b> gồm cả gốc và lãi.",
     "<b>Ưu đãi thêm trên app TNEX:</b> có cơ hội nhận hạn mức mua trước trả sau đến 20 triệu đồng, miễn lãi tối đa 35 ngày (theo chương trình của TNEX).",
     "<b>Tài khoản TNEX</b> cho phép rút tiền, chuyển khoản 24/7, miễn phí toàn quốc.",
     "TNEX Finance thuộc Ngân hàng TMCP Hàng Hải Việt Nam (MSB)."]
   }},
  /* ---- MAX by VIB: app vay & thẻ của Ngân hàng Quốc tế VIB (AccessTrade "AppMax Thẻ Vay VIB") ---- */
  {id:"maxvib",name:"MAX by VIB – Vay & mở thẻ online",cc:"VN",from:"VN",pin:true,
   logo:"maxvib",
   epc:0,link:"https://shorten.asia/W9E34whY",
   tags:["Vay nhanh đến 30 triệu","Giải ngân 3 phút","Lãi từ 0,92%/tháng"],
   guide:{
    info:[["Vay nhanh","Đến 30 triệu, giải ngân trong 3 phút"],["Kỳ hạn vay nhanh","Trả góp đến 36 tháng"],["Vay tiền mặt","Đến 1 tỷ đồng, lãi từ 0,92%/tháng"],["MAX Card","Mở thẻ tín dụng online trong 10 phút"]],
    req:["CCCD gắn chip","Số điện thoại chính chủ","Điện thoại thông minh để cài app MAX by VIB","Đáp ứng điều kiện xét duyệt của VIB"],
    steps:[
     ["Mở link & tải app","Bấm \"Đăng ký tại MAX by VIB\" và tải ứng dụng MAX by VIB (App Store / CH Play) từ trang này."],
     ["Đăng ký tài khoản","Mở app, nhập số điện thoại chính chủ và mã OTP để tạo tài khoản."],
     ["Định danh điện tử","Chụp CCCD gắn chip và xác thực khuôn mặt theo hướng dẫn trên app."],
     ["Chọn sản phẩm","Chọn Vay nhanh, Vay tiền mặt hoặc mở MAX Card tùy nhu cầu."],
     ["Khai thông tin & chọn khoản vay","Nhập thông tin cá nhân, công việc, chọn số tiền và kỳ hạn rồi gửi hồ sơ."],
     ["Nhận kết quả & ký hợp đồng","Xem kết quả xét duyệt, đọc kỹ lãi suất, phí, lịch trả nợ rồi ký hợp đồng điện tử."],
     ["Nhận tiền","Khoản vay được giải ngân sau khi hoàn tất ký hợp đồng."]],
    notesTitle:"Lưu ý",
    notes:[
     "<b>\"Lãi suất từ 0,92%/tháng\"</b> là mức thấp nhất. Lãi suất thực tế tùy hồ sơ và sản phẩm bạn chọn — hãy xem kỹ trên hợp đồng.",
     "<b>MAX Card</b> là thẻ tín dụng chọn hội viên, hoàn 10% cho mọi lĩnh vực chi tiêu (theo chương trình của VIB).",
     "<b>Ưu đãi 360:</b> hàng ngàn voucher ẩm thực, mua sắm, làm đẹp ngay trên app.",
     "MAX by VIB là ứng dụng chính thức của Ngân hàng TMCP Quốc tế Việt Nam (VIB)."]
   }},
  {id:545,name:"Acredit",cc:"KZ",from:"KZ",logo:"acredit",epc:4.6242,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=545"},
  {id:1045,name:"SafeCredit",cc:"RO",from:"RO",logo:"safecredit",epc:1.5507,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=1045"},
  {id:508,name:"HoraCredit",cc:"RO",from:"RO",logo:"horacredit",epc:1.1775,link:"https://track.crezu.net/click?pid=8527&offer_id=508"},
  {id:762,name:"BSG Credit",cc:"RO",from:"RO",logo:"bsgcredit",epc:1.0439,link:"https://track.crezu.net/click?pid=8527&offer_id=762"},
  {id:841,name:"Mai Mai Credit",cc:"RO",from:"RO",logo:"maimaicredit",epc:0.648,link:"https://track.crezu.net/click?pid=8527&offer_id=841"},
  {id:513,name:"CreditFix",cc:"RO",from:"RO",logo:"creditfix",epc:0.5452,link:"https://track.crezu.net/click?pid=8527&offer_id=513"},
  {id:1171,name:"RonCredit",cc:"RO",from:"RO",logo:"roncredit",epc:0.5056,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=1171"},
  {id:743,name:"Cashspace",cc:"RO",from:"RO",logo:"cashspace-ro",epc:0.4937,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=743"},
  {id:111,name:"Швидко Гроші",cc:"UA",from:"UA",logo:"",epc:0.476,link:"https://track.crezu.net/click?pid=8527&offer_id=111"},
  {id:735,name:"Avinto",cc:"RO",from:"RO",logo:"avinto",epc:0.4745,link:"https://track.crezu.net/click?pid=8527&offer_id=735"},
  {id:742,name:"Smartcredito",cc:"ES",from:"ES",logo:"smartcredito",epc:0.4609,link:"https://track.crezu.net/click?pid=8527&offer_id=742"},
  {id:1306,name:"Kredit24",cc:"KZ",from:"KZ",logo:"",epc:0.4524,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=1306"},
  {id:307,name:"Credit365",cc:"KZ",from:"KZ",logo:"credit365",epc:0.4421,link:"https://track.crezu.net/click?pid=8527&offer_id=307"},
  {id:49,name:"Crezu",cc:"MX",from:"MX",logo:"crezu-mx",epc:0.3933,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=49"},
  {id:981,name:"Hay Credito",cc:"ES",from:"ES",logo:"haycredito",epc:0.3918,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=981"},
  {id:16,name:"Wandoo",cc:"ES",from:"ES",logo:"wandoo-es",epc:0.3858,link:"https://track.crezu.net/click?pid=8527&offer_id=16"},
  {id:47,name:"Crezu",cc:"ES",from:"ES",logo:"crezu-es",epc:0.3379,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=47"},
  {id:34,name:"Dineria",cc:"MX",from:"MX",logo:"dineria",epc:0.3258,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=34"},
  {id:744,name:"Cashspace",cc:"ES",from:"ES",logo:"cashspace-es",epc:0.3197,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=744"},
  {id:1151,name:"Real Credito",cc:"ES",from:"ES",logo:"realcredito",epc:0.3155,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=1151"},
  {id:1144,name:"AlemCredit",cc:"KZ",from:"KZ",logo:"alemcredit",epc:0.2975,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=1144"},
  {id:831,name:"Forzaem",cc:"KZ",from:"KZ",logo:"forzaem",epc:0.2768,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=831"},
  {id:472,name:"Cashspace",cc:"PL",from:"PL",logo:"cashspace-pl",epc:0.2669,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=472"},
  {id:642,name:"Cozmo",cc:"MX",from:"MX",logo:"cozmo",epc:0.263,link:"https://track.crezu.net/click?pid=8527&offer_id=642"},
  {id:70,name:"myKredit",cc:"ES",from:"ES",logo:"mykredit",epc:0.2425,link:"https://track.crezu.net/click?pid=8527&offer_id=70"},
  {id:401,name:"Finteres",cc:"ES",from:"ES",logo:"finteres-es",epc:0.2373,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=401"},
  {id:48,name:"AndaCrédito",cc:"ES",from:"ES",logo:"andacredito-es",epc:0.2295,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=48"},
  {id:590,name:"Tengeplus",cc:"KZ",from:"KZ",logo:"tengeplus",epc:0.2104,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=590"},
  {id:167,name:"Crezu",cc:"KZ",from:"KZ",logo:"crezu-kz",epc:0.1915,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=167"},
  {id:46,name:"AndaCrédito",cc:"MX",from:"MX",logo:"andacredito-mx",epc:0.1846,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=46"},
  {id:302,name:"BanCoppel",cc:"MX",from:"MX",logo:"coppel",epc:0.1777,link:"https://track.crezu.net/click?pid=8527&offer_id=302"},
  {id:1007,name:"Prestamiau",cc:"ES",from:"ES",logo:"prestamiau-es",epc:0.1621,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=1007"},
  {id:753,name:"Cashspace",cc:"MX",from:"MX",logo:"cashspace-mx",epc:0.1528,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=753"},
  {id:845,name:"Joytenge",cc:"KZ",from:"KZ",logo:"joytenge",epc:0.1521,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=845"},
  {id:514,name:"CreditPrime",cc:"RO",from:"RO",logo:"creditprime",epc:0.1403,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=514"},
  {id:888,name:"Prestamiau",cc:"MX",from:"MX",logo:"prestamiau-mx",epc:0.1363,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=888"},
  {id:906,name:"Wandoo",cc:"PE",from:"PE",logo:"wandoo-pe",epc:0.1352,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=906"},
  {id:194,name:"Pezetita",cc:"ES",from:"ES",logo:"pezetita",epc:0.1338,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=194"},
  {id:576,name:"Crezu",cc:"RO",from:"RO",logo:"crezu-ro",epc:0.1308,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=576"},
  {id:353,name:"Finteres",cc:"MX",from:"MX",logo:"finteres-mx",epc:0.1303,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=353"},
  {id:1200,name:"Plamigo",cc:"MX",from:"MX",logo:"plamigo",epc:0.1263,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=1200"},
  {id:84,name:"Crezu",cc:"CO",from:"CO",logo:"crezu-co",epc:0.1259,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=84"},
  {id:1177,name:"Crezu",cc:"MY",from:"MY",logo:"crezu-my",epc:0.1216,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=1177"},
  {id:758,name:"Adacash",cc:"MY",from:"MY",logo:"adacash",epc:0.1202,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=758"},
  {id:1173,name:"Jabulani Money",cc:"ZA",from:"ZA",logo:"jabulani",epc:0.118,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=1173"},
  {id:1227,name:"Cashgist",cc:"ZA",from:"ZA",logo:"cashgist",epc:0.117,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=1227"},
  {id:487,name:"Doctor Peso",cc:"CO",from:"CO",logo:"doctorpeso",epc:0.1008,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=487"},
  /* ---- Cash Space VN (Leadsmatcher) — thông tin tóm tắt từ cashspace.vn (11/2026) ---- */
  {id:412,name:"Cash Space – 0% khoản đầu",cc:"VN",from:"VN",
   note:"Điền 1 form nhận nhiều đề xuất cùng lúc, nhiều đối tác 0% lãi cho khách mới. Vay 500k – 20tr, có đối tác không xét lịch sử tín dụng",
   logo:"cashspace-vn",epc:0,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=412",
   tags:["500k – 20 triệu","0% lãi khách mới*","So sánh nhiều đối tác","Miễn phí"],
   guide:{
    info:[["Số tiền","500.000đ – 20.000.000đ"],["Kỳ hạn","91 – 120 ngày"],["Lãi suất","0% – 36%/năm, tùy đối tác"],["Duyệt trung bình","Khoảng 15 phút"],["Phí dịch vụ Cash Space","Miễn phí"]],
    req:["Công dân Việt Nam, đủ tuổi theo yêu cầu của đối tác","CCCD còn hiệu lực","Số điện thoại chính chủ đang dùng","Tài khoản ngân hàng chính chủ để nhận tiền","Có nguồn thu nhập"],
    steps:[
     ["Chọn số tiền","Bấm nút Đăng ký trên thẻ này. Kéo thanh chọn số tiền (500k – 20 triệu) rồi bấm \"Nhận\"."],
     ["Điền đơn","Trả lời vài câu hỏi: họ tên, số điện thoại, CCCD, công việc, thu nhập. Điền đúng sự thật."],
     ["Chọn ưu đãi","Cash Space hiện danh sách đề xuất từ các đối tác. Ưu tiên các bên có <b>0% lãi cho khoản vay đầu</b>."],
     ["Hoàn tất tại đối tác","Bấm vào đề xuất, bạn được chuyển sang trang đối tác để nộp hồ sơ, xác minh CCCD và ký hợp đồng."],
     ["Nhận tiền","Tiền chuyển về tài khoản ngân hàng ngay sau khi đối tác phê duyệt."]
    ],
    table:{title:"Ví dụ chi phí (theo trang Cash Space)",
     head:["Số tiền vay","Kỳ hạn","Lãi suất","Phí","Tổng phải trả"],
     rows:[["2.000.000đ","4 tháng","3,65%/năm","24.333đ","2.024.333đ"]],
     note:"*0% lãi chỉ áp dụng ở một số đối tác, cho khách hàng mới. Chi phí thực tế tùy đối tác bạn chọn, hãy xem tổng số tiền phải trả trước khi ký."},
    notesTitle:"Mẹo và lưu ý",
    notes:[
     "Cash Space là <b>trang so sánh</b> (thương hiệu của Fininity OÜ), không trực tiếp cho vay. Hồ sơ và hợp đồng làm trên trang của đối tác.",
     "<b>Mẹo:</b> đăng ký 2–3 đối tác trong danh sách để tăng cơ hội được duyệt, nhưng chỉ nhận khoản bạn trả được.",
     "Một số đối tác không xét lịch sử tín dụng, nên người có nợ xấu vẫn có thể thử. Không đảm bảo được duyệt.",
     "Không chuyển bất kỳ khoản phí nào trước khi nhận tiền."
    ]
   }},
  /* ---- Crezu VN (Leadsmatcher) — thông tin tóm tắt từ crezu-vn.com (11/2026) ---- */
  {id:239,name:"Crezu – So sánh khoản vay 0%",cc:"VN",from:"VN",
   note:"Chỉ cần số điện thoại, 2 phút điền đơn là có danh sách đề xuất từ nhiều bên. Vay 500k – 20tr, khách mới có thể được 0% khoản đầu",
   logo:"crezu-vn",epc:0,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=239",
   tags:["500k – 20 triệu","0% khoản đầu*","Điền đơn 2 phút","Miễn phí, 24/7"],
   guide:{
    info:[["Số tiền","500.000đ – 20.000.000đ"],["Kỳ hạn","91 – 120 ngày (3 – 4 tháng)"],["Lãi suất","0% – 36%/năm, tùy đối tác"],["Thời gian","Điền đơn ~2 phút, duyệt từ khoảng 7 phút"],["Phí dịch vụ Crezu","Miễn phí, không phí ẩn"]],
    req:["Trên 22 tuổi","Đang cư trú tại Việt Nam","Giấy tờ tùy thân hợp lệ (CCCD)","Tài khoản ngân hàng","Số điện thoại đang dùng"],
    steps:[
     ["Điền biểu mẫu","Bấm nút Đăng ký trên thẻ này. Chọn số tiền (500k – 20 triệu), nhập số điện thoại rồi bấm \"Yêu cầu khoản vay\". Mất khoảng 2 phút."],
     ["Xem các đề xuất","Crezu hiện danh sách bên cho vay phù hợp. So sánh số tiền, kỳ hạn, lãi suất; ưu tiên bên có <b>0% cho khoản vay đầu</b>."],
     ["Đăng ký tại bên cho vay","Bấm vào đề xuất, bạn được chuyển sang trang của bên cho vay để điền hồ sơ, xác minh CCCD."],
     ["Ký hợp đồng và nhận tiền","Đọc kỹ điều kiện, ký hợp đồng online. Tiền chuyển về tài khoản ngân hàng sau khi được duyệt."]
    ],
    table:{title:"Ví dụ chi phí (theo trang Crezu)",
     head:["Số tiền vay","Kỳ hạn","Lãi suất","Phí","Tổng phải trả"],
     rows:[["2.000.000đ","4 tháng","3,65%/năm","24.333đ","2.024.333đ"]],
     note:"*0% chỉ áp dụng cho khách mới ở một số bên cho vay. Chi phí thực tế tùy bên bạn chọn."},
    notesTitle:"Mẹo và lưu ý",
    notes:[
     "Crezu là <b>trang so sánh</b> (thương hiệu của Fininity OÜ, cùng công ty với Cash Space), không trực tiếp cho vay.",
     "<b>Mẹo:</b> nếu bị một bên từ chối, hãy thử bên tiếp theo trong danh sách. Mỗi bên có tiêu chí duyệt riêng.",
     "Không cần nhập thông tin thẻ tín dụng. Bên nào đòi số thẻ hoặc thu phí trước khi giải ngân thì bỏ qua.",
     "Chỉ nhận khoản vay bạn chắc chắn trả được đúng hạn."
    ]
   }},
  /* ---- Credy VN (GoodAff) — thông tin tóm tắt từ credy-vn.com (11/2026) ---- */
  {id:"credy",name:"Credy – Khoản đầu miễn phí",cc:"VN",from:"VN",
   note:"Khoản vay đầu tiên miễn phí, phản hồi sau vài giây. Vay đến 15tr, trả góp 3 – 24 tháng, Credy không tự kiểm tra lịch sử nợ",
   logo:"credy.svg",epc:0,link:"https://go.goodaff.eu/credy.vn/h9w9yb7tom",
   tags:["Đến 15 triệu","Trả 3 – 24 tháng","Khoản đầu miễn phí*","Phản hồi vài giây"],
   guide:{
    info:[["Số tiền","Đến 15.000.000đ"],["Kỳ hạn","3 – 24 tháng"],["Lãi suất (APR)","0% – 47%/năm, tùy bên cho vay"],["Phản hồi","Vài giây sau khi gửi đơn"],["Giải ngân","Duyệt trước 15h có thể nhận tiền trong ngày"]],
    req:["Đủ tuổi theo yêu cầu của bên cho vay","CCCD và thông tin cá nhân thật","Tài khoản ngân hàng chính chủ","Có thu nhập ổn định","Số điện thoại đang dùng"],
    steps:[
     ["Chọn số tiền","Bấm nút Đăng ký trên thẻ này. Chọn số tiền cần vay rồi bấm \"Nhận tiền\"."],
     ["Điền đơn","Nhập thông tin cá nhân, CCCD, thu nhập và số tài khoản ngân hàng. Bạn thấy ngay tổng chi phí của khoản vay."],
     ["Chọn bên cho vay","Credy gợi ý các bên phù hợp với hồ sơ. Bấm vào bên bạn chọn để hoàn tất hồ sơ trên trang của họ."],
     ["Nhận tiền","Khi được duyệt, bên cho vay chuyển tiền thẳng vào tài khoản ngân hàng của bạn."]
    ],
    table:{title:"Ví dụ chi phí (theo trang Credy)",
     head:["Số tiền vay","Kỳ hạn","APR","Chi phí thêm","Tổng phải trả"],
     rows:[["2.000.000đ","3 tháng","5%","24.931đ","2.024.931đ"],["15.000.000đ","24 tháng","5%","199.448đ","15.199.448đ"]],
     note:"*Khoản đầu miễn phí chỉ áp dụng ở một số bên cho vay. Chi phí thực tế tùy bên bạn chọn."},
    hours:["Thời gian giải ngân",["Duyệt trước 15h","Có thể nhận tiền ngay trong ngày"],["Gửi chiều thứ Bảy","Thường nhận vào sáng thứ Hai"],["Ngày lễ","Có thể chậm hơn"]],
    notesTitle:"Mẹo và lưu ý",
    notes:[
     "Credy là <b>trang trung gian</b> (thương hiệu của Traffic Control OÜ, Estonia), không trực tiếp cho vay. Cách trả nợ do bên cho vay hướng dẫn.",
     "Credy không tự kiểm tra lịch sử nợ, nhưng từng bên cho vay có thể kiểm tra. Có nợ xấu vẫn thử được, không đảm bảo duyệt.",
     "<b>Mẹo:</b> gửi đơn trước 15h ngày thường để nhận tiền nhanh nhất.",
     "Trả đúng hạn để được vay thêm ở lần sau. Không chuyển phí nào trước khi nhận tiền."
    ]
   }},
  /* ---- Dong247 (Dinos) — thông tin tóm tắt từ dong247.com (11/2026) ---- */
  {id:"dong247",name:"Dong247 – So sánh 25+ đối tác",cc:"VN",from:"VN",
   note:"1 lần đăng ký so sánh hơn 25 công ty tài chính, chọn được nhiều khoản vay cùng lúc. Vay 500k – 30tr, lãi tối đa 20%/năm",
   logo:"dong247",epc:0,link:"https://go.dinos.click/click?a=82662&o=302",
   tags:["500k – 30 triệu","Hơn 25 đối tác","Lãi tối đa 20%/năm","Miễn phí, 24/7"],
   guide:{
    info:[["Số tiền","500.000đ – 30.000.000đ"],["Kỳ hạn","91 – 180 ngày"],["Lãi suất (APR)","0% – 20%/năm, tùy đối tác"],["Đối tác","Hơn 25 công ty tài chính"],["Thời gian so sánh","Khoảng 2 phút"],["Phí dịch vụ Dong247","Miễn phí"]],
    req:["Công dân Việt Nam, đủ tuổi theo yêu cầu của đối tác","CCCD còn hiệu lực","Số điện thoại chính chủ","Tài khoản ngân hàng chính chủ để nhận tiền","Điện thoại hoặc máy tính có Internet"],
    steps:[
     ["Chia sẻ nhu cầu vay","Bấm nút Đăng ký trên thẻ này. Kéo chọn số tiền (500k – 30 triệu) rồi bấm \"Nhận đề xuất vay\". Điền vài thông tin cơ bản."],
     ["So sánh đề xuất","Dong247 hiện bảng đề nghị vay từ các công ty tài chính phù hợp với bạn. So sánh số tiền, kỳ hạn, lãi suất."],
     ["Chọn một hoặc nhiều khoản","Có thể chọn nhiều đề nghị cùng lúc chỉ với 1 lần đăng ký. Mỗi đề nghị dẫn bạn sang trang đối tác để hoàn tất hồ sơ."],
     ["Nhận tiền","Đối tác duyệt và giải ngân vào tài khoản ngân hàng của bạn. Trước khi ký, bạn được xem đầy đủ lãi suất và các khoản phí."]
    ],
    table:{title:"Ví dụ chi phí (theo trang Dong247)",
     head:["Số tiền vay","Kỳ hạn","APR","Trả mỗi tháng","Tổng phải trả"],
     rows:[["10.000.000đ","6 tháng (180 ngày)","20%","≈1.833.333đ","11.000.000đ"]],
     note:"Đây là ví dụ ở mức lãi cao nhất (20%/năm). Chi phí thực tế tùy đối tác bạn chọn."},
    notesTitle:"Mẹo và lưu ý",
    notes:[
     "Dong247 là <b>trang so sánh</b> (chủ sở hữu SIA JEFF, Latvia), không trực tiếp cho vay.",
     "<b>Mẹo:</b> chọn 2–3 đề nghị cùng lúc để tăng cơ hội được duyệt, nhưng chỉ ký khoản bạn trả được.",
     "Xem trạng thái đơn, ngừng nhận tin nhắn hoặc xóa dữ liệu tại mục Hỗ trợ trên dong247.com.",
     "Không chuyển bất kỳ khoản phí nào trước khi nhận tiền. Gặp tin nhắn đáng ngờ thì báo cho Dong247."
    ]
   }},
  /* ---- SOS Credit (GoodAff) — thông tin tóm tắt từ soscredit.vn (12/2026) ---- */
  {id:"soscredit",name:"SOS Credit – Một hồ sơ, nhiều lựa chọn",cc:"VN",from:"VN",
   note:"Điền 1 hồ sơ nhận nhiều đề xuất vay đến 10tr, nhận từ 18 tuổi, tiền về trung bình 15 – 30 phút",
   logo:"soscredit",epc:0,link:"https://go.goodaff.eu/soscredit.vn/h9w9yb7tom",
   tags:["500k – 10 triệu","Trả 3 – 6 tháng","Từ 18 tuổi","Miễn phí, 24/7"],
   guide:{
    info:[["Số tiền","500.000đ – 10.000.000đ"],["Kỳ hạn","3 – 6 tháng"],["Lãi suất (APR)","Tối đa 18,25%/năm, chưa gồm phí"],["Xét duyệt","Thường trong vài phút"],["Nhận tiền","Trung bình 15 – 30 phút sau khi ký hợp đồng"],["Phí dịch vụ SOS Credit","Miễn phí"]],
    req:["Từ 18 tuổi trở lên","CCCD còn hiệu lực","Số điện thoại đang dùng","Tài khoản ngân hàng chính chủ để nhận tiền","Đáp ứng điều kiện của đối tác cho vay"],
    steps:[
     ["Điền đơn đăng ký","Bấm nút Đăng ký trên thẻ này. Chọn số tiền (500k – 10 triệu) và điền biểu mẫu đăng ký."],
     ["Chờ kết quả","Hồ sơ được gửi đến các đối tác tài chính, thường có phản hồi sau vài phút."],
     ["Chọn ưu đãi và ký hợp đồng","Xem các đề xuất, chọn khoản phù hợp nhất và ký hợp đồng trực tuyến. Đọc kỹ lãi, phí và tổng số tiền phải trả trước khi ký."],
     ["Nhận tiền","Sau khi ký hợp đồng, tiền được chuyển vào tài khoản ngân hàng của bạn."]
    ],
    table:{title:"Ví dụ chi phí (theo trang SOS Credit)",
     head:["Số tiền vay","Kỳ hạn","Phí","APR","Tổng phải trả (theo công bố)"],
     rows:[["2.000.000đ","6 tháng","500.000đ","18%","3.000.000đ"]],
     note:"Ví dụ trên trang SOS Credit ghi tổng phải trả 3.000.000đ nhưng chỉ liệt kê phí 500.000đ và APR 18%, các con số chưa khớp hẳn. Ngoài lãi có thể có phí dịch vụ, phí xử lý hồ sơ, bảo hiểm hoặc phí trả trước hạn tùy đối tác. Luôn xem tổng số tiền phải trả trong hợp đồng."},
    notesTitle:"Mẹo và lưu ý",
    notes:[
     "SOS Credit là <b>nền tảng kết nối</b>, không trực tiếp cho vay. Điều khoản vay khác nhau tùy đối tác bạn chọn.",
     "<b>Mẹo:</b> một hồ sơ nhận nhiều đề xuất, nên so sánh tổng số tiền phải trả giữa các đề xuất trước khi ký.",
     "Phí có thể chiếm phần lớn chi phí khoản vay nhỏ: đừng chỉ nhìn lãi suất năm.",
     "Không chuyển bất kỳ khoản phí nào trước khi nhận tiền."
    ]
   }},
  /* ---- LETO Credit (Adpia) — thông tin tóm tắt từ letocredit-vn.com (12/2026) ---- */
  {id:"letocredit",name:"LETO Credit – So sánh vay 2 phút",cc:"VN",from:"VN",
   note:"Đăng ký 2 phút, chọn khoản vay trong danh sách, vay đến 20tr, lãi tối đa 20%/năm, nhận mọi nguồn thu nhập",
   logo:"letocredit",epc:0,link:"https://click.adpia.vn/tracking.php?m=letocredit&a=A100157624&l=9999",
   tags:["200k – 20 triệu","91 ngày – 36 tháng","Lãi tối đa 20%/năm","Miễn phí, 24/7"],
   guide:{
    info:[["Số tiền","200.000đ – 20.000.000đ"],["Kỳ hạn","Từ 91 ngày đến 36 tháng"],["Lãi suất (APR)","0% – 20%/năm, tùy bên cho vay"],["Đăng ký","Chưa đến 2 phút"],["Nhận tiền","Thường 15 – 30 phút sau khi được duyệt"],["Phí dịch vụ LETO Credit","Miễn phí, không cần nhập thẻ hay mã SMS"]],
    req:["Thông tin cá nhân cơ bản","CCCD để xác minh danh tính","Khai báo thu nhập hiện tại (chấp nhận mọi nguồn thu)","Tài khoản ngân hàng chính chủ","Đáp ứng điều kiện của bên cho vay"],
    steps:[
     ["Đăng ký trên web","Bấm nút Đăng ký trên thẻ này. Chọn số tiền và điền thông tin cơ bản, mất chưa đến 2 phút."],
     ["Chọn khoản vay","LETO Credit hiện danh sách khoản vay từ các bên cho vay. So sánh số tiền, kỳ hạn, lãi suất rồi chọn bên phù hợp."],
     ["Hoàn tất hồ sơ tại bên cho vay","Bạn được chuyển sang trang bên cho vay để xác minh CCCD và ký hợp đồng online."],
     ["Nhận tiền","Sau khi được duyệt, tiền thường về tài khoản ngân hàng trong 15 – 30 phút, tùy bên cho vay và ngân hàng."]
    ],
    table:{title:"Ví dụ chi phí (theo trang LETO Credit)",
     head:["Số tiền vay","Kỳ hạn","Lãi suất năm","Tiền lãi","Tổng phải trả"],
     rows:[["10.000.000đ","12 tháng","12%","≈1.200.000đ","≈11.200.000đ"]],
     note:"Ví dụ minh họa của LETO Credit. Lãi suất và điều khoản thực tế do bên cho vay quyết định theo hồ sơ của bạn; có thể có thêm phí, hãy xem tổng số tiền phải trả trong hợp đồng."},
    notesTitle:"Mẹo và lưu ý",
    notes:[
     "LETO Credit là <b>trang so sánh</b> (Livornica AM LLC, Armenia), không trực tiếp cho vay và không phải bên ký hợp đồng tín dụng.",
     "Trang cho biết <b>không cần kiểm tra lịch sử tín dụng</b> ở một số bên cho vay, nhưng mỗi bên có tiêu chí riêng; không có gì đảm bảo được duyệt.",
     "<b>Mẹo:</b> trả khoản vay hiện tại trước khi vay khoản mới để được hạn mức cao hơn về sau.",
     "Không chuyển bất kỳ khoản phí nào trước khi nhận tiền."
    ]
   }},
  /* ---- Vay Mèo (Leadsmatcher) — thông tin tóm tắt từ vaymeo.vn (11/2026) ---- */
  {id:1011,name:"VayMeo (Nhận nợ xấu)",cc:"VN",from:"VN",note:"Con này siêu dễ vay nha anh em",
   logo:"vaymeo.svg",epc:0,link:"https://track.leadsmatcher.com/click?pid=8527&offer_id=1011",
   tags:["500k – 30 triệu","So sánh nhiều đối tác","Miễn phí","Nợ xấu vẫn nộp hồ sơ"],
   guide:{
    info:[["Số tiền đề xuất","500.000đ – 30.000.000đ"],["Kỳ hạn","91 – 120 ngày"],["Lãi suất (APR)","0% – 36%/năm, tùy đối tác"],["Phí dịch vụ Vay Mèo","Miễn phí"],["Hình thức","Điền 1 form, nhận nhiều đề xuất"]],
    req:["Công dân Việt Nam từ 22 tuổi trở lên","Đang sinh sống tại Việt Nam","CMND hoặc CCCD còn hiệu lực","Tài khoản ngân hàng chính chủ tại Việt Nam","Có nguồn thu nhập (tùy đối tác)","Số điện thoại và email đang dùng"],
    steps:[
     ["Chọn số tiền","Bấm nút Đăng ký trên thẻ này. Kéo thanh chọn số tiền cần vay (500k – 30 triệu) rồi bấm \"Nhận đề xuất\"."],
     ["Điền thông tin cơ bản","Họ tên, số điện thoại, email, CCCD, thu nhập. Điền đúng sự thật để nhận đề xuất sát với hồ sơ."],
     ["So sánh các đề xuất","Vay Mèo hiện danh sách khoản vay từ các đối tác phù hợp. Xem kỹ số tiền, kỳ hạn, lãi suất của từng bên."],
     ["Đăng ký tại đối tác","Bấm vào đề xuất bạn chọn, bạn được chuyển sang trang của đối tác. Hoàn tất hồ sơ và ký hợp đồng theo hướng dẫn của họ."],
     ["Nhận kết quả","Đối tác duyệt và giải ngân về tài khoản chính chủ. Thời gian xử lý tùy từng đối tác."]
    ],
    notesTitle:"Mẹo và lưu ý",
    notes:[
     "Vay Mèo là <b>trang so sánh</b>, không trực tiếp cho vay. Lãi suất, kỳ hạn và quyết định duyệt do từng đối tác đưa ra.",
     "<b>Mẹo:</b> có thể đăng ký 2–3 đề xuất để tăng cơ hội được duyệt, nhưng chỉ nhận khoản nào bạn chắc chắn trả được.",
     "Có nợ xấu (CIC) vẫn nộp hồ sơ được, Vay Mèo sẽ giới thiệu đối tác có tiêu chí phù hợp. Không đảm bảo được duyệt.",
     "Đọc kỹ tổng số tiền phải trả trước khi ký. Không chuyển bất kỳ khoản phí nào trước khi nhận tiền."
    ]
   }}
];

/* Thông tin theo quốc gia: ngôn ngữ hiển thị, giấy tờ tùy thân, tiền tệ */
window.COUNTRIES = {
  VN:{lang:"vi",id:"CCCD gắn chip",cur:"VND"},
  MX:{lang:"es",id:"INE + CURP",cur:"MXN"},
  PE:{lang:"es",id:"DNI",cur:"PEN"},
  CO:{lang:"es",id:"Cédula de ciudadanía",cur:"COP"},
  ES:{lang:"es",id:"DNI / NIE",cur:"EUR"},
  KZ:{lang:"ru",id:"Удостоверение личности (ИИН)",cur:"KZT"},
  RO:{lang:"ro",id:"Carte de identitate (CNP)",cur:"RON"},
  DE:{lang:"de",id:"Personalausweis",cur:"EUR"},
  PL:{lang:"pl",id:"Dowód osobisty (PESEL)",cur:"PLN"},
  SE:{lang:"en",id:"BankID",cur:"SEK"},
  ZA:{lang:"en",id:"South African ID",cur:"ZAR"},
  PH:{lang:"en",id:"Government-issued ID",cur:"PHP"},
  MY:{lang:"en",id:"MyKad",cur:"MYR"},
  LK:{lang:"en",id:"NIC",cur:"LKR"},
  UA:{lang:"en",id:"ID card / Passport",cur:"UAH"}
};
