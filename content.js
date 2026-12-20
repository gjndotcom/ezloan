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
},
{
 slug:"vay-tien-bang-cccd-gan-chip", date:"2026-12-03",
 title:"Vay Tiền Bằng CCCD Gắn Chip: Cần Gì, Vay Ở Đâu, Mẹo Duyệt Nhanh",
 desc:"Vay tiền chỉ cần CCCD gắn chip: vì sao các app và ngân hàng yêu cầu chip, cách kiểm tra điện thoại có NFC, danh sách nơi cho vay và mẹo chụp CCCD để được duyệt nhanh.",
 h1:"Vay tiền bằng CCCD gắn chip: cần gì và vay ở đâu?",
 lead:"Hầu hết khoản vay online hiện nay chỉ cần <b>CCCD gắn chip</b> và điện thoại. Chip giúp bên cho vay xác minh danh tính tự động (eKYC) trong vài phút, nên hồ sơ được duyệt nhanh hơn và không cần gặp mặt.",
 body:`<h2>Vì sao bên cho vay yêu cầu CCCD gắn chip?</h2>
<ul class="gnotes"><li><b>Đọc thông tin tự động:</b> hệ thống quét ảnh hoặc đọc chip để lấy họ tên, ngày sinh, địa chỉ, giảm lỗi gõ sai.</li><li><b>Chống giả mạo:</b> dữ liệu trong chip được ký số, khó làm giả hơn ảnh chụp thẻ.</li><li><b>Đối chiếu khuôn mặt:</b> ảnh trong chip được so với ảnh selfie hoặc cuộc gọi video của bạn.</li></ul>
<h2>Chuẩn bị gì trước khi vay?</h2>
<ul class="gnotes"><li>CCCD gắn chip (hoặc thẻ Căn cước mới) <b>còn hạn</b>, không bong tróc, không mờ số.</li><li>Điện thoại có camera tốt. Một số app (ví dụ <a href="/fe-credit/">FE CREDIT</a>) đọc chip bằng <b>NFC</b>, nên điện thoại có NFC sẽ thuận tiện hơn.</li><li>Số điện thoại chính chủ đã dùng lâu, tài khoản ngân hàng đứng tên bạn.</li></ul>
<h2>Cách kiểm tra điện thoại có NFC</h2>
<ul class="gnotes"><li><b>Android:</b> vào Cài đặt, tìm "NFC". Nếu có công tắc NFC thì bật lên.</li><li><b>iPhone:</b> iPhone 7 trở lên có NFC và thường đọc được chip CCCD trong các app hỗ trợ.</li><li>Khi đọc chip: áp mặt sau CCCD vào vùng NFC (thường ở giữa lưng máy hoặc gần camera), giữ yên vài giây đến khi app báo xong.</li></ul>
<h2>Nơi cho vay chỉ cần CCCD</h2>
{LIST:tnex,maxvib,fecredit,moneyveo,178,187}
<h2>Mẹo chụp CCCD để không bị từ chối</h2>
<ul class="gnotes"><li>Đặt CCCD trên mặt bàn trơn, màu tối, đủ ánh sáng, không bật đèn flash.</li><li>Chụp thẳng, thấy đủ 4 góc, không che ngón tay lên thẻ.</li><li>Ảnh selfie chụp chính diện, không đeo kính, không đội mũ, phía sau không có người khác.</li><li>Nếu thông tin trên CCCD khác thông tin bạn khai (ví dụ đổi địa chỉ), hãy khai đúng theo thẻ.</li></ul>
<h2>Cẩn thận lộ thông tin CCCD</h2>
<p>Chỉ chụp CCCD trên app hoặc web chính thức của bên cho vay. <b>Không gửi ảnh CCCD qua Zalo, Facebook</b> cho người tự xưng là nhân viên tư vấn: ảnh CCCD có thể bị dùng để mở tài khoản, vay hộ dưới tên bạn. Xem thêm <a href="/tai-chinh-ca-nhan/dau-hieu-app-vay-lua-dao/">dấu hiệu app vay lừa đảo</a>.</p>`,
 faq:[
  ["Vay tiền chỉ cần CCCD có được không?","Được với nhiều app và một số ngân hàng số, nhưng bạn vẫn cần thêm số điện thoại chính chủ, tài khoản ngân hàng và thông tin công việc. Kết quả duyệt còn tùy lịch sử tín dụng."],
  ["CCCD không gắn chip có vay online được không?","Một số nơi vẫn chấp nhận ảnh chụp CCCD, nhưng nhiều ngân hàng và công ty tài chính yêu cầu CCCD gắn chip để xác minh tự động. Nên đổi sang thẻ gắn chip để dễ được duyệt."],
  ["Điện thoại không có NFC có vay được không?","Được. Nhiều app chỉ cần chụp ảnh CCCD và khuôn mặt. NFC chỉ cần với một số app yêu cầu đọc chip."]]
},
{
 slug:"vay-khong-can-chung-minh-thu-nhap", date:"2026-12-03",
 title:"Vay Không Cần Chứng Minh Thu Nhập: Ở Đâu, Điều Kiện, Lưu Ý",
 desc:"Làm tự do, không có bảng lương có vay được không? Các nơi cho vay không yêu cầu chứng minh thu nhập, cách khai thông tin công việc để tăng tỷ lệ duyệt và những rủi ro cần biết.",
 h1:"Vay không cần chứng minh thu nhập: vay ở đâu, khai thế nào?",
 lead:"Người làm tự do, bán hàng online, chạy xe công nghệ thường không có hợp đồng lao động hay sao kê lương. Tin tốt là nhiều khoản vay online <b>không yêu cầu nộp giấy tờ chứng minh thu nhập</b>. Bạn chỉ cần khai thông tin công việc trung thực.",
 body:`<h2>\"Không cần chứng minh thu nhập\" nghĩa là gì?</h2>
<p>Bạn không phải nộp hợp đồng lao động, bảng lương hay sao kê ngân hàng. Tuy nhiên bên cho vay <b>vẫn hỏi</b> nghề nghiệp và thu nhập ước tính, và có thể chấm điểm dựa trên lịch sử tín dụng, thời gian dùng số điện thoại, thông tin người tham chiếu.</p>
<h2>Các lựa chọn phù hợp</h2>
{LIST:tnex,moneyveo,1178,187,dong247}
<p class="gnote"><a href="/tnex/">TNEX</a> ghi rõ không cần chứng minh thu nhập. Với các app khác, bạn khai thu nhập trong hồ sơ; một số nơi như <a href="/vayvnd/">VayVnd</a> có thể yêu cầu thêm sao kê lương hoặc hợp đồng lao động ở một số hồ sơ.</p>
<h2>Cách khai công việc khi làm tự do</h2>
<ul class="gnotes"><li>Ghi đúng công việc đang làm: <b>bán hàng online, tài xế công nghệ, hộ kinh doanh, thợ tự do</b>… Không ghi tên công ty không có thật.</li><li>Thu nhập ghi mức <b>trung bình thực tế</b> mỗi tháng, không thổi phồng.</li><li>Người tham chiếu là người thân, bạn bè có số điện thoại đang dùng, và đã được báo trước.</li></ul>
<h2>Muốn hạn mức cao hơn?</h2>
<ul class="gnotes"><li>Nhận tiền qua tài khoản ngân hàng đều đặn giúp tạo lịch sử giao dịch tốt.</li><li>Trả đúng hạn các khoản vay nhỏ để được nâng hạn mức lần sau.</li><li>Nếu có hợp đồng lao động và bảng lương, <a href="/vay-ngan-hang/">vay ngân hàng</a> thường cho hạn mức cao và lãi thấp hơn.</li></ul>
<h2>Lưu ý chi phí</h2>
<p>Khoản vay không cần chứng minh thu nhập thường có <b>chi phí cao hơn</b> vay ngân hàng, vì rủi ro của bên cho vay lớn hơn. Hãy xem tổng số tiền phải trả (gồm phí tư vấn, phí dịch vụ) trước khi ký, và chỉ vay số tiền trả được.</p>`,
 faq:[
  ["Làm tự do có vay online được không?","Được. Nhiều app và công ty tài chính nhận người làm tự do. Bạn khai đúng công việc và thu nhập thực tế; không cần nộp hợp đồng lao động."],
  ["Không chứng minh thu nhập vay được bao nhiêu?","Thường từ vài trăm nghìn đến khoảng 30 triệu tùy nơi, ví dụ TNEX cho vay đến 30 triệu. Lần vay đầu hạn mức thường thấp hơn."],
  ["Khai thu nhập cao hơn thực tế có sao không?","Không nên. Thông tin sai lệch dễ bị phát hiện khi xác minh và khiến hồ sơ bị từ chối; vay vượt khả năng trả cũng dễ dẫn đến nợ quá hạn."]]
},
{
 slug:"vay-tin-chap-va-the-chap", date:"2026-12-03",
 title:"Vay Tín Chấp Và Vay Thế Chấp Khác Nhau Thế Nào? Nên Chọn Loại Nào",
 desc:"So sánh vay tín chấp và vay thế chấp: tài sản đảm bảo, hạn mức, lãi suất, kỳ hạn, thủ tục, rủi ro. Khi nào nên vay tín chấp, khi nào nên vay thế chấp.",
 h1:"Vay tín chấp và vay thế chấp khác nhau thế nào?",
 lead:"Điểm khác lớn nhất: <b>vay thế chấp cần tài sản đảm bảo</b> (nhà, đất, xe, sổ tiết kiệm), còn <b>vay tín chấp thì không</b>, bên cho vay dựa vào uy tín, thu nhập và lịch sử tín dụng của bạn. Từ đó kéo theo khác biệt về hạn mức, lãi suất và thủ tục.",
 body:`<h2>Bảng so sánh nhanh</h2>
<div class="gtable"><table><thead><tr><th></th><th>Vay tín chấp</th><th>Vay thế chấp</th></tr></thead><tbody>
<tr><td>Tài sản đảm bảo</td><td>Không cần</td><td>Cần (nhà, đất, xe, sổ tiết kiệm…)</td></tr>
<tr><td>Hạn mức</td><td>Thường vài triệu đến vài trăm triệu, tùy thu nhập</td><td>Có thể rất lớn, tính theo giá trị tài sản</td></tr>
<tr><td>Lãi suất</td><td>Cao hơn</td><td>Thấp hơn</td></tr>
<tr><td>Kỳ hạn</td><td>Vài tháng đến khoảng 5 năm</td><td>Có thể 10 – 25 năm (vay mua nhà)</td></tr>
<tr><td>Thủ tục</td><td>Đơn giản, có thể 100% online</td><td>Thẩm định tài sản, công chứng, đăng ký thế chấp</td></tr>
<tr><td>Thời gian</td><td>Vài phút đến vài ngày</td><td>Vài ngày đến vài tuần</td></tr>
<tr><td>Rủi ro khi không trả</td><td>Phí phạt, nợ xấu, bị đòi nợ</td><td>Phí phạt, nợ xấu, <b>có thể mất tài sản</b></td></tr>
</tbody></table></div>
<h2>Khi nào nên vay tín chấp?</h2>
<ul class="gnotes"><li>Cần số tiền vừa phải cho tiêu dùng: sửa nhà nhỏ, mua đồ gia dụng, học phí, viện phí.</li><li>Không có tài sản để thế chấp hoặc không muốn đem tài sản ra cầm cố.</li><li>Cần tiền nhanh, muốn đăng ký online.</li></ul>
<p>Xem các khoản <a href="/vay-tin-chap/">vay tín chấp online</a> đang có.</p>
<h2>Khi nào nên vay thế chấp?</h2>
<ul class="gnotes"><li>Cần số tiền lớn: mua nhà, mua xe, vốn kinh doanh.</li><li>Muốn lãi suất thấp và trả trong thời gian dài.</li><li>Có tài sản hợp pháp đứng tên mình và chấp nhận thủ tục lâu hơn.</li></ul>
<h2>Một số lưu ý chung</h2>
<ul class="gnotes"><li>So sánh <b>tổng số tiền phải trả</b>, không chỉ lãi suất quảng cáo.</li><li>Hỏi rõ cách tính lãi: <a href="/tai-chinh-ca-nhan/cach-tinh-lai-vay/">dư nợ giảm dần hay dư nợ gốc ban đầu</a>.</li><li>Đọc kỹ phí trả nợ trước hạn và bảo hiểm khoản vay (thường không bắt buộc).</li></ul>`,
 faq:[
  ["Vay tín chấp có cần tài sản không?","Không. Vay tín chấp dựa vào thu nhập, giấy tờ tùy thân và lịch sử tín dụng, không cần thế chấp tài sản."],
  ["Vay thế chấp lãi suất có thấp hơn tín chấp không?","Thường thấp hơn, vì bên cho vay có tài sản đảm bảo nên rủi ro thấp hơn."],
  ["Vay online là tín chấp hay thế chấp?","Hầu hết khoản vay online qua app, ngân hàng số là vay tín chấp."]]
},
{
 slug:"cach-tinh-lai-vay", date:"2026-12-03",
 title:"Cách Tính Lãi Vay: Dư Nợ Giảm Dần Và Dư Nợ Gốc (Có Ví Dụ)",
 desc:"Cách tính lãi vay theo dư nợ gốc ban đầu (lãi phẳng) và dư nợ giảm dần, có ví dụ vay 12 triệu trong 12 tháng. Vì sao cùng lãi suất mà tiền lãi chênh nhau gần gấp đôi.",
 h1:"Cách tính lãi vay: dư nợ giảm dần và dư nợ gốc ban đầu",
 lead:"Hai khoản vay cùng ghi \"24%/năm\" có thể khiến bạn trả tiền lãi <b>chênh nhau gần gấp đôi</b>. Lý do nằm ở cách tính lãi. Hiểu điều này giúp bạn so sánh đúng các khoản vay.",
 body:`<h2>1. Lãi tính trên dư nợ gốc ban đầu (lãi phẳng)</h2>
<p>Tiền lãi mỗi tháng tính trên <b>toàn bộ số tiền vay ban đầu</b>, dù bạn đã trả bớt gốc. Công thức: <b>Lãi mỗi tháng = Số tiền vay × lãi suất tháng</b>.</p>
<h2>2. Lãi tính trên dư nợ giảm dần</h2>
<p>Tiền lãi mỗi tháng chỉ tính trên <b>số gốc còn nợ</b>. Càng trả, gốc càng giảm, tiền lãi càng ít. Có hai cách trả phổ biến: <b>trả góp đều</b> (mỗi tháng trả cùng một số tiền) và <b>gốc đều</b> (mỗi tháng trả cùng số gốc, lãi giảm dần).</p>
<h2>Ví dụ: vay 12 triệu, 12 tháng, lãi 24%/năm (2%/tháng)</h2>
<div class="gtable"><table><thead><tr><th>Cách tính</th><th>Trả mỗi tháng</th><th>Tổng tiền lãi</th><th>Tổng phải trả</th></tr></thead><tbody>
<tr><td>Dư nợ gốc ban đầu</td><td>1.240.000đ (đều)</td><td><b>2.880.000đ</b></td><td>14.880.000đ</td></tr>
<tr><td>Dư nợ giảm dần, trả góp đều</td><td>≈1.134.715đ (đều)</td><td><b>≈1.616.580đ</b></td><td>≈13.616.580đ</td></tr>
<tr><td>Dư nợ giảm dần, gốc đều</td><td>Tháng đầu 1.240.000đ, giảm dần còn 1.020.000đ</td><td><b>1.560.000đ</b></td><td>13.560.000đ</td></tr>
</tbody></table></div>
<p class="gnote">Cách tính: lãi phẳng = 12.000.000 × 2% × 12 tháng. Gốc đều: mỗi tháng trả 1.000.000đ gốc, lãi = 2% × dư nợ còn lại (12 triệu, 11 triệu… 1 triệu). Số liệu làm tròn.</p>
<p>Cùng con số 24%/năm, cách tính trên dư nợ gốc ban đầu khiến tiền lãi cao hơn khoảng <b>1,8 lần</b>.</p>
<h2>Đừng quên phí</h2>
<p>Nhiều khoản vay online ghi lãi suất thấp nhưng thu thêm <b>phí tư vấn, phí dịch vụ, phí nền tảng</b>. Ví dụ trên trang của <a href="/moneycat/#chi-phi">MoneyCat</a>, vay 4 triệu trong 4 tháng có tiền lãi khoảng 151.000đ nhưng phí lên đến 1.215.000đ. Vì vậy luôn so sánh <b>tổng số tiền phải trả</b>.</p>
<h2>Cách so sánh hai khoản vay đúng</h2>
<ul class="gnotes"><li>Hỏi rõ: lãi tính trên dư nợ gốc hay dư nợ giảm dần?</li><li>Cộng tất cả phí bắt buộc vào chi phí.</li><li>So sánh <b>tổng số tiền phải trả</b> với cùng số tiền vay và cùng kỳ hạn.</li><li>Xem phí trả nợ trước hạn nếu bạn định trả sớm.</li></ul>`,
 faq:[
  ["Lãi suất dư nợ giảm dần là gì?","Là cách tính lãi chỉ trên số tiền gốc còn nợ. Trả càng nhiều gốc, tiền lãi các kỳ sau càng giảm."],
  ["Lãi phẳng 24%/năm tương đương bao nhiêu lãi dư nợ giảm dần?","Với khoản vay trả góp 12 tháng, lãi phẳng 24%/năm tốn tiền lãi gần gấp đôi so với 24%/năm tính trên dư nợ giảm dần."],
  ["Làm sao biết tổng số tiền phải trả?","Bên cho vay hợp pháp phải ghi tổng số tiền phải trả và lịch trả nợ trong hợp đồng. Hãy đọc kỹ trước khi ký."]]
},
{
 slug:"so-sanh-moneycat-vayvnd", date:"2026-12-03",
 title:"MoneyCat Hay VayVnd? So Sánh Hạn Mức, Chi Phí, Điều Kiện",
 desc:"So sánh MoneyCat và VayVnd: số tiền, kỳ hạn, độ tuổi, chi phí thực tế gồm phí, quyền hủy khoản vay, nợ xấu. Nên chọn app nào cho nhu cầu của bạn.",
 h1:"MoneyCat hay VayVnd? So sánh chi tiết",
 lead:"MoneyCat và VayVnd là hai lựa chọn được nhiều người đăng ký trên website. Cả hai đều là <b>nền tảng kết nối</b> với đối tác cho vay, đăng ký online, nhận hồ sơ nợ xấu. Nhưng hạn mức, kỳ hạn và cách tính chi phí khá khác nhau.",
 body:`<h2>Bảng so sánh</h2>
<div class="gtable"><table><thead><tr><th></th><th><a href="/moneycat/">MoneyCat</a></th><th><a href="/vayvnd/">VayVnd</a></th></tr></thead><tbody>
<tr><td>Số tiền</td><td>500.000đ – 10 triệu</td><td>1 – 15 triệu</td></tr>
<tr><td>Kỳ hạn</td><td>91 – 182 ngày, trả góp</td><td>Khoảng 61 – 90 ngày, tất toán sớm được</td></tr>
<tr><td>Độ tuổi</td><td>22 – 60</td><td>Từ 18</td></tr>
<tr><td>Ví dụ chi phí</td><td>Vay 4 triệu/4 tháng → trả ≈5,37 triệu</td><td>Vay 2 triệu/90 ngày → trả ≈2,75 triệu</td></tr>
<tr><td>Phí ngoài lãi</td><td>Phí tư vấn + phí dịch vụ</td><td>Phí tư vấn + phí truy cập phần mềm</td></tr>
<tr><td>Ưu đãi</td><td>0% lãi cho khách mới</td><td>Hủy khoản vay trong 24h không mất phí</td></tr>
<tr><td>Nợ xấu</td><td>Vẫn nhận hồ sơ, duyệt lâu hơn</td><td>Vẫn kết nối, hạn mức thấp</td></tr>
<tr><td>Đơn vị vận hành</td><td>Cty TNHH DV Cầm đồ Anh Tú</td><td>Cty TNHH Flexio</td></tr>
</tbody></table></div>
{LIST:178,187}
<h2>Nên chọn MoneyCat khi…</h2>
<ul class="gnotes"><li>Bạn muốn <b>trả góp dài hơn</b> (đến khoảng 6 tháng) để mỗi kỳ trả nhẹ hơn.</li><li>Bạn là khách mới và muốn thử ưu đãi 0% lãi.</li><li>Bạn cần dưới 10 triệu.</li></ul>
<h2>Nên chọn VayVnd khi…</h2>
<ul class="gnotes"><li>Bạn cần số tiền cao hơn (đến 15 triệu, tùy hồ sơ).</li><li>Bạn muốn có <b>quyền hủy trong 24 giờ</b> nếu đổi ý sau khi nhận tiền.</li><li>Bạn dưới 22 tuổi (VayVnd nhận từ 18 tuổi).</li></ul>
<h2>Có nên đăng ký cả hai?</h2>
<p>Có thể, vì là hai nền tảng khác nhau, tăng cơ hội được duyệt. Nhưng <b>cả hai đều có phí ngoài lãi khá cao</b>: hãy xem kỹ tổng số tiền phải trả và chỉ nhận khoản bạn chắc chắn trả được. Nếu có thu nhập ổn định và không nợ xấu, <a href="/vay-ngan-hang/">vay ngân hàng</a> thường rẻ hơn.</p>`,
 faq:[
  ["MoneyCat và VayVnd app nào dễ duyệt hơn?","Không có con số chính thức. Cả hai đều nhận hồ sơ nợ xấu và kết nối với nhiều đối tác; kết quả tùy hồ sơ của bạn. Có thể đăng ký cả hai để tăng cơ hội."],
  ["MoneyCat và VayVnd app nào rẻ hơn?","Tùy số tiền và kỳ hạn. Theo ví dụ trên trang của mỗi bên, chi phí ngoài gốc đều khoảng 34 – 38% khoản vay. Hãy so sánh tổng số tiền phải trả trong hợp đồng."]]
},
{
 slug:"so-sanh-cashspace-crezu", date:"2026-12-03",
 title:"Cash Space Hay Crezu? Hai Trang So Sánh Vay Cùng Một Công Ty",
 desc:"Cash Space và Crezu khác gì nhau? Cùng thuộc Fininity OÜ, cùng hạn mức 500k – 20 triệu, lãi 0 – 36%/năm. So sánh cách đăng ký và có nên dùng cả hai.",
 h1:"Cash Space hay Crezu? Có nên dùng cả hai?",
 lead:"Ít người biết <b>Cash Space và Crezu là hai thương hiệu của cùng một công ty</b> (Fininity OÜ, Estonia). Cả hai đều là trang so sánh: bạn điền đơn, nhận danh sách đề xuất từ các bên cho vay, rồi đăng ký tại bên bạn chọn.",
 body:`<h2>Bảng so sánh</h2>
<div class="gtable"><table><thead><tr><th></th><th><a href="/cashspace/">Cash Space</a></th><th><a href="/crezu/">Crezu</a></th></tr></thead><tbody>
<tr><td>Công ty</td><td colspan="2">Fininity OÜ (Estonia), không trực tiếp cho vay</td></tr>
<tr><td>Số tiền</td><td>500.000đ – 20 triệu</td><td>500.000đ – 20 triệu</td></tr>
<tr><td>Kỳ hạn, lãi</td><td colspan="2">91 – 120 ngày, APR 0% – 36%/năm tùy bên cho vay</td></tr>
<tr><td>Ví dụ chi phí</td><td colspan="2">Vay 2 triệu/4 tháng → trả 2.024.333đ (APR 3,65%)</td></tr>
<tr><td>Cách đăng ký</td><td>Chọn số tiền, trả lời một số câu hỏi</td><td>Chỉ cần số điện thoại, khoảng 2 phút</td></tr>
<tr><td>Ưu đãi</td><td colspan="2">Một số bên 0% lãi cho khách mới</td></tr>
<tr><td>Phí dịch vụ</td><td colspan="2">Miễn phí với người dùng</td></tr>
</tbody></table></div>
{LIST:412,239}
<h2>Có nên đăng ký cả hai?</h2>
<p>Thường <b>không cần</b>. Vì cùng công ty, danh sách đối tác cho vay của hai trang có thể trùng nhau nhiều. Đăng ký cả hai dễ khiến bạn nhận nhiều tin nhắn, cuộc gọi mà không tăng thêm nhiều cơ hội. Hãy chọn một trang, sau đó so sánh với nền tảng khác công ty như <a href="/dong247/">Dong247</a> hoặc <a href="/vaymeo/">Vay Mèo</a> nếu muốn thêm lựa chọn.</p>
<h2>Chọn trang nào?</h2>
<ul class="gnotes"><li><b>Crezu:</b> nếu muốn đăng ký nhanh nhất, chỉ với số điện thoại.</li><li><b>Cash Space:</b> nếu muốn trả lời thêm vài câu hỏi để nhận đề xuất sát hơn.</li></ul>
<h2>Lưu ý</h2>
<ul class="gnotes"><li>Ưu đãi 0% chỉ có ở <b>một số</b> bên cho vay, cho khách mới.</li><li>Điều kiện và chi phí thực tế do bên cho vay bạn chọn quyết định; đọc kỹ hợp đồng trước khi ký.</li><li>Không chuyển bất kỳ khoản phí nào trước khi nhận tiền.</li></ul>`,
 faq:[
  ["Cash Space và Crezu có phải một công ty không?","Có. Cả hai là thương hiệu của Fininity OÜ (Estonia, số đăng ký 14523902), theo thông tin công khai trên website của họ."],
  ["Cash Space và Crezu có cho vay trực tiếp không?","Không. Cả hai chỉ là trang so sánh, kết nối bạn với các bên cho vay; hồ sơ và hợp đồng làm trên trang của bên cho vay."]]
},
{
 slug:"app-vay-khong-doi-danh-ba", date:"2026-12-04",
 title:"App Vay Tiền Không Đòi Danh Bạ: Lựa Chọn An Toàn Và Cách Kiểm Tra Quyền",
 desc:"Sợ app vay đọc danh bạ rồi gọi làm phiền người thân? Danh sách nơi vay đăng ký trên web, không cần cài app, cách kiểm tra và thu hồi quyền danh bạ trên Android, iPhone.",
 h1:"App vay tiền không đòi danh bạ: chọn nơi nào, kiểm tra thế nào?",
 lead:"Nỗi lo lớn nhất khi vay online là bị <b>đọc danh bạ</b> rồi gọi điện làm phiền người thân, đồng nghiệp. Cách an toàn nhất là chọn nơi <b>đăng ký ngay trên web</b>, không cần cài app, và biết cách kiểm tra quyền mà ứng dụng xin trên điện thoại.",
 body:`<h2>Vì sao app vay \"đen\" hay đòi danh bạ?</h2>
<p>Các app cho vay nặng lãi thường xin quyền danh bạ, ảnh, tin nhắn để <b>gây áp lực đòi nợ</b>: nhắn tin, gọi điện cho người thân khi bạn trả chậm. Theo chính sách của Google Play, ứng dụng cho vay cá nhân không được phép truy cập danh bạ hay ảnh của người dùng. App nào vẫn đòi quyền này là dấu hiệu đáng ngờ.</p>
<h2>Nơi vay đăng ký trên web, không cần cài app</h2>
{LIST:moneyveo,1178,187,dong247,1011,412}
<p class="gnote">Đăng ký trên trình duyệt thì website không thể đọc danh bạ trong điện thoại của bạn. <a href="/money-veo/">Money Veo</a> đăng ký hoàn toàn trên web; các trang so sánh như Dong247, Vay Mèo, Cash Space chuyển bạn sang trang của đối tác — hãy để ý nếu đối tác yêu cầu cài app.</p>
<h2>Khác biệt giữa danh bạ và người tham chiếu</h2>
<p>Nhiều nơi hợp pháp vẫn hỏi <b>1 – 2 người tham chiếu</b> (người thân, đồng nghiệp). Đây là thông tin bạn <b>tự nhập và tự chọn</b>, khác với việc app tự đọc toàn bộ danh bạ. Hãy báo trước cho người bạn ghi tên.</p>
<h2>Cách kiểm tra và thu hồi quyền danh bạ</h2>
<ul class="gnotes"><li><b>Android:</b> Cài đặt → Ứng dụng → chọn app → Quyền → Danh bạ → chọn <b>Không cho phép</b>. Làm tương tự với Ảnh, Tin nhắn, Vị trí nếu không cần.</li><li><b>iPhone:</b> Cài đặt → Quyền riêng tư & Bảo mật → Danh bạ → tắt app vay khỏi danh sách.</li><li>Trước khi cài, đọc mục <b>\"Quyền\"</b> hoặc <b>\"An toàn dữ liệu\"</b> trên CH Play / App Store.</li><li>Chỉ cài app từ cửa hàng chính thức, <b>không cài file .apk</b> do người lạ gửi.</li></ul>
<h2>Lỡ bị app đọc danh bạ và làm phiền người thân?</h2>
<ul class="gnotes"><li>Thu hồi quyền ngay theo hướng dẫn trên và gỡ app.</li><li>Lưu lại tin nhắn, cuộc gọi đe dọa làm bằng chứng.</li><li>Báo cho người thân không chuyển tiền hay cung cấp thông tin cho số lạ.</li><li>Trình báo công an nếu bị đe dọa, bôi nhọ. Xem thêm <a href="/tai-chinh-ca-nhan/dau-hieu-app-vay-lua-dao/">dấu hiệu app vay lừa đảo</a>.</li></ul>`,
 faq:[
  ["App vay nào không đòi danh bạ?","Cách chắc chắn nhất là chọn nơi đăng ký trên web như Money Veo hoặc các trang so sánh, vì trình duyệt không cho website đọc danh bạ. Với app, kiểm tra mục Quyền trước khi cài và từ chối quyền danh bạ."],
  ["Từ chối quyền danh bạ có vay được không?","Với đơn vị hợp pháp thì có. Họ hỏi người tham chiếu do bạn tự nhập, không cần đọc toàn bộ danh bạ."],
  ["App vay gọi điện cho người thân có vi phạm không?","Thu thập và dùng dữ liệu cá nhân của người khác mà không có sự đồng ý có thể vi phạm quy định bảo vệ dữ liệu cá nhân. Hãy lưu bằng chứng và trình báo cơ quan chức năng khi bị đe dọa, làm phiền."]]
},
{
 slug:"vay-tien-cho-sinh-vien", date:"2026-12-04",
 title:"Vay Tiền Cho Sinh Viên: Lựa Chọn An Toàn, Điều Kiện Và Lưu Ý",
 desc:"Sinh viên cần tiền đóng học phí, sinh hoạt nên vay ở đâu? Vay ưu đãi Ngân hàng Chính sách xã hội, app vay nhận từ 18 tuổi, điều kiện, chi phí và cách tránh bẫy nợ.",
 h1:"Vay tiền cho sinh viên: nên vay ở đâu cho an toàn?",
 lead:"Sinh viên thường cần tiền gấp cho học phí, tiền trọ, laptop. Nhưng thu nhập chưa ổn định nên rất dễ rơi vào bẫy nợ nếu chọn sai nơi vay. Bài này xếp các lựa chọn theo thứ tự <b>nên ưu tiên</b>.",
 body:`<h2>1. Ưu tiên: vay ưu đãi cho học sinh, sinh viên</h2>
<p>Nhà nước có chương trình <b>tín dụng ưu đãi cho học sinh, sinh viên</b> có hoàn cảnh khó khăn, thực hiện qua <b>Ngân hàng Chính sách xã hội</b>. Lãi suất thấp hơn rất nhiều so với vay online, và thường được trả nợ sau khi ra trường. Hồ sơ làm qua gia đình tại địa phương (tổ tiết kiệm và vay vốn ở xã, phường). Hãy hỏi phòng công tác sinh viên của trường hoặc Ngân hàng Chính sách xã hội nơi gia đình cư trú để biết mức vay và điều kiện hiện hành.</p>
<h2>2. Hỏi trường về học bổng, miễn giảm, trả học phí nhiều đợt</h2>
<p>Nhiều trường cho <b>gia hạn hoặc chia nhỏ học phí</b>, có quỹ hỗ trợ sinh viên khó khăn. Đây là cách không tốn lãi.</p>
<h2>3. Nếu cần vay online: chọn nơi nhận đúng độ tuổi</h2>
<div class="gtable"><table><thead><tr><th>Nơi vay</th><th>Độ tuổi</th><th>Số tiền</th></tr></thead><tbody>
<tr><td><a href="/vayvnd/">VayVnd</a></td><td>Từ 18</td><td>1 – 15 triệu</td></tr>
<tr><td><a href="/tnex/">TNEX</a></td><td>18 – 50</td><td>Đến 30 triệu, không cần chứng minh thu nhập</td></tr>
<tr><td><a href="/money-veo/">Money Veo</a></td><td>20 – 80</td><td>500k – 30 triệu</td></tr>
<tr><td><a href="/moneycat/">MoneyCat</a>, <a href="/vay-xanh/">Vay Xanh</a></td><td>Từ 22</td><td>Không phù hợp đa số sinh viên năm 1 – 3</td></tr>
</tbody></table></div>
{LIST:187,tnex,moneyveo}
<h2>Quy tắc vay an toàn cho sinh viên</h2>
<ul class="gnotes"><li><b>Chỉ vay số nhỏ</b> và có nguồn trả rõ ràng (tiền gia đình gửi, lương làm thêm).</li><li>Xem <b>tổng số tiền phải trả</b> gồm cả phí: khoản 2 triệu có thể phải trả 2,7 – 2,8 triệu sau 3 tháng.</li><li><b>Không vay để mua sắm</b>, chơi game, đầu tư theo hội nhóm.</li><li><b>Không vay chỗ này trả chỗ kia</b>: đây là cách nợ tăng nhanh nhất.</li><li>Không cho bạn bè mượn CCCD, không đứng tên vay hộ.</li></ul>
<h2>Cảnh giác các chiêu lừa nhắm vào sinh viên</h2>
<ul class="gnotes"><li>\"Vay không cần giấy tờ, chỉ cần thẻ sinh viên\" kèm yêu cầu chuyển phí trước: lừa đảo.</li><li>Việc làm thêm online đòi nạp tiền để nhận nhiệm vụ: lừa đảo.</li><li>Người lạ mượn CCCD, tài khoản ngân hàng để \"nhận hộ tiền\": có thể khiến bạn liên quan đến hành vi phạm pháp.</li></ul>
<p>Xem thêm <a href="/tai-chinh-ca-nhan/">kiến thức tài chính cá nhân</a> để lập ngân sách tháng và xây quỹ khẩn cấp nhỏ.</p>`,
 faq:[
  ["Sinh viên 18 tuổi có vay online được không?","Một số nơi nhận từ 18 tuổi như VayVnd, TNEX. Nhiều nơi khác yêu cầu từ 20 – 22 tuổi. Hồ sơ vẫn cần CCCD, tài khoản ngân hàng chính chủ và thông tin thu nhập."],
  ["Sinh viên nên vay ở đâu lãi thấp nhất?","Chương trình tín dụng ưu đãi cho học sinh, sinh viên qua Ngân hàng Chính sách xã hội có lãi thấp nhất. Vay online luôn đắt hơn nhiều."],
  ["Sinh viên không có thu nhập có vay được không?","Rất khó và không nên. Nếu vay, chỉ vay số nhỏ khi có nguồn trả rõ ràng, và ưu tiên nơi không yêu cầu chứng minh thu nhập."]]
},
{
 slug:"vay-tien-nhan-tien-trong-ngay", date:"2026-12-04",
 title:"Vay Tiền Online Nhận Tiền Trong Ngày: Nơi Nào Nhanh Nhất, Giờ Nào Nên Đăng Ký",
 desc:"Cần tiền gấp hôm nay? So sánh thời gian giải ngân của các app và ngân hàng (từ 3 phút đến 24 giờ), khung giờ nên đăng ký và 6 mẹo để nhận tiền nhanh nhất.",
 h1:"Vay tiền online nhận tiền trong ngày: nơi nào nhanh nhất?",
 lead:"Khi cần tiền gấp, điều quan trọng nhất là <b>thời gian từ lúc đăng ký đến lúc tiền về tài khoản</b>. Tùy nơi, con số này có thể từ vài phút đến 24 giờ. Đăng ký <b>đúng giờ</b> và <b>chuẩn bị sẵn hồ sơ</b> giúp bạn nhận tiền nhanh hơn đáng kể.",
 body:`<h2>Thời gian giải ngân của từng nơi</h2>
<div class="gtable"><table><thead><tr><th>Nơi vay</th><th>Thời gian (theo công bố)</th><th>Ghi chú</th></tr></thead><tbody>
<tr><td><a href="/max-vib/">MAX by VIB</a></td><td>Khoảng 3 phút</td><td>Vay nhanh đến 30 triệu, cần cài app</td></tr>
<tr><td><a href="/moneycat/">MoneyCat</a></td><td>Nhanh nhất khoảng 5 phút, 24/7</td><td>Chú ý phí tư vấn, phí dịch vụ</td></tr>
<tr><td><a href="/vayvnd/">VayVnd</a></td><td>Nhiều hồ sơ khoảng 5 phút sau khi duyệt</td><td>Hủy trong 24h không mất phí</td></tr>
<tr><td><a href="/tnex/">TNEX</a></td><td>Duyệt và giải ngân khoảng 30 phút</td><td>Không cần chứng minh thu nhập</td></tr>
<tr><td><a href="/vay-xanh/">Vay Xanh</a></td><td>15 phút – 24 giờ</td><td>Nhận về ATM hoặc ví MoMo</td></tr>
<tr><td><a href="/credy/">Credy</a></td><td>Duyệt trước 15h có thể nhận trong ngày</td><td>Gửi chiều thứ Bảy thường nhận sáng thứ Hai</td></tr>
<tr><td><a href="/vpbank-vay-tin-chap/">VPBank vay tín chấp</a></td><td>Giải ngân T2 – T6: 7:00 – 19:50, T7: 7:00 – 14:00</td><td>Khách mới cần gọi video xác minh</td></tr>
</tbody></table></div>
<p class="gnote">Thời gian thực tế tùy hồ sơ, giờ đăng ký và hệ thống ngân hàng nhận tiền. \"Duyệt nhanh\" không có nghĩa là chắc chắn được duyệt.</p>
{LIST:maxvib,178,187,tnex}
<h2>Đăng ký giờ nào để nhận tiền nhanh nhất?</h2>
<ul class="gnotes"><li><b>Sáng đến đầu giờ chiều ngày thường</b> (khoảng 8h – 15h, thứ Hai đến thứ Sáu) là lúc nhanh nhất: bộ phận xét duyệt và hệ thống ngân hàng đều hoạt động.</li><li><b>Tối muộn, cuối tuần, ngày lễ</b>: một số nơi vẫn duyệt tự động, nhưng bước gọi xác minh hoặc chuyển tiền có thể dời sang ngày làm việc tiếp theo.</li><li>Với ngân hàng, xem kỹ <b>khung giờ gọi video và giải ngân</b> (ví dụ VPBank).</li></ul>
<h2>6 mẹo để tiền về nhanh</h2>
<ul class="gnotes"><li><b>Chuẩn bị sẵn</b> CCCD gắn chip, số tài khoản ngân hàng chính chủ, thông tin công việc và người tham chiếu trước khi bắt đầu.</li><li><b>Chụp CCCD và selfie rõ nét</b> ngay lần đầu: chụp lại nhiều lần có thể bị tạm khóa vài giờ.</li><li><b>Tên tài khoản ngân hàng phải trùng tên trên CCCD</b>, nếu không tiền sẽ bị trả về.</li><li><b>Nghe máy</b> khi có cuộc gọi xác minh; giữ điện thoại có sóng, đủ pin.</li><li><b>Không thoát trang</b> khi đang chờ OTP hoặc đang ký hợp đồng.</li><li>Có thể đăng ký <b>2 – 3 nơi</b> cùng lúc để tăng cơ hội, nhưng chỉ nhận khoản bạn trả được.</li></ul>
<h2>Cẩn thận \"giải ngân ngay sau khi đóng phí\"</h2>
<p>Không đơn vị hợp pháp nào bắt bạn chuyển phí trước để \"mở khóa giải ngân\". Gặp yêu cầu này là lừa đảo, xem <a href="/tai-chinh-ca-nhan/dau-hieu-app-vay-lua-dao/">7 dấu hiệu app vay lừa đảo</a>.</p>`,
 faq:[
  ["Vay online bao lâu có tiền?","Tùy nơi: nhanh nhất khoảng 3 – 5 phút (MAX by VIB, MoneyCat), phổ biến từ 15 phút đến vài giờ, chậm nhất khoảng 24 giờ hoặc sang ngày làm việc tiếp theo nếu đăng ký vào cuối tuần, ngày lễ."],
  ["Vay buổi tối có nhận tiền ngay không?","Một số nơi duyệt và giải ngân tự động 24/7, nhưng nhiều nơi cần xác minh hoặc chuyển khoản trong giờ làm việc. Đăng ký sáng ngày thường thường nhanh nhất."],
  ["Vì sao đã duyệt mà chưa nhận được tiền?","Thường do tên tài khoản không khớp CCCD, sai số tài khoản, ngân hàng nhận đang bảo trì hoặc đăng ký ngoài giờ. Hãy kiểm tra thông tin và liên hệ tổng đài chính thức của bên cho vay."]]
},
{
 slug:"cach-tang-han-muc-vay", date:"2026-12-04",
 title:"Vì Sao Khoản Vay Đầu Thấp? 7 Cách Tăng Hạn Mức Vay Online",
 desc:"Đăng ký 10 triệu nhưng chỉ được duyệt 1 – 2 triệu? Lý do khoản vay đầu thường thấp và 7 cách tăng hạn mức ở lần vay sau: trả đúng hạn, khai đúng thu nhập, giữ CIC tốt.",
 h1:"Vì sao khoản vay đầu thấp? 7 cách tăng hạn mức vay",
 lead:"Nhiều người chọn vay 10 – 15 triệu nhưng chỉ được duyệt 1 – 3 triệu ở lần đầu. Điều này rất phổ biến: bên cho vay <b>chưa có lịch sử trả nợ của bạn</b> nên cho vay thử số nhỏ. Tin tốt là hạn mức thường <b>tăng dần</b> nếu bạn trả đúng hạn.",
 body:`<h2>Vì sao khoản vay đầu thường thấp?</h2>
<ul class="gnotes"><li>Bên cho vay chưa biết thói quen trả nợ của bạn.</li><li>Hồ sơ online chủ yếu dựa vào thông tin bạn khai, ít giấy tờ chứng minh.</li><li>Nhiều nơi nói rõ số tiền duyệt <b>có thể thấp hơn</b> số bạn chọn, ví dụ <a href="/moneycat/">MoneyCat</a>, <a href="/vayvnd/">VayVnd</a>.</li></ul>
<h2>7 cách tăng hạn mức</h2>
<ol class="timeline">
<li><span class="n">1</span><h3 style="font-size:1rem">Trả đúng hạn hoặc trả sớm</h3><p>Đây là yếu tố quan trọng nhất. Ví dụ <a href="/money-veo/">Money Veo</a> khuyên thanh toán đúng hoặc trước hạn để được nâng hạn mức; <a href="/credy/">Credy</a> có chương trình khách hàng thân thiết, trả đúng hạn có thể được vay thêm lần sau.</p></li>
<li><span class="n">2</span><h3 style="font-size:1rem">Vay lại tại cùng một nơi</h3><p>Khách hàng cũ có lịch sử tốt thường được ưu tiên hạn mức cao hơn và ưu đãi phí. <a href="/vay-xanh/">Vay Xanh</a> miễn phí dịch vụ cho khoản vay lại nếu tất toán trong 2 ngày đầu.</p></li>
<li><span class="n">3</span><h3 style="font-size:1rem">Khai đầy đủ, đúng thông tin công việc và thu nhập</h3><p>Hồ sơ thiếu thông tin thường bị xếp hạn mức thấp nhất. Khai đúng thực tế, không thổi phồng.</p></li>
<li><span class="n">4</span><h3 style="font-size:1rem">Giữ lịch sử tín dụng CIC sạch</h3><p>Không để khoản nào quá hạn, kể cả thẻ tín dụng, trả góp điện thoại. <a href="/tai-chinh-ca-nhan/tra-cuu-no-xau-cic/">Tra cứu CIC</a> định kỳ.</p></li>
<li><span class="n">5</span><h3 style="font-size:1rem">Không vay quá nhiều nơi cùng lúc</h3><p>Đang có nhiều khoản vay chưa trả khiến bên cho vay đánh giá rủi ro cao hơn và giảm hạn mức.</p></li>
<li><span class="n">6</span><h3 style="font-size:1rem">Dùng tài khoản ngân hàng, số điện thoại chính chủ lâu năm</h3><p>Thông tin ổn định giúp hồ sơ được chấm điểm tốt hơn.</p></li>
<li><span class="n">7</span><h3 style="font-size:1rem">Cần số tiền lớn: chuyển sang ngân hàng</h3><p>Nếu có thu nhập ổn định và không nợ xấu, <a href="/vay-ngan-hang/">vay ngân hàng</a> cho hạn mức cao hơn nhiều (ví dụ VPBank 10 – 100 triệu) với lãi thấp hơn app.</p></li>
</ol>
<h2>Không nên làm gì?</h2>
<ul class="gnotes"><li>Không vay chỗ khác để trả đúng hạn chỗ này: nợ sẽ tăng nhanh.</li><li>Không trả phí cho dịch vụ \"nâng hạn mức\" hay \"đẩy hồ sơ\": đều là lừa đảo.</li><li>Không nhận khoản vay lớn hơn khả năng trả chỉ vì được duyệt.</li></ul>`,
 faq:[
  ["Vì sao đăng ký 10 triệu mà chỉ được duyệt 2 triệu?","Khoản vay đầu thường thấp vì bên cho vay chưa có lịch sử trả nợ của bạn. Trả đúng hạn khoản đầu là cách nhanh nhất để được nâng hạn mức."],
  ["Bao lâu thì được tăng hạn mức?","Thường sau 1 – 2 khoản vay trả đúng hạn, tùy chính sách từng nơi."],
  ["Trả nợ sớm có giúp tăng hạn mức không?","Có. Trả đúng hoặc trước hạn giúp cải thiện lịch sử tín dụng và được nhiều nơi ưu tiên khi xét hạn mức lần sau. Kiểm tra trước xem có phí trả trước hạn không."]]
},
{slug:"vay-tien-ve-vi-momo-atm",
 date:"2026-12-06",
 title:"Vay Tiền Nhận Qua Ví MoMo Hay Về ATM? Lưu Ý Trước Khi Vay",
 desc:"Muốn vay tiền nhận qua ví MoMo hay về thẻ ATM? Nơi nào cho chọn ví điện tử, vì sao cần tài khoản chính chủ, cách tránh lừa đảo và lỗi làm tiền về chậm.",
 h1:"Vay tiền nhận qua ví MoMo hay về ATM: nên chọn cách nào?",
 lead:"Phần lớn app vay online giải ngân về <b>tài khoản ngân hàng chính chủ</b> (thẻ ATM); chỉ một số nơi cho chọn thêm <b>ví điện tử như MoMo</b>. Dù nhận tiền qua đâu, tài khoản phải đứng tên bạn, và <b>không bao giờ chuyển phí trước</b> để được giải ngân.",
 body:`<h2>Nhận tiền vay qua MoMo và qua ATM khác nhau thế nào?</h2>
<p>"Về ATM" thực chất là tiền chuyển vào <b>tài khoản ngân hàng</b> gắn với thẻ ATM của bạn. "Về MoMo" là tiền chuyển vào <b>ví điện tử</b> đã liên kết với số điện thoại của bạn. Khoản vay, lãi và phí như nhau; chỉ khác nơi nhận tiền.</p>
<div class="gtable"><table>
<thead><tr><th>Tiêu chí</th><th>Tài khoản ngân hàng (ATM)</th><th>Ví điện tử (MoMo)</th></tr></thead>
<tbody>
<tr><td>Mức độ phổ biến</td><td>Gần như nơi nào cũng nhận</td><td>Chỉ một số nơi cho chọn</td></tr>
<tr><td>Rút tiền mặt</td><td>Rút trực tiếp tại cây ATM</td><td>Phải chuyển về ngân hàng trước hoặc dùng để thanh toán</td></tr>
<tr><td>Yêu cầu</td><td>Tài khoản đứng tên bạn</td><td>Ví đã xác thực, đứng tên bạn</td></tr>
<tr><td>Phù hợp khi</td><td>Cần rút tiền mặt hoặc chuyển khoản lớn</td><td>Chi tiêu, thanh toán hóa đơn ngay trên điện thoại</td></tr>
</tbody></table></div>
<p class="gnote">Phí rút tiền, phí chuyển từ ví về ngân hàng (nếu có) do ngân hàng hoặc ví quy định và có thể thay đổi. Hãy xem biểu phí trong app của bạn.</p>
<h2>Nơi nào cho chọn nhận tiền qua ví điện tử?</h2>
<p>Theo thông tin công bố của từng đơn vị (chúng tôi tổng hợp trên trang đối tác):</p>
<ul class="gnotes">
<li><a href="/vay-xanh/">Vay Xanh</a>: khi điền hồ sơ có bước <b>chọn nơi nhận tiền</b> là thẻ ATM (tài khoản ngân hàng chính chủ) hoặc ví MoMo. Tiền về trong khoảng 15 phút đến 24 giờ nếu được duyệt.</li>
<li><a href="/vayvnd/">VayVnd</a>: tiền chuyển vào tài khoản ngân hàng hoặc ví điện tử; có quyền hủy và hoàn trả trong 24 giờ sau giải ngân mà không mất lãi phí (theo hợp đồng).</li>
<li><a href="/moneycat/">MoneyCat</a> và <a href="/money-veo/">Money Veo</a>: giải ngân về <b>tài khoản ngân hàng</b>. MoneyCat cho trả nợ bằng chuyển khoản hoặc ví MoMo theo thông tin trong hợp đồng.</li>
<li><a href="/tnex/">TNEX</a>: khoản vay giải ngân trên app TNEX; tài khoản TNEX cho phép rút tiền, chuyển khoản 24/7.</li>
</ul>
<p>Danh sách hình thức nhận tiền có thể thay đổi. Hãy xem lại lựa chọn hiện có ngay ở bước điền hồ sơ.</p>
{LIST:1178,187,178,moneyveo}
<h2>Vì sao tài khoản nhận tiền phải chính chủ?</h2>
<ul class="gnotes">
<li>Bên cho vay đối chiếu <b>tên chủ tài khoản hoặc chủ ví</b> với họ tên trên CCCD. Không khớp thì hồ sơ thường bị treo hoặc bị từ chối.</li>
<li>Dùng tài khoản của người khác vừa làm chậm giải ngân, vừa dễ phát sinh tranh chấp khi trả nợ.</li>
<li>Ví MoMo nên được <b>xác thực đầy đủ</b> và liên kết ngân hàng trước khi vay, để nhận và chuyển tiền không bị giới hạn.</li>
</ul>
<h2>Các bước nhận tiền vay về MoMo hoặc ATM</h2>
<ol class="timeline">
<li><span class="n">1</span><h3 style="font-size:1rem">Chuẩn bị tài khoản</h3><p>Kiểm tra số tài khoản, tên ngân hàng, hoặc ví MoMo đã xác thực, đứng tên bạn và trùng số điện thoại đăng ký vay nếu có thể.</p></li>
<li><span class="n">2</span><h3 style="font-size:1rem">Điền hồ sơ và chọn nơi nhận tiền</h3><p>Ở bước thông tin thanh toán, chọn ngân hàng hoặc ví điện tử (nếu nơi đó hỗ trợ). Nhập lại số tài khoản hai lần để chắc chắn đúng.</p></li>
<li><span class="n">3</span><h3 style="font-size:1rem">Đọc kỹ hợp đồng trước khi ký</h3><p>Xem số tiền thực nhận, lãi, phí và <b>tổng số tiền phải trả</b>. Xem thêm <a href="/tai-chinh-ca-nhan/cach-tinh-lai-vay/">cách tính lãi vay</a>.</p></li>
<li><span class="n">4</span><h3 style="font-size:1rem">Nhận tiền và lưu chứng từ</h3><p>Khi tiền về, chụp lại lịch sử giao dịch và lưu hợp đồng, lịch trả nợ để đối chiếu sau này.</p></li>
</ol>
<h2>Tiền chưa về: nguyên nhân hay gặp</h2>
<ul class="gnotes">
<li>Sai số tài khoản, sai tên ngân hàng hoặc tên chủ tài khoản không khớp CCCD.</li>
<li>Ví điện tử chưa xác thực, bị giới hạn nhận tiền.</li>
<li>Hồ sơ duyệt ngoài giờ làm việc hoặc cuối tuần (mỗi nơi có khung giờ giải ngân riêng). Xem thêm <a href="/tai-chinh-ca-nhan/vay-tien-nhan-tien-trong-ngay/">vay nhận tiền trong ngày</a>.</li>
<li>Hồ sơ chưa ký hợp đồng điện tử hoặc chưa hoàn tất xác minh khuôn mặt.</li>
</ul>
<p>Khi chờ quá lâu, hãy liên hệ <b>hotline chính thức</b> ghi trên website của đơn vị, không liên hệ qua số lạ tự gọi đến.</p>
<h2>Cảnh giác lừa đảo "vay qua MoMo"</h2>
<p>Kẻ gian hay mạo danh với lời mời "vay nhanh qua MoMo, không cần thẩm định" rồi yêu cầu chuyển <b>phí hồ sơ, phí bảo hiểm, phí mở khóa khoản vay</b> trước. Đơn vị cho vay hợp pháp trừ phí (nếu có) theo hợp đồng, <b>không đòi bạn chuyển tiền trước khi giải ngân</b>.</p>
<ul class="gnotes">
<li>Không chuyển tiền vào ví hay tài khoản cá nhân tự xưng là nhân viên.</li>
<li>Không cung cấp mã OTP, mật khẩu ví, mật khẩu ngân hàng cho bất kỳ ai.</li>
<li>Không cài app vay ngoài App Store, CH Play hoặc website chính thức.</li>
</ul>
<p>Đọc thêm <a href="/tai-chinh-ca-nhan/dau-hieu-app-vay-lua-dao/">7 dấu hiệu app vay lừa đảo</a>.</p>
<h2>Trả nợ: dùng kênh nào?</h2>
<p>Trả nợ đúng kênh ghi trong hợp đồng hoặc trong tài khoản của bạn trên web/app chính thức: chuyển khoản ngân hàng, ví điện tử (nếu đơn vị hỗ trợ) hoặc tại quầy. Ghi đúng nội dung chuyển khoản theo hướng dẫn để khoản trả được ghi nhận. Vay là phải trả: hãy chỉ vay số tiền bạn chắc chắn trả được đúng hạn.</p>`,
 faq:[
  ["Có vay tiền nhận thẳng về ví MoMo được không?","Được ở một số nơi cho chọn ví điện tử khi điền hồ sơ, ví dụ Vay Xanh (ATM hoặc MoMo), VayVnd (ngân hàng hoặc ví điện tử). Phần lớn nơi khác chỉ giải ngân về tài khoản ngân hàng."],
  ["Dùng tài khoản ngân hàng của người thân để nhận tiền vay được không?","Không nên. Hầu hết bên cho vay yêu cầu tài khoản chính chủ, tên phải khớp CCCD; dùng tài khoản người khác dễ bị từ chối hoặc giải ngân chậm."],
  ["Bị yêu cầu chuyển phí qua MoMo để được giải ngân thì sao?","Đó là dấu hiệu lừa đảo. Dừng giao dịch, không chuyển tiền và chỉ liên hệ hotline chính thức của đơn vị."]]
},
{slug:"gia-han-khoan-vay-online",date:"2026-12-07",
 title:"Gia hạn khoản vay online: có nên không và tốn bao nhiêu?",
 desc:"Gia hạn khoản vay online giúp lùi ngày trả nhưng làm tăng tiền lãi, phí. Cách tính chi phí gia hạn, khi nào nên gia hạn, khi nào không và những lưu ý cần biết.",
 h1:"Gia hạn khoản vay online: khi nào nên, chi phí ra sao?",
 lead:"<b>Gia hạn khoản vay là lùi ngày trả nợ, đổi lại bạn trả thêm tiền lãi (và phí gia hạn nếu đơn vị có thu).</b> Đây là lựa chọn tốt hơn để nợ quá hạn khi bạn chỉ thiếu tiền tạm thời, nhưng không nên dùng thường xuyên vì tổng số tiền phải trả sẽ tăng lên sau mỗi lần gia hạn.",
 body:`<h2>Gia hạn khoản vay online là gì?</h2>
<p>Gia hạn (có nơi gọi là kéo dài kỳ hạn) là việc bạn đề nghị đơn vị cho vay <b>dời ngày đến hạn</b> sang một mốc muộn hơn. Thông thường bạn vẫn phải trả đủ gốc, nhưng thời gian vay dài ra nên tiền lãi cũng tăng theo số ngày. Một số nơi yêu cầu trả trước phần lãi đã phát sinh hoặc thu thêm một khoản phí cho mỗi lần gia hạn.</p>
<p>Không phải đơn vị nào cũng cho gia hạn, và điều kiện mỗi nơi khác nhau. Ví dụ, <a href="/money-veo/">Money Veo</a> ghi rõ có thể gia hạn khoản vay trên web nếu chưa kịp trả. Với các đơn vị khác, hãy đọc hợp đồng hoặc hỏi hotline chính thức trước khi đến hạn.</p>
<h2>Chi phí gia hạn được tính thế nào?</h2>
<p>Chi phí thường gồm hai phần: <b>tiền lãi cho số ngày kéo dài thêm</b> và <b>phí gia hạn</b> (nếu hợp đồng có). Với khoản vay tính lãi theo ngày, bạn có thể tự ước tính phần lãi: <i>Lãi thêm = Số tiền gốc × Lãi suất/ngày × Số ngày gia hạn</i>. Cách tính lãi chi tiết xem ở bài <a href="/tai-chinh-ca-nhan/cach-tinh-lai-vay/">cách tính lãi vay</a>.</p>
<p>Ví dụ minh họa với mức lãi 18,25%/năm (≈0,05%/ngày, mức Money Veo công bố), vay 2.000.000đ, giả định lãi suất giữ nguyên khi gia hạn và <b>chưa tính phí gia hạn nếu có</b>:</p>
<div class="gtable"><table>
<thead><tr><th>Trường hợp</th><th>Số ngày vay thực tế</th><th>Tiền lãi</th><th>Tổng phải trả</th></tr></thead>
<tbody>
<tr><td>Trả đúng hạn</td><td>62 ngày</td><td>62.000đ</td><td>2.062.000đ</td></tr>
<tr><td>Gia hạn 1 lần, thêm 30 ngày</td><td>92 ngày</td><td>92.000đ</td><td>2.092.000đ</td></tr>
<tr><td>Gia hạn 2 lần, thêm 60 ngày</td><td>122 ngày</td><td>122.000đ</td><td>2.122.000đ</td></tr>
</tbody></table></div>
<p class="gnote">Số liệu chỉ để minh họa cách tính. Lãi, phí và số ngày được gia hạn thực tế do hợp đồng của bạn quy định; với khoản vay có phí dịch vụ, phí tư vấn, chi phí gia hạn có thể cao hơn nhiều so với bảng trên.</p>
<h2>Khi nào nên gia hạn?</h2>
<ul class="gnotes">
<li><b>Thiếu tiền tạm thời và biết chắc ngày có tiền</b>, ví dụ lương về chậm vài ngày. Gia hạn giúp tránh bị tính là nợ quá hạn.</li>
<li><b>Chi phí gia hạn thấp hơn chi phí trễ hạn.</b> Trễ hạn thường kèm lãi, phí phạt theo hợp đồng và có thể ảnh hưởng lịch sử tín dụng; xem cách <a href="/tai-chinh-ca-nhan/tra-cuu-no-xau-cic/">tra cứu nợ xấu CIC</a>.</li>
<li><b>Đơn vị cho vay xác nhận gia hạn bằng văn bản</b> (trong tài khoản, email hoặc tin nhắn chính thức) với ngày đến hạn mới và số tiền cụ thể.</li>
</ul>
<h2>Khi nào không nên gia hạn?</h2>
<ul class="gnotes">
<li><b>Bạn chưa biết lấy tiền ở đâu để trả</b> ngay cả sau khi gia hạn. Lúc đó gia hạn chỉ làm khoản nợ lớn dần.</li>
<li><b>Gia hạn liên tục nhiều lần.</b> Tiền lãi cộng dồn có thể vượt xa số tiền bạn cần trả thêm nếu tìm cách xoay sớm.</li>
<li><b>Vay khoản mới để trả khoản cũ</b> thay cho gia hạn: dễ rơi vào vòng nợ nhiều app. Nếu đã có nhiều khoản, hãy liệt kê lại và ưu tiên trả khoản lãi cao.</li>
</ul>
<h2>Các bước gia hạn an toàn</h2>
<ol class="timeline">
<li><span class="n">1</span><h3 style="font-size:1rem">Làm trước ngày đến hạn</h3><p>Đăng nhập tài khoản trên web/app chính thức vài ngày trước hạn để xem có tùy chọn gia hạn không. Để sát hạn dễ bị tính trễ.</p></li>
<li><span class="n">2</span><h3 style="font-size:1rem">Xem rõ chi phí</h3><p>Ghi lại số tiền cần trả để gia hạn, ngày đến hạn mới và tổng số tiền phải trả sau gia hạn. So sánh với việc cố trả đủ đúng hạn.</p></li>
<li><span class="n">3</span><h3 style="font-size:1rem">Thanh toán đúng kênh</h3><p>Chỉ chuyển tiền theo thông tin trong tài khoản hoặc hợp đồng của bạn, ghi đúng nội dung chuyển khoản.</p></li>
<li><span class="n">4</span><h3 style="font-size:1rem">Giữ xác nhận</h3><p>Chụp màn hình hoặc lưu email xác nhận gia hạn, đề phòng có sai lệch về sau.</p></li>
</ol>
<h2>Cảnh giác lừa đảo "hỗ trợ gia hạn"</h2>
<p>Kẻ gian có thể gọi điện, nhắn tin tự xưng nhân viên, đề nghị "gia hạn giúp" và yêu cầu chuyển tiền vào <b>tài khoản cá nhân</b> hoặc đọc mã OTP. Đơn vị hợp pháp không làm vậy. Không chuyển phí cho người lạ, không cung cấp OTP, và chỉ liên hệ hotline ghi trên website chính thức. Xem thêm <a href="/tai-chinh-ca-nhan/dau-hieu-app-vay-lua-dao/">dấu hiệu app vay lừa đảo</a>.</p>
<h2>Chọn khoản vay vừa sức để không phải gia hạn</h2>
<p>Cách tốt nhất là chọn số tiền và kỳ hạn bạn chắc chắn trả được ngay từ đầu, và xem tổng số tiền phải trả trước khi ký. Trả đúng hoặc trước hạn còn giúp bạn có cơ hội được duyệt hạn mức cao hơn ở lần sau (xem <a href="/tai-chinh-ca-nhan/cach-tang-han-muc-vay/">cách tăng hạn mức vay</a>). Dưới đây là một số đơn vị công khai lãi suất và ví dụ chi phí; điều kiện gia hạn từng nơi hãy kiểm tra trong hợp đồng:</p>
{LIST:moneyveo,1178,178,187}
<p>Vay là phải trả. Không đơn vị nào đảm bảo chắc chắn duyệt hồ sơ hay chấp nhận gia hạn, và bạn không nên chuyển bất kỳ khoản phí nào trước khi nhận tiền. Xem thêm các lựa chọn <a href="/vay-tin-chap/">vay tín chấp</a> nếu cần kỳ hạn dài hơn.</p>`,
 faq:[
  ["Gia hạn khoản vay có bị tính là nợ xấu không?","Nếu đơn vị cho vay chấp nhận gia hạn và bạn trả đúng ngày đến hạn mới, khoản vay thường không bị coi là quá hạn. Cách ghi nhận cụ thể tùy đơn vị, nên hỏi rõ khi gia hạn."],
  ["Gia hạn khoản vay mất bao nhiêu tiền?","Tùy hợp đồng: thường gồm lãi cho số ngày kéo dài thêm và phí gia hạn (nếu có). Ví dụ 2 triệu với lãi 0,05%/ngày, gia hạn 30 ngày thì lãi thêm 30.000đ, chưa tính phí khác."],
  ["Có được gia hạn nhiều lần không?","Mỗi đơn vị có giới hạn riêng. Dù được phép, gia hạn nhiều lần làm tổng chi phí tăng nhanh, nên chỉ dùng khi thiếu tiền tạm thời."]]
},
  {slug:"tra-no-truoc-han",date:"2026-12-08",
   title:"Trả nợ trước hạn có lợi không? Phí tất toán sớm và cách tính",
   desc:"Trả nợ trước hạn giúp giảm tiền lãi nhưng có thể mất phí tất toán sớm. Cách tính lợi – thiệt, ví dụ cụ thể với vay online, vay ngân hàng và lưu ý trước khi trả.",
   h1:"Trả nợ trước hạn có lợi không? Cách tính phí tất toán sớm",
   lead:"<b>Trả nợ trước hạn thường có lợi khi khoản vay tính lãi theo số ngày thực tế và không có phí tất toán sớm, hoặc phí đó nhỏ hơn số tiền lãi bạn tiết kiệm được.</b> Với khoản vay có phí cố định (phí tư vấn, phí dịch vụ) hoặc phí trả trước hạn theo %, bạn cần tính ra con số cụ thể trước khi quyết định.",
   body:`<h2>Trả nợ trước hạn (tất toán sớm) là gì?</h2>
<p>Trả nợ trước hạn là việc bạn trả hết (tất toán) hoặc trả bớt một phần tiền gốc <b>trước ngày đến hạn</b> ghi trong hợp đồng. Lợi ích chính là giảm số ngày bạn phải chịu lãi trên phần gốc đã trả. Đổi lại, một số đơn vị thu <b>phí trả nợ trước hạn</b> để bù phần lãi họ không thu được nữa.</p>
<p>Lợi hay thiệt phụ thuộc vào ba yếu tố: cách tính lãi (theo ngày, theo tháng, dư nợ giảm dần hay dư nợ ban đầu), có phí trả trước hạn hay không, và các khoản phí cố định có được giảm khi trả sớm hay không. Nếu chưa rõ cách tính lãi, xem bài <a href="/tai-chinh-ca-nhan/cach-tinh-lai-vay/">cách tính lãi vay</a>.</p>
<h2>Khi nào trả trước hạn có lợi rõ ràng?</h2>
<ul class="gnotes">
<li><b>Lãi tính theo ngày thực tế, không có phí trả trước.</b> Ví dụ <a href="/money-veo/">Money Veo</a> công bố lãi 18,25%/năm (≈0,05%/ngày) và ghi chú trả sớm thì tiền lãi ít hơn.</li>
<li><b>Có ưu đãi khi tất toán sớm.</b> <a href="/vay-xanh/">Vay Xanh</a> công bố khoản vay đầu được 0% lãi và phí nếu tất toán trong 7 ngày; khoản vay lại tất toán đủ trong 2 ngày đầu sau giải ngân thì không mất phí dịch vụ.</li>
<li><b>Có quyền hủy sau giải ngân.</b> <a href="/vayvnd/">VayVnd</a> ghi rằng bạn có thể hủy và hoàn trả trong 24 giờ sau giải ngân mà không mất lãi phí (theo hợp đồng) – hữu ích nếu bạn đổi ý hoặc thấy chi phí cao hơn dự tính.</li>
</ul>
<h2>Khi nào trả trước hạn có thể không đáng?</h2>
<ul class="gnotes">
<li><b>Phí cố định không được giảm.</b> Nhiều khoản vay online có phí tư vấn, phí dịch vụ hoặc phí phần mềm chiếm phần lớn chi phí. Nếu các phí này vẫn thu đủ khi tất toán sớm, bạn chỉ tiết kiệm được phần lãi – thường khá nhỏ. Hãy hỏi rõ trước khi trả.</li>
<li><b>Có phí trả trước hạn theo %.</b> Ví dụ <a href="/vpbank-vay-tin-chap/">VPBank vay tín chấp</a> thu phí tất toán trước hạn (khi trả trước tối thiểu 2 triệu đồng) là 5% số tiền trả trước trong 12 tháng đầu, 3% từ tháng 13 đến 24 và 1% sau 24 tháng.</li>
<li><b>Trả sớm làm bạn cạn tiền dự phòng.</b> Nếu dồn hết tiền để tất toán rồi lại phải vay khoản mới với chi phí cao hơn, bạn sẽ thiệt hơn.</li>
</ul>
<h2>Ví dụ 1: khoản vay online tính lãi theo ngày</h2>
<p>Vay 2.000.000đ với lãi 18,25%/năm (≈0,05%/ngày), kỳ hạn 100 ngày. Theo ví dụ của Money Veo, trả đúng hạn thì tiền lãi là 100.000đ, tổng phải trả 2.100.000đ. Nếu được tính lãi theo số ngày thực tế và bạn tất toán ở ngày thứ 62:</p>
<div class="gtable"><table>
<thead><tr><th>Trường hợp</th><th>Số ngày chịu lãi</th><th>Tiền lãi</th><th>Tổng phải trả</th></tr></thead>
<tbody>
<tr><td>Trả đúng hạn</td><td>100 ngày</td><td>100.000đ</td><td>2.100.000đ</td></tr>
<tr><td>Tất toán sớm</td><td>62 ngày</td><td>62.000đ</td><td>2.062.000đ</td></tr>
<tr><td><b>Tiết kiệm</b></td><td>38 ngày</td><td><b>38.000đ</b></td><td></td></tr>
</tbody></table></div>
<p class="gnote">Ví dụ minh họa, giả định không có phí khác và lãi tính đúng theo số ngày thực tế. Cách tính khi trả sớm do hợp đồng của bạn quy định, hãy xem số tiền tất toán hiển thị trong tài khoản.</p>
<h2>Ví dụ 2: khoản vay ngân hàng có phí tất toán 5%</h2>
<p>Giả sử bạn còn dư nợ 50.000.000đ, đang ở năm đầu nên phí tất toán là 5% × 50.000.000đ = <b>2.500.000đ</b>. Để so sánh, giả định lãi suất <b>20%/năm, trả góp đều theo dư nợ giảm dần</b> (con số giả định để minh họa, không phải lãi suất của ngân hàng nào). Tiền lãi bạn tránh được nếu tất toán ngay, so với phí phải trả:</p>
<div class="gtable"><table>
<thead><tr><th>Số tháng còn lại</th><th>Lãi còn phải trả nếu trả đúng lịch</th><th>Phí tất toán 5%</th><th>Kết quả nếu tất toán</th></tr></thead>
<tbody>
<tr><td>3 tháng</td><td>≈1.675.849đ</td><td>2.500.000đ</td><td>Thiệt ≈824.151đ</td></tr>
<tr><td>6 tháng</td><td>≈2.956.835đ</td><td>2.500.000đ</td><td>Lợi ≈456.835đ</td></tr>
<tr><td>12 tháng</td><td>≈5.580.704đ</td><td>2.500.000đ</td><td>Lợi ≈3.080.704đ</td></tr>
<tr><td>24 tháng</td><td>≈11.074.963đ</td><td>2.500.000đ</td><td>Lợi ≈8.574.963đ</td></tr>
</tbody></table></div>
<p class="gnote">Quy tắc rút ra: <b>khoản vay còn càng dài thì trả trước càng có lợi</b>; khi chỉ còn vài kỳ, phí tất toán có thể lớn hơn phần lãi tiết kiệm. Hãy dùng lãi suất và lịch trả nợ trong hợp đồng của bạn để tính lại.</p>
<h2>Các bước trả nợ trước hạn an toàn</h2>
<ol class="timeline">
<li><span class="n">1</span><h3 style="font-size:1rem">Đọc điều khoản trả trước hạn</h3><p>Tìm mục "trả nợ trước hạn" hoặc "tất toán" trong hợp đồng: có phí không, tính theo % số tiền nào, các phí tư vấn/dịch vụ có được giảm không.</p></li>
<li><span class="n">2</span><h3 style="font-size:1rem">Xin số tiền tất toán chính xác</h3><p>Xem trong app/web chính thức hoặc hỏi hotline: tổng số tiền cần trả nếu tất toán vào một ngày cụ thể (gồm gốc, lãi đến ngày đó và phí nếu có).</p></li>
<li><span class="n">3</span><h3 style="font-size:1rem">So sánh lợi – thiệt</h3><p>Lấy tổng tiền còn phải trả nếu đi đúng lịch trừ đi số tiền tất toán. Nếu chênh lệch nhỏ, cân nhắc giữ tiền làm quỹ dự phòng.</p></li>
<li><span class="n">4</span><h3 style="font-size:1rem">Thanh toán đúng kênh và lưu xác nhận</h3><p>Chỉ chuyển theo thông tin trong tài khoản hoặc hợp đồng, ghi đúng nội dung. Lưu biên nhận và xác nhận đã tất toán (khoản vay ở trạng thái "đã đóng").</p></li>
</ol>
<h2>Trả trước hạn có giúp lần sau dễ vay hơn?</h2>
<p>Trả đúng hoặc trước hạn giúp bạn có lịch sử trả nợ tốt với đơn vị cho vay; một số nơi như Money Veo nhắc rằng trả đúng hoặc trước hạn để được nâng hạn mức ở lần sau. Tuy vậy không nơi nào đảm bảo chắc chắn duyệt hay tăng hạn mức. Xem thêm <a href="/tai-chinh-ca-nhan/cach-tang-han-muc-vay/">cách tăng hạn mức vay</a>. Nếu chưa đủ tiền trả, so sánh với phương án <a href="/tai-chinh-ca-nhan/gia-han-khoan-vay-online/">gia hạn khoản vay</a> thay vì để quá hạn.</p>
<p>Dưới đây là một số đơn vị công khai lãi suất, ví dụ chi phí hoặc điều kiện tất toán sớm. Hãy đọc kỹ hợp đồng trước khi ký:</p>
{LIST:moneyveo,1178,187,vpbank}
<p>Vay là phải trả. Trước khi vay, xem tổng số tiền phải trả và điều khoản trả trước hạn; không chuyển bất kỳ khoản phí nào trước khi nhận tiền. Cần kỳ hạn dài hơn, xem thêm các lựa chọn <a href="/vay-tin-chap/">vay tín chấp</a>.</p>`,
   faq:[["Trả nợ trước hạn có bị phạt không?","Tùy hợp đồng. Có nơi không thu phí, có nơi thu theo % số tiền trả trước (ví dụ VPBank vay tín chấp 1% – 5% tùy thời điểm). Hãy đọc mục trả nợ trước hạn trong hợp đồng."],["Tất toán sớm khoản vay online có được giảm phí dịch vụ không?","Không phải lúc nào cũng được. Phần lãi tính theo ngày thường giảm, còn phí tư vấn, phí dịch vụ có thể vẫn thu đủ. Hỏi số tiền tất toán chính xác trước khi trả."],["Nên trả trước hạn hay giữ tiền dự phòng?","Nếu phần tiết kiệm nhỏ hoặc bạn không còn tiền cho chi tiêu thiết yếu, nên giữ một khoản dự phòng. Trả sớm có lợi nhất khi khoản vay còn dài và không có phí tất toán cao."]]}
 ,{slug:"apr-la-gi",date:"2026-12-09",title:"APR là gì? Cách đọc lãi suất năm khi vay tiền online",desc:"APR là gì và vì sao lãi 18%/năm vẫn có thể thành khoản vay đắt? Cách đổi lãi ngày, tháng sang năm, cộng phí để ra chi phí thật, kèm ví dụ tính sẵn dễ hiểu.",h1:"APR là gì? Cách đọc lãi suất năm để không vay đắt",
   lead:`<b>APR (Annual Percentage Rate) là lãi suất tính theo năm</b>, giúp bạn so sánh các khoản vay trên cùng một thước đo. Nhưng <b>con số APR quảng cáo chưa chắc đã gồm phí tư vấn, phí dịch vụ</b>, nên muốn biết khoản vay đắt hay rẻ, hãy luôn nhìn <b>tổng số tiền phải trả</b> trong hợp đồng.`,
   body:`<h2>APR là gì?</h2>
<p>APR là viết tắt của <b>Annual Percentage Rate</b>, tạm hiểu là "lãi suất phần trăm theo năm". Các app và trang vay online hay ghi "APR 0% – 36%/năm" hoặc "APR tối đa 20%/năm" để người vay dễ so sánh, vì mỗi nơi lại báo lãi theo một đơn vị khác nhau: theo ngày, theo tháng hoặc theo năm.</p>
<p>Điểm cần nhớ: định nghĩa APR ở mỗi nơi <b>không hoàn toàn giống nhau</b>. Có nơi APR chỉ là lãi suất danh nghĩa, còn các khoản phí ghi riêng. Vì vậy APR là điểm bắt đầu để so sánh, không phải con số cuối cùng.</p>
<h2>Đổi lãi ngày, lãi tháng sang lãi năm</h2>
<p>Muốn so sánh hai khoản vay, trước hết đưa lãi suất về cùng đơn vị năm. Cách đổi đơn giản (lãi đơn, không tính lãi kép):</p>
<div class="gtable"><table>
<thead><tr><th>Lãi suất được báo</th><th>Cách đổi</th><th>Tương đương theo năm</th></tr></thead>
<tbody>
<tr><td>0,05%/ngày</td><td>0,05% × 365</td><td>18,25%/năm</td></tr>
<tr><td>1,5%/tháng</td><td>1,5% × 12</td><td>18%/năm</td></tr>
<tr><td>0,92%/tháng</td><td>0,92% × 12</td><td>≈11%/năm</td></tr>
<tr><td>2,79%/tháng</td><td>2,79% × 12</td><td>≈33,5%/năm</td></tr>
</tbody></table></div>
<p class="gnote">Ví dụ thực tế: <a href="/money-veo/">Money Veo</a> báo 18,25%/năm (≈0,05%/ngày); <a href="/max-vib/">MAX by VIB</a> báo lãi vay "từ 0,92%/tháng" (mức thấp nhất, tùy hồ sơ). Một con số nhỏ theo ngày hoặc theo tháng có thể là con số không nhỏ khi quy ra năm.</p>
<h2>Vì sao APR thấp mà khoản vay vẫn đắt?</h2>
<p>Lý do hay gặp nhất là <b>phí</b>. Nhiều khoản vay online ngoài tiền lãi còn có phí tư vấn, phí dịch vụ hoặc phí phần mềm. Thử xem hai ví dụ do chính các đơn vị công bố:</p>
<div class="gtable"><table>
<thead><tr><th>Ví dụ</th><th>Lãi suất ghi</th><th>Tiền lãi</th><th>Phí</th><th>Tổng chi phí</th></tr></thead>
<tbody>
<tr><td><a href="/moneycat/">MoneyCat</a>: vay 4.000.000đ, 4 tháng</td><td>18%/năm</td><td>≈151.117đ</td><td>1.215.000đ (tư vấn + dịch vụ)</td><td>≈1.366.117đ</td></tr>
<tr><td><a href="/vayvnd/">VayVnd</a>: vay 2.000.000đ, 90 ngày</td><td>18%/năm</td><td>≈61.000 – 88.770đ</td><td>690.000đ (tư vấn + phần mềm)</td><td>≈751.000 – 778.770đ</td></tr>
<tr><td><a href="/money-veo/">Money Veo</a>: vay 2.000.000đ, 100 ngày</td><td>18,25%/năm</td><td>100.000đ</td><td>Không ghi thêm trong ví dụ</td><td>100.000đ</td></tr>
</tbody></table></div>
<p>Cả ba đều ghi lãi khoảng 18%/năm, nhưng chi phí thực tế chênh nhau rất xa. Với ví dụ MoneyCat, tổng chi phí ≈1,37 triệu, tức khoảng <b>34% số tiền vay chỉ trong 4 tháng</b>. Nếu tạm giả định trả 4 kỳ đều nhau (≈1,34 triệu/kỳ) rồi quy toàn bộ lãi và phí ra năm, chi phí thực tế ước tính vào khoảng <b>12,9%/tháng, tương đương hơn 150%/năm</b> (cách tính lãi đơn ×12) – gấp nhiều lần con số 18%.</p>
<p class="gnote">Đây là phép ước tính minh họa từ ví dụ công khai, giả định trả góp đều và không phát sinh phí khác. Lãi, phí thực tế thay đổi theo thời điểm và hồ sơ; số liệu đúng là số trong hợp đồng của bạn.</p>
<h2>Lãi tính trên dư nợ giảm dần hay dư nợ gốc ban đầu?</h2>
<p>Cùng một mức lãi suất năm, cách tính khác nhau cho ra số tiền khác nhau. Ví dụ vay 10.000.000đ, 12 tháng, lãi 24%/năm:</p>
<ul class="gnotes">
<li><b>Dư nợ giảm dần</b> (lãi tính trên số gốc còn lại, trả góp đều): mỗi tháng ≈945.596đ, tổng tiền lãi ≈1.347.152đ.</li>
<li><b>Dư nợ gốc ban đầu</b> (lãi tính trên 10 triệu suốt 12 tháng): tổng tiền lãi 2.400.000đ, mỗi tháng ≈1.033.333đ. Nếu quy về cách tính dư nợ giảm dần, mức này tương đương khoảng <b>41,7%/năm</b>.</li>
</ul>
<p>Một số sản phẩm ghi rõ cách tính, ví dụ khoản vay tiền mặt của <a href="/tnex/">TNEX</a> công bố lãi 24,4% – 32,5%/năm tính trên dư nợ gốc ban đầu. Xem chi tiết hai cách tính trong bài <a href="/tai-chinh-ca-nhan/cach-tinh-lai-vay/">cách tính lãi vay</a>.</p>
<h2>4 bước đọc lãi suất trước khi ký hợp đồng</h2>
<ol class="timeline">
<li><span class="n">1</span><h3 style="font-size:1rem">Xem lãi suất theo đơn vị nào</h3><p>Ngày, tháng hay năm? Đổi hết về năm để so sánh. Lưu ý chữ "từ" (lãi từ X%) thường là mức thấp nhất, chưa chắc là mức bạn nhận được.</p></li>
<li><span class="n">2</span><h3 style="font-size:1rem">Liệt kê mọi khoản phí</h3><p>Phí tư vấn, phí dịch vụ, phí phần mềm, bảo hiểm (nếu có), phí trả chậm, phí tất toán sớm. Hỏi rõ phí thu một lần hay thu theo kỳ.</p></li>
<li><span class="n">3</span><h3 style="font-size:1rem">Xem cách tính lãi</h3><p>Dư nợ giảm dần hay dư nợ gốc ban đầu? Lãi theo ngày thực tế hay cố định cho cả kỳ hạn?</p></li>
<li><span class="n">4</span><h3 style="font-size:1rem">Chốt bằng tổng số tiền phải trả</h3><p>Lấy tổng tiền phải trả trừ số tiền thực nhận, chia cho số tiền vay để biết bạn mất bao nhiêu phần trăm. Đây là con số đáng tin nhất để so sánh.</p></li>
</ol>
<h2>APR 0% có thật không?</h2>
<p>Có, nhưng thường kèm điều kiện. Ví dụ <a href="/vay-xanh/">Vay Xanh</a> miễn lãi và phí cho khoản vay đầu nếu tất toán trong 7 ngày; các trang so sánh như Cash Space, Crezu, Vay Mèo ghi APR 0% – 36%/năm tùy đối tác, trong đó 0% chỉ áp dụng ở một số đối tác cho khách mới. Quá thời hạn ưu đãi, lãi và phí tính như bình thường. Nếu đang cân nhắc trả sớm để hưởng ưu đãi, đọc thêm <a href="/tai-chinh-ca-nhan/tra-no-truoc-han/">trả nợ trước hạn có lợi không</a>.</p>
<p>Dưới đây là một số đơn vị công khai mức lãi suất năm hoặc ví dụ chi phí, giúp bạn so sánh dễ hơn. Hãy đọc kỹ hợp đồng trước khi ký:</p>
{LIST:moneyveo,1178,dong247,187}
<p>Vay là phải trả. Đừng chỉ nhìn APR: hãy xem tổng số tiền phải trả, và <b>không chuyển bất kỳ khoản phí nào trước khi nhận tiền</b>. Cần khoản vay kỳ hạn dài, lãi thấp hơn, tham khảo thêm <a href="/vay-ngan-hang/">vay ngân hàng</a> hoặc <a href="/vay-tin-chap/">vay tín chấp</a>.</p>`,
   faq:[["APR là gì?","APR (Annual Percentage Rate) là lãi suất tính theo năm, dùng để so sánh các khoản vay. Tùy đơn vị, APR có thể chưa gồm các khoản phí, nên hãy xem thêm tổng số tiền phải trả."],["Lãi 0,05%/ngày bằng bao nhiêu một năm?","Khoảng 18,25%/năm (0,05% × 365), tính theo lãi đơn."],["Nên so sánh khoản vay bằng APR hay tổng tiền phải trả?","Dùng APR để lọc sơ bộ, nhưng quyết định cuối cùng nên dựa vào tổng số tiền phải trả (gồm lãi và mọi khoản phí) với cùng số tiền vay và kỳ hạn."]]}
 ,{slug:"bao-hiem-khoan-vay-co-bat-buoc-khong",date:"2026-12-10",title:"Bảo hiểm khoản vay có bắt buộc không? Cách từ chối, đòi hoàn phí",desc:"Bảo hiểm khoản vay có bắt buộc không, có bị cộng vào tiền vay không? Cách nhận biết phí bảo hiểm trong hợp đồng, cách từ chối và đòi hoàn phí khi bị thu sai.",h1:"Bảo hiểm khoản vay có bắt buộc không? Những điều cần biết trước khi ký",
   lead:`<b>Với vay tín chấp tiêu dùng, bảo hiểm đi kèm khoản vay thường là sản phẩm tự nguyện</b>: bạn có quyền nói "không" và khoản vay vẫn được xét bình thường theo hồ sơ. Điều quan trọng là <b>đọc kỹ hợp đồng xem phí bảo hiểm có bị cộng vào số tiền vay hay không</b>, vì nếu có, bạn sẽ phải trả cả lãi trên khoản phí đó.`,
   body:`<h2>Bảo hiểm khoản vay là gì?</h2>
<p>Khi vay tiền ở ngân hàng hoặc công ty tài chính, bạn có thể được mời mua kèm một gói bảo hiểm. Các dạng hay gặp:</p>
<ul class="gnotes">
<li><b>Bảo hiểm khoản vay (bảo hiểm tín dụng):</b> nếu người vay gặp rủi ro được bảo hiểm (tùy điều khoản, thường là tử vong hoặc thương tật nặng), công ty bảo hiểm trả phần dư nợ còn lại thay người vay.</li>
<li><b>Bảo hiểm sức khỏe, tai nạn hoặc nhân thọ</b> được nhân viên chào bán cùng lúc với hồ sơ vay.</li>
<li><b>Bảo hiểm tài sản bảo đảm</b> (nhà, xe) trong các khoản vay thế chấp.</li>
</ul>
<p>Về bản chất, bảo hiểm khoản vay có thể hữu ích với khoản vay lớn, kỳ hạn dài, khi gia đình bạn phụ thuộc vào một nguồn thu nhập. Vấn đề chỉ phát sinh khi người vay <b>bị mua mà không biết</b>, hoặc bị nói rằng "không mua thì không duyệt".</p>
<h2>Có bắt buộc không?</h2>
<p>Câu trả lời ngắn: <b>bảo hiểm tự nguyện thì không bắt buộc</b>. Pháp luật hiện hành không cho phép tổ chức tín dụng ràng buộc việc mua bảo hiểm tự nguyện với việc cung cấp khoản vay, nghĩa là bạn có quyền từ chối mà không bị từ chối cho vay chỉ vì lý do đó. Quy định cụ thể có thể được sửa đổi theo thời gian, nên nếu cần căn cứ chính xác, hãy tra cứu văn bản trên trang chính thức của Ngân hàng Nhà nước hoặc Bộ Tài chính.</p>
<p>Ví dụ thực tế: trong hướng dẫn vay tín chấp online của <a href="/vpbank-vay-tin-chap/">VPBank</a> có ghi rõ bảo hiểm không bắt buộc; nếu được gọi mời mà không có nhu cầu, bạn trả lời rõ là không đồng ý mua; nếu đã bị thu phí bảo hiểm ngoài ý muốn, có thể gọi tổng đài 1900 545415 để yêu cầu hoàn phí.</p>
<p class="gnote">Ngoại lệ thường gặp: với <a href="/tai-chinh-ca-nhan/vay-tin-chap-va-the-chap/">vay thế chấp</a>, hợp đồng có thể yêu cầu mua bảo hiểm cho tài sản bảo đảm. Trường hợp này điều kiện được ghi trong hợp đồng; hãy hỏi rõ bạn có được tự chọn công ty bảo hiểm hay không.</p>
<h2>Phí bảo hiểm cộng vào khoản vay: bạn trả thêm bao nhiêu?</h2>
<p>Nhiều người không để ý rằng phí bảo hiểm có thể được <b>cộng thẳng vào số tiền vay</b>. Khi đó bạn không chỉ trả phí, mà còn trả lãi trên khoản phí ấy suốt kỳ hạn. Ví dụ minh họa: vay 30.000.000đ, 24 tháng, lãi 20%/năm tính trên dư nợ giảm dần, phí bảo hiểm giả định 5% số tiền vay (1.500.000đ) được cộng vào gốc:</p>
<div class="gtable"><table>
<thead><tr><th>Phương án</th><th>Số tiền tính lãi</th><th>Trả mỗi tháng</th><th>Tổng phải trả 24 tháng</th></tr></thead>
<tbody>
<tr><td>Không mua bảo hiểm</td><td>30.000.000đ</td><td>≈1.526.874đ</td><td>≈36.644.978đ</td></tr>
<tr><td>Phí bảo hiểm cộng vào gốc</td><td>31.500.000đ</td><td>≈1.603.218đ</td><td>≈38.477.227đ</td></tr>
<tr><td><b>Chênh lệch</b></td><td>+1.500.000đ</td><td>≈+76.344đ/tháng</td><td><b>≈+1.832.249đ</b></td></tr>
</tbody></table></div>
<p>Tức là ngoài 1,5 triệu phí bảo hiểm, bạn trả thêm khoảng 332.249đ tiền lãi cho chính khoản phí đó. Mức phí 5% và lãi 20%/năm ở đây chỉ để minh họa cách tính; con số thật nằm trong hợp đồng và bảng minh họa của bạn. Xem thêm <a href="/tai-chinh-ca-nhan/cach-tinh-lai-vay/">cách tính lãi vay</a> và <a href="/tai-chinh-ca-nhan/apr-la-gi/">APR là gì</a> để so sánh chi phí thật.</p>
<h2>Cách nhận biết bạn đang bị mua kèm bảo hiểm</h2>
<ol class="timeline">
<li><span class="n">1</span><h3 style="font-size:1rem">So số tiền vay và số tiền thực nhận</h3><p>Nếu số tiền ghi trong hợp đồng lớn hơn số tiền bạn đề nghị vay, hoặc số tiền về tài khoản ít hơn, hãy hỏi phần chênh lệch là gì.</p></li>
<li><span class="n">2</span><h3 style="font-size:1rem">Tìm chữ "bảo hiểm" trong hợp đồng và phụ lục</h3><p>Đọc phần phí, phụ lục và các ô đánh dấu sẵn. Hợp đồng điện tử đôi khi có ô "Đồng ý tham gia bảo hiểm" được tích sẵn.</p></li>
<li><span class="n">3</span><h3 style="font-size:1rem">Xem có giấy chứng nhận bảo hiểm riêng không</h3><p>Nếu đã mua, bạn thường nhận được giấy chứng nhận hoặc hợp đồng bảo hiểm ghi tên công ty bảo hiểm, quyền lợi và phí. Không có giấy tờ này mà vẫn bị trừ tiền là dấu hiệu cần hỏi lại ngay.</p></li>
<li><span class="n">4</span><h3 style="font-size:1rem">Ghi âm hoặc lưu tin nhắn khi được tư vấn</h3><p>Nếu nhân viên nói "phải mua mới được duyệt", hãy lưu lại bằng chứng để khiếu nại khi cần.</p></li>
</ol>
<h2>Đã lỡ mua: có hủy và đòi lại phí được không?</h2>
<ul class="gnotes">
<li><b>Xem thời gian cân nhắc:</b> nhiều hợp đồng bảo hiểm có thời gian cân nhắc sau khi nhận hợp đồng, trong đó bạn có thể hủy và nhận lại phí (có thể trừ một số chi phí theo điều khoản). Thời hạn và điều kiện cụ thể ghi trong hợp đồng bảo hiểm của bạn.</li>
<li><b>Gọi tổng đài của bên cho vay và công ty bảo hiểm</b>, nói rõ bạn không đồng ý mua và yêu cầu hủy, hoàn phí. Hỏi số phiếu hoặc mã khiếu nại.</li>
<li><b>Gửi yêu cầu bằng văn bản hoặc email</b> nếu tổng đài không giải quyết, kèm bằng chứng (hợp đồng, tin nhắn, ghi âm).</li>
<li><b>Hủy sớm vẫn có thể bị trừ phí</b> nếu đã quá thời gian cân nhắc; đừng tin lời hứa "hoàn 100%" nếu chưa thấy điều khoản ghi như vậy.</li>
</ul>
<h2>Khi nào nên cân nhắc mua?</h2>
<p>Bảo hiểm khoản vay không phải lúc nào cũng thừa. Bạn có thể cân nhắc khi khoản vay lớn và dài hạn (vay mua nhà, vay tín chấp vài trăm triệu), bạn là lao động chính trong gia đình và chưa có bảo hiểm nhân thọ nào khác. Khi đó hãy so sánh: phí bao nhiêu, quyền lợi gồm những rủi ro gì, loại trừ những gì, và có rẻ hơn khi tự mua một gói bảo hiểm riêng hay không.</p>
<p>Với khoản vay nhỏ, ngắn hạn (vài triệu, vài tuần), phí bảo hiểm thường làm chi phí tăng đáng kể so với lợi ích nhận được.</p>
<p>Nếu bạn đang tìm khoản vay tín chấp qua ngân hàng hoặc công ty tài chính, có thể tham khảo các đơn vị dưới đây. Trước khi ký, hãy hỏi rõ khoản vay có kèm bảo hiểm không và phí bao nhiêu:</p>
{LIST:vpbank,fecredit,tnex,maxvib}
<p>Vay là phải trả. Hãy xem <b>tổng số tiền phải trả</b> (gồm lãi, phí và bảo hiểm nếu có), và <b>không chuyển bất kỳ khoản phí nào trước khi nhận tiền</b>, kể cả khi được gọi là "phí bảo hiểm khoản vay" – đây là chiêu quen thuộc của <a href="/tai-chinh-ca-nhan/dau-hieu-app-vay-lua-dao/">app vay lừa đảo</a>. Xem thêm các lựa chọn <a href="/vay-tin-chap/">vay tín chấp</a> và <a href="/vay-ngan-hang/">vay ngân hàng</a>.</p>`,
   faq:[["Bảo hiểm khoản vay có bắt buộc không?","Với vay tín chấp tiêu dùng, bảo hiểm kèm khoản vay thường là tự nguyện, bạn có quyền từ chối. Với vay thế chấp, hợp đồng có thể yêu cầu bảo hiểm tài sản bảo đảm; hãy đọc kỹ điều khoản."],["Không mua bảo hiểm có bị từ chối cho vay không?","Việc duyệt vay dựa trên hồ sơ và khả năng trả nợ. Nếu nhân viên nói phải mua bảo hiểm mới được duyệt, hãy lưu bằng chứng và hỏi lại tổng đài chính thức của bên cho vay."],["Bị thu phí bảo hiểm ngoài ý muốn thì làm gì?","Liên hệ ngay tổng đài bên cho vay và công ty bảo hiểm để yêu cầu hủy, hoàn phí, ưu tiên trong thời gian cân nhắc ghi trong hợp đồng bảo hiểm. Gửi thêm yêu cầu bằng văn bản nếu cần."],["App vay đòi chuyển phí bảo hiểm trước khi giải ngân có đúng không?","Không nên chuyển. Yêu cầu chuyển tiền trước khi nhận khoản vay, dù gọi là phí bảo hiểm hay phí hồ sơ, là dấu hiệu lừa đảo phổ biến."]]}
,{"slug":"quyen-cua-nguoi-vay-khi-bi-doi-no","date":"2026-12-11","title":"Bị đòi nợ sai cách: quyền của người vay và cách xử lý an toàn","desc":"Bị gọi điện khủng bố, bêu riếu lên mạng hay làm phiền người thân vì khoản vay? Tìm hiểu quyền của người vay, cách lưu bằng chứng, khiếu nại và trình báo.","h1":"Quyền của người vay khi bị đòi nợ sai cách: làm gì để tự bảo vệ?","lead":"Nợ thì phải trả, nhưng <b>việc đòi nợ cũng phải đúng pháp luật</b>: bên cho vay được nhắc nợ, thông báo và khởi kiện, nhưng <b>không được đe dọa, xúc phạm, bêu riếu hay làm phiền người không liên quan</b>. Nếu gặp tình huống này, hãy lưu bằng chứng, khiếu nại với bên cho vay và trình báo cơ quan chức năng thay vì hoảng sợ chuyển tiền.","body":"<h2>Nợ vẫn phải trả, nhưng đòi nợ có giới hạn</h2>\n<p>Khi ký hợp đồng vay, bạn có nghĩa vụ trả đủ gốc, lãi và các khoản phí đã thỏa thuận đúng hạn. Trễ hạn thì bị tính phí phạt hoặc lãi quá hạn theo hợp đồng, có thể bị ghi nhận vào lịch sử tín dụng và ảnh hưởng tới các lần vay sau (xem <a href=\"/tai-chinh-ca-nhan/tra-cuu-no-xau-cic/\">cách tra cứu nợ xấu CIC</a>).</p>\n<p>Tuy vậy, có nợ không có nghĩa là bên cho vay được làm gì cũng được. Danh dự, nhân phẩm, thông tin cá nhân và sự an toàn của bạn và người thân vẫn được pháp luật bảo vệ. Những hành vi như đe dọa, làm nhục, vu khống, cưỡng ép trả tiền có thể bị xử phạt hành chính, thậm chí bị xử lý hình sự tùy mức độ. Ngoài ra, theo Luật Đầu tư 2020, <b>dịch vụ đòi nợ thuê</b> đã thuộc nhóm ngành nghề cấm kinh doanh từ ngày 1/1/2021. Quy định có thể thay đổi, nên khi cần căn cứ chính xác hãy tra cứu văn bản trên cổng thông tin chính thức hoặc hỏi luật sư.</p>\n<h2>Đòi nợ đúng cách và sai cách: phân biệt thế nào?</h2>\n<div class=\"gtable\"><table>\n<thead><tr><th>Thường được chấp nhận</th><th>Dấu hiệu sai cách</th></tr></thead>\n<tbody>\n<tr><td>Gửi tin nhắn, email, gọi điện nhắc lịch trả nợ cho chính người vay</td><td>Gọi liên tục cả ngày, gọi đêm khuya, chửi bới, dọa nạt</td></tr>\n<tr><td>Thông báo số tiền quá hạn, phí phạt theo hợp đồng</td><td>Đòi số tiền cao hơn hợp đồng, bịa thêm \"phí xử lý hồ sơ nợ\"</td></tr>\n<tr><td>Đề nghị phương án trả, gia hạn, cơ cấu lại nợ</td><td>Nhắn tin, gọi cho đồng nghiệp, bạn bè, người trong danh bạ không liên quan</td></tr>\n<tr><td>Khởi kiện ra tòa để đòi nợ</td><td>Đăng ảnh, CCCD của bạn lên mạng kèm lời lẽ bôi nhọ, ghép ảnh</td></tr>\n<tr><td>Nhân viên xưng tên, nêu rõ công ty và khoản vay</td><td>Mạo danh công an, tòa án, luật sư để dọa \"sắp bị bắt\"</td></tr>\n</tbody></table></div>\n<p class=\"gnote\">Lưu ý: người tham chiếu bạn khai trong hồ sơ không phải là người bảo lãnh. Họ không có nghĩa vụ trả nợ thay bạn, trừ khi chính họ đã ký cam kết bảo lãnh.</p>\n<h2>Các bước tự bảo vệ khi bị đòi nợ sai cách</h2>\n<ol class=\"timeline\">\n<li><span class=\"n\">1</span><h3 style=\"font-size:1rem\">Giữ bình tĩnh, không chuyển tiền vội</h3><p>Kẻ xấu thường dựa vào nỗi sợ để ép bạn chuyển tiền ngay vào một tài khoản cá nhân lạ. Chỉ thanh toán qua kênh chính thức ghi trong hợp đồng hoặc ứng dụng của bên cho vay.</p></li>\n<li><span class=\"n\">2</span><h3 style=\"font-size:1rem\">Xác minh khoản nợ</h3><p>Mở hợp đồng, ứng dụng hoặc gọi tổng đài chính thức của bên cho vay để kiểm tra số dư nợ, ngày đến hạn và phí phạt. Nếu bạn chưa từng vay ở nơi đó, rất có thể đây là lừa đảo (xem <a href=\"/tai-chinh-ca-nhan/dau-hieu-app-vay-lua-dao/\">dấu hiệu app vay lừa đảo</a>).</p></li>\n<li><span class=\"n\">3</span><h3 style=\"font-size:1rem\">Lưu toàn bộ bằng chứng</h3><p>Chụp màn hình tin nhắn, bài đăng, ghi âm cuộc gọi, lưu số điện thoại, thời gian, tên người gọi. Đây là căn cứ quan trọng khi khiếu nại hay trình báo.</p></li>\n<li><span class=\"n\">4</span><h3 style=\"font-size:1rem\">Khiếu nại bằng văn bản với bên cho vay</h3><p>Gửi email hoặc khiếu nại qua kênh chính thức, nêu rõ hành vi sai, kèm bằng chứng và yêu cầu chấm dứt. Hỏi mã khiếu nại để theo dõi.</p></li>\n<li><span class=\"n\">5</span><h3 style=\"font-size:1rem\">Báo người thân và trình báo cơ quan chức năng</h3><p>Chủ động báo người thân để họ không hoảng và không chuyển tiền thay bạn. Nếu bị đe dọa, bêu riếu, bị lộ thông tin cá nhân, hãy trình báo công an nơi cư trú kèm bằng chứng.</p></li>\n</ol>\n<h2>Chủ động trao đổi để giảm áp lực</h2>\n<p>Nếu khoản nợ là thật và bạn chưa thể trả đủ, việc im lặng thường làm mọi thứ tệ hơn. Nên:</p>\n<ul class=\"gnotes\">\n<li><b>Liên hệ trước ngày đến hạn</b>, trình bày khó khăn và đề xuất số tiền bạn trả được, ngày trả cụ thể.</li>\n<li><b>Hỏi về gia hạn hoặc cơ cấu lại</b>, nhưng tính kỹ chi phí (xem <a href=\"/tai-chinh-ca-nhan/gia-han-khoan-vay-online/\">gia hạn khoản vay online</a>).</li>\n<li><b>Yêu cầu xác nhận bằng văn bản</b> (tin nhắn, email) mọi thỏa thuận và biên nhận mỗi lần trả.</li>\n<li><b>Không vay app này để trả app kia</b>: vòng xoay nợ làm tổng chi phí tăng rất nhanh.</li>\n</ul>\n<h2>Phòng ngừa từ lúc chọn nơi vay</h2>\n<p>Cách tốt nhất là tránh rơi vào tình huống này ngay từ đầu:</p>\n<ul class=\"gnotes\">\n<li>Chọn bên cho vay công khai tên công ty, địa chỉ, tổng đài và có kênh khiếu nại rõ ràng.</li>\n<li>Hạn chế cấp quyền truy cập danh bạ, ảnh, vị trí khi không cần thiết (xem <a href=\"/tai-chinh-ca-nhan/app-vay-khong-doi-danh-ba/\">app vay không đòi danh bạ</a>).</li>\n<li>Đọc kỹ điều khoản phí phạt quá hạn và tính <a href=\"/tai-chinh-ca-nhan/apr-la-gi/\">chi phí thật theo năm (APR)</a> trước khi ký.</li>\n<li><b>Không bao giờ chuyển phí trước khi nhận tiền vay.</b></li>\n</ul>\n<p>Nếu cần so sánh, dưới đây là một số ngân hàng và công ty tài chính có thông tin pháp nhân, điều kiện và kênh hỗ trợ công khai. Đây không phải cam kết duyệt vay; kết quả phụ thuộc hồ sơ của bạn.</p>\n{LIST:vpbank,fecredit,tnex,maxvib}\n<p>Xem thêm: <a href=\"/vay-tin-chap/\">vay tín chấp</a>, <a href=\"/vay-ngan-hang/\">vay ngân hàng</a> và <a href=\"/vay-no-xau/\">vay khi có nợ xấu</a>. Hãy nhớ: chỉ vay khoản bạn chắc chắn trả được và luôn xem tổng số tiền phải trả trước khi ký.</p>","faq":[["Bên cho vay có được gọi cho người thân, đồng nghiệp của tôi không?","Người tham chiếu không có nghĩa vụ trả nợ thay bạn. Việc liên tục gọi, nhắn tin quấy rối, tiết lộ khoản nợ cho người không liên quan là dấu hiệu đòi nợ sai cách; hãy lưu bằng chứng và khiếu nại với bên cho vay."],["Bị đăng ảnh, CCCD lên mạng vì nợ thì làm gì?","Chụp lại bài đăng, đường link, thời gian; báo cáo bài viết với nền tảng mạng xã hội; khiếu nại với bên cho vay và trình báo công an nơi cư trú kèm bằng chứng."],["Bị đòi nợ sai cách thì có được quyền không trả nữa không?","Không. Khoản nợ hợp pháp vẫn phải trả theo hợp đồng. Bạn có quyền khiếu nại, trình báo hành vi sai, nhưng nên tiếp tục trả qua kênh chính thức hoặc thương lượng phương án trả."],["Có người gọi tự xưng công an, tòa án đòi nợ, tôi có nên chuyển tiền?","Không. Cơ quan nhà nước không gọi điện yêu cầu chuyển tiền trả nợ vào tài khoản cá nhân. Hãy cúp máy, kiểm tra khoản vay qua kênh chính thức của bên cho vay."]]},
{"slug":"checklist-truoc-khi-ky-hop-dong-vay","date":"2026-12-12","title":"Trước khi ký hợp đồng vay: checklist 10 điều phải đọc kỹ","desc":"10 điều phải kiểm tra trước khi ký hợp đồng vay: bên cho vay, số tiền thực nhận, lãi, phí, tổng phải trả, lịch trả, phạt trễ hạn, trả trước hạn và bảo hiểm.","h1":"Checklist 10 điều phải đọc trước khi ký hợp đồng vay tiền","lead":"Trước khi bấm \"Đồng ý\" hay ký tên, hãy chắc chắn bạn biết <b>ai cho vay, bạn thực nhận bao nhiêu, tổng cộng phải trả bao nhiêu và trả vào ngày nào</b>. Ngoài ra cần đọc kỹ <b>phí phạt trễ hạn, điều kiện trả trước hạn và các khoản bảo hiểm, phí đi kèm</b>. Nếu điều nào không rõ, hãy hỏi lại và chỉ ký khi đã hiểu hết.","body":"<h2>Vì sao phải đọc hợp đồng trước khi ký?</h2>\n<p>Với vay online, toàn bộ hợp đồng thường hiện trên màn hình điện thoại và chỉ cần một cú bấm là xác nhận. Nhiều người lướt qua vì muốn nhận tiền nhanh, đến kỳ trả mới phát hiện số tiền phải trả cao hơn dự tính, hoặc bị trừ phí ngay khi giải ngân. Hợp đồng đã ký là căn cứ để bên cho vay thu nợ, nên <b>mọi điều khoản bạn đồng ý đều có giá trị</b>, kể cả những dòng chữ nhỏ.</p>\n<p>Checklist dưới đây áp dụng cho cả vay qua app, vay tiêu dùng ở công ty tài chính và vay tín chấp ngân hàng. Bạn có thể chụp màn hình lại để dùng mỗi lần vay.</p>\n<h2>Checklist 10 điều cần kiểm tra</h2>\n<ol class=\"timeline\">\n<li><span class=\"n\">1</span><h3 style=\"font-size:1rem\">Bên cho vay thật sự là ai</h3><p>Tìm tên pháp nhân, mã số doanh nghiệp, địa chỉ và kênh liên hệ trong hợp đồng. Tên app hay tên thương hiệu chưa đủ. Nếu hợp đồng không ghi rõ bên cho vay, hãy dừng lại (xem <a href=\"/tai-chinh-ca-nhan/dau-hieu-app-vay-lua-dao/\">7 dấu hiệu app vay lừa đảo</a>).</p></li>\n<li><span class=\"n\">2</span><h3 style=\"font-size:1rem\">Số tiền vay và số tiền thực nhận</h3><p>Hai con số này có thể khác nhau nếu có phí bị khấu trừ ngay lúc giải ngân. Hãy tính lãi và chi phí dựa trên số tiền bạn thực sự nhận về tài khoản.</p></li>\n<li><span class=\"n\">3</span><h3 style=\"font-size:1rem\">Lãi suất và cách tính lãi</h3><p>Xem lãi tính theo ngày, tháng hay năm, theo dư nợ giảm dần hay trên dư nợ gốc ban đầu. Cùng một con số nhưng cách tính khác nhau thì số tiền phải trả khác nhau (xem <a href=\"/tai-chinh-ca-nhan/cach-tinh-lai-vay/\">cách tính lãi vay</a>).</p></li>\n<li><span class=\"n\">4</span><h3 style=\"font-size:1rem\">Tất cả các loại phí</h3><p>Phí dịch vụ, phí tư vấn, phí thẩm định, phí quản lý khoản vay, phí thu hộ... Mỗi khoản phải có tên và số tiền hoặc cách tính cụ thể.</p></li>\n<li><span class=\"n\">5</span><h3 style=\"font-size:1rem\">Tổng số tiền phải trả</h3><p>Đây là con số quan trọng nhất: gốc + lãi + mọi khoản phí. Nếu hợp đồng có chỉ số lãi suất năm, hãy dùng nó để so sánh giữa các nơi (xem <a href=\"/tai-chinh-ca-nhan/apr-la-gi/\">APR là gì</a>).</p></li>\n<li><span class=\"n\">6</span><h3 style=\"font-size:1rem\">Lịch trả nợ</h3><p>Số kỳ, ngày đến hạn của từng kỳ, số tiền mỗi kỳ. Đối chiếu với ngày bạn nhận lương để tránh trễ hạn ngay kỳ đầu.</p></li>\n<li><span class=\"n\">7</span><h3 style=\"font-size:1rem\">Phí phạt và lãi quá hạn</h3><p>Trễ một ngày bị tính bao nhiêu, có cộng dồn không, sau bao lâu thì bị báo cáo lịch sử tín dụng. Trễ hạn có thể ảnh hưởng tới các lần vay sau (xem <a href=\"/tai-chinh-ca-nhan/tra-cuu-no-xau-cic/\">tra cứu nợ xấu CIC</a>).</p></li>\n<li><span class=\"n\">8</span><h3 style=\"font-size:1rem\">Điều kiện trả trước hạn và gia hạn</h3><p>Có được tất toán sớm không, phí bao nhiêu, lãi có được tính lại theo số ngày thực tế không. Nếu có gia hạn, chi phí gia hạn tính thế nào (xem <a href=\"/tai-chinh-ca-nhan/tra-no-truoc-han/\">trả nợ trước hạn</a> và <a href=\"/tai-chinh-ca-nhan/gia-han-khoan-vay-online/\">gia hạn khoản vay online</a>).</p></li>\n<li><span class=\"n\">9</span><h3 style=\"font-size:1rem\">Bảo hiểm và sản phẩm đi kèm</h3><p>Bảo hiểm khoản vay có bắt buộc không, phí bao nhiêu, có bị trừ vào tiền giải ngân không, có thể từ chối không (xem <a href=\"/tai-chinh-ca-nhan/bao-hiem-khoan-vay-co-bat-buoc-khong/\">bảo hiểm khoản vay có bắt buộc không</a>).</p></li>\n<li><span class=\"n\">10</span><h3 style=\"font-size:1rem\">Quyền truy cập dữ liệu và cách thu nợ</h3><p>Đọc phần đồng ý xử lý dữ liệu cá nhân: app được truy cập những gì, có chia sẻ cho bên thứ ba không, liên hệ người tham chiếu khi nào. Nếu bị đòi nợ sai cách, bạn có quyền khiếu nại (xem <a href=\"/tai-chinh-ca-nhan/quyen-cua-nguoi-vay-khi-bi-doi-no/\">quyền của người vay khi bị đòi nợ sai cách</a>).</p></li>\n</ol>\n<h2>Ví dụ: số tiền thực nhận và tổng phải trả</h2>\n<p>Giả sử một hợp đồng (số liệu minh họa, không phải của đối tác cụ thể nào) ghi: vay 10.000.000đ, trả 12 kỳ, mỗi kỳ 1.000.000đ, và có phí 300.000đ trừ ngay khi giải ngân.</p>\n<div class=\"gtable\"><table>\n<thead><tr><th>Mục</th><th>Số tiền</th></tr></thead>\n<tbody>\n<tr><td>Số tiền vay ghi trên hợp đồng</td><td>10.000.000đ</td></tr>\n<tr><td>Phí trừ khi giải ngân</td><td>300.000đ</td></tr>\n<tr><td>Số tiền thực nhận</td><td>9.700.000đ</td></tr>\n<tr><td>Tổng phải trả (12 kỳ × 1.000.000đ)</td><td>12.000.000đ</td></tr>\n<tr><td>Tổng chi phí vay (12.000.000 − 9.700.000)</td><td>2.300.000đ</td></tr>\n<tr><td>Chi phí so với tiền thực nhận</td><td>khoảng 23,7%</td></tr>\n</tbody></table></div>\n<p class=\"gnote\">Nếu chỉ nhìn \"vay 10 triệu, trả 12 triệu\", bạn sẽ nghĩ chi phí là 2 triệu. Thực tế bạn chỉ cầm 9,7 triệu, nên chi phí là 2,3 triệu. Đây là lý do phải xem số tiền thực nhận và tổng phải trả cùng lúc.</p>\n<h2>Những dấu hiệu nên dừng lại, không ký</h2>\n<ul class=\"gnotes\">\n<li><b>Yêu cầu chuyển phí trước khi giải ngân</b> (phí hồ sơ, phí bảo đảm, phí mở khóa khoản vay). Đơn vị cho vay hợp pháp không yêu cầu bạn chuyển tiền trước để được nhận tiền.</li>\n<li><b>Không có hợp đồng</b> hoặc chỉ có tin nhắn, ảnh chụp, không ghi tên bên cho vay.</li>\n<li><b>Không cho bạn xem trước</b> tổng số tiền phải trả, hoặc thúc ép \"ký ngay kẻo hết suất\".</li>\n<li><b>Điều khoản mập mờ</b>: phí \"theo quy định của công ty\" mà không có số tiền cụ thể.</li>\n<li><b>Hứa \"bao duyệt\", \"100% được vay\"</b> dù chưa xem hồ sơ của bạn.</li>\n</ul>\n<h2>Mẹo đọc hợp đồng vay online nhanh mà không sót</h2>\n<ul class=\"gnotes\">\n<li>Chụp màn hình hoặc tải bản hợp đồng (PDF) trước khi bấm xác nhận để lưu lại.</li>\n<li>Tìm nhanh các từ khóa: \"phí\", \"lãi\", \"quá hạn\", \"phạt\", \"bảo hiểm\", \"trước hạn\", \"tổng số tiền\".</li>\n<li>Tự tính lại tổng phải trả bằng máy tính điện thoại, so với con số app hiển thị.</li>\n<li>Hỏi tổng đài chính thức nếu có điều khoản không hiểu, và lưu lại câu trả lời bằng tin nhắn hoặc email.</li>\n<li>Chỉ vay số tiền thật sự cần và chắc chắn trả được. Vay là phải trả đủ, đúng hạn.</li>\n</ul>\n<h2>Tham khảo một số đối tác có thông tin công khai</h2>\n<p>Dưới đây là một số đối tác bạn có thể đọc điều kiện, chi phí trước khi đăng ký. Dù chọn nơi nào, hãy áp dụng đủ 10 bước trên và đọc kỹ hợp đồng cụ thể của bạn. Xem thêm so sánh tại <a href=\"/vay-tin-chap/\">vay tín chấp</a>, <a href=\"/vay-ngan-hang/\">vay ngân hàng</a> hoặc các trang <a href=\"/tnex/\">TNEX</a>, <a href=\"/vpbank-vay-tin-chap/\">VPBank vay tín chấp</a>, <a href=\"/moneycat/\">MoneyCat</a>.</p>\n{LIST:vpbank,tnex,maxvib,178,187}\n<p class=\"gnote\">Việc được duyệt, hạn mức và chi phí do từng đơn vị cho vay quyết định dựa trên hồ sơ của bạn. Không chuyển bất kỳ khoản phí nào trước khi nhận tiền.</p>","faq":[["Đã bấm đồng ý hợp đồng vay online có hủy được không?","Tùy điều khoản của từng đơn vị. Một số nơi cho phép hủy hoặc tất toán sớm trong thời gian ngắn sau giải ngân, có thể kèm lãi hoặc phí theo số ngày sử dụng. Hãy đọc mục trả trước hạn và liên hệ tổng đài chính thức càng sớm càng tốt."],["Số tiền nhận về ít hơn số tiền vay có bình thường không?","Có thể xảy ra nếu hợp đồng có phí khấu trừ khi giải ngân. Điều quan trọng là khoản phí này phải được ghi rõ trong hợp đồng trước khi bạn ký. Nếu không có trong hợp đồng, hãy khiếu nại với bên cho vay."],["Con số nào quan trọng nhất trong hợp đồng vay?","Tổng số tiền phải trả (gốc, lãi và mọi khoản phí) so với số tiền bạn thực nhận. Đây là cơ sở để so sánh giữa các nơi cho vay."]]},
{"slug":"no-nhom-2-la-gi","date":"2026-12-13","title":"Nợ nhóm 2 là gì? Có vay được không và cách thoát nhóm 2","desc":"Nợ nhóm 2 là nợ quá hạn 10 – 90 ngày. Bài viết giải thích nợ nhóm 2 có phải nợ xấu không, ảnh hưởng khi vay ngân hàng, app và cách xử lý để quay về nhóm 1.","h1":"Nợ nhóm 2 là gì, còn vay được không?","lead":"<b>Nợ nhóm 2 là \"nợ cần chú ý\", thường là khoản vay quá hạn từ 10 đến 90 ngày.</b> Về mặt phân loại, nhóm 2 <b>chưa phải nợ xấu</b> (nợ xấu là nhóm 3 – 5), nhưng nhiều ngân hàng vẫn từ chối hoặc giảm hạn mức khi thấy bạn đang có nợ nhóm 2. Việc cần làm trước tiên là <b>trả ngay khoản quá hạn</b> để không bị chuyển xuống nhóm 3.","body":"<h2>Nợ nhóm 2 là gì?</h2>\n<p>Khi bạn vay ở ngân hàng hoặc công ty tài chính, lịch sử trả nợ được báo cáo về CIC (Trung tâm Thông tin Tín dụng thuộc Ngân hàng Nhà nước). Mỗi khoản vay được xếp vào một trong 5 nhóm tùy theo bạn trả đúng hạn hay trễ bao lâu. <b>Nhóm 2 gọi là \"nợ cần chú ý\"</b>, theo cách hiểu phổ biến là khoản nợ đã quá hạn từ 10 đến 90 ngày.</p>\n<div class=\"gtable\"><table><thead><tr><th>Nhóm</th><th>Tên gọi</th><th>Số ngày quá hạn (phổ biến)</th><th>Có phải nợ xấu?</th></tr></thead><tbody>\n<tr><td>Nhóm 1</td><td>Nợ đủ tiêu chuẩn</td><td>Đúng hạn hoặc quá hạn dưới 10 ngày</td><td>Không</td></tr>\n<tr><td>Nhóm 2</td><td>Nợ cần chú ý</td><td>10 – 90 ngày</td><td>Không, nhưng bị lưu ý</td></tr>\n<tr><td>Nhóm 3</td><td>Nợ dưới tiêu chuẩn</td><td>91 – 180 ngày</td><td>Có</td></tr>\n<tr><td>Nhóm 4</td><td>Nợ nghi ngờ</td><td>181 – 360 ngày</td><td>Có</td></tr>\n<tr><td>Nhóm 5</td><td>Nợ có khả năng mất vốn</td><td>Trên 360 ngày</td><td>Có</td></tr>\n</tbody></table></div>\n<p class=\"gnote\">Bảng trên là cách phân loại thường gặp. Tổ chức tín dụng có thể xếp khoản vay vào nhóm cao hơn tùy trường hợp (ví dụ khoản vay được cơ cấu lại). Cách chính xác nhất là xem báo cáo của chính bạn trên CIC.</p>\n<h2>Ví dụ: trễ bao nhiêu ngày thì thành nhóm 2?</h2>\n<p>Giả sử kỳ trả nợ của bạn đến hạn ngày 05/03 (số liệu minh họa):</p>\n<ul class=\"gnotes\">\n<li>Trả vào ngày 13/03: quá hạn 8 ngày, thường vẫn ở nhóm 1, nhưng có thể đã bị tính phí phạt trễ hạn theo hợp đồng.</li>\n<li>Trả vào ngày 20/03: quá hạn 15 ngày, rơi vào khoảng của nhóm 2.</li>\n<li>Đến ngày 10/06 vẫn chưa trả: quá hạn 97 ngày, đã vượt 90 ngày và có nguy cơ bị chuyển sang nhóm 3, tức là nợ xấu.</li>\n</ul>\n<p>Điều dễ thấy là khoảng cách từ nhóm 2 sang nợ xấu chỉ khoảng ba tháng. Vì vậy khi lỡ trễ hạn, <b>đừng chờ đến lúc có tiền đủ mọi khoản</b> mới xử lý, hãy liên hệ bên cho vay ngay.</p>\n<h2>Có nợ nhóm 2 có vay được không?</h2>\n<p>Câu trả lời ngắn: <b>khó hơn, nhưng không phải chỗ nào cũng từ chối</b>. Mức độ ảnh hưởng tùy loại nơi cho vay:</p>\n<div class=\"gtable\"><table><thead><tr><th>Nơi cho vay</th><th>Thường xử lý thế nào</th></tr></thead><tbody>\n<tr><td>Ngân hàng (vay tín chấp, thẻ tín dụng)</td><td>Rất chặt. Nhiều ngân hàng yêu cầu không có nợ quá hạn hiện tại và không có nợ nhóm 2 trở lên trong một khoảng thời gian gần đây. Ví dụ VPBank ghi rõ điều kiện \"không có nợ xấu, nợ quá hạn\".</td></tr>\n<tr><td>Công ty tài chính</td><td>Có thể xem xét nếu khoản nhóm 2 đã được trả, nhưng hạn mức và lãi có thể kém hơn.</td></tr>\n<tr><td>App vay và nền tảng kết nối</td><td>Một số nơi vẫn nhận hồ sơ khi lịch sử tín dụng chưa tốt, nhưng thời gian duyệt có thể lâu hơn, hạn mức thấp hơn và không có gì đảm bảo được duyệt.</td></tr>\n</tbody></table></div>\n<p>Nếu cần một khoản nhỏ để trang trải trong lúc chờ lịch sử tín dụng tốt lên, bạn có thể tham khảo các nơi cho biết vẫn nhận hồ sơ khi lịch sử tín dụng chưa tốt (thông tin lấy từ trang đối tác, kiểm tra lại điều kiện trước khi đăng ký):</p>\n{LIST:1178,1011,187,412}\n<p class=\"gnote\">Chỉ vay số tiền bạn chắc chắn trả được đúng hạn. Vay thêm để trả khoản đang quá hạn dễ khiến bạn trễ thêm và rơi vào nợ xấu. Không chuyển bất kỳ khoản phí nào trước khi nhận tiền giải ngân.</p>\n<p>Xem thêm danh sách đầy đủ tại trang <a href=\"/vay-no-xau/\">vay khi có nợ xấu</a>, và đọc kỹ từng trang đối tác như <a href=\"/vay-xanh/\">Vay Xanh</a>, <a href=\"/vaymeo/\">Vay Mèo</a> hay <a href=\"/vayvnd/\">VayVnd</a> để biết hạn mức, lãi và phí.</p>\n<h2>Cách thoát nợ nhóm 2: các bước nên làm</h2>\n<ol class=\"timeline\">\n<li><span class=\"n\">1</span><h3 style=\"font-size:1rem\">Kiểm tra chính xác khoản nào đang quá hạn</h3><p>Tra cứu báo cáo tín dụng trên ứng dụng hoặc cổng thông tin chính thức của CIC (xem <a href=\"/tai-chinh-ca-nhan/tra-cuu-no-xau-cic/\">cách tra cứu nợ xấu CIC</a>). Đối chiếu tên tổ chức, số tiền, số ngày quá hạn.</p></li>\n<li><span class=\"n\">2</span><h3 style=\"font-size:1rem\">Liên hệ bên cho vay ngay</h3><p>Hỏi số tiền cần trả để hết quá hạn (gốc, lãi, phí phạt). Nếu chưa đủ tiền, hỏi xem có phương án trả dần hoặc gia hạn không, và chi phí ra sao (xem <a href=\"/tai-chinh-ca-nhan/gia-han-khoan-vay-online/\">gia hạn khoản vay online</a>).</p></li>\n<li><span class=\"n\">3</span><h3 style=\"font-size:1rem\">Trả khoản quá hạn và giữ chứng từ</h3><p>Chuyển tiền đúng tài khoản ghi trong hợp đồng hoặc trong app chính thức. Chụp lại biên lai, xin xác nhận đã thanh toán.</p></li>\n<li><span class=\"n\">4</span><h3 style=\"font-size:1rem\">Trả đúng hạn các kỳ tiếp theo</h3><p>Đặt nhắc lịch trước ngày đến hạn vài ngày. Lịch sử trả đúng hạn đều đặn sau đó là điều giúp hồ sơ của bạn tốt dần lên.</p></li>\n<li><span class=\"n\">5</span><h3 style=\"font-size:1rem\">Kiểm tra lại CIC sau một thời gian</h3><p>Dữ liệu cập nhật lên CIC cần thời gian. Nếu đã trả mà thông tin vẫn sai, liên hệ bên cho vay để yêu cầu điều chỉnh.</p></li>\n</ol>\n<h2>Những điều cần cảnh giác</h2>\n<ul class=\"gnotes\">\n<li><b>Dịch vụ \"xóa nợ nhóm 2\", \"làm sạch CIC\" có thu phí đều là lừa đảo.</b> Không ai có thể xóa lịch sử tín dụng theo yêu cầu; dữ liệu chỉ thay đổi khi bên cho vay báo cáo lại.</li>\n<li>Không đưa CCCD, mật khẩu tài khoản ngân hàng hay mã OTP cho người tự xưng hỗ trợ \"rút hồ sơ CIC\".</li>\n<li>App yêu cầu chuyển \"phí bảo đảm\", \"phí mở khóa khoản vay\" trước khi giải ngân là dấu hiệu lừa đảo (xem <a href=\"/tai-chinh-ca-nhan/dau-hieu-app-vay-lua-dao/\">7 dấu hiệu app vay lừa đảo</a>).</li>\n<li>Ngay cả khi đã trả hết, lịch sử từng quá hạn vẫn có thể được lưu và hiển thị trong một thời gian. Các ngân hàng xem xét điều này theo chính sách riêng.</li>\n</ul>\n<h2>Nếu bị từ chối vay vì nợ nhóm 2</h2>\n<p>Hãy xem đây là tín hiệu để xử lý dứt điểm khoản quá hạn trước, thay vì nộp hồ sơ liên tục ở nhiều nơi. Nộp quá nhiều hồ sơ trong thời gian ngắn có thể khiến hồ sơ bị đánh giá kém hơn. Bài <a href=\"/tai-chinh-ca-nhan/bi-tu-choi-vay/\">bị app vay từ chối: nguyên nhân và cách khắc phục</a> có thêm gợi ý. Khi đã ổn định, bạn có thể so sánh lại các lựa chọn <a href=\"/vay-tin-chap/\">vay tín chấp</a> với lãi suất tốt hơn.</p>","faq":[["Nợ nhóm 2 có phải nợ xấu không?","Không. Nợ xấu là nhóm 3 đến nhóm 5. Nhóm 2 là nợ cần chú ý, nhưng nhiều ngân hàng vẫn hạn chế cho vay khi bạn đang có nợ nhóm 2."],["Trả hết nợ nhóm 2 rồi có vay ngân hàng được ngay không?","Chưa chắc. Mỗi ngân hàng có chính sách riêng về lịch sử quá hạn trong thời gian gần đây. Hãy hỏi trực tiếp ngân hàng và giữ chứng từ đã thanh toán."],["Có dịch vụ nào xóa nợ nhóm 2 trên CIC không?","Không có dịch vụ hợp pháp nào xóa lịch sử tín dụng theo yêu cầu. Thông tin chỉ được điều chỉnh khi bên cho vay báo cáo lại, nên các dịch vụ thu phí để xóa nợ đều là lừa đảo."]]},
{"slug":"the-tin-dung-mien-lai","date":"2026-12-14","title":"Thẻ tín dụng miễn lãi bao lâu? Cách dùng thẻ không mất lãi","desc":"Thời gian miễn lãi thẻ tín dụng là gì, tính thế nào và khi nào bị mất. Cách dùng thẻ không mất đồng lãi nào, kèm ví dụ ngày sao kê và những bẫy cần tránh.","h1":"Dùng thẻ tín dụng không mất lãi: hiểu đúng thời gian miễn lãi","lead":"Thẻ tín dụng chỉ không mất lãi khi bạn <b>dùng để quẹt thẻ, thanh toán mua sắm và trả đủ 100% dư nợ trên sao kê trước ngày đến hạn</b>. Rút tiền mặt, chỉ trả mức tối thiểu hoặc trả trễ đều làm mất ưu đãi miễn lãi. Số ngày miễn lãi thực tế phụ thuộc vào ngày bạn giao dịch so với ngày sao kê.","body":"<h2>Thời gian miễn lãi là gì?</h2>\n<p>Thời gian miễn lãi là khoảng thời gian từ lúc bạn quẹt thẻ đến ngày đến hạn thanh toán của kỳ sao kê chứa giao dịch đó. Trong khoảng này, nếu bạn trả đủ toàn bộ dư nợ sao kê, ngân hàng không tính lãi. Nhiều ngân hàng quảng cáo thời gian miễn lãi \"lên đến\" khoảng 45 – 55 ngày, nhưng con số cụ thể khác nhau theo từng ngân hàng, từng dòng thẻ — hãy xem điều khoản sử dụng thẻ của bạn.</p>\n<p>Ba mốc cần nhớ:</p>\n<ul class=\"gnotes\">\n<li><b>Ngày sao kê:</b> ngày ngân hàng chốt các giao dịch trong kỳ và gửi bảng sao kê.</li>\n<li><b>Ngày đến hạn thanh toán:</b> hạn chót để trả tiền cho kỳ sao kê đó, thường cách ngày sao kê một số ngày cố định.</li>\n<li><b>Dư nợ sao kê:</b> tổng số tiền phải trả của kỳ. Trả đủ số này trước hạn mới được miễn lãi.</li>\n</ul>\n<h2>Ví dụ: vì sao có người được miễn lãi 44 ngày, có người chỉ 16 ngày?</h2>\n<p>Giả sử thẻ của bạn có <b>ngày sao kê là ngày 20 hằng tháng</b> và <b>hạn thanh toán là 15 ngày sau ngày sao kê</b> (đây chỉ là ví dụ minh họa, mỗi thẻ một khác). Kỳ sao kê chốt ngày 20/12/2026 có hạn thanh toán là 04/01/2027.</p>\n<div class=\"gtable\"><table>\n<thead><tr><th>Ngày quẹt thẻ</th><th>Thuộc kỳ sao kê</th><th>Hạn thanh toán</th><th>Số ngày được miễn lãi</th></tr></thead>\n<tbody>\n<tr><td>21/11/2026 (ngay sau ngày sao kê trước)</td><td>20/12/2026</td><td>04/01/2027</td><td>44 ngày</td></tr>\n<tr><td>19/12/2026 (sát ngày sao kê)</td><td>20/12/2026</td><td>04/01/2027</td><td>16 ngày</td></tr>\n</tbody></table></div>\n<p class=\"gnote\">Mẹo: khoản chi lớn nên quẹt ngay sau ngày sao kê để có nhiều ngày chuẩn bị tiền trả nhất. Nhưng đừng vì \"có thêm thời gian\" mà chi vượt khả năng trả.</p>\n<h2>Những trường hợp mất miễn lãi</h2>\n<ul class=\"gnotes\">\n<li><b>Chỉ trả mức tối thiểu hoặc trả thiếu:</b> phần còn lại sẽ bị tính lãi. Ở nhiều ngân hàng, lãi còn được tính trên toàn bộ giao dịch kể từ ngày giao dịch, chứ không chỉ phần còn thiếu — hãy đọc điều khoản thẻ để biết cách tính cụ thể.</li>\n<li><b>Trả sau ngày đến hạn:</b> mất miễn lãi, thường bị thêm phí phạt chậm thanh toán, và có thể bị ghi nhận trên lịch sử tín dụng (xem <a href=\"/tai-chinh-ca-nhan/no-nhom-2-la-gi/\">nợ nhóm 2 là gì</a>).</li>\n<li><b>Rút tiền mặt từ thẻ:</b> giao dịch rút tiền mặt thường không được miễn lãi, bị tính lãi ngay và kèm phí rút tiền (trừ một số dòng thẻ có chính sách riêng về phí rút).</li>\n<li><b>Chuyển khoản, nạp ví từ thẻ tín dụng:</b> một số ngân hàng xếp loại giao dịch này giống rút tiền mặt. Kiểm tra trước khi dùng.</li>\n</ul>\n<h2>Không miễn lãi thì tốn bao nhiêu?</h2>\n<p>Lãi thẻ tín dụng thường cao hơn nhiều khoản vay trả góp. Ví dụ, thẻ VPBank trên trang <a href=\"/vpbank-the-tin-dung/\">mở thẻ tín dụng VPBank</a> có lãi suất 2,79% – 3,99%/tháng tùy dòng thẻ. Nếu bạn để 10 triệu dư nợ không trả với lãi 3,99%/tháng, chỉ riêng 1 tháng tiền lãi đã khoảng <b>399.000đ</b>. Quy ra năm, 3,99%/tháng tương đương khoảng <b>47,88%/năm</b> (chưa tính lãi kép và phí).</p>\n<p>Để so sánh, khoản vay tiêu dùng của TNEX công bố lãi 24,4% – 32,5%/năm (tính trên dư nợ gốc ban đầu). Nghĩa là: nếu biết chắc mình <b>không trả hết được trong 1 – 2 kỳ</b>, để nợ thẻ kéo dài có thể đắt hơn một khoản vay trả góp có lịch trả rõ ràng. Cách so sánh chi phí giữa các lựa chọn có trong bài <a href=\"/tai-chinh-ca-nhan/apr-la-gi/\">APR là gì</a>.</p>\n<h2>5 bước dùng thẻ không mất lãi</h2>\n<ol class=\"timeline\">\n<li><span class=\"n\">1</span><h3 style=\"font-size:1rem\">Ghi nhớ ngày sao kê và ngày đến hạn</h3><p>Xem trong app ngân hàng hoặc bảng sao kê. Đặt nhắc lịch trước ngày đến hạn 2 – 3 ngày.</p></li>\n<li><span class=\"n\">2</span><h3 style=\"font-size:1rem\">Cài trích nợ tự động 100% dư nợ</h3><p>Nhiều ngân hàng cho đăng ký tự động trích tiền từ tài khoản thanh toán. Chọn trích 100% dư nợ sao kê, không chọn mức tối thiểu, và giữ đủ tiền trong tài khoản.</p></li>\n<li><span class=\"n\">3</span><h3 style=\"font-size:1rem\">Chỉ chi số tiền bạn đã có</h3><p>Coi thẻ như phương tiện thanh toán, không phải tiền thêm. Đặt giới hạn chi tiêu thấp hơn nhiều so với hạn mức được cấp.</p></li>\n<li><span class=\"n\">4</span><h3 style=\"font-size:1rem\">Không rút tiền mặt, hạn chế chuyển khoản từ thẻ</h3><p>Đây là những giao dịch thường bị tính phí và lãi ngay. Cần tiền mặt gấp thì so sánh với các lựa chọn vay có lịch trả rõ ràng.</p></li>\n<li><span class=\"n\">5</span><h3 style=\"font-size:1rem\">Đọc sao kê mỗi kỳ</h3><p>Kiểm tra giao dịch lạ, phí thường niên, phí trả góp. Phát hiện sai sót thì báo ngân hàng sớm.</p></li>\n</ol>\n<h2>Trả góp 0% qua thẻ có thật sự 0 đồng?</h2>\n<p>Nhiều thẻ cho chuyển giao dịch mua sắm sang trả góp lãi 0%. Tuy vậy, một số chương trình vẫn thu <b>phí chuyển đổi trả góp</b>, và nếu bạn trả trễ một kỳ góp thì có thể bị tính lãi, phí như dư nợ thông thường. Trước khi đăng ký, hãy hỏi rõ: tổng số tiền phải trả là bao nhiêu, có phí chuyển đổi không, tất toán sớm có mất phí không.</p>\n<h2>Mở thẻ ở đâu nếu chưa có?</h2>\n<p>Nếu bạn có thu nhập ổn định và lịch sử tín dụng tốt (có thể <a href=\"/tai-chinh-ca-nhan/tra-cuu-no-xau-cic/\">tra cứu CIC</a> trước), có thể mở thẻ online với ngân hàng. Xem thêm các lựa chọn tại trang <a href=\"/the-tin-dung/\">thẻ tín dụng</a>. Hạn mức, lãi suất và phí thường niên tùy kết quả xét duyệt — đọc kỹ điều khoản trước khi ký, và nhớ rằng mọi khoản chi bằng thẻ đều là tiền bạn phải trả lại. Không bao giờ chuyển \"phí mở thẻ\" cho cá nhân tự xưng nhân viên ngân hàng.</p>\n{LIST:vpbankcard,maxvib}","faq":[["Thẻ tín dụng được miễn lãi tối đa bao nhiêu ngày?","Tùy ngân hàng và dòng thẻ; nhiều thẻ quảng cáo lên đến khoảng 45 – 55 ngày. Số ngày thực tế phụ thuộc vào ngày bạn quẹt thẻ so với ngày sao kê, nên hãy xem điều khoản thẻ của bạn."],["Trả tối thiểu có bị tính lãi không?","Có. Trả tối thiểu chỉ giúp bạn không bị coi là trễ hạn, nhưng phần dư nợ còn lại sẽ bị tính lãi theo lãi suất thẻ."],["Rút tiền mặt từ thẻ tín dụng có được miễn lãi không?","Thường là không. Rút tiền mặt bị tính lãi ngay từ ngày rút và thường kèm phí rút tiền, trừ một số dòng thẻ có chính sách riêng."]]},
{"slug":"rut-tien-mat-the-tin-dung","date":"2026-12-15","title":"Rút tiền mặt từ thẻ tín dụng: phí bao nhiêu, lãi tính thế nào?","desc":"Rút tiền mặt từ thẻ tín dụng mất phí rút và bị tính lãi ngay từ ngày rút. Cách tính chi phí thực tế qua ví dụ, so sánh với vay trả góp và cách rút ít tốn nhất.","h1":"Rút tiền mặt từ thẻ tín dụng: phí, lãi và khi nào nên dùng","lead":"Rút tiền mặt từ thẻ tín dụng thường là <b>cách lấy tiền mặt đắt nhất của chiếc thẻ</b>: bạn mất phí rút tiền ngay lúc rút, và <b>lãi được tính từ ngày rút, không có thời gian miễn lãi</b>. Chỉ nên dùng khi thật cần gấp một khoản nhỏ và chắc chắn trả hết trong vài ngày đến một kỳ sao kê.","body":"<h2>Rút tiền mặt từ thẻ tín dụng khác gì quẹt thẻ mua sắm?</h2>\n<p>Khi quẹt thẻ mua hàng, bạn được hưởng <a href=\"/tai-chinh-ca-nhan/the-tin-dung-mien-lai/\">thời gian miễn lãi</a> nếu trả đủ dư nợ sao kê trước hạn. Rút tiền mặt tại ATM thì khác: ngân hàng coi đây là một khoản ứng tiền mặt, nên thường áp dụng cùng lúc hai loại chi phí:</p>\n<ul class=\"gnotes\">\n<li><b>Phí rút tiền mặt:</b> thường tính theo % số tiền rút, có mức thu tối thiểu mỗi lần. Phí được cộng vào dư nợ thẻ ngay.</li>\n<li><b>Lãi suất thẻ:</b> tính từ ngày rút đến ngày bạn trả hết, kể cả khi bạn trả đủ dư nợ sao kê đúng hạn.</li>\n<li><b>Phí ATM khác ngân hàng</b> (nếu rút ở ATM không phải của ngân hàng phát hành).</li>\n</ul>\n<p>Mức phí và lãi cụ thể khác nhau theo ngân hàng và dòng thẻ. Hãy xem biểu phí trên website chính thức của ngân hàng hoặc trong app trước khi rút. Một số dòng thẻ có chính sách riêng — ví dụ dòng thẻ VPBank No.1 được giới thiệu là <b>rút tiền mặt không mất phí</b> (xem trang <a href=\"/vpbank-the-tin-dung/\">mở thẻ tín dụng VPBank</a>), nhưng lãi suất thẻ vẫn áp dụng.</p>\n\n<h2>Ví dụ: rút 5 triệu thì tốn bao nhiêu?</h2>\n<p>Giả sử bạn rút <b>5.000.000đ</b>, thẻ có <b>phí rút tiền 4%</b> (mức giả định chỉ để minh họa) và <b>lãi suất 3,99%/tháng</b> (mức trên của các dòng thẻ VPBank được công bố 2,79% – 3,99%/tháng). Lãi tính theo ngày, một tháng tính tròn 30 ngày cho dễ hiểu:</p>\n<div class=\"gtable\"><table>\n<thead><tr><th>Trả hết sau</th><th>Phí rút (4%)</th><th>Tiền lãi (3,99%/tháng)</th><th>Tổng chi phí</th></tr></thead>\n<tbody>\n<tr><td>15 ngày</td><td>200.000đ</td><td>99.750đ</td><td>299.750đ</td></tr>\n<tr><td>30 ngày</td><td>200.000đ</td><td>199.500đ</td><td>399.500đ</td></tr>\n<tr><td>3 tháng</td><td>200.000đ</td><td>598.500đ</td><td>798.500đ</td></tr>\n</tbody></table></div>\n<p>Chỉ sau một tháng, chi phí đã gần <b>8% số tiền rút</b>. Thực tế, lãi có thể bị tính trên cả phần phí đã cộng vào dư nợ, và nếu bạn chỉ trả mức tối thiểu thì lãi tiếp tục cộng dồn sang các kỳ sau. Quy ra năm, 3,99%/tháng tương đương khoảng <b>47,88%/năm</b> chưa kể phí (xem cách quy đổi trong bài <a href=\"/tai-chinh-ca-nhan/apr-la-gi/\">APR là gì</a>).</p>\n<p class=\"gnote\">Đây là ví dụ minh họa. Mức phí, lãi và cách tính lãi của thẻ bạn đang dùng có thể khác — hãy kiểm tra điều khoản sử dụng thẻ và biểu phí của ngân hàng.</p>\n\n<h2>So sánh với các cách lấy tiền mặt khác</h2>\n<div class=\"gtable\"><table>\n<thead><tr><th>Cách</th><th>Ưu điểm</th><th>Nhược điểm</th></tr></thead>\n<tbody>\n<tr><td>Rút tiền mặt từ thẻ tín dụng</td><td>Có tiền ngay tại ATM, không cần làm hồ sơ mới</td><td>Mất phí rút, lãi tính ngay, lãi thẻ cao; dễ kéo dài nếu chỉ trả tối thiểu</td></tr>\n<tr><td>Vay tiêu dùng trả góp (ví dụ <a href=\"/tnex/\">TNEX</a>: 24,4% – 32,5%/năm tính trên dư nợ gốc ban đầu)</td><td>Lịch trả cố định hằng tháng, biết trước tổng tiền phải trả</td><td>Phải đăng ký, chờ duyệt; lãi tính trên gốc ban đầu nên chi phí thực tế cao hơn con số danh nghĩa</td></tr>\n<tr><td>Vay ngân hàng qua app (ví dụ <a href=\"/max-vib/\">MAX by VIB</a>, lãi công bố từ 0,92%/tháng)</td><td>Kỳ hạn trả góp dài hơn, phù hợp khoản lớn</td><td>Lãi thực tế tùy hồ sơ; cần đáp ứng điều kiện xét duyệt</td></tr>\n</tbody></table></div>\n<p>Nguyên tắc chung: <b>cần tiền vài ngày</b> và chắc chắn có tiền trả thì rút từ thẻ có thể chấp nhận được; <b>cần tiền vài tháng</b> thì một khoản vay trả góp có lịch trả rõ ràng thường dễ kiểm soát hơn. Dù chọn cách nào, hãy so sánh <b>tổng số tiền phải trả</b>, không chỉ con số lãi suất (xem <a href=\"/tai-chinh-ca-nhan/cach-tinh-lai-vay/\">cách tính lãi vay</a>).</p>\n\n<h2>Cẩn thận với dịch vụ \"rút tiền thẻ tín dụng\" phí thấp</h2>\n<p>Nhiều tiệm hoặc tài khoản mạng xã hội quảng cáo \"rút tiền thẻ tín dụng phí rẻ\", \"đáo hạn thẻ\". Cách làm thường là quẹt thẻ qua máy POS như một giao dịch mua hàng không có thật. Bạn nên tránh vì:</p>\n<ul class=\"gnotes\">\n<li>Giao dịch thanh toán khống là hành vi bị ngân hàng cấm và có thể vi phạm pháp luật; ngân hàng có thể khóa thẻ hoặc chấm dứt hợp đồng thẻ.</li>\n<li>Bạn phải giao thẻ, thông tin thẻ hoặc mã OTP cho người lạ — nguy cơ bị lấy cắp tiền rất cao.</li>\n</ul>\n<p>Tuyệt đối không cung cấp mã OTP, mã CVV cho bất kỳ ai, và không chuyển \"phí trước\" để được rút tiền hay được vay. Xem thêm <a href=\"/tai-chinh-ca-nhan/dau-hieu-app-vay-lua-dao/\">dấu hiệu app vay lừa đảo</a>.</p>\n\n<h2>Nếu bắt buộc phải rút: 5 bước để tốn ít nhất</h2>\n<ol class=\"timeline\">\n<li><span class=\"n\">1</span><h3 style=\"font-size:1rem\">Xem biểu phí trước khi rút</h3><p>Kiểm tra phí rút tiền mặt, mức phí tối thiểu và lãi suất của đúng dòng thẻ bạn đang dùng trong app hoặc website ngân hàng.</p></li>\n<li><span class=\"n\">2</span><h3 style=\"font-size:1rem\">Chỉ rút đúng số cần</h3><p>Phí tính theo % và lãi tính theo ngày, rút dư \"cho chắc\" là trả thêm tiền cho phần không dùng tới.</p></li>\n<li><span class=\"n\">3</span><h3 style=\"font-size:1rem\">Rút tại ATM của chính ngân hàng phát hành thẻ</h3><p>Hạn chế thêm phí ATM khác ngân hàng.</p></li>\n<li><span class=\"n\">4</span><h3 style=\"font-size:1rem\">Trả lại càng sớm càng tốt</h3><p>Không cần chờ ngày sao kê. Lãi tính theo ngày, nên trả sớm giúp giảm tiền lãi.</p></li>\n<li><span class=\"n\">5</span><h3 style=\"font-size:1rem\">Không chỉ trả mức tối thiểu</h3><p>Trả tối thiểu giúp không bị trễ hạn nhưng phần còn lại tiếp tục chịu lãi. Trễ hạn còn bị phí phạt và có thể ảnh hưởng lịch sử tín dụng (xem <a href=\"/tai-chinh-ca-nhan/no-nhom-2-la-gi/\">nợ nhóm 2 là gì</a>).</p></li>\n</ol>\n\n<h2>Lựa chọn thay thế khi cần tiền mặt</h2>\n<p>Nếu bạn cần tiền trong vài tháng, có thể tham khảo các khoản vay có lịch trả góp rõ ràng ở trang <a href=\"/vay-ngan-hang/\">vay ngân hàng</a> và <a href=\"/vay-tin-chap/\">vay tín chấp</a>, hoặc chọn dòng thẻ có chính sách rút tiền mặt phù hợp tại trang <a href=\"/the-tin-dung/\">thẻ tín dụng</a>. Kết quả xét duyệt tùy hồ sơ, không nơi nào bảo đảm được duyệt. Hãy đọc kỹ hợp đồng, xem tổng số tiền phải trả và chỉ vay số tiền bạn trả được — vay là phải trả.</p>\n{LIST:vpbankcard,maxvib,tnex}","faq":[["Rút tiền mặt từ thẻ tín dụng có được miễn lãi không?","Thường là không. Lãi được tính từ ngày rút đến ngày bạn trả hết, kèm phí rút tiền. Hãy xem điều khoản dòng thẻ của bạn vì mỗi ngân hàng có chính sách riêng."],["Phí rút tiền mặt thẻ tín dụng là bao nhiêu?","Tùy ngân hàng và dòng thẻ, thường tính theo % số tiền rút và có mức thu tối thiểu. Một số dòng thẻ miễn phí rút tiền mặt, ví dụ VPBank No.1, nhưng vẫn tính lãi."],["Rút tiền thẻ tín dụng xong nên trả lúc nào?","Càng sớm càng tốt, không cần đợi ngày sao kê, vì lãi tính theo ngày. Tránh chỉ trả mức tối thiểu."],["Có nên dùng dịch vụ rút tiền thẻ tín dụng qua máy POS?","Không nên. Quẹt thẻ khống là hành vi bị ngân hàng cấm, có thể bị khóa thẻ, và bạn có nguy cơ lộ thông tin thẻ hoặc mã OTP."]]},
{"slug":"ekyc-la-gi","date":"2026-12-16","title":"eKYC là gì? Xác thực khuôn mặt khi vay online an toàn không","desc":"eKYC là định danh khách hàng điện tử bằng CCCD và khuôn mặt khi vay online. Các bước làm đúng, lỗi hay gặp, cách xử lý và cách giữ an toàn dữ liệu khuôn mặt.","h1":"eKYC là gì? Cách xác thực khuôn mặt khi vay online cho đúng và an toàn","lead":"<b>eKYC là định danh khách hàng điện tử</b>: thay vì ra quầy, bạn chụp CCCD và quay/chụp khuôn mặt ngay trên app để bên cho vay xác nhận đúng là bạn. Đây là bước gần như bắt buộc khi vay online — <b>làm đúng thì nhanh, nhưng chỉ nên làm trong app hoặc website chính thức</b>, không bao giờ gửi ảnh CCCD hay video khuôn mặt cho người lạ.","body":"<h2>eKYC là gì và vì sao app vay nào cũng yêu cầu?</h2>\n<p>KYC là viết tắt của <i>Know Your Customer</i> – \"biết khách hàng của mình\", chữ \"e\" nghĩa là làm online. Bên cho vay cần chắc chắn giấy tờ là thật, người đăng ký đúng là chủ giấy tờ và đang có mặt thật (không phải ảnh in hay video quay sẵn).</p>\n<p>Người vay không phải ra quầy; bên cho vay hạn chế được việc kẻ gian dùng giấy tờ người khác để vay. Vì vậy, gần như mọi ngân hàng, công ty tài chính và app vay hợp pháp đều có bước này — ví dụ <a href=\"/tnex/\">TNEX</a>, <a href=\"/max-vib/\">MAX by VIB</a>, <a href=\"/fe-credit/\">FE CREDIT</a> hay <a href=\"/moneycat/\">MoneyCat</a> đều yêu cầu chụp CCCD và xác thực khuôn mặt trong quy trình đăng ký.</p>\n\n<h2>eKYC gồm những bước nào?</h2>\n<p>Quy trình ở các app thường gồm:</p>\n<ol class=\"timeline\">\n<li><span class=\"n\">1</span><h3 style=\"font-size:1rem\">Xác thực số điện thoại</h3><p>Nhập số điện thoại chính chủ và mã OTP. Số điện thoại nên đứng tên bạn và đang dùng thường xuyên.</p></li>\n<li><span class=\"n\">2</span><h3 style=\"font-size:1rem\">Chụp 2 mặt CCCD</h3><p>Hệ thống tự đọc họ tên, số CCCD, ngày sinh, địa chỉ. Một số app cho quét mã QR trên CCCD để điền nhanh.</p></li>\n<li><span class=\"n\">3</span><h3 style=\"font-size:1rem\">Đọc chip CCCD qua NFC (nếu có)</h3><p>Một số app đề nghị áp CCCD gắn chip vào lưng điện thoại để đọc dữ liệu trong chip. Điện thoại cần có NFC và bật NFC trong cài đặt.</p></li>\n<li><span class=\"n\">4</span><h3 style=\"font-size:1rem\">Xác thực khuôn mặt</h3><p>Nhìn thẳng vào camera, làm theo hướng dẫn (quay mặt, chớp mắt…) để hệ thống so khuôn mặt với ảnh trên CCCD và kiểm tra bạn là người thật.</p></li>\n<li><span class=\"n\">5</span><h3 style=\"font-size:1rem\">Kiểm tra và xác nhận thông tin</h3><p>Đọc lại thông tin hệ thống đã nhận diện, sửa nếu sai rồi xác nhận. Ở một số nơi, khi ký hợp đồng điện tử bạn sẽ phải xác thực khuôn mặt thêm một lần.</p></li>\n</ol>\n<p class=\"gnote\">Một số bên có bước khác: VPBank cho khách hàng mới gọi video với nhân viên, Vay Xanh yêu cầu ảnh chân dung cầm CCCD. Hãy làm theo đúng hướng dẫn hiển thị trong app bạn đang dùng.</p>\n\n<h2>Cần chuẩn bị gì trước khi làm eKYC?</h2>\n<ul class=\"gnotes\">\n<li><b>CCCD gắn chip còn hạn</b>, bản gốc, không mờ số, không bong tróc. Nhiều nơi như TNEX, MAX by VIB, FE CREDIT yêu cầu CCCD gắn chip (xem thêm <a href=\"/tai-chinh-ca-nhan/vay-tien-bang-cccd-gan-chip/\">vay tiền bằng CCCD gắn chip</a>).</li>\n<li><b>Điện thoại có camera</b> (lau sạch ống kính), có NFC nếu app cần đọc chip; <b>mạng ổn định</b> và chỗ đủ sáng.</li>\n<li><b>Thông tin khai đúng với CCCD</b>: họ tên, ngày sinh, địa chỉ khác với giấy tờ là lý do phổ biến khiến hồ sơ bị trả về.</li>\n</ul>\n\n<h2>Lỗi eKYC hay gặp và cách xử lý</h2>\n<div class=\"gtable\"><table>\n<thead><tr><th>Lỗi thường gặp</th><th>Nguyên nhân hay gặp</th><th>Cách xử lý</th></tr></thead>\n<tbody>\n<tr><td>Ảnh CCCD không hợp lệ</td><td>Ảnh mờ, lóa, mất góc, chụp qua bao nhựa</td><td>Bỏ CCCD khỏi bao, đặt trên nền trơn, chụp đủ 4 góc, không bật đèn flash</td></tr>\n<tr><td>Không nhận diện được khuôn mặt</td><td>Thiếu sáng, ngược sáng, đeo kính, đội mũ, khẩu trang</td><td>Đứng đối diện nguồn sáng, bỏ kính và mũ, nhìn thẳng camera, phía sau không có người khác</td></tr>\n<tr><td>Khuôn mặt không khớp CCCD</td><td>Ảnh CCCD cũ, thay đổi ngoại hình nhiều</td><td>Thử lại ở nơi đủ sáng; nếu vẫn lỗi, liên hệ tổng đài chính thức của bên cho vay</td></tr>\n<tr><td>Không đọc được chip</td><td>Chưa bật NFC, đặt sai vị trí, ốp lưng dày</td><td>Bật NFC, tháo ốp, giữ yên CCCD ở vùng ăng-ten NFC (thường ở giữa hoặc gần camera sau)</td></tr>\n<tr><td>Không mở được camera</td><td>Mở link trong Zalo/Messenger, chưa cấp quyền camera</td><td>Sao chép link mở bằng Chrome hoặc Safari, cấp quyền camera cho app/trình duyệt</td></tr>\n</tbody></table></div>\n<p>Bị từ chối dù eKYC đúng thường do điều kiện vay (tuổi, thu nhập, lịch sử tín dụng) — xem <a href=\"/tai-chinh-ca-nhan/bi-tu-choi-vay/\">bị app vay từ chối: nguyên nhân và cách khắc phục</a>. Lưu ý: hoàn tất eKYC <b>không có nghĩa là chắc chắn được duyệt</b> — đây chỉ là bước xác minh danh tính.</p>\n\n<h2>eKYC có an toàn không? 6 nguyên tắc bảo vệ dữ liệu khuôn mặt</h2>\n<p>Ảnh CCCD và dữ liệu khuôn mặt rơi vào tay kẻ gian có thể bị dùng để mạo danh bạn. Hãy nhớ:</p>\n<ul class=\"gnotes\">\n<li><b>Chỉ làm eKYC trong app tải từ App Store/CH Play hoặc website chính thức</b> của ngân hàng, công ty tài chính.</li>\n<li><b>Không gửi ảnh CCCD, ảnh chân dung hay video quay mặt qua Zalo, Facebook, tin nhắn</b> cho bất kỳ ai tự xưng nhân viên hỗ trợ vay.</li>\n<li><b>Không xác thực khuôn mặt theo yêu cầu của người gọi điện</b> — thao tác này có thể dùng để duyệt giao dịch hoặc ký hợp đồng.</li>\n<li><b>Không chuyển bất kỳ khoản phí nào trước khi nhận tiền vay</b> — đây là dấu hiệu lừa đảo kinh điển (xem <a href=\"/tai-chinh-ca-nhan/dau-hieu-app-vay-lua-dao/\">7 dấu hiệu nhận biết app vay lừa đảo</a>).</li>\n<li><b>Không cho người khác mượn CCCD để \"làm hồ sơ giúp\"</b>: khoản vay đứng tên ai thì người đó phải trả.</li>\n</ul>\n\n<h2>Sau eKYC: đừng bỏ qua bước đọc hợp đồng</h2>\n<p>Ở nhiều app, xác thực khuôn mặt lần cuối chính là <b>thao tác ký hợp đồng</b>. Trước khi nhìn vào camera để ký, hãy xem rõ số tiền thực nhận, lãi suất, các khoản phí, kỳ hạn và <b>tổng số tiền phải trả</b>. Ví dụ, TNEX công bố lãi 24,4% – 32,5%/năm tính trên dư nợ gốc ban đầu, còn MAX by VIB ghi \"lãi từ 0,92%/tháng\" là mức thấp nhất — mức áp dụng cho bạn nằm trong hợp đồng. Dùng <a href=\"/tai-chinh-ca-nhan/checklist-truoc-khi-ky-hop-dong-vay/\">checklist 10 điều trước khi ký hợp đồng vay</a> để không sót điều khoản nào. Vay là phải trả: chỉ ký khi bạn chắc chắn trả được đúng hạn.</p>\n<p>Một số đơn vị có quy trình eKYC hoàn toàn online (xem thêm trang <a href=\"/vay-tin-chap/\">vay tín chấp</a>):</p>\n{LIST:tnex,maxvib,fecredit,178}","faq":[["eKYC là gì?","Là định danh khách hàng điện tử: bạn chụp CCCD và xác thực khuôn mặt trên app để bên cho vay xác nhận đúng là bạn, không cần ra quầy."],["Làm eKYC xong có chắc được duyệt vay không?","Không. eKYC chỉ xác minh danh tính. Việc duyệt còn phụ thuộc tuổi, thu nhập, lịch sử tín dụng và chính sách của bên cho vay."],["Vì sao xác thực khuôn mặt bị lỗi liên tục?","Thường do thiếu sáng, ngược sáng, đeo kính, đội mũ hoặc camera bẩn. Hãy đứng nơi đủ sáng, nhìn thẳng camera và thử lại; nếu vẫn lỗi, gọi tổng đài chính thức."],["Có nên gửi ảnh CCCD cho nhân viên qua Zalo để làm hồ sơ nhanh?","Không nên. Chỉ làm eKYC trong app hoặc website chính thức. Gửi ảnh CCCD, khuôn mặt cho người lạ có nguy cơ bị mạo danh vay tiền."]]}
,{"slug":"nguoi-tham-chieu-khi-vay","date":"2026-12-17","title":"Người tham chiếu khi vay là gì? Cần gì, có bị làm phiền không","desc":"Người tham chiếu khi vay tiền online là ai, khai thế nào cho đúng, họ có phải trả nợ thay không và có bị gọi làm phiền không? Lưu ý khi điền và cách tự bảo vệ.","h1":"Người tham chiếu khi vay tiền: cần những gì, có bị làm phiền không?","lead":"Người tham chiếu là <b>người thân hoặc đồng nghiệp mà bạn tự khai</b> để bên cho vay có thể liên hệ xác minh thông tin hoặc khi không liên lạc được với bạn. <b>Người tham chiếu không phải người bảo lãnh</b>, không ký hợp đồng nên không có nghĩa vụ trả nợ thay. Họ có thể nhận cuộc gọi xác minh, vì vậy hãy hỏi ý kiến họ trước khi điền.","body":"<h2>Người tham chiếu là ai, khác gì người bảo lãnh?</h2>\n<p>Khi đăng ký vay tín chấp hoặc vay online, nhiều nơi yêu cầu bạn nhập họ tên, số điện thoại và mối quan hệ của 1 – 2 người — gọi là <b>người tham chiếu</b>. Thông tin này giúp bên cho vay đối chiếu những gì bạn khai (bạn là ai, đang làm ở đâu) và có thêm kênh liên lạc nếu số của bạn không liên lạc được.</p>\n<p>Người tham chiếu rất hay bị nhầm với người bảo lãnh. Bảng dưới tóm tắt điểm khác nhau ở mức phổ biến; điều khoản cụ thể luôn nằm trong hợp đồng của bạn:</p>\n<div class=\"gtable\"><table>\n<thead><tr><th></th><th>Người tham chiếu</th><th>Người bảo lãnh</th></tr></thead>\n<tbody>\n<tr><td>Có ký vào hợp đồng vay?</td><td>Không, chỉ được bạn khai tên và số điện thoại</td><td>Có, ký cam kết bảo lãnh</td></tr>\n<tr><td>Phải trả nợ thay khi bạn không trả?</td><td>Không có nghĩa vụ này</td><td>Có thể phải trả theo cam kết đã ký</td></tr>\n<tr><td>Vai trò chính</td><td>Xác minh thông tin, kênh liên lạc dự phòng</td><td>Đảm bảo khoản vay bằng uy tín hoặc tài sản của mình</td></tr>\n<tr><td>Thường gặp ở</td><td>Vay tín chấp, vay online, mở thẻ tín dụng</td><td>Một số khoản vay lớn, vay có điều kiện đặc biệt</td></tr>\n</tbody></table></div>\n<p class=\"gnote\">Nếu ai đó (kể cả người xưng là nhân viên thu hồi nợ) nói người tham chiếu \"phải trả nợ thay\", hãy yêu cầu họ chỉ ra điều khoản trong hợp đồng có chữ ký của người đó. Người không ký hợp đồng thì không phải là bên vay.</p>\n\n<h2>Những nơi nào hỏi người tham chiếu?</h2>\n<p>Không phải nơi nào cũng hỏi, và số người cần khai khác nhau. Một vài ví dụ theo quy trình đăng ký được các đối tác công bố:</p>\n<ul class=\"gnotes\">\n<li><b><a href=\"/vay-xanh/\">Vay Xanh</a></b>: cần <b>2 người tham chiếu</b> — số điện thoại của 1 người thân và 1 đồng nghiệp.</li>\n<li><b><a href=\"/vpbank-vay-tin-chap/\">VPBank vay tín chấp</a></b>: có bước nhập thông tin người tham chiếu và khai báo FATCA trước khi xác thực danh tính.</li>\n<li><b><a href=\"/fe-credit/\">FE CREDIT</a></b>: khai người tham chiếu cùng với thông tin công việc, thu nhập, địa chỉ khi gửi hồ sơ vay trên app.</li>\n</ul>\n<p>Với các nền tảng so sánh hoặc kết nối, yêu cầu tùy vào đơn vị cho vay cuối cùng mà bạn được chuyển tới. Hãy đọc kỹ từng bước trên trang của họ.</p>\n\n<h2>Cách khai người tham chiếu đúng (5 bước)</h2>\n<ol class=\"timeline\">\n<li><span class=\"n\">1</span><h3 style=\"font-size:1rem\">Chọn người phù hợp</h3><p>Ưu tiên người thân (bố mẹ, anh chị em, vợ/chồng) và đồng nghiệp biết bạn đang làm ở đâu. Nên chọn người nghe máy thường xuyên và hiểu rõ về bạn.</p></li>\n<li><span class=\"n\">2</span><h3 style=\"font-size:1rem\">Hỏi ý kiến và báo trước</h3><p>Nói rõ bạn đang vay ở đâu, khoảng bao nhiêu và họ có thể nhận một cuộc gọi xác minh. Đừng điền số của người không biết gì về việc này.</p></li>\n<li><span class=\"n\">3</span><h3 style=\"font-size:1rem\">Điền đúng họ tên, số điện thoại, mối quan hệ</h3><p>Kiểm tra từng số. Sai số hoặc số không liên lạc được là một trong những lý do hồ sơ bị chậm hoặc bị trả về.</p></li>\n<li><span class=\"n\">4</span><h3 style=\"font-size:1rem\">Không dùng số ảo, số của người lạ</h3><p>Khai thông tin không đúng có thể khiến hồ sơ bị từ chối, và làm phiền người hoàn toàn không liên quan.</p></li>\n<li><span class=\"n\">5</span><h3 style=\"font-size:1rem\">Dặn họ cách trả lời</h3><p>Chỉ xác nhận những gì đúng (quen bạn, quan hệ gì). Không cung cấp mã OTP, số CCCD hay thông tin tài khoản của bạn hay của chính họ cho người gọi.</p></li>\n</ol>\n\n<h2>Người tham chiếu có bị gọi làm phiền không?</h2>\n<p>Có thể nhận cuộc gọi, nhưng mức độ khác nhau tùy tình huống:</p>\n<ul class=\"gnotes\">\n<li><b>Lúc xét duyệt</b>: một số nơi gọi ngắn để xác nhận người tham chiếu có quen bạn. Nhiều hồ sơ không có cuộc gọi nào.</li>\n<li><b>Khi bạn trả đúng hạn</b>: thông thường người tham chiếu không bị liên hệ thêm.</li>\n<li><b>Khi bạn trễ hạn và không nghe máy</b>: bên cho vay có thể gọi người tham chiếu để nhờ nhắn bạn liên hệ lại. Đây là lý do quan trọng nhất để <b>luôn giữ liên lạc</b> với bên cho vay khi gặp khó khăn.</li>\n</ul>\n<p>Điều <b>không được chấp nhận</b> là gọi dồn dập, chửi bới, đe dọa, đòi người tham chiếu trả tiền hay bêu riếu trên mạng. Nếu gặp tình huống này, xem <a href=\"/tai-chinh-ca-nhan/quyen-cua-nguoi-vay-khi-bi-doi-no/\">quyền của người vay khi bị đòi nợ sai cách</a> để biết cách lưu bằng chứng và phản ánh.</p>\n<p>Người tham chiếu cũng khác hoàn toàn với việc app tự đọc danh bạ: bạn chỉ tự nhập 1 – 2 người, còn app \"đen\" có thể gọi cho cả danh bạ. Xem thêm <a href=\"/tai-chinh-ca-nhan/app-vay-khong-doi-danh-ba/\">app vay tiền không đòi danh bạ</a>.</p>\n\n<h2>Cách để người tham chiếu không bao giờ bị phiền</h2>\n<ul class=\"gnotes\">\n<li><b>Chỉ vay số tiền bạn chắc trả được</b>: tính trước <b>tổng số tiền phải trả</b> (gốc + lãi + phí), không chỉ nhìn số tiền nhận về. Tham khảo <a href=\"/tai-chinh-ca-nhan/cach-tinh-lai-vay/\">cách tính lãi vay</a>.</li>\n<li><b>Đặt nhắc lịch trước ngày đến hạn</b> 2 – 3 ngày.</li>\n<li><b>Chủ động liên hệ bên cho vay</b> nếu sắp trễ hạn để hỏi phương án như gia hạn (nếu có) — xem <a href=\"/tai-chinh-ca-nhan/gia-han-khoan-vay-online/\">gia hạn khoản vay online</a>. Im lặng và tắt máy là lúc người tham chiếu dễ bị gọi nhất.</li>\n<li><b>Không vay nhiều nơi cùng lúc</b> để trả nợ xoay vòng.</li>\n</ul>\n\n<h2>Cảnh giác lừa đảo liên quan đến người tham chiếu</h2>\n<p>Kẻ gian có thể gọi cho người thân của bạn, xưng là công ty tài chính, nói bạn \"nợ quá hạn\" và yêu cầu chuyển tiền vào tài khoản cá nhân. Hãy dặn người tham chiếu:</p>\n<ul class=\"gnotes\">\n<li><b>Không chuyển tiền</b> theo yêu cầu qua điện thoại; gọi lại trực tiếp cho bạn để kiểm tra.</li>\n<li><b>Không đọc mã OTP</b> hay gửi ảnh CCCD cho người gọi.</li>\n<li>Về phía bạn: <b>không chuyển bất kỳ khoản phí nào trước khi nhận tiền vay</b>. Xem <a href=\"/tai-chinh-ca-nhan/dau-hieu-app-vay-lua-dao/\">7 dấu hiệu nhận biết app vay lừa đảo</a>.</li>\n</ul>\n<p>Trước khi ký, đọc kỹ hợp đồng theo <a href=\"/tai-chinh-ca-nhan/checklist-truoc-khi-ky-hop-dong-vay/\">checklist 10 điều trước khi ký hợp đồng vay</a>. Một số nơi có hỏi người tham chiếu trong quy trình đăng ký (xem thêm <a href=\"/vay-tin-chap/\">vay tín chấp</a>):</p>\n{LIST:1178,vpbank,fecredit}","faq":[["Người tham chiếu có phải trả nợ thay không?","Không. Người tham chiếu không ký hợp đồng vay nên không có nghĩa vụ trả nợ. Người phải trả là người đứng tên khoản vay, và người bảo lãnh nếu có ký cam kết."],["Có bắt buộc báo cho người tham chiếu biết không?","Nên báo trước và được họ đồng ý. Họ có thể nhận cuộc gọi xác minh, và biết trước sẽ giúp họ trả lời đúng, không hoảng hốt."],["Không có người tham chiếu thì có vay được không?","Có thể, vì không phải nơi nào cũng yêu cầu. Nhưng với nơi bắt buộc (ví dụ Vay Xanh cần 2 người), thiếu thông tin này thì hồ sơ khó được xét."],["Người tham chiếu bị gọi đe dọa thì làm gì?","Không chuyển tiền, ghi âm và chụp lại tin nhắn, báo cho bạn biết. Bạn nên liên hệ tổng đài chính thức của bên cho vay để phản ánh và chủ động sắp xếp trả nợ."]]},
{slug:"nhieu-khoan-vay-tra-khoan-nao-truoc",date:"2026-12-18",title:"Nhiều khoản vay nên trả khoản nào trước? Cách sắp thứ tự",desc:"Đang có nhiều khoản vay cùng lúc nên trả khoản nào trước: lãi cao trước hay khoản nhỏ trước? Thứ tự ưu tiên, ví dụ tính lãi, cách tránh trễ hạn, vay chồng vay.",h1:"Có nhiều khoản vay: trả khoản nào trước để đỡ tốn và không bị nợ xấu?",lead:"Khi có nhiều khoản vay, việc đầu tiên là <b>trả đủ số tối thiểu của tất cả các khoản, đúng hạn</b>, để không khoản nào bị quá hạn. Tiền dư ra sau đó nên dồn vào <b>khoản có chi phí thực cao nhất</b> (cách “lãi cao trước”); nếu bạn cần động lực, có thể dồn vào <b>khoản nhỏ nhất</b> trước để sớm đóng bớt một khoản (cách “nhỏ trước”).",
body:`<h2>Bước 0: Không để khoản nào bị quá hạn</h2>
<p>Trước khi bàn trả khoản nào trước, hãy nhớ: <b>một khoản bị trễ hạn thường tốn hơn mọi chênh lệch lãi suất</b>. Trễ hạn có thể bị tính lãi phạt, phí trễ hạn (tùy hợp đồng), bị gọi nhắc nợ và bị ghi nhận lịch sử trả nợ không tốt trên CIC. Chỉ cần quá hạn vài ngày, khoản vay đã có thể bị chuyển nhóm nợ — xem thêm <a href="/tai-chinh-ca-nhan/no-nhom-2-la-gi/">nợ nhóm 2 là gì</a>.</p>
<p>Vì vậy nguyên tắc số một là: mỗi kỳ, <b>trả ít nhất số tiền tối thiểu/đến hạn của tất cả các khoản</b>. Chỉ phần tiền còn dư sau đó mới đem đi “ưu tiên”.</p>

<h2>Liệt kê toàn bộ khoản vay (5 bước)</h2>
<p>Dành 30 phút ghi lại toàn bộ:</p>
<ol class="timeline">
<li><span class="n">1</span><h3 style="font-size:1rem">Ghi tên từng khoản</h3><p>App vay, vay tín chấp ngân hàng, thẻ tín dụng, trả góp điện thoại/xe, tiền mượn người thân… Đừng bỏ sót khoản nào.</p></li>
<li><span class="n">2</span><h3 style="font-size:1rem">Ghi dư nợ còn lại và ngày đến hạn</h3><p>Lấy từ app, sao kê thẻ hoặc lịch trả nợ, không ước đoán.</p></li>
<li><span class="n">3</span><h3 style="font-size:1rem">Ghi số phải trả tối thiểu mỗi kỳ</h3><p>Cộng lại để biết mỗi tháng bạn bắt buộc phải có bao nhiêu tiền.</p></li>
<li><span class="n">4</span><h3 style="font-size:1rem">Ghi chi phí thực của từng khoản</h3><p>Lãi suất <b>quy ra năm</b> và cách tính (trên dư nợ giảm dần hay trên gốc ban đầu), cộng các khoản phí. Nếu chưa rõ, đọc <a href="/tai-chinh-ca-nhan/apr-la-gi/">APR là gì</a> và <a href="/tai-chinh-ca-nhan/cach-tinh-lai-vay/">cách tính lãi vay</a>.</p></li>
<li><span class="n">5</span><h3 style="font-size:1rem">Ghi phí trả trước hạn (nếu có)</h3><p>Một số khoản thu phí khi tất toán sớm. Thông tin này nằm trong hợp đồng hoặc biểu phí.</p></li>
</ol>

<h2>Lãi cao trước hay khoản nhỏ trước?</h2>
<p>Có hai cách phổ biến để dồn tiền dư; cả hai vẫn yêu cầu trả tối thiểu các khoản còn lại.</p>
<div class="gtable"><table>
<thead><tr><th></th><th>Lãi cao trước</th><th>Khoản nhỏ trước</th></tr></thead>
<tbody>
<tr><td>Dồn tiền dư vào</td><td>Khoản có chi phí thực/năm cao nhất</td><td>Khoản có dư nợ nhỏ nhất</td></tr>
<tr><td>Ưu điểm</td><td>Tổng tiền lãi phải trả thường thấp nhất</td><td>Nhanh đóng được một khoản, bớt số khoản phải nhớ, có động lực</td></tr>
<tr><td>Nhược điểm</td><td>Nếu khoản lãi cao cũng là khoản lớn, lâu mới thấy “xong” một khoản</td><td>Có thể tốn lãi hơn nếu khoản nhỏ lại có lãi thấp</td></tr>
</tbody></table></div>
<p>Trên thực tế, nhiều người có nhiều khoản vay app nhỏ với chi phí cao — lúc đó hai cách trùng nhau: khoản nhỏ cũng chính là khoản đắt nhất, nên trả nó trước là hợp lý.</p>

<h2>Ví dụ minh họa</h2>
<p>Giả sử bạn có 3 khoản (số liệu chỉ để minh họa, lãi tính trên dư nợ còn lại):</p>
<ul class="gnotes">
<li><b>Khoản A</b> – trả góp còn 4 triệu, lãi 1,2%/tháng: tiền lãi khoảng 48.000đ/tháng.</li>
<li><b>Khoản B</b> – dư nợ thẻ tín dụng 10 triệu, lãi 2,5%/tháng: tiền lãi khoảng 250.000đ/tháng.</li>
<li><b>Khoản C</b> – vay tiêu dùng 25 triệu, lãi 1,8%/tháng: tiền lãi khoảng 450.000đ/tháng.</li>
</ul>
<p>Sau khi trả đủ tối thiểu cả 3, bạn dư 1 triệu. Dồn 1 triệu đó vào <b>B</b> giúp bớt khoảng <b>25.000đ lãi mỗi tháng</b> về sau; dồn vào <b>A</b> chỉ bớt khoảng 12.000đ. Theo cách “lãi cao trước”, bạn trả B. Theo cách “nhỏ trước”, bạn trả A để đóng nó sau 4 tháng. Khoản C có tiền lãi mỗi tháng lớn nhất, nhưng đó là vì dư nợ lớn — <b>hãy so lãi suất, không so số tiền lãi</b>.</p>
<p class="gnote">Lưu ý quan trọng: với khoản vay <b>tính lãi trên dư nợ gốc ban đầu</b> hoặc trả góp cố định, trả thêm một phần thường <b>không làm giảm lãi</b> các kỳ sau; chỉ tất toán toàn bộ mới tiết kiệm, và có thể mất phí trả trước hạn. Ví dụ VPBank vay tín chấp công bố phí tất toán trước hạn 5% số tiền trả trước trong 12 tháng đầu, 3% từ tháng 13 – 24 và 1% sau 24 tháng. Xem kỹ <a href="/tai-chinh-ca-nhan/tra-no-truoc-han/">trả nợ trước hạn có lợi không</a> trước khi quyết.</p>

<h2>Những trường hợp nên ưu tiên khác</h2>
<ul class="gnotes">
<li><b>Khoản đang hoặc sắp quá hạn</b>: luôn xử lý trước tiên, bất kể lãi suất.</li>
<li><b>Thẻ tín dụng</b>: nếu đã lỡ không trả hết dư nợ, phần lãi thường cao — nên đưa lên đầu danh sách. Nếu trả đủ trước ngày đến hạn, bạn có thể được miễn lãi, xem <a href="/tai-chinh-ca-nhan/the-tin-dung-mien-lai/">thời gian miễn lãi thẻ tín dụng</a>.</li>
<li><b>Khoản vay có tài sản đảm bảo</b> (xe, nhà): chậm trả có thể ảnh hưởng tới tài sản, nên không được để trễ.</li>
</ul>

<h2>Gộp nợ bằng một khoản lãi thấp hơn: khi nào hợp lý?</h2>
<p>Một số người vay một khoản ngân hàng/công ty tài chính có lãi thấp hơn để trả hết các khoản đắt, chỉ còn một lịch trả mỗi tháng. Cách này <b>chỉ có lợi khi tổng số tiền phải trả</b> (gốc + lãi + phí, kể cả phí tất toán các khoản cũ) <b>thấp hơn</b> giữ nguyên như cũ, và bạn <b>không vay thêm</b> sau khi đã trả xong các khoản cũ. Khoản vay mới cũng phải được xét duyệt; nếu đã có nợ quá hạn thì thường khó được duyệt — tham khảo <a href="/vay-ngan-hang/">vay ngân hàng</a> và <a href="/vay-tin-chap/">vay tín chấp</a>.</p>
<p>Một vài lựa chọn ngân hàng, công ty tài chính để so sánh (luôn đọc lãi suất, phí và lịch trả nợ trước khi ký):</p>
{LIST:vpbank,maxvib,fecredit,tnex}
<p>Điều <b>không nên</b> làm: vay app mới để trả app cũ khi thu nhập không đổi. Nợ sẽ phình ra vì mỗi khoản mới lại thêm lãi và phí. Và tuyệt đối <b>không chuyển bất kỳ khoản phí nào trước khi nhận tiền</b> — đó là dấu hiệu lừa đảo, xem <a href="/tai-chinh-ca-nhan/dau-hieu-app-vay-lua-dao/">7 dấu hiệu app vay lừa đảo</a>.</p>

<h2>Khi không đủ tiền trả tối thiểu</h2>
<p>Nếu cộng số tối thiểu đã vượt khả năng trả, đừng tắt máy. Hãy <b>chủ động liên hệ tổng đài chính thức</b> của bên cho vay trước ngày đến hạn để hỏi phương án (giãn thời gian, gia hạn nếu có — xem <a href="/tai-chinh-ca-nhan/gia-han-khoan-vay-online/">gia hạn khoản vay online</a>). Cắt chi tiêu không cần thiết và tạm dừng vay thêm. Nếu bị đòi nợ sai cách, tham khảo <a href="/tai-chinh-ca-nhan/quyen-cua-nguoi-vay-khi-bi-doi-no/">quyền của người vay</a>.</p>
<p>Vay là phải trả. Cách tốt nhất để không phải đau đầu chọn khoản nào trả trước là chỉ vay khi đã tính rõ tổng số tiền phải trả và chắc chắn có nguồn trả.</p>`,
faq:[["Có nhiều khoản vay nên trả khoản nào trước?","Trước hết trả đủ tối thiểu tất cả các khoản để không khoản nào quá hạn. Tiền dư dồn vào khoản có lãi suất quy ra năm cao nhất, hoặc khoản nhỏ nhất nếu bạn muốn nhanh đóng bớt một khoản."],["Trả thêm một phần có giảm lãi không?","Với khoản tính lãi trên dư nợ giảm dần thì thường có. Với khoản tính lãi trên gốc ban đầu hoặc trả góp cố định, trả thêm một phần thường không giảm lãi, và tất toán sớm có thể mất phí. Hãy xem hợp đồng."],["Có nên vay app mới để trả app cũ?","Không nên nếu thu nhập không đổi, vì mỗi khoản mới lại cộng thêm lãi và phí, nợ dễ phình ra. Chỉ cân nhắc gộp nợ khi khoản mới có tổng chi phí thấp hơn rõ ràng."]]},
{slug:"lap-ngan-sach-luong-7-10-trieu",date:"2026-12-19",title:"Lập ngân sách khi lương 7 – 10 triệu: cách chia tiền cho đủ",desc:"Lương 7 – 10 triệu chia thế nào cho đủ tiêu, vẫn để dành và không phải vay? Gợi ý tỷ lệ chia, bảng mẫu theo mức lương, các bước lập ngân sách và quỹ dự phòng.",
h1:"Lương 7 – 10 triệu: lập ngân sách thế nào để đủ tiêu và không phải vay?",
lead:"Với lương 7 – 10 triệu, cách dễ áp dụng là <b>chia ngay khi nhận lương thành 3 phần: khoảng 65% cho chi tiêu thiết yếu, 15% cho chi tiêu linh hoạt và 20% cho tiết kiệm hoặc trả nợ</b>. Tỷ lệ chỉ là điểm xuất phát — quan trọng nhất là ghi lại chi tiêu thật trong 1 tháng, rồi điều chỉnh để <b>cuối tháng không phải vay</b>.",
body:`<h2>Vì sao lương 7 – 10 triệu càng cần ngân sách?</h2>
<p>Ở mức thu nhập này, chỉ một khoản phát sinh như hỏng xe, đi viện hay đám cưới bạn bè là đủ làm hụt tiền cuối tháng. Không có kế hoạch, nhiều người chọn cách nhanh nhất là vay app hoặc quẹt thẻ — rồi tháng sau phải trả thêm lãi và phí, tiền càng hụt hơn. Một ngân sách đơn giản giúp bạn biết trước tiền đi đâu, giữ lại một khoản dự phòng và chỉ vay khi thật sự cần, có tính toán.</p>

<h2>Tỷ lệ chia gợi ý: 65 – 15 – 20</h2>
<p>Quy tắc 50/30/20 phổ biến trên mạng thường khó áp dụng khi lương dưới 10 triệu, vì riêng tiền nhà, ăn uống, đi lại đã chiếm quá nửa. Một cách chia thực tế hơn:</p>
<ul class="gnotes">
<li><b>65% – Thiết yếu</b>: tiền nhà/trọ, điện nước, ăn uống, đi lại, điện thoại – internet, thuốc men.</li>
<li><b>15% – Linh hoạt</b>: cà phê, mua sắm, giải trí, quà cáp, hiếu hỉ.</li>
<li><b>20% – Tiết kiệm hoặc trả nợ</b>: quỹ dự phòng, trả bớt nợ (nếu đang có), mục tiêu riêng.</li>
</ul>
<p>Áp vào 3 mức lương, số tiền mỗi phần như sau:</p>
<div class="gtable"><table>
<thead><tr><th>Lương/tháng</th><th>Thiết yếu (65%)</th><th>Linh hoạt (15%)</th><th>Tiết kiệm / trả nợ (20%)</th></tr></thead>
<tbody>
<tr><td>7 triệu</td><td>4.550.000đ</td><td>1.050.000đ</td><td>1.400.000đ</td></tr>
<tr><td>8,5 triệu</td><td>5.525.000đ</td><td>1.275.000đ</td><td>1.700.000đ</td></tr>
<tr><td>10 triệu</td><td>6.500.000đ</td><td>1.500.000đ</td><td>2.000.000đ</td></tr>
</tbody></table></div>
<p class="gnote">Nếu bạn ở cùng gia đình, không mất tiền trọ, hãy đẩy phần tiết kiệm lên 25 – 30%. Nếu sống ở thành phố lớn và tiền trọ cao, phần thiết yếu có thể lên 70% — khi đó hãy giảm phần linh hoạt, đừng cắt hết phần tiết kiệm.</p>

<h2>Ví dụ: lương 8 triệu, ở trọ</h2>
<p>Số liệu chỉ để minh họa, bạn thay bằng chi phí thật của mình:</p>
<ul class="gnotes">
<li>Tiền trọ: 2.000.000đ; điện nước: 400.000đ.</li>
<li>Ăn uống: khoảng 80.000đ/ngày × 30 ngày = 2.400.000đ.</li>
<li>Xăng xe, điện thoại: 600.000đ.</li>
</ul>
<p>Tổng thiết yếu là <b>5.400.000đ (67,5%)</b>. Còn lại 2,6 triệu: để <b>1.200.000đ (15%)</b> cho tiết kiệm/trả nợ và <b>1.400.000đ (17,5%)</b> cho chi tiêu linh hoạt. Không đúng 65 – 15 – 20 nhưng vẫn có tiền dư mỗi tháng — đó mới là mục tiêu.</p>

<h2>5 bước lập ngân sách trong 30 phút</h2>
<ol class="timeline">
<li><span class="n">1</span><h3 style="font-size:1rem">Ghi lại chi tiêu thật 1 tháng</h3><p>Xem lại lịch sử chuyển khoản, ví điện tử, sổ ghi chép. Gom thành vài nhóm: nhà, ăn, đi lại, mua sắm, nợ, khác. Nhiều người bất ngờ vì các khoản nhỏ như đồ uống, phí giao hàng cộng lại khá lớn.</p></li>
<li><span class="n">2</span><h3 style="font-size:1rem">Liệt kê khoản cố định và khoản nợ</h3><p>Tiền trọ, học phí, kỳ trả góp, tiền trả các khoản vay. Ghi rõ ngày đến hạn để không bị trễ — trễ hạn có thể bị phạt và ảnh hưởng lịch sử tín dụng.</p></li>
<li><span class="n">3</span><h3 style="font-size:1rem">Chia tiền ngay khi nhận lương</h3><p>Chuyển phần tiết kiệm sang một tài khoản riêng ngay ngày nhận lương (“trả cho mình trước”), không đợi cuối tháng còn bao nhiêu mới để dành.</p></li>
<li><span class="n">4</span><h3 style="font-size:1rem">Đặt hạn mức cho chi tiêu linh hoạt</h3><p>Ví dụ 1,2 triệu/tháng ≈ 300.000đ/tuần. Hết hạn mức tuần thì dừng, không “mượn” tiền tuần sau.</p></li>
<li><span class="n">5</span><h3 style="font-size:1rem">Xem lại mỗi cuối tháng</h3><p>So kế hoạch với thực tế, điều chỉnh tỷ lệ cho tháng sau. Ngân sách tốt là ngân sách bạn duy trì được, không phải con số đẹp nhất.</p></li>
</ol>

<h2>Quỹ dự phòng: tấm đệm để khỏi phải vay gấp</h2>
<p>Quỹ dự phòng là khoản để riêng cho việc bất ngờ, không dùng để mua sắm. Mục tiêu thường được khuyên là <b>3 – 6 tháng chi tiêu thiết yếu</b>. Với ví dụ trên (5,4 triệu/tháng), 3 tháng là <b>16,2 triệu</b> — nghe có vẻ xa, nên hãy chia mốc: trước tiên đủ <b>1 tháng chi thiết yếu</b>, sau đó mới tới 3 tháng. Để quỹ ở tài khoản tách biệt, rút được khi cần, đừng để chung với tài khoản tiêu hằng ngày.</p>

<h2>Đang có nợ thì chia thế nào?</h2>
<p>Nếu đang trả góp hoặc có khoản vay, phần 20% nên ưu tiên trả nợ, nhưng vẫn cố giữ một khoản nhỏ cho dự phòng để không phải vay tiếp khi có việc gấp. Một kinh nghiệm chung là <b>tổng tiền trả nợ mỗi tháng nên ở mức bạn trả thoải mái, thường không quá khoảng 30% thu nhập</b>; vượt mức này thì gần như không còn chỗ cho chi phí phát sinh. Khi có nhiều khoản, xem <a href="/tai-chinh-ca-nhan/nhieu-khoan-vay-tra-khoan-nao-truoc/">trả khoản nào trước</a>; nếu dùng thẻ tín dụng, hãy trả đủ dư nợ trước hạn để được <a href="/tai-chinh-ca-nhan/the-tin-dung-mien-lai/">miễn lãi</a>.</p>

<h2>Khi buộc phải vay: vay sao cho không vỡ ngân sách</h2>
<p>Đôi khi quỹ dự phòng chưa đủ mà việc lại gấp. Trước khi vay, hãy đặt khoản trả mỗi kỳ vào ngân sách tháng tới và hỏi: <b>trả xong kỳ này, mình còn đủ tiền thiết yếu không?</b> Nếu không, hãy vay ít hơn hoặc chọn kỳ hạn phù hợp. Luôn xem <b>tổng số tiền phải trả</b> (gốc + lãi + phí), đọc <a href="/tai-chinh-ca-nhan/apr-la-gi/">lãi suất quy ra năm (APR)</a> và <a href="/tai-chinh-ca-nhan/checklist-truoc-khi-ky-hop-dong-vay/">checklist trước khi ký hợp đồng</a>. Không bao giờ chuyển phí trước khi nhận tiền.</p>
<p>Nếu cần so sánh, có thể tham khảo một số ngân hàng, công ty tài chính (kết quả duyệt và hạn mức tùy hồ sơ của bạn):</p>
{LIST:vpbank,tnex,maxvib,fecredit}
<p>Xem thêm các trang chủ đề <a href="/vay-tin-chap/">vay tín chấp</a>, <a href="/vay-ngan-hang/">vay ngân hàng</a> và <a href="/tai-chinh-ca-nhan/">tài chính cá nhân</a>. Vay là phải trả — ngân sách tốt nhất là ngân sách giúp bạn ít phải vay nhất.</p>`,
faq:[["Lương 7 triệu nên tiết kiệm bao nhiêu?","Gợi ý khoảng 20%, tức 1,4 triệu/tháng. Nếu tiền trọ cao, có thể bắt đầu từ 10% (700.000đ) rồi tăng dần; quan trọng là để dành đều đặn ngay khi nhận lương."],["Quy tắc 50/30/20 có hợp với lương dưới 10 triệu không?","Thường khó, vì chi thiết yếu đã vượt 50%. Cách chia 65/15/20 hoặc 70/10/20 thực tế hơn, miễn là vẫn giữ được phần tiết kiệm hoặc trả nợ."],["Nên có quỹ dự phòng trước hay trả nợ trước?","Nên có một quỹ nhỏ (ví dụ vài trăm nghìn đến 1 tháng chi thiết yếu) song song với việc trả nợ, để có việc gấp không phải vay thêm. Luôn trả đủ kỳ tối thiểu để không quá hạn."]]},
{"slug":"so-sanh-money-veo-vay-xanh","date":"2026-12-20","title":"So sánh Money Veo và Vay Xanh: hạn mức, lãi suất, điều kiện","desc":"So sánh Money Veo và Vay Xanh: Money Veo cho vay trực tiếp 500k – 30 triệu, lãi 18,25%/năm; Vay Xanh kết nối khoản vay 500k – 15 triệu, khoản đầu 0% nếu trả sớm","h1":"Money Veo hay Vay Xanh? So sánh chi tiết để chọn đúng nơi vay","lead":"<b>Money Veo là công ty cho vay trực tiếp</b> (hạn mức 500.000đ – 30 triệu, lãi 18,25%/năm, tuổi từ 20), còn <b>Vay Xanh là đơn vị kết nối</b> (500.000đ – 15 triệu, khoản đầu 0% lãi và phí nếu tất toán trong 7 ngày, cần thu nhập từ 4 triệu/tháng). Nếu cần số tiền lớn hơn hoặc muốn làm việc thẳng với bên cho vay, Money Veo hợp hơn; nếu chỉ cần ít tiền và chắc chắn trả được trong 7 ngày, ưu đãi khoản đầu của Vay Xanh đáng cân nhắc.","body":"<h2>Bảng so sánh nhanh</h2>\n<div class=\"gtable\"><table><thead><tr><th></th><th><a href=\"/money-veo/\">Money Veo</a></th><th><a href=\"/vay-xanh/\">Vay Xanh</a></th></tr></thead><tbody>\n<tr><td>Mô hình</td><td>Cho vay trực tiếp (Công ty TNHH Moneyveo Vietnam, TP.HCM)</td><td>Đơn vị tư vấn, kết nối; khoản vay do công ty tài chính/tổ chức được phép cho vay duyệt</td></tr>\n<tr><td>Hạn mức</td><td>500.000đ – 30.000.000đ</td><td>500.000đ – 15.000.000đ</td></tr>\n<tr><td>Kỳ hạn</td><td>62 – 180 ngày</td><td>91 – 120 ngày</td></tr>\n<tr><td>Lãi suất công bố</td><td>18,25%/năm (≈0,05%/ngày), áp dụng chung</td><td>12% – 18,25%/năm</td></tr>\n<tr><td>Ưu đãi khách mới</td><td>Không ghi ưu đãi riêng</td><td>Khoản đầu 0% lãi và phí nếu tất toán trong 7 ngày</td></tr>\n<tr><td>Tuổi</td><td>20 – 80</td><td>22 – 65</td></tr>\n<tr><td>Thu nhập</td><td>Không ghi mức tối thiểu</td><td>Từ 4 triệu đồng/tháng</td></tr>\n<tr><td>Người tham chiếu</td><td>Không ghi yêu cầu</td><td>1 người thân và 1 đồng nghiệp</td></tr>\n<tr><td>Nhận tiền</td><td>Tài khoản ngân hàng</td><td>Thẻ ATM hoặc ví MoMo</td></tr>\n<tr><td>Xét duyệt</td><td>Tự động, 24/7</td><td>Khoảng 15 phút; tiền về trong 15 phút – 24 giờ nếu được duyệt</td></tr>\n</tbody></table></div>\n<p class=\"gnote\">Số liệu tóm tắt từ trang chính thức moneyveo.vn và vayxanh.com (11/2026). Điều kiện có thể thay đổi, hãy xem lại trên trang đăng ký trước khi vay.</p>\n{LIST:moneyveo,1178}\n<h2>Khác biệt lớn nhất: cho vay trực tiếp hay kết nối</h2>\n<p>Với <a href=\"/money-veo/\">Money Veo</a>, bạn ký hợp đồng thẳng với Công ty TNHH Moneyveo Vietnam: đăng ký, duyệt, giải ngân, gia hạn và trả nợ đều trong tài khoản Money Veo. Lãi suất 18,25%/năm được công bố là mức áp dụng chung, nên bạn dễ biết trước mình phải trả bao nhiêu.</p>\n<p>Với <a href=\"/vay-xanh/\">Vay Xanh</a>, hồ sơ của bạn được chuyển đến đơn vị cho vay để duyệt. Vì vậy lãi suất là một khoảng (12% – 18,25%/năm) và điều kiện cuối cùng do bên cho vay quyết định. Ưu điểm là có thêm cơ hội được xem xét, kể cả khi lịch sử tín dụng chưa tốt (dù thời gian duyệt có thể lâu hơn, hạn mức thấp hơn). Nhược điểm là bạn cần đọc kỹ hợp đồng để biết chính xác <b>ai là bên cho vay</b> của mình.</p>\n<h2>So sánh chi phí bằng ví dụ</h2>\n<p>Dưới đây là ví dụ do chính hai bên công bố, cùng số tiền 2 triệu:</p>\n<div class=\"gtable\"><table><thead><tr><th>Trường hợp</th><th>Kỳ hạn</th><th>Tổng phải trả</th></tr></thead><tbody>\n<tr><td>Money Veo, vay 2.000.000đ</td><td>100 ngày</td><td>2.100.000đ (lãi 100.000đ)</td></tr>\n<tr><td>Vay Xanh, khoản đầu 500.000đ, trả đủ trong 7 ngày</td><td>91 ngày</td><td>500.000đ (0đ lãi và phí)</td></tr>\n<tr><td>Vay Xanh, khoản vay lại 2.000.000đ</td><td>91 ngày</td><td>2.365.000đ</td></tr>\n</tbody></table></div>\n<p>Cách hiểu: lãi của Money Veo tính theo ngày, khoảng 0,05%/ngày, nên 2 triệu × 0,05% × 100 ngày = 100.000đ; trả sớm thì tiền lãi ít hơn. Ở Vay Xanh, khoản vay lại 2 triệu kỳ 91 ngày phải trả thêm 365.000đ theo ví dụ của họ; nếu tất toán đủ trong 2 ngày đầu sau giải ngân thì không mất phí dịch vụ.</p>\n<p class=\"gnote\">Hai ví dụ có kỳ hạn khác nhau nên không so trực tiếp từng đồng được. Cách chắc chắn nhất là nhìn <b>tổng số tiền phải trả</b> hiện trên màn hình trước khi bấm xác nhận. Xem thêm cách đọc lãi suất năm trong bài <a href=\"/tai-chinh-ca-nhan/apr-la-gi/\">APR là gì</a>.</p>\n<h2>Ưu đãi 0% của Vay Xanh: dùng sao cho đúng</h2>\n<ul class=\"gnotes\">\n<li>Chỉ áp dụng cho <b>khoản vay đầu tiên</b> và khi bạn <b>tất toán đủ trong 7 ngày</b>. Quá 7 ngày là phát sinh lãi và phí theo hợp đồng.</li>\n<li>Phù hợp khi bạn thiếu một khoản nhỏ trong vài ngày và đã chắc nguồn tiền trả (ví dụ sắp nhận lương).</li>\n<li>Đừng vay số tiền lớn hơn mức trả được trong 7 ngày chỉ vì \"0%\".</li>\n</ul>\n<h2>Nên chọn bên nào?</h2>\n<ol class=\"timeline\">\n<li><span class=\"n\">1</span><h3 style=\"font-size:1rem\">Cần trên 15 triệu</h3><p>Chỉ Money Veo có hạn mức đến 30 triệu. Lưu ý khoản đầu thường thấp hơn mức tối đa; xem thêm <a href=\"/vay-20-trieu/\">vay 20 triệu</a>.</p></li>\n<li><span class=\"n\">2</span><h3 style=\"font-size:1rem\">Cần ít tiền, trả được trong 7 ngày</h3><p>Ưu đãi khoản đầu của Vay Xanh giúp không mất lãi và phí nếu trả đúng hạn ưu đãi.</p></li>\n<li><span class=\"n\">3</span><h3 style=\"font-size:1rem\">Muốn nhận tiền qua MoMo</h3><p>Vay Xanh cho chọn ví MoMo; Money Veo giải ngân về tài khoản ngân hàng. Đọc thêm <a href=\"/tai-chinh-ca-nhan/vay-tien-ve-vi-momo-atm/\">nhận tiền vay qua MoMo hay ATM</a>.</p></li>\n<li><span class=\"n\">4</span><h3 style=\"font-size:1rem\">Dưới 22 tuổi, chưa có thu nhập ổn định từ 4 triệu</h3><p>Money Veo nhận từ 20 tuổi và không ghi mức thu nhập tối thiểu; Vay Xanh yêu cầu từ 22 tuổi và thu nhập từ 4 triệu/tháng.</p></li>\n<li><span class=\"n\">5</span><h3 style=\"font-size:1rem\">Không muốn cung cấp người tham chiếu</h3><p>Vay Xanh cần số của 1 người thân và 1 đồng nghiệp (nên báo trước cho họ, xem <a href=\"/tai-chinh-ca-nhan/nguoi-tham-chieu-khi-vay/\">người tham chiếu khi vay</a>); Money Veo không ghi yêu cầu này.</p></li>\n</ol>\n<h2>Có nên đăng ký cả hai?</h2>\n<p>Có thể, vì hai bên khác công ty và khác mô hình. Nhưng chỉ nên <b>nhận một khoản vay bạn thật sự cần</b>. Vay chồng nhiều nơi dễ khiến lịch trả nợ dồn dập và có nguy cơ quá hạn, ảnh hưởng lịch sử tín dụng. Nếu muốn so thêm, xem <a href=\"/tai-chinh-ca-nhan/so-sanh-moneycat-vayvnd/\">MoneyCat hay VayVnd</a> hoặc các bài ở mục <a href=\"/tai-chinh-ca-nhan/\">tài chính cá nhân</a>.</p>\n<h2>Lưu ý chung trước khi vay</h2>\n<ul class=\"gnotes\">\n<li>Vay là phải trả. Chỉ vay số tiền bạn trả được đúng hạn, tính cả lãi và phí.</li>\n<li>Không bên nào đảm bảo chắc chắn duyệt; kết quả phụ thuộc hồ sơ và đánh giá của bên cho vay.</li>\n<li><b>Không chuyển bất kỳ khoản phí nào trước khi nhận tiền</b>, và chỉ trả nợ qua kênh chính thức ghi trong tài khoản/hợp đồng.</li>\n<li>Khai thông tin đúng sự thật; thông tin sai là lý do bị từ chối hay gặp nhất.</li>\n</ul>","faq":[["Money Veo và Vay Xanh bên nào lãi thấp hơn?","Money Veo công bố 18,25%/năm áp dụng chung; Vay Xanh công bố 12% – 18,25%/năm tùy bên cho vay, và khoản đầu 0% nếu tất toán trong 7 ngày. Hãy so tổng số tiền phải trả hiện trên màn hình trước khi xác nhận."],["Vay Xanh có trực tiếp cho vay không?","Không. Vay Xanh tự giới thiệu là đơn vị tư vấn và kết nối; khoản vay do công ty tài chính hoặc tổ chức được phép cho vay duyệt và giải ngân."],["Money Veo có cần cài app không?","Không. Money Veo đăng ký hoàn toàn trên web; mã OTP có thể đến chậm giờ cao điểm, bạn nên chờ và không thoát trang."]]}
];
