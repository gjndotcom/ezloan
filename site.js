/* Dùng cho các trang con: ghi sự kiện bấm Đăng ký lên GA4 và bộ đếm riêng (/api/click/) + thanh thông báo cookie (giống trang chủ) */
(function(){
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[data-offer]'); if(!a) return;
    try{ navigator.sendBeacon('/api/click/',new Blob([JSON.stringify({o:a.getAttribute('data-offer'),p:a.getAttribute('data-pos')})],{type:'text/plain'})); }catch(err){}
    if(window.gtag) gtag('event','dang_ky_click',{offer_name:a.getAttribute('data-name'),offer_id:a.getAttribute('data-offer'),vi_tri:a.getAttribute('data-pos'),transport_type:'beacon'});
  });
  if(localStorage.getItem('ck')) return;
  var b=document.createElement('div'); b.className='ckbar';
  b.innerHTML='<p>🍪 Website dùng cookie của Google Analytics để thống kê lượt truy cập ẩn danh, giúp cải thiện nội dung.</p><button class="ok">Đồng ý</button><button class="no">Từ chối</button>';
  b.onclick=function(e){ var ok=e.target.closest('.ok'), no=e.target.closest('.no'); if(!ok&&!no) return;
    localStorage.setItem('ck',ok?'yes':'no'); if(no&&window.gtag) gtag('consent','update',{analytics_storage:'denied'}); b.remove(); };
  document.body.appendChild(b);
})();
