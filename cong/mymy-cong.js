/* MyMy Cổng — trợ lý tự động của trang giữ chỗ bộ cổng (23/12/2026).
   Trả lời bằng câu SOẠN SẴN, không gọi AI, không gửi/lưu tin nhắn của khách. Nguồn câu chữ:
   tài liệu dự án cong-tu-dong/03-hoi-dap-khach.md và 02-kinh-doanh.md — đổi ở đó thì sửa ở đây.
   KHÔNG dùng mymy-widget.js: widget đó mang tên ALN và gọi máy chủ ALN.
   Trang cấp window.CONG_GIU_CHO = { mo(), datSoCanh(v) }; trang đọc window.CONG_MYMY.ghiChu()
   lúc khách bấm Giữ chỗ để gửi kèm loại cổng (người gọi lại không phải hỏi lại). */
(function (goc) {
  "use strict";
  var ZALO = "https://zalo.me/0385308262", SO = "0385 308 262";
  var CHUA_CHOT = "Mục này bên em chưa chốt nên em chưa dám hứa. Có thông tin chính thức, người bên em sẽ báo khi gọi lại cho anh/chị.";

  // Thứ tự quan trọng: câu cụ thể đứng trước câu chung
  var HOI_DAP = [
    { ma: "nguoi", nhan: "Gặp người thật", tu: ["gap nguoi", "nguoi that", "nhan vien", "so dien thoai", "goi cho", "hotline", "zalo", "lien he"],
      dap: "Dạ, anh/chị gọi hoặc nhắn Zalo " + SO + " để gặp người bên em ạ.", zalo: true },
    // Anh Nam 26/12/2026: nhà 2 cánh thì tư vấn bộ có bo; loại cơ bản cho 2 cánh = 2 bộ 1 cánh = 5.780.000 đ
    { ma: "hai_canh", nhan: "Nhà 2 cánh nên chọn bộ nào?", bo: "2", tu: ["co ban 2 canh", "co ban hai canh", "co ban cho 2 canh", "co ban cho hai canh", "2 canh co ban", "hai canh co ban", "2 bo co ban", "hai bo co ban", "2 canh nen", "hai canh nen", "chon bo nao", "mua bo nao", "lay bo nao"],
      dap: "Nhà chạy cả 2 cánh thì em khuyên lấy bộ 2 cánh, giá giữ chỗ 5.990.000 đ: về tới là cổng tự mở, bấm được bằng điện thoại, gặp vật cản thì dừng và lùi lại. Dùng loại cơ bản cho cả 2 cánh là 5.780.000 đ, chỉ rẻ hơn 210.000 đ, mà chỉ bấm remote và không tự dừng khi vướng người, xe. Thẻ tự mở và điện thoại cần có WiFi ở cổng ạ." },
    { ma: "co_ban", nhan: "Bộ cơ bản là gì?", bo: "cb", tiep: "hai_canh", tu: ["co ban", "gia re", "re nhat", "re hon", "loai re", "chi can remote", "khong co wifi", "khong can wifi"],
      dap: "Bộ cơ bản chạy 1 cánh, bấm remote để mở, đóng: có hộp điều khiển remote, xilanh, bản mã, 1 remote, ốc vít và tờ hướng dẫn. Giá 2.890.000 đ, chỗ cổng không cần WiFi. Bộ này không tự mở khi về và không bấm bằng điện thoại, cũng không tự dừng khi vướng người, xe: lúc cổng chạy phải đứng nhìn. Nhà có trẻ nhỏ nên chọn bộ 1 cánh. Sau này muốn đủ chức năng thì đổi hộp điều khiển, tính tiền riêng ạ." },
    { ma: "tron_bo", nhan: "Trong bộ có gì?", tu: ["trong bo", "bo gom", "gom gi", "gom nhung gi", "bao gom", "co nhung gi", "tron bo", "du bo", "phu kien", "xilanh", "xi lanh", "ban ma"],
      dap: "Bộ 1 cánh và bộ 2 cánh có: hộp điều khiển thông minh (có sẵn bộ nguồn), xilanh điện và bộ bản mã thép (bộ 1 cánh mỗi thứ 1, bộ 2 cánh mỗi thứ 2), 1 remote, 2 thẻ tự mở, điều khiển trên điện thoại cho 2 số, ốc vít và tờ hướng dẫn có mã QR. Chưa gồm mắt hồng ngoại, nút bấm gắn ở cổng (chọn thêm) và phí vận chuyển. Chỗ cổng cần có sẵn ổ điện ạ." },
    { ma: "bao_hanh", nhan: "Bảo hành", tu: ["bao hanh", "doi tra", "tra hang", "hoan tien", "hu thi", "bi hu"], dap: CHUA_CHOT },
    { ma: "lap_ho", nhan: "Có lắp giúp không?", tu: ["lap gium", "lap giup", "lap ho", "tho lap", "cong lap", "lap tan noi", "lap dat tan", "den lap", "toi lap"],
      dap: "Bộ này làm để nhà mình tự lắp. Dịch vụ lắp tận nơi thì bên em chưa chốt, nên em chưa dám hứa ạ." },
    { ma: "khi_nao", nhan: "Khi nào có hàng?", tu: ["khi nao", "bao gio", "co hang", "co san", "giao hang", "bao lau", "may ngay", "truoc tet", "sau tet"],
      dap: "Bộ cổng đang chạy thử, đạt an toàn mới giao nên chưa có ngày giao chính xác. Anh/chị giữ chỗ trước, có hàng bên em gọi theo thứ tự ạ." },
    { ma: "coc", nhan: "Có phải trả tiền trước?", tu: ["coc", "tra truoc", "chuyen khoan", "thanh toan", "tra tien", "mat phi", "lua dao"],
      dap: "Dạ không. Giữ chỗ hiện chưa thu tiền. Có hàng bên em gọi lại, lúc đó anh/chị mới quyết định mua hay không." },
    { ma: "cup_dien", nhan: "Cúp điện thì sao?", tu: ["cup dien", "mat dien", "het dien"], dap: "Cúp điện thì rút chốt ở đầu xilanh là mở cổng bằng tay như bình thường ạ." },
    { ma: "wifi", nhan: "Mất WiFi thì sao?", tu: ["wifi", "wi fi", "mang", "internet", "4g"], dap: "Mất WiFi thì remote vẫn dùng được. Thẻ tự mở và mở bằng điện thoại thì chỗ cổng cần có WiFi." },
    { ma: "hong_ngoai", nhan: "Có mắt hồng ngoại không?", tu: ["hong ngoai", "tu dong lai", "cam bien", "mat than"],
      dap: "Mắt hồng ngoại là món chọn thêm, giá bộ chưa gồm. Có mắt này thì còn người hoặc xe giữa cổng là cổng không đóng. Nhà có trẻ nhỏ hoặc muốn cổng tự đóng thì nên lắp. Giá món này bên em báo khi gọi lại. Anh/chị đã giữ chỗ từ trước, lúc trang ghi có sẵn mắt hồng ngoại, thì bên em vẫn kèm theo bộ ạ." },
    { ma: "an_toan", nhan: "An toàn cho trẻ nhỏ?", tu: ["an toan", "tre", "em be", "con nit", "kep", "vat can", "nguy hiem", "cho meo"],
      dap: "Cổng gần đóng thì chạy chậm. Gặp vật cản thì dừng và lùi lại. Riêng bộ cơ bản không có hai phần này, nên nhà có trẻ nhỏ đừng chọn bộ cơ bản. Nhà có trẻ nhỏ nên chọn thêm mắt hồng ngoại: còn người hoặc xe giữa cổng thì không đóng (giá bộ chưa gồm món này). Bộ này đang chạy thử, đạt mới giao. Khi cổng chạy vẫn nên trông trẻ nhỏ ạ." },
    { ma: "tu_lap", nhan: "Tự lắp được không?", tu: ["tu lap", "cach lap", "lap dat", "lap duoc", "lap sao", "kho lap", "khoan", "han"],
      dap: "Được ạ: khoan, bắt bản mã vào cột, bắt ốc, không cần hàn. Sau đó quét mã QR trên hộp để cài bằng điện thoại. Hướng dẫn lắp có hình bên em đang làm." },
    { ma: "tu_mo", nhan: "Về tới là tự mở?", tu: ["tu mo", "moc khoa", "the tu", "the mo", "may the", "them the", "mat the", "bluetooth", "ve toi", "khong can bam"],
      dap: "Dạ được: để thẻ nhỏ trên xe hoặc móc vào chùm chìa khoá, đi rồi về gần cổng là cổng tự mở. Bộ 1 cánh và bộ 2 cánh có sẵn 2 thẻ (bộ cơ bản thì không), cần thêm thì mua thêm, mất thẻ thì xoá ngay trên điện thoại. Tự mở bằng chính điện thoại, khỏi mang thẻ, là gói nâng cấp, sắp có ạ." },
    { ma: "dieu_khien", nhan: "Mở bằng gì?", tu: ["dien thoai", "remote", "rmote", "nut bam", "app", "ung dung", "dieu khien"],
      dap: "Mở bằng điện thoại, remote (bộ kèm 1 cái) hoặc nút bấm gắn ở cổng (chọn thêm) ạ. Điện thoại chỉ cần mở trang web rồi đăng nhập bằng số điện thoại, không cần email." },
    { ma: "nha", nhan: "Mấy người dùng được?", tu: ["may nguoi", "may so", "nang goi", "them so", "ca nha", "nguoi nha", "gia dinh", "dung chung"],
      dap: "Bộ 1 cánh và bộ 2 cánh có 2 thẻ tự mở, 1 remote và dùng được cho 2 số điện thoại bấm mở. Bộ cơ bản chỉ có 1 remote. Chủ nhà tự thêm, xoá ngay trên điện thoại. Nhà đông người thì mua thêm thẻ hoặc thêm số; giá món thêm bên em báo khi gọi lại ạ." },
    { ma: "camera", nhan: "Camera, chuông cửa", tu: ["camera", "chuong"], dap: "Bộ này không có camera, và hiện chưa nối được với chuông cửa có hình ạ." },
    { ma: "gia", nhan: "Giá bao nhiêu?", tiep: "hai_canh", tu: ["gia", "bao nhieu", "tien", "nhieu tien", "phi", "ship", "van chuyen"],
      dap: "Giá giữ chỗ: bộ 1 cánh 3.490.000 đ (giá bán 4.490.000 đ), bộ 2 cánh 5.990.000 đ (giá bán 6.990.000 đ), bộ cơ bản 1 cánh chỉ bấm remote một giá 2.890.000 đ. Đã gồm thuế, chưa gồm mắt hồng ngoại (món chọn thêm) và phí vận chuyển. Giữ chỗ chưa thu tiền ạ." },
    { ma: "lap_khong", nhan: "Cổng nhà tôi lắp được không?", tu: ["cong lua", "cong truot", "cong keo", "cong cuon", "cua cuon", "cong xep", "cong nha", "cot", "tru", "canh"], xem: true }
  ];
  var CAU_HOI = [
    { ma: "loai", hoi: "Cổng nhà mình là loại nào ạ?", chon: [["xoay", "Cổng xoay (mở như cánh cửa)"], ["lua", "Cổng lùa / trượt"], ["cuon", "Cửa cuốn, cổng xếp"]] },
    { ma: "huong", hoi: "Cánh cổng mở về phía nào ạ?", chon: [["trong", "Vào trong sân"], ["ngoai", "Ra ngoài đường"]] },
    { ma: "canh", hoi: "Anh/chị muốn chạy tự động mấy cánh?", chon: [["1", "1 cánh"], ["2", "2 cánh"]] },
    { ma: "cot", hoi: "Trụ cổng cỡ bao nhiêu ạ?", chon: [["du", "Từ 45 × 45 cm trở lên"], ["nho", "Nhỏ hơn"], ["chua_ro", "Chưa đo"]] },
    { ma: "wifi", hoi: "Chỗ cổng có bắt được WiFi không ạ?", chon: [["co", "Có"], ["khong", "Không"], ["chua_ro", "Chưa rõ"]] }
  ];
  function chuan(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9]+/g, " ").trim();
  }
  // Khách gõ tự do: chỉ khớp trọn từ ("han" không khớp "nhanh"); không khớp thì trả null, KHÔNG đoán
  function timCau(v) {
    var c = " " + chuan(v) + " ";
    for (var i = 0; i < HOI_DAP.length; i++)
      for (var j = 0; j < HOI_DAP[i].tu.length; j++) if (c.indexOf(" " + HOI_DAP[i].tu[j] + " ") >= 0) return HOI_DAP[i];
    return null;
  }
  function coSdt(v) { return /(?:\+?84|0)[35789]\d{8}(?!\d)/.test(String(v || "").replace(/[\s.\-]/g, "")); }
  // Kết luận sớm khi gặp loại chưa làm được; null = hỏi tiếp
  function ketLuan(tl) {
    if (tl.loai === "lua" || tl.loai === "cuon") return { duoc: false, cau: "Dạ, bộ này chỉ dùng cho cổng xoay, chưa dùng được cho loại cổng nhà mình. Em nói trước để anh/chị khỏi mất công ạ." };
    if (tl.huong === "ngoai") return { duoc: false, cau: "Dạ, cổng mở ra ngoài đường thì bên em chưa có cách lắp. Anh/chị gửi ảnh cổng qua Zalo, người bên em xem lại giúp ạ." };
    if (!CAU_HOI.every(function (c) { return tl[c.ma]; })) return null;
    var cau = "";
    if (tl.cot === "du") cau = "Theo thông tin anh/chị chọn, cổng nhà mình hợp với bộ " + tl.canh + " cánh.";
    else if (tl.cot === "nho") cau = "Trụ nhỏ hơn 45 × 45 cm thì em chưa chắc bắt được bản mã. Anh/chị gửi ảnh cổng qua Zalo để người bên em xem trước ạ.";
    else cau = "Loại cổng nhà mình hợp với bộ " + tl.canh + " cánh, còn cỡ trụ thì cần đo lại (nên từ 45 × 45 cm).";
    if (tl.wifi !== "co") cau += " Chỗ cổng cần có WiFi thì thẻ tự mở và mở bằng điện thoại mới chạy; remote thì không cần.";
    if (tl.wifi === "khong" && tl.canh === "1") cau += " Không kéo được WiFi ra cổng thì còn bộ cơ bản chỉ bấm remote, giá 2.890.000 đ, nhưng bộ đó không tự dừng khi gặp vật cản.";
    if (tl.wifi === "khong" && tl.canh === "2") cau += " Chạy 2 cánh thì vẫn nên lấy bộ này hơn loại cơ bản: gặp vật cản thì tự dừng, sau này kéo WiFi ra cổng là dùng được điện thoại.";
    return { duoc: true, chacChan: tl.cot === "du", cau: cau + " Khi gọi lại, bên em sẽ xem kỹ ảnh cổng trước khi giao." };
  }
  function ghiChu(tl) {
    var p = CAU_HOI.filter(function (c) { return tl[c.ma]; }).map(function (c) {
      var o = c.chon.filter(function (x) { return x[0] === tl[c.ma]; })[0];
      return { loai: "Loại", huong: "Mở", canh: "Tự động", cot: "Trụ", wifi: "WiFi" }[c.ma] + ": " + o[1];
    });
    return p.length ? ("MyMy hỏi — " + p.join("; ")).slice(0, 300) : "";
  }
  var loi = { HOI_DAP: HOI_DAP, CAU_HOI: CAU_HOI, timCau: timCau, coSdt: coSdt, ketLuan: ketLuan, ghiChu: ghiChu };
  if (typeof module !== "undefined" && module.exports) { module.exports = loi; return; }

  // ---------- Giao diện ----------
  var d = goc.document, traLoi = {}, daMo = false, khung, o, chon, nut, inp;
  goc.CONG_MYMY = { ghiChu: function () { return ghiChu(traLoi); }, mo: mo };
  function ga(buoc) { if (goc.gtag && !goc.ALN_INTERNAL) goc.gtag("event", "aln_cong_mymy", { buoc: buoc }); }
  function el(t, c, chu) { var e = d.createElement(t); if (c) e.className = c; if (chu) e.textContent = chu; return e; }
  function noi(chu, khach) { var b = el("div", "mc-tin" + (khach ? " mc-khach" : ""), chu); o.appendChild(b); o.scrollTop = o.scrollHeight; }
  function nuts(ds) {
    chon.textContent = "";
    ds.forEach(function (x) {
      var b;
      if (x.link) { b = el("a", "mc-nut", x.nhan); b.href = x.link; b.target = "_blank"; b.rel = "noopener"; }
      else { b = el("button", "mc-nut" + (x.chinh ? " mc-chinh" : ""), x.nhan); b.type = "button"; b.onclick = x.lam; }
      chon.appendChild(b);
    });
    o.scrollTop = o.scrollHeight;
  }
  var nutZalo = { nhan: "Nhắn Zalo", link: ZALO };
  function nutGiu(bo) { return { nhan: "Giữ chỗ, chưa thu tiền", chinh: true, lam: function () { ga("giu_cho"); dong(); if (bo && goc.CONG_GIU_CHO) goc.CONG_GIU_CHO.datSoCanh(bo); goc.CONG_GIU_CHO && goc.CONG_GIU_CHO.mo(); } }; }
  function nutXem() { return { nhan: "Cổng nhà tôi lắp được không?", lam: batDauHoi }; }
  function nutHoi(ma) { var h = HOI_DAP.filter(function (x) { return x.ma === ma; })[0]; return { nhan: h.nhan, lam: function () { noi(h.nhan, true); dap(h); } }; }
  function menu() { nuts([nutXem(), nutHoi("gia"), nutHoi("co_ban"), nutHoi("tu_lap"), nutHoi("an_toan"), nutHoi("hong_ngoai"), nutHoi("khi_nao"), nutHoi("cup_dien"), nutHoi("nguoi")]); }
  function nutThem() { return { nhan: "Câu hỏi khác", lam: menu }; }
  function dap(h) {
    ga("hoi_" + h.ma);
    if (h.xem) return batDauHoi();
    noi(h.dap);
    nuts(h.zalo ? [nutZalo, nutThem()] : [nutGiu(h.bo)].concat(h.tiep ? [nutHoi(h.tiep)] : [], [nutXem(), nutThem()]));
  }
  function batDauHoi() { traLoi = {}; ga("bat_dau_hoi"); noi("Em hỏi vài câu ngắn để xem cổng nhà mình có lắp được không nhé."); hoiTiep(); }
  function hoiTiep() {
    var kl = ketLuan(traLoi);
    if (kl) {
      ga(kl.duoc ? "hop" : "khong_hop"); noi(kl.cau);
      if (kl.duoc && goc.CONG_GIU_CHO) goc.CONG_GIU_CHO.datSoCanh(traLoi.canh);
      return nuts(kl.duoc ? (kl.chacChan ? [nutGiu(), nutHoi("gia"), nutThem()] : [nutGiu(), nutZalo, nutThem()])
        : (traLoi.huong === "ngoai" ? [nutZalo, nutThem()] : [nutThem()]));
    }
    var c = CAU_HOI.filter(function (x) { return !traLoi[x.ma]; })[0];
    noi(c.hoi);
    nuts(c.chon.map(function (x) { return { nhan: x[1], lam: function () { traLoi[c.ma] = x[0]; noi(x[1], true); hoiTiep(); } }; }));
  }
  function guiChu(e) {
    e.preventDefault();
    var v = inp.value.trim(); if (!v) return;
    inp.value = ""; noi(v, true);
    if (coSdt(v)) { ga("go_sdt"); noi("Em không lưu số trong khung chat này. Anh/chị bấm nút dưới đây rồi điền số, bên em mới gọi lại được ạ."); return nuts([nutGiu(), nutZalo]); }
    var h = timCau(v);
    if (h) return dap(h);
    ga("khong_hieu");
    noi("Câu này em chưa trả lời chắc được. Anh/chị nhắn Zalo " + SO + " để người bên em trả lời ạ.");
    nuts([nutZalo, nutThem()]);
  }
  function mo() {
    khung.hidden = false; nut.hidden = true;
    if (!daMo) { daMo = true; ga("mo"); noi("Chào anh/chị, em là MyMy, trợ lý tự động. Em giúp xem cổng nhà mình có lắp được không và trả lời câu hỏi về bộ cổng ạ."); menu(); }
    dat();
  }
  function dong() { khung.hidden = true; nut.hidden = false; dat(); nut.focus({ preventScroll: true }); }
  // Đứng trên thanh "Giữ chỗ" và thanh cookie, không che nút của trang
  function dat() {
    var day = 0;
    [d.getElementById("dinh"), d.getElementById("alnCk")].forEach(function (t) {
      if (!t || (t.id === "dinh" && !t.classList.contains("hien"))) return;
      var h = t.offsetHeight; if (h && h < goc.innerHeight * .6) day = Math.max(day, h + (parseFloat(goc.getComputedStyle(t).bottom) || 0));
    });
    var form = d.getElementById("formCard"), r = form && !form.hidden && form.getBoundingClientRect();
    nut.style.visibility = r && r.top < goc.innerHeight && r.bottom > 0 ? "hidden" : ""; // đang điền form thì ẩn
    nut.style.bottom = khung.style.bottom = (day + 14) + "px";
    khung.style.maxHeight = Math.max(260, Math.min(560, goc.innerHeight - day - 28)) + "px";
  }
  function dung() {
    var st = el("style");
    st.textContent = ".mc-mo{position:fixed;right:14px;z-index:30;min-height:48px;border:0;border-radius:99px;padding:10px 18px;background:#1a2634;color:#fff;font:600 15px/1.3 'Be Vietnam Pro',system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer}" +
      ".mc{position:fixed;right:14px;z-index:31;width:min(370px,calc(100vw - 28px));display:flex;flex-direction:column;background:#fff;color:#1a2634;border:1px solid #c9d3de;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.25);overflow:hidden;font:16px/1.5 'Be Vietnam Pro',system-ui,sans-serif}" +
      ".mc-dau{display:flex;align-items:center;justify-content:space-between;background:#1a2634;color:#fff;padding:4px 4px 4px 14px;font-weight:600}.mc-dau button{width:44px;height:44px;border:0;background:none;color:#fff;font-size:24px;cursor:pointer}" +
      ".mc-than{flex:1;min-height:0;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px}.mc-tin{background:#eef2f6;border-radius:12px;padding:8px 12px;max-width:88%;align-self:flex-start;overflow-wrap:anywhere}.mc-khach{background:#98690a;color:#fff;align-self:flex-end}" +
      ".mc-chon{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 10px}.mc-nut{min-height:44px;display:inline-flex;align-items:center;border:1px solid #98690a;border-radius:99px;background:#fff;color:#7d5608;padding:6px 14px;font:600 14px/1.3 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer;text-decoration:none}.mc-chinh{background:#98690a;color:#fff}" +
      ".mc-go{display:flex;gap:6px;padding:8px 12px;border-top:1px solid #e1e7ee}.mc-go input{flex:1;min-width:0;min-height:44px;border:1px solid #c9d3de;border-radius:10px;padding:6px 10px;font:16px 'Be Vietnam Pro',system-ui,sans-serif;color:#1a2634;background:#fff}.mc-go button{min-height:44px;border:0;border-radius:10px;background:#1a2634;color:#fff;padding:0 14px;font:600 15px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer}" +
      ".mc :focus-visible,.mc-mo:focus-visible{outline:2px solid #b8860b;outline-offset:2px}";
    d.head.appendChild(st);
    nut = el("button", "mc-mo", "Hỏi MyMy"); nut.type = "button"; nut.onclick = function () { mo(); };
    khung = el("section", "mc"); khung.hidden = true; khung.setAttribute("aria-label", "Hỏi MyMy về bộ cổng");
    var dau = el("div", "mc-dau"), x = el("button", "", "×"); x.type = "button"; x.setAttribute("aria-label", "Đóng khung chat"); x.onclick = dong;
    dau.appendChild(el("span", "", "MyMy · trợ lý tự động")); dau.appendChild(x);
    o = el("div", "mc-than"); o.setAttribute("aria-live", "polite"); chon = el("div", "mc-chon");
    var go = el("form", "mc-go"), g = el("button", "", "Gửi"); g.type = "submit";
    inp = el("input"); inp.maxLength = 200; inp.placeholder = "Gõ câu hỏi…"; inp.setAttribute("aria-label", "Câu hỏi của anh/chị");
    go.appendChild(inp); go.appendChild(g); go.onsubmit = guiChu;
    [dau, o, chon, go].forEach(function (e) { khung.appendChild(e); });
    khung.addEventListener("keydown", function (e) { if (e.key === "Escape") dong(); });
    d.body.appendChild(nut); d.body.appendChild(khung);
    goc.addEventListener("scroll", dat, { passive: true }); goc.addEventListener("resize", dat); goc.setInterval(dat, 700); dat();
    var dinh = d.getElementById("dinh"); if (dinh && goc.MutationObserver) new goc.MutationObserver(dat).observe(dinh, { attributes: true, attributeFilter: ["class"] });
    // Link từ Fanpage: giu-cho.html?...#mymy mở sẵn khung chat
    if (goc.location.hash === "#mymy") mo();
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", dung); else dung();
})(typeof window !== "undefined" ? window : globalThis);
