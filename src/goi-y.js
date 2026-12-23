// Bộ đề xuất chữ: chạy ngay trong trình duyệt, không cần mạng, không cần AI trả phí.
// Thêm sản phẩm: chép một dòng trong SP rồi sửa. Cột: loại | mã | tên đầy đủ | CAS | công thức | ứng dụng (cách bằng ;) | tên gọi khác (cách bằng ;)
const SP = `
Hóa chất|MAA|Methacrylic Acid|79-41-4|C4H6O2|Nhựa và nhũ tương acrylic;Sơn, keo và chất phủ;Nhựa trao đổi ion|methacrylic acid;axit methacrylic
Hóa chất|DEG|Diethylene Glycol|111-46-6|C4H10O3|Nhựa polyester không no, PU;Chất hóa dẻo;Hút ẩm khí;Mực in, dệt nhuộm|diethylene glycol
Dung môi|NMP|N-Methyl-2-Pyrrolidone|872-50-4|C5H9NO|Tẩy sơn, vệ sinh điện tử;Hòa tan PVDF cho pin lithium;Sơn phủ, nhựa kỹ thuật;Chiết tách hóa dầu|methyl pyrrolidone;n methyl 2 pyrrolidone
Hóa chất|PG|Propylene Glycol|57-55-6|C3H8O2|Chất tải nhiệt, chống đông;Nhựa polyester;Sơn, mực in|propylene glycol
Dung môi|A100|Aromatic Solvent 100|64742-95-6||Sơn và chất phủ;Mực in;Tẩy rửa công nghiệp|solvent 100;solvesso 100;aromatic 100
Dung môi|A150|Aromatic Solvent 150|64742-94-5||Sơn, mực in, keo;Thuốc BVTV dạng EC;Tẩy rửa công nghiệp|solvent 150;solvesso 150;aromatic 150
Dung môi|A200|Aromatic Solvent 200|64742-94-5||Sơn nướng, bay hơi chậm;Mực in;Thuốc BVTV dạng EC;Dầu chống gỉ|solvent 200;solvesso 200;aromatic 200
Hóa chất|ESBO|Epoxidized Soybean Oil|8013-07-8||Hóa dẻo, ổn định nhiệt PVC;Màng, cáp, đế giày, gioăng;Mực in, sơn|epoxidized soybean oil;dau dau nanh epoxy hoa
Dung môi|DẦU HỎA|Kerosene|8008-20-6||Pha sơn;Dầu chống gỉ;Tẩy rửa dầu mỡ;Nhiên liệu đốt|kerosene;dau lua;ko
Dung môi|MC|Methylene Chloride|75-09-2|CH2Cl2|Tẩy sơn, tẩy dầu mỡ kim loại;Tạo xốp PU;Keo dán;Chiết xuất|methylene chloride;dichloromethane;dcm
Dung môi|D40|Dearomatized Solvent D40|64742-47-8||Sơn, bay hơi nhanh;Vệ sinh kim loại;Thuốc diệt côn trùng gia dụng|exxsol d40;solvent d40
Dung môi|D60|Dearomatized Solvent D60|64742-47-8||Sơn, mực in;Dầu cắt gọt;Tẩy rửa, đánh bóng|exxsol d60;solvent d60
Dung môi|D80|Dearomatized Solvent D80|64742-47-8||Dầu gia công kim loại;Mực in, đánh bóng;Chống gỉ;Nhựa và keo|exxsol d80;solvent d80
Dung môi|TOLUENE|Toluene|108-88-3|C7H8|Sơn và chất pha loãng;Keo dán;Mực in, cao su|toluen
Dung môi|XYLENE|Xylene (hỗn hợp đồng phân)|1330-20-7|C8H10|Sơn và chất phủ;Mực in;Cao su, keo dán;Thuốc BVTV|xylen
Dung môi|ACETONE|Acetone|67-64-1|C3H6O|Pha sơn, tẩy sơn;Vệ sinh khuôn, composite;Keo dán, nhựa|aceton;axeton
Dung môi|MEK|Methyl Ethyl Ketone|78-93-3|C4H8O|Mực in, sơn;Keo dán;Tẩy rửa bề mặt nhựa|methyl ethyl ketone;butanone
Dung môi|MIBK|Methyl Isobutyl Ketone|108-10-1|C6H12O|Sơn nitrocellulose, epoxy;Keo dán;Chiết tách kim loại|methyl isobutyl ketone
Dung môi|IPA|Isopropyl Alcohol|67-63-0|C3H8O|Vệ sinh linh kiện điện tử;Mực in, sơn;Tẩy rửa bề mặt|isopropyl alcohol;isopropanol;con ipa
Dung môi|METHANOL|Methyl Alcohol|67-56-1|CH4O|Nguyên liệu tổng hợp hóa chất;Pha sơn, tẩy rửa;Nhiên liệu công nghiệp|methyl alcohol;con cong nghiep
Dung môi|ETHANOL|Ethyl Alcohol|64-17-5|C2H6O|Mực in, sơn;Tẩy rửa bề mặt;Nguyên liệu công nghiệp|ethyl alcohol
Dung môi|BAC|n-Butyl Acetate|123-86-4|C6H12O2|Sơn gỗ, sơn ô tô;Mực in;Keo dán|butyl acetate;bac
Dung môi|EAC|Ethyl Acetate|141-78-6|C4H8O2|Mực in bao bì;Keo dán;Sơn và chất phủ|ethyl acetate;etyl axetat
Dung môi|PMA|Propylene Glycol Methyl Ether Acetate|108-65-6|C6H12O3|Sơn PU, sơn ô tô;Mực in;Vệ sinh điện tử|pgmea;pm acetate
Dung môi|BCS|Butyl Cellosolve|111-76-2|C6H14O2|Sơn nước, sơn dầu;Chất tẩy rửa;Mực in|butyl glycol;butyl cellosolve;2 butoxyethanol
Dung môi|CYC|Cyclohexanone|108-94-1|C6H10O|Mực in, sơn;Keo dán PVC;Thuốc BVTV|cyclohexanone;anone
Dung môi|DMF|N,N-Dimethylformamide|68-12-2|C3H7NO|Da nhân tạo PU;Sợi acrylic;Tổng hợp hóa chất|dimethylformamide
Hóa chất|DEF|N,N-Diethylformamide|617-84-5|C5H11NO|Dung môi phân cực;Tổng hợp hữu cơ;Nghiên cứu vật liệu|diethylformamide
Dung môi|DMAC|N,N-Dimethylacetamide|127-19-5|C4H9NO|Kéo sợi, màng nhựa;Nhựa polyimide;Tổng hợp hóa chất|dimethylacetamide
Hóa chất|MMA|Methyl Methacrylate|80-62-6|C5H8O2|Nhựa acrylic, tấm mica;Sơn và chất phủ;Keo dán|methyl methacrylate
Hóa chất|STYRENE|Styrene Monomer|100-42-5|C8H8|Nhựa polyester không no;Nhựa PS, ABS;Composite|styrene monomer
Dung môi|N-HEXANE|n-Hexane|110-54-3|C6H14|Keo dán, cao su;Chiết xuất;Tẩy rửa|hexane;hexan
Dung môi|N-HEPTANE|n-Heptane|142-82-5|C7H16|Keo dán;Tẩy rửa;Phòng thí nghiệm|heptane;heptan
Dung môi|MCH|Methylcyclohexane|108-87-2|C7H14|Keo dán, cao su;Sơn, mực in;Tổng hợp hữu cơ|methylcyclohexane
Hóa chất|MEG|Monoethylene Glycol|107-21-1|C2H6O2|Chất chống đông, làm mát;Nhựa polyester;Dệt nhuộm, mực in|ethylene glycol;monoethylene glycol
Hóa chất|GLYCERIN|Glycerol|56-81-5|C3H8O3|Chất giữ ẩm;Nhựa alkyd;Dệt nhuộm, mực in|glycerine;glycerol
Hóa chất|DOP|Dioctyl Phthalate|117-81-7|C24H38O4|Hóa dẻo PVC;Màng, ống, dây cáp;Giả da|dioctyl phthalate;dehp
Hóa chất|DINP|Diisononyl Phthalate|28553-12-0|C26H42O4|Hóa dẻo PVC;Dây cáp, sàn nhựa;Màng phủ|diisononyl phthalate
Dung môi|N-BUTANOL|n-Butyl Alcohol|71-36-3|C4H10O|Sơn và chất phủ;Mực in;Nguyên liệu ester|butanol;n butanol
Dung môi|EEP|Ethyl 3-Ethoxypropionate|763-69-9|C7H14O3|Sơn ô tô, sơn nướng;Mực in;Chất phủ|ethyl ethoxypropionate
Hóa chất|MEA|Monoethanolamine|141-43-5|C2H7NO|Chất tẩy rửa;Xử lý khí;Dầu cắt gọt|monoethanolamine
Hóa chất|TEA|Triethanolamine|102-71-6|C6H15NO3|Chất tẩy rửa;Trợ nghiền xi măng;Dầu cắt gọt|triethanolamine
`.trim().split('\n').map(l=>{const [loai,ma,ten,cas,ct,ud,ak]=l.split('|');return{loai,ma,ten,cas,ct,ud:ud.split(';'),ak:ak.split(';')}});

// Ngành hàng phổ thông: từ khóa ; ... | các dòng phụ | các ý nổi bật
const NGANH = `
cà phê;coffee;trà;trà sữa;nước ép;đồ uống;sinh tố|Đậm vị trong từng ngụm;Pha mới mỗi ngày;Thức uống cho ngày nhiều việc|Pha chế khi khách gọi;Chọn mức đường, mức đá;Có giao tận nơi;Dùng tại chỗ hoặc mang đi
bánh;kẹo;bánh mì;bánh kem|Nướng mới mỗi ngày;Món ngọt cho cả nhà;Đặt trước, nhận đúng hẹn|Làm theo đơn đặt;Nhiều vị để chọn;Nhận ghi chữ theo yêu cầu;Hộp gọn, dễ làm quà
cơm;phở;bún;lẩu;đồ ăn;thực phẩm;hải sản;thịt;trái cây;rau;gạo;nước mắm;hạt điều|Tươi ngon cho bữa cơm nhà;Chọn kỹ từ nguồn hàng;Ngon miệng, tiện nấu|Nguồn hàng rõ ràng;Đóng gói sạch sẽ;Giao trong ngày;Nhận đơn sỉ và lẻ
son;kem dưỡng;serum;mỹ phẩm;nước hoa;sữa rửa mặt;dầu gội;kem chống nắng;skincare|Chăm sóc da mỗi ngày;Nhẹ nhàng cho làn da của bạn;Đẹp theo cách của bạn|Tư vấn theo loại da;Dễ dùng hằng ngày;Có hướng dẫn sử dụng;Kiểm tra hàng khi nhận
áo;quần;váy;đầm;giày;dép;túi;thời trang;mũ;balo;đồng hồ|Mặc đẹp mỗi ngày;Dễ phối, dễ mặc;Mẫu mới vừa về|Nhiều size, nhiều màu;Tư vấn chọn size;Xem hàng khi nhận;Hỗ trợ đổi size
sofa;bàn;ghế;tủ;giường;nội thất;rèm;đèn;gỗ;nệm|Gọn đẹp cho không gian sống;Vừa vặn từng góc nhà;Bền đẹp cùng ngôi nhà|Nhận làm theo kích thước;Nhiều màu và chất liệu;Giao và lắp tận nơi;Tư vấn theo mặt bằng
điện thoại;laptop;tai nghe;loa;máy ảnh;sạc;camera;máy tính;tivi;máy lạnh;tủ lạnh;điện máy|Công nghệ cho mỗi ngày;Dùng bền, dùng sướng;Nâng cấp góc làm việc|Kiểm tra máy khi nhận;Tư vấn theo nhu cầu;Hỗ trợ cài đặt;Có phiếu bảo hành
bỉm;tã;sữa;đồ chơi;mẹ và bé;quần áo trẻ em;xe đẩy|Cho bé vui, mẹ yên tâm;Đồng hành cùng bé lớn khôn;Đồ dùng cho bé mỗi ngày|Tư vấn theo độ tuổi;Dễ vệ sinh;Đóng gói cẩn thận;Giao tận nhà
ô tô;xe máy;xe điện;phụ tùng;lốp;dầu nhớt;nhớt;ắc quy|Vận hành êm mỗi chuyến đi;Đúng loại cho xe của bạn;Chăm xe đúng cách|Tư vấn theo dòng xe;Có hàng sẵn để thay;Nhận đơn sỉ và lẻ;Hỗ trợ lắp đặt
sơn;keo;xi măng;thép;gạch;ống nhựa;vật liệu;tôn;máy khoan;bu lông;máy bơm;hóa chất;dung môi;tẩy rửa|Đúng hàng cho công trình;Giải pháp cho nhà xưởng;Đủ quy cách, sẵn báo giá|Tư vấn theo nhu cầu sử dụng;Nhận đơn sỉ và lẻ;Có tài liệu kỹ thuật;Giao tận nơi
căn hộ;nhà phố;đất nền;bất động sản;phòng trọ;cho thuê;homestay;khách sạn;tour;du lịch|Một nơi để trở về;Xem thực tế, chọn an tâm;Không gian dành cho bạn|Vị trí dễ di chuyển;Hẹn xem trực tiếp;Thông tin rõ ràng;Tư vấn tận tình
khóa học;lớp;trung tâm;tiếng anh;gia sư;dạy|Học chắc từng bước;Lộ trình rõ ràng cho người mới;Học để dùng được ngay|Lớp nhỏ, dễ theo kịp;Có bài tập thực hành;Lịch học linh hoạt;Tư vấn lộ trình trước khi học
spa;nail;tóc;massage;gym;yoga;nha khoa|Dành thời gian cho bản thân;Thư giãn đúng nghĩa;Chăm sóc tận tâm|Đặt lịch trước, không chờ lâu;Tư vấn trước khi làm;Báo giá rõ ràng;Không gian sạch sẽ
hoa;hoa tươi;quà;quà tặng;cây cảnh|Gửi lời thương qua từng món quà;Chọn một món, trao trọn ý;Tươi tắn cho ngày đặc biệt|Gói theo yêu cầu;Kèm thiệp viết tay;Đặt trước theo ngày;Giao tận nơi
`.trim().split('\n').map(l=>{const [k,p,y]=l.split('|').map(s=>s.split(';'));return{k,p,y}});
const CHUNG = {p:['Lựa chọn cho nhu cầu của bạn','Có sẵn hàng, tư vấn tận tình','Đúng thứ bạn đang tìm'],y:['Tư vấn trước khi mua','Kiểm tra hàng khi nhận','Nhận đơn sỉ và lẻ','Giao tận nơi']};

const boDau = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const coTu = (cau,tu) => !!tu && (' '+cau+' ').includes(' '+tu+' ');
const thuong = s => s.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
function timSP(q){
  const n=boDau(q); let best=null,len=0;
  for(const s of SP) for(const a of [s.ma,s.ten,...s.ak]){const t=boDau(a); if(coTu(n,t)&&t.length>len){best=s;len=t.length}}
  return best;
}
function timNganh(q){
  // So có dấu trước để "sơn" không lẫn với "son"; không thấy mới so không dấu.
  for(const f of [thuong,boDau]){
    const n=f(q); let best=null,len=0;
    if(f===boDau && /[^\x00-\x7f]/.test(q.normalize('NFC'))) break;
    for(const g of NGANH) for(const k of g.k){const t=f(k); if(coTu(n,t)&&t.length>len){best=g;len=t.length}}
    if(best) return best;
  }
  return null;
}
// Trả về {ds:[{ten,title,sub,info,bul,note}], loai:'hoachat'|'nganh'|'chung', file}
function deXuat(q,vong=0){
  q=q.trim().replace(/\s+/g,' '); const s=timSP(q), xoay=(a,i)=>a[(i+vong)%a.length];
  if(s){
    const L=s.loai.toUpperCase(), info=['CAS: '+s.cas,s.ct].filter(Boolean).join(' · '), t=L+' '+s.ma;
    const T=s.ma==='DẦU HỎA'?'DẦU HỎA':t, cc=['Nhập khẩu trực tiếp','Có COA từng lô, kèm MSDS','Giao hàng tận nơi, toàn quốc'];
    const ud=s.ud.map((_,i)=>s.ud[(i+vong)%s.ud.length]);
    return{loai:'hoachat',file:(T===t?s.loai+' - '+s.ma:'Dung môi - Dầu hỏa'),ds:[
      {ten:'Kỹ thuật',title:T,sub:s.ten,info,bul:ud.join('\n'),note:'Có COA từng lô, kèm MSDS'},
      {ten:'Bán hàng',title:xoay(['CUNG CẤP ','BÁO GIÁ ','CÓ SẴN '],0)+T,sub:s.ten,info,bul:cc.join('\n'),note:'Liên hệ để nhận báo giá và COA'},
      {ten:'Theo ứng dụng',title:T,sub:'Dùng cho: '+ud[0].charAt(0).toLowerCase()+ud[0].slice(1),info:s.ten+' · CAS: '+s.cas,bul:ud.slice(1).join('\n'),note:'Giao hàng tận nơi, toàn quốc'},
      {ten:'Ngắn gọn',title:T,sub:s.ten,info:'CAS: '+s.cas,bul:'',note:''}]};
  }
  const g=timNganh(q)||CHUNG, hoa=q.toUpperCase(), dau=q.charAt(0).toUpperCase()+q.slice(1), y=g.y.map((_,i)=>g.y[(i+vong)%g.y.length]);
  return{loai:g===CHUNG?'chung':'nganh',file:dau,ds:[
    {ten:'Giới thiệu',title:hoa,sub:xoay(g.p,0),info:'',bul:y.slice(0,3).join('\n'),note:xoay(['Nhắn tin để được tư vấn','Liên hệ đặt hàng ngay hôm nay','Gọi hoặc nhắn tin để hỏi giá'],0)},
    {ten:'Bán hàng',title:hoa,sub:xoay(['Có sẵn hàng, nhận đặt ngay','Nhận đơn sỉ và lẻ','Đặt hôm nay, giao tận nơi'],0),info:'',bul:y.slice(1).join('\n'),note:xoay(['Gọi hoặc nhắn tin để hỏi giá','Nhắn tin để giữ hàng'],0)},
    {ten:'Mẫu mới',title:hoa,sub:xoay(g.p,1),info:xoay(['Hàng mới về','Đang có tại cửa hàng'],0),bul:y.slice(0,2).join('\n'),note:''},
    {ten:'Ngắn gọn',title:hoa,sub:xoay(g.p,2),info:'',bul:'',note:''}]};
}
