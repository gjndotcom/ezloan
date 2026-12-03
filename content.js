/* ====== NỘI DUNG: THÔNG TIN WEBSITE + BÀI VIẾT BLOG ======
   SITE_INFO : thông tin liên hệ. Trang /lien-he/ chỉ được tạo khi đã điền email.
   INFO      : trang giới thiệu, chính sách…  (https://www.cotienngay30s.online/<slug>/)
   POSTS     : bài viết blog                 (https://www.cotienngay30s.online/tai-chinh-ca-nhan/<slug>/)
               {LIST:id1,id2} = chèn thẻ đối tác theo id trong offers.js
   Sau khi sửa: chạy  node build.js */
window.SITE_INFO = {
  email: "",   /* ví dụ "lienhe@cotienngay30s.online" — điền vào để tạo trang Liên hệ */
  zalo: ""     /* không bắt buộc, ví dụ số Zalo hỗ trợ */
};

window.INFO = [
{
 slug:"gioi-thieu", nav:"Giới thiệu",
 h1:"Giới thiệu Có Tiền Ngay 30s",
 desc:"Có Tiền Ngay 30s là website so sánh và hướng dẫn đăng ký vay online, vay tín chấp, mở thẻ tín dụng tại Việt Nam. Không phải bên cho vay, miễn phí cho người dùng.",
 body:`<p class="lead"><b>Có Tiền Ngay 30s</b> (cotienngay30s.online) là website tổng hợp, so sánh và hướng dẫn đăng ký các sản phẩm vay online, vay tín chấp và thẻ tín dụng đang hoạt động tại Việt Nam.</p>
<h2>Chúng tôi làm gì?</h2>
<ul class="gnotes"><li>Tổng hợp thông tin công khai của từng đối tác: hạn mức, kỳ hạn, lãi suất, điều kiện, ví dụ chi phí.</li><li>Viết lại hướng dẫn đăng ký từng bước bằng ngôn ngữ dễ hiểu, kèm các lỗi hay gặp và cách tránh.</li><li>Chia sẻ kiến thức <a href="/tai-chinh-ca-nhan/">tài chính cá nhân</a>: cách tính lãi, nợ xấu, cách nhận biết lừa đảo.</li></ul>
<h2>Chúng tôi không làm gì?</h2>
<ul class="gnotes"><li><b>Không cho vay</b> và không quyết định việc duyệt hồ sơ. Mọi khoản vay do ngân hàng, công ty tài chính hoặc đối tác cho vay xét duyệt.</li><li><b>Không thu phí</b> người dùng dưới bất kỳ hình thức nào.</li><li><b>Không thu thập</b> CCCD, số tài khoản hay mật khẩu của bạn. Bạn chỉ khai báo thông tin trên trang chính thức của đối tác.</li><li><b>Không bao giờ</b> gọi điện hay nhắn tin yêu cầu chuyển tiền. Ai làm vậy dưới tên website này là lừa đảo.</li></ul>
<h2>Website kiếm tiền thế nào?</h2>
<p>Chúng tôi nhận hoa hồng từ đối tác khi bạn đăng ký qua liên kết trên website. Khoản hoa hồng này <b>không làm tăng</b> chi phí khoản vay của bạn. Chi tiết xem tại <a href="/cong-khai-affiliate/">Công khai affiliate</a>.</p>
<h2>Thông tin được cập nhật thế nào?</h2>
<p>Xem <a href="/chinh-sach-bien-tap/">Chính sách biên tập</a> để biết nguồn thông tin, cách cập nhật và cách chúng tôi sắp xếp các đối tác.</p>`
},
{
 slug:"lien-he", nav:"Liên hệ", needs:["email"],
 h1:"Liên hệ",
 desc:"Liên hệ Có Tiền Ngay 30s để báo thông tin sai, góp ý nội dung hoặc hợp tác.",
 body:`<p class="lead">Bạn thấy thông tin về lãi suất, điều kiện của một đối tác đã cũ hoặc chưa đúng? Hãy báo cho chúng tôi để cập nhật.</p>
<div class="info"><div><small>Email</small><b><a href="mailto:{EMAIL}">{EMAIL}</a></b></div></div>
<h2>Lưu ý</h2>
<ul class="gnotes"><li>Chúng tôi <b>không phải bên cho vay</b>, nên không thể kiểm tra trạng thái hồ sơ, gia hạn hay xử lý khoản vay của bạn. Với các vấn đề đó, hãy liên hệ trực tiếp đối tác bạn đã vay.</li><li>Không gửi CCCD, số tài khoản hay mã OTP qua email.</li></ul>`
},
{
 slug:"cong-khai-affiliate", nav:"Công khai affiliate",
 h1:"Công khai affiliate (liên kết tiếp thị)",
 desc:"Có Tiền Ngay 30s nhận hoa hồng khi bạn đăng ký qua liên kết. Hoa hồng không làm tăng chi phí khoản vay của bạn.",
 body:`<p class="lead">Minh bạch là ưu tiên của chúng tôi. Trang này giải thích cách website có thu nhập.</p>
<h2>Liên kết affiliate là gì?</h2>
<p>Các nút <b>"Đăng ký"</b> trên website là liên kết tiếp thị (affiliate). Khi bạn bấm và đăng ký thành công, đối tác hoặc mạng tiếp thị liên kết (như AccessTrade, Leadsmatcher, GoodAff, Dinos) có thể trả cho chúng tôi một khoản hoa hồng.</p>
<h2>Điều này ảnh hưởng gì đến bạn?</h2>
<ul class="gnotes"><li><b>Không thay đổi chi phí:</b> lãi suất, phí và điều kiện khoản vay của bạn giống hệt như khi bạn tự vào trang của đối tác.</li><li><b>Không ảnh hưởng việc duyệt:</b> đối tác xét duyệt hồ sơ theo tiêu chí riêng.</li><li>Các liên kết này được gắn thuộc tính <code>rel="sponsored"</code> theo hướng dẫn của Google.</li></ul>
<h2>Hoa hồng có ảnh hưởng thứ tự hiển thị không?</h2>
<p>Có thể. Thứ tự các đối tác dựa trên phản hồi thực tế của người dùng về mức độ dễ đăng ký, và cả các yếu tố thương mại. Vì vậy hãy luôn so sánh lãi suất, tổng chi phí và điều kiện của nhiều đối tác trước khi quyết định. Chúng tôi không nhận tiền để viết đánh giá có lợi hay che giấu thông tin bất lợi.</p>`
},
{
 slug:"chinh-sach-bien-tap", nav:"Chính sách biên tập",
 h1:"Chính sách biên tập",
 desc:"Cách Có Tiền Ngay 30s thu thập, kiểm tra và cập nhật thông tin về khoản vay, lãi suất và điều kiện của từng đối tác.",
 body:`<h2>Nguồn thông tin</h2>
<ul class="gnotes"><li>Website chính thức của từng ngân hàng, công ty tài chính, nền tảng so sánh.</li><li>Tài liệu sản phẩm do đối tác cung cấp cho kênh tiếp thị (chỉ phần dành cho khách hàng).</li><li>Thông tin pháp lý công khai: tên công ty, số đăng ký kinh doanh, địa chỉ.</li></ul>
<h2>Nguyên tắc viết</h2>
<ul class="gnotes"><li><b>Chỉ dùng số liệu có nguồn.</b> Khi trang của đối tác ghi các con số mâu thuẫn, chúng tôi dùng con số trong phần điều khoản chính thức và ghi chú lại.</li><li><b>Không tự đặt điều kiện</b> mà đối tác không công bố (ví dụ độ tuổi). Khi thiếu thông tin, chúng tôi ghi rõ "tùy đối tác".</li><li><b>Không hứa hẹn chắc chắn được duyệt.</b> Mọi khoản vay đều do bên cho vay quyết định.</li><li><b>Luôn kèm cảnh báo rủi ro:</b> vay là phải trả, đọc kỹ hợp đồng, không chuyển phí trước.</li><li>Ô <b>💬 chú thích</b> trên thẻ là nhận xét ngắn theo trải nghiệm người dùng, mang tính tham khảo.</li></ul>
<h2>Cập nhật và sửa lỗi</h2>
<p>Mỗi trang đều ghi ngày cập nhật. Chúng tôi rà soát thông tin khi đối tác thay đổi sản phẩm hoặc khi nhận được phản hồi. Nếu bạn thấy thông tin chưa đúng, hãy báo cho chúng tôi.</p>
<h2>Không phải tư vấn tài chính</h2>
<p>Nội dung trên website chỉ nhằm cung cấp thông tin, không phải lời khuyên tài chính cá nhân. Hãy cân nhắc khả năng trả nợ của bạn trước khi vay.</p>`
},
{
 slug:"chinh-sach-bao-mat", nav:"Chính sách bảo mật",
 h1:"Chính sách bảo mật và cookie",
 desc:"Có Tiền Ngay 30s dùng Google Analytics để thống kê ẩn danh, không thu thập CCCD hay thông tin tài chính. Cách từ chối cookie và quyền của bạn.",
 body:`<p class="lead">Chính sách này giải thích dữ liệu nào được thu thập khi bạn dùng website, phù hợp với Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân.</p>
<h2>Dữ liệu chúng tôi KHÔNG thu thập</h2>
<p>Website không có biểu mẫu đăng ký vay. Chúng tôi không thu thập họ tên, CCCD, số điện thoại, số tài khoản hay bất kỳ thông tin tài chính nào của bạn.</p>
<h2>Thống kê truy cập (Google Analytics)</h2>
<ul class="gnotes"><li>Chúng tôi dùng Google Analytics 4 để biết số lượt truy cập, trang được xem, thiết bị, khu vực (ở mức tỉnh/thành) và lượt bấm nút Đăng ký.</li><li>Dữ liệu được tổng hợp ẩn danh, dùng để cải thiện nội dung. Tính năng quảng cáo của Google bị tắt.</li><li>Google Analytics dùng cookie trên trình duyệt của bạn.</li></ul>
<h2>Cách từ chối</h2>
<ul class="gnotes"><li>Bấm <b>"Từ chối"</b> trên thanh thông báo cookie ở cuối trang. Lựa chọn được lưu trên trình duyệt của bạn.</li><li>Muốn chọn lại: xóa dữ liệu trang web (cookie và bộ nhớ) của cotienngay30s.online trong cài đặt trình duyệt, thanh thông báo sẽ hiện lại.</li></ul>
<h2>Khi bạn bấm sang trang đối tác</h2>
<p>Khi bấm "Đăng ký", bạn được chuyển sang trang của mạng tiếp thị và đối tác. Dữ liệu bạn khai báo ở đó do đối tác xử lý theo chính sách bảo mật riêng của họ. Hãy đọc chính sách của đối tác trước khi cung cấp thông tin.</p>
<h2>Thay đổi chính sách</h2>
<p>Chúng tôi có thể cập nhật chính sách này. Ngày cập nhật được ghi ở đầu trang.</p>`
}
];

window.POSTS = [
{
 slug:"dau-hieu-app-vay-lua-dao", date:"2026-12-03",
 title:"7 Dấu Hiệu Nhận Biết App Vay Tiền Lừa Đảo (Cập Nhật Mới)",
 desc:"Cách nhận biết app vay lừa đảo: đòi phí trước, yêu cầu OTP, lãi không công khai, đe dọa đòi nợ… 7 dấu hiệu cần tránh và cách xử lý khi lỡ bị lừa.",
 h1:"7 dấu hiệu nhận biết app vay tiền lừa đảo",
 lead:"Vay online tiện lợi nhưng cũng là mảnh đất của các chiêu lừa đảo: thu \"phí hồ sơ\" rồi biến mất, chiếm đoạt tài khoản ngân hàng, hoặc cho vay lãi cắt cổ rồi khủng bố đòi nợ. Dưới đây là 7 dấu hiệu giúp bạn tránh xa.",
 body:`<h2>1. Đòi chuyển phí trước khi giải ngân</h2>
<p>Đây là dấu hiệu rõ nhất. Các khoản như "phí hồ sơ", "phí bảo hiểm khoản vay", "phí mở khóa tài khoản", "phí chứng minh tài chính" phải chuyển <b>trước</b> khi nhận tiền đều là lừa đảo. Đơn vị cho vay hợp pháp trừ phí (nếu có) vào khoản giải ngân hoặc ghi rõ trong hợp đồng, không bắt bạn chuyển khoản trước.</p>
<h2>2. Hỏi mã OTP, mật khẩu ngân hàng</h2>
<p>Không đơn vị cho vay nào cần mã OTP hay mật khẩu internet banking của bạn. Ai hỏi, dù xưng là nhân viên, đều đang tìm cách chiếm tài khoản.</p>
<h2>3. Liên hệ qua Zalo, Facebook cá nhân</h2>
<p>Tư vấn viên "duyệt vay" qua tài khoản mạng xã hội cá nhân, gửi link lạ, yêu cầu cài file .apk ngoài cửa hàng ứng dụng: rất có thể là lừa đảo hoặc mã độc.</p>
<h2>4. Không công khai lãi suất và thông tin công ty</h2>
<p>Đơn vị uy tín công khai tên công ty, mã số doanh nghiệp, địa chỉ, lãi suất năm (APR) và ví dụ chi phí. Nếu bạn không tìm được những thông tin này, hãy tránh xa.</p>
<h2>5. "Bao duyệt 100%", "không cần giấy tờ", "xóa nợ xấu"</h2>
<p>Không ai đảm bảo chắc chắn được duyệt. Lời hứa "xóa nợ xấu CIC" có thu phí là lừa đảo, vì không ai có quyền xóa lịch sử tín dụng của bạn.</p>
<h2>6. Đòi truy cập danh bạ, ảnh, tin nhắn</h2>
<p>App cho vay "đen" thường xin quyền danh bạ để khủng bố người thân khi bạn trả chậm. Hãy kiểm tra quyền ứng dụng xin khi cài đặt. Một số dịch vụ đăng ký trên web (như <a href="/money-veo/">Money Veo</a>) không cần cài app.</p>
<h2>7. Hợp đồng mập mờ, tiền nhận ít hơn số vay</h2>
<p>Vay 5 triệu nhưng chỉ nhận 3,5 triệu vì bị "trừ phí", kỳ hạn chỉ 7 ngày, phạt trễ hạn tính theo ngày rất cao: đây là đặc điểm của tín dụng đen. Luôn đọc tổng số tiền phải trả trước khi ký.</p>
<h2>Lỡ bị lừa thì làm gì?</h2>
<ul class="gnotes"><li>Gọi ngay tổng đài ngân hàng để khóa tài khoản, thẻ nếu đã lộ OTP hoặc mật khẩu.</li><li>Lưu lại tin nhắn, số tài khoản nhận tiền, ảnh chụp màn hình.</li><li>Trình báo cơ quan công an nơi gần nhất.</li><li>Không chuyển thêm tiền để "lấy lại tiền đã mất": đây là chiêu lừa lần hai.</li></ul>
<h2>Vay ở đâu an toàn?</h2>
<p>Chọn ngân hàng, công ty tài chính được cấp phép hoặc nền tảng công khai thông tin pháp lý. Xem danh sách <a href="/vay-ngan-hang/">vay ngân hàng online</a>, <a href="/vay-tin-chap/">vay tín chấp</a> hoặc <a href="/">so sánh các app vay</a>, mỗi trang đều có phần "có lừa đảo không".</p>`,
 faq:[
  ["App vay đòi phí trước có phải lừa đảo không?","Có. Đơn vị cho vay hợp pháp không yêu cầu chuyển tiền phí trước khi giải ngân. Phí (nếu có) được trừ vào khoản vay hoặc ghi rõ trong hợp đồng."],
  ["Bị app vay lừa đảo phải báo ở đâu?","Liên hệ ngân hàng để khóa tài khoản nếu đã lộ thông tin, lưu lại bằng chứng và trình báo cơ quan công an nơi gần nhất."]]
},
{
 slug:"vay-5-trieu-online", date:"2026-12-03",
 title:"Vay 5 Triệu Online Ở Đâu Nhanh? So Sánh Các App Uy Tín",
 desc:"Cần vay 5 triệu gấp? So sánh các app và ngân hàng cho vay 5 triệu online: hạn mức, lãi suất, thời gian duyệt, điều kiện và chi phí thực tế.",
 h1:"Vay 5 triệu online ở đâu nhanh? So sánh các lựa chọn",
 lead:"5 triệu là mức vay phổ biến nhất khi cần tiền gấp: đóng tiền trọ, viện phí, sửa xe. Dưới đây là các lựa chọn cho vay 5 triệu hoàn toàn online, kèm cách ước tính chi phí để bạn chọn được nơi phù hợp.",
 body:`<h2>Các nơi cho vay 5 triệu online</h2>
{LIST:178,moneyveo,187,1178,dong247,tnex,maxvib}
<h2>Ước tính chi phí vay 5 triệu</h2>
<div class="gtable"><table><thead><tr><th>Lãi suất năm</th><th>Kỳ hạn</th><th>Tiền lãi (ước tính)</th><th>Tổng phải trả</th></tr></thead><tbody>
<tr><td>0% (khoản đầu ở một số nơi)</td><td>7 – 30 ngày</td><td>0đ</td><td>5.000.000đ</td></tr>
<tr><td>18,25%/năm (≈0,05%/ngày)</td><td>100 ngày</td><td>≈250.000đ</td><td>≈5.250.000đ</td></tr>
<tr><td>36%/năm</td><td>120 ngày</td><td>≈592.000đ</td><td>≈5.592.000đ</td></tr>
</tbody></table></div>
<p class="gnote">Cách tính đơn giản: tiền lãi ≈ số tiền vay × lãi suất năm ÷ 365 × số ngày vay. Chi phí thực tế có thể khác do phí dịch vụ và cách tính lãi của từng nơi, hãy xem tổng số tiền phải trả trong hợp đồng.</p>
<h2>Nên chọn nơi nào?</h2>
<ul class="gnotes"><li><b>Cần tiền ngay, vay lần đầu:</b> ưu tiên nơi có ưu đãi 0% khoản đầu và trả trong thời gian được miễn lãi.</li><li><b>Muốn trả góp nhiều tháng:</b> chọn ngân hàng hoặc công ty tài chính như <a href="/tnex/">TNEX</a>, <a href="/max-vib/">MAX by VIB</a>.</li><li><b>Có nợ xấu:</b> xem <a href="/vay-no-xau/">các lựa chọn còn nhận hồ sơ nợ xấu</a>.</li><li><b>Tăng cơ hội duyệt:</b> có thể đăng ký 2 – 3 nơi, nhưng chỉ nhận khoản bạn chắc chắn trả được.</li></ul>
<h2>Chuẩn bị gì để được duyệt nhanh?</h2>
<ul class="gnotes"><li>CCCD gắn chip, ảnh chụp rõ nét, không lóa.</li><li>Số điện thoại chính chủ đã dùng lâu.</li><li>Tài khoản ngân hàng đứng tên bạn.</li><li>Khai thông tin công việc, thu nhập đúng thực tế.</li></ul>`,
 faq:[
  ["Vay 5 triệu online cần giấy tờ gì?","Thường chỉ cần CCCD gắn chip, số điện thoại chính chủ và tài khoản ngân hàng đứng tên bạn. Một số nơi hỏi thêm thông tin công việc và người tham chiếu."],
  ["Vay 5 triệu online bao lâu có tiền?","Tùy nơi, từ vài phút đến 24 giờ sau khi được duyệt. Đăng ký trong giờ hành chính ngày thường thường nhanh hơn."],
  ["Vay 5 triệu lãi bao nhiêu?","Với lãi 18,25%/năm trong 100 ngày, tiền lãi khoảng 250.000đ. Một số nơi miễn lãi khoản đầu nếu trả sớm. Xem tổng số tiền phải trả trong hợp đồng trước khi ký."]]
},
{
 slug:"tra-cuu-no-xau-cic", date:"2026-12-03",
 title:"Cách Tra Cứu Nợ Xấu CIC Trên Điện Thoại Từng Bước",
 desc:"Hướng dẫn tự tra cứu nợ xấu, điểm tín dụng CIC bằng CCCD trên điện thoại. Giải thích 5 nhóm nợ và cách cải thiện lịch sử tín dụng.",
 h1:"Cách tra cứu nợ xấu CIC trên điện thoại",
 lead:"Trước khi vay, nên biết mình có nợ xấu hay không. Bạn có thể tự tra cứu thông tin tín dụng của chính mình tại Trung tâm Thông tin Tín dụng Quốc gia Việt Nam (CIC) bằng CCCD, ngay trên điện thoại.",
 body:`<h2>CIC là gì?</h2>
<p>CIC là đơn vị thuộc Ngân hàng Nhà nước, lưu trữ lịch sử vay và trả nợ của cá nhân tại ngân hàng, công ty tài chính. Khi bạn đăng ký vay, bên cho vay thường tra cứu CIC để đánh giá hồ sơ.</p>
<h2>Các bước tra cứu</h2>
<ol class="timeline">
<li><span class="n">1</span><h3 style="font-size:1rem">Tải ứng dụng hoặc vào web CIC</h3><p>Tải ứng dụng <b>CIC Credit Connect</b> trên CH Play hoặc App Store, hoặc truy cập cổng thông tin chính thức cic.gov.vn. Chỉ dùng ứng dụng và trang chính thức.</p></li>
<li><span class="n">2</span><h3 style="font-size:1rem">Đăng ký tài khoản</h3><p>Nhập số CCCD, họ tên, số điện thoại, email theo hướng dẫn.</p></li>
<li><span class="n">3</span><h3 style="font-size:1rem">Xác thực danh tính</h3><p>Chụp CCCD và xác thực khuôn mặt hoặc làm theo bước xác minh mà hệ thống yêu cầu, sau đó nhập mã OTP.</p></li>
<li><span class="n">4</span><h3 style="font-size:1rem">Đăng nhập và tra cứu</h3><p>Chọn mục tra cứu báo cáo tín dụng hoặc điểm tín dụng. Mức phí (nếu có) và số lần tra cứu miễn phí được hiển thị trong ứng dụng.</p></li>
<li><span class="n">5</span><h3 style="font-size:1rem">Đọc kết quả</h3><p>Xem các khoản vay đang có, nhóm nợ và lịch sử trả nợ. Đối chiếu với các khoản vay bạn biết.</p></li>
</ol>
<h2>5 nhóm nợ nghĩa là gì?</h2>
<div class="gtable"><table><thead><tr><th>Nhóm</th><th>Tình trạng</th><th>Ảnh hưởng</th></tr></thead><tbody>
<tr><td>Nhóm 1</td><td>Nợ đủ tiêu chuẩn, trả đúng hạn hoặc quá hạn dưới 10 ngày</td><td>Bình thường</td></tr>
<tr><td>Nhóm 2</td><td>Nợ cần chú ý, quá hạn 10 – 90 ngày</td><td>Khó vay ngân hàng hơn</td></tr>
<tr><td>Nhóm 3</td><td>Nợ dưới tiêu chuẩn, quá hạn 91 – 180 ngày</td><td>Nợ xấu</td></tr>
<tr><td>Nhóm 4</td><td>Nợ nghi ngờ, quá hạn 181 – 360 ngày</td><td>Nợ xấu</td></tr>
<tr><td>Nhóm 5</td><td>Nợ có khả năng mất vốn, quá hạn trên 360 ngày</td><td>Nợ xấu</td></tr>
</tbody></table></div>
<p class="gnote">Cách phân nhóm trên là cách hiểu phổ biến theo quy định của Ngân hàng Nhà nước; tổ chức tín dụng có thể xếp nhóm cao hơn tùy trường hợp.</p>
<h2>Có nợ xấu thì làm gì?</h2>
<ul class="gnotes"><li>Liên hệ bên cho vay để trả hết khoản quá hạn, giữ lại chứng từ tất toán.</li><li>Sau khi trả hết, duy trì trả đúng hạn các khoản khác để cải thiện lịch sử.</li><li>Cần vay gấp trong thời gian này: tham khảo <a href="/vay-no-xau/">các lựa chọn còn nhận hồ sơ nợ xấu</a>, nhưng chỉ vay số tiền chắc chắn trả được.</li><li>Cảnh giác dịch vụ "xóa nợ xấu" có thu phí: đều là lừa đảo.</li></ul>`,
 faq:[
  ["Tra cứu CIC có mất phí không?","Tùy thời điểm và số lần tra cứu. Mức phí và số lần miễn phí được hiển thị trong ứng dụng CIC Credit Connect hoặc trên cic.gov.vn."],
  ["Nợ xấu nhóm mấy?","Nợ nhóm 3, 4, 5 (quá hạn từ 91 ngày trở lên) được xem là nợ xấu."],
  ["Trả hết nợ rồi có hết nợ xấu ngay không?","Không ngay lập tức. Lịch sử nợ xấu vẫn được lưu một thời gian theo quy định, nên hãy duy trì trả đúng hạn để cải thiện hồ sơ."]]
},
{
 slug:"bi-tu-choi-vay", date:"2026-12-03",
 title:"Bị App Vay Từ Chối: 8 Nguyên Nhân Thường Gặp Và Cách Khắc Phục",
 desc:"Vì sao hồ sơ vay online bị từ chối? Ảnh CCCD mờ, thông tin không khớp, SIM mới, nợ xấu… 8 nguyên nhân phổ biến và cách khắc phục để lần sau được duyệt.",
 h1:"Bị app vay từ chối: nguyên nhân và cách khắc phục",
 lead:"Bị từ chối vay không có nghĩa là bạn không thể vay được. Phần lớn hồ sơ bị loại vì những lỗi nhỏ có thể sửa. Dưới đây là 8 nguyên nhân thường gặp nhất.",
 body:`<h2>1. Ảnh CCCD hoặc ảnh chân dung không đạt</h2>
<p>Ảnh mờ, nhòe, lóa đèn, mất góc, đeo kính, đội mũ là lý do bị loại phổ biến nhất. <b>Cách khắc phục:</b> đặt CCCD trên mặt bàn trơn màu tối, đủ sáng, chụp thẳng, thấy đủ 4 góc. Ảnh chân dung chụp chính diện, không đeo kính, không có người phía sau.</p>
<h2>2. Thông tin khai không khớp CCCD</h2>
<p>Sai một ký tự trong họ tên, ngày sinh hay địa chỉ cũng khiến hệ thống tự động từ chối. Hãy điền đúng như trên CCCD.</p>
<h2>3. Dùng SIM mới hoặc SIM không chính chủ</h2>
<p>Nhiều bên cho vay chấm điểm dựa trên thời gian sử dụng số điện thoại. Hãy dùng SIM chính chủ đã dùng lâu.</p>
<h2>4. Khai thu nhập, công việc không thực tế</h2>
<p>Khai quá cao hoặc ghi công ty không có thật dễ bị phát hiện khi gọi xác minh. Không làm công ty thì ghi đúng công việc tự do đang làm (bán hàng online, chạy xe, hộ kinh doanh…).</p>
<h2>5. Người tham chiếu không nghe máy</h2>
<p>Báo trước cho người thân, đồng nghiệp mà bạn ghi tên, và chỉ ghi số đang dùng được.</p>
<h2>6. Có nợ xấu hoặc nợ quá hạn</h2>
<p>Ngân hàng hầu như từ chối khi có nợ xấu. <a href="/tai-chinh-ca-nhan/tra-cuu-no-xau-cic/">Tra cứu CIC</a> để biết tình trạng của mình, và tham khảo <a href="/vay-no-xau/">các lựa chọn còn nhận hồ sơ nợ xấu</a>.</p>
<h2>7. Đăng ký quá nhiều nơi trong thời gian ngắn</h2>
<p>Đăng ký dồn dập chục nơi trong một ngày có thể bị đánh giá là đang thiếu tiền nghiêm trọng. Chọn 2 – 3 nơi phù hợp nhất thay vì đăng ký tràn lan.</p>
<h2>8. Không đáp ứng điều kiện cơ bản</h2>
<p>Chưa đủ tuổi, CCCD hết hạn, đang có khoản vay chưa trả tại chính nơi đó. Hãy đọc kỹ điều kiện trên trang hướng dẫn của từng đối tác trước khi đăng ký.</p>
<h2>Bị từ chối rồi, bao lâu đăng ký lại được?</h2>
<p>Tùy nơi. Một số ngân hàng như VPBank yêu cầu chờ 30 ngày. Với app vay và trang so sánh, bạn có thể thử ngay nơi khác vì mỗi bên có tiêu chí riêng.</p>
<h2>Các lựa chọn để thử</h2>
{LIST:178,187,moneyveo,1178}`,
 faq:[
  ["Bị từ chối vay có ảnh hưởng điểm tín dụng không?","Bản thân việc bị từ chối không phải là nợ xấu. Tuy nhiên đăng ký quá nhiều nơi trong thời gian ngắn có thể khiến bên cho vay đánh giá hồ sơ thận trọng hơn."],
  ["Bị từ chối bao lâu được đăng ký lại?","Tùy đơn vị: có nơi cho thử lại ngay, có ngân hàng yêu cầu chờ 30 ngày. Hãy sửa nguyên nhân bị từ chối trước khi đăng ký lại."]]
}
];
