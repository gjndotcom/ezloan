/* ====== TRANG CHỦ ĐỀ (SEO) ======
   Mỗi mục tạo 1 trang tại https://www.cotienngay30s.online/<slug>/
   topic : lấy các đối tác có topics chứa giá trị này trong seo.js (bỏ trống = trang bài viết, không có danh sách)
   body  : nội dung HTML; {LIST} = vị trí chèn danh sách đối tác
   Sau khi sửa: chạy  node build.js */
window.PAGES = [
{
 slug:"vay-tin-chap", topic:"vay-tin-chap", nav:"Vay tín chấp",
 title:"Vay Tín Chấp Online: So Sánh Ngân Hàng, Công Ty Tài Chính ({MY})",
 desc:"Vay tín chấp, vay tín dụng không cần tài sản đảm bảo: so sánh VPBank, FE CREDIT, TNEX, MAX by VIB về hạn mức, lãi suất, kỳ hạn và hướng dẫn đăng ký online.",
 h1:"Vay tín chấp online: so sánh và hướng dẫn đăng ký",
 lead:"Vay tín chấp (còn gọi là vay tín dụng cá nhân, vay tiêu dùng) là khoản vay <b>không cần tài sản đảm bảo</b>. Ngân hàng hoặc công ty tài chính duyệt dựa trên CCCD, thu nhập và lịch sử tín dụng của bạn.",
 body:`<h2>Các khoản vay tín chấp đăng ký online</h2>{LIST}
<h2>Vay tín chấp khác vay app thế nào?</h2>
<div class="gtable"><table><thead><tr><th></th><th>Vay tín chấp ngân hàng / công ty tài chính</th><th>Vay qua app, trang so sánh</th></tr></thead><tbody>
<tr><td>Hạn mức</td><td>Thường 10 – 100 triệu, có nơi đến 1 tỷ</td><td>Thường 500.000đ – 30 triệu</td></tr>
<tr><td>Kỳ hạn</td><td>6 – 60 tháng, trả góp hằng tháng</td><td>Khoảng 2 – 6 tháng</td></tr>
<tr><td>Lãi suất</td><td>Thường thấp hơn, nhưng cần hồ sơ tốt</td><td>Dao động rộng, khoản đầu có nơi 0%</td></tr>
<tr><td>Nợ xấu</td><td>Hầu như không duyệt</td><td>Một số đối tác vẫn nhận hồ sơ</td></tr>
<tr><td>Thời gian</td><td>Vài phút đến 1 – 2 ngày</td><td>Vài phút đến 24 giờ</td></tr>
</tbody></table></div>
<h2>Điều kiện vay tín chấp thường gặp</h2>
<ul class="gnotes"><li>Công dân Việt Nam, thường từ 18 – 23 tuổi trở lên tùy nơi.</li><li>CCCD gắn chip còn hạn, số điện thoại chính chủ.</li><li>Có công việc, thu nhập (một số nơi không cần chứng minh thu nhập, ví dụ TNEX).</li><li>Không có nợ xấu nhóm 3 trở lên trên CIC (với ngân hàng).</li></ul>
<h2>Cách chọn khoản vay tín chấp phù hợp</h2>
<ul class="gnotes"><li><b>So sánh tổng tiền phải trả</b>, không chỉ nhìn lãi suất. Lãi tính trên dư nợ gốc ban đầu (như TNEX) sẽ tốn hơn lãi tính trên dư nợ giảm dần.</li><li><b>Xem phí trả trước hạn.</b> Ví dụ VPBank thu 1% – 5% số tiền trả trước tùy thời điểm.</li><li><b>Bảo hiểm khoản vay không bắt buộc.</b> Bạn có quyền từ chối.</li><li><b>Chỉ vay số tiền trả được:</b> tiền trả góp mỗi tháng nên dưới 30 – 40% thu nhập.</li></ul>`,
 faq:[
  ["Vay tín chấp là gì?","Là khoản vay không cần tài sản đảm bảo. Bên cho vay xét duyệt dựa trên giấy tờ tùy thân, thu nhập và lịch sử tín dụng của bạn."],
  ["Vay tín chấp và vay tín dụng có giống nhau không?","Trong cách nói thông thường, \"vay tín dụng\" cá nhân thường được hiểu là vay tín chấp tiêu dùng. Ngoài ra \"tín dụng\" còn bao gồm thẻ tín dụng, nơi bạn được cấp một hạn mức chi tiêu."],
  ["Vay tín chấp online bao lâu có tiền?","Tùy nơi: MAX by VIB quảng cáo giải ngân khoảng 3 phút, TNEX khoảng 30 phút, VPBank giải ngân tự động sau khi ký hợp đồng điện tử trong khung giờ làm việc."],
  ["Có nợ xấu vay tín chấp ngân hàng được không?","Hầu như không. Ngân hàng thường yêu cầu không có nợ xấu, nợ quá hạn. Bạn có thể tham khảo trang Vay khi có nợ xấu để xem các lựa chọn khác."]]
},
{
 slug:"vay-ngan-hang", topic:"vay-ngan-hang", nav:"Vay ngân hàng",
 title:"Vay Ngân Hàng Online: Điều Kiện, Lãi Suất, Cách Đăng Ký ({MY})",
 desc:"Vay ngân hàng online không cần đến quầy: VPBank, MAX by VIB, TNEX (MSB). So sánh hạn mức, lãi suất, điều kiện và hướng dẫn đăng ký vay, mở thẻ từng bước.",
 h1:"Vay ngân hàng online: điều kiện, lãi suất và cách đăng ký",
 lead:"Nhiều ngân hàng đã cho phép <b>đăng ký vay và ký hợp đồng hoàn toàn online</b>: chụp CCCD, xác thực khuôn mặt, ký điện tử và nhận tiền vào tài khoản, không cần ra quầy. Dưới đây là các sản phẩm của ngân hàng và đơn vị thuộc ngân hàng mà bạn có thể đăng ký ngay.",
 body:`<h2>Sản phẩm vay và thẻ của ngân hàng</h2>{LIST}
<h2>Vay ngân hàng online cần những gì?</h2>
<ul class="gnotes"><li>CCCD gắn chip (nhiều app đọc chip bằng NFC trên điện thoại).</li><li>Số điện thoại chính chủ, dùng lâu.</li><li>Tài khoản ngân hàng đứng tên bạn để nhận giải ngân.</li><li>Thông tin công việc, thu nhập và người tham chiếu.</li><li>Lịch sử tín dụng tốt: không có nợ xấu, nợ quá hạn.</li></ul>
<h2>Quy trình chung</h2>
<ol class="timeline"><li><span class="n">1</span><h5>Đăng ký trên web hoặc app</h5><p>Nhập số điện thoại, xác thực OTP.</p></li><li><span class="n">2</span><h5>Chụp CCCD và khuôn mặt (eKYC)</h5><p>Ảnh rõ nét, không lóa, đủ 4 góc. Có nơi gọi video xác minh.</p></li><li><span class="n">3</span><h5>Khai thông tin và chọn khoản vay</h5><p>Ngân hàng đưa ra hạn mức, bạn chọn số tiền, kỳ hạn.</p></li><li><span class="n">4</span><h5>Ký hợp đồng điện tử</h5><p>Đọc kỹ lãi suất, phí, lịch trả nợ rồi xác nhận bằng OTP.</p></li><li><span class="n">5</span><h5>Nhận tiền</h5><p>Tiền về tài khoản đã đăng ký.</p></li></ol>
<h2>Lưu ý trước khi vay ngân hàng</h2>
<ul class="gnotes"><li>Lãi suất quảng cáo (ví dụ \"từ 0,92%/tháng\") là <b>mức thấp nhất</b>; mức thực tế tùy hồ sơ.</li><li>Hỏi rõ <b>phí trả nợ trước hạn</b> và <b>bảo hiểm khoản vay</b> (không bắt buộc).</li><li>Ngân hàng không bao giờ yêu cầu chuyển tiền phí trước khi giải ngân. Gặp yêu cầu này là lừa đảo.</li></ul>`,
 faq:[
  ["Vay ngân hàng online có an toàn không?","An toàn nếu bạn đăng ký qua website hoặc ứng dụng chính thức của ngân hàng. Không cung cấp mã OTP cho ai và không chuyển tiền phí trước khi nhận tiền vay."],
  ["Vay ngân hàng online được bao nhiêu?","Tùy sản phẩm và hồ sơ: VPBank vay tín chấp 10 – 100 triệu, MAX by VIB vay nhanh đến 30 triệu và vay tiền mặt đến 1 tỷ, TNEX đến 30 triệu."],
  ["Không có bảng lương có vay ngân hàng được không?","Một số sản phẩm không yêu cầu chứng minh thu nhập, ví dụ TNEX. Với ngân hàng truyền thống, có thu nhập ổn định giúp tăng khả năng được duyệt và hạn mức."],
  ["Bị từ chối vay ngân hàng phải làm sao?","Kiểm tra lại ảnh CCCD, thông tin khai báo và lịch sử tín dụng CIC. Một số ngân hàng yêu cầu chờ 30 ngày mới đăng ký lại. Trong lúc chờ, bạn có thể tham khảo các khoản vay app hạn mức nhỏ."]]
},
{
 slug:"the-tin-dung", topic:"the-tin-dung", nav:"Thẻ tín dụng",
 title:"Mở Thẻ Tín Dụng Online Duyệt Nhanh: VPBank, MAX by VIB ({MY})",
 desc:"Mở thẻ tín dụng online 100%, có kết quả sau vài phút: so sánh hạn mức, lãi suất, phí thường niên các dòng thẻ VPBank và MAX Card của VIB, kèm hướng dẫn đăng ký.",
 h1:"Mở thẻ tín dụng online: so sánh và hướng dẫn",
 lead:"Thẻ tín dụng cho bạn một <b>hạn mức chi tiêu trước, trả sau</b>. Nếu trả đủ dư nợ trước ngày đến hạn, bạn thường không mất lãi (miễn lãi khoảng 45 – 55 ngày tùy ngân hàng). Hiện nhiều ngân hàng cho mở thẻ hoàn toàn online.",
 body:`<h2>Thẻ tín dụng mở online</h2>{LIST}
<h2>Thẻ tín dụng hay vay tiền mặt?</h2>
<ul class="gnotes"><li><b>Chọn thẻ tín dụng</b> nếu bạn cần chi tiêu, mua sắm, trả góp 0% tại cửa hàng và có thể trả đủ mỗi tháng.</li><li><b>Chọn vay tiền mặt</b> nếu cần tiền mặt một lần và muốn trả góp cố định.</li><li><b>Rút tiền mặt từ thẻ tín dụng</b> thường bị tính phí và lãi ngay từ ngày rút, nên hạn chế.</li></ul>
<h2>Mẹo để mở thẻ dễ được duyệt</h2>
<ul class="gnotes"><li>Ảnh CCCD rõ nét, đặt trên mặt phẳng trơn, không lóa.</li><li>Khai thông tin đúng với CCCD và thực tế công việc.</li><li>Dùng số điện thoại chính chủ đã dùng trên 1 tháng.</li><li>Không đăng ký dồn dập nhiều ngân hàng trong vài ngày.</li></ul>`,
 faq:[
  ["Mở thẻ tín dụng online mất bao lâu?","Với VPBank có kết quả sau vài phút; MAX Card của VIB được giới thiệu là mở online trong khoảng 10 phút. Thẻ vật lý sẽ được gửi về sau."],
  ["Mở thẻ tín dụng có mất phí không?","Thường có phí thường niên (ví dụ VPBank 150.000đ – 1.200.000đ chưa VAT tùy dòng thẻ), một số thẻ miễn phí năm đầu nếu đạt điều kiện chi tiêu."],
  ["Có nợ xấu mở thẻ tín dụng được không?","Hầu như không. Ngân hàng thường yêu cầu không có nợ xấu, nợ quá hạn."],
  ["Lãi suất thẻ tín dụng tính thế nào?","Chỉ phát sinh lãi khi bạn không trả hết dư nợ trước ngày đến hạn, hoặc khi rút tiền mặt. Lãi suất thẻ thường cao (khoảng 2,8% – 4%/tháng), nên hãy trả đủ mỗi kỳ."]]
},
{
 slug:"vay-no-xau", topic:"vay-no-xau", nav:"Vay khi có nợ xấu",
 title:"App Vay Tiền Khi Có Nợ Xấu: Lựa Chọn Nào Còn Nhận Hồ Sơ? ({MY})",
 desc:"Bị nợ xấu CIC có vay được không? Danh sách app và trang so sánh vẫn nhận hồ sơ khi lịch sử tín dụng chưa tốt, kèm cách kiểm tra CIC và cách thoát nợ xấu.",
 h1:"Vay tiền khi có nợ xấu: những lựa chọn còn nhận hồ sơ",
 lead:"Ngân hàng hầu như không duyệt khi bạn có nợ xấu. Một số app và trang so sánh vẫn <b>nhận hồ sơ</b> và kết nối bạn với bên cho vay có tiêu chí khác nhau. Lưu ý quan trọng: <b>nhận hồ sơ không có nghĩa là chắc chắn được duyệt</b>, và hạn mức thường thấp hơn.",
 body:`<h2>Các lựa chọn vẫn nhận hồ sơ nợ xấu</h2>{LIST}
<h2>Nợ xấu là gì?</h2>
<p>Khi bạn trả nợ quá hạn, khoản nợ bị ghi nhận trên Trung tâm Thông tin Tín dụng Quốc gia (CIC). Nợ quá hạn từ 91 ngày trở lên được xếp vào <b>nhóm 3 – 5 (nợ xấu)</b>. Thông tin này có thể ảnh hưởng đến các khoản vay sau trong nhiều năm.</p>
<h2>Cách kiểm tra mình có nợ xấu không</h2>
<ul class="gnotes"><li>Tải ứng dụng <b>CIC Credit Connect</b> hoặc truy cập cic.gov.vn, đăng ký bằng CCCD để tra cứu thông tin tín dụng của chính mình.</li><li>Hỏi trực tiếp ngân hàng hoặc công ty tài chính bạn đang vay.</li></ul>
<h2>Làm sao để thoát nợ xấu?</h2>
<ul class="gnotes"><li>Trả hết khoản nợ quá hạn càng sớm càng tốt, giữ lại chứng từ tất toán.</li><li>Sau khi tất toán, lịch sử nợ xấu vẫn được lưu một thời gian theo quy định, nên hãy duy trì trả đúng hạn các khoản khác.</li><li>Không vay chỗ này đắp chỗ kia: dễ rơi vào vòng nợ.</li></ul>
<h2>Cảnh giác lừa đảo \"bao đậu nợ xấu\"</h2>
<ul class="gnotes"><li>Không ai \"xóa nợ xấu\" hay \"bao duyệt\" được bằng tiền. Đây là chiêu lừa đảo phổ biến.</li><li>Không chuyển bất kỳ khoản phí nào (phí hồ sơ, phí bảo hiểm, phí mở khóa) trước khi nhận tiền vay.</li><li>Không cung cấp mã OTP, mật khẩu ngân hàng cho bất kỳ ai.</li></ul>`,
 faq:[
  ["Nợ xấu có vay app được không?","Có thể. Một số app và trang so sánh vẫn nhận hồ sơ và giới thiệu bạn đến bên cho vay có tiêu chí khác nhau. Tuy nhiên tỷ lệ duyệt thấp hơn, hạn mức nhỏ hơn và không có gì đảm bảo chắc chắn."],
  ["Nợ xấu nhóm mấy thì không vay được ngân hàng?","Nợ nhóm 3 – 5 (quá hạn từ 91 ngày trở lên) là nợ xấu; hầu hết ngân hàng sẽ từ chối. Nợ nhóm 2 (quá hạn 10 – 90 ngày) cũng làm giảm khả năng được duyệt."],
  ["Kiểm tra nợ xấu CIC ở đâu?","Bạn có thể tự tra cứu qua ứng dụng CIC Credit Connect hoặc cổng thông tin cic.gov.vn bằng CCCD của mình."],
  ["Có dịch vụ nào xóa nợ xấu nhanh không?","Không. Mọi lời mời \"xóa nợ xấu\" có thu phí đều là lừa đảo. Cách duy nhất là trả hết nợ quá hạn và duy trì lịch sử trả nợ tốt."]]
},
{
 slug:"tai-chinh-ca-nhan", nav:"Tài chính cá nhân",
 title:"Tài Chính Cá Nhân: Quản Lý Chi Tiêu, Vay Nợ Thông Minh ({MY})",
 desc:"Kiến thức tài chính cá nhân cho người đi làm: lập ngân sách 50/30/20, quỹ khẩn cấp, cách tính lãi vay, khi nào nên vay và cách tránh bẫy nợ.",
 h1:"Tài chính cá nhân: quản lý chi tiêu và vay nợ thông minh",
 lead:"Vay tiền chỉ là một công cụ. Quản lý tài chính cá nhân tốt giúp bạn <b>ít phải vay hơn</b>, và khi cần vay thì chọn được khoản vay rẻ, trả đúng hạn, không rơi vào vòng nợ.",
 body:`<h2>Bài viết mới</h2>{POSTS}
<h2>1. Lập ngân sách theo quy tắc 50/30/20</h2>
<p>Chia thu nhập hằng tháng thành 3 phần: <b>50%</b> cho nhu cầu thiết yếu (nhà ở, ăn uống, đi lại, hóa đơn), <b>30%</b> cho mong muốn cá nhân (giải trí, mua sắm), <b>20%</b> để tiết kiệm và trả nợ. Với thu nhập 10 triệu: 5 triệu thiết yếu, 3 triệu cá nhân, 2 triệu tiết kiệm.</p>
<h2>2. Xây quỹ khẩn cấp trước</h2>
<p>Quỹ khẩn cấp nên bằng <b>3 – 6 tháng chi phí thiết yếu</b>, để trong tài khoản dễ rút. Khi ốm đau, mất việc hay xe hỏng, bạn dùng quỹ này thay vì vay nóng lãi cao.</p>
<h2>3. Hiểu cách tính lãi trước khi vay</h2>
<ul class="gnotes"><li><b>Lãi suất năm (APR)</b> là con số để so sánh các khoản vay. 18,25%/năm tương đương khoảng 0,05%/ngày.</li><li>Ví dụ: vay 2.000.000đ, lãi 18,25%/năm trong 100 ngày → tiền lãi khoảng 2.000.000 × 0,05% × 100 = <b>100.000đ</b>.</li><li><b>Lãi trên dư nợ giảm dần</b> rẻ hơn lãi trên dư nợ gốc ban đầu, dù cùng một con số lãi suất.</li><li>Luôn hỏi tổng số tiền phải trả, gồm cả phí và bảo hiểm.</li></ul>
<h2>4. Khi nào nên vay?</h2>
<ul class="gnotes"><li><b>Nên:</b> chi phí cần thiết và gấp (y tế, học phí, sửa chữa), khi bạn biết chắc nguồn tiền để trả.</li><li><b>Không nên:</b> vay để mua sắm theo cảm hứng, đánh bạc, đầu tư rủi ro, hoặc vay để trả khoản vay khác.</li><li>Tổng tiền trả nợ mỗi tháng nên <b>dưới 30 – 40% thu nhập</b>.</li></ul>
<h2>5. Giữ lịch sử tín dụng tốt</h2>
<ul class="gnotes"><li>Trả đúng hạn, kể cả các khoản nhỏ: trễ hạn sẽ bị ghi nhận trên CIC.</li><li>Không đăng ký vay quá nhiều nơi cùng lúc nếu không cần.</li><li>Trả đúng hạn giúp bạn được nâng hạn mức và lãi tốt hơn ở lần sau.</li></ul>
<h2>6. Tránh lừa đảo tài chính</h2>
<ul class="gnotes"><li>Không chuyển phí trước khi nhận tiền vay.</li><li>Không cung cấp OTP, mật khẩu, ảnh CCCD cho người lạ qua mạng xã hội.</li><li>Chỉ đăng ký qua website, ứng dụng chính thức.</li></ul>
<h2>Cần vay ngay?</h2>
<p>Xem <a href="/vay-tin-chap/">vay tín chấp</a>, <a href="/vay-ngan-hang/">vay ngân hàng online</a>, <a href="/the-tin-dung/">mở thẻ tín dụng</a> hoặc <a href="/">so sánh các app vay tiền</a>.</p>`,
 faq:[
  ["Quy tắc 50/30/20 là gì?","Là cách chia thu nhập: 50% cho nhu cầu thiết yếu, 30% cho mong muốn cá nhân, 20% để tiết kiệm và trả nợ."],
  ["Quỹ khẩn cấp nên có bao nhiêu?","Khoảng 3 – 6 tháng chi phí sinh hoạt thiết yếu, để ở nơi dễ rút khi cần."],
  ["Trả nợ bao nhiêu mỗi tháng là an toàn?","Tổng số tiền trả nợ mỗi tháng nên dưới 30 – 40% thu nhập để vẫn đủ chi tiêu và tiết kiệm."]]
}
];
