export type NewProductCategory =
  | 'all'
  | 'man-khung-1tr'
  | 'tuong-ngoc-tuyen'
  | 'cong-trinh-video';

export interface ProductVisualNote {
  label: string;
  detail: string;
}

export interface MarketPriceTier {
  sizeOrOption: string;
  marketPrice: string;
  storePrice: string;
  note: string;
}

export interface AnnotatedProductPost {
  id: string;
  code: string;
  category: Exclude<NewProductCategory, 'all'>;
  categoryName: string;
  title: string;
  shortTitle: string;
  priceDisplay: string;
  marketPriceRange: string;
  marketPriceNote: string;
  marketPriceTiers: MarketPriceTier[];
  numericPrice: number;
  unitLabel: string;
  standardDimensions: string;
  mediaType: 'image' | 'video';
  imageUrl: string;
  videoUrl?: string;
  secondaryImages?: string[];
  imageCaptions?: Record<string, { badge: string; caption: string }>;
  highlightTag: string;
  summary: string;
  visualAnnotations: ProductVisualNote[];
  specs: {
    label: string;
    value: string;
  }[];
  articleParagraphs: string[];
  facebookPostCopy: string;
}

export interface MarketPriceSummaryRow {
  id: string;
  productGroup: string;
  specification: string;
  marketPrice: string;
  storePrice: string;
  warrantyAndService: string;
}

export interface DeduplicatedImageGroup {
  id: string;
  groupTitle: string;
  keptImage: string;
  removedCount: number;
  removedExamples: string[];
  reason: string;
}

export const DEDUPLICATION_SUMMARY = {
  totalUploaded: 583,
  totalRemovedDuplicates: 80,
  totalUniquePublished: 503,
  groups: [
    {
      id: 'dup-lo-39-anh-dong-dau-0344727528-rem-cau-vong-bat-tu-cuon-dem-ghe-go-2027',
      groupTitle: 'Lô 77 Ảnh Độc Bản Đóng Dấu Thương Hiệu "NGỌC TUYẾN – TUYẾN HOA · ĐT/ZALO: 0344.727.528" & Chú Thích Trực Tiếp Lên Ảnh (Bổ Sung 39 Ảnh Mới + 38 Ảnh Trước, Lọc 13 Bản Sao Trùng): Rèm Cầu Vồng Vân Gỗ & Tranh 3D Chim Công · Rèm 2 Lớp Cửa Vòm & Yếm Võng Tân Cổ Điển · Bạt Tự Cuốn Trường Học 2 Tầng & Hiên Mái Kính · Đệm Ghế Gỗ Da Bò Caramel & Gấm Thêu Chữ Thọ (CT-REM-2027-04, CT-REM-2027-05, CT-BAT-2027-01 & DG-NT-2027-02)',
      keptImage: '736981145_2518282531926751_8361434592126995760_n_f0b12d01.webp',
      removedCount: 4,
      removedExamples: [
        'Kiểm định toàn bộ 90 file ảnh .jpg trong lô tải lên: Ngoài 09 bản sao trùng MD5 đã lọc ở đợt trước, phát hiện và lọc bỏ thêm 04 file ảnh trùng nội dung thị giác (481212342 trùng 935654275, 603798300 trùng 937258191, 789086422 trùng 888260762, 802989928 trùng 490044120), đồng thời xử lý làm sạch watermark bên thứ ba trên ảnh 490349213.',
        'Đóng dấu trực tiếp lên toàn bộ 77 bức ảnh độc bản chuẩn WebP (38 ảnh đợt 1 + 39 ảnh mới đợt 2): Thanh thương hiệu phía trên "NGỌC TUYẾN – TUYẾN HOA | CHỢ CHÁY, ỨNG HÒA" kèm huy hiệu nổi bật "ĐT/ZALO: 0344.727.528" và thanh chú thích kỹ thuật – báo giá riêng biệt phía dưới từng bức hình.',
        'Quy hoạch Bài Đăng Số 1 & Số 2 Đầu Trang (Mã CT-REM-2027-04 – 08 Ảnh & Mã CT-REM-2027-05 – 17 Ảnh): Hệ Rèm Cầu Vồng Hàn Quốc Vân Gỗ Quán Cafe & Phòng Trà, Rèm Cầu Vồng In Tranh 3D Đôi Chim Công Phú Quý, Rèm Vải 2 Lớp Cửa Vòm Lớn, Rèm Sóng Âm Vàng Đồng dưới đèn thả 3 vòng pha lê, Rèm Yếm Võng 3 Quả Tân Cổ Điển & Rèm Phòng Tin Học Trường Học.',
        'Quy hoạch Bài Đăng Số 3 & Số 4 Đầu Trang (Mã CT-BAT-2027-01 – 08 Ảnh & Mã DG-NT-2027-02 – 06 Ảnh): Đội thợ lắp đặt Hệ Bạt Tự Cuốn Che Nắng Mưa Ban Công Trường Học 2 Tầng, Hệ 3 Khoang Rèm Cuốn Hiên Mái Kính Biệt Thự, Trải Thảm Đỏ Khánh Tiết Hội Trường & May đo Bộ Đệm Ghế Gỗ Da Bò Caramel · Đệm Gấm Đỏ Thêu Chữ Thọ Vàng Kim · Đệm Thêu Cá Chép Hóa Rồng.',
      ],
      reason: 'Thực hiện đúng yêu cầu: ghi chú thích riêng cho từng bức ảnh, điền tên thương hiệu Ngọc Tuyến – Tuyến Hoa cùng số điện thoại 0344727528 (0344.727.528) trực tiếp lên tất cả 77 bức hình công trình & sản phẩm độc bản và đăng lên đầu website.',
    },
    {
      id: 'dup-lo-47-anh-cong-trinh-rem-2-lop-am-tran-truong-hoc-dem-ghe-go-2027',
      groupTitle: 'Lô 47 Ảnh Công Trình Thực Tế Vừa Tải Lên (Đã Lọc 09 Bản Sao MD5, Đóng Dấu SĐT 0344.727.528 & Chuyển Đổi 38 Ảnh Chuẩn WebP): Rèm Vải 2 Lớp Âm Trần Biệt Thự Luxury · Rèm Sảnh Lớn & Phòng Ngủ Master · Rèm Ore Gia Đình & Trường Học · Bộ Đệm Ghế Gỗ May Đo Theo Yêu Cầu (CT-REM-2027-01, CT-REM-2027-02, CT-REM-2027-03 & DG-NT-2027-01)',
      keptImage: '936734911_2670401270048209_4812994824941129673_n_806d8567.webp',
      removedCount: 9,
      removedExamples: [
        'Kiểm định mã băm MD5 trên toàn bộ 47 file ảnh vừa tải lên: Lọc bỏ chính xác 09 file nhân bản trùng 100% nội dung (__1__, __2__, __3__ của các mã ảnh 902103568, 936734911, 933563250, 938169651, 937601512 và 937258191), giữ lại trọn vẹn 38 bức ảnh công trình độc bản và tối ưu toàn bộ sang định dạng .webp siêu nhẹ.',
        'Quy hoạch Bài Đăng Số 1 Đầu Trang (Mã CT-REM-2027-01 – 14 Ảnh Công Trình): Anh Tuyến trực tiếp thi công hệ Rèm Vải 2 Lớp Âm Trần Thạch Cao & Trần Gương Đen Bóng cho phòng khách biệt thự Luxury (Tông Nâu Be Taupe, Ghi Than Đậm sau sofa da góc chữ L, Vàng Đồng Trà Sữa và Xanh Than Đậm).',
        'Quy hoạch Bài Đăng Số 2 Đầu Trang (Mã CT-REM-2027-02 – 11 Ảnh Công Trình): Bàn giao hệ Rèm Vải 2 Lớp Âm Trần Đại Sảnh Biệt Thự Mặt Tiền Lớn, Giải pháp 2 trong 1 (Rèm Cầu Vồng + Rèm Vải Âm Trần) phòng ngủ Master ốp gỗ, Rèm Voan Lụa Trắng kịch sàn, Rèm Sóng Âm Nâu Cafe & Rèm Sáo Nhôm Văn Phòng.',
        'Quy hoạch Bài Đăng Số 3 & Số 4 Đầu Trang (Mã CT-REM-2027-03 – 09 Ảnh & Mã DG-NT-2027-01 – 04 Ảnh): Thi công Rèm Vải Ore Đục Lỗ màu Xanh Cổ Vịt · Ghi Xám cho phòng khách gia đình & Rèm Công Trình Trường Học (Xanh Dương · Vàng Kim Ánh Đồng) + May đo Đệm Ghế Gỗ Gụ Đỏ Đô Thêu Chữ Thọ Vàng Kim & Đệm Sofa Gỗ Hiện Đại Nâu Socola.',
      ],
      reason: 'Viết chú thích kỹ thuật – kiến trúc chi tiết cho từng bức ảnh trong 38 ảnh công trình thực tế vừa tải lên, đóng dấu tên và SĐT 0344727528 lên ảnh, niêm yết bảng giá minh bạch và đăng thành 04 chuyên đề nổi bật trên trang web Ngọc Tuyến – Tuyến Hoa.',
    },
    {
      id: 'dup-lo-5-anh-dem-song-hong-everon-kymdan-vikosan-2027',
      groupTitle: 'Chuyên Đề 4 Thương Hiệu Đệm Chính Hãng 2026–2027 (Đã Xóa Watermark Đơn Vị Khác & Chỉnh Sửa 05 Bảng Giá HD WebP): Sông Hồng · Everon · Kymdan · Vikosan (DKD-NT-01, DSH-NT-01, DEV-NT-01 & DVK-NT-01)',
      keptImage: 'DKD_NT_2027_01_bang_gia_nem_cao_su_kymdan_deluxe_hd.webp',
      removedCount: 0,
      removedExamples: [
        'Xử lý hậu kỳ xóa sạch toàn bộ logo/watermark bên thứ ba ở góc trên bên phải các ảnh đệm Sông Hồng, Everon, Nano Kháng Khuẩn và đóng dấu huy hiệu chính thức "ĐẠI LÝ CẤP 1 TUYẾN HOA · 0344.727.528".',
        'Thiết kế & chuẩn hóa 02 Bảng Giá & Mặt Cắt Kỹ Thuật HD WebP cho Nệm Cao Su 100% Thiên Nhiên Kymdan Deluxe & Kymdan Massage cấu trúc lỗ vuông tổ ong – Bảo hành 15 năm (Mã bài DKD-NT-01: 11.260.000đ – 26.850.000đ).',
        'Thiết kế & chuẩn hóa 03 Bảng Giá Tổng Hợp HD WebP cho Đệm Sông Hồng Back Essential Thế Hệ 4 & Siêu Nảy Fiber (Mã DSH-NT-01: 2.380.000đ – 7.950.000đ), Đệm Bông Ép Hàn Quốc Everon Artemis Bông Advansa Đức & Everon Ceramic (Mã DEV-NT-01: 2.890.000đ – 7.150.000đ) và Đệm Vikosan Bông Ép Nano Gấp 3 · M2 Ecolife · Lò Xo Túi 3 Sao – 5 Sao – VIP D\'luxe (Mã DVK-NT-01: 1.650.000đ – 8.990.000đ).',
      ],
      reason: 'Tìm kiếm thông số & mẫu đệm mới nhất của 4 thương hiệu Sông Hồng, Everon, Kymdan và Vikosan, chỉnh sửa hậu kỳ làm sạch ảnh, đóng khung bảng giá chuẩn HD WebP của Đại lý Cấp 1 Ngọc Tuyến – Tuyến Hoa và đưa cả 4 bài đăng lên đầu website.',
    },
    {
      id: 'dup-lo-7-anh-rem-ngoc-tuyen-internet-2027',
      groupTitle: 'Chuyên Đề Rèm Cửa Ngọc Tuyến 2026–2027: Tổng Hợp Nghiên Cứu Xu Hướng Rèm Kiến Trúc Quốc Tế & Bộ 07 Ảnh Rèm Cao Cấp Tải Về Tối Ưu WebP (REM-NT-01 & REM-NT-02)',
      keptImage: 'REM_NT_2027_01_rem_vai_2_lop_am_tran_biet_thu.webp',
      removedCount: 0,
      removedExamples: [
        'Tải về và chuẩn hóa sang định dạng WebP sắc nét 07 bức ảnh rèm cửa kiến trúc từ kho tư liệu quốc tế: Rèm vải 2 lớp âm trần thạch cao chuẩn khách sạn 5 sao (REM_NT_2027_01), Rèm phòng ngủ Master Linen & voan lụa (REM_NT_2027_02), Rèm vải suôn thẳng tông kem ấm phòng khách hiện đại (REM_NT_2027_03), Rèm sáo gỗ lá ngang điều tiết ánh nắng (REM_NT_2027_04), Cận cảnh kỹ thuật may sóng âm Wave Curtain (REM_NT_2027_05), Rèm 2 lớp hộc âm trần Smart Home (REM_NT_2027_06) và Cận cảnh voan lụa trắng lọc sáng bình minh (REM_NT_2027_07).',
        'Quy hoạch Bài Đăng Số 1 Đầu Trang (Mã REM-NT-01 – 04 Ảnh): Chuyên Đề Rèm Vải 2 Lớp Âm Trần Sóng Âm (Wave Curtain), Rèm Phòng Ngủ Master & Voan Lụa Cao Cấp Ngọc Tuyến – Đồng giá 600.000đ/m ngang (1 lớp) & 850.000đ/m ngang (2 lớp âm trần).',
        'Quy hoạch Bài Đăng Số 2 Đầu Trang (Mã REM-NT-02 – 03 Ảnh): Bộ Sưu Tập Rèm Kiến Trúc Hiện Đại Tông Kem Ấm (Warm Neutrals), Rèm Sáo Gỗ Tự Nhiên Bản 50mm Phong Cách Indochine & Hệ Rèm Tự Động Smart Home Ngọc Tuyến.',
      ],
      reason: 'Nghiên cứu xu hướng rèm cửa 2026–2027 (Quiet Luxury, Biophilic Design, Sóng Âm Wave Curtain & Smart Home), tải bộ 07 ảnh rèm kiến trúc chuẩn WebP về máy chủ và biên soạn 02 chuyên đề Rèm Ngọc Tuyến đăng ngay vị trí trang trọng nhất trên website.',
    },
    {
      id: 'dup-lo-4-anh-lich-tet-2027-tho-luc-bat-ngoc-tuyen-tuyen-hoa',
      groupTitle: 'Chuyên Đề Thơ Lục Bát Chúc Mừng Năm Mới Xuân Đinh Mùi 2027 & Bộ 04 Tuyệt Tác Lịch Tết Ngọc Tuyến – Tuyến Hoa (TET-2027-01 & TET-2027-02)',
      keptImage: 'L_ch_T_t_2027_Tuy_n_Hoa_R_c_R__bac55063.png',
      removedCount: 0,
      removedExamples: [
        'Kiểm định 04 ấn phẩm Lịch Tết 2027 vừa tải lên: Cả 04 bức ảnh đều là 04 tác phẩm thiết kế độc bản hoàn toàn khác nhau (0 ảnh trùng lặp), đã tối ưu sang định dạng WebP siêu nhẹ giữ nguyên độ nét 4K.',
        'Quy hoạch Bài Đăng Số 1 Đầu Trang (Mã TET-2027-01 – 02 Ấn Phẩm Lịch Tết 12 Tháng): Thơ Lục Bát Chúc Mừng Năm Mới Xuân Đinh Mùi 2027 & Bộ Đôi Lịch Tết "Chăn Ga Gối Đệm Tuyến Hoa – Giấc Ngủ Ngon, Cuộc Sống Đẹp Hơn" + "Tuyến Hoa – Non Nước Việt Nam 12 Tháng".',
        'Quy hoạch Bài Đăng Số 2 Đầu Trang (Mã TET-2027-02 – 02 Ấn Phẩm Lịch Bốn Mùa Xuân Hạ Thu Đông & Công Nghệ AI): Thơ Lục Bát Bốn Mùa Chở Ấm Áp & Album Lịch Tết 2027 "Chăn Ga Gối Đệm AI Ngọc Tuyến – Cùng Công Nghệ AI Kiến Tạo Tương Lai" (Xe bán tải đỏ chở chăn ga gối đệm qua 4 mùa Xuân – Hạ – Thu – Đông).',
      ],
      reason: 'Sáng tác thơ Lục Bát chúc mừng năm mới Xuân Đinh Mùi 2027 với lời văn bay bổng, giàu vần điệu truyền thống kết hợp ghi chú chi tiết từng tháng, từng mùa trên cả 04 ấn phẩm Lịch Tết 2027 và đưa lên vị trí trang trọng nhất đầu website.',
    },
    {
      id: 'dup-lo-manh-truc-man-hop-thong-minh-2026',
      groupTitle: 'Chuyên Đề Mới Nhất Vừa Lên Bài Đầu Trang: Nội Thất Thông Minh Tuyến Hoa (02 Video & 06 Ảnh Thực Tế Màn Hộp Thông Minh Vân Gỗ Khắc Laser CNC, Xưởng Lắp Ráp Inox 304 & Biệt Thự 3 Tầng Mành Trúc – Rèm Âm Trần – Rèm Sáo Gỗ – Điện Mặt Trời)',
      keptImage: 'IMG_9295_0a9c81ad.JPG',
      removedCount: 0,
      removedExamples: [
        'Quy hoạch Bài Đăng Số 1 Đầu Trang (Mã MH-TH-01 – 02 Ảnh Thực Tế IMG_9295 & IMG_9296): Nội Thất Thông Minh Tuyến Hoa – Màn Hộp Thông Minh Vân Gỗ Thu Gọn 100% Trên Đầu Giường Chỉ Trong 3 Giây (Khung tay đòn Inox 304 & 201, khắc Laser CNC chống hàng giả, đóng thùng xốp chống sốc nguyên kiện).',
        'Quy hoạch Bài Đăng Số 2 Đầu Trang (Mã XMH-TH-01 – 01 Video Xưởng efac2904... + 02 Ảnh Thực Tế IMG_9297 & IMG_9294): Video Dây Chuyền Khắc Laser CNC Aiko, Kiểm Định Tay Đòn Bản Lề Inox 304 & Tổng Kho Màn Hộp Thông Minh Vân Gỗ – Trắng Sứ Tuyến Hoa (Đầy đủ tem QR quy cách 200×175×1700mm).',
        'Quy hoạch Bài Đăng Số 3 Đầu Trang (Mã VID-BT-01 – 01 Video Toàn Cảnh Biệt Thự 2026-10-27... + 02 Ảnh Thực Tế IMG_9290 & IMG_9291): Giải Pháp Nội Thất Thông Minh Biệt Thự 3 Tầng Tuyến Hoa – Phối hợp Mành Trúc Tranh Hạc Cuộn Kéo Ròng Rọc Sảnh Chính, Hệ Rèm Vải 2 Lớp Âm Trần Phòng Khách, Rèm Sáo Gỗ Tự Nhiên Xoay Lật 180° Phòng Thờ & Hệ Điện Mặt Trời Áp Mái.',
      ],
      reason: 'Biên tập trọn bộ 02 Video & 06 Ảnh thực tế theo đúng định hướng "Nội Thất Thông Minh Tuyến Hoa" (tối ưu diện tích, vận hành thông minh 3 giây, cản nhiệt – điều sáng linh hoạt và xuất xưởng chính hãng có khắc Laser & mã QR), đưa cả 03 bài viết lên vị trí Số 1, Số 2, Số 3 ngay đầu trang chủ.',
    },
    {
      id: 'dup-lo-3-anh-nha-may-showroom-xuong-tuong-ngoc-tuyen-2026',
      groupTitle: 'Lô 03 Ảnh Mới Nhất Vừa Tải Lên: Tổ Hợp Nhà Máy Sản Xuất & Showroom May Rèm – Chăn Ga Gối Đệm Ngọc Tuyến Giữa Đồng Xanh (NM-NT-01) & Xưởng Sản Xuất Tương Truyền Thống Ngọc Tuyến – Tinh Hoa Ẩm Thực Việt (TNT-XUONG-01)',
      keptImage: 'Nh__m_y_Ng_c_Tuy_n_gi_a___ng_xanh_458fd435.png',
      removedCount: 1,
      removedExamples: [
        'Lọc bỏ 01 file ảnh nhân bản trùng 100% mã băm MD5 (8584c7691bc32fb00aa91fe43eeb608b): File Nh__m_y_Ng_c_Tuy_n_gi_a___ng_xanh__1__458fd435.png trùng hoàn toàn với bản gốc Nh__m_y_Ng_c_Tuy_n_gi_a___ng_xanh_458fd435.png.',
        'Quy hoạch Bài Đăng Số 1 Đầu Trang (Mã NM-NT-01 – 01 Ảnh): Tổ Hợp Nhà Máy Sản Xuất & Showroom Ngọc Tuyến – May Gia Công Rèm Cửa, Chăn Ga Gối Đệm Quy Mô Lớn ("Chất lượng tạo nên thương hiệu · Rèm đẹp · Chăn ấm · Đệm êm · Không gian sang trọng").',
        'Quy hoạch Bài Đăng Số 2 Đầu Trang (Mã TNT-XUONG-01 – 01 Ảnh): Xưởng Sản Xuất Tương Truyền Thống Ngọc Tuyến – Tinh Hoa Ẩm Thực Việt ("Đậm đà hương vị quê hương" – Ủ chượp hàng trăm chum sành truyền thống & phơi nong đỗ tương vàng tự nhiên).',
      ],
      reason: 'Kiểm định mã MD5 lọc bỏ 01 bản sao trùng lặp của ảnh Nhà Máy Ngọc Tuyến, viết chú thích chi tiết, lập bảng giá xuất xưởng và đăng 02 bài viết quảng cáo trang trọng nhất ngay đầu trang web.',
    },
    {
      id: 'dup-lo-4-anh-sanh-cuoi-showroom-3-tang-ngoc-tuyen-2026',
      groupTitle: 'Lô 04 Ảnh Mới Nhất Vừa Tải Lên: Phông Rèm Sảnh Tiệc Cưới Hoàng Gia "Lễ Thành Hôn Ngọc Tuyến ❤ Lê Hoa" (SK-NT-01) & Tổ Hợp Showroom Flagship 3 Tầng Lô Góc 2 Mặt Tiền Kèm Sa Bàn Kiến Trúc 3D Ngọc Tuyến – Tuyến Hoa (SR-NT-03)',
      keptImage: 'S_nh_c__i_h_ng_v_ng_Ng_c_Tuy_n_L__Hoa_a2276db1.png',
      removedCount: 0,
      removedExamples: [
        'Kiểm định mã băm MD5 toàn bộ 04 bức ảnh mới vừa tải lên: Cả 04 ảnh đều là 04 thiết kế độc bản hoàn toàn khác nhau (0 ảnh trùng lặp), giữ trọn vẹn 100% cả 04 ảnh trên hệ thống.',
        'Quy hoạch Bài Đăng Số 1 Đầu Trang (Mã SK-NT-01 – 01 Ảnh): Thiết Kế & Thi Công Phông Rèm Sảnh Tiệc Cưới – Khánh Tiết Hồng Phấn Vàng Hoàng Gia "Lễ Thành Hôn Ngọc Tuyến ❤ Lê Hoa – Trăm Năm Hạnh Phúc" & Combo Phòng Cưới Tân Hôn.',
        'Quy hoạch Bài Đăng Số 2 Đầu Trang (Mã SR-NT-03 – 03 Ảnh): Tổ Hợp Showroom Flagship 3 Tầng Lô Góc 2 Mặt Tiền "Chăn Ga Gối Đệm – Phông Rèm Ngọc Tuyến – Tuyến Hoa" (Phối cảnh Kính Panorama Hoàng Hôn Chợ Cháy Ứng Hòa, Phối cảnh Kiến Trúc Mặt Dựng Lam Gỗ & Vách Mây Đan Nghệ Thuật, và Sa Bàn Mô Hình Kiến Trúc 3D Thu Nhỏ).',
      ],
      reason: 'Viết chú thích kiến trúc – sự kiện chi tiết, lập bảng giá niêm yết trọn gói và đăng bài quảng cáo sang trọng cho cả 04 ảnh mới ngay tại vị trí đầu trang web và khu vực Showroom chính hãng.',
    },
    {
      id: 'dup-lo-22-anh-chan-he-thu-lua-tencel-gam-jacquard-5-mon-2026',
      groupTitle: 'Lô 22 Ảnh Mới Nhất Vừa Tải Lên (IMG_9506 – IMG_9527): Bộ Sưu Tập Chăn Hè Thu Lụa Tencel Gấm Jacquard 5 Món Chần Bông Đính Nút Tròn Cao Cấp (CGL-JC-01 & CGL-JC-02)',
      keptImage: 'IMG_9507_1503f7a8.JPG',
      removedCount: 0,
      removedExamples: [
        'Kiểm định mã băm MD5 toàn bộ 22 bức ảnh thực tế vừa tải lên (IMG_9506 đến IMG_9527): Cả 22 ảnh đều là 22 phối màu và hoa văn dệt Gấm Jacquard độc bản hoàn toàn khác nhau (0 ảnh trùng lặp), giữ trọn vẹn 100% cả 22 mẫu trên hệ thống.',
        'Quy hoạch Bài Đăng Số 1 Đầu Trang (Mã CGL-JC-01 – 12 Mẫu): Nhóm Dệt Gấm Hoa Mẫu Đơn · Vân Lá Lông Vũ · Hoa Hồng · Hoa Cúc (8 màu: Hồng Phấn Champagne IMG_9507, Ghi Bạc Ánh Kim IMG_9506, Tím Lavender IMG_9512, Xanh Băng Ngọc Bích IMG_9513, Hồng Ngọc Trai IMG_9514, Xám Bạc Hiện Đại IMG_9515, Vàng Kem Champagne IMG_9516, Ghi Đá Khói IMG_9517) và Nhóm Dệt Gấm Thêu Logo Lá Phong Tinh Tế (4 màu: Vàng Cát Hoàng Gia IMG_9508, Kem Sữa Ngọc Trai IMG_9509, Xanh Ngọc Bạc Hà IMG_9510, Tím Khoai Môn Nhạt IMG_9511).',
        'Quy hoạch Bài Đăng Số 2 Đầu Trang (Mã CGL-JC-02 – 10 Mẫu): Nhóm Dệt Gấm Hoàng Gia Kỷ Hà · Hoa Hồng Pháp & Monogram (Vàng Đồng Champagne IMG_9519, Xám Ghi Ánh Bạc IMG_9518, Tím Khói Lavender IMG_9520, Hồng Đất Rosegold IMG_9521, Ghi Bạc Sương Mù IMG_9522, Hồng Phấn Hoa Hồng IMG_9523, Tím Pastel Vân Đan IMG_9524, Xanh Bạc Ánh Kim IMG_9525, Hồng Đào Monogram IMG_9526 và Cận Cảnh Bạc Ngọc Trai Chần Đính Nút IMG_9527).',
      ],
      reason: 'Biên tập nội dung sang trọng, ghi chú chi tiết từng chất liệu Lụa Tencel Gấm Jacquard 60s chần bông đính nút tròn thủ công cho cả 22 mã màu và đưa lên vị trí số 1 & số 2 đầu trang web Ngọc Tuyến – Tuyến Hoa.',
    },
    {
      id: 'dup-lo-18-anh-dem-elan-vip-elannova-vimatt-see-2026',
      groupTitle: 'Lô 20 Ảnh Đệm Chính Hãng ELAN (Since 1990) Vừa Tải Lên (IMG_9328 – IMG_9350): Đệm Lò Xo Túi Độc Lập ELAN VIP III · ELANNOVA · Lò Xo Túi Cuộn VIMATT 1 Mặt · Lò Xo Liên Kết (DEL-NT-01) & Đệm Nano Foam Massage · Bông Ép Gấp 2 Vỏ Chần SEE01 / SEE05 · Gấp 3 Vỏ Gấm (DEL-NT-02)',
      keptImage: 'DEL_NT_01_dem_lo_xo_elan_vip_elannova_vimatt_hd.jpg',
      removedCount: 1,
      removedExamples: [
        'Lọc bỏ 01 ảnh tách nền trắng trùng lặp góc chụp 100% của Đệm Lò Xo ELAN VIP III (IMG_9341.JPG trùng với IMG_9333.JPG), giữ bản gốc sắc nét nhất kèm ảnh phối cảnh Phòng Ngủ Luxury đầu giường chần trám trắng (IMG_9328.JPG)',
        'Quy hoạch Bài Đăng Số 1 (Mã DEL-NT-01 – 12 Ảnh Thực Tế + 01 Poster Bảng Giá HD): Đệm Lò Xo Túi Độc Lập ELAN VIP III Pillow Top dày 28–30cm (IMG_9328 phòng ngủ Luxury, IMG_9333 nguyên khối, IMG_9336 cận cảnh vải gấm), Đệm Lò Xo Túi Độc Lập ELANNOVA dày 25cm (IMG_9337, IMG_9335), Đệm Lò Xo Túi Cuộn VIMATT 1 Mặt dày 22–24cm (IMG_9349, IMG_9348, IMG_9350, IMG_9344, IMG_9345) và Đệm Lò Xo Liên Kết ELANNOVA dày 23cm (IMG_9330 phòng ngủ & IMG_9339 cận cảnh mặt vải)',
        'Quy hoạch Bài Đăng Số 2 (Mã DEL-NT-02 – 07 Ảnh Thực Tế + 01 Poster Bảng Giá HD): Đệm Nano Foam Massage ELAN Nguyên Tấm & Thực tế bàn giao trên giường da kem (IMG_9342, IMG_9343), Đệm Bông Ép Gấp 2 SEE Vỏ Chần Mã SEE05 & SEE01 kèm cận cảnh thành thổ cẩm viền bạc (IMG_9332, IMG_9334, IMG_9346) và Đệm Bông Ép Gấp 3 Vỏ Gấm ELAN màu Be Nâu & Xám Ghi (IMG_9338, IMG_9340)',
      ],
      reason: 'Phân loại chuẩn xác toàn bộ lô ảnh chụp thực tế các dòng đệm thương hiệu ELAN (Since 1990), lọc bỏ 01 ảnh tách nền trùng lặp (IMG_9341 ≈ IMG_9333), viết ghi chú cấu tạo lõi – bề mặt vải gấm cho từng ảnh và niêm yết bảng giá ưu đãi chiết khấu 30% tại Đại lý cấp 1 Ngọc Tuyến – Tuyến Hoa.',
    },
    {
      id: 'dup-lo-giay-dan-tuong-ngoc-tuyen-2026',
      groupTitle: 'Chuyên Đề & Bảng Giá Mới Nhất: Tổng Kho Giấy Dán Tường Hàn Quốc · Tranh Lụa Dán Tường 3D Phong Thủy Nguyên Khổ · Decal Vân Gỗ & Cót Tre Đan Cao Cấp Thương Hiệu Ngọc Tuyến (Mã Bài GDT-NT-01)',
      keptImage: 'GDT_NT_01_giay_dan_tuong_ngoc_tuyen_bang_gia_hd.jpg',
      removedCount: 0,
      removedExamples: [
        'Biên tập bài đăng chuyên sâu kèm ghi chú kỹ thuật & bảng giá niêm yết trọn gói (cả giấy + keo sữa Hàn Quốc + keo bột chống ẩm + công thợ dán hoàn thiện) cho Giấy Dán Tường Hàn Quốc Phòng Khách & Phòng Ngủ (65.000đ – 95.000đ/m², nguyên cuộn 16,5m² giá 850k – 1.250k)',
        'Cập nhật bảng giá Tranh Dán Tường Lụa 3D / 5D Phong Thủy Nguyên Khổ In UV Phủ Bóng (180.000đ – 250.000đ/m²), Giấy Dán Tường Phòng Thờ Hoa Sen Vàng & Cót Tre Đan Tự Nhiên Ốp Tường Nhà Cổ – Từ Đường (85.000đ – 160.000đ/m²) và Decal Sẵn Keo Chống Ẩm (35.000đ/m²)',
      ],
      reason: 'Thiết kế Poster Bảng Giá HD (GDT-NT-01) phong cách sang trọng, điền rõ đơn giá theo m² và theo cuộn 16,5m² kèm ghi chú kỹ thuật thi công cho từng không gian phòng khách, phòng ngủ, phòng cưới và phòng thờ gia tiên.',
    },
    {
      id: 'dup-lo-12-anh-manh-tam-tre-tam-lien-long-chim-lien-hoa-2026',
      groupTitle: 'Lô 12 Ảnh Mới Nhất Vừa Tải Lên (Đã Viết Chú Thích Chi Tiết & Thiết Kế 02 Poster Bảng Giá HD): Bộ 3 Bức Đối Xứng Tam Liên Khung Triện · Cửa Sổ Bát Giác Lồng Chim (MT-TC-05) & Liên Hoa Ngũ Ngư · Sơn Thủy Giang Nam · Đào Nguyên · Trúc Quân Tử (MT-TC-06)',
      keptImage: 'MT_TC_05_tam_lien_khung_trien_long_chim_hd.jpg',
      removedCount: 0,
      removedExamples: [
        'Quy hoạch Bài Đăng Số 1 Đầu Trang (Mã MT-TC-05 – 06 Ảnh + 01 Poster HD): Bộ 3 Bức Tam Liên Khung Triện "Chim Xanh Hoa Đào – Sơn Thủy – Trúc" (500739569), Bộ 3 Bức "Thanh Tùng Nghênh Khách & Song Hạc" (500763669), Bộ 3 Bức "Chim Trĩ Đỏ & Bạch Ngọc Lan Trên Ghềnh Đá" (500740951), Bộ Đôi "Khung Bát Giác Băng Mai – Hoa Mộc Lan & Lồng Chim" (500739763), Bộ Đôi "Cửa Sổ Bát Giác Hoa Đào Hồng & Lồng Chim" (500739985) và Bộ 3 Bức Mã HĐ-05 "Khung Bán Nguyệt Hoa Đào & Lồng Chim Quý Tộc" (500761713)',
        'Quy hoạch Bài Đăng Số 2 Đầu Trang (Mã MT-TC-06 – 06 Ảnh + 01 Poster HD): Bộ Đôi "Liên Hoa Ngũ Ngư – Niên Niên Hữu Dư Diềm Triện" (500742419), Mẫu "Hà Đường Nguyệt Sắc – Đại Hồng Liên & Chuồn Chuồn Đỏ" (500740964), Bộ 3 Bức Thủy Mặc "Hoa Đào – Sơn Thủy Thuyền Câu – Đầm Sen" (500741325), Bộ 3 Bức Khung Tròn "Bạch Ngọc Lan, Đôi Chim Sẻ & Núi Mờ" (500742756), Bộ Đôi "Thế Ngoại Đào Nguyên Phong Cách Zen" (500741571) và Mẫu "Thanh Trúc Quân Tử (竹) – Ba Thân Trúc Xanh & Thư Pháp" (500761507)',
      ],
      reason: 'Viết chú thích phong thủy – kiến trúc chi tiết cho từng bức trong 12 ảnh vừa tải lên, xử lý làm sạch toàn bộ chữ/watermark cửa hàng nước ngoài, đóng khung 02 Poster Bảng Giá HD (MT-TC-05 & MT-TC-06) và đưa lên vị trí số 1 & số 2 đầu trang web.',
    },
    {
      id: 'dup-lo-28-anh-manh-tam-tre-tan-co-dien-phong-tra-2026',
      groupTitle: 'Lô 16 Ảnh Mành Tăm Tre Nghệ Thuật Tân Cổ Điển Phòng Trà · Phòng Khách · Thư Phòng (Liên Hoa Cửu Ngư, Khung Triện Nguyệt Môn, Hoa Điểu Đào Nguyên & Gia Hòa Vạn Sự Hưng – MT-TC-01 đến MT-TC-04)',
      keptImage: 'MT_TC_01_manh_tam_tre_lien_hoa_cuu_ngu_hd.jpg',
      removedCount: 0,
      removedExamples: [
        'Quy hoạch Bài Đăng MT-TC-01 (05 Ảnh + 01 Banner HD): Tuyệt tác Mành Tăm Tre Liên Hoa Thủy Mặc & Cửu Ngư Quần Hội (Thượng Thiện Nhược Thủy, Thiền Ý Liên Hoa, Liên Hoa Cửu Ngư, Bộ 3 bức Tây Hồ Liên Hoa & Bảng 06 mã Liên Hoa Y19–Y24)',
        'Quy hoạch Bài Đăng MT-TC-02 (03 Ảnh + 01 Banner HD): Bộ Sưu Tập Mành Tăm Tre Khung Triện Nguyệt Môn (Xuân Yến Đồ, Mộc Lan Dưới Trăng & Nguyệt Môn Bạch Mai Vân Mây)',
        'Quy hoạch Bài Đăng MT-TC-03 (03 Ảnh + 01 Banner HD): Mành Tăm Tre Khung Cửa Cổ Hoa Điểu · Đào Nguyên (Song Hỷ Đào Hoa, Song Yến Đào Hoa & Mã C203 Thủy Đình Giang Nam)',
        'Quy hoạch Bài Đăng MT-TC-04 (05 Ảnh + 01 Banner HD): Tranh Mành Tăm Tre Thư Pháp Cát Tường Gia Hòa Vạn Sự Hưng · Phú Quý Bạch Đầu · Tử Khí Đông Lai, Bộ 3 Bức Tam Bình Gốm Cổ (Gia Hòa – Bình An – Phú Quý) & Trúc Lâm Chim Sẻ',
      ],
      reason: 'Phân tách rõ ràng không trùng lặp bất kỳ file ảnh nào với 2 bài đăng mới MT-TC-05 & MT-TC-06, tạo thành trọn bộ 06 bộ sưu tập Mành Tăm Tre Nghệ Thuật (MT-TC-01 đến MT-TC-06) đồng bộ đầu trang.',
    },
    {
      id: 'dup-lo-12-anh-manh-truc-tu-duong-vach-chu-tho-phuc-duc-2026',
      groupTitle: 'Lô 12 Ảnh Tuyệt Tác Mành Tre Trúc & Vách Bình Phong Chữ Thọ Ngọc Tuyến Mới Nhất: Công Trình Nhà Thờ Họ · Từ Đường 3 Gian · Đình Chùa · Biệt Thự Ven Hồ & Bộ Tranh Thư Pháp Phúc – Đức · Chùa Một Cột · Salon Tóc Thanh Vân',
      keptImage: 'MT_NT_01_cong_trinh_nha_tho_tu_duong_ngoc_tuyen_hd.jpg',
      removedCount: 0,
      removedExamples: [
        'Quy hoạch Bài Đăng Số 1 (Mã MT-NT-01 – 06 Ảnh Công Trình Kiến Trúc): Tổ hợp 6 công trình Ngọc Tuyến Mành Che Nắng (Đình Chùa, Từ Đường, Nhà Cổ), Công trình Từ Đường 3 Gian lắp bộ 3 bức Tùng – Đầm Sen Chữ Phúc (福) – Trúc, 02 mẫu Vách Bình Phong Khung Cột Trúc Cật Già chạm Chữ Thọ Tròn (đã xử lý làm sạch watermark đơn vị khác & đóng khung Ngọc Tuyến HD) và Hệ 6 khoang Mành Trúc Đỏ Cánh Gián che hành lang Biệt Thự Ven Hồ',
        'Quy hoạch Bài Đăng Số 2 (Mã MT-NT-02 – 06 Ảnh Tuyệt Tác Mành Tranh Phong Thủy & Khắc Tên Riêng): Cặp mành trúc nâu đỏ vẽ Đầm Sen Hồng thư pháp Vàng Kim "PHÚC" & "ĐỨC", Mành tranh danh thắng "Chùa Một Cột – Liên Hoa Đài", Bộ đôi tranh mành treo tường đối xứng "Tùng Hạc – Trúc Hạc", Bộ ghép đôi đại cảnh "Tùng Trúc Hạc Hội Tụ", Bức "Trúc Lâm Sơn Thủy" và mẫu khắc tên thương hiệu riêng "Salon Tóc Thanh Vân"',
      ],
      reason: 'Đã biên tập nội dung phong cách sang trọng, cổ kính, đóng khung Typography HD kèm bảng giá niêm yết tại xưởng Ngọc Tuyến – Tuyến Hoa và đưa lên vị trí trang trọng nhất đầu website.',
    },
    {
      id: 'dup-lo-124-anh-bang-gia-vikosan-alyda-skysilk-tencel-eu-2026',
      groupTitle: 'Lô 124 Ảnh (Đã Viết Bài, Điền Bảng Giá Chi Tiết & Đóng Khung HD): Đệm Lò Xo Túi Vikosan 3 Sao · 5 Sao · VIP D\'luxe, Lụa Tencel Alyda® 7 Món, Sky Silk 60s, Ren Công Chúa, D-Dror, Dream World Thêu Trúc, Tencel EU & Kho Đệm',
      keptImage: 'DLX_VK_01_bang_gia_dem_lo_xo_vikosan_hd.jpg',
      removedCount: 7,
      removedExamples: [
        'Điền đầy đủ bảng giá theo từng kích thước (1m2×1m9, 1m5×1m9, 1m6×2m, 1m8×2m, 2m0×2m2) cho Đệm Lò Xo Túi Độc Lập Vikosan Standard 3 Sao (3*22: 3,48Tr–5,38Tr), Standard 5 Sao (5*22: 4,33Tr–6,60Tr) và VIP 5 Sao D\'luxe (VIP*30 dày 30cm: 6,08Tr–8,99Tr)',
        'Điền giá niêm yết & giá ưu đãi Tuyến Hoa cho trọn bộ Chăn Ga Gối Cưới Lụa Tencel Alyda® 7 Món (2.150.000đ/bộ), 17 mã Lụa Tencel Sky Silk 60s (1.150.000đ/bộ), 8 màu Ren Công Chúa Hàn Quốc (1.350.000đ/bộ), 4 màu Lụa Tencel D – Dror (1.450.000đ/bộ) và 6 màu Lụa Tencel Dream World Thêu Nhành Trúc (1.350.000đ/bộ)',
        'Bổ sung bài đăng & bảng giá Set Ga Gối Lụa Tencel EU kèm túi khóa kéo (Mã EUMD05–18: 390.000đ/set), Set Ga Gối Chần Bông Tổ Ong (550.000đ/set) và Bộ Đũi Xước 5 Món Kèm Chăn Hè (950.000đ/bộ)',
      ],
      reason: 'Đã tổng hợp toàn bộ 124 bức ảnh sản phẩm, điền bảng giá chi tiết theo từng kích thước ngay trên ảnh bìa HD (phông chữ Be Vietnam Pro sắc nét) và trên từng thẻ bài đăng.',
    },
    {
      id: 'dup-lo-21-anh-manh-tre-truc-phong-tho-phong-tra-2026',
      groupTitle: 'Lô 21 Ảnh Mới Nhất Vừa Tải Lên (Đã Xóa Sạch Watermark & Chỉnh Sửa HD): Mành Tre Trúc Phòng Thờ Gia Tiên (Lưỡng Long Chầu Thọ, Chữ Hiếu, Vạn Cổ Anh Linh, Hoa Sen Vàng) & Mành Trúc Nghệ Thuật Phòng Trà – Phòng Khách (Liên Hoa Cửu Ngư, Tùng Hạc, Mẫu Đơn, Hoa Mai Đỏ)',
      keptImage: 'MT_PT_01_manh_truc_phong_tho_hd.jpg',
      removedCount: 0,
      removedExamples: [
        'Xóa sạch toàn bộ chữ chìm chéo ("Mành tre trúc Hồng Dương") và logo góc dưới bên phải trên cả 21 mẫu Mành Tre Trúc Phòng Thờ & Phòng Khách, tái tạo bộ ảnh Studio HD sắc nét mang thương hiệu Xưởng Mành Tre Trúc Tuyến Hoa – Ngọc Tuyến',
        'Quy hoạch Nhóm Mành Tre Trúc Phòng Thờ Gia Tiên (07 mẫu): Bộ 3 tấm "Vạn Cổ Anh Linh – Âm Siêu Dương Thái" Hoa Sen Trắng, Bộ 3 tấm Bạch Liên Hoa, Mành nâu đỏ vẽ nhũ vàng "Lưỡng Long Chầu Chữ Thọ", Mành nâu cánh gián khắc Hoa Sen Vàng Kim, Mành nâu trầm vẽ Hoa Sen Vàng & Thư pháp chữ "HIẾU", Bộ 3 tấm vách ngăn "Tổ Tiên Công Đức – Chữ Hiếu" và Mành vàng óng Đầm Sen Hồng thơ thư pháp',
        'Quy hoạch Nhóm Mành Tre Trúc Nghệ Thuật Phòng Trà & Phòng Khách (14 mẫu): Liên Hoa Cửu Ngư (Hoa Sen, Chim Bói Cá & Đàn Cá Koi), Hoa Mai Đỏ & Đôi Bướm, Đèn Lồng Đỏ Hoa Đào, Phố Cổ Giang Nam Hồ Sen, Thủy Mặc Sơn Thủy Tùng Hạc Diên Niên, Hoa Mẫu Đơn Hồng Phú Quý, Độc Liên Hồng, Song Hạc Đào Nguyên, Song Liên Cá Chép, Sơn Thủy "Bình An", Hồ Sen Núi Non Mặt Trời Đỏ, Thiết kế riêng "Cửa Hàng Sâm Ngọc Linh", Bộ 3 tấm Viền Triện Hoa Mai Trắng Dưới Trăng và Đầm Sen Hồng Chim Bói Cá',
      ],
      reason: 'Đã chỉnh sửa hậu kỳ xóa sạch watermark đơn vị khác, đóng khung Typography Be Vietnam Pro sắc nét và đăng trọn bộ 21 mẫu Mành Tre Trúc Phòng Thờ & Phòng Trà ngay vị trí số 1 đầu trang web.',
    },
    {
      id: 'dup-lo-17-anh-kho-dem-cao-su-non-american-kim-cuong-good-luck-2026',
      groupTitle: 'Lô 17 Ảnh Kho Xưởng Đệm: Tổng Kho Đệm Cao Su Non American & King Sleep (9 Ảnh) + Đệm Kim Cương Mặt Chần Good Luck, Kim Cương Plaza Airy, Chần Múi Lông Vũ & Gấm Đỏ (8 Ảnh)',
      keptImage: 'KXD_AM_01_cao_su_non_american_hd.jpg',
      removedCount: 2,
      removedExamples: [
        'Lọc bỏ 01 ảnh nháp bị vẽ vệt bút đỏ hình chữ V đè lên mặt đệm (1792918003065...jpg trùng 100% góc chụp với bản sạch 1792918003040...jpg xếp 4 tấm đệm mặt chần xám than bậc thang)',
        'Lọc bỏ 01 ảnh chụp trùng góc lồng thang nâng hàng inox chứa 15 tấm đệm Cao Su Non American tại xưởng (1792915509224...jpg trùng góc với 1792915509174...jpg)',
        'Đóng khung Typography HD Be Vietnam Pro sắc nét cho 04 bài đăng Đệm đầu trang: KXD-TH-01 (Tổng Kho Đệm Cao Su Non American & King Sleep), DKC-TH-01 (Đệm Kim Cương Mặt Chần Good Luck & Plaza Airy), DLV-TH-01 (Đệm Chần Múi Lông Vũ Dày 18–20cm) và DGD-TH-01 (Đệm Gấm Đỏ Phòng Cưới & Gấm Xám Lá Phong)',
      ],
      reason: 'Lọc bỏ 01 ảnh dính nét vẽ bút đỏ và 01 góc chụp trùng lồng thang nâng hàng, giữ lại 15 góc chụp sắc nét nhất.',
    },
    {
      id: 'dup-lo-18-anh-typography-hd-ngoc-tuyen-everhome-rem-bat-2026',
      groupTitle: 'Lô 18 Ảnh Mới Tải Lên (Đã Chỉnh Sửa Phông Chữ Be Vietnam Pro Sắc Nét): Cửa Hàng Ngọc Tuyến, Đệm Lò Xo & Cao Su Everhome, Rèm Tổ Ong, Rèm Cuốn & Bạt Tự Cuốn',
      keptImage: 'SR_NT_01_cua_hang_ngoc_tuyen_typography_hd.jpg',
      removedCount: 0,
      removedExamples: [
        'Phục chế & làm nét hoàn toàn biển hiệu Cửa Hàng Chăn Ga Gối Đệm Ngọc Tuyến (IMG_5432.PNG): Xóa sạch các chữ AI bị nhòe lỗi ("KIM ĐOAN", "Số điện thogi", "03447ET528", "SVER HONG") và thay bằng phông chữ Be Vietnam Pro chuẩn: "CỬA HÀNG CHĂN GA GỐI ĐỆM NGỌC TUYẾN – ĐẠI LÝ CẤP 1 SÔNG HỒNG • EVERHOME • EVERON • KYMDAN – ĐT: 0344.727.528"',
        'Chỉnh sáng, khử ám màu và đóng khung Typography HD sắc nét cho 05 ảnh Đệm Lò Xo Everhome (IMG_5413 Gold 3 Viền, IMG_5416 Pillow Top, IMG_5422 Luxury, IMG_5415 Lò xo túi, IMG_5408 Kho lõi lò xo) & 03 ảnh Nệm Cao Su Thiên Nhiên Everhome (IMG_5412, IMG_5410, IMG_5411)',
        'Đóng khung Typography HD rõ giá & thông số cho 02 ảnh Vách Rèm Tổ Ong Cửa Vòm (IMG_5433, IMG_5434), 04 ảnh Rèm Cuốn Văn Phòng (IMG_5435, IMG_5436, IMG_5437, IMG_5438) và 03 ảnh Bạt Tự Cuốn Lò Xo (IMG_5454, IMG_5457, IMG_5458)',
      ],
      reason: 'Chỉnh sửa hậu kỳ toàn bộ 18 bức ảnh vừa tải lên với phông chữ Be Vietnam Pro in đậm sắc nét, bố cục sang trọng và đưa cả 06 bài đăng lên vị trí đầu tiên của website.',
    },
    {
      id: 'dup-lo-18-anh-chieu-may-nicolas-rem-cuon-showroom-2026',
      groupTitle: 'Lô 18 Ảnh Trước: Chiếu Mây Ngải Cứu Lót Lưới 3D NICOLAS Nature Home (16 Ảnh), Rèm Bạt Cuốn Lưới Hiên Nhà (IMG_5470) & Showroom Tuyến Hoa',
      keptImage: 'chieu_may_dieu_hoa_tuyen_hoa.png',
      removedCount: 5,
      removedExamples: [
        'Lọc bỏ 05 bức ảnh chụp lặp góc chéo của bộ Chiếu Mây Điều Hòa NICOLAS Nature Home trải trên giường da kem (IMG_5521, IMG_5524, IMG_5526, IMG_5528, IMG_5530 trùng bố cục với IMG_5523 & IMG_5529)',
        'Quy hoạch các góc chụp đặc sắc nhất của Chiếu Mây NICOLAS Nature Home (IMG_5508, IMG_5509, IMG_5510, IMG_5511 phòng mẫu & rừng trúc; IMG_5519 túi xách xanh navy; IMG_5520, IMG_5522, IMG_5527, IMG_5531 cận cảnh lưới 3D & đai chun NICOLAS LUXURY) vào bài đăng đầu trang CM-TH-01',
        'Quy hoạch ảnh thực tế Rèm Bạt Cuốn Lưới Đen Nâu Xuyên Sáng lắp dưới hiên mái ngói đỏ (IMG_5470.JPG) vào bài đăng BC-TH-01 và ảnh toàn cảnh mặt tiền Showroom Chăn Ga Gối Đệm Tuyến Hoa số 365 vào bài đăng SR-TH-01',
      ],
      reason: 'Từ 18 bức ảnh vừa tải lên, hệ thống đã lọc 5 góc chụp trùng lặp trên giường mẫu và biên tập thành 03 bài đăng chuyên nghiệp ngay đầu trang web kèm bảng giá chi tiết.',
    },
    {
      id: 'dup-lo-12-anh-everhome-cao-su-lo-xo-showroom-2tang-2026',
      groupTitle: 'Lô 12 Ảnh Trước: Nệm Cao Su 100% Thiên Nhiên Everhome, Đệm Lò Xo Gold 3 Viền · Lò Xo Túi Cuộn & Showroom 2 Tầng',
      keptImage: 'dem_cao_su_everhome_tuyen_hoa.png',
      removedCount: 6,
      removedExamples: [
        'Loại bỏ 02 bản sao trùng lặp 100% mã MD5 của ảnh Tòa nhà 2 tầng Showroom Tuyến Hoa (Gemini_Generated_Image_v2fukev2fukev2fu (1).png & (2).png), giữ 01 bản gốc sắc nét nhất cho bài đăng SR-TH-02',
        'Chỉnh sáng, cân bằng trắng và quy hoạch 04 ảnh Nệm Cao Su 100% Thiên Nhiên Everhome (IMG_5405 banner cấu tạo 2 mặt lỗ, IMG_5412 phôi chân vuông, IMG_5410 & IMG_5411 lô phôi cao su tại kho) vào bài đăng DCS-EH-01',
        'Chỉnh sáng và quy hoạch 05 ảnh Đệm Lò Xo Gold 3 Viền & Lò Xo Túi Cuộn Hút Chân Không Everhome (IMG_5413 Gold 3 Viền, IMG_5415 giường tân cổ điển, IMG_5406, IMG_5407 & IMG_5408 kho lò xo) vào bài đăng DLX-EH-01',
      ],
      reason: 'Biên tập trọn vẹn 12 ảnh Everhome & Showroom 2 Tầng: lọc bỏ các file trùng lặp và tách từng góc chụp thực tế kèm chú thích chi tiết.',
    },
    {
      id: 'dup-lo-18-anh-alyda-theu-hoang-gia-ren-cong-chua-2026',
      groupTitle: 'Lô 18 Ảnh Trước: BST Chăn Ga Gối Lụa Tencel Alyda® 7 Món Thêu Hoàng Gia (Mẫu Đơn, Versailles, Vương Miện, Báo Gấm, Đàn Bướm)',
      keptImage: '1792915211500_4373635352308930219_4373635352308930219_04e295b3aa5b354be1569c1d47ab183e_3f6b8135.jpg',
      removedCount: 0,
      removedExamples: [
        'Phân nhóm theo đúng họa tiết thêu đối xứng: Nhóm Hoa Mẫu Đơn Phú Quý 3 màu (Đỏ, Xanh Cổ Vịt, Xanh Tím Than – CGL-AL-01), Nhóm Cổ Điển Versailles & Baroque 3 mẫu (CGL-AL-02), Nhóm Vương Miện Hoàng Gia 3 màu (CGL-AL-03), Nhóm Báo Gấm Luxury 2 màu (CGL-AL-04), Nhóm Hoa Thiên Nhiên & Đàn Bướm 5 mẫu (CGL-AL-05)',
        'Bổ sung phiên bản màu Xanh Than Ghi Chì của họa tiết Cung Đình LT 28 (1792915211751...) vào bộ chọn màu của bài đăng CGL-LT-28 để khách xem đủ 2 màu Đỏ & Xanh Than trên cùng 1 thẻ',
      ],
      reason: 'Quy hoạch các bức ảnh Alyda® thành các bộ sưu tập đồng nhất họa tiết thêu, giúp khách hàng bấm chọn đổi màu trực tiếp ngay trên từng thẻ sản phẩm.',
    },
    {
      id: 'dup-lo-chan-ga-goi-lua-tencel-alyda-skysilk-18-anh',
      groupTitle: 'Lô 18 Ảnh Mới Tải Lên: Bộ Chăn Ga Gối Cưới Lụa Tencel Alyda® LT 28 (7 Món) & Bộ Sưu Tập 17 Mã Màu Lụa Tencel Sky Silk',
      keptImage: '1792915211423_4373635352308930219_4373635352308930219_72e61c228464506313c098328bfdea78_43281348.jpg',
      removedCount: 0,
      removedExamples: [
        'Quy hoạch thông minh 18 ảnh vừa tải lên thành 06 bài đăng chuyên sâu theo Tông Màu Phong Thủy & Phòng Cưới (CGL-LT-28, CGL-SK-01, CGL-SK-02, CGL-SK-03, CGL-SK-04, CGL-SK-05)',
        'Chú thích rõ 02 cặp mã màu chụp cùng 1 phòng mẫu (SKY338 ≈ SKY26 tông Xanh Ghi Băng & SKY362 ≈ SKY7 tông Xanh Cổ Vịt Lục Bảo) ngay trong bộ chọn màu để khách dễ đối chiếu mã số',
      ],
      reason: 'Giữ nguyên vẹn 100% cả 18 mã màu chăn ga gối Lụa Tencel (LT 28 & 17 mã SKY) nhưng gom gọn theo 6 bảng màu sang trọng để khách dễ chọn màu, không làm rối trang web.',
    },
    {
      id: 'dup-lo-dem-moi-internet-2026',
      groupTitle: 'Bộ 09 Ảnh Mẫu Đệm Mới Tải Từ Internet: Sông Hồng Back Essential Gen 4, Kim Cương Happy Gold, Everon Artemis, Liên Á L\'A Dome & Hanvico Nano',
      keptImage: 'dem_song_hong_back_essential_1.png',
      removedCount: 0,
      removedExamples: [
        'Tải trực tiếp 09 ảnh sản phẩm độ phân giải cao (PNG/JPG) của 05 dòng đệm mới nhất trên thị trường Việt Nam kèm thông số kỹ thuật và bảng giá niêm yết chính hãng',
        'Quy hoạch thành 05 bài đăng quảng cáo chuyên sâu (DSH-BE-01, DKC-HG-01, DEV-AT-01, DLA-LD-01, DHV-NN-01) với 05 ảnh đại diện chính và 04 ảnh góc chụp mặt cắt cấu tạo bên trong',
      ],
      reason: 'Cập nhật đầy đủ thông số kỹ thuật, giá hãng đối chiếu giá ưu đãi tại Tổng Kho Tuyến Hoa (chiết khấu 25%–40%) và bài viết quảng cáo Facebook/Zalo sẵn sàng đăng ngay.',
    },
    {
      id: 'dup-lo-24-anh-rem-cau-vong-ngoc-tuyen',
      groupTitle: 'Lô 24 Ảnh Mới Tải Lên: Rèm Cầu Vồng Ngọc Tuyến, Cầu Thang Thông Tầng & Khảo Sát View Hồ',
      keptImage: '20261017_162136_c08f9065.jpg',
      removedCount: 20,
      removedExamples: [
        'Loại bỏ 10 bản sao trùng lặp (- Copy, - Copy (2), - Copy (3)...) của ảnh Anh Tuyến nghiệm thu Rèm cầu vồng cầu thang (1792658171609_..._745ccdff... – giữ 1 bản chuẩn từ 11 file)',
        'Loại bỏ 07 bản sao trùng lặp (- Copy, - Copy (2), - Copy (3)...) của ảnh Rèm cầu vồng Ngọc Tuyến lắp cửa sổ khung Inox (1792658171440_..._79d52b2d... – giữ 1 bản chuẩn từ 8 file)',
        'Loại bỏ 02 bản sao trùng lặp (- Copy, - Copy (3)) của ảnh Anh Tuyến đeo mic khảo sát cửa sổ nhôm kính lớn view hồ (1792658171296_..._f85acd8d... – giữ 1 bản chuẩn từ 3 file)',
        'Loại bỏ 01 bản sao trùng lặp (- Copy - Copy - Copy - Copy) của ảnh Rèm cầu vồng phòng học & phòng ngủ nội thất hiện đại (1792658171720_..._3b14bddb... – giữ 1 bản chuẩn từ 2 file)',
      ],
      reason: 'Từ 24 file ảnh tải lên bị nhân bản nhiều lần trong thư mục máy tính, hệ thống đã lọc sạch 20 bản Copy trùng lặp và biên tập thành 04 bài đăng chuẩn mực ngay đầu trang.',
    },
    {
      id: 'dup-video-showroom-3tang-2026',
      groupTitle: 'Lô 04 Video & 05 Ảnh Mới (Showroom 3 Tầng, Rèm Tự Động & Ảnh Ngoài Lề)',
      keptImage: 'IMG_5314_ae0205c4.PNG',
      removedCount: 7,
      removedExamples: [
        '03 Video cắt lẻ (0:09s) trùng lặp 100% với Video tổng hợp (Cảnh Flycam Tầng 1, Cảnh Livestream Sofa Tầng 2 & Cảnh Công nghệ Tầng 3)',
        'Cắt bỏ đoạn ghép 4 ảnh tĩnh đầu video (0:00–0:12), các cảnh ghép giải trí ngoài lề (0:35–0:51) và 2 giây màn hình đen logo CapCut cuối video',
        'Loại bỏ 01 ảnh chế mạng xã hội không liên quan (865634088_..._n.png) & 01 ảnh selfie cận mặt thô (20261026_115655.jpg)',
        'Gộp 02 ảnh mặt tiền Showroom trùng lặp với bài đăng SR-TH-01 đã có sẵn trên hệ thống',
      ],
      reason: 'Chắt lọc giữ lại nội dung đắt giá nhất: Tổ hợp Showroom 3 Tầng Năng Lượng Mặt Trời, Hệ Rèm Vải & Rèm Cầu Vồng Tự Động điều khiển Remote và Video Anh Tuyến trực tiếp thi công.',
    },
    {
      id: 'dup-lo-dem-moi-16-anh',
      groupTitle: 'Lô 16 Ảnh Thực Tế Đệm Kim Cương Mặt Chần, TH VICUNA & Đệm Gấp 2 Chần Múi Dày 18–20cm',
      keptImage: '1792918016482_4373635352308930219_4373635352308930219_4312b35fb8fb2294dae9814c0fd63b76_efca6d23.jpg',
      removedCount: 0,
      removedExamples: [
        'Phân nhóm thông minh 16 ảnh thành 06 bài đăng chuyên sâu theo từng dòng đệm (Chần Múi Lông Vũ, Kim Cương Mặt Chần, TH VICUNA 5 Sao, Chần Múi Kẻ Caro, Gấm Đỏ Phòng Cưới & Phôi Đệm Cao Su Tổng Hợp Tại Xưởng)',
        'Gộp các góc chụp nghiêng, chụp cận bản lề và chụp chồng kiện tại kho vào mục "Góc chụp thực tế khác" của từng bài để trang web gọn gàng, không bị lặp bài đăng',
      ],
      reason: 'Giữ trọn 16 góc chụp thực tế sắc nét nhưng quy hoạch gọn thành 6 bài đăng chuẩn báo giá, giúp khách xem dễ so sánh từng dòng đệm.',
    },
    {
      id: 'dup-showroom-2tang',
      groupTitle: 'Tòa Nhà 2 Tầng Showroom Tuyến Hoa & Ảnh Phố Trống Gốc',
      keptImage: 'Gemini_Generated_Image_v2fukev2fukev2fu_6f3f19ae.png',
      removedCount: 3,
      removedExamples: [
        'Gemini_Generated_Image_v2fukev2fukev2fu (1).png (Trùng 100% mã MD5)',
        'Gemini_Generated_Image_v2fukev2fukev2fu (2).png (Trùng 100% mã MD5)',
        '20261025_061025.jpg (Ảnh nền đường phố trống trước khi ghép tòa nhà)',
      ],
      reason: 'Giữ lại 01 bức ảnh tòa nhà 2 tầng Showroom Tuyến Hoa sắc nét nhất, loại bỏ 2 bản sao trùng hệt và 1 ảnh phố trống.',
    },
    {
      id: 'dup-chieu-may',
      groupTitle: 'Bộ Ảnh Chiếu Mây Điều Hòa Lót Lưới 3D & Ngải Cứu Tự Nhiên',
      keptImage: 'chieu_may_dieu_hoa_tuyen_hoa.png',
      removedCount: 9,
      removedExamples: [
        '4 ảnh chụp trùng góc chiếu mây trải trên giường bọc nệm kem + túi xách xanh',
        '3 ảnh chụp lặp góc cận cảnh mặt dưới lưới tổ ong 3D & tem mác',
        '2 ảnh chụp lặp góc xếp gấp chiếu mây trên bề mặt mây đan',
      ],
      reason: 'Tổng hợp thành 01 bảng ảnh chú thích chi tiết mặt mây tự nhiên, mặt lưới 3D và bảng giá theo 3 kích thước giường.',
    },
    {
      id: 'dup-dem-everhome',
      groupTitle: 'Bộ Ảnh Đệm Lò Xo Túi & Đệm Cao Su Thiên Nhiên Everhome Tại Kho',
      keptImage: 'dem_lo_xo_everhome_tuyen_hoa.png',
      removedCount: 4,
      removedExamples: [
        '2 ảnh chụp trùng góc lô Đệm Lò Xo Túi Everhome hút chân không cuộn tròn',
        '2 ảnh chụp lặp góc kiện Đệm Cao Su 100% Thiên Nhiên Everhome bọc nilon',
      ],
      reason: 'Chọn lọc các góc chụp rõ tem mác chính hãng Everhome nhất để viết 2 bài đăng chuyên biệt cho Đệm Lò Xo và Đệm Cao Su.',
    },
    {
      id: 'dup-rem-bat',
      groupTitle: 'Ảnh Rèm Vải Phòng Ngủ Master & Bạt Tự Cuốn Kẻ Sọc Xanh Trắng',
      keptImage: 'IMG_5282_af0ccdef.JPG',
      removedCount: 2,
      removedExamples: [
        'IMG_5282 (1).JPG (Trùng 100% mã MD5 với IMG_5282.JPG)',
        'Ảnh trùng góc chụp Bạt Tự Cuốn kẻ sọc xanh trắng hiên nhà',
      ],
      reason: 'Loại bỏ hoàn toàn các file ảnh nhân bản trùng mã MD5 trên toàn bộ danh mục sản phẩm.',
    },
  ] as DeduplicatedImageGroup[],
};

export const MARKET_PRICE_SUMMARY_TABLE: MarketPriceSummaryRow[] = [
  {
    id: 'mp-to-hop-nha-may-showroom-may-rem-chan-ga-goi-dem-ngoc-tuyen',
    productGroup: '1. Nhà Máy Sản Xuất & Showroom Ngọc Tuyến – May Gia Công Rèm Cửa, Chăn Ga Gối Đệm',
    specification: 'Rèm vải (600k/m) · Rèm cầu vồng (520k/m²) · Rèm cuốn (280k/m²) · Mành trúc (220k–340k/m²) · Bạt cuốn (220k/m²) · Chăn Ga Gối Đệm giá xuất xưởng',
    marketPrice: 'Chiết khấu 25% – 40%',
    storePrice: 'Giá Gốc Nhà Máy',
    warrantyAndService: 'Sản xuất trực tiếp trên dây chuyền công nghiệp, đội xe tải Ngọc Tuyến giao lắp tận nơi, BH 5–12 năm',
  },
  {
    id: 'mp-xuong-san-xuat-tuong-truyen-thong-ngoc-tuyen-chum-sanh',
    productGroup: '2. Xưởng Sản Xuất Tương Truyền Thống Ngọc Tuyến – Tinh Hoa Ẩm Thực Việt',
    specification: 'Chai Tương Truyền Thống 500ml (65.000đ) · Bình Lục Giác Quà Biếu 750ml (120.000đ) · Thùng Đại Lý / Nhà Hàng 10–20 Chai (Giá sỉ tận xưởng)',
    marketPrice: '80.000đ – 180.000đ',
    storePrice: '65.000đ – 120.000đ',
    warrantyAndService: '100% đỗ tương vàng phơi nong & nếp cái hoa vàng ủ chum sành tự nhiên, không chất bảo quản',
  },
  {
    id: 'mp-phong-rem-sanh-cuoi-combo-phong-cuoi-ngoc-tuyen',
    productGroup: '1. Phông Rèm Sảnh Cưới · Khánh Tiết & Combo Phòng Cưới Hoàng Gia "Ngọc Tuyến ❤ Lê Hoa"',
    specification: 'Phông voan lụa 3D xếp ly + Khăn bàn gấm & Nơ ghế sảnh tiệc (380k–550k/m²) · Combo Chăn Ga Gối Đệm & Màn Khung Phòng Cưới (3,95Tr–8,90Tr)',
    marketPrice: '520k/m² – 12,50Tr',
    storePrice: '380k/m² – 8,90Tr',
    warrantyAndService: 'May đo tại xưởng Ngọc Tuyến – Tuyến Hoa, khảo sát & thi công trọn gói sảnh tiệc + lắp tận phòng cưới',
  },
  {
    id: 'mp-to-hop-showroom-flagship-3-tang-ngoc-tuyen-tuyen-hoa',
    productGroup: '2. Tổ Hợp Showroom Flagship 3 Tầng Lô Góc 2 Mặt Tiền Ngọc Tuyến – Tuyến Hoa (Chợ Cháy)',
    specification: 'Tầng 1: Tổng kho Đệm Lò Xo · Cao Su · Bông Ép | Tầng 2: Chăn Ga Lụa Tencel & Phòng Cưới | Tầng 3: Xưởng Phông Rèm – Mành Trúc – Rèm Tổ Ong',
    marketPrice: 'Chiết khấu 25% – 40%',
    storePrice: 'Giá Gốc Tại Xưởng',
    warrantyAndService: 'Tòa nhà 3 tầng lô góc Chợ Cháy – Ứng Hòa – Hà Nội, miễn phí đo đạc & giao lắp tận nhà',
  },
  {
    id: 'mp-chan-he-thu-lua-tencel-gam-jacquard-5-mon',
    productGroup: '1. Bộ Chăn Hè Thu Lụa Tencel Gấm Jacquard 5 Món Chần Bông Đính Nút (22 Màu Mới)',
    specification: '01 Chăn hè thu chần đính nút 2m×2m3 + 01 Ga lụa (bo chun/phủ) + 02 Vỏ gối nằm 48×74cm + 01 Vỏ gối ôm / tựa',
    marketPrice: '1,95Tr – 2,55Tr / bộ',
    storePrice: '1,25Tr – 1,45Tr / bộ',
    warrantyAndService: 'Lụa Tencel Modal 60s dệt hoa nổi Jacquard mát lạnh, tặng túi xách quà biếu & miễn phí giao',
  },
  {
    id: 'mp-dem-lo-xo-elan-vip-elannova-vimatt',
    productGroup: '2. Đệm Lò Xo Túi ELAN VIP III · ELANNOVA & Lò Xo Túi Cuộn VIMATT 1 Mặt',
    specification: 'ELAN VIP III Pillow Top 30cm (5,25Tr–7,85Tr) · Lò xo túi ELANNOVA & VIMATT (3,35Tr–5,85Tr) · Liên kết ELANNOVA (2,45Tr–3,95Tr)',
    marketPrice: '3,50Tr – 11,20Tr',
    storePrice: '2,45Tr – 7,85Tr',
    warrantyAndService: 'Đại lý cấp 1 ELAN (Since 1990), giảm 30% tại kho, tặng ga gối, BH 7–10 năm',
  },
  {
    id: 'mp-dem-nano-foam-bong-ep-see-elan',
    productGroup: '2. Đệm Nano Foam Massage & Đệm Bông Ép Vỏ Chần SEE01 · SEE05 – ELAN',
    specification: 'Nano Foam Massage (2,65Tr–3,95Tr) · Bông ép gấp 2 vỏ chần SEE01/SEE05 (1,95Tr–2,85Tr) · Gấp 3 vỏ gấm ELAN (1,45Tr–2,35Tr)',
    marketPrice: '2,10Tr – 5,65Tr',
    storePrice: '1,45Tr – 3,95Tr',
    warrantyAndService: 'Phôi bông kháng khuẩn & Foam massage cột sống chính hãng ELAN, BH 5–7 năm',
  },
  {
    id: 'mp-giay-dan-tuong-tranh-3d-ngoc-tuyen',
    productGroup: '3. Giấy Dán Tường Hàn Quốc · Tranh Lụa 3D & Cót Tre Đan Ngọc Tuyến',
    specification: 'Giấy Hàn Quốc (65k–95k/m² cả dán · Cuộn 16,5m²: 850k–1.250k) · Tranh lụa 3D (180k–250k/m²) · Cót tre & Phòng thờ (85k–160k/m²)',
    marketPrice: '110k – 380k / m²',
    storePrice: '65k – 250k / m²',
    warrantyAndService: 'Trọn gói keo sữa + keo bột Hàn Quốc & công thợ dán, hơn 2.500 mẫu, BH 5 năm',
  },
  {
    id: 'mp-manh-tam-tre-tan-co-dien-phong-tra-2026',
    productGroup: '4. Mành Tăm Tre Nghệ Thuật Tân Cổ Điển Phòng Trà · Phòng Khách (28 Mẫu Mới)',
    specification: 'Tam Liên Khung Triện · Cửa Sổ Bát Giác Lồng Chim · Liên Hoa Ngũ Ngư · Gia Hòa Vạn Sự Hưng',
    marketPrice: '390k – 520k / m²',
    storePrice: '260k – 360k / m²',
    warrantyAndService: 'Nan tăm tre dệt chỉ mịn, in UV 2 mặt bền màu, tặng thanh treo & ròng rọc kéo, BH 5 năm',
  },
  {
    id: 'mp-vach-binh-phong-manh-truc-tu-duong-ngoc-tuyen',
    productGroup: '2. Vách Bình Phong Trúc Chữ Thọ & Mành Trúc Từ Đường · Biệt Thự',
    specification: 'Mành trúc đỏ biệt thự (240k–280k) · Mành tranh Từ Đường 3 gian (280k–320k) · Vách trúc Chữ Thọ (450k–650k/m²)',
    marketPrice: '360k – 850k / m²',
    storePrice: '240k – 650k / m²',
    warrantyAndService: 'Chế tác thủ công cột trúc cật già, khảo sát & lắp đặt tận nơi, BH 5 năm',
  },
  {
    id: 'mp-manh-truc-thu-phap-phuc-duc-chua-mot-cot',
    productGroup: '3. Mành Trúc Thư Pháp "Phúc – Đức" · Chùa Một Cột & Khắc Tên Riêng',
    specification: 'Đầm Sen Phúc – Đức · Chùa Một Cột (280k/m²) · Cặp Tùng – Trúc Hạc (950k/cặp) · Vẽ tên Salon/Spa (300k/m²)',
    marketPrice: '420k – 520k / m²',
    storePrice: '280k – 320k / m²',
    warrantyAndService: 'Vẽ tay sơn dầu đa lớp bền màu 10 năm, tặng kèm ròng rọc đồng & dây kéo',
  },
  {
    id: 'mp-dem-lo-xo-tui-vikosan-3sao-5sao-vip',
    productGroup: '4. Đệm Lò Xo Túi Độc Lập Vikosan 3 Sao · 5 Sao · VIP D\'luxe',
    specification: 'Standard 3*22 (Dày 22cm) · Standard 5*22 (Dày 22cm) · VIP*30 (Dày 30cm)',
    marketPrice: '4,98Tr – 12,90Tr',
    storePrice: '3,48Tr – 8,99Tr',
    warrantyAndService: 'Chiết khấu 30% từ bảng giá hãng Vikosan, bảo hành 7 năm',
  },
  {
    id: 'mp-chan-ga-goi-lua-tencel-alyda-lt28',
    productGroup: '2. Bộ Chăn Ga Gối Cưới Lụa Tencel Alyda® 7 Món Thêu Hoàng Gia',
    specification: '1 Ga phủ + 1 Vỏ chăn có ruột + 4 Vỏ gối đầu + 1 Vỏ gối ôm (Đủ 18 mẫu thêu)',
    marketPrice: '3,20Tr – 4,20Tr / bộ',
    storePrice: '2,15Tr – 2,35Tr / bộ',
    warrantyAndService: 'Lụa Tencel thêu hoàng gia, tặng túi đựng & miễn phí giao',
  },
  {
    id: 'mp-chan-ga-goi-lua-tencel-sky-silk',
    productGroup: '3. Bộ Chăn Ga Gối Lụa Tencel Sky Silk 60s (Đủ 17 Mã Màu)',
    specification: 'Trọn bộ 5 món Lụa Tencel thêu nổi Sky Silk (SKY1 – SKY362)',
    marketPrice: '1,65Tr – 2,25Tr / bộ',
    storePrice: '1,15Tr – 1,35Tr / bộ',
    warrantyAndService: 'Mát lạnh tự nhiên, chống xù lông, đủ cỡ 1m6 / 1m8 / 2m2',
  },
  {
    id: 'mp-set-ga-goi-tencel-eu-eumd-to-ong',
    productGroup: '4. Set Ga Gối Lụa Tencel EU (EUMD) · Tổ Ong & Đũi Xước 5 Món',
    specification: 'Set 3 món EUMD05–18 (390k) · Chần bông tổ ong (550k) · Đũi xước 5 món (950k)',
    marketPrice: '580k – 1,45Tr / bộ',
    storePrice: '390k – 950k / bộ',
    warrantyAndService: 'Kèm túi khóa kéo TENCEL EU chính hãng, bo chun miễn phí',
  },
  {
    id: 'mp-chan-ga-goi-ren-cong-chua-han-quoc',
    productGroup: '5. Bộ Chăn Ga Gối Chần Bông Phối Ren Công Chúa Hàn Quốc (Đủ 8 Màu)',
    specification: 'Ga phủ rủ ren hoa 2 tầng + Chăn chần + 4 Vỏ gối bèo nhún (Tím, Hồng, Xanh Cốm, Xám, Cam Đào...)',
    marketPrice: '1,95Tr – 2,65Tr / bộ',
    storePrice: '1,35Tr – 1,55Tr / bộ',
    warrantyAndService: 'Chần quả trám êm ái, ren thêu cao cấp, sẵn đủ 08 màu Pastel',
  },
  {
    id: 'mp-chan-ga-goi-lua-tencel-dror-hoa-anh-dao',
    productGroup: '6. Bộ Lụa Tencel Thêu Chữ D – Dror Hoa Anh Đào & Dream World Thêu Trúc',
    specification: 'Ga chần quả trám + Chăn chần lụa + Vỏ gối thêu nổi (Xanh Rêu, Hồng Đất, Đỏ, Xám, Tím Than)',
    marketPrice: '1,95Tr – 2,95Tr / bộ',
    storePrice: '1,35Tr – 1,65Tr / bộ',
    warrantyAndService: 'Lụa Tencel 60s chần bông êm mát, thêu nổi sắc nét',
  },
  {
    id: 'mp-dem-song-hong-back-essential',
    productGroup: '3. Đệm Sông Hồng Back Essential Thế Hệ 4 (Dày 17–32cm)',
    specification: 'Bông tinh khiết kháng khuẩn + Memory Foam đàn hồi 98% (1m6 / 1m8)',
    marketPrice: '11,30Tr – 14,73Tr',
    storePrice: '6,75Tr – 8,85Tr',
    warrantyAndService: 'Chiết khấu 40% tại kho Tuyến Hoa, bảo hành 5 năm',
  },
  {
    id: 'mp-nem-cao-su-kim-cuong-lien-a',
    productGroup: '2. Nệm Cao Su Kim Cương Happy Gold & Liên Á L\'A Dome',
    specification: '100% Cao su thiên nhiên 5.000 lỗ thoáng & Mái vòm (1m6 / 1m8)',
    marketPrice: '6,84Tr – 16,29Tr',
    storePrice: '4,95Tr – 10,85Tr',
    warrantyAndService: 'Tặng bộ gối cao su + ga gối, bảo hành 12 năm',
  },
  {
    id: 'mp-dem-everon-artemis-hanvico-nano',
    productGroup: '3. Đệm Everon Artemis · Ceramic & Hanvico Nano Bạc',
    specification: 'Bông Advansa Đức, tia hồng ngoại Ceramic & Nano chống khuẩn',
    marketPrice: '3,95Tr – 10,40Tr',
    storePrice: '2,85Tr – 6,45Tr',
    warrantyAndService: 'Chống đau lưng, diệt 99% vi khuẩn, bảo hành 5 năm',
  },
  {
    id: 'mp-manh-truc-rem-go-biet-thu',
    productGroup: '4. Mành Trúc Tranh Đồng Quê & Rèm Sáo Gỗ Biệt Thự',
    specification: 'Mành tre trúc vẽ tranh Đôi Hạc / Mục Đồng & Rèm gỗ tự nhiên',
    marketPrice: '350k – 850k / m²',
    storePrice: '260k – 680k / m²',
    warrantyAndService: 'Nan trúc xử lý chống mối mọt, ròng rọc trợ lực bền 10 năm',
  },
  {
    id: 'mp-man-hop-thong-minh-van-go',
    productGroup: '2. Màn Hộp Thông Minh Vân Gỗ Thu Gọn Đầu Giường',
    specification: 'Hộp vân gỗ khắc Laser + Khung Inox 304 & 201 (1m6 / 1m8 / 2m)',
    marketPrice: '1,85Tr – 2,20Tr / bộ',
    storePrice: '1,35Tr – 1,55Tr / bộ',
    warrantyAndService: 'Xếp gọn 100% vào hộp gỗ trên tường, bảo hành 5 năm',
  },
  {
    id: 'mp-dem-gap2-chan-mui',
    productGroup: '3. Đệm Gấp 2 Chần Múi Lông Vũ & Caro (Dày 18–20cm)',
    specification: 'Thành vải bố cao cấp, mặt chần múi 3D (1m6 / 1m8 / 2m2)',
    marketPrice: '2,35Tr – 3,15Tr',
    storePrice: '1,75Tr – 2,15Tr',
    warrantyAndService: 'Êm như đệm khách sạn 5 sao, bảo hành 5 năm',
  },
  {
    id: 'mp-dem-kim-cuong-vicuna',
    productGroup: '2. Đệm Kim Cương Mặt Chần & TH VICUNA Luxury 5 Sao',
    specification: 'Bông tinh khiết kháng khuẩn & Luxury Sleep (1m6 / 1m8 / 2m2)',
    marketPrice: '2,45Tr – 3,35Tr',
    storePrice: '1,85Tr – 2,35Tr',
    warrantyAndService: 'Nguyên tem chính hãng, bảo hành 5–7 năm',
  },
  {
    id: 'mp-man-khung-18x20',
    productGroup: '3. Màn Khung Inox (1,8m × 2,0m)',
    specification: 'Giường đôi 1,8m × 2,0m (Đủ 4 màu)',
    marketPrice: '1.300.000đ / bộ',
    storePrice: '1.000.000đ / bộ',
    warrantyAndService: 'Bao lắp tận giường, bảo hành 3 năm',
  },
  {
    id: 'mp-chieu-may-dieu-hoa',
    productGroup: '4. Chiếu Mây Điều Hòa Lót Lưới 3D',
    specification: 'Kèm 2 vỏ gối mây & túi xách (1m6 / 1m8 / 2m2)',
    marketPrice: '650k – 850k / bộ',
    storePrice: '450k – 550k / bộ',
    warrantyAndService: 'Mây tự nhiên & sợi ngải cứu thoáng khí',
  },
  {
    id: 'mp-dem-lo-xo-everhome',
    productGroup: '5. Đệm Lò Xo Túi & Gold 3 Viền Everhome',
    specification: 'Lò xo túi độc lập & Gold 3 viền (1m6 / 1m8 / 2m2)',
    marketPrice: '3,8Tr – 5,95Tr',
    storePrice: '2,85Tr – 4,45Tr',
    warrantyAndService: 'Chính hãng Everhome, bảo hành 7–10 năm',
  },
  {
    id: 'mp-dem-cao-su-everhome',
    productGroup: '6. Nệm Cao Su 100% Thiên Nhiên Everhome',
    specification: 'Cao su nguyên khối kháng khuẩn (1m6 / 1m8 × 10cm)',
    marketPrice: '6,5Tr – 7,8Tr',
    storePrice: '4,85Tr – 5,45Tr',
    warrantyAndService: 'Tặng bộ gối cao su non, bảo hành 10 năm',
  },
  {
    id: 'mp-bat-tu-cuon-nang-mua',
    productGroup: '7. Bạt Tự Cuốn & Bạt Lưới Ban Công',
    specification: 'Kẻ sọc, hoa văn lá trúc, lưới đen xuyên sáng',
    marketPrice: '300k – 380k / m²',
    storePrice: '220k – 280k / m²',
    warrantyAndService: 'Trọn gói ống nhôm, lò xo tự cuốn & công lắp',
  },
  {
    id: 'mp-rem-to-ong-cua-luoi',
    productGroup: '8. Vách Rèm Tổ Ong Cửa Vòm & Cửa Lưới',
    specification: 'Ngăn lạnh điều hòa, cửa vòm cong & chống muỗi',
    marketPrice: '750k – 1.150k / m²',
    storePrice: '550k – 750k / m²',
    warrantyAndService: 'Gia công trực tiếp tại Xưởng Tuyến Hoa',
  },
  {
    id: 'mp-rem-cuon-van-phong',
    productGroup: '9. Rèm Cuốn Chống Nắng Văn Phòng 100%',
    specification: 'Màu ghi xám, xanh dương, kem vàng (Cả lắp)',
    marketPrice: '380k – 450k / m²',
    storePrice: '280k – 320k / m²',
    warrantyAndService: 'Cản nắng 100%, chống tia UV, bền 10 năm',
  },
  {
    id: 'mp-rem-vai-1lop',
    productGroup: '10. Rèm Vải Cản Nắng (1 Lớp & 2 Lớp)',
    specification: 'Rèm gấm cản nắng 100% & Rèm 2 lớp âm trần',
    marketPrice: '750k – 1.150k / m',
    storePrice: '600k – 850k / m',
    warrantyAndService: 'Trọn gói thanh treo & công lắp đặt',
  },
  {
    id: 'mp-rem-cau-vong',
    productGroup: '11. Rèm Cầu Vồng Hàn Quốc',
    specification: 'Lắp gọn lọt lòng cửa sổ',
    marketPrice: '650.000đ / m²',
    storePrice: '520.000đ / m²',
    warrantyAndService: 'Hộp máng nhôm tĩnh điện bền 10 năm',
  },
  {
    id: 'mp-dem-bong-ep',
    productGroup: '12. Đệm Bông Ép Gấp 3 & Đệm Gấm Đỏ Phòng Cưới',
    specification: 'Kim Cương / Vikosan / Sông Hồng / Everon / DER LAMOR',
    marketPrice: '1,65Tr – 3,15Tr',
    storePrice: '1,35Tr – 2,45Tr',
    warrantyAndService: 'Chính hãng 100%, bảo hành 5 năm',
  },
  {
    id: 'mp-bat-mai-xep',
    productGroup: '13. Mái Bạt Xếp & Mái Hiên Tay Khuỷu',
    specification: 'Bạt Hàn Quốc 3 lớp + Khung thép / Tay khuỷu',
    marketPrice: '420.000đ / m²',
    storePrice: '350.000đ / m²',
    warrantyAndService: 'Trọn gói cả khung sắt & công lắp',
  },
  {
    id: 'mp-tuong-ngoc-tuyen',
    productGroup: '14. Tương Ngọc Tuyến Thủ Công',
    specification: 'Chai 500ml & Bình quà biếu 750ml',
    marketPrice: '80k – 150k',
    storePrice: '65k – 120k',
    warrantyAndService: '100% đậu tương & nếp quê ủ chum sành',
  },
];

export interface CanopyPricingInput {
  modelCode: string;
  setsCount: number;
  includeWindowCurtainMeters?: number;
  tuongBottle500mlCount?: number;
  tuongGiftJarCount?: number;
}

export interface CanopyPricingResult {
  canopyUnitPrice: number;
  canopySubtotal: number;
  curtainUnitPrice: number;
  curtainSubtotal: number;
  tuongSubtotal: number;
  discountAmount: number;
  finalTotal: number;
  freeInstallation: boolean;
  summaryLine: string;
}

export const CANOPY_STANDARD_PRICE = 1000000; // 1.000.000đ / 1 bộ rộng 1,8m dài 2,0m
export const CURTAIN_STANDARD_PRICE_PER_M = 600000; // 600.000đ / 1m ngang cả lắp
export const TUONG_500ML_PRICE = 65000; // 65.000đ / chai thủy tinh 500ml
export const TUONG_GIFT_JAR_PRICE = 120000; // 120.000đ / bình lục giác quà biếu 750ml

export function calculateCanopyOrderTotal(input: CanopyPricingInput): CanopyPricingResult {
  const sets = Math.max(0, Math.floor(input.setsCount || 0));
  const curtainMeters = Math.max(0, Number(input.includeWindowCurtainMeters || 0));
  const bottles500 = Math.max(0, Math.floor(input.tuongBottle500mlCount || 0));
  const giftJars = Math.max(0, Math.floor(input.tuongGiftJarCount || 0));

  const canopySubtotal = sets * CANOPY_STANDARD_PRICE;
  const curtainSubtotal = Math.round(curtainMeters * CURTAIN_STANDARD_PRICE_PER_M);
  const tuongSubtotal = bottles500 * TUONG_500ML_PRICE + giftJars * TUONG_GIFT_JAR_PRICE;

  // Giảm 50.000đ/bộ nếu lắp từ 2 bộ màn khung trở lên
  const discountAmount = sets >= 2 ? sets * 50000 : 0;
  const finalTotal = Math.max(0, canopySubtotal + curtainSubtotal + tuongSubtotal - discountAmount);

  const parts: string[] = [];
  if (sets > 0) {
    parts.push(`${sets} bộ Màn khung 1,8m×2,0m (${input.modelCode})`);
  }
  if (curtainMeters > 0) {
    parts.push(`${curtainMeters}m Rèm cửa cản nắng`);
  }
  if (bottles500 > 0) {
    parts.push(`${bottles500} chai Tương Ngọc Tuyến 500ml`);
  }
  if (giftJars > 0) {
    parts.push(`${giftJars} bình Tương Ngọc Tuyến Lục Giác`);
  }

  return {
    canopyUnitPrice: CANOPY_STANDARD_PRICE,
    canopySubtotal,
    curtainUnitPrice: CURTAIN_STANDARD_PRICE_PER_M,
    curtainSubtotal,
    tuongSubtotal,
    discountAmount,
    finalTotal,
    freeInstallation: sets >= 1 || curtainMeters >= 1,
    summaryLine: parts.length > 0 ? parts.join(' + ') : 'Chưa chọn sản phẩm',
  };
}

export const OFFICIAL_WEBSITE_URL = 'https://tuyenhoa-weld.vercel.app/';
export const LINKED_AISTUDIO_APP_URL =
  'https://aistudio.google.com/apps/82df7f01-224f-40b4-a83c-01f40a7ff41b?showPreview=true&showAssistant=true';

export const ANNOTATED_PRODUCT_POSTS: AnnotatedProductPost[] = [
  // ===========================================================================
  // 0000-NEWEST-39-STAMPED-0344727528-PHOTOS-2027. CHUYÊN ĐỀ 39 ẢNH MỚI NHẤT ĐÃ ĐÓNG DẤU "NGỌC TUYẾN – TUYẾN HOA · ĐT/ZALO: 0344.727.528" & GHI CHÚ THÍCH TRỰC TIẾP LÊN TỪNG BỨC HÌNH:
  //   1. CT-REM-2027-04 (08 ẢNH): HỆ RÈM CẦU VỒNG HÀN QUỐC VÂN GỖ QUÁN CAFE / PHÒNG TRÀ, RÈM CẦU VỒNG IN TRANH 3D ĐÔI CHIM CÔNG PHÚ QUÝ, PHÒNG KHÁCH BÀN GHẾ GỖ GỤ & PHÒNG NGỦ GÓC CHỮ L
  //   2. CT-REM-2027-05 (17 ẢNH): RÈM VẢI 2 LỚP ÂM TRẦN CỬA VÒM & XANH CỔ VỊT, RÈM SÓNG ÂM VÀNG ĐỒNG ĐÈN CHÙM 3 VÒNG PHA LÊ, RÈM YẾM VÕNG 3 QUẢ TÂN CỔ ĐIỂN, RÈM VĂN PHÒNG & PHÒNG TIN HỌC TRƯỜNG HỌC
  //   3. CT-BAT-2027-01 (08 ẢNH): THI CÔNG HỆ BẠT TỰ CUỐN CHE NẮNG MƯA BAN CÔNG TRƯỜNG HỌC 2 TẦNG, HỆ 3 KHOANG RÈM CUỐN HIÊN MÁI KÍNH BIỆT THỰ & TRẢI THẢM ĐỎ KHÁNH TIẾT HỘI TRƯỜNG
  //   4. DG-NT-2027-02 (06 ẢNH): XƯỞNG MAY ĐO BỘ ĐỆM GHẾ GỖ DA BÒ CARAMEL, ĐỆM GẤM ĐỎ ĐÔ THÊU CHỮ THỌ VÀNG KIM, ĐỆM THÊU CÁ CHÉP HÓA RỒNG & SOFA GỖ SỒI GÓC CHỮ L
  // ===========================================================================
  {
    id: 'cong-trinh-rem-cau-vong-van-go-quan-cafe-tranh-3d-chim-cong-ngoc-tuyen-2027',
    code: 'CT-REM-2027-04',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom',
    title:
      '[Đóng Dấu Ngọc Tuyến – Tuyến Hoa 0344.727.528] Thi Công Hệ Rèm Cầu Vồng Hàn Quốc Vân Gỗ Quán Cafe & Phòng Trà, Rèm Cầu Vồng In Tranh 3D Đôi Chim Công Phú Quý & Phòng Khách Gỗ Gụ',
    shortTitle: 'Rèm Cầu Vồng Vân Gỗ Quán Cafe, Tranh 3D Chim Công & Phòng Khách Gỗ Gụ (08 Ảnh Đóng Dấu 0344.727.528)',
    priceDisplay: '380.000đ – 550.000đ / m²',
    marketPriceRange: '580.000đ – 850.000đ / m²',
    marketPriceNote:
      'Đơn giá xuất xưởng trọn gói theo m² hoàn thiện (đã bao gồm vải rèm cầu vồng Hàn Quốc 2 lớp dệt đan xen hoặc in UV 3D cao cấp, hộp máng nhôm hợp kim sơn tĩnh điện đồng màu, bộ đầu kéo trục bi siêu nhẹ & công thợ lắp đặt tận nơi).',
    marketPriceTiers: [
      {
        sizeOrOption: 'Rèm Cầu Vồng Hàn Quốc Vân Gỗ Nâu Đỏ · Nâu Cafe · Vàng Gỗ (Cản sáng 95% – 98%)',
        marketPrice: '580.000đ – 680.000đ / m²',
        storePrice: '420.000đ / m²',
        note: 'Chuyên dụng cho vách kính lớn quán cafe, phòng trà, phòng khách bàn ghế gỗ gụ & phòng ngủ góc chữ L',
      },
      {
        sizeOrOption: 'Rèm Cầu Vồng In Tranh 3D Phong Thủy Theo Yêu Cầu (Đôi Chim Công Phú Quý & Hoa Mẫu Đơn)',
        marketPrice: '750.000đ – 850.000đ / m²',
        storePrice: '550.000đ / m²',
        note: 'Công nghệ in UV 3D nổi khối sắc nét, bền màu trên 10 năm, vừa che nắng vừa làm bức tranh phong thủy',
      },
      {
        sizeOrOption: 'Combo Phòng Khách Truyền Thống (Rèm Vải Âm Trần Cửa Chính + Rèm Cầu Vồng Vân Gỗ Cửa Sổ)',
        marketPrice: '890.000đ / m ngang + 620.000đ / m²',
        storePrice: '600.000đ / m ngang + 380.000đ / m²',
        note: 'Phối màu nâu đồng đồng bộ với bàn ghế gỗ gụ, trần thạch cao đèn LED hắt vàng ấm cúng',
      },
    ],
    numericPrice: 420000,
    unitLabel: '1 m² rèm cầu vồng Hàn Quốc hoàn thiện cả lắp đặt',
    standardDimensions:
      'May đo chính xác theo từng ô cửa sổ lọt lòng hoặc vách kính lớn kịch trần | Hộp máng nhôm hợp kim sơn tĩnh điện 3 lớp | Bảo hành 36 tháng',
    mediaType: 'image',
    imageUrl:
      '/assets/aistudio/736981145_2518282531926751_8361434592126995760_n_f0b12d01.webp',
    secondaryImages: [
      '/assets/aistudio/737494827_2518282565260081_717836249612534780_n_5b806948.webp',
      '/assets/aistudio/737730267_2518282545260083_7333277187836390737_n_5dbb219d.webp',
      '/assets/aistudio/735945571_2517228518698819_7614038389517206192_n_70b43223.webp',
      '/assets/aistudio/736494883_2517228485365489_3142504686054635736_n_1f170238.webp',
      '/assets/aistudio/776077272_2559109134510757_851857911179159383_n_95f9657c.webp',
      '/assets/aistudio/776291436_2559109147844089_3502846574464691783_n_50ae0538.webp',
      '/assets/aistudio/597352596_2343890732699266_5409074168187055960_n_2dffd9c4.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/736981145_2518282531926751_8361434592126995760_n_f0b12d01.webp': {
        badge: 'Ảnh 01 · Rèm Cầu Vồng Vân Gỗ Nâu Đỏ Quán Cafe (Góc 1)',
        caption:
          'Hệ rèm cầu vồng Hàn Quốc vân gỗ nâu đỏ lắp kịch trần vách kính nhôm xingfa lớn tại không gian quán cafe – phòng trà sang trọng, bên cạnh chậu cây bàng Singapore xanh mát (Đã đóng dấu Ngọc Tuyến – Tuyến Hoa · ĐT/Zalo: 0344.727.528).',
      },
      '/assets/aistudio/737494827_2518282565260081_717836249612534780_n_5b806948.webp': {
        badge: 'Ảnh 02 · Góc Nghiêng Hệ Rèm Cầu Vồng Vân Gỗ Vách Kính Lớn',
        caption:
          'Góc chụp nghiêng tôn lên bề mặt dải vải vân gỗ đan xen lưới voan xuyên sáng phẳng phiu tuyệt đối, cản nắng hướng Tây tới 98% mà vẫn giữ trọn nét mộc mạc, ấm áp (LH: 0344727528).',
      },
      '/assets/aistudio/737730267_2518282545260083_7333277187836390737_n_5dbb219d.webp': {
        badge: 'Ảnh 03 · Toàn Cảnh Rèm Cầu Vồng Vân Gỗ Phối Bàn Ghế Gỗ Đệm Da',
        caption:
          'Góc chính diện hệ 2 khoang rèm cầu vồng Hàn Quốc vân gỗ nâu đỏ làm phông nền hoàn hảo phía sau bộ bàn ghế gỗ tự nhiên bọc đệm da nâu và nền gạch đỏ truyền thống (LH: 0344.727.528).',
      },
      '/assets/aistudio/735945571_2517228518698819_7614038389517206192_n_70b43223.webp': {
        badge: 'Ảnh 04 · Rèm Cầu Vồng In Tranh 3D Đôi Chim Công Phú Quý',
        caption:
          'Tuyệt tác rèm cầu vồng in tranh UV 3D phong thủy "Đôi Chim Công Phú Quý Bên Hoa Mẫu Đơn" lắp gọn trong hộc cửa sổ ngay dưới đèn tường hình chim công vàng rực rỡ (Giá xưởng 550.000đ/m² · LH: 0344727528).',
      },
      '/assets/aistudio/736494883_2517228485365489_3142504686054635736_n_1f170238.webp': {
        badge: 'Ảnh 05 · Phòng Khách Gỗ Gụ Phối Rèm Vải Âm Trần & Rèm Cầu Vồng',
        caption:
          'Giải pháp phối kết hợp chuẩn mực cho phòng khách bàn ghế gỗ gụ truyền thống: Rèm vải âm trần màu nâu đồng cho vách cửa lớn bên trái và Rèm cầu vồng nâu gỗ cho ô cửa sổ bên phải dưới trần thạch cao đèn LED vàng (LH: 0344.727.528).',
      },
      '/assets/aistudio/776077272_2559109134510757_851857911179159383_n_95f9657c.webp': {
        badge: 'Ảnh 06 · Rèm Cầu Vồng Nâu Cafe Vân Gỗ Lắp Khung Cửa Sổ',
        caption:
          'Cận cảnh góc nghiêng bộ rèm cầu vồng Hàn Quốc tông nâu cafe vân gỗ lắp gọn trên khung cửa sổ với các dải sáng – tối đan xen sắc nét (Giá xưởng 420.000đ/m² · LH: 0344727528).',
      },
      '/assets/aistudio/776291436_2559109147844089_3502846574464691783_n_50ae0538.webp': {
        badge: 'Ảnh 07 · Rèm Cầu Vồng Pilano Nâu Đồng Lắp Lọt Lòng Ô Cửa',
        caption:
          'Bộ rèm cầu vồng Hàn Quốc thương hiệu Pilano màu nâu đồng lắp lọt lòng ô cửa sổ vuông vức, hộp máng nhôm và thanh đáy đồng màu sang trọng (LH: 0344.727.528).',
      },
      '/assets/aistudio/597352596_2343890732699266_5409074168187055960_n_2dffd9c4.webp': {
        badge: 'Ảnh 08 · Bộ Đôi Rèm Cầu Vồng Vàng Nâu Gỗ Phòng Ngủ Góc Chữ L',
        caption:
          'Lắp đặt đồng bộ 02 bộ rèm cầu vồng Hàn Quốc màu vàng nâu gỗ cho 2 ô cửa sổ vuông góc chữ L trong phòng ngủ, giúp tiết kiệm diện tích và điều chỉnh ánh sáng dịu nhẹ (LH: 0344727528).',
      },
    },
    highlightTag: '08 Ảnh Đóng Dấu 0344.727.528 · Rèm Cầu Vồng Vân Gỗ & Tranh 3D',
    summary:
      'Bộ hồ sơ 08 bức ảnh thực tế đã được đóng dấu tên thương hiệu "NGỌC TUYẾN – TUYẾN HOA | CHỢ CHÁY, ỨNG HÒA", số điện thoại 0344.727.528 và ghi chú thích chi tiết trực tiếp trên từng bức hình: từ hệ Rèm Cầu Vồng Hàn Quốc vân gỗ nâu đỏ cho vách kính quán cafe – phòng trà, Rèm Cầu Vồng in tranh 3D Đôi Chim Công Phú Quý đến giải pháp phối hợp Rèm Cầu Vồng & Rèm Vải cho phòng khách gỗ gụ và phòng ngủ.',
    visualAnnotations: [
      {
        label: 'Đóng dấu trực tiếp tên & SĐT 0344.727.528 lên 100% bức hình',
        detail:
          'Mỗi bức ảnh đều có thanh tiêu đề thương hiệu Ngọc Tuyến – Tuyến Hoa kèm huy hiệu ĐT/Zalo 0344.727.528 ở phía trên và dòng chú thích tên sản phẩm, mã số, báo giá xưởng ở phía dưới.',
      },
      {
        label: 'Vải rèm cầu vồng Hàn Quốc vân gỗ & in UV 3D cao cấp',
        detail:
          'Chất liệu Polyester dệt đan xen 1 lớp vải cản nắng 95–98% và 1 lớp lưới voan kháng khuẩn; phiên bản tranh 3D Chim Công Phú Quý được in UV nổi khối không phai màu.',
      },
      {
        label: 'Phụ kiện hộp máng nhôm hợp kim & trục kéo bi trợ lực',
        detail:
          'Hộp rèm và thanh đáy bằng nhôm hợp kim sơn tĩnh điện đồng màu vân gỗ/nâu đồng, dây kéo dù lõi sợi chịu lực kéo êm nhẹ bằng 1 tay.',
      },
    ],
    specs: [
      { label: 'Mã chuyên đề', value: 'CT-REM-2027-04 (08 ảnh thực tế đã đóng dấu SĐT 0344.727.528)' },
      { label: 'Dòng sản phẩm', value: 'Rèm Cầu Vồng Hàn Quốc Vân Gỗ (Cafe/Phòng Trà/Phòng Ngủ) & Rèm Cầu Vồng Tranh 3D Chim Công' },
      { label: 'Độ cản sáng', value: '95% – 98% (Dòng Blackout vân gỗ & in UV 3D cao cấp)' },
      { label: 'Đơn giá tại xưởng', value: '380.000đ – 420.000đ/m² (Cầu vồng vân gỗ) | 550.000đ/m² (Cầu vồng tranh 3D)' },
      { label: 'Hotline / Zalo', value: '0344.727.528 (0344727528) – Khảo sát, mang mẫu tận nhà & lắp đặt miễn phí' },
    ],
    articleParagraphs: [
      'Chuyên đề CT-REM-2027-04 tập hợp 08 hình ảnh công trình rèm cầu vồng Hàn Quốc thực tế vừa được xưởng Ngọc Tuyến – Tuyến Hoa bàn giao và đóng dấu bản quyền thương hiệu kèm số điện thoại 0344.727.528 trực tiếp trên từng khung hình. Nổi bật mở đầu là hệ rèm cầu vồng vân gỗ nâu đỏ lắp kịch trần cho vách kính lớn tại quán cafe – phòng trà, tạo nên phông nền ấm áp hòa quyện cùng bộ bàn ghế gỗ đệm da và cây xanh nội thất.',
      'Điểm nhấn nghệ thuật đặc sắc trong bộ sưu tập là mẫu Rèm Cầu Vồng In Tranh 3D Phong Thủy "Đôi Chim Công Phú Quý Bên Hoa Mẫu Đơn" lắp ngay dưới đèn tường chim công vàng kim. Khi thả kín rèm, toàn bộ các dải vải ghép lại thành bức tranh phong thủy sống động, mang ý nghĩa vượng khí và phú quý cho gia chủ.',
      'Bên cạnh đó, Ngọc Tuyến – Tuyến Hoa còn mang tới giải pháp kết hợp đồng bộ Rèm Vải Âm Trần nâu đồng cùng Rèm Cầu Vồng nâu gỗ cho phòng khách bàn ghế gỗ gụ truyền thống, cũng như các mẫu rèm cầu vồng Pilano lắp lọt lòng ô cửa sổ phòng ngủ góc chữ L gọn gàng, tinh tế với giá gốc tại xưởng chỉ từ 380.000đ – 420.000đ/m².',
    ],
    facebookPostCopy: `🌟 [HÌNH ẢNH THỰC TẾ ĐÓNG DẤU BẢN QUYỀN 0344.727.528] RÈM CẦU VỒNG HÀN QUỐC VÂN GỖ QUÁN CAFE, TRANH 3D ĐÔI CHIM CÔNG PHÚ QUÝ & PHÒNG KHÁCH GỖ GỤ – XƯỞNG NGỌC TUYẾN – TUYẾN HOA 🌟
🌐 Xem trọn bộ 08 ảnh đã ghi chú thích & báo giá tại: https://tuyenhoa-weld.vercel.app/

✨ Trọn bộ 08 công trình Rèm Cầu Vồng Hàn Quốc cao cấp vừa được đội ngũ Ngọc Tuyến – Tuyến Hoa hoàn thiện:
1️⃣ Rèm Cầu Vồng Hàn Quốc Vân Gỗ Nâu Đỏ lắp vách kính lớn quán cafe – phòng trà (03 góc chụp thực tế): Cản nắng 98%, tôn vinh không gian gỗ sang trọng – Chỉ 420.000đ/m²!
2️⃣ Rèm Cầu Vồng In Tranh 3D Phong Thủy "Đôi Chim Công Phú Quý & Hoa Mẫu Đơn": In UV 3D sắc nét, vừa che nắng vừa làm tranh phong thủy – Chỉ 550.000đ/m²!
3️⃣ Combo Phòng Khách Bàn Ghế Gỗ Gụ & Phòng Ngủ Góc Chữ L: Phối hợp hoàn hảo giữa Rèm Vải Âm Trần nâu đồng và Rèm Cầu Vồng Pilano lọt lòng cửa sổ – Chỉ từ 380.000đ – 420.000đ/m²!

📍 Địa chỉ: Xưởng Rèm & Chăn Ga Gối Đệm Ngọc Tuyến – Tuyến Hoa (Chợ Cháy, Ứng Hòa, Hà Nội)
📞 Hotline / Zalo đặt lịch mang mẫu tận nhà miễn phí: 0344.727.528 (0344727528)`,
  },
  {
    id: 'cong-trinh-rem-vai-2-lop-cua-vom-song-am-yem-vong-tan-co-dien-ngoc-tuyen-2027',
    code: 'CT-REM-2027-05',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom',
    title:
      '[Đóng Dấu Ngọc Tuyến – Tuyến Hoa 0344.727.528] Bàn Giao 17 Công Trình Rèm Vải 2 Lớp Âm Trần Cửa Vòm & Xanh Cổ Vịt, Rèm Sóng Âm Đèn Chùm 3 Vòng, Rèm Yếm Võng Tân Cổ Điển & Rèm Phòng Tin Học',
    shortTitle: '17 Công Trình Rèm 2 Lớp Cửa Vòm, Sóng Âm Đèn Chùm, Yếm Võng & Phòng Tin Học (Đóng Dấu 0344.727.528)',
    priceDisplay: '480.000đ – 680.000đ / m ngang',
    marketPriceRange: '750.000đ – 1.250.000đ / m ngang',
    marketPriceNote:
      'Đơn giá xuất xưởng trọn gói theo mét ngang cửa hoàn thiện (đã bao gồm vải gấm cản nắng 100%, lớp voan lụa trắng nếu chọn hệ 2 lớp, thanh ray âm trần hoặc thanh suốt hợp kim nhôm, phụ kiện đai vén & công lắp đặt tận nơi).',
    marketPriceTiers: [
      {
        sizeOrOption: 'Rèm Vải Gấm 1 Lớp Ore / Âm Trần (Nâu Socola, Kem Vàng Cát, Xanh Dương Ngọc, Xanh Biển Nhạt, Phòng Tin Học)',
        marketPrice: '720.000đ – 850.000đ / m ngang',
        storePrice: '480.000đ / m ngang',
        note: 'Vải gấm dày dặn cản nắng 100%, giữ nhiệt điều hòa, miễn phí công lắp đặt cho gia đình & trường học',
      },
      {
        sizeOrOption: 'Rèm Vải Gấm Sóng Âm 1 Lớp Cao Cấp (Ghi Xám Vách Kính Lớn, Ghi Bạc Ánh Kim, Nâu Đồng, Văn Phòng Lãnh Đạo)',
        marketPrice: '800.000đ – 950.000đ / m ngang',
        storePrice: '520.000đ / m ngang',
        note: 'Định hình sóng âm thẳng tắp từ trần xuống sàn, ray bi trượt tiêu âm siêu mượt',
      },
      {
        sizeOrOption: 'Hệ Rèm Vải 2 Lớp Âm Trần Biệt Thự & Rèm Yếm Võng 3 Quả Tân Cổ Điển (Cửa Vòm Ghi Xám, Xanh Cổ Vịt, Nâu Đỏ Rượu Vang, Vàng Đồng Đèn Chùm)',
        marketPrice: '1.050.000đ – 1.250.000đ / m ngang',
        storePrice: '650.000đ – 680.000đ / m ngang',
        note: '01 lớp vải gấm cản sáng + 01 lớp voan lụa trắng hoặc may yếm võng đính tua rua ngọc thủ công',
      },
    ],
    numericPrice: 520000,
    unitLabel: '1 m ngang rèm vải hoàn thiện cả thanh treo & công lắp đặt',
    standardDimensions:
      'Chiều cao may đo kịch trần 2,7m – 3,2m | Độ nhún sóng chuẩn 2,5 – 2,7 lần | Bảo hành phụ kiện & đường may 36 tháng',
    mediaType: 'image',
    imageUrl:
      '/assets/aistudio/558117125_2281220608966279_8097357482068475047_n_ec282331.webp',
    secondaryImages: [
      '/assets/aistudio/491395946_2140950862993255_5500769971701005777_n_1432d071.webp',
      '/assets/aistudio/491277861_2140952419659766_1334237747654971711_n_dad2b3f0.webp',
      '/assets/aistudio/608980364_2363701094051563_9211849314567389413_n_5e6d800d.webp',
      '/assets/aistudio/624472057_2382097475545258_3093134966007553403_n_ac30892c.webp',
      '/assets/aistudio/604616347_2352644191823920_6959568343667355019_n_6cc7c589.webp',
      '/assets/aistudio/645358599_2413674782387527_4279502941685851491_n_139d577d.webp',
      '/assets/aistudio/647014828_2413674879054184_2793351561451493739_n_ceb989c2.webp',
      '/assets/aistudio/735576832_2517228478698823_8643381644990694966_n_5b86732f.webp',
      '/assets/aistudio/733360271_2514392665649071_602289525100142451_n_0124f66a.webp',
      '/assets/aistudio/775425568_2559109091177428_5715855795796976063_n_d4d2cb7d.webp',
      '/assets/aistudio/661223040_2436054446816227_6612856622241531657_n_89bb6c6a.webp',
      '/assets/aistudio/668615178_2443631129391892_8477575096100695512_n_3dabe769.webp',
      '/assets/aistudio/490044120_2136708606750814_102322696461614713_n_8eb6d7b8.webp',
      '/assets/aistudio/614371256_2366031367151869_457268300030151869_n_822b7b14.webp',
      '/assets/aistudio/490349213_2136708616750813_1668833155476555844_n_8fdcf8de.webp',
      '/assets/aistudio/792176892_2577278992693771_321678212205417403_n_3009bfb8.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/558117125_2281220608966279_8097357482068475047_n_ec282331.webp': {
        badge: 'Ảnh 01 · Anh Tuyến Nghiệm Thu Rèm 2 Lớp Cửa Vòm Lớn',
        caption:
          'Anh Tuyến mặc đồng phục xanh trực tiếp kiểm tra và nghiệm thu hệ rèm vải 2 lớp âm trần màu ghi xám phối voan trắng tinh khôi cho hệ cửa vòm kính lớn phòng khách biệt thự (ĐT/Zalo: 0344.727.528).',
      },
      '/assets/aistudio/491395946_2140950862993255_5500769971701005777_n_1432d071.webp': {
        badge: 'Ảnh 02 · Kỹ Thuật Viên Căn Chỉnh Rèm 2 Lớp Xanh Cổ Vịt',
        caption:
          'Kỹ thuật viên Ngọc Tuyến tỉ mỉ căn chỉnh đai vén hệ rèm vải 2 lớp âm trần màu xanh cổ vịt đậm kết hợp voan lụa trắng tại phòng khách rộng lát gạch bóng kính viền đen (LH: 0344727528).',
      },
      '/assets/aistudio/491277861_2140952419659766_1334237747654971711_n_dad2b3f0.webp': {
        badge: 'Ảnh 03 · Toàn Cảnh Rèm 2 Lớp Xanh Cổ Vịt Ôm Góc Chữ L',
        caption:
          'Toàn cảnh hệ rèm vải 2 lớp âm trần xanh cổ vịt + voan trắng ôm trọn hai mặt tường góc chữ L phòng khách biệt thự sau khi hoàn thiện (Giá xưởng 680.000đ/m ngang · LH: 0344.727.528).',
      },
      '/assets/aistudio/608980364_2363701094051563_9211849314567389413_n_5e6d800d.webp': {
        badge: 'Ảnh 04 · Rèm Âm Trần Vàng Đồng Dưới Đèn Thả 3 Vòng Pha Lê',
        caption:
          'Hệ rèm vải âm trần màu vàng đồng ánh kim chạy ôm góc chữ L rực rỡ dưới ánh đèn thả trần 3 vòng tròn pha lê hiện đại (LH: 0344727528).',
      },
      '/assets/aistudio/624472057_2382097475545258_3093134966007553403_n_ac30892c.webp': {
        badge: 'Ảnh 05 · Rèm Tân Cổ Điển Xanh Hoàng Gia Yếm Võng 3 Quả',
        caption:
          'Mẫu rèm vải tân cổ điển màu xanh dương hoàng gia may yếm rèm võng 3 quả đính tua rua hạt ngọc thủ công sang trọng cho phòng khách & hội trường (LH: 0344.727.528).',
      },
      '/assets/aistudio/604616347_2352644191823920_6959568343667355019_n_6cc7c589.webp': {
        badge: 'Ảnh 06 · Rèm Gấm Ghi Xám Sóng Âm Suốt Vách Kính Cây Xanh',
        caption:
          'Hệ rèm vải gấm 1 lớp màu ghi xám định hình sóng âm thẳng tắp chạy dài suốt vách kính lớn bên hàng chậu cây xanh phong thủy trong nhà (Giá xưởng 520.000đ/m ngang · LH: 0344727528).',
      },
      '/assets/aistudio/645358599_2413674782387527_4279502941685851491_n_139d577d.webp': {
        badge: 'Ảnh 07 · Rèm Gấm Ghi Bạc Ánh Kim Kịch Trần Sàn Gỗ Xám (Góc 1)',
        caption:
          'Góc chính diện hệ rèm vải gấm 1 lớp màu ghi bạc ánh kim lắp kịch trần tại phòng ngủ hiện đại lát sàn gỗ xám, cản nắng 100% (LH: 0344.727.528).',
      },
      '/assets/aistudio/647014828_2413674879054184_2793351561451493739_n_ceb989c2.webp': {
        badge: 'Ảnh 08 · Góc Nghiêng Rèm Gấm Ghi Bạc Cạnh Vách Tivi Ốp Đá (Góc 2)',
        caption:
          'Góc chụp nghiêng hệ rèm vải gấm ghi bạc ánh kim kết hợp hài hòa với vách tivi ốp đá vân mây và sàn gỗ hiện đại (LH: 0344727528).',
      },
      '/assets/aistudio/735576832_2517228478698823_8643381644990694966_n_5b86732f.webp': {
        badge: 'Ảnh 09 · Rèm Sóng Âm Nâu Đồng Ôm Góc Chữ L Đèn Hắt Vàng',
        caption:
          'Hệ rèm vải âm trần sóng âm màu nâu đồng ôm góc chữ L trên nền sàn giả gỗ ấm cúng dưới trần thạch cao đèn hắt vàng (Giá 520.000đ/m ngang · LH: 0344.727.528).',
      },
      '/assets/aistudio/733360271_2514392665649071_602289525100142451_n_0124f66a.webp': {
        badge: 'Ảnh 10 · Rèm Voan Lụa Trắng Chiết Ly Căn Hộ Trẻ Trung',
        caption:
          'Rèm voan lụa trắng chiết ly thanh thoát lọc nắng dịu nhẹ cho căn hộ có gương vòm gỗ, sofa kem và đèn lồng trần tinh tế (Giá 320.000đ/m ngang · LH: 0344727528).',
      },
      '/assets/aistudio/775425568_2559109091177428_5715855795796976063_n_d4d2cb7d.webp': {
        badge: 'Ảnh 11 · Rèm Vải Âm Trần Nâu Ghi Bóng Phòng Làm Việc Lãnh Đạo',
        caption:
          'Hệ rèm vải âm trần màu nâu ghi bóng sang trọng lắp đặt phía sau bàn làm việc và tủ sách tại văn phòng lãnh đạo (LH: 0344.727.528).',
      },
      '/assets/aistudio/661223040_2436054446816227_6612856622241531657_n_89bb6c6a.webp': {
        badge: 'Ảnh 12 · Thi Công Rèm Vải Xanh Dương Phòng Máy Tính Trường Học',
        caption:
          'Đội thợ Ngọc Tuyến dùng thang chữ A trực tiếp lắp đặt hệ rèm vải Ore màu xanh dương chống chói màn hình cho phòng thực hành Tin học trường học (LH: 0344727528).',
      },
      '/assets/aistudio/668615178_2443631129391892_8477575096100695512_n_3dabe769.webp': {
        badge: 'Ảnh 13 · Rèm Âm Trần Xanh Biển Nhạt Ôm Góc Chữ L Sau Sofa',
        caption:
          'Hệ rèm vải 1 lớp âm trần màu xanh biển nhạt ôm góc chữ L phía sau bộ sofa góc hoa văn và góc bàn làm việc gia đình (Giá 480.000đ/m ngang · LH: 0344.727.528).',
      },
      '/assets/aistudio/490044120_2136708606750814_102322696461614713_n_8eb6d7b8.webp': {
        badge: 'Ảnh 14 · Rèm Vải Ore Nâu Socola Cản Nắng 100% Dưới Điều Hòa',
        caption:
          'Rèm vải Ore đục lỗ màu nâu socola dày dặn lắp ngay dưới máy điều hòa, giúp cản nắng 100% và ngăn thất thoát hơi lạnh (Giá 480.000đ/m ngang · LH: 0344727528).',
      },
      '/assets/aistudio/614371256_2366031367151869_457268300030151869_n_822b7b14.webp': {
        badge: 'Ảnh 15 · Bộ Đôi Rèm Vải Ore Kem Vàng Cát Buộc Vén 2 Bên',
        caption:
          'Hệ 2 bộ rèm vải Ore màu kem vàng cát buộc vén 2 bên gọn gàng cho ô cửa sổ khung inox bảo vệ và cửa đi phụ (LH: 0344.727.528).',
      },
      '/assets/aistudio/490349213_2136708616750813_1668833155476555844_n_8fdcf8de.webp': {
        badge: 'Ảnh 16 · Rèm Vải 2 Lớp Nâu Đỏ Rượu Vang + Voan Trắng',
        caption:
          'Hệ rèm vải 2 lớp màu nâu đỏ rượu vang kết hợp lớp voan trắng mịn ở giữa, đã được xử lý sạch watermark cũ và đóng dấu chính thức Ngọc Tuyến – Tuyến Hoa 0344.727.528.',
      },
      '/assets/aistudio/792176892_2577278992693771_321678212205417403_n_3009bfb8.webp': {
        badge: 'Ảnh 17 · Rèm Vải 1 Lớp Xanh Dương Ngọc (Ocean Blue) Phòng Ngủ',
        caption:
          'Rèm vải gấm 1 lớp màu xanh dương ngọc (Ocean Blue) tươi sáng lắp cho phòng ngủ lát sàn gỗ ấm cúng (Giá xưởng 480.000đ/m ngang · LH: 0344727528).',
      },
    },
    highlightTag: '17 Ảnh Đóng Dấu 0344.727.528 · Rèm 2 Lớp & Rèm Sóng Âm',
    summary:
      'Tuyển tập 17 công trình rèm vải thực tế đa dạng không gian vừa được đóng dấu thương hiệu "NGỌC TUYẾN – TUYẾN HOA | CHỢ CHÁY, ỨNG HÒA" kèm hotline 0344.727.528 và chú thích riêng trên từng ảnh: bao gồm hệ rèm vải 2 lớp cửa vòm kính lớn do anh Tuyến trực tiếp nghiệm thu, rèm 2 lớp xanh cổ vịt ôm góc chữ L, rèm sóng âm vàng đồng dưới đèn chùm 3 vòng pha lê, rèm yếm võng 3 quả tân cổ điển, rèm văn phòng lãnh đạo và rèm phòng Tin học trường học.',
    visualAnnotations: [
      {
        label: 'Đa dạng kiểu may: Âm trần 2 lớp, Sóng âm Wave, Ore & Yếm võng',
        detail:
          'Đáp ứng trọn vẹn mọi phong cách kiến trúc từ căn hộ trẻ trung, biệt thự hiện đại, phòng khách tân cổ điển cho tới văn phòng lãnh đạo và phòng học.',
      },
      {
        label: 'Trực tiếp chủ xưởng và đội ngũ kỹ thuật lắp đặt, nghiệm thu',
        detail:
          'Hình ảnh thực tế ghi lại cảnh anh Tuyến và kỹ thuật viên mặc đồng phục xanh trực tiếp căn chỉnh từng nếp sóng rèm và đai vén tại công trình.',
      },
      {
        label: 'Đóng dấu tên & SĐT 0344.727.528 kèm báo giá minh bạch trên ảnh',
        detail:
          'Toàn bộ 17 bức ảnh đều hiển thị rõ tên xưởng Ngọc Tuyến – Tuyến Hoa, SĐT/Zalo 0344.727.528 và chú thích giá gốc tại xưởng 480.000đ – 680.000đ/m ngang.',
      },
    ],
    specs: [
      { label: 'Mã chuyên đề', value: 'CT-REM-2027-05 (17 ảnh công trình thực tế đóng dấu 0344.727.528)' },
      { label: 'Các hạng mục', value: 'Rèm 2 lớp âm trần · Rèm sóng âm · Rèm yếm võng tân cổ điển · Rèm văn phòng & trường học' },
      { label: 'Chất liệu vải', value: 'Gấm dệt 3 lớp cản sáng 100%, vải nhung ánh kim & voan lụa trắng kháng khuẩn' },
      { label: 'Đơn giá tại xưởng', value: '480.000đ – 520.000đ/m ngang (1 lớp) | 650.000đ – 680.000đ/m ngang (2 lớp / yếm võng)' },
      { label: 'Hotline / Zalo', value: '0344.727.528 (0344727528) – Miễn phí đo đạc & lắp đặt tận nơi' },
    ],
    articleParagraphs: [
      'Chuyên đề CT-REM-2027-05 là bộ hồ sơ lớn nhất gồm 17 hình ảnh công trình rèm vải thực tế vừa được đóng dấu thương hiệu Ngọc Tuyến – Tuyến Hoa và số điện thoại 0344.727.528 trực tiếp lên từng bức hình. Mở đầu là những khung hình ghi lại trực tiếp quá trình anh Tuyến và đội ngũ kỹ thuật viên căn chỉnh, nghiệm thu hệ rèm vải 2 lớp âm trần cho cửa vòm kính lớn và phòng khách biệt thự góc chữ L màu xanh cổ vịt.',
      'Ở phân khúc kiến trúc sang trọng, bộ sưu tập giới thiệu hệ rèm âm trần màu vàng đồng ánh kim tỏa sáng dưới đèn thả trần 3 vòng pha lê, hệ rèm gấm ghi xám sóng âm chạy dài suốt vách kính bên hàng cây xanh nội thất, cùng mẫu rèm tân cổ điển màu xanh hoàng gia có yếm võng 3 quả đính tua rua hạt ngọc.',
      'Song song với các công trình biệt thự, xưởng Ngọc Tuyến – Tuyến Hoa còn trực tiếp thi công rèm vải âm trần cho phòng làm việc lãnh đạo, rèm Ore chống nắng cho phòng máy tính Tin học trường học và các mẫu rèm phòng ngủ gia đình với mức giá xuất xưởng chỉ từ 480.000đ/m ngang.',
    ],
    facebookPostCopy: `🏛️ [17 CÔNG TRÌNH RÈM CỬA THỰC TẾ ĐÓNG DẤU 0344.727.528] RÈM 2 LỚP CỬA VÒM, RÈM SÓNG ÂM ĐÈN CHÙM PHA LÊ, RÈM YẾM VÕNG TÂN CỔ ĐIỂN & RÈM TRƯỜNG HỌC – NGỌC TUYẾN – TUYẾN HOA 🏛️
🌐 Xem trọn bộ 17 bức ảnh đã đóng dấu SĐT & chú thích chi tiết tại: https://tuyenhoa-weld.vercel.app/

✨ Điểm danh 17 không gian rèm cửa thực tế do chính tay anh Tuyến và đội thợ xưởng Ngọc Tuyến – Tuyến Hoa lắp đặt & nghiệm thu:
✅ Rèm vải 2 lớp âm trần cửa vòm kính lớn & góc chữ L xanh cổ vịt đậm phối voan lụa trắng: 650.000đ – 680.000đ/m ngang.
✅ Rèm sóng âm vàng đồng dưới đèn chùm 3 vòng pha lê, rèm ghi bạc ánh kim & rèm vách kính lớn: 520.000đ/m ngang.
✅ Rèm yếm võng 3 quả tân cổ điển xanh hoàng gia, rèm phòng làm việc lãnh đạo & rèm phòng Tin học trường học: Giá gốc tại xưởng từ 480.000đ/m ngang!

📍 Xưởng Rèm & Chăn Ga Gối Đệm Ngọc Tuyến – Tuyến Hoa (Chợ Cháy, Ứng Hòa, Hà Nội)
📞 ĐT / Zalo tư vấn & mang mẫu vải tận nhà miễn phí: 0344.727.528 (0344727528)`,
  },
  {
    id: 'cong-trinh-bat-tu-cuon-truong-hoc-2-tang-rem-cuon-mai-kinh-tham-hoi-truong-2027',
    code: 'CT-BAT-2027-01',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom',
    title:
      '[Đóng Dấu Ngọc Tuyến – Tuyến Hoa 0344.727.528] Thi Công Hệ Bạt Tự Cuốn Che Nắng Mưa Ban Công Trường Học 2 Tầng, Hệ 3 Khoang Rèm Cuốn Hiên Mái Kính Biệt Thự & Trải Thảm Đỏ Khánh Tiết Hội Trường',
    shortTitle: 'Bạt Tự Cuốn Trường Học 2 Tầng, Rèm Cuốn Hiên Mái Kính & Thảm Đỏ Hội Trường (08 Ảnh Đóng Dấu 0344.727.528)',
    priceDisplay: '185.000đ – 260.000đ / m²',
    marketPriceRange: '250.000đ – 380.000đ / m²',
    marketPriceNote:
      'Đơn giá xuất xưởng trọn gói theo m² hoàn thiện (đã bao gồm bạt Tarpaulin Hàn Quốc/Đài Loan tráng nhựa 2 mặt chống thấm hoặc vải rèm cuốn cản nắng ngoài trời, ống nhôm Ø63, lò xo tự cuốn trợ lực & công thợ lắp đặt trên cao).',
    marketPriceTiers: [
      {
        sizeOrOption: 'Hệ Bạt Tự Cuốn Lò Xo Che Nắng Mưa Ban Công Trường Học & Nhà Dân (Kẻ Sọc Dọc / Tráng Nhựa 2 Mặt)',
        marketPrice: '240.000đ – 280.000đ / m²',
        storePrice: '185.000đ / m²',
        note: 'Trọn gói ống nhôm Ø63, lò xo tự cuốn siêu bền, thanh kẽm đáy & công thợ đứng thang lắp đặt an toàn',
      },
      {
        sizeOrOption: 'Hệ Rèm Cuốn / Bạt Cuốn Cản Nắng Ngoài Trời Màu Ghi Xám Lắp Dưới Hiên Mái Kính Biệt Thự',
        marketPrice: '340.000đ – 380.000đ / m²',
        storePrice: '260.000đ / m²',
        note: 'Thiết kế phẳng phiu thẩm mỹ cao, chống nắng hướng Tây 100% và ngăn mưa hắt cho sân hiên biệt thự',
      },
      {
        sizeOrOption: 'Thi Công Trải Thảm Đỏ Hoa Văn Khánh Tiết Hội Trường · Phòng Họp Lớn · Sự Kiện',
        marketPrice: '220.000đ – 320.000đ / m²',
        storePrice: '165.000đ – 230.000đ / m²',
        note: 'Thảm nỉ hoa văn đỏ đô dày êm chân, thi công dán keo căng phẳng khít mạch toàn bộ hội trường',
      },
    ],
    numericPrice: 185000,
    unitLabel: '1 m² bạt tự cuốn che nắng mưa hoàn thiện cả công lắp đặt',
    standardDimensions:
      'Gia công theo đúng chiều ngang từng nhịp hành lang trường học & sân hiên biệt thự | Ống nhôm Ø63 chống võng | Bảo hành lò xo & bạt 24 – 36 tháng',
    mediaType: 'image',
    imageUrl:
      '/assets/aistudio/481466686_2103065446781797_5244711693742357898_n_beb4ea61.webp',
    secondaryImages: [
      '/assets/aistudio/481248140_2103065493448459_3372428395237738316_n_0adf5327.webp',
      '/assets/aistudio/481774739_2103065523448456_552241557120404797_n_94707e99.webp',
      '/assets/aistudio/481781410_2103065426781799_3176440327051964056_n_4111dce4.webp',
      '/assets/aistudio/481664389_2103504086737933_6734825831026254612_n_7d24151a.webp',
      '/assets/aistudio/481952822_2103504006737941_1599563177726346551_n_69427e12.webp',
      '/assets/aistudio/482052866_2103504083404600_7054040321331855838_n_21f0a911.webp',
      '/assets/aistudio/611581527_2360933570994982_1243145571747325067_n_7bd848e8.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/481466686_2103065446781797_5244711693742357898_n_beb4ea61.webp': {
        badge: 'Ảnh 01 · Hai Thợ Đứng Thang Lắp Bạt Tự Cuốn Tầng 2 Trường Học',
        caption:
          'Hai kỹ thuật viên Ngọc Tuyến đứng thang chữ A trên hành lang tầng 2 trực tiếp khoan bắt giá đỡ và lắp đặt hệ bạt tự cuốn che nắng mưa cho tòa nhà trường học 2 tầng (ĐT/Zalo: 0344.727.528).',
      },
      '/assets/aistudio/481248140_2103065493448459_3372428395237738316_n_0adf5327.webp': {
        badge: 'Ảnh 02 · Hệ Bạt Tự Cuốn Kẻ Sọc Dọc Trường Học 2 Tầng (Góc 1)',
        caption:
          'Góc chính diện hệ bạt tự cuốn kẻ sọc dọc thả kín che nắng mưa cho cả tầng 1 và tầng 2 trường học, bảo vệ hành lang lớp học luôn khô ráo, mát mẻ (Giá 185.000đ/m² · LH: 0344727528).',
      },
      '/assets/aistudio/481774739_2103065523448456_552241557120404797_n_94707e99.webp': {
        badge: 'Ảnh 03 · Đồng Bộ Bạt Tự Cuốn Hành Lang Trường Học (Góc 2)',
        caption:
          'Góc chụp nghiêng trái cho thấy các khoang bạt tự cuốn được chia đều theo đúng nhịp cột kiến trúc của tòa nhà trường học (LH: 0344.727.528).',
      },
      '/assets/aistudio/481781410_2103065426781799_3176440327051964056_n_4111dce4.webp': {
        badge: 'Ảnh 04 · Toàn Cảnh Bạt Che Nắng Mưa Trường Học (Góc 3)',
        caption:
          'Góc chụp nghiêng phải hệ bạt tự cuốn lò xo: chỉ mất 3 giây để kéo thả xuống hoặc thu gọn hoàn toàn lên trần ban công khi trời râm mát (LH: 0344727528).',
      },
      '/assets/aistudio/481664389_2103504086737933_6734825831026254612_n_7d24151a.webp': {
        badge: 'Ảnh 05 · Anh Tuyến Lắp Hệ 3 Khoang Rèm Cuốn Dưới Mái Kính Biệt Thự',
        caption:
          'Anh Tuyến mặc đồng phục xanh trực tiếp lắp đặt và căn chỉnh hệ 3 khoang rèm cuốn / bạt cuốn màu ghi xám dưới mái kính khung sắt sân hiên biệt thự (Giá 260.000đ/m² · LH: 0344.727.528).',
      },
      '/assets/aistudio/481952822_2103504006737941_1599563177726346551_n_69427e12.webp': {
        badge: 'Ảnh 06 · Toàn Cảnh 3 Khoang Rèm Cuốn Hiên Mái Kính Nhìn Từ Sân Vườn',
        caption:
          'Góc nhìn từ phía vườn rau ngoài sân vào hệ 3 khoang bạt cuốn màu ghi xám căng phẳng tuyệt đối, che kín toàn bộ mặt hiên dưới mái kính biệt thự (LH: 0344727528).',
      },
      '/assets/aistudio/482052866_2103504083404600_7054040321331855838_n_21f0a911.webp': {
        badge: 'Ảnh 07 · Cận Cảnh Góc Nghiêng Hệ Bạt Cuốn Ghi Xám Hiên Biệt Thự',
        caption:
          'Cận cảnh góc nghiêng hệ bạt cuốn / rèm cuốn màu ghi xám kết hợp khung sắt sơn tĩnh điện, giải pháp chống nắng hướng Tây hiện đại và sang trọng (LH: 0344.727.528).',
      },
      '/assets/aistudio/611581527_2360933570994982_1243145571747325067_n_7bd848e8.webp': {
        badge: 'Ảnh 08 · Thi Công Trải Thảm Đỏ Hoa Văn Khánh Tiết Hội Trường',
        caption:
          'Bàn giao công trình trải thảm đỏ hoa văn khánh tiết căng phẳng tăm tắp trên toàn bộ mặt sàn hội trường – phòng họp lớn cơ quan (LH: 0344727528).',
      },
    },
    highlightTag: '08 Ảnh Đóng Dấu 0344.727.528 · Bạt Tự Cuốn Trường Học & Biệt Thự',
    summary:
      'Hồ sơ 08 bức ảnh thi công thực tế ngoài trời & công trình cơ quan đã được đóng dấu thương hiệu "NGỌC TUYẾN – TUYẾN HOA | CHỢ CHÁY, ỨNG HÒA", số điện thoại 0344.727.528 và ghi chú thích chi tiết trên từng bức hình: ghi lại cảnh đội thợ đứng thang lắp đặt hệ Bạt Tự Cuốn Che Nắng Mưa cho tòa nhà trường học 2 tầng, anh Tuyến trực tiếp lắp hệ 3 khoang Rèm Cuốn màu ghi xám dưới mái kính biệt thự sân vườn và công trình trải Thảm Đỏ khánh tiết hội trường lớn.',
    visualAnnotations: [
      {
        label: 'Cơ cấu lò xo tự cuốn ống nhôm Ø63 siêu bền',
        detail:
          'Kéo xuống neo chốt chịu gió chỉ trong 3 giây khi nắng gắt hoặc mưa rào; tháo chốt bạt tự động cuộn tròn gọn gàng lên hộp trần.',
      },
      {
        label: 'Thi công trọn gói trường học, biệt thự & hội trường cơ quan',
        detail:
          'Đội ngũ thợ lành nghề của Ngọc Tuyến – Tuyến Hoa trang bị đầy đủ thang chữ A, thiết bị an toàn để thi công đồng bộ các dãy hành lang 2–3 tầng.',
      },
      {
        label: 'Đóng dấu bản quyền 0344.727.528 & báo giá rõ ràng trên từng ảnh',
        detail:
          'Mỗi bức hình đều hiển thị rõ hotline 0344.727.528 và mức giá xuất xưởng chỉ từ 185.000đ/m² bạt tự cuốn trường học, 260.000đ/m² rèm cuốn mái kính biệt thự.',
      },
    ],
    specs: [
      { label: 'Mã chuyên đề', value: 'CT-BAT-2027-01 (08 ảnh công trình thực tế đóng dấu 0344.727.528)' },
      { label: 'Hạng mục thi công', value: 'Bạt tự cuốn ban công trường học 2 tầng · Rèm cuốn hiên mái kính biệt thự · Thảm đỏ hội trường' },
      { label: 'Chất liệu bạt & trục', value: 'Bạt Tarpaulin tráng nhựa 2 mặt chống thấm 100%, trục cuốn nhôm hợp kim Ø63 chống rỉ' },
      { label: 'Đơn giá tại xưởng', value: '185.000đ/m² (Bạt tự cuốn) | 260.000đ/m² (Rèm cuốn ngoài trời) | 165.000đ/m² (Thảm hội trường)' },
      { label: 'Hotline / Zalo', value: '0344.727.528 (0344727528) – Khảo sát & lắp đặt trọn gói ngay trong ngày' },
    ],
    articleParagraphs: [
      'Chuyên đề CT-BAT-2027-01 giới thiệu 08 bức ảnh thực tế tại hiện trường thi công các hạng mục bạt che nắng mưa tự cuốn, rèm cuốn hiên mái kính và thảm khánh tiết hội trường của xưởng Ngọc Tuyến – Tuyến Hoa, tất cả đều đã được đóng dấu tên thương hiệu và số điện thoại 0344.727.528 trực tiếp lên ảnh.',
      'Tại công trình trường học 2 tầng, hai người thợ kỹ thuật của xưởng trực tiếp đứng thang chữ A trên hành lang tầng 2 để lắp đặt đồng bộ hệ bạt tự cuốn kẻ sọc dọc cho toàn bộ các khoang hành lang tầng 1 và tầng 2. Nhờ lò xo trợ lực trong ống nhôm Ø63, các thầy cô giáo có thể kéo bạt che nắng mưa trong 3 giây để bảo vệ học sinh.',
      'Tại công trình biệt thự sân vườn, đích thân anh Tuyến mặc đồng phục xanh trực tiếp lắp đặt hệ 3 khoang rèm cuốn / bạt cuốn ngoài trời màu ghi xám ngay dưới mái kính khung sắt, kết hợp cùng hạng mục trải thảm đỏ hoa văn khánh tiết phẳng phiu cho hội trường lớn với giá gốc tại xưởng cực kỳ ưu đãi.',
    ],
    facebookPostCopy: `☀️🌧️ [08 ẢNH THI CÔNG THỰC TẾ ĐÓNG DẤU 0344.727.528] BẠT TỰ CUỐN CHE NẮNG MƯA TRƯỜNG HỌC 2 TẦNG, RÈM CUỐN HIÊN MÁI KÍNH BIỆT THỰ & THẢM ĐỎ HỘI TRƯỜNG – NGỌC TUYẾN – TUYẾN HOA ☀️🌧️
🌐 Xem trọn bộ 08 ảnh đã đóng dấu SĐT & chú thích chi tiết tại: https://tuyenhoa-weld.vercel.app/

✨ Trực tiếp đội thợ và anh Tuyến thi công bàn giao trọn gói:
1️⃣ Hệ Bạt Tự Cuốn Che Nắng Mưa Ban Công Trường Học 2 Tầng (04 ảnh thợ đứng thang lắp đặt & hoàn thiện): Cản nắng mưa 100%, kéo thả nhẹ nhàng trong 3 giây – Giá gốc tại xưởng chỉ 185.000đ/m²!
2️⃣ Hệ 3 Khoang Rèm Cuốn / Bạt Cuốn Ngoài Trời Màu Ghi Xám Dưới Mái Kính Biệt Thự (03 ảnh anh Tuyến trực tiếp lắp đặt): Phẳng phiu, sang trọng, chắn nắng hướng Tây tuyệt đối – Chỉ 260.000đ/m²!
3️⃣ Thi Công Trải Thảm Đỏ Hoa Văn Khánh Tiết Hội Trường & Phòng Họp Lớn: Căng phẳng khít mạch, êm chân – Chỉ từ 165.000đ/m²!

📍 Xưởng Rèm – Bạt – Chăn Ga Gối Đệm Ngọc Tuyến – Tuyến Hoa (Chợ Cháy, Ứng Hòa, Hà Nội)
📞 ĐT / Zalo khảo sát & báo giá tận nơi: 0344.727.528 (0344727528)`,
  },
  {
    id: 'xuong-may-do-dem-ghe-go-da-bo-caramel-gam-do-theu-chu-tho-ca-chep-2027',
    code: 'DG-NT-2027-02',
    category: 'man-khung-1tr',
    categoryName: 'Màn Khung · Chăn Ga Đệm',
    title:
      '[Đóng Dấu Ngọc Tuyến – Tuyến Hoa 0344.727.528] Xưởng May Đo Bộ Đệm Ghế Gỗ Da Bò Caramel, Đệm Gấm Đỏ Đô Thêu Chữ Thọ Vàng Kim, Đệm Thêu Cá Chép Hóa Rồng & Sofa Gỗ Góc Chữ L',
    shortTitle: 'May Đo Đệm Ghế Gỗ Da Bò Caramel, Gấm Đỏ Thêu Chữ Thọ & Cá Chép (06 Ảnh Đóng Dấu 0344.727.528)',
    priceDisplay: '1.950.000đ – 2.250.000đ / bộ',
    marketPriceRange: '2.850.000đ – 3.650.000đ / bộ',
    marketPriceNote:
      'Đơn giá xuất xưởng trọn bộ theo kích thước đo dưỡng thực tế từng bộ ghế gỗ (đã bao gồm lõi bông ép PE tỷ trọng cao hoặc mút nguyên khối chống xẹp lún, vỏ bọc gấm thêu / vải nỉ xước / da bò Microfiber khóa kéo YKK & gối tựa lưng đồng bộ).',
    marketPriceTiers: [
      {
        sizeOrOption: 'Trọn Bộ Đệm Ghế Gỗ & Gối Tựa Lưng Bọc Gấm Đỏ Đô Thêu Chữ Thọ Vàng Kim / Vải Bố Thêu Cá Chép',
        marketPrice: '2.850.000đ – 3.200.000đ / bộ',
        storePrice: '1.950.000đ / bộ',
        note: 'Bao gồm 01 đệm văng dài + 02 đệm ghế đơn + 05 gối tựa lưng thêu hoa văn nổi sang trọng',
      },
      {
        sizeOrOption: 'Bộ Đệm Ghế Gỗ & Trường Kỷ Bọc Da Màu Bò (Caramel) Microfiber Cao Cấp Chống Thấm Nước',
        marketPrice: '3.100.000đ – 3.450.000đ / bộ',
        storePrice: '2.150.000đ / bộ',
        note: 'Da bò Caramel mềm mịn, không bong nổ, lau sạch nước trà/cà phê trong 5 giây, ôm khít lòng ghế gỗ',
      },
      {
        sizeOrOption: 'Bộ Đệm Ghế Sofa Gỗ Sồi Góc Chữ L + Đôn Ngồi Dày 9–10cm Bọc Vải Nỉ Xước Nâu Hạt Dẻ',
        marketPrice: '3.350.000đ – 3.650.000đ / bộ',
        storePrice: '2.250.000đ / bộ',
        note: 'Lõi đệm dày 9–10cm vuông thành sắc cạnh, may đo chuẩn khít từng góc chữ L và đôn rời',
      },
    ],
    numericPrice: 1950000,
    unitLabel: '1 bộ đệm ghế gỗ may đo trọn gói tại xưởng',
    standardDimensions:
      'Đo dưỡng trực tiếp theo lòng ghế gỗ gụ, gỗ hương, trường kỷ, sofa gỗ sồi góc L | Độ dày 5cm / 7cm / 9cm / 10cm | Bảo hành lõi đệm 5 năm không xẹp lún',
    mediaType: 'image',
    imageUrl:
      '/assets/aistudio/489951440_2134887456932929_6576684746171621743_n_9e7fef11.webp',
    secondaryImages: [
      '/assets/aistudio/602457380_2349472395474433_3377061125816898262_n_a48178cd.webp',
      '/assets/aistudio/605492518_2355648324856840_1246891933285350223_n_ad54182a.webp',
      '/assets/aistudio/605124270_2355648211523518_3505370853810822864_n_ad7f44bb.webp',
      '/assets/aistudio/602388415_2355648204856852_4256344904757122756_n_a467972e.webp',
      '/assets/aistudio/583339152_2324551127966560_7742620873915149594_n_ff32961a.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/489951440_2134887456932929_6576684746171621743_n_9e7fef11.webp': {
        badge: 'Ảnh 01 · Hai Bộ Đệm Gấm Đỏ Thêu Chữ Thọ & Vải Bố Thêu Cá Chép Tại Xưởng',
        caption:
          'Hình ảnh chụp trực tiếp tại xưởng may Ngọc Tuyến – Tuyến Hoa: bên trái là bộ đệm + gối tựa gấm đỏ đô thêu chữ Thọ vàng kim, bên phải là bộ đệm vải bố nâu thêu Cá Chép Hóa Rồng & Hoa Sen (ĐT/Zalo: 0344.727.528).',
      },
      '/assets/aistudio/602457380_2349472395474433_3377061125816898262_n_a48178cd.webp': {
        badge: 'Ảnh 02 · Bàn Giao Bộ Đệm Ghế Gỗ Gụ Gấm Đỏ Đô Thêu Chữ Thọ',
        caption:
          'Lắp đặt thực tế bộ đệm ghế gỗ gụ chạm khắc truyền thống bọc gấm đỏ đô thêu chữ Thọ vàng kim kèm gối tựa đồng bộ tại phòng khách gia đình (Giá xưởng 1.950.000đ/bộ · LH: 0344727528).',
      },
      '/assets/aistudio/605492518_2355648324856840_1246891933285350223_n_ad54182a.webp': {
        badge: 'Ảnh 03 · Combo Bộ Đệm Da Bò Caramel + Rèm Cầu Vồng Vân Gỗ (Góc Chính Diện)',
        caption:
          'Góc chính diện phòng khách ấm cúng: Bộ ghế gỗ tự nhiên lắp đệm da màu bò (Caramel) phẳng phiu kết hợp bộ rèm cầu vồng Hàn Quốc vân gỗ phía sau giữa 2 bức tranh gỗ Cha Mẹ (Giá đệm 2.150.000đ/bộ · LH: 0344.727.528).',
      },
      '/assets/aistudio/605124270_2355648211523518_3505370853810822864_n_ad7f44bb.webp': {
        badge: 'Ảnh 04 · Góc Nghiêng Bộ Đệm Da Bò Caramel Ôm Khít Lòng Ghế Gỗ',
        caption:
          'Góc chụp nghiêng tôn lên đường cắt may bo góc chuẩn xác từng milimet của bộ đệm da bò Caramel trên cả văng dài và 2 ghế đơn (LH: 0344727528).',
      },
      '/assets/aistudio/602388415_2355648204856852_4256344904757122756_n_a467972e.webp': {
        badge: 'Ảnh 05 · Cận Cảnh Đệm Văng Dài Da Bò Caramel Bên Bàn Trà Ấm Chén',
        caption:
          'Cận cảnh tấm đệm văng dài bọc da bò Caramel căng phẳng, đường chỉ may diễu kép sắc sảo, chống thấm nước tuyệt đối bên bàn trà kính (LH: 0344.727.528).',
      },
      '/assets/aistudio/583339152_2324551127966560_7742620873915149594_n_ff32961a.webp': {
        badge: 'Ảnh 06 · Bộ Đệm Sofa Gỗ Sồi Góc Chữ L + Đôn Ngồi Nỉ Xước Nâu Hạt Dẻ',
        caption:
          'Bộ đệm ghế sofa gỗ sồi hiện đại góc chữ L kèm đôn ngồi dày 10cm bọc vải nỉ xước màu nâu hạt dẻ ấm áp đặt cạnh vách ngăn cầu thang (Giá xưởng 2.250.000đ/bộ · LH: 0344727528).',
      },
    },
    highlightTag: '06 Ảnh Đóng Dấu 0344.727.528 · Đệm Ghế Gỗ Da Bò & Gấm Thêu',
    summary:
      'Bộ sưu tập 06 bức ảnh thực tế từ xưởng cắt may đến phòng khách khách hàng đã được đóng dấu thương hiệu "NGỌC TUYẾN – TUYẾN HOA | CHỢ CHÁY, ỨNG HÒA", số điện thoại 0344.727.528 và ghi chú thích chi tiết trên từng bức hình: giới thiệu bộ đôi đệm ghế gỗ gấm đỏ thêu Chữ Thọ vàng kim & vải bố thêu Cá Chép Hóa Rồng, bộ đệm da màu bò (Caramel) kết hợp rèm cầu vồng vân gỗ, cùng bộ đệm sofa gỗ sồi góc chữ L dày 10cm.',
    visualAnnotations: [
      {
        label: 'Đo dưỡng từng góc lượn tay ghế và cắt may trực tiếp tại xưởng',
        detail:
          'Mỗi bộ ghế gỗ truyền thống hay sofa góc chữ L đều được kỹ thuật viên đo dưỡng thực tế để đệm ôm khít 100%, không xô lệch khi ngồi.',
      },
      {
        label: 'Đa dạng chất liệu vỏ bọc: Da bò Caramel, Gấm thêu Chữ Thọ & Nỉ xước',
        detail:
          'Trang bị khóa kéo YKK giấu kín chạy dọc cạnh sau giúp tháo vỏ giặt hoặc vệ sinh dễ dàng, lõi bông ép PE bảo hành 5 năm không xẹp lún.',
      },
      {
        label: 'Đóng dấu tên & SĐT 0344.727.528 kèm báo giá xưởng trên ảnh',
        detail:
          'Toàn bộ 06 bức hình đều hiển thị rõ tên xưởng Ngọc Tuyến – Tuyến Hoa, SĐT/Zalo 0344.727.528 và báo giá trọn bộ từ 1.950.000đ – 2.250.000đ/bộ.',
      },
    ],
    specs: [
      { label: 'Mã chuyên đề', value: 'DG-NT-2027-02 (06 ảnh thực tế đóng dấu 0344.727.528)' },
      { label: 'Chất liệu vỏ bọc', value: 'Da bò Microfiber Caramel · Gấm đỏ thêu Chữ Thọ · Vải bố thêu Cá Chép · Nỉ xước nâu hạt dẻ' },
      { label: 'Chất liệu lõi đệm', value: 'Bông ép PE tỷ trọng cao hoặc mút nguyên khối dày 5cm / 7cm / 9cm / 10cm' },
      { label: 'Đơn giá tại xưởng', value: '1.950.000đ/bộ (Gấm thêu) | 2.150.000đ/bộ (Da bò Caramel) | 2.250.000đ/bộ (Sofa góc L dày 10cm)' },
      { label: 'Hotline / Zalo', value: '0344.727.528 (0344727528) – Mang bảng mẫu da & vải gấm đo tận nhà miễn phí' },
    ],
    articleParagraphs: [
      'Chuyên đề DG-NT-2027-02 quy tụ 06 hình ảnh thực tế tại xưởng may đo và tại phòng khách khách hàng của xưởng Ngọc Tuyến – Tuyến Hoa, tất cả đều được đóng dấu tên thương hiệu kèm số điện thoại 0344.727.528 và chú thích trực tiếp trên từng bức ảnh. Ngay tại mặt sàn xưởng, hai bộ đệm ghế gỗ vừa hoàn thiện nổi bật với hai phong cách: bộ gấm đỏ đô thêu Chữ Thọ vàng kim rực rỡ và bộ vải bố nâu thêu họa tiết Cá Chép Hóa Rồng – Hoa Sen tinh xảo.',
      'Dành cho những gia chủ yêu thích vẻ đẹp sang trọng, sạch sẽ và dễ vệ sinh, Ngọc Tuyến – Tuyến Hoa giới thiệu mẫu Đệm Ghế Gỗ Bọc Da Màu Bò (Caramel) Microfiber cao cấp lắp trên bộ ghế gỗ chạm khắc truyền thống, phối đồng bộ với rèm cầu vồng Hàn Quốc vân gỗ phía sau.',
      'Bên cạnh đó, các mẫu bàn ghế sofa gỗ sồi hiện đại góc chữ L kèm đôn ngồi cũng được xưởng may đo chuẩn khít từng milimet với lớp lõi dày 10cm bọc vải nỉ xước màu nâu hạt dẻ ấm áp, bảo hành lõi đệm 5 năm không xẹp lún với giá xuất xưởng chỉ từ 1.950.000đ – 2.250.000đ/bộ.',
    ],
    facebookPostCopy: `🛋️ [06 ẢNH THỰC TẾ ĐÓNG DẤU 0344.727.528] XƯỞNG MAY ĐO ĐỆM GHẾ GỖ DA BÒ CARAMEL, ĐỆM GẤM ĐỎ THÊU CHỮ THỌ, CÁ CHÉP HÓA RỒNG & SOFA GỖ GÓC L – NGỌC TUYẾN – TUYẾN HOA 🛋️
🌐 Xem trọn bộ 06 ảnh đã đóng dấu SĐT & chú thích chi tiết tại: https://tuyenhoa-weld.vercel.app/

✨ Trực tiếp đo dưỡng tại nhà & cắt may tại xưởng Ngọc Tuyến – Tuyến Hoa (Bảo hành lõi đệm 5 năm không xẹp lún):
1️⃣ Bộ Đệm Ghế Gỗ + 05 Gối Tựa Bọc Gấm Đỏ Đô Thêu Chữ Thọ Vàng Kim hoặc Vải Bố Thêu Cá Chép Hóa Rồng: Trọn bộ chỉ 1.950.000đ/bộ!
2️⃣ Bộ Đệm Ghế Gỗ Bọc Da Màu Bò (Caramel) Microfiber chống thấm nước, lau chùi trong 5 giây, ôm khít lòng ghế gỗ: Chỉ 2.150.000đ/bộ!
3️⃣ Bộ Đệm Sofa Gỗ Sồi Góc Chữ L + Đôn Ngồi dày 10cm bọc vải nỉ xước nâu hạt dẻ sang trọng: Chỉ 2.250.000đ/bộ!

📍 Xưởng Rèm & Chăn Ga Gối Đệm Ngọc Tuyến – Tuyến Hoa (Chợ Cháy, Ứng Hòa, Hà Nội)
📞 ĐT / Zalo mang mẫu da & vải gấm đo tận nhà miễn phí: 0344.727.528 (0344727528)`,
  },
  // ===========================================================================
  // 000-NEWEST-38-REAL-PROJECT-PHOTOS-2027. CHUYÊN ĐỀ 38 ẢNH CÔNG TRÌNH THỰC TẾ VỪA TẢI LÊN (ĐÃ LỌC 09 BẢN SAO MD5, ĐÓNG DẤU 0344.727.528 & TỐI ƯU WEBP):
  //   1. CT-REM-2027-01 (14 ẢNH): THI CÔNG HỆ RÈM VẢI 2 LỚP ÂM TRẦN BIỆT THỰ & PHÒNG KHÁCH LUXURY (TRẦN GƯƠNG ĐEN, SOFA DA GÓC CHỮ L, TÔNG NÂU BE TAUPE · GHI THAN · VÀNG ĐỒNG TRÀ SỮA)
  //   2. CT-REM-2027-02 (11 ẢNH): BÀN GIAO RÈM ĐẠI SẢNH BIỆT THỰ MẶT TIỀN LỚN, RÈM PHÒNG NGỦ MASTER 2 TRONG 1 (CẦU VỒNG + VẢI ÂM TRẦN), VOAN LỤA TRẮNG & RÈM SÁO NHÔM VĂN PHÒNG
  //   3. CT-REM-2027-03 (09 ẢNH): THI CÔNG RÈM VẢI ORE ĐỤC LỖ PHÒNG KHÁCH GIA ĐÌNH (XANH CỔ VỊT · GHI XÁM) & RÈM CÔNG TRÌNH TRƯỜNG HỌC – HỘI TRƯỜNG (XANH DƯƠNG · VÀNG KIM ÁNH ĐỒNG)
  //   4. DG-NT-2027-01 (04 ẢNH): MAY ĐO ĐỆM GHẾ GỖ GỤ ĐỎ ĐÔ THÊU CHỮ THỌ VÀNG KIM & BỘ ĐỆM SOFA GỖ TỰ NHIÊN NÂU SOCOLA THEO KÍCH THƯỚC YÊU CẦU
  // ===========================================================================
  {
    id: 'cong-trinh-rem-vai-2-lop-am-tran-biet-thu-phong-khach-luxury-ngoc-tuyen-2027',
    code: 'CT-REM-2027-01',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom',
    title:
      '[Công Trình Thực Tế Biệt Thự & Phòng Khách Luxury] Anh Tuyến Trực Tiếp Thi Công Hệ Rèm Vải 2 Lớp Âm Trần Thạch Cao & Trần Gương Đen Bóng (Tông Nâu Be Taupe · Ghi Than · Vàng Đồng Trà Sữa)',
    shortTitle: 'Công Trình Rèm Vải 2 Lớp Âm Trần Biệt Thự & Phòng Khách Luxury (14 Ảnh Thực Tế)',
    priceDisplay: '600.000đ – 850.000đ / m ngang',
    marketPriceRange: '950.000đ – 1.350.000đ / m ngang',
    marketPriceNote:
      'Đơn giá xuất xưởng trọn gói theo mét ngang cửa hoàn thiện (đã bao gồm vải rèm dệt 3 lớp cản sáng, độ chun sóng 2,5–2,7 lần, thanh ray nhôm hợp kim âm trần siêu êm, phụ kiện tay vén & công thợ lắp đặt tận nơi).',
    marketPriceTiers: [
      {
        sizeOrOption: 'Rèm Vải 1 Lớp Âm Trần Sóng Âm / Chiết Ly (Cản nắng 95% – 100%)',
        marketPrice: '750.000đ – 900.000đ / m ngang',
        storePrice: '600.000đ / m ngang',
        note: 'Bao gồm vải gấm/bố dệt 3 lớp sợi đen chống tia UV, thanh ray bi trượt tiêu âm & công lắp đặt',
      },
      {
        sizeOrOption: 'Hệ Rèm Vải 2 Lớp Âm Trần Thạch Cao & Trần Gương (1 Lớp Vải Chính + 1 Lớp Voan Lụa Trắng)',
        marketPrice: '1.150.000đ – 1.350.000đ / m ngang',
        storePrice: '850.000đ / m ngang',
        note: 'Chuẩn biệt thự & phòng khách Luxury: 02 hệ ray âm trần song song ôm góc chữ L, voan lụa xuyên sáng dệt gân chìm',
      },
      {
        sizeOrOption: 'Nâng Cấp Ray Động Cơ Rèm Tự Động Smart Home (Điều Khiển Remote / Giọng Nói / Điện Thoại)',
        marketPrice: '3.200.000đ – 4.800.000đ / bộ động cơ',
        storePrice: '2.350.000đ – 3.450.000đ / bộ',
        note: 'Tích hợp hoàn hảo vào hộc rèm âm trần góc chữ L, kéo tay nhẹ tự chạy khi mất điện, bảo hành động cơ 5 năm',
      },
    ],
    numericPrice: 850000,
    unitLabel: '1 mét ngang hoàn thiện (Hệ 2 lớp âm trần)',
    standardDimensions:
      'May đo kịch trần – sát sàn (chiều cao 2,75m – 3,60m), hộc rèm thạch cao chuẩn Rộng 18–22cm × Sâu 15cm, ôm khít góc chữ L phòng khách lớn',
    mediaType: 'image',
    imageUrl:
      '/assets/aistudio/936734911_2670401270048209_4812994824941129673_n_806d8567.webp',
    secondaryImages: [
      '/assets/aistudio/933563250_2670401246714878_2061170761604509950_n_b1abe64a.webp',
      '/assets/aistudio/937601512_2672720939816242_6073684973415814280_n_2d9a32ae.webp',
      '/assets/aistudio/938169651_2672720906482912_2593412028403860676_n_bdef29bd.webp',
      '/assets/aistudio/937258191_2672720916482911_3918288286257018275_n_202b5d03.webp',
      '/assets/aistudio/923806002_2658144574607212_2005322929998410944_n_bec44bec.webp',
      '/assets/aistudio/924748467_2658144541273882_9113306512996867381_n_62729f7e.webp',
      '/assets/aistudio/927852696_2658144584607211_5005951657927452918_n_c6414b13.webp',
      '/assets/aistudio/925275949_2658144547940548_741090833647696954_n_015738ea.webp',
      '/assets/aistudio/829332304_2599307513824252_7242552942339072233_n_ba10a77d.webp',
      '/assets/aistudio/828627602_2599307487157588_6597174282361818936_n_0f6a6694.webp',
      '/assets/aistudio/829672185_2599307493824254_1317380134321266520_n_27890dc9.webp',
      '/assets/aistudio/935654275_2663580917396911_4663780902034995970_n_aa919627.webp',
      '/assets/aistudio/888260762_2637406743347662_4548424418196841893_n_d0b37ff0.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/936734911_2670401270048209_4812994824941129673_n_806d8567.webp': {
        badge: 'Ảnh 01/14 · Anh Tuyến Trực Tiếp Căn Chỉnh Rèm Phòng Khách Trần Gương Đen',
        caption:
          'Anh Tuyến (mặc áo đồng phục xanh cổ vịt thương hiệu Ngọc Tuyến) trực tiếp kiểm tra và vuốt từng múi sóng rèm vải 2 lớp âm trần màu Nâu Be Taupe kết hợp voan lụa trắng tại phòng khách Luxury ốp tường đá tự nhiên & trần gương đen bóng phản chiếu sang trọng.',
      },
      '/assets/aistudio/933563250_2670401246714878_2061170761604509950_n_b1abe64a.webp': {
        badge: 'Ảnh 02/14 · Toàn Cảnh Phòng Khách Luxury Trần Gương Đen & Bàn Trà Marble',
        caption:
          'Toàn cảnh không gian phòng khách Luxury sau khi hoàn thiện hệ rèm vải 2 lớp âm trần màu Nâu Be Taupe + voan lụa trắng: Sóng rèm đổ thẳng tắp từ khe trần gương đen xuống sát mặt sàn, tôn vinh bộ sofa da đen và bàn trà mặt đá Marble trắng vân mây.',
      },
      '/assets/aistudio/937601512_2672720939816242_6073684973415814280_n_2d9a32ae.webp': {
        badge: 'Ảnh 03/14 · Rèm 2 Lớp Âm Trần Ghi Than Đậm Sau Sofa Da Góc Chữ L (Góc 1)',
        caption:
          'Hệ rèm vải 2 lớp âm trần thạch cao tông màu Ghi Than Đậm (Charcoal Grey) phối voan trắng mịn lắp đặt ngay phía sau bộ sofa da góc chữ L màu xám hiện đại, giúp lọc ánh sáng dịu nhẹ mà vẫn giữ trọn vẻ bề thế cho phòng khách.',
      },
      '/assets/aistudio/938169651_2672720906482912_2593412028403860676_n_bdef29bd.webp': {
        badge: 'Ảnh 04/14 · Rèm 2 Lớp Âm Trần Ghi Than Dưới Trần Thạch Cao Đèn Hắt (Góc 2)',
        caption:
          'Góc nhìn toàn diện hệ rèm vải 2 lớp âm trần màu Ghi Than Đậm dưới trần thạch cao giật cấp có đèn LED hắt sáng và quạt trần cánh lá cọ nhiệt đới – toàn bộ phần đầu rèm được giấu kín tinh tế bên trong hộp rèm.',
      },
      '/assets/aistudio/937258191_2672720916482911_3918288286257018275_n_202b5d03.webp': {
        badge: 'Ảnh 05/14 · Đại Cảnh Hệ Rèm 2 Lớp Ôm Trọn Góc Chữ L Phòng Khách (Góc 3)',
        caption:
          'Đại cảnh 2 vách cửa kính lớn góc chữ L được bao phủ bởi hệ rèm vải 2 lớp âm trần màu Ghi Than Đậm + voan trắng của Xưởng Rèm Ngọc Tuyến – Tuyến Hoa, tạo nên phông nền kiến trúc liền mạch và cách nhiệt tuyệt đối.',
      },
      '/assets/aistudio/923806002_2658144574607212_2005322929998410944_n_bec44bec.webp': {
        badge: 'Ảnh 06/14 · Nghiệm Thu Rèm 2 Lớp Âm Trần Màu Vàng Đồng Trà Sữa (Góc 1)',
        caption:
          'Kỹ thuật viên Ngọc Tuyến trực tiếp kiểm tra độ rủ sóng của hệ rèm vải 2 lớp âm trần màu Vàng Đồng Trà Sữa (Champagne Milk Tea) phối voan trắng dưới ánh đèn LED hắt trần ấm áp.',
      },
      '/assets/aistudio/924748467_2658144541273882_9113306512996867381_n_62729f7e.webp': {
        badge: 'Ảnh 07/14 · Căn Chỉnh Lớp Voan Lụa Trắng Góc Chữ L (Góc 2)',
        caption:
          'Kỹ thuật viên tỉ mỉ vuốt chỉnh lớp voan lụa trắng mịn ở điểm giao cắt góc chữ L của hệ rèm 2 lớp âm trần màu Vàng Đồng Trà Sữa, đảm bảo 2 cánh rèm khép kín khít không lọt khe sáng.',
      },
      '/assets/aistudio/927852696_2658144584607211_5005951657927452918_n_c6414b13.webp': {
        badge: 'Ảnh 08/14 · Hoàn Thiện Hệ Rèm 2 Lớp Góc Chữ L Vàng Đồng Trà Sữa (Góc 3)',
        caption:
          'Cận cảnh góc chữ L sau khi hoàn thiện: Sắc vải Vàng Đồng Trà Sữa bóng mượt đồng điệu tuyệt đối với bộ công tắc mặt viền vàng kim và ánh đèn hắt khe trần thạch cao.',
      },
      '/assets/aistudio/925275949_2658144547940548_741090833647696954_n_015738ea.webp': {
        badge: 'Ảnh 09/14 · Kiểm Tra Độ Cản Sáng & Độ Cách Sàn Chuẩn 1,5cm (Góc 4)',
        caption:
          'Chân rèm được may gấu chì nặng chuẩn kỹ thuật, cách mặt sàn gạch bóng kính đúng 1,5cm để sóng rèm luôn suôn thẳng đứng mà không bị quệt bẩn khi lau nhà.',
      },
      '/assets/aistudio/829332304_2599307513824252_7242552942339072233_n_ba10a77d.webp': {
        badge: 'Ảnh 10/14 · Anh Tuyến Đứng Thang Lắp Đặt Rèm 2 Lớp Phòng Khách Lớn (Góc 1)',
        caption:
          'Anh Tuyến trực tiếp đứng thang chữ A thi công hệ ray nhôm âm trần và treo bộ rèm vải 2 lớp góc chữ L tại phòng khách rộng có quạt trần đèn chùm pha lê và kệ tivi gỗ tự nhiên.',
      },
      '/assets/aistudio/828627602_2599307487157588_6597174282361818936_n_0f6a6694.webp': {
        badge: 'Ảnh 11/14 · Toàn Cảnh Phòng Khách Lớn Sau Khi Lắp Xong Rèm Góc Chữ L (Góc 2)',
        caption:
          'Toàn cảnh phòng khách gia đình sau khi hoàn thiện hệ rèm vải 2 lớp âm trần góc chữ L màu Ghi Xám Than phối voan trắng dệt chìm – che phủ đồng bộ cả cửa chính lẫn cửa sổ hông.',
      },
      '/assets/aistudio/829672185_2599307493824254_1317380134321266520_n_27890dc9.webp': {
        badge: 'Ảnh 12/14 · Cận Cảnh Rèm 2 Lớp Âm Trần Cửa Phụ Cạnh Tủ Lạnh & Kệ Gỗ (Góc 3)',
        caption:
          'Cận cảnh bộ rèm vải 2 lớp âm trần màu Ghi Xám Than + voan trắng kẻ sọc nhẹ được may đo vừa khít cho khung cửa bên cạnh tủ lạnh và tủ gỗ trưng bày.',
      },
      '/assets/aistudio/935654275_2663580917396911_4663780902034995970_n_aa919627.webp': {
        badge: 'Ảnh 13/14 · Rèm 2 Lớp Âm Trần Xanh Than Đậm Phòng Khách Gạch Viền Chỉ Đen',
        caption:
          'Hệ rèm vải 2 lớp âm trần góc chữ L tông màu Xanh Than Đậm (Deep Navy Slate) kết hợp voan lụa trắng tinh khiết, nổi bật trên nền gạch bóng kính trắng chạy viền chỉ đen tân cổ điển.',
      },
      '/assets/aistudio/888260762_2637406743347662_4548424418196841893_n_d0b37ff0.webp': {
        badge: 'Ảnh 14/14 · Mẫu Rèm 2 Lớp Âm Trần Ghi Xám Buộc Vén Cân Đối Chuẩn Mực',
        caption:
          'Bố cục đối xứng hoàn hảo của bộ rèm vải 2 lớp âm trần: Hai dải vải gấm ghi xám được ôm gọn bằng đai vén đồng màu hai bên, để lộ lớp voan trắng mịn màng lọc sáng giữa khung cửa sổ.',
      },
    },
    highlightTag: '14 Ảnh Công Trình Thực Tế · Rèm 2 Lớp Âm Trần Luxury',
    summary:
      'Bộ hồ sơ 14 bức ảnh thực tế ghi lại quá trình Anh Tuyến và đội ngũ kỹ thuật viên Xưởng Rèm Ngọc Tuyến – Tuyến Hoa trực tiếp khảo sát, bắn ray âm trần và hấp sóng định hình hệ Rèm Vải 2 Lớp Âm Trần Thạch Cao & Trần Gương Đen Bóng tại các công trình biệt thự, nhà phố hiện đại.',
    visualAnnotations: [
      {
        label: 'Hộc Rèm Âm Trần Giấu Đầu Rèm 100%',
        detail:
          'Toàn bộ thanh ray trượt nhôm hợp kim và cổ rèm được đặt ẩn sâu trong khe trần thạch cao hoặc trần gương đen bóng có đèn LED hắt, tạo hiệu ứng suối vải tuôn chảy liền mạch từ trần xuống sàn.',
      },
      {
        label: 'Ôm Khít Góc Chữ L Không Lọt Sáng',
        detail:
          'Các phòng khách có 2 mặt kính giao nhau theo góc chữ L được bố trí hệ ray âm trần nối góc chuẩn xác, giúp rèm kéo khép kín tại góc tường mà không bị hở khe nắng.',
      },
      {
        label: 'Vải Dệt 3 Lớp Cản Sáng 100% + Voan Lụa Xuyên Sáng',
        detail:
          'Lớp vải chính dệt sợi cản sáng đen ở giữa chống nắng nóng mùa hè tới 100%, kết hợp lớp voan lụa trắng giúp lấy sáng tự nhiên dịu mắt và bảo vệ sự riêng tư cho gia chủ.',
      },
      {
        label: 'Anh Tuyến Trực Tiếp Thi Công & Nghiệm Thu Từng Nếp Sóng',
        detail:
          'Mỗi bộ rèm sau khi treo đều được Anh Tuyến trực tiếp vuốt chỉnh từng múi sóng theo tỷ lệ chun 2,5–2,7 lần và kiểm tra độ cách sàn chuẩn 1,5cm trước khi bàn giao.',
      },
    ],
    specs: [
      { label: 'Chủng loại', value: 'Hệ Rèm Vải 2 Lớp Âm Trần Thạch Cao / Trần Gương Đen (Vải chính + Voan lụa)' },
      { label: 'Bảng màu thực tế', value: 'Nâu Be Taupe · Ghi Than Đậm · Vàng Đồng Trà Sữa · Xanh Than · Ghi Xám' },
      { label: 'Tỷ lệ chun sóng', value: 'Chuẩn 2,5 – 2,7m vải ngang / 1m cửa giúp sóng rèm tròn sâu, đều tăm tắp' },
      { label: 'Phụ kiện đi kèm', value: 'Thanh ray nhôm hợp kim sơn tĩnh điện tiêu âm, con chạy bi lăn, dải chì chân voan & tay vén' },
      { label: 'Bảo hành & Dịch vụ', value: 'Bảo hành 5 năm phụ kiện & đường may · Miễn phí khảo sát, mang mẫu vải tận nhà' },
    ],
    articleParagraphs: [
      'Trong kiến trúc biệt thự và nhà phố hiện đại giai đoạn 2026–2027, hệ Rèm Vải 2 Lớp Âm Trần (Double-Layer Recessed Ceiling Drapery) được xem là hạng mục hoàn thiện nội thất quan trọng bậc nhất tại phòng khách. Thay vì sử dụng thanh suốt lộ thiên kiểu cũ, việc giấu toàn bộ hệ thanh ray trượt vào bên trong hộc trần thạch cao hoặc khe trần gương đen bóng có đèn LED hắt sáng giúp trần nhà như cao rộng hơn và biến bộ rèm thành một mảng kiến trúc mềm mại, sang trọng.',
      'Qua 14 bức ảnh chụp thực tế không qua chỉnh sửa kỹ xảo tại các công trình vừa bàn giao, quý khách có thể thấy rõ Anh Tuyến cùng đội ngũ thợ lành nghề của Xưởng Rèm Ngọc Tuyến – Tuyến Hoa trực tiếp đứng thang lắp đặt, căn chỉnh từng đường ray góc chữ L và vuốt từng nếp sóng rèm. Từ không gian phòng khách trần gương đen bóng ốp đá tự nhiên (phối màu Nâu Be Taupe), phòng khách sofa da góc chữ L (phối màu Ghi Than Đậm) cho tới không gian biệt thự ấm áp (phối màu Vàng Đồng Trà Sữa), mỗi bộ rèm đều được may đo chuẩn xác từng centimet.',
      'Xưởng Rèm Ngọc Tuyến – Tuyến Hoa cam kết áp dụng đơn giá gốc tận xưởng không qua trung gian: chỉ 600.000đ/m ngang hoàn thiện đối với rèm vải 1 lớp và 850.000đ/m ngang hoàn thiện đối với hệ rèm vải 2 lớp âm trần cao cấp (đã bao gồm toàn bộ vải, voan, thanh ray nhôm hợp kim và công lắp đặt trọn gói tại Ứng Hòa, Hà Nội và các tỉnh lân cận).',
    ],
    facebookPostCopy: `🏛️ [14 ẢNH CÔNG TRÌNH THỰC TẾ] ANH TUYẾN TRỰC TIẾP THI CÔNG HỆ RÈM VẢI 2 LỚP ÂM TRẦN BIỆT THỰ & PHÒNG KHÁCH LUXURY 2026–2027
✨ Đẹp chuẩn khách sạn 5 sao – Giấu kín 100% đầu rèm trong khe trần thạch cao & trần gương đen bóng!
💰 GIÁ GỐC TẬN XƯỞNG NGỌC TUYẾN – TUYẾN HOA (Bao gồm vải + ray âm trần + phụ kiện + công lắp):
👉 Rèm Vải 1 Lớp Cản Nắng 95%–100%: 600.000đ / mét ngang hoàn thiện
👉 Hệ Rèm Vải 2 Lớp Âm Trần (1 Lớp Vải Chính + 1 Lớp Voan Lụa Trắng): 850.000đ / mét ngang hoàn thiện
🔥 Điểm khác biệt làm nên uy tín của Xưởng Rèm Ngọc Tuyến – Tuyến Hoa:
✅ Anh Tuyến trực tiếp mang quyển mẫu vải tới tận công trình đo đạc, tư vấn kích thước hộc thạch cao chuẩn (Rộng 18–22cm × Sâu 15cm) ngay từ khi đang làm trần.
✅ Xử lý hoàn hảo các hệ cửa kính góc chữ L lớn, sóng rèm may tỷ lệ chun 2,5–2,7 lần suôn thẳng tắp từ trần xuống cách sàn đúng 1,5cm.
✅ Bảng màu thời thượng nhất 2027: Nâu Be Taupe, Ghi Than Đậm (Charcoal), Vàng Đồng Trà Sữa, Xanh Than & Ghi Đá.
📍 Showroom & Xưởng May: Chợ Cháy – Ứng Hòa – Hà Nội
🌐 Website: https://tuyenhoa-weld.vercel.app/
📞 Hotline / Zalo đặt lịch khảo sát miễn phí: 0344.727.528`,
  },
  {
    id: 'ban-giao-rem-dai-sanh-biet-thu-phong-ngu-master-2-trong-1-voan-lua-sao-nhom-2027',
    code: 'CT-REM-2027-02',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom',
    title:
      '[Bàn Giao Rèm Đại Sảnh Biệt Thự & Phòng Ngủ Master] Hệ Rèm 2 Lớp Âm Trần Mặt Tiền Lớn, Giải Pháp 2 Trong 1 (Cầu Vồng + Vải Âm Trần), Rèm Voan Lụa Trắng & Rèm Sáo Nhôm Văn Phòng',
    shortTitle: 'Rèm Đại Sảnh Biệt Thự, Phòng Ngủ Master 2 Trong 1 & Sáo Nhôm (11 Ảnh Thực Tế)',
    priceDisplay: '320.000đ/m² – 850.000đ/m ngang',
    marketPriceRange: '480.000đ/m² – 1.350.000đ/m ngang',
    marketPriceNote:
      'Báo giá trực tiếp tại xưởng Ngọc Tuyến – Tuyến Hoa cho từng hạng mục cửa: từ hệ rèm vải 2 lớp đại sảnh biệt thự, rèm sóng âm phòng ngủ Master đến rèm cầu vồng Hàn Quốc và rèm sáo nhôm văn phòng.',
    marketPriceTiers: [
      {
        sizeOrOption: 'Hệ Rèm Vải 2 Lớp Âm Trần Đại Sảnh Biệt Thự Mặt Tiền Lớn (Vải Gấm Ghi Đá + Voan Lụa Trắng)',
        marketPrice: '1.150.000đ – 1.350.000đ / m ngang',
        storePrice: '850.000đ / m ngang',
        note: 'May đo khổ lớn kịch trần dưới đèn chùm pha lê, ray hợp kim chịu lực siêu bền',
      },
      {
        sizeOrOption: 'Rèm Vải 1 Lớp Âm Trần Sóng Âm Phòng Ngủ Master (Nâu Cafe / Ghi Xám / Xanh Denim) & Rèm Voan Lụa Kịch Sàn',
        marketPrice: '720.000đ – 880.000đ / m ngang',
        storePrice: '550.000đ – 600.000đ / m ngang',
        note: 'Cản sáng tuyệt đối 100% giúp ngủ sâu giấc, hoặc voan lụa trắng bồng bềnh lọc nắng phòng khách',
      },
      {
        sizeOrOption: 'Rèm Cầu Vồng Hàn Quốc Pilano / Modero (520.000đ/m²) & Rèm Sáo Nhôm Lá Ngang Văn Phòng (320.000đ/m²)',
        marketPrice: '450.000đ – 750.000đ / m²',
        storePrice: '320.000đ – 520.000đ / m²',
        note: 'Lắp lọt lòng gọn gàng trong khung cửa kính Xingfa hoặc kết hợp "2 trong 1" cùng rèm vải âm trần',
      },
    ],
    numericPrice: 600000,
    unitLabel: '1 mét ngang hoàn thiện (Rèm vải / Voan âm trần)',
    standardDimensions:
      'May đo theo từng ô cửa thực tế: Đại sảnh biệt thự rộng 4m–8m, cửa sổ phòng ngủ lọt lòng và vách kính văn phòng nhôm Xingfa',
    mediaType: 'image',
    imageUrl:
      '/assets/aistudio/832913661_2602457276842609_7727801877299632772_n_dba68766.webp',
    secondaryImages: [
      '/assets/aistudio/833107006_2602457246842612_1094724217180788369_n_e27fcef3.webp',
      '/assets/aistudio/832706210_2602457256842611_5257667260099759946_n_edb92176.webp',
      '/assets/aistudio/935705597_2670401253381544_8745429772199600925_n_f520492f.webp',
      '/assets/aistudio/902103568_2644472809307722_249574431226779199_n_8a1760b7.webp',
      '/assets/aistudio/904379575_2645673552520981_8913165565346492538_n_13e9bbeb.webp',
      '/assets/aistudio/910767577_2650075358747467_7206181854470111326_n_29fa213a.webp',
      '/assets/aistudio/866165137_2631132793975057_8735937864531408299_n_13bccb3c.webp',
      '/assets/aistudio/871688496_2631132830641720_8949117062905777102_n_7abc8a3f.webp',
      '/assets/aistudio/881687948_2631132803975056_6731305730058727285_n_c3db60a7.webp',
      '/assets/aistudio/875874663_2631132820641721_4405956858004223169_n_d11c6c94.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/832913661_2602457276842609_7727801877299632772_n_dba68766.webp': {
        badge: 'Ảnh 01/11 · Đại Sảnh Biệt Thự Mặt Tiền Lớn Lắp 02 Hệ Rèm 2 Lớp Âm Trần (Góc 1)',
        caption:
          'Toàn cảnh đại sảnh biệt thự có mặt tiền rộng với 2 khung cửa đại đồng bộ hệ rèm vải 2 lớp âm trần màu Ghi Đá phối voan lụa trắng dưới đèn chùm vòng tròn pha lê hiện đại.',
      },
      '/assets/aistudio/833107006_2602457246842612_1094724217180788369_n_e27fcef3.webp': {
        badge: 'Ảnh 02/11 · Góc Nghiêng Hệ Rèm 2 Lớp Âm Trần Đại Sảnh Biệt Thự (Góc 2)',
        caption:
          'Góc nhìn nghiêng dọc theo mặt tiền đại sảnh biệt thự cho thấy sự đồng đều tuyệt đối của các múi sóng rèm âm trần và lớp voan trắng che nắng dịu nhẹ suốt chiều dài sảnh.',
      },
      '/assets/aistudio/832706210_2602457256842611_5257667260099759946_n_edb92176.webp': {
        badge: 'Ảnh 03/11 · Chính Diện 01 Khung Cửa Lớn Đại Sảnh Biệt Thự (Góc 3)',
        caption:
          'Cận cảnh chính diện 01 bộ rèm vải 2 lớp âm trần tại đại sảnh: Hai bên vải gấm ghi đá được vén gọn thanh lịch, ở giữa là tấm voan lụa trắng nguyên khổ không nối dọc.',
      },
      '/assets/aistudio/935705597_2670401253381544_8745429772199600925_n_f520492f.webp': {
        badge: 'Ảnh 04/11 · Anh Tuyến Lắp Giải Pháp "2 Trong 1": Rèm Cầu Vồng + Rèm Vải Âm Trần',
        caption:
          'Anh Tuyến trực tiếp thi công giải pháp "2 trong 1" đẳng cấp cho phòng ngủ Master ốp vách gỗ: Bên trong khung cửa sổ lắp Rèm Cầu Vồng Hàn Quốc lấy sáng linh hoạt ban ngày, bên ngoài lắp Rèm Vải Sóng Âm Âm Trần màu nâu ghi cản sáng 100% ban đêm.',
      },
      '/assets/aistudio/902103568_2644472809307722_249574431226779199_n_8a1760b7.webp': {
        badge: 'Ảnh 05/11 · Hệ Rèm Voan Lụa Trắng Tinh Khiết Âm Trần Kịch Sàn Phòng Khách',
        caption:
          'Hệ rèm voan lụa trắng tinh khiết lắp âm trần kịch sàn giữa hai cửa phòng gỗ tự nhiên, mang lại vẻ đẹp thanh thoát, nhẹ nhàng như sương sớm và khuếch tán ánh sáng tự nhiên khắp phòng khách.',
      },
      '/assets/aistudio/904379575_2645673552520981_8913165565346492538_n_13e9bbeb.webp': {
        badge: 'Ảnh 06/11 · Hệ Rèm Vải 1 Lớp Âm Trần Sóng Âm Màu Nâu Cafe Ôm Góc Chữ L',
        caption:
          'Hệ rèm vải 1 lớp âm trần may định hình sóng âm màu Nâu Cafe trầm ấm ôm trọn góc chữ L, cản nắng 100% và cách nhiệt tối ưu cho không gian phòng ngủ lớn.',
      },
      '/assets/aistudio/910767577_2650075358747467_7206181854470111326_n_29fa213a.webp': {
        badge: 'Ảnh 07/11 · Rèm Vải Gấm 1 Lớp Màu Ghi Xám Định Hình Sóng Đều Tăm Tắp',
        caption:
          'Bộ rèm vải gấm 1 lớp màu Ghi Xám chạy trên thanh ray trượt hợp kim gắn sát trần với các múi sóng tròn đều tăm tắp từ đỉnh rèm xuống tận chân sàn.',
      },
      '/assets/aistudio/866165137_2631132793975057_8735937864531408299_n_13bccb3c.webp': {
        badge: 'Ảnh 08/11 · Rèm Vải 1 Lớp Xanh Denim Phòng Ngủ Sàn Gỗ & Đệm Chần Gấm (Góc 1)',
        caption:
          'Không gian phòng ngủ lát sàn gỗ ấm cúng được lắp đặt bộ rèm vải 1 lớp màu Xanh Denim hiện đại đồng bộ cùng giường ngủ và đệm mặt chần gấm chính hãng cung cấp bởi Tuyến Hoa.',
      },
      '/assets/aistudio/871688496_2631132830641720_8949117062905777102_n_7abc8a3f.webp': {
        badge: 'Ảnh 09/11 · Rèm Vải 1 Lớp Xanh Denim Che Kín Cửa Sổ Phòng Ngủ (Góc 2)',
        caption:
          'Khi kéo kín, bộ rèm vải Xanh Denim che phủ toàn bộ mảng tường cửa sổ phòng ngủ sàn gỗ, ngăn hoàn toàn ánh nắng gắt và giữ hơi mát điều hòa.',
      },
      '/assets/aistudio/881687948_2631132803975056_6731305730058727285_n_c3db60a7.webp': {
        badge: 'Ảnh 10/11 · Rèm Cầu Vồng Hàn Quốc Pilano Xanh Ghi Đá Dưới Điều Hòa Nagakawa',
        caption:
          'Bộ Rèm Cầu Vồng Hàn Quốc chính hãng Pilano màu Xanh Ghi Đá lắp lọt lòng khung cửa sổ ngay dưới máy điều hòa Nagakawa – giải pháp tiết kiệm diện tích tuyệt vời cho phòng ngủ và phòng làm việc.',
      },
      '/assets/aistudio/875874663_2631132820641721_4405956858004223169_n_d11c6c94.webp': {
        badge: 'Ảnh 11/11 · Rèm Sáo Nhôm Lá Ngang Ghi Bạc Lắp Lọt Lòng Khung Nhôm Xingfa',
        caption:
          'Bộ Rèm Sáo Nhôm lá ngang sơn tĩnh điện màu Ghi Bạc lắp lọt lòng khung cửa kính nhôm Xingfa tại văn phòng làm việc – dễ dàng xoay lật lá 180 độ để điều tiết ánh sáng và chống chói màn hình máy tính.',
      },
    },
    highlightTag: '11 Ảnh Thực Tế · Đại Sảnh Biệt Thự & Phòng Ngủ Master 2 Trong 1',
    summary:
      'Tổng hợp 11 bức ảnh bàn giao thực tế các giải pháp rèm cửa chuyên biệt cho từng không gian: từ Hệ Rèm 2 Lớp Âm Trần Đại Sảnh Biệt Thự Mặt Tiền Lớn, Giải Pháp "2 Trong 1" (Rèm Cầu Vồng kết hợp Rèm Vải Âm Trần) cho Phòng Ngủ Master ốp gỗ, Rèm Voan Lụa Trắng kịch sàn đến Rèm Cầu Vồng Pilano và Rèm Sáo Nhôm Văn Phòng.',
    visualAnnotations: [
      {
        label: 'Đại Sảnh Biệt Thự 2 Khung Cửa Lớn Đồng Bộ',
        detail:
          'Thi công liền mạch 2 hệ rèm vải 2 lớp âm trần cỡ đại cho mặt tiền phòng khách lớn, tạo sự bề thế và cân xứng với hệ đèn chùm vòng tròn pha lê.',
      },
      {
        label: 'Giải Pháp "2 Trong 1" Độc Quyền Cho Phòng Ngủ Master',
        detail:
          'Kết hợp Rèm Cầu Vồng Hàn Quốc lọt lòng cửa sổ (điều chỉnh sáng gọn gàng ban ngày) cùng Rèm Vải Sóng Âm Âm Trần phủ ngoài (cản sáng 100% và cách âm ban đêm).',
      },
      {
        label: 'Đa Dạng Chất Liệu Từ Voan Lụa Tới Cầu Vồng & Sáo Nhôm',
        detail:
          'Đáp ứng trọn gói mọi vị trí cửa trong ngôi nhà: Voan lụa trắng bồng bềnh cho phòng khách, vải gấm cản nắng cho phòng ngủ sàn gỗ, cầu vồng Pilano dưới điều hòa và sáo nhôm cho văn phòng.',
      },
    ],
    specs: [
      { label: 'Các dòng rèm thực tế', value: 'Rèm Vải 2 Lớp Đại Sảnh · Rèm 2 Trong 1 (Cầu Vồng + Vải) · Rèm Voan Lụa · Rèm Sáo Nhôm' },
      { label: 'Thương hiệu & Phụ kiện', value: 'Vải gấm/bố Ngọc Tuyến · Rèm cầu vồng Pilano Hàn Quốc · Lá nhôm sơn tĩnh điện bản 25mm' },
      { label: 'Khả năng cản sáng', value: 'Vải gấm/bố cản sáng 95%–100% · Cầu vồng điều sáng 2 lớp đan xen · Sáo nhôm xoay lật 180°' },
      { label: 'Đơn giá niêm yết', value: 'Rèm sáo nhôm 320k/m² · Rèm cầu vồng 520k/m² · Rèm vải 1 lớp 600k/m · Rèm 2 lớp 850k/m' },
      { label: 'Bảo hành chính hãng', value: 'Bảo hành 5 năm toàn bộ cơ cấu thanh ray, hộp máng cầu vồng & dây kéo chịu lực' },
    ],
    articleParagraphs: [
      'Mỗi không gian trong ngôi nhà đều có đặc thù riêng về diện tích, hướng nắng và công năng sử dụng. Vì vậy, thay vì chỉ lắp một kiểu rèm duy nhất cho toàn bộ công trình, Xưởng Rèm Ngọc Tuyến – Tuyến Hoa luôn khảo sát kỹ lưỡng từng ô cửa để tư vấn giải pháp tối ưu nhất cả về thẩm mỹ lẫn chi phí cho gia chủ.',
      'Tại khu vực đại sảnh biệt thự mặt tiền lớn có đèn chùm pha lê (Ảnh 01–03), hệ rèm vải 2 lớp âm trần màu Ghi Đá kết hợp voan lụa trắng mang lại sự uy nghi, sang trọng. Đặc biệt, tại phòng ngủ Master ốp gỗ cao cấp (Ảnh 04), Anh Tuyến đã trực tiếp thiết kế và lắp đặt cấu hình "2 trong 1": một bộ Rèm Cầu Vồng Hàn Quốc nằm gọn lọt lòng trong khung cửa sổ để lấy sáng thông minh vào ban ngày, kết hợp cùng bộ Rèm Vải Âm Trần Sóng Âm màu nâu ghi phủ bên ngoài để khóa kín 100% ánh sáng khi gia chủ nghỉ ngơi.',
      'Đối với các ô cửa sổ lắp ngay dưới máy điều hòa hoặc cửa kính nhôm Xingfa tại phòng làm việc (Ảnh 10–11), Rèm Cầu Vồng Pilano Hàn Quốc (520.000đ/m²) và Rèm Sáo Nhôm Lá Ngang sơn tĩnh điện màu ghi bạc (320.000đ/m²) là lựa chọn hoàn hảo nhờ thiết kế gọn gàng, không chiếm diện tích sàn và dễ dàng lau vệ sinh.',
    ],
    facebookPostCopy: `🏡 [11 ẢNH BÀN GIAO THỰC TẾ] TỪ RÈM ĐẠI SẢNH BIỆT THỰ, PHÒNG NGỦ MASTER "2 TRONG 1" ĐẾN RÈM VOAN LỤA & SÁO NHÔM VĂN PHÒNG
✨ Mỗi không gian một giải pháp may đo chuẩn mực – Thi công trực tiếp bởi Anh Tuyến & đội ngũ Xưởng Rèm Ngọc Tuyến – Tuyến Hoa!
📋 BẢNG GIÁ GỐC TẬN XƯỞNG (Đã bao gồm phụ kiện & công lắp hoàn thiện):
1️⃣ Hệ Rèm Vải 2 Lớp Âm Trần Đại Sảnh Biệt Thự: 850.000đ / m ngang
2️⃣ Rèm Vải 1 Lớp Sóng Âm Phòng Ngủ (Nâu Cafe / Ghi Xám / Xanh Denim) & Rèm Voan Lụa Trắng Kịch Sàn: 550.000đ – 600.000đ / m ngang
3️⃣ Rèm Cầu Vồng Hàn Quốc Pilano Lắp Lọt Lòng Cửa Sổ: 520.000đ / m²
4️⃣ Rèm Sáo Nhôm Lá Ngang Văn Phòng (Xoay lật 180°): 320.000đ / m²
💡 Đặc biệt: Giải pháp "2 Trong 1" (Kết hợp Rèm Cầu Vồng lọt lòng + Rèm Vải Âm Trần phủ ngoài) cho phòng ngủ Master ốp gỗ sang trọng bậc nhất!
📍 Địa chỉ: Chợ Cháy – Ứng Hòa – Hà Nội
🌐 Website: https://tuyenhoa-weld.vercel.app/
📞 Hotline / Zalo tư vấn & đo đạc miễn phí: 0344.727.528`,
  },
  {
    id: 'thi-cong-rem-vai-ore-duc-lo-gia-dinh-va-rem-cong-trinh-truong-hoc-ngoc-tuyen-2027',
    code: 'CT-REM-2027-03',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom',
    title:
      '[Thi Công Rèm Vải Ore Đục Lỗ Gia Đình & Rèm Công Trình Trường Học] Rèm Vải Gấm Cản Nắng Xanh Cổ Vịt · Ghi Xám Phòng Khách & Rèm Lớp Học Xanh Dương – Vàng Kim Ánh Đồng',
    shortTitle: 'Rèm Vải Ore Phòng Khách & Công Trình Trường Học (09 Ảnh Thực Tế)',
    priceDisplay: '500.000đ – 600.000đ / m ngang',
    marketPriceRange: '700.000đ – 850.000đ / m ngang',
    marketPriceNote:
      'Đơn giá trọn gói cả thanh suốt hợp kim nhôm sơn tĩnh điện (hoặc vân gỗ), vòng khuyên Ore nhựa nguyên sinh siêu bền, trụ đỡ, đầu vua và công thợ lắp đặt tận nơi. Chiết khấu ưu đãi đặc biệt cho công trình trường học, ủy ban, hội trường.',
    marketPriceTiers: [
      {
        sizeOrOption: 'Rèm Vải Ore Đục Lỗ Phòng Khách & Phòng Ngủ Gia Đình (Màu Xanh Cổ Vịt / Ghi Xám Cản Nắng 100%)',
        marketPrice: '750.000đ – 850.000đ / m ngang',
        storePrice: '600.000đ / m ngang',
        note: 'Vải gấm dày dệt 3 lớp cản sáng tuyệt đối, suốt nhôm vân gỗ hoặc trắng sứ cao cấp',
      },
      {
        sizeOrOption: 'Rèm Vải Ore Công Trình Trường Học · Lớp Học · Phòng Hội Thảo (Màu Xanh Dương Đậm / Vàng Kim Ánh Đồng)',
        marketPrice: '650.000đ – 750.000đ / m ngang',
        storePrice: '500.000đ – 550.000đ / m ngang',
        note: 'Giá ưu đãi dự án trường học: Chống chói bảng phấn & màn hình máy chiếu, giữ nhiệt điều hòa lớp học',
      },
      {
        sizeOrOption: 'Hợp Đồng Thi Công Số Lượng Lớn Toàn Trường Học / Cơ Quan (> 30 mét ngang)',
        marketPrice: '650.000đ / m ngang',
        storePrice: 'Chiết khấu thêm 10% – 15%',
        note: 'Đội thợ Ngọc Tuyến thi công nhanh gọn ngoài giờ học (cuối tuần), đầy đủ hóa đơn & bảo hành 5 năm',
      },
    ],
    numericPrice: 550000,
    unitLabel: '1 mét ngang hoàn thiện (Rèm vải Ore đục lỗ)',
    standardDimensions:
      'May đo theo kích thước cửa chính phòng khách (cao 2,6m–2,8m) và hệ dãy cửa sổ phòng học tiêu chuẩn trường học các cấp',
    mediaType: 'image',
    imageUrl:
      '/assets/aistudio/935144996_2667010997053903_8455788800232964574_n_73ee3b16.webp',
    secondaryImages: [
      '/assets/aistudio/934330745_2667010990387237_8505670354327153121_n_4096439d.webp',
      '/assets/aistudio/932371354_2667011023720567_4711678875232979188_n_59cbfc13.webp',
      '/assets/aistudio/888260763_2637406750014328_5352336308211609739_n_a6a3e740.webp',
      '/assets/aistudio/891703781_2637406766680993_1477742124691632580_n_2dfa2f2a.webp',
      '/assets/aistudio/807901183_2582169292204741_3215224027096445252_n_385d7b98.webp',
      '/assets/aistudio/801963451_2582169305538073_4321515521519247853_n_6653c669.webp',
      '/assets/aistudio/811028726_2584598475295156_8382561811714303719_n_e258dd80.webp',
      '/assets/aistudio/810659720_2584598468628490_7289108268115561639_n_f3968444.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/935144996_2667010997053903_8455788800232964574_n_73ee3b16.webp': {
        badge: 'Ảnh 01/09 · Rèm Vải Ore Đục Lỗ Màu Xanh Cổ Vịt Cửa Chính Phòng Khách (Góc 1)',
        caption:
          'Chính diện bộ rèm vải Ore đục lỗ màu Xanh Cổ Vịt (Peacock Blue) sang trọng treo trên thanh suốt vân gỗ cho cửa chính phòng khách – chất vải gấm dày dặn giúp sóng rèm đổ suôn thẳng tắp.',
      },
      '/assets/aistudio/934330745_2667010990387237_8505670354327153121_n_4096439d.webp': {
        badge: 'Ảnh 02/09 · Cận Cảnh Sóng Rèm Ore Xanh Cổ Vịt Tròn Sâu Đều Đặn (Góc 2)',
        caption:
          'Góc chụp nghiêng tôn lên chiều sâu của từng múi sóng rèm Ore Xanh Cổ Vịt: cổ rèm may mếch nhựa cứng cáp kết hợp khuyên Ore cao cấp kéo trượt nhẹ nhàng trên thanh suốt.',
      },
      '/assets/aistudio/932371354_2667011023720567_4711678875232979188_n_59cbfc13.webp': {
        badge: 'Ảnh 03/09 · Toàn Cảnh Rèm Vải Ore Xanh Cổ Vịt Dưới Trần Quạt 5 Cánh (Góc 3)',
        caption:
          'Toàn cảnh bộ rèm vải Ore màu Xanh Cổ Vịt trong phòng khách gia đình có quạt trần 5 cánh hiện đại, mang lại điểm nhấn màu sắc tươi mát và vượng khí cho ngôi nhà.',
      },
      '/assets/aistudio/888260763_2637406750014328_5352336308211609739_n_a6a3e740.webp': {
        badge: 'Ảnh 04/09 · Rèm Vải Ore Màu Ghi Xám Phòng Khách Sàn Gỗ Dưới Điều Hòa Panasonic (Góc 1)',
        caption:
          'Bộ rèm vải Ore đục lỗ màu Ghi Xám trung tính lắp ngay dưới máy điều hòa Panasonic cho phòng khách lát sàn gỗ – cản nắng nóng 100% và chống thất thoát nhiệt điều hòa.',
      },
      '/assets/aistudio/891703781_2637406766680993_1477742124691632580_n_2dfa2f2a.webp': {
        badge: 'Ảnh 05/09 · Phối Cảnh Rèm Vải Ore Ghi Xám Cùng Sofa Nệm Sáng Màu (Góc 2)',
        caption:
          'Phối cảnh hài hòa giữa bộ rèm vải Ore màu Ghi Xám, sàn gỗ ấm áp và bộ sofa nệm sáng màu trong phòng khách gia đình hiện đại.',
      },
      '/assets/aistudio/807901183_2582169292204741_3215224027096445252_n_385d7b98.webp': {
        badge: 'Ảnh 06/09 · Công Trình Rèm Vải Ore Xanh Dương Đậm Cho Phòng Học Trường Học (Góc 1)',
        caption:
          'Hạng mục thi công đồng bộ hệ rèm vải Ore màu Xanh Dương Đậm (Royal Blue) cho dãy cửa sổ lớp học, giúp chống chói ánh nắng lên bảng viết và giữ không gian học tập mát mẻ.',
      },
      '/assets/aistudio/801963451_2582169305538073_4321515521519247853_n_6653c669.webp': {
        badge: 'Ảnh 07/09 · Góc Nhìn Từ Bàn Giáo Viên Xuống Lớp Học Lắp Rèm Xanh Dương (Góc 2)',
        caption:
          'Góc nhìn từ bục giảng bàn giáo viên xuống phòng học: Các bộ rèm vải Ore Xanh Dương Đậm được may chuẩn kích thước cách mặt đất và bàn học sinh gọn gàng, bền bỉ khi sử dụng hàng ngày.',
      },
      '/assets/aistudio/811028726_2584598475295156_8382561811714303719_n_e258dd80.webp': {
        badge: 'Ảnh 08/09 · Công Trình Rèm Vải Ore Màu Vàng Kim Ánh Đồng Phòng Học Có Điều Hòa (Góc 1)',
        caption:
          'Thi công hệ rèm vải Ore màu Vàng Kim Ánh Đồng trang trọng cho phòng học / phòng hội thảo trang bị điều hòa và bàn giáo viên phủ khăn đỏ.',
      },
      '/assets/aistudio/810659720_2584598468628490_7289108268115561639_n_f3968444.webp': {
        badge: 'Ảnh 09/09 · Toàn Cảnh Hệ Rèm Vải Ore Vàng Kim Ánh Đồng Che Kín Cửa Sổ Lớp Học (Góc 2)',
        caption:
          'Toàn cảnh hệ rèm vải Ore màu Vàng Kim Ánh Đồng che kín các ô cửa sổ lớn của lớp học, tạo không gian trang nghiêm, ấm sáng và cản nhiệt hiệu quả suốt mùa hè.',
      },
    },
    highlightTag: '09 Ảnh Thực Tế · Rèm Ore Gia Đình & Dự Án Trường Học',
    summary:
      'Chuyên đề 09 bức ảnh thực tế thi công dòng Rèm Vải Ore Đục Lỗ bền đẹp, dễ tháo giặt cho cả hai phân khúc: Phòng khách gia đình (màu Xanh Cổ Vịt & Ghi Xám cản nắng 100%) và Công trình phòng học Trường Học – Hội Trường (màu Xanh Dương Đậm & Vàng Kim Ánh Đồng chống chói bảng, giữ nhiệt điều hòa).',
    visualAnnotations: [
      {
        label: 'Kiểu May Ore Đục Lỗ Sóng Tròn Sâu & Dễ Tháo Giặt',
        detail:
          'Thiết kế vòng khuyên Ore luồn trực tiếp qua thanh suốt hợp kim nhôm sơn tĩnh điện giúp thao tác kéo mở nhẹ nhàng, chịu lực giật tốt và cực kỳ thuận tiện khi tháo xuống vệ sinh định kỳ.',
      },
      {
        label: 'Tông Xanh Cổ Vịt & Ghi Xám Sang Trọng Cho Phòng Khách',
        detail:
          'Hai gam màu bán chạy nhất cho nhà phố và nhà vườn có trần tường sáng màu hoặc sàn gỗ, giúp không gian phòng khách có chiều sâu và mát mắt ngay khi bước vào.',
      },
      {
        label: 'Năng Lực Thi Công Trọn Gói Công Trình Trường Học & Cơ Quan',
        detail:
          'Xưởng may quy mô lớn đáp ứng tiến độ hàng chục phòng học chỉ trong 2–3 ngày cuối tuần với mức giá chiết khấu dự án đặc biệt cho nhà trường và hội phụ huynh.',
      },
    ],
    specs: [
      { label: 'Kiểu may & Phụ kiện', value: 'May đục lỗ khuyên Ore nhựa nguyên sinh + Mếch cổ rèm bản 10cm + Suốt nhôm hợp kim Ø32mm' },
      { label: 'Màu sắc gia đình', value: 'Xanh Cổ Vịt (Peacock Blue) · Ghi Xám Hiện Đại (Modern Grey)' },
      { label: 'Màu sắc trường học', value: 'Xanh Dương Đậm (Chống chói bảng phấn) · Vàng Kim Ánh Đồng (Khánh tiết / Hội trường)' },
      { label: 'Đơn giá hoàn thiện', value: '500.000đ – 600.000đ / mét ngang cửa (Bao gồm vải + suốt + trụ đỡ + công lắp đặt)' },
      { label: 'Chính sách bảo hành', value: 'Bảo hành 5 năm thanh suốt, trụ đỡ & khuyên Ore không bong tróc' },
    ],
    articleParagraphs: [
      'Bên cạnh hệ rèm âm trần thạch cao, dòng Rèm Vải Ore Đục Lỗ treo trên thanh suốt hợp kim nhôm vẫn luôn giữ vững vị thế là lựa chọn quốc dân nhờ độ bền cơ học vượt trội, sóng rèm tròn sâu và khả năng lắp đặt linh hoạt trên mọi bề mặt tường gạch ngay cả khi trần nhà không làm hộc thạch cao.',
      'Tại các công trình nhà ở gia đình (Ảnh 01–05), Xưởng Rèm Ngọc Tuyến – Tuyến Hoa sử dụng chất vải gấm dệt 3 lớp dày dặn với hai gam màu thời thượng là Xanh Cổ Vịt (Peacock Blue) và Ghi Xám trung tính, phối cùng thanh suốt nhôm vân gỗ hoặc trắng sứ giúp phòng khách luôn mát mẻ và sang trọng.',
      'Đặc biệt, Xưởng Rèm Ngọc Tuyến tự hào là đối tác trực tiếp may đo và lắp đặt rèm cửa cho hàng loạt phòng học, trường học và hội trường trên địa bàn (Ảnh 06–09). Các mẫu rèm lớp học màu Xanh Dương Đậm và Vàng Kim Ánh Đồng giúp cản nắng gắt chiếu vào bàn học sinh, chống lóa bảng phấn, màn hình tivi/máy chiếu và giữ hơi lạnh điều hòa hiệu quả với mức giá gốc tận xưởng ưu đãi nhất.',
    ],
    facebookPostCopy: `🏫 [09 ẢNH THI CÔNG THỰC TẾ] RÈM VẢI ORE ĐỤC LỖ PHÒNG KHÁCH GIA ĐÌNH & CÔNG TRÌNH PHÒNG HỌC TRƯỜNG HỌC – XƯỞNG RÈM NGỌC TUYẾN
✨ Sóng rèm tròn sâu – Kéo trượt siêu êm – Cản nắng nóng 100% & giữ nhiệt điều hòa!
💰 BÁO GIÁ TRỌN GÓI TẬN XƯỞNG (Đã bao gồm vải + thanh suốt nhôm Ø32 + khuyên Ore + công lắp):
👉 Rèm Vải Ore Phòng Khách & Phòng Ngủ Gia Đình (Màu Xanh Cổ Vịt / Ghi Xám): 600.000đ / m ngang
👉 Rèm Vải Ore Công Trình Trường Học · Lớp Học · Hội Trường (Màu Xanh Dương Đậm / Vàng Kim Ánh Đồng): 500.000đ – 550.000đ / m ngang (Ưu đãi chiết khấu thêm cho số lượng lớn toàn trường!)
✅ Thi công nhanh gọn vào ngày nghỉ cuối tuần để không ảnh hưởng giờ học của các em học sinh.
✅ Bảo hành 5 năm toàn bộ thanh suốt, trụ đỡ và phụ kiện khuyên Ore.
📍 Xưởng May & Showroom: Chợ Cháy – Ứng Hòa – Hà Nội
🌐 Website: https://tuyenhoa-weld.vercel.app/
📞 Hotline / Zalo liên hệ báo giá công trình & gia đình: 0344.727.528`,
  },
  {
    id: 'may-do-dem-ghe-go-phong-khach-goi-tua-theu-chu-tho-sofa-go-ngoc-tuyen-2027',
    code: 'DG-NT-2027-01',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chăn Ga · Màn Khung',
    title:
      '[May Đo Đệm Ghế Gỗ Phòng Khách & Gối Tựa Thêu Chữ Thọ Theo Yêu Cầu] Bộ Đệm Ghế Gỗ Gụ Đỏ Đô Thêu Chữ Thọ Vàng Kim & Bộ Đệm Sofa Gỗ Hiện Đại Nâu Socola Cao Cấp',
    shortTitle: 'May Đo Đệm Ghế Gỗ & Gối Tựa Thêu Chữ Thọ Theo Yêu Cầu (04 Ảnh Thực Tế)',
    priceDisplay: '1.850.000đ – 3.450.000đ / bộ',
    marketPriceRange: '2.650.000đ – 4.950.000đ / bộ',
    marketPriceNote:
      'Giá xuất xưởng may đo trực tiếp theo đúng số đo lòng ghế của từng gia đình (đã bao gồm ruột đệm bông ép/mút ép PE tỷ trọng cao chống xẹp lún, vỏ gấm thêu hoặc vải nỉ/bố nhập khẩu có khóa kéo tháo giặt & trọn bộ gối tựa lưng đồng màu).',
    marketPriceTiers: [
      {
        sizeOrOption: 'Bộ Đệm Ghế Gỗ Truyền Thống (Trường Kỷ / Minh Quốc Đào / Tần Thủy Hoàng: 01 Ghế Dài + 02 Ghế Đơn + 05 Gối Tựa Thêu Chữ Thọ)',
        marketPrice: '2.650.000đ – 3.200.000đ / bộ',
        storePrice: '1.850.000đ – 2.250.000đ / bộ',
        note: 'Vỏ gấm lụa Đỏ Đô / Vàng Hoàng Gia thêu Chữ Thọ vàng kim sắc nét, dày 5cm hoặc 7cm vừa khít lòng ghế',
      },
      {
        sizeOrOption: 'Bộ Đệm Sofa Gỗ Tự Nhiên Hiện Đại Dày 9cm – 12cm (Gỗ Sồi / Gỗ Óc Chó / Gỗ Hương Xám: Văng Dài + Ghế Đơn + Đôn + Gối Tựa)',
        marketPrice: '3.800.000đ – 4.950.000đ / bộ',
        storePrice: '2.650.000đ – 3.450.000đ / bộ',
        note: 'Vỏ vải nỉ/bố Hàn Quốc màu Nâu Socola / Ghi Xám / Kem Be, lõi mút ép PE hoặc cao su tổng hợp vuông thành sắc cạnh',
      },
      {
        sizeOrOption: 'Đặt May Lẻ Đệm Ghế Gỗ Hoặc Thay Vỏ Đệm Ghế – Gối Tựa Theo Kích Thước Riêng',
        marketPrice: '550.000đ – 850.000đ / m dài',
        storePrice: '380.000đ – 580.000đ / m dài',
        note: 'Thợ Tuyến Hoa tới tận nhà đo dưỡng giấy cho các bộ ghế có tay vịn lượn cong phức tạp, bảo hành lõi đệm 5 năm',
      },
    ],
    numericPrice: 1850000,
    unitLabel: '1 bộ hoàn thiện (Đệm ghế dài + ghế đơn + gối tựa)',
    standardDimensions:
      'Đo cắt trực tiếp theo lòng ghế thực tế (dày 5cm · 7cm · 9cm · 10cm · 12cm), cắt lượn góc tay ghế chuẩn từng milimet',
    mediaType: 'image',
    imageUrl:
      '/assets/aistudio/916149584_2655933174828352_1494451808136905988_n_863cc740.webp',
    secondaryImages: [
      '/assets/aistudio/914715303_2653464348408568_6227092824584064503_n_3cf13d20.webp',
      '/assets/aistudio/916579881_2653464345075235_3318266605503937616_n_5b471eb2.webp',
      '/assets/aistudio/913323933_2653464388408564_7475319076685946512_n_33b628ae.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/916149584_2655933174828352_1494451808136905988_n_863cc740.webp': {
        badge: 'Ảnh 01/04 · Bộ Đệm Ghế Gỗ Gụ & 05 Gối Tựa Đỏ Đô Thêu Chữ Thọ Vàng Kim',
        caption:
          'Bàn giao thực tế bộ đệm ghế gỗ chạm khắc truyền thống kèm 05 gối tựa lưng bọc gấm Đỏ Đô thêu biểu tượng Chữ Thọ Tròn vàng kim rực rỡ tại phòng khách gia đình treo bức tranh "Sơn Thủy Hữu Tình".',
      },
      '/assets/aistudio/914715303_2653464348408568_6227092824584064503_n_3cf13d20.webp': {
        badge: 'Ảnh 02/04 · Bộ Đệm Sofa Gỗ Tự Nhiên Hiện Đại Màu Nâu Socola Cạnh Cầu Thang Kính (Góc 1)',
        caption:
          'Bộ đệm ghế sofa gỗ tự nhiên chân choãi hiện đại bọc vải nỉ/bố cao cấp màu Nâu Socola ấm áp, gồm đệm ngồi dày 9cm và hệ đệm tựa lưng đồng bộ đặt cạnh vách cầu thang kính cường lực.',
      },
      '/assets/aistudio/916579881_2653464345075235_3318266605503937616_n_5b471eb2.webp': {
        badge: 'Ảnh 03/04 · Chính Diện Bộ Đệm Sofa Gỗ Nâu Socola Quanh Bàn Trà Mặt Kính Đen (Góc 2)',
        caption:
          'Góc chụp chính diện bộ đệm sofa gỗ màu Nâu Socola: Từng tấm đệm văng dài, ghế đơn và đôn ngồi được cắt may vuông thành sắc cạnh, ôm khít 100% khung gỗ tự nhiên mà không bị xô lệch.',
      },
      '/assets/aistudio/913323933_2653464388408564_7475319076685946512_n_33b628ae.webp': {
        badge: 'Ảnh 04/04 · Góc Nhìn Từ Trên Cao Kiểm Chứng Độ Phẳng Phiu & Khít Khung Gỗ (Góc 3)',
        caption:
          'Góc nhìn từ tầng lửng xuống bộ sofa gỗ cho thấy bề mặt đệm Nâu Socola phẳng phiu tuyệt đối, đường may viền chỉ đôi sắc sảo và phôi đệm tỷ trọng cao ngồi êm không xẹp lún.',
      },
    },
    highlightTag: '04 Ảnh Thực Tế · May Đo Đệm Ghế Gỗ Chuẩn Từng Milimet',
    summary:
      'Dịch vụ đo đạc tận nhà và gia công trực tiếp tại Xưởng Ngọc Tuyến – Tuyến Hoa cho cả 2 dòng ghế phòng khách phổ biến nhất: Bộ Đệm Ghế Gỗ Chạm Khắc Truyền Thống Gấm Đỏ Đô Thêu Chữ Thọ Vàng Kim và Bộ Đệm Sofa Gỗ Tự Nhiên Hiện Đại Bọc Vải Nỉ/Bố Nâu Socola Dày 9–12cm.',
    visualAnnotations: [
      {
        label: 'May Đo Chuẩn Khít Từng Góc Cột & Tay Vịn Ghế Gỗ',
        detail:
          'Thợ kỹ thuật trực tiếp đo từng chiều rộng, chiều sâu lòng ghế và cắt dưỡng góc trụ cột để tấm đệm nằm khít 100% trong lòng ghế gỗ gụ, gỗ hương hay sofa gỗ sồi.',
      },
      {
        label: 'Gấm Thêu Chữ Thọ Truyền Thống & Nỉ Bố Hiện Đại',
        detail:
          'Đầy đủ 2 phong cách: Vải gấm Đỏ Đô thêu Chữ Thọ vàng kim mang tài lộc, trường thọ cho ghế gỗ truyền thống; và vải nỉ/bố Nâu Socola sang trọng cho sofa gỗ hiện đại.',
      },
      {
        label: 'Lõi Bông Ép Hàn Quốc / Mút Ép PE Chống Xẹp Lún 5 Năm',
        detail:
          'Sử dụng phôi bông ép cứng phẳng hoặc mút ép PE/cao su tổng hợp đàn hồi cao, giữ form vuông thành sắc cạnh suốt nhiều năm sử dụng và có khóa kéo chữ L dễ tháo vỏ giặt.',
      },
    ],
    specs: [
      { label: 'Chất liệu vỏ bọc', value: 'Vải Gấm Lụa Thêu Chữ Thọ Vàng Kim · Vải Nỉ Nhung / Vải Bố Hàn Quốc / Da Công Nghiệp' },
      { label: 'Chất liệu ruột đệm', value: 'Bông ép Hàn Quốc ép nhiệt cứng phẳng hoặc Mút ép PE / Cao su tổng hợp đàn hồi cao' },
      { label: 'Độ dày tùy chọn', value: '5cm · 7cm (Ghế gỗ truyền thống) | 9cm · 10cm · 12cm (Sofa gỗ hiện đại)' },
      { label: 'Thiết kế tiện ích', value: 'Khóa kéo giấu kín hình chữ L dễ tháo vỏ giặt, mặt đáy lót hạt chống trượt' },
      { label: 'Bảo hành & Đo đạc', value: 'Bảo hành lõi đệm 5 năm không xẹp lún · Miễn phí đo đạc & giao lắp tận phòng khách' },
    ],
    articleParagraphs: [
      'Những bộ bàn ghế gỗ tự nhiên (từ ghế gỗ gụ, gỗ hương chạm khắc truyền thống tới các bộ sofa gỗ sồi, gỗ óc chó hiện đại) khi được trang bị thêm bộ đệm ngồi và gối tựa lưng may đo vừa vặn không chỉ giúp bảo vệ bề mặt mặt ghế gỗ quý khỏi trầy xước mà còn mang lại sự êm ái, ấm áp cho cả gia đình và khách quý mỗi khi sum họp.',
      'Qua 04 bức ảnh bàn giao thực tế tại phòng khách khách hàng, Xưởng Chăn Ga Gối Đệm Ngọc Tuyến – Tuyến Hoa giới thiệu hai mẫu đệm ghế gỗ được yêu thích nhất: Mẫu đệm gấm Đỏ Đô kèm 05 gối tựa thêu Chữ Thọ Tròn vàng kim (Ảnh 01) tôn vinh vẻ đẹp trang nghiêm, phú quý của bộ ghế gỗ chạm trổ truyền thống; và Mẫu đệm bọc vải nỉ/bố màu Nâu Socola dày 9cm gồm cả đệm ngồi lẫn tựa lưng đứng (Ảnh 02–04) mang hơi thở hiện đại, thanh lịch cho bộ sofa gỗ chân choãi cạnh cầu thang kính.',
      'Khác với các loại đệm ghế may sẵn đại trà thường bị hụt hoặc thừa kích thước, Xưởng Ngọc Tuyến – Tuyến Hoa nhận đo đạc trực tiếp từng milimet lòng ghế tại nhà khách hàng, cắt lượn chuẩn xác quanh các góc cột tay vịn và bảo hành phôi đệm không xẹp lún suốt 5 năm.',
    ],
    facebookPostCopy: `🛋️ [04 ẢNH BÀN GIAO THỰC TẾ] MAY ĐO ĐỆM GHẾ GỖ PHÒNG KHÁCH & GỐI TỰA THÊU CHỮ THỌ THEO KÍCH THƯỚC YÊU CẦU – XƯỞNG NGỌC TUYẾN – TUYẾN HOA
✨ Đo cắt chuẩn từng milimet lòng ghế – Vuông thành sắc cạnh – Ngồi êm không xẹp lún bảo hành 5 năm!
💰 BẢNG GIÁ XUẤT XƯỞNG TRỌN BỘ (Cả đệm ghế dài + ghế đơn + bộ gối tựa đồng màu):
1️⃣ Bộ Đệm Ghế Gỗ Truyền Thống (Gấm Đỏ Đô / Vàng Hoàng Gia + 05 Gối Tựa Thêu Chữ Thọ Vàng Kim, dày 5–7cm): 1.850.000đ – 2.250.000đ / bộ
2️⃣ Bộ Đệm Sofa Gỗ Tự Nhiên Hiện Đại (Vải Nỉ/Bố Hàn Quốc Màu Nâu Socola / Ghi Xám / Kem Be, dày 9–12cm cả đệm ngồi & tựa lưng): 2.650.000đ – 3.450.000đ / bộ
3️⃣ Đặt may lẻ đệm ghế / Thay vỏ đệm ghế có khóa kéo tháo giặt: 380.000đ – 580.000đ / m dài
✅ Miễn phí mang bảng mẫu vải Gấm – Nỉ – Bố – Da tới tận nhà đo đạc lòng ghế và cắt dưỡng góc tay vịn.
📍 Showroom & Xưởng May: Chợ Cháy – Ứng Hòa – Hà Nội
🌐 Website: https://tuyenhoa-weld.vercel.app/
📞 Hotline / Zalo đặt lịch đo đệm ghế gỗ tại nhà: 0344.727.528`,
  },

  // ===========================================================================
  // 00A-FOUR-FLAGSHIP-MATTRESS-BRANDS-2027. CHUYÊN ĐỀ 4 THƯƠNG HIỆU ĐỆM LỚN ĐÃ CHỈNH SỬA ẢNH BẢNG GIÁ HD WEBP:
  //   1. DKD-NT-01: NỆM CAO SU 100% THIÊN NHIÊN KYMDAN DELUXE & MASSAGE (BẢO HÀNH 15 NĂM)
  //   2. DSH-NT-01: ĐỆM SÔNG HỒNG BACK ESSENTIAL THẾ HỆ 4 & ĐỆM BÔNG TINH KHIẾT SIÊU NẢY FIBER VỎ GẤM
  //   3. DEV-NT-01: ĐỆM BÔNG ÉP HÀN QUỐC EVERON ARTEMIS (BÔNG ADVANSA ĐỨC) & EVERON CERAMIC TIA HỒNG NGOẠI
  //   4. DVK-NT-01: ĐỆM BÔNG ÉP NANO KHÁNG KHUẨN GẤP 3, M2 ECOLIFE & ĐỆM LÒ XO TÚI ĐỘC LẬP VIKOSAN
  // ===========================================================================
  {
    id: 'chuyen-de-nem-cao-su-thien-nhien-kymdan-deluxe-massage-dkdnt01',
    code: 'DKD-NT-01',
    category: 'man-khung-1tr',
    categoryName: 'Chuyên Đề 4 Thương Hiệu Đệm · Nệm Cao Su Thiên Nhiên Kymdan',
    title: '[Chuyên Đề Nệm Cao Su Kymdan 2026–2027] Nệm Cao Su 100% Thiên Nhiên Kymdan Deluxe & Kymdan Massage Cấu Trúc Lỗ Vuông Tổ Ong – Bảo Hành Chính Hãng 15 Năm',
    shortTitle: 'Nệm Cao Su 100% Thiên Nhiên Kymdan Deluxe & Massage (BH 15 Năm)',
    priceDisplay: '11.260.000đ – 26.850.000đ / tấm',
    marketPriceRange: 'Giá niêm yết hãng: 12.500.000đ – 29.800.000đ / tấm (Tặng bộ ga gối lụa Tencel & gối cao su 1,45Tr)',
    marketPriceNote: 'Đã chỉnh sửa bộ đôi bảng giá & sơ đồ kỹ thuật chuẩn HD WebP tại Đại lý Chăn Ga Gối Đệm Ngọc Tuyến – Tuyến Hoa: Nệm Kymdan được đúc nguyên khối từ 100% mủ cao su thiên nhiên tinh khiết với cấu trúc chân lỗ vuông tổ ong kết hợp hàng nghìn lỗ thông hơi tròn và núm gai massage bấm huyệt mặt trên, nâng đỡ cột sống chuẩn y khoa.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Nệm Cao Su Kymdan Deluxe Tiêu Chuẩn · Cỡ 1m6×2m & 1m8×2m (Độ Dày 5cm)',
        marketPrice: '12.500.000đ – 14.100.000đ',
        storePrice: '11.260.000đ – 12.690.000đ',
        note: 'Bọc sẵn áo gấm thun khóa kéo chữ U chính hãng, bảo hành 15 năm không xẹp lún, gọn nhẹ dễ vệ sinh',
      },
      {
        sizeOrOption: '2. Nệm Cao Su Kymdan Deluxe Chuẩn Y Khoa · Cỡ 1m6×2m & 1m8×2m (Độ Dày 10cm – Bán Chạy Nhất)',
        marketPrice: '18.600.000đ – 21.100.000đ',
        storePrice: '16.740.000đ – 18.990.000đ',
        note: 'Độ dày vàng 10cm nâng đỡ hoàn hảo 5 vùng cột sống, tặng kèm bộ ga gối Lụa Tencel 60s + 02 gối cao su',
      },
      {
        sizeOrOption: '3. Nệm Cao Su Kymdan Massage Bấm Huyệt & Phiên Bản Biệt Thự Dày 15cm (1m6×2m & 1m8×2m)',
        marketPrice: '19.900.000đ – 29.800.000đ',
        storePrice: '17.950.000đ – 26.850.000đ',
        note: 'Bề mặt đúc liền hàng nghìn núm gai massage kích thích tuần hoàn máu vùng thắt lưng, giảm đau mỏi vai gáy',
      },
    ],
    numericPrice: 11260000,
    unitLabel: '1 tấm Nệm Cao Su 100% Thiên Nhiên Kymdan chính hãng kèm áo bọc gấm thun & bộ quà tặng 1,45Tr',
    standardDimensions: 'Đủ kích thước: 1m2×2m · 1m4×2m · 1m6×2m · 1m8×2m · 2m×2m2 | Độ dày: 5cm · 7.5cm · 10cm · 12.5cm · 15cm',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/DKD_NT_2027_01_bang_gia_nem_cao_su_kymdan_deluxe_hd.webp',
    secondaryImages: [
      '/assets/aistudio/DKD_NT_2027_02_nem_kymdan_massage_cau_truc_to_ong_hd.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/DKD_NT_2027_01_bang_gia_nem_cao_su_kymdan_deluxe_hd.webp': {
        badge: 'Ảnh 1/2 · Bảng Giá Nệm Cao Su 100% Thiên Nhiên Kymdan Deluxe & Massage 2026–2027 (HD WebP)',
        caption: 'Thiết kế bảng giá trực quan sắc nét kèm sơ đồ cấu trúc mặt dưới lỗ vuông tổ ong chịu lực và mặt trên hàng nghìn lỗ tròn thoáng khí & núm gai massage tại Showroom Ngọc Tuyến – Tuyến Hoa.',
      },
      '/assets/aistudio/DKD_NT_2027_02_nem_kymdan_massage_cau_truc_to_ong_hd.webp': {
        badge: 'Ảnh 2/2 · Chuyên Đề Y Khoa Giấc Ngủ: Mặt Cắt Đàn Hồi Đa Tầng & So Sánh Kymdan Deluxe – Massage',
        caption: 'Phân tích tỷ trọng bọt cao su 175–200 kg/m³ nâng đỡ cột sống theo đường cong sinh lý, đối lưu không khí kép và đặc quyền bảo hành 15 năm tại Đại lý Tuyến Hoa.',
      },
    },
    highlightTag: 'Đã Chỉnh Sửa HD · Bảo Hành 15 Năm · Chuẩn Y Khoa',
    summary:
      'Cập nhật bảng giá và hình ảnh chỉnh sửa HD chuẩn WebP cho dòng Nệm Cao Su 100% Thiên Nhiên Kymdan Deluxe & Kymdan Massage tại Đại lý Ngọc Tuyến – Tuyến Hoa: Đúc nguyên khối từ mủ cao su tự nhiên với cấu trúc lỗ vuông tổ ong độc quyền, nâng đỡ cột sống chuẩn y khoa cho người đau thắt lưng – thoát vị đĩa đệm, kháng khuẩn, chống cháy lan và bảo hành chính hãng 15 năm.',
    visualAnnotations: [
      {
        label: 'Cấu trúc độc quyền 01: Chân nệm lỗ vuông tổ ong & Mặt trên hàng nghìn lỗ thông hơi tròn',
        detail:
          'Sự kết hợp giữa hệ chân vuông chịu lực mặt dưới và hàng nghìn lỗ tròn đối lưu không khí mặt trên giúp nệm Kymdan chịu lực nén cực cao mà vẫn thoáng mát suốt mùa hè miền Bắc.',
      },
      {
        label: 'Giá trị y khoa 02: Tỷ trọng cao su chuẩn 175–200 kg/m³ giữ thẳng cột sống thắt lưng',
        detail:
          'Độ đàn hồi tối ưu giúp nâng đỡ đồng đều 5 vùng cơ thể (đầu, vai, lưng, hông, chân), không gây lún võng và hoàn toàn không truyền rung động sang người nằm cạnh khi trở mình.',
      },
      {
        label: 'Đặc quyền Tuyến Hoa 03: Bảo hành 15 năm trùng mã dập nổi & Tặng bộ quà 1.450.000đ',
        detail:
          'Khách mua nệm Kymdan tại Showroom Tuyến Hoa được kiểm tra mã số dập nổi trên thành nệm trùng khớp sổ bảo hành 15 năm, tặng ngay 01 bộ ga gối Lụa Tencel 60s + 02 gối cao su thiên nhiên.',
      },
    ],
    specs: [
      { label: 'Thương hiệu & Dòng nệm', value: 'Kymdan Chính Hãng (Kymdan Deluxe Tiêu Chuẩn & Kymdan Massage Bấm Huyệt)' },
      { label: 'Chất liệu lõi nệm', value: '100% Mủ cao su thiên nhiên nguyên chất · Cấu trúc lỗ vuông tổ ong + lỗ tròn' },
      { label: 'Độ dày & Kích thước', value: 'Dày 5cm, 7.5cm, 10cm, 15cm | Rộng 1m2, 1m4, 1m6, 1m8, 2m×2m2' },
      { label: 'Thời hạn bảo hành', value: '15 Năm chính hãng (Độ bền thực tế 20 – 25 năm sử dụng)' },
      { label: 'Quà tặng & Giao lắp', value: 'Tặng bộ ga gối Lụa Tencel + 02 gối cao su · Miễn phí giao lắp tận giường' },
    ],
    articleParagraphs: [
      'Trong thế giới chăm sóc giấc ngủ, Nệm Cao Su Thiên Nhiên Kymdan luôn giữ vị thế biểu tượng nhờ công nghệ chế biến 100% mủ cao su tự nhiên không pha tạp chất, đạt tỷ trọng bọt cao su lý tưởng 175–200 kg/m³. Khác với các dòng đệm quá mềm gây võng lưng hoặc quá cứng gây chèn ép bả vai, nệm Kymdan ôm sát đường cong sinh lý của cột sống ở mọi tư thế nằm ngửa hay nằm nghiêng.',
      'Tại Đại lý Chăn Ga Gối Đệm Ngọc Tuyến – Tuyến Hoa (Chợ Cháy, Ứng Hòa, Hà Nội), chúng tôi đã biên tập và chỉnh sửa bộ đôi bảng giá – sơ đồ kỹ thuật HD sắc nét cho cả hai dòng chủ lực: Kymdan Deluxe (bề mặt phẳng mịn thoáng khí cho mọi lứa tuổi) và Kymdan Massage (bề mặt đúc liền hàng nghìn núm gai massage bấm huyệt nhẹ nhàng giúp tăng tuần hoàn máu và xua tan đau mỏi thắt lưng).',
      'Mỗi tấm nệm Kymdan bàn giao tới tay khách hàng đều nguyên đai nguyên kiện, có mã số dập nổi trên thành phôi cao su trùng khớp hoàn toàn với phiếu bảo hành 15 năm, đi kèm gói quà tặng bộ ga gối lụa Tencel 60s, đôi gối cao su thiên nhiên và tấm bảo vệ nệm chống thấm cao cấp.'
    ],
    facebookPostCopy: `👑 [CHUYÊN ĐỀ NỆM CAO SU KYMDAN CHÍNH HÃNG 2026–2027] NỆM CAO SU 100% THIÊN NHIÊN KYMDAN DELUXE & MASSAGE – BẢO HÀNH 15 NĂM TẠI SHOWROOM TUYẾN HOA 👑
✨ Đỉnh cao nâng đỡ cột sống chuẩn y khoa – Độ bền thực tế 20–25 năm – Không truyền động khi người nằm cạnh trở mình!

🌿 5 ƯU ĐIỂM VÀNG CỦA NỆM CAO SU KYMDAN TẠI ĐẠI LÝ NGỌC TUYẾN – TUYẾN HOA:
✅ 100% mủ cao su thiên nhiên nguyên khối: Mặt dưới cấu trúc lỗ vuông tổ ong chịu lực, mặt trên hàng nghìn lỗ thông hơi tròn thoáng mát 4 mùa.
✅ Dòng Kymdan Massage đúc liền hàng nghìn núm gai bấm huyệt lưng, hỗ trợ tuyệt vời cho người đau thắt lưng, thoát vị đĩa đệm và người lớn tuổi.
✅ Kháng khuẩn tự nhiên, kháng côn trùng, không mùi hôi và chống cháy lan đạt chuẩn quốc tế.

💰 BẢNG GIÁ ƯU ĐÃI NỆM KYMDAN TẠI SHOWROOM TUYẾN HOA:
• Kymdan Deluxe 1m6×2m (dày 5cm): 11.260.000đ | 1m8×2m (dày 5cm): 12.690.000đ
• Kymdan Deluxe 1m6×2m (dày 10cm chuẩn y khoa): 16.740.000đ | 1m8×2m (dày 10cm): 18.990.000đ
• Kymdan Massage 1m6×2m (dày 10cm): 17.950.000đ | 1m8×2m (dày 10cm): 20.250.000đ
🎁 TẶNG NGAY: 01 Bộ Ga Gối Lụa Tencel 60s + 02 Gối Cao Su Thiên Nhiên + Tấm bảo vệ nệm chống thấm (Tổng trị giá 1.450.000đ)!
📍 Showroom Ngọc Tuyến – Tuyến Hoa: Chợ Cháy, Ứng Hòa, Hà Nội
📞 Hotline / Zalo tư vấn & giao lắp tận giường: 0344.727.528
🌐 Website: https://tuyenhoa-weld.vercel.app/`,
  },
  {
    id: 'chuyen-de-dem-song-hong-back-essential-sieu-nay-dshnt01',
    code: 'DSH-NT-01',
    category: 'man-khung-1tr',
    categoryName: 'Chuyên Đề 4 Thương Hiệu Đệm · Đệm Sông Hồng Chính Hãng',
    title: '[Chuyên Đề Đệm Sông Hồng 2026–2027] Đệm Sông Hồng Back Essential Thế Hệ 4 & Đệm Bông Tinh Khiết Siêu Nảy Fiber Vỏ Gấm – Chiết Khấu 30%–40% Tại Kho',
    shortTitle: 'Đệm Sông Hồng Back Essential Gen 4 & Siêu Nảy Fiber (Giảm 35%)',
    priceDisplay: '2.380.000đ – 7.950.000đ / tấm',
    marketPriceRange: 'Giá niêm yết hãng: 3.650.000đ – 12.900.000đ / tấm (Chiết khấu 30% – 40% tại Đại lý Cấp 1 Tuyến Hoa)',
    marketPriceNote: 'Đã xử lý xóa sạch logo đơn vị khác trên ảnh gốc và đóng khung Bảng Giá Tổng Hợp Đệm Sông Hồng 2026–2027 chuẩn HD WebP: Quy tụ trọn bộ 3 dòng đệm Sông Hồng bán chạy nhất gồm Đệm Bông Tinh Khiết Vỏ Gấm Gấp 3 (9cm), Đệm Sông Hồng Siêu Nảy Fiber Gấp 2 (15cm–20cm) và tuyệt tác Đệm Cao Cấp Back Essential Thế Hệ 4 (17cm–32cm).',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Đệm Bông Tinh Khiết Sông Hồng Vỏ Gấm Gấp 3 Truyền Thống · 1m6×2m & 1m8×2m (Dày 9cm)',
        marketPrice: '3.650.000đ – 4.150.000đ',
        storePrice: '2.380.000đ – 2.690.000đ',
        note: 'Lõi bông tinh khiết kháng khuẩn ép nhiệt không dùng keo hóa chất, gọn nhẹ, bền bỉ, bảo hành 5 năm',
      },
      {
        sizeOrOption: '2. Đệm Sông Hồng Siêu Nảy Fiber Thế Hệ Mới Gấp 2 · 1m6×2m & 1m8×2m (Dày 15cm – 20cm)',
        marketPrice: '5.950.000đ – 7.800.000đ',
        storePrice: '3.850.000đ – 4.950.000đ',
        note: 'Công nghệ ép lượn sóng kết hợp lớp Foam đàn hồi cao ở giữa, bề thế như đệm lò xo nhưng dễ gấp gọn',
      },
      {
        sizeOrOption: '3. Đệm Cao Cấp Sông Hồng Back Essential Thế Hệ 4 Nguyên Tấm · 1m6×2m & 1m8×2m (Dày 22cm – 27cm)',
        marketPrice: '10.800.000đ – 12.900.000đ',
        storePrice: '6.750.000đ – 7.950.000đ',
        note: 'Mặt gấm thun co giãn 4 chiều chần Memory Foam chuẩn Mỹ, cảm giác nằm êm sang trọng chuẩn khách sạn 5 sao',
      },
    ],
    numericPrice: 2380000,
    unitLabel: '1 tấm Đệm Sông Hồng chính hãng nguyên tem chống giả SMS kèm quà tặng đôi gối Sông Hồng',
    standardDimensions: 'Đủ kích thước: 1m2×1m9 · 1m5×1m9 · 1m6×2m · 1m8×2m · 2m×2m2 | Độ dày: 9cm · 15cm · 20cm · 22cm · 27cm',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/DSH_NT_2027_01_bang_gia_dem_song_hong_back_essential_sieu_nay_hd.webp',
    imageCaptions: {
      '/assets/aistudio/DSH_NT_2027_01_bang_gia_dem_song_hong_back_essential_sieu_nay_hd.webp': {
        badge: 'Bảng Giá & Hình Ảnh Đã Chỉnh Sửa HD · Đệm Sông Hồng Back Essential Gen 4 & Siêu Nảy Fiber',
        caption: 'Tổng hợp hình ảnh thực tế đã làm sạch watermark và bảng giá niêm yết 7 quy cách Đệm Sông Hồng chính hãng (chiết khấu 30%–40%) tại Đại lý Cấp 1 Ngọc Tuyến – Tuyến Hoa.',
      },
    },
    highlightTag: 'Đại Lý Cấp 1 Sông Hồng · Giảm 30%–40%',
    summary:
      'Chuyên đề tổng hợp và bảng giá HD chuẩn WebP cho toàn bộ các dòng Đệm Sông Hồng chính hãng 2026–2027 tại Showroom Tuyến Hoa: Từ dòng Bông Tinh Khiết Vỏ Gấm Gấp 3 quốc dân (chỉ từ 2.380.000đ), dòng Sông Hồng Siêu Nảy Fiber Gấp 2 dày 15–20cm đến dòng cao cấp Back Essential Thế Hệ 4 kết hợp Memory Foam chuẩn Mỹ.',
    visualAnnotations: [
      {
        label: 'Công nghệ lõi bông 01: Ép cách nhiệt lượn sóng chữ S không dùng hóa chất',
        detail:
          'Khác với đệm bông ép thông thường ép ngang dễ xẹp, Sông Hồng ép sợi bông tinh khiết kháng khuẩn Ion Bạc theo cấu trúc lượn sóng thẳng đứng, giúp tấm đệm có độ đàn hồi tự nhiên và thoáng khí gấp đôi.',
      },
      {
        label: 'Đột phá Thế Hệ 4: Sự kết hợp giữa Bông Tinh Khiết & Memory Foam chuẩn Mỹ',
        detail:
          'Dòng Back Essential Gen 4 và Siêu Nảy Fiber bổ sung tầng Memory Foam nâng đỡ 5 vùng cơ thể cùng bề mặt vải gấm dệt kim chần xoáy sang trọng, mang lại diện mạo bề thế như đệm lò xo khách sạn 5 sao.',
      },
      {
        label: 'Cam kết chính hãng 03: Logo dập nổi trên lõi bông & Tem điện tử cào SMS',
        detail:
          'Mỗi tấm đệm Sông Hồng tại Đại lý Cấp 1 Tuyến Hoa đều có logo Sông Hồng dập nổi trực tiếp trên từng tấm ruột bông trắng tinh khiết, khóa kéo dập logo và tem cào chống hàng giả của nhà máy.',
      },
    ],
    specs: [
      { label: 'Thương hiệu', value: 'Chăn Ga Gối Đệm Sông Hồng Chính Hãng (Đại Lý Cấp 1 Tuyến Hoa)' },
      { label: 'Các dòng sản phẩm', value: 'Bông Tinh Khiết Gấp 3 (9cm) · Siêu Nảy Fiber Gấp 2 (15–20cm) · Back Essential Gen 4 (22–27cm)' },
      { label: 'Chất liệu an toàn', value: '100% Bông tinh khiết kháng khuẩn Ion Bạc + Memory Foam đàn hồi cao' },
      { label: 'Mức chiết khấu', value: 'Giảm trực tiếp 30% – 40% so với giá niêm yết nhà máy + Tặng đôi ruột gối' },
      { label: 'Bảo hành & Giao nhận', value: 'Bảo hành chính hãng 5 năm · Miễn phí giao đệm tận giường' },
    ],
    articleParagraphs: [
      'Suốt hơn hai thập kỷ qua, Đệm Sông Hồng luôn được mệnh danh là "thương hiệu đệm quốc dân" của người Việt nhờ triết lý sản xuất xanh: sử dụng 100% bông tinh khiết kháng khuẩn ép lượn sóng không dùng keo dính hóa học, an toàn tuyệt đối cho cả trẻ sơ sinh, phụ nữ mang thai và người lớn tuổi có làn da nhạy cảm.',
      'Trong bộ ảnh chuyên đề DSH-NT-01 vừa được chỉnh sửa chuẩn HD trên website Ngọc Tuyến – Tuyến Hoa, quý khách có thể dễ dàng so sánh trực quan 3 phân khúc Đệm Sông Hồng: Dòng Vỏ Gấm Gấp 3 dày 9cm gọn nhẹ (2.380.000đ – 2.690.000đ); dòng Siêu Nảy Fiber Gấp 2 dày 15cm–20cm cho phòng cưới hiện đại (3.850.000đ – 4.950.000đ); và dòng đỉnh cao Back Essential Thế Hệ 4 dày 22cm–27cm chuẩn khách sạn 5 sao (6.750.000đ – 7.950.000đ).',
      'Là Đại lý Cấp 1 phân phối trực tiếp từ nhà máy Sông Hồng về tổng kho Chợ Cháy – Ứng Hòa, Showroom Tuyến Hoa cam kết chiết khấu sâu 30%–40% kèm quà tặng ruột gối Sông Hồng chính hãng và miễn phí vận chuyển tận nhà.'
    ],
    facebookPostCopy: `🌸 [BẢNG GIÁ ĐỆM SÔNG HỒNG CHÍNH HÃNG 2026–2027] BACK ESSENTIAL GEN 4 & ĐỆM BÔNG TINH KHIẾT SIÊU NẢY FIBER – GIẢM SÂU 30%–40% TẠI ĐẠI LÝ CẤP 1 TUYẾN HOA 🌸
✨ Bông tinh khiết kháng khuẩn Ion Bạc không hóa chất – Ép lượn sóng siêu nảy không xẹp lún – An toàn tuyệt đối cho cả gia đình!

💎 BẢNG GIÁ ƯU ĐÃI CÁC DÒNG ĐỆM SÔNG HỒNG TẠI SHOWROOM TUYẾN HOA:
1️⃣ Đệm Bông Tinh Khiết Vỏ Gấm Gấp 3 (Dày 9cm):
• Cỡ 1m6×2m: Giá hãng 3.650.000đ  sale còn 👉 2.380.000đ
• Cỡ 1m8×2m: Giá hãng 4.150.000đ sale còn 👉 2.690.000đ
2️⃣ Đệm Sông Hồng Siêu Nảy Fiber Gấp 2 (Kết hợp Foam đàn hồi cao):
• Cỡ 1m6×2m (dày 15cm): 3.850.000đ | 1m8×2m (dày 15cm): 4.350.000đ | 1m8×2m (dày 20cm): 4.950.000đ
3️⃣ Đệm Cao Cấp Sông Hồng Back Essential Thế Hệ 4 (Chuẩn khách sạn 5 sao):
• Cỡ 1m6×2m (dày 22cm): 6.750.000đ | 1m8×2m (dày 27cm): 7.950.000đ

🎁 TẶNG KÈM đôi ruột gối Sông Hồng chính hãng + Miễn phí giao lắp tận giường!
📍 Đại Lý Cấp 1 Ngọc Tuyến – Tuyến Hoa: Chợ Cháy, Ứng Hòa, Hà Nội
📞 ĐT / Zalo đặt hàng: 0344.727.528
🌐 Website: https://tuyenhoa-weld.vercel.app/`,
  },
  {
    id: 'chuyen-de-dem-everon-artemis-ceramic-han-quoc-devnt01',
    code: 'DEV-NT-01',
    category: 'man-khung-1tr',
    categoryName: 'Chuyên Đề 4 Thương Hiệu Đệm · Đệm Everon Hàn Quốc',
    title: '[Chuyên Đề Đệm Hàn Quốc Everon 2026–2027] Đệm Bông Ép Everon Artemis Bông Advansa Đức, Everon Ceramic Tia Hồng Ngoại & Vỏ Gấm Truyền Thống – Giảm 25%–30%',
    shortTitle: 'Đệm Bông Ép Hàn Quốc Everon Artemis & Ceramic (Giảm 30%)',
    priceDisplay: '2.890.000đ – 7.150.000đ / tấm',
    marketPriceRange: 'Giá niêm yết hãng: 3.890.000đ – 9.850.000đ / tấm (Chiết khấu 25% – 30% tại Đại lý Tuyến Hoa)',
    marketPriceNote: 'Đã xử lý làm sạch watermark đơn vị khác và biên tập Bảng Giá Đệm Everon Hàn Quốc 2026–2027 chuẩn HD WebP: Tổng hợp đầy đủ 3 dòng đệm bông ép danh tiếng của tập đoàn Everpia Hàn Quốc gồm Everon Vỏ Gấm Jacquard Truyền Thống, Everon Ceramic Phát Tia Hồng Ngoại và dòng hoàng gia Everon Artemis chần bông Advansa nhập khẩu Đức.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Đệm Bông Ép Everon Vỏ Gấm Jacquard Truyền Thống Gấp 3 · 1m6×2m & 1m8×2m (Dày 9cm)',
        marketPrice: '3.890.000đ – 4.350.000đ',
        storePrice: '2.890.000đ – 3.250.000đ',
        note: '100% xơ bông Polyester Hàn Quốc ép nhiệt phẳng chuẩn cột sống, khóa kéo YKK & dấu nhiệt Everpia',
      },
      {
        sizeOrOption: '2. Đệm Bông Ép Everon Ceramic Phát Tia Hồng Ngoại · 1m6×2m (9cm) & 1m8×2m (15cm)',
        marketPrice: '4.450.000đ – 6.850.000đ',
        storePrice: '3.350.000đ – 4.950.000đ',
        note: 'Tích hợp sợi Ceramic phát tia hồng ngoại xa thúc đẩy tuần hoàn máu, giữ ấm lưng cho người già',
      },
      {
        sizeOrOption: '3. Đệm Cao Cấp Everon Artemis Chần Bông Advansa Nhập Khẩu Đức · 1m6×2m & 1m8×2m (Dày 15cm – 18cm)',
        marketPrice: '7.650.000đ – 9.850.000đ',
        storePrice: '5.550.000đ – 7.150.000đ',
        note: 'Vải gấm hoa văn hoàng gia chần lớp bông Advansa (Đức) 4 lỗ thoáng khí kháng khuẩn, chống mạt bụi',
      },
    ],
    numericPrice: 2890000,
    unitLabel: '1 tấm Đệm Bông Ép Hàn Quốc Everon chính hãng nguyên tem điện tử Everpia & quà tặng ga gối',
    standardDimensions: 'Đủ kích thước: 1m2×1m9 · 1m5×1m9 · 1m6×2m · 1m8×2m · 2m×2m2 | Độ dày: 5cm · 9cm · 15cm · 18cm',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/DEV_NT_2027_01_bang_gia_dem_everon_artemis_ceramic_hd.webp',
    imageCaptions: {
      '/assets/aistudio/DEV_NT_2027_01_bang_gia_dem_everon_artemis_ceramic_hd.webp': {
        badge: 'Bảng Giá & Hình Ảnh Đã Chỉnh Sửa HD · Đệm Hàn Quốc Everon Artemis & Everon Ceramic',
        caption: 'Bố cục Studio HD sắc nét kết hợp ảnh thực tế Đệm Everon Artemis vỏ gấm vàng hoàng gia đã làm sạch logo bên thứ ba cùng bảng báo giá 7 quy cách chiết khấu 25%–30% tại Showroom Tuyến Hoa.',
      },
    },
    highlightTag: 'Chuẩn Hàn Quốc Everon · Bông Advansa Đức',
    summary:
      'Tổng hợp các mẫu Đệm Bông Ép Hàn Quốc Everon chính hãng đã được chỉnh sửa ảnh bảng giá HD WebP tại Đại lý Ngọc Tuyến – Tuyến Hoa: Nổi bật với độ phẳng chuẩn y khoa bảo vệ cột sống suốt 10–15 năm, lớp bông Advansa nhập khẩu CHLB Đức trên dòng Everon Artemis và sợi Ceramic hồng ngoại lưu thông khí huyết trên dòng Everon Ceramic.',
    visualAnnotations: [
      {
        label: 'Tinh hoa vật liệu 01: Lớp bông Advansa nhập khẩu CHLB Đức trên dòng Everon Artemis',
        detail:
          'Bề mặt đệm Everon Artemis được chần thêm lớp bông Advansa siêu mảnh có cấu trúc 4 lỗ thông khí ngăn chặn sự xâm nhập của vi khuẩn, nấm mốc và mạt bụi, đồng thời tạo độ êm dịu ngay khi đặt lưng.',
      },
      {
        label: 'Công nghệ sức khỏe 02: Sợi Ceramic phát tia hồng ngoại xa (Far-Infrared)',
        detail:
          'Dòng Everon Ceramic sử dụng nguyên liệu sợi gốm Ceramic bền vững dù qua nhiều lần giặt, giúp kích thích tuần hoàn máu dưới da, giữ ấm cơ thể vào mùa đông và giảm đau mỏi lưng cho người lớn tuổi.',
      },
      {
        label: 'Chuẩn mực Hàn Quốc 03: Dấu dập nhiệt Everpia trên lõi bông & Khóa kéo YKK bền bỉ',
        detail:
          'Khi mở khóa kéo YKK kiểm tra bên trong, mỗi tấm phôi bông trắng tinh khiết của Everon đều có dấu dập nhiệt chìm của nhà máy Everpia Hàn Quốc kèm tem điện tử chống giả kích hoạt SMS.',
      },
    ],
    specs: [
      { label: 'Thương hiệu', value: 'Everon Hàn Quốc Chính Hãng – Tập Đoàn Everpia (Phân phối tại Tuyến Hoa)' },
      { label: 'Các dòng đệm chủ lực', value: 'Everon Vỏ Gấm Truyền Thống · Everon Ceramic Hồng Ngoại · Everon Artemis (Advansa Đức)' },
      { label: 'Độ phẳng & Độ bền', value: 'Phẳng chuẩn cột sống (9/10) · Không võng lún suốt 10 – 15 năm sử dụng' },
      { label: 'Bảo hành chính hãng', value: '5 Năm chính hãng Everpia (Tem điện tử SMS & Dấu dập nhiệt lõi bông)' },
      { label: 'Ưu đãi tại Tuyến Hoa', value: 'Chiết khấu 25% – 30% + Tặng bộ ga chun hoặc đôi ruột gối hơi Everon' },
    ],
    articleParagraphs: [
      'Đệm bông ép Everon từ lâu đã trở thành chuẩn mực cho các phòng cưới tân hôn và những gia đình yêu thích bề mặt nằm phẳng vững chãi theo tiêu chuẩn Hàn Quốc. Toàn bộ xơ bông Polyester nguyên sinh được nhập khẩu trực tiếp từ Hàn Quốc, ép cách nhiệt ở mật độ cao nên tấm đệm đanh chắc, nặng tay và giữ phẳng cột sống suốt 10–15 năm.',
      'Để giúp quý khách hàng tại Ứng Hòa – Mỹ Đức – Hà Nội dễ dàng tra cứu, Đại lý Ngọc Tuyến – Tuyến Hoa đã chỉnh sửa và xuất bản bảng giá HD WebP (mã bài DEV-NT-01) đối chiếu rõ ràng cả 3 phân khúc: Everon Vỏ Gấm Truyền Thống 9cm (2.890.000đ – 3.250.000đ), Everon Ceramic tia hồng ngoại (3.350.000đ – 4.950.000đ) và dòng cao cấp nhất Everon Artemis chần bông Advansa Đức dày 15cm–18cm (5.550.000đ – 7.150.000đ).',
      'Mỗi sản phẩm Everon mua tại Showroom Tuyến Hoa đều được hưởng mức chiết khấu trực tiếp 25%–30% so với giá niêm yết hãng, tặng kèm ga gối theo bộ và miễn phí giao lắp tận giường.'
    ],
    facebookPostCopy: `🇰🇷 [BẢNG GIÁ ĐỆM HÀN QUỐC EVERON CHÍNH HÃNG 2026–2027] EVERON ARTEMIS (BÔNG ADVANSA ĐỨC) & EVERON CERAMIC HỒNG NGOẠI – GIẢM 25%–30% TẠI TUYẾN HOA 🇰🇷
✨ Chuẩn phẳng cột sống Hàn Quốc – Không võng lưng suốt 10–15 năm – Đầy đủ dấu dập nhiệt Everpia & tem điện tử SMS!

💎 BẢNG GIÁ ƯU ĐÃI ĐỆM EVERON TẠI SHOWROOM NGỌC TUYẾN – TUYẾN HOA:
1️⃣ Đệm Bông Ép Everon Vỏ Gấm Truyền Thống Gấp 3 (Dày 9cm):
• Cỡ 1m6×2m: Giá hãng 3.890.000đ giảm còn 👉 2.890.000đ
• Cỡ 1m8×2m: Giá hãng 4.350.000đ giảm còn 👉 3.250.000đ
2️⃣ Đệm Bông Ép Everon Ceramic Phát Tia Hồng Ngoại (Lưu thông tuần hoàn máu):
• Cỡ 1m6×2m (dày 9cm): 3.350.000đ | Cỡ 1m8×2m (dày 15cm): 4.950.000đ
3️⃣ Đệm Hoàng Gia Everon Artemis (Chần bông Advansa nhập khẩu CHLB Đức):
• Cỡ 1m6×2m (dày 15cm): 5.550.000đ | 1m8×2m (dày 15cm): 6.150.000đ | 1m8×2m (dày 18cm): 7.150.000đ

🎁 TẶNG NGAY bộ ga chun hoặc đôi ruột gối hơi Everon chính hãng + Miễn phí giao lắp tận nơi!
📍 Showroom Ngọc Tuyến – Tuyến Hoa: Chợ Cháy, Ứng Hòa, Hà Nội
📞 ĐT / Zalo đặt hàng: 0344.727.528
🌐 Website: https://tuyenhoa-weld.vercel.app/`,
  },
  {
    id: 'chuyen-de-dem-vikosan-bong-ep-nano-lo-xo-tui-dvknt01',
    code: 'DVK-NT-01',
    category: 'man-khung-1tr',
    categoryName: 'Chuyên Đề 4 Thương Hiệu Đệm · Tổng Kho Đệm Vikosan',
    title: '[Chuyên Đề Đệm Vikosan 2026–2027] Đệm Bông Ép Kháng Khuẩn Nano Gấp 3, Vikosan M2 Ecolife & Đệm Lò Xo Túi Độc Lập 3 Sao · 5 Sao · VIP D\'luxe – Giảm 30%–35%',
    shortTitle: 'Tổng Hợp Đệm Bông Ép Nano & Lò Xo Túi Vikosan (Giảm 35%)',
    priceDisplay: '1.650.000đ – 8.990.000đ / tấm',
    marketPriceRange: 'Giá niêm yết hãng: 2.450.000đ – 12.850.000đ / tấm (Chiết khấu 30% – 35% tại Tổng kho Tuyến Hoa)',
    marketPriceNote: 'Đã biên tập và đóng khung Bảng Giá Tổng Hợp Đệm Vikosan 2026–2027 chuẩn HD WebP: Kết hợp trọn vẹn cả 2 phân khúc thế mạnh của thương hiệu Vikosan trên cùng một chuyên đề gồm Đệm Bông Ép Kháng Khuẩn Nano Gấp 3 / M2 Ecolife Chần Foam và Hệ Đệm Lò Xo Túi Độc Lập Standard 3 Sao · 5 Sao · VIP D\'luxe 30cm.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Đệm Bông Ép Kháng Khuẩn Vikosan Nano Gấp 3 Vỏ Gấm Jacquard · 1m6×2m & 1m8×2m (Dày 9cm)',
        marketPrice: '2.450.000đ – 2.750.000đ',
        storePrice: '1.650.000đ – 1.850.000đ',
        note: 'Bán chạy số 1 tại khu vực Chợ Cháy – Ứng Hòa: Phẳng lưng, bền bỉ, kháng khuẩn Nano Ag+, bảo hành 5 năm',
      },
      {
        sizeOrOption: '2. Đệm Vikosan M2 Ecolife Chần Foam 2 Mặt (14cm) & Đệm Lò Xo Vikosan Standard 3 Sao (23cm)',
        marketPrice: '4.350.000đ – 5.370.000đ',
        storePrice: '2.950.000đ – 3.750.000đ',
        note: 'Thiết kế 2 mặt cứng – mềm linh hoạt hoặc lõi lò xo thép cacbon chống gỉ êm ái, tiết kiệm chi phí',
      },
      {
        sizeOrOption: '3. Đệm Lò Xo Túi Độc Lập Vikosan Standard 5 Sao (25cm) & VIP D\'luxe Pillow-Top (30cm)',
        marketPrice: '9.640.000đ – 12.850.000đ',
        storePrice: '6.740.000đ – 8.990.000đ',
        note: 'Hệ lò xo túi độc lập không truyền động kết hợp mặt Pillow-Top 3 viền hoàng gia chuẩn Resort 5 sao',
      },
    ],
    numericPrice: 1650000,
    unitLabel: '1 tấm Đệm Vikosan chính hãng (Bông ép Nano hoặc Lò xo túi độc lập) kèm quà tặng ga gối',
    standardDimensions: 'Đủ kích thước: 1m2×1m9 · 1m5×1m9 · 1m6×2m · 1m8×2m · 2m×2m2 | Độ dày: 9cm · 14cm · 23cm · 25cm · 30cm',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/DVK_NT_2027_01_bang_gia_dem_vikosan_bong_ep_nano_lo_xo_hd.webp',
    imageCaptions: {
      '/assets/aistudio/DVK_NT_2027_01_bang_gia_dem_vikosan_bong_ep_nano_lo_xo_hd.webp': {
        badge: 'Bảng Giá Tổng Hợp Đã Chỉnh Sửa HD · Đệm Bông Ép Nano & Đệm Lò Xo Túi Vikosan 2026–2027',
        caption: 'Đối chiếu trực quan trên cùng 1 bảng giá HD cả 2 dòng Đệm Bông Ép Nano Gấp 3 (1,65Tr–1,85Tr), Vikosan M2 Ecolife (2,95Tr) và Đệm Lò Xo Túi 3 Sao · 5 Sao · VIP D\'luxe (3,48Tr–8,99Tr).',
      },
    },
    highlightTag: 'Tổng Kho Vikosan · Đủ Bông Ép & Lò Xo Túi',
    summary:
      'Chuyên đề tổng hợp toàn diện các dòng Đệm Vikosan chính hãng đã được chỉnh sửa ảnh bảng giá HD WebP tại Đại lý Cấp 1 Ngọc Tuyến – Tuyến Hoa: Đáp ứng mọi nhu cầu từ phân khúc Đệm Bông Ép Kháng Khuẩn Nano Gấp 3 bền rẻ (1.650.000đ – 1.850.000đ), dòng M2 Ecolife 2 mặt cứng mềm đến hệ Đệm Lò Xo Túi Độc Lập 3 Sao · 5 Sao · VIP D\'luxe dày 30cm.',
    visualAnnotations: [
      {
        label: 'Phân khúc 01: Đệm Bông Ép Kháng Khuẩn Nano Gấp 3 & Vikosan M2 Ecolife',
        detail:
          'Sử dụng công nghệ kháng khuẩn Nano Ag+ ngăn ngừa nấm mốc trong thời tiết nồm ẩm miền Bắc, lõi bông ép nhiệt phẳng lưng kết hợp vỏ gấm Jacquard bền màu, mức giá tại kho cực kỳ kinh tế.',
      },
      {
        label: 'Phân khúc 02: Hệ Đệm Lò Xo Túi Độc Lập Standard 3 Sao · 5 Sao · VIP D\'luxe 30cm',
        detail:
          'Mỗi cuộn lò xo thép hàm lượng cacbon cao được bọc trong một túi vải không dệt riêng biệt, triệt tiêu hoàn toàn tiếng cót két và rung lắc khi trở mình, bề mặt chần Pillow-Top 3 viền sang trọng.',
      },
      {
        label: 'Thế mạnh Tổng Kho 03: Sẵn hàng số lượng lớn tại Chợ Cháy · Giao nhanh trong ngày',
        detail:
          'Là tổng kho phân phối cấp 1 của Vikosan tại Ứng Hòa – Hà Nội, Showroom Tuyến Hoa luôn sẵn kho mọi quy cách từ giường đơn 1m2 đến giường đại 2m×2m2 với mức chiết khấu xuất xưởng 30%–35%.',
      },
    ],
    specs: [
      { label: 'Thương hiệu', value: 'Vikosan Chính Hãng (Tổng Kho Đại Lý Cấp 1 Ngọc Tuyến – Tuyến Hoa)' },
      { label: 'Dòng Bông Ép & Foam', value: 'Bông Ép Vikosan Nano Gấp 3 (9cm) & Vikosan M2 Ecolife Chần Foam 2 Mặt (14cm)' },
      { label: 'Dòng Đệm Lò Xo', value: 'Vikosan Standard 3 Sao (23cm) · Standard 5 Sao (25cm) · VIP D\'luxe Pillow-Top (30cm)' },
      { label: 'Thời hạn bảo hành', value: '5 – 10 Năm chính hãng Vikosan (Đổi mới nếu lún xẹp lỗi nhà sản xuất)' },
      { label: 'Ưu đãi tại kho', value: 'Chiết khấu 30% – 35% + Tặng kèm bộ ga gối + Miễn phí giao tận giường' },
    ],
    articleParagraphs: [
      'Vikosan là thương hiệu đệm Việt Nam ứng dụng dây chuyền công nghệ Hàn Quốc được hàng nghìn gia đình tại Ứng Hòa, Mỹ Đức, Phú Xuyên và Hà Nội tin dùng suốt nhiều năm qua nhờ dải sản phẩm cực kỳ đa dạng và độ bền vượt trội trong điều kiện khí hậu nhiệt đới ẩm.',
      'Trong bảng giá tổng hợp HD WebP mới nhất (mã bài DVK-NT-01), Đại lý Ngọc Tuyến – Tuyến Hoa đã quy tụ đầy đủ cả 2 dòng sản phẩm chủ lực của Vikosan: Nếu gia đình cần một tấm đệm phẳng lưng, gọn nhẹ, bền bỉ và kinh tế thì Đệm Bông Ép Vikosan Nano Gấp 3 (1.650.000đ – 1.850.000đ) hoặc M2 Ecolife 2 mặt cứng – mềm (2.950.000đ) là lựa chọn hoàn hảo; còn nếu trang bị cho phòng cưới hiện đại hoặc phòng ngủ Master thì bộ ba Đệm Lò Xo Vikosan 3 Sao (3.480.000đ), 5 Sao (6.740.000đ) và VIP D\'luxe 30cm (8.990.000đ) mang lại trải nghiệm êm ái chuẩn khách sạn 5 sao.',
      'Toàn bộ các mẫu đệm Vikosan đều có sẵn tại Showroom Tuyến Hoa (Chợ Cháy, Ứng Hòa), hỗ trợ giao lắp tận phòng ngủ ngay trong ngày và tặng kèm bộ ga gối đồng bộ.'
    ],
    facebookPostCopy: `🏆 [BẢNG GIÁ TỔNG HỢP ĐỆM VIKOSAN CHÍNH HÃNG 2026–2027] ĐỆM BÔNG ÉP NANO GẤP 3 & ĐỆM LÒ XO TÚI 3 SAO · 5 SAO · VIP D'LUXE – GIẢM 30%–35% TẠI KHO TUYẾN HOA 🏆
✨ Đầy đủ phân khúc từ Bông Ép Gấp 3 bền rẻ đến Lò Xo Túi Khách Sạn 5 Sao – Kháng khuẩn Nano Ag+ chống nồm ẩm – Bảo hành 5–10 năm!

💰 BẢNG GIÁ XUẤT XƯỞNG ĐỆM VIKOSAN TẠI ĐẠI LÝ CẤP 1 TUYẾN HOA:
1️⃣ Đệm Bông Ép Vikosan Nano Gấp 3 Vỏ Gấm Jacquard (Dày 9cm):
• Cỡ 1m6×2m: 1.650.000đ (Giá hãng 2.450.000đ) | Cỡ 1m8×2m: 1.850.000đ (Giá hãng 2.750.000đ)
2️⃣ Đệm Vikosan M2 Ecolife Chần Foam 2 Mặt Cứng – Mềm (Dày 14cm):
• Cỡ 1m8×2m: 2.950.000đ (Giá hãng 4.350.000đ)
3️⃣ Hệ Đệm Lò Xo Vikosan Standard 3 Sao · 5 Sao · VIP D'luxe:
• Standard 3 Sao (dày 23cm): 1m6×2m giá 3.480.000đ | 1m8×2m giá 3.750.000đ
• Lò Xo Túi Standard 5 Sao (dày 25cm): 1m8×2m giá 6.740.000đ
• Lò Xo Túi VIP D'luxe Pillow-Top 3 Viền (dày 30cm): 1m8×2m giá 8.990.000đ

🎁 TẶNG KÈM bộ ga gối theo kích thước đệm + Miễn phí vận chuyển & bê lắp tận giường!
📍 Tổng Kho Ngọc Tuyến – Tuyến Hoa: Chợ Cháy, Ứng Hòa, Hà Nội
📞 ĐT / Zalo đặt hàng: 0344.727.528
🌐 Website: https://tuyenhoa-weld.vercel.app/`,
  },
  // ===========================================================================
  // 00-REM-NGOC-TUYEN-2027-ARCHITECTURAL-CURTAIN-SHOWCASE. CHUYÊN ĐỀ RÈM CỬA NGỌC TUYẾN 2026–2027 (TỔNG HỢP THÔNG TIN & 07 ẢNH RÈM KIẾN TRÚC TẢI VỀ TỪ INTERNET):
  //   1. REM-NT-01: [CHUYÊN ĐỀ RÈM CỬA NGỌC TUYẾN 2026–2027] RÈM VẢI 2 LỚP ÂM TRẦN SÓNG ÂM (WAVE CURTAIN), RÈM PHÒNG NGỦ MASTER LINEN & VOAN LỤA CAO CẤP – TRỌN GÓI 600.000Đ/M NGANG
  //   2. REM-NT-02: [BỘ SƯU TẬP RÈM KIẾN TRÚC NGỌC TUYẾN] RÈM VẢI HIỆN ĐẠI KỊCH SÀN WARM NEUTRALS, RÈM SÁO GỖ TỰ NHIÊN BẢN 50MM & HỆ RÈM TỰ ĐỘNG SMART HOME ĐIỀU KHIỂN 1 CHẠM
  // ===========================================================================
  {
    id: 'chuyen-de-rem-vai-2-lop-am-tran-song-am-ngoc-tuyen-remnt01',
    code: 'REM-NT-01',
    category: 'cong-trinh-video',
    categoryName: 'Chuyên Đề Rèm Ngọc Tuyến 2026–2027 · Rèm Vải 2 Lớp Âm Trần & Sóng Âm',
    title: '[Chuyên Đề Rèm Cửa Ngọc Tuyến 2026–2027] Rèm Vải 2 Lớp Âm Trần Sóng Âm (Wave Curtain), Rèm Phòng Ngủ Master Linen & Voan Lụa Cao Cấp – Trọn Gói 600.000đ/m Ngang',
    shortTitle: 'Rèm Vải 2 Lớp Âm Trần Sóng Âm & Rèm Phòng Ngủ Master Ngọc Tuyến',
    priceDisplay: '600.000đ – 850.000đ / m ngang',
    marketPriceRange: 'Giá thị trường: 850.000đ – 1.350.000đ / mét ngang hoàn thiện',
    marketPriceNote: 'Chuyên đề nghiên cứu xu hướng rèm cửa cao cấp 2026–2027 do Nhà Máy & Showroom Rèm Ngọc Tuyến – Tuyến Hoa biên soạn kèm bộ ảnh rèm kiến trúc chuẩn quốc tế: Ứng dụng phong cách Quiet Luxury (Sang trọng thầm lặng), kỹ thuật may định hình Sóng Âm (Wave Curtain) đổ suôn thẳng từ hộc thạch cao âm trần kịch sàn, kết hợp vải gấm Linen cản sáng 100% và voan lụa trắng lọc sáng bình minh.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Rèm Vải Gấm / Giả Bố Linen Cản Nắng 100% (Hệ 1 Lớp Tiêu Chuẩn Độ Nhún 2,5 Lần)',
        marketPrice: '850.000đ – 950.000đ / m ngang',
        storePrice: '600.000đ / m ngang cả lắp',
        note: 'Đã bao gồm vải dệt 3 lớp chống tia UV, thanh suốt hợp kim / ray trượt âm trần và miễn phí 100% công thợ lắp đặt tận nhà',
      },
      {
        sizeOrOption: '2. Hệ Rèm Vải 2 Lớp Âm Trần Khách Sạn 5 Sao & Biệt Thự (1 Lớp Vải Cản Sáng + 1 Lớp Voan Lụa Trắng)',
        marketPrice: '1.150.000đ – 1.350.000đ / m ngang',
        storePrice: '850.000đ / m ngang cả lắp',
        note: 'May sóng âm (Wave Curtain) hoặc chiết ly 3 chấu đều tăm tắp, lắp gọn trong hộc thạch cao âm trần kèm ray đôi tĩnh âm',
      },
      {
        sizeOrOption: '3. Lớp Voan Lụa Xước Tuyết / Voan Thêu Hoa Nghệ Thuật Lọc Sáng Riêng Lẻ',
        marketPrice: '450.000đ – 550.000đ / m ngang',
        storePrice: '320.000đ – 380.000đ / m ngang',
        note: 'Lấy ánh sáng tự nhiên dịu nhẹ vào ban ngày, chống chói mắt mà vẫn giữ trọn sự riêng tư cho phòng khách và phòng ngủ',
      },
    ],
    numericPrice: 600000,
    unitLabel: '1 mét ngang rèm vải Ngọc Tuyến hoàn thiện cả phụ kiện & công lắp đặt',
    standardDimensions: 'May đo theo kích thước cửa thực tế · Cao kịch trần 2,6m – 3,5m · Độ nhún chuẩn 2,5m vải / 1m ngang',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/REM_NT_2027_01_rem_vai_2_lop_am_tran_biet_thu.webp',
    secondaryImages: [
      '/assets/aistudio/REM_NT_2027_02_rem_vai_phong_ngu_master_linen.webp',
      '/assets/aistudio/REM_NT_2027_05_vach_rem_to_ong_can_nhiet.webp',
      '/assets/aistudio/REM_NT_2027_07_rem_voan_lua_biet_thu.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/REM_NT_2027_01_rem_vai_2_lop_am_tran_biet_thu.webp': {
        badge: 'Ảnh 1/4 · Hệ Rèm Vải 2 Lớp Âm Trần Chuẩn Khách Sạn 5 Sao & Biệt Thự Hiện Đại',
        caption: 'Phối hợp hoàn hảo giữa lớp vải chính tông kem cát (Warm Sand Beige) cản sáng 100% và lớp voan lụa trắng mịn ở giữa, giấu toàn bộ thanh ray trong hộc trần gỗ – thạch cao sang trọng.',
      },
      '/assets/aistudio/REM_NT_2027_02_rem_vai_phong_ngu_master_linen.webp': {
        badge: 'Ảnh 2/4 · Rèm Vải & Voan Thấu Sáng Cho Phòng Ngủ Master Nhiều Ô Cửa Sổ',
        caption: 'Thiết kế rèm 2 lớp tông ghi bạc thanh lịch ôm trọn hai khung cửa sổ lớn hai bên đầu giường bọc nệm Chesterfield, điều hòa ánh sáng tự nhiên êm dịu cho giấc ngủ sâu.',
      },
      '/assets/aistudio/REM_NT_2027_05_vach_rem_to_ong_can_nhiet.webp': {
        badge: 'Ảnh 3/4 · Cận Cảnh Kỹ Thuật May Sóng Âm (Wave Curtain) Đổ Múi Đều Tăm Tắp',
        caption: 'Góc nhìn từ dưới lên trực diện vào hệ ray âm trần: Các con chạy định hình giữ khoảng cách từng bước sóng rèm uốn lượn mềm mại, không bị xô lệch khi kéo đóng mở hàng ngày.',
      },
      '/assets/aistudio/REM_NT_2027_07_rem_voan_lua_biet_thu.webp': {
        badge: 'Ảnh 4/4 · Cận Cảnh Lớp Voan Lụa Trắng Lọc Nắng Sớm & Lớp Rèm Cản Sáng Hai Bên',
        caption: 'Sợi voan Polyester dệt mỏng tản xạ ánh nắng gắt thành luồng sáng dịu mắt, kết hợp hai dải rèm gấm dày hai bên sẵn sàng khép kín 100% khi cần nghỉ ngơi.',
      },
    },
    highlightTag: 'Chuyên Đề Mới · Xu Hướng Rèm Ngọc Tuyến 2026–2027',
    summary:
      'Tổng hợp xu hướng rèm cửa kiến trúc 2026–2027 và bộ ảnh tư liệu rèm cao cấp được Xưởng Rèm Ngọc Tuyến tuyển chọn: Nổi bật với thiết kế Rèm Vải 2 Lớp Âm Trần Sóng Âm (Wave Curtain) mang phong cách Quiet Luxury, bảng màu trung tính ấm (kem ngà, nâu cát, ghi sáng) kết hợp vải dệt 3 lớp cản nắng 100% với đơn giá xuất xưởng chỉ 600.000đ/m ngang (1 lớp) và 850.000đ/m ngang (2 lớp) trọn gói công lắp đặt.',
    visualAnnotations: [
      {
        label: 'Xu hướng 01 (Ảnh 1 & Ảnh 3): Kỹ thuật may Sóng Âm (Wave Curtain) & Hộc rèm âm trần',
        detail:
          'Thay cho kiểu may ly chụm truyền thống dễ rối mắt, kỹ thuật may sóng âm dùng dây định hình bước sóng 6cm–8cm giúp tấm rèm đổ thẳng đứng từ hộc thạch cao âm trần xuống sát sàn nhà như những cột sóng lụa mềm mại.',
      },
      {
        label: 'Xu hướng 02 (Ảnh 2): Giải pháp rèm 2 lớp đồng bộ cho phòng ngủ Master nhiều cửa sổ',
        detail:
          'Với các phòng ngủ Master có từ 2–3 ô cửa sổ lấy sáng quanh giường, việc phối đồng bộ lớp voan lụa lọc sáng và lớp vải gấm cản nắng giúp gia chủ vừa tận hưởng tầm nhìn sân vườn ban ngày vừa giữ phòng tối tuyệt đối ban đêm.',
      },
      {
        label: 'Xu hướng 03 (Ảnh 4): Chất liệu vải dệt 3 lớp chống tia UV & cách nhiệt điều hòa 40%',
        detail:
          'Tại Nhà máy sản xuất Rèm Ngọc Tuyến, lớp vải chính được dệt đan xen sợi đen cản sáng ở lõi giữa (Blackout core), ngăn 99% tia UV làm bạc màu đồ gỗ và giữ hơi mát điều hòa không thất thoát qua lớp kính cửa sổ.',
      },
    ],
    specs: [
      { label: 'Mã chuyên đề', value: 'REM-NT-01 (Chuyên Đề Rèm Vải 2 Lớp Âm Trần & Sóng Âm Ngọc Tuyến)' },
      { label: 'Đơn giá xuất xưởng', value: '600.000đ/m ngang (Rèm 1 lớp) | 850.000đ/m ngang (Rèm 2 lớp âm trần)' },
      { label: 'Chất liệu vải', value: 'Vải gấm lụa, gấm bố Linen dệt 3 lớp cản sáng 100% + Voan lụa Hàn Quốc' },
      { label: 'Tỷ lệ độ nhún', value: 'Chuẩn 2,5 mét vải cho mỗi 1 mét ngang cửa hoàn thiện (Sóng rèm dày, sâu múi)' },
      { label: 'Dịch vụ & Bảo hành', value: 'Miễn phí mang mẫu vải khảo sát & lắp đặt tận nơi · Bảo hành 5 năm' },
    ],
    articleParagraphs: [
      'Bước sang giai đoạn 2026–2027, kiến trúc nội thất hiện đại dịch chuyển mạnh mẽ sang phong cách "Quiet Luxury" (Sang trọng thầm lặng) và "Biophilic Design" (Giao hòa cùng ánh sáng tự nhiên). Những bộ rèm cửa tại Nhà Máy Sản Xuất & Showroom Ngọc Tuyến không chỉ đóng vai trò che nắng đơn thuần mà trở thành hệ thống điều tiết ánh sáng, nhiệt độ và cảm xúc cho cả ngôi nhà.',
      'Qua 4 bức ảnh tư liệu kiến trúc thực tế trong chuyên đề REM-NT-01, quý khách có thể thấy rõ chuẩn mực của một bộ rèm vải 2 lớp cao cấp: Toàn bộ thanh ray trượt được giấu kín trong hộc thạch cao âm trần rộng 18cm–22cm; các múi rèm được là hơi định hình theo sóng âm (Wave Curtain) đổ suôn thẳng từ trần xuống cách mặt sàn đúng 1,5cm; lớp voan lụa trắng tinh khiết ở trong giữ nhiệm vụ lọc nắng sớm êm dịu, còn lớp vải gấm dệt 3 lớp bên ngoài cản sáng tuyệt đối 100%.',
      'Nhờ lợi thế sở hữu dây chuyền may công nghiệp trực tiếp tại Nhà máy Ngọc Tuyến (Chợ Cháy, Ứng Hòa, Hà Nội), toàn bộ các mẫu rèm vải gấm 1 lớp đều được áp dụng mức giá gốc xuất xưởng đồng giá 600.000đ/m ngang hoàn thiện, và hệ rèm 2 lớp âm trần chỉ 850.000đ/m ngang — đã bao gồm trọn gói thanh ray hợp kim, phụ kiện và công thợ lắp đặt tận nhà.'
    ],
    facebookPostCopy:
      '🏛️ [CHUYÊN ĐỀ RÈM CỬA NGỌC TUYẾN 2026–2027] XU HƯỚNG RÈM VẢI 2 LỚP ÂM TRẦN SÓNG ÂM (WAVE CURTAIN) & RÈM PHÒNG NGỦ MASTER – GIÁ GỐC NHÀ MÁY CHỈ TỪ 600.000Đ/M NGANG! 🏛️\n' +
      '============================================\n' +
      '✨ Tổng hợp bộ hình ảnh & xu hướng rèm cửa kiến trúc mới nhất 2026–2027 đang được may đo trực tiếp tại Nhà Máy Sản Xuất & Showroom Rèm Ngọc Tuyến – Tuyến Hoa:\n' +
      '1️⃣ RÈM VẢI 2 LỚP ÂM TRẦN SÓNG ÂM (WAVE CURTAIN – ẢNH 1 & ẢNH 3):\n' +
      '   • Thiết kế giấu ray trong hộc trần thạch cao chuẩn khách sạn 5 sao & biệt thự hiện đại.\n' +
      '   • Kỹ thuật may định hình sóng âm giúp các múi rèm đổ suôn thẳng đều tăm tắp từ trần xuống sàn.\n' +
      '2️⃣ RÈM PHÒNG NGỦ MASTER & VOAN LỤA LỌC SÁNG BÌNH MINH (ẢNH 2 & ẢNH 4):\n' +
      '   • Lớp vải chính: Gấm lụa / Gấm bố Linen dệt 3 lớp lõi sợi đen cản nắng 100%, chống tia UV 99%, giữ nhiệt điều hòa tiết kiệm 40% điện năng.\n' +
      '   • Lớp voan trong: Voan lụa trắng Hàn Quốc tản xạ ánh nắng sớm dịu nhẹ, giữ trọn sự riêng tư và lãng mạn.\n' +
      '💰 BẢNG GIÁ XUẤT XƯỞNG TRỌN GÓI TẠI RÈM NGỌC TUYẾN (ĐÃ GỒM THANH TREO & CÔNG LẮP):\n' +
      '   • Rèm vải cản nắng 100% (1 lớp, độ nhún 2,5 lần): Đồng giá 600.000đ / mét ngang hoàn thiện.\n' +
      '   • Rèm vải 2 lớp âm trần (1 lớp vải gấm + 1 lớp voan lụa + hệ ray đôi): Chỉ 850.000đ / mét ngang hoàn thiện.\n' +
      '🚛 Miễn phí 100% mang quyển mẫu vải tận nhà khảo sát, đo đạc & thi công lắp đặt sạch sẽ!\n' +
      '📍 Địa chỉ: Nhà Máy & Showroom Ngọc Tuyến – Tuyến Hoa, Chợ Cháy, Đồng Tân, Ứng Hòa, Hà Nội\n' +
      '📞 Hotline/Zalo đặt lịch đo rèm: 0344.727.528 – 0989.655.388\n' +
      `🌐 Xem trọn bộ cẩm nang rèm & ứng dụng AI: ${LINKED_AISTUDIO_APP_URL}`,
  },
  {
    id: 'bo-suu-tap-rem-kien-truc-rem-sao-go-rem-tu-dong-ngoc-tuyen-remnt02',
    code: 'REM-NT-02',
    category: 'cong-trinh-video',
    categoryName: 'Chuyên Đề Rèm Ngọc Tuyến 2026–2027 · Rèm Kiến Trúc, Sáo Gỗ & Tự Động',
    title: '[Bộ Sưu Tập Rèm Kiến Trúc Ngọc Tuyến] Rèm Vải Hiện Đại Kịch Sàn Warm Neutrals, Rèm Sáo Gỗ Tự Nhiên Bản 50mm & Hệ Rèm Tự Động Smart Home Điều Khiển 1 Chạm',
    shortTitle: 'Rèm Kiến Trúc Hiện Đại, Rèm Sáo Gỗ Tự Nhiên & Rèm Tự Động Ngọc Tuyến',
    priceDisplay: '280.000đ – 680.000đ / m²',
    marketPriceRange: 'Giá thị trường: 420.000đ – 980.000đ / m² (Chiết khấu 25% – 35% tại xưởng Ngọc Tuyến)',
    marketPriceNote: 'Bộ sưu tập các giải pháp rèm kiến trúc đa năng tại Xưởng Rèm Ngọc Tuyến: Kết hợp Rèm vải phòng khách tông kem ấm (Warm Neutrals) thanh suốt kim loại tối giản, Rèm sáo gỗ tự nhiên bản lá lớn 50mm xoay lật 180° theo phong cách Indochine – Phòng thờ, cùng hệ Rèm tự động Smart Home điều khiển qua Remote & điện thoại.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Rèm Cuốn Chống Nắng 100% & Rèm Cầu Vồng Hàn Quốc Modero (Lắp Lọt Lòng Khung Cửa)',
        marketPrice: '420.000đ – 750.000đ / m²',
        storePrice: '280.000đ – 520.000đ / m²',
        note: 'Rèm cuốn văn phòng/gia đình 280.000đ/m² · Rèm cầu vồng Hàn Quốc 2 lớp đan xen lấy sáng thông minh 480.000đ–520.000đ/m²',
      },
      {
        sizeOrOption: '2. Rèm Sáo Gỗ Tự Nhiên Bản Lá Lớn 50mm (Gỗ Tùng Trắng Basswood / Gỗ Thông Bắc Mỹ Sấy Khô)',
        marketPrice: '890.000đ – 1.050.000đ / m²',
        storePrice: '680.000đ / m² cả lắp đặt',
        note: 'Bề mặt sơn UV mờ (Matte finish) chống cong vênh mối mọt, xoay lật lá gỗ 180° điều chỉnh góc nắng cho phòng khách & phòng thờ',
      },
      {
        sizeOrOption: '3. Hệ Rèm Vải & Rèm Cuốn Tự Động Smart Home (Tích Hợp Động Cơ Dooya / Tuya Wifi & Remote)',
        marketPrice: '3.800.000đ – 6.500.000đ / bộ motor',
        storePrice: 'Từ 2.400.000đ / bộ động cơ',
        note: 'Vận hành siêu êm dưới 30dB, chạm nhẹ tay rèm tự chạy (Touch & Go), hẹn giờ đóng mở tự động trên Smartphone',
      },
    ],
    numericPrice: 520000,
    unitLabel: '1 m² rèm kiến trúc cao cấp Ngọc Tuyến (Đã gồm phụ kiện & công lắp đặt)',
    standardDimensions: 'May đo chuẩn từng milimet theo ô cửa · Lắp lọt lòng khuôn cửa hoặc phủ bì kịch sàn',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/REM_NT_2027_03_rem_cau_vong_han_quoc_modero.webp',
    secondaryImages: [
      '/assets/aistudio/REM_NT_2027_04_rem_sao_go_tu_nhien_biet_thu.webp',
      '/assets/aistudio/REM_NT_2027_06_rem_tu_dong_smart_home_ngoc_tuyen.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/REM_NT_2027_03_rem_cau_vong_han_quoc_modero.webp': {
        badge: 'Ảnh 1/3 · Không Gian Phòng Khách Hiện Đại Phối Rèm Vải Tông Kem Ấm (Warm Neutral) Kịch Sàn',
        caption: 'Bộ rèm vải màu kem cát treo trên thanh suốt kim loại đen mảnh tối giản giúp không gian phòng khách Bắc Âu (Scandinavian) bừng sáng, thanh lịch và hài hòa với sofa nỉ.',
      },
      '/assets/aistudio/REM_NT_2027_04_rem_sao_go_tu_nhien_biet_thu.webp': {
        badge: 'Ảnh 2/3 · Rèm Sáo Gỗ Lá Ngang Xoay Lật 180° Điều Tiết Ánh Nắng Nghệ Thuật',
        caption: 'Các bản lá gỗ ngang cứng cáp cho phép xoay nghiêng để cản tia nắng chiếu thẳng trong khi vẫn đón luồng gió mát và giữ những khe sáng ấm áp đầy chất thơ.',
      },
      '/assets/aistudio/REM_NT_2027_06_rem_tu_dong_smart_home_ngoc_tuyen.webp': {
        badge: 'Ảnh 3/3 · Hệ Rèm 2 Lớp Lắp Hộc Trần Sẵn Sàng Tích Hợp Động Cơ Rèm Tự Động 4.0',
        caption: 'Cấu trúc hộc rèm âm trần thẳng tắp dọc suốt chiều ngang phòng ngủ giúp giấu gọn mô-tơ điện và thanh ray truyền động dây curoa lõi thép.',
      },
    },
    highlightTag: 'Mới Đăng · Rèm Kiến Trúc, Sáo Gỗ & Smart Home',
    summary:
      'Bộ sưu tập 3 dòng rèm kiến trúc dẫn đầu xu hướng 2026–2027 tại Showroom Ngọc Tuyến – Tuyến Hoa: Từ rèm vải phòng khách tông kem ấm (Warm Neutrals) trên thanh suốt tối giản, rèm sáo gỗ tự nhiên bản lá 50mm xoay lật 180° điều tiết nắng gió, đến hệ rèm tự động thông minh điều khiển 1 chạm qua Remote và Smartphone.',
    visualAnnotations: [
      {
        label: 'Bảng màu Trung Tính Ấm (Warm Neutrals – Ảnh 1): Kem cát, Trắng ngà & Ghi ấm',
        detail:
          'Thay thế cho những gam màu quá sặc sỡ dễ lỗi thời, các tông màu kem cát và be ấm tại Rèm Ngọc Tuyến tạo hiệu ứng mở rộng diện tích phòng khách thêm 30% và cực kỳ dễ phối cùng sofa gỗ hay sofa da.',
      },
      {
        label: 'Rèm Sáo Gỗ Tự Nhiên Bản Lá 50mm (Ảnh 2): Vẻ đẹp mộc mạc chuẩn Indochine & Phòng thờ',
        detail:
          'Sử dụng gỗ tự nhiên sấy nhiệt chống cong vênh, bản lá rộng 50mm kết hợp hệ dây thang dù chịu lực giúp bộ rèm vừa mang vẻ uy nghiêm cho phòng thờ gia tiên, vừa hiện đại trong phòng làm việc.',
      },
      {
        label: 'Tự động hóa Smart Home (Ảnh 3): Ray điện tĩnh âm < 30dB & Động cơ pin sạc không cần đục tường',
        detail:
          'Đội ngũ kỹ thuật Ngọc Tuyến lắp đặt trọn gói cả động cơ cắm nguồn âm trần lẫn động cơ pin sạc Lithium (6 tháng sạc 1 lần) cho các gia đình đã hoàn thiện nội thất mà không muốn đi lại đường điện.',
      },
    ],
    specs: [
      { label: 'Mã bộ sưu tập', value: 'REM-NT-02 (Rèm Kiến Trúc Hiện Đại · Rèm Sáo Gỗ · Rèm Tự Động Ngọc Tuyến)' },
      { label: 'Giá Rèm vải & Rèm cuốn', value: 'Rèm vải: 600.000đ/m ngang | Rèm cuốn cản nắng: 280.000đ/m²' },
      { label: 'Giá Rèm cầu vồng & Sáo gỗ', value: 'Rèm cầu vồng Hàn Quốc: 480.000đ–520.000đ/m² | Rèm sáo gỗ 50mm: 680.000đ/m²' },
      { label: 'Giá Vách tổ ong & Tự động', value: 'Vách rèm tổ ong ngăn lạnh: 650.000đ/m² | Động cơ tự động: Từ 2.400.000đ/bộ' },
      { label: 'Bảo hành chính hãng', value: 'Bảo hành 3–5 năm tận nhà cho vải rèm, hộp máng nhôm và động cơ điện' },
    ],
    articleParagraphs: [
      'Mỗi ô cửa trong ngôi nhà đều có đặc thù kiến trúc và hướng nắng khác nhau. Chính vì vậy, bên cạnh dòng rèm vải 2 lớp âm trần kinh điển, Nhà Máy & Showroom Rèm Ngọc Tuyến cung cấp trọn bộ giải pháp rèm kiến trúc chuyên biệt cho từng không gian: từ phòng khách Bắc Âu hiện đại, phòng làm việc nhiều vách kính, đến không gian phòng thờ gia tiên tôn nghiêm.',
      'Đối với các ô cửa sổ cần sự gọn gàng, lắp lọt lòng trong khuôn cửa để không vướng bàn làm việc hay khung song bảo vệ, dòng Rèm sáo gỗ tự nhiên bản 50mm (680.000đ/m²) và Rèm cầu vồng Hàn Quốc Modero (480.000đ–520.000đ/m²) là lựa chọn số 1 nhờ khả năng xoay lật lá gỗ hoặc đan xen dải lưới lấy sáng từ 0% đến 100% chỉ bằng một thao tác kéo nhẹ.',
      'Đặc biệt, toàn bộ các dòng rèm vải âm trần, rèm cầu vồng và rèm cuốn tại Ngọc Tuyến đều sẵn sàng nâng cấp lên hệ Rèm tự động Smart Home điều khiển bằng Remote cầm tay, ứng dụng điện thoại tiếng Việt hoặc giọng nói, mang lại trải nghiệm tiện nghi chuẩn biệt thự thông minh 2027.'
    ],
    facebookPostCopy:
      '🌟 [BỘ SƯU TẬP RÈM KIẾN TRÚC NGỌC TUYẾN 2027] RÈM PHÒNG KHÁCH WARM NEUTRALS · RÈM SÁO GỖ TỰ NHIÊN 50MM · RÈM CẦU VỒNG HÀN QUỐC & RÈM TỰ ĐỘNG SMART HOME! 🌟\n' +
      '============================================\n' +
      '🏡 Bạn đang phân vân chọn loại rèm nào vừa sang trọng, vừa đúng công năng cho từng căn phòng? Xem ngay tổng hợp giải pháp & bảng giá xuất xưởng từ Nhà Máy Rèm Ngọc Tuyến – Tuyến Hoa:\n' +
      '✅ Phòng khách & Phòng ngủ lớn (Ảnh 1): Rèm vải suôn thẳng kịch sàn tông kem ấm (Warm Neutrals) – Đồng giá 600.000đ/m ngang (1 lớp) & 850.000đ/m ngang (2 lớp).\n' +
      '✅ Phòng thờ gia tiên, Phòng trà & Phòng làm việc (Ảnh 2): Rèm sáo gỗ tự nhiên bản lá lớn 50mm xoay lật 180° chống cong vênh – Chỉ 680.000đ/m² cả lắp.\n' +
      '✅ Cửa sổ hiện đại & Vách kính: Rèm cầu vồng Hàn Quốc Modero (480.000đ–520.000đ/m²) · Rèm cuốn chống nắng 100% (280.000đ/m²) · Vách rèm tổ ong ngăn điều hòa (650.000đ/m²).\n' +
      '✅ Nâng cấp Nhà Thông Minh Smart Home (Ảnh 3): Tích hợp động cơ rèm tự động siêu êm < 30dB điều khiển qua Remote & Smartphone chỉ từ 2.400.000đ/bộ!\n' +
      '🎁 Khảo sát, mang mẫu tận nhà & lắp đặt miễn phí 100%!\n' +
      '📞 Hotline/Zalo tư vấn: 0344.727.528 – 0989.655.388 (Showroom Ngọc Tuyến – Tuyến Hoa, Chợ Cháy, Ứng Hòa, Hà Nội)',
  },
  // ===========================================================================
  // 00-TET-2027-LUC-BAT-POETRY-NGOC-TUYEN-TUYEN-HOA. CHUYÊN ĐỀ THƠ LỤC BÁT CHÚC MỪNG NĂM MỚI XUÂN ĐINH MÙI 2027 & BỘ 04 ẤN PHẨM LỊCH TẾT NGỌC TUYẾN – TUYẾN HOA:
  //   1. TET-2027-01: [THƠ LỤC BÁT CHÚC MỪNG NĂM MỚI XUÂN ĐINH MÙI 2027] BỘ LỊCH TẾT TUYẾN HOA RỰC RỠ 12 LỜI CHÚC VÀNG & NON NƯỚC VIỆT NAM 12 THÁNG
  //   2. TET-2027-02: [THƠ LỤC BÁT BỐN MÙA XUÂN HẠ THU ĐÔNG 2027] ALBUM LỊCH TẾT CHĂN GA GỐI ĐỆM – MÀNH RÈM AI NGỌC TUYẾN & CHUYẾN XE ĐỎ CHỞ ẤM ÁP KHẮP MỌI MIỀN
  // ===========================================================================
  {
    id: 'tho-luc-bat-chuc-mung-nam-moi-2027-lich-tet-tuyen-hoa-tet01',
    code: 'TET-2027-01',
    category: 'man-khung-1tr',
    categoryName: 'Chúc Mừng Năm Mới 2027 · Thơ Lục Bát & Lịch Tết Tuyến Hoa',
    title: '[Thơ Lục Bát Chúc Mừng Năm Mới Xuân Đinh Mùi 2027] Bộ Lịch Tết Chăn Ga Gối Đệm Tuyến Hoa Rực Rỡ 12 Lời Chúc Vàng & Non Nước Việt Nam 12 Tháng – Giấc Ngủ Ngon, Cuộc Sống Đẹp Hơn',
    shortTitle: 'Thơ Lục Bát Chúc Xuân 2027 & Bộ Lịch Tết Tuyến Hoa 12 Tháng',
    priceDisplay: 'Quà Tặng Tri Ân Xuân 2027',
    marketPriceRange: 'Tặng kèm Lịch Tết 2027 & Lì Xì Lộc Xuân cho mọi đơn hàng Chăn Ga Gối Đệm – Mành Rèm',
    marketPriceNote: 'Ấn phẩm Lịch Tết Đinh Mùi 2027 độc quyền của Chăn Ga Gối Đệm Tuyến Hoa kết hợp tuyệt tác Thơ Lục Bát Chúc Xuân bay bổng: Tôn vinh 12 danh lam thắng cảnh Non Nước Việt Nam từ Tháng 1 đến Tháng 12 cùng 12 lời chúc phúc lộc cát tường và thông điệp "Giấc ngủ ngon – Cuộc sống đẹp hơn · Mang đến cho bạn không gian sống ấm áp và hạnh phúc!".',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Quà Tặng Ấn Phẩm Lịch Tết 2027 Đinh Mùi "Tuyến Hoa Rực Rỡ & Non Nước Việt Nam"',
        marketPrice: '250.000đ / bộ lịch treo tường',
        storePrice: 'Tặng Miễn Phí 100%',
        note: 'Dành tặng quý khách hàng thân thiết mua sắm Chăn Ga Gối Đệm, Màn Hộp Thông Minh & Mành Rèm dịp Tết',
      },
      {
        sizeOrOption: '2. Combo Đón Xuân An Khang: Bộ Chăn Ga Lụa Tencel Gấm Hoàng Gia 5 Món + Tặng Lịch Tết 2027',
        marketPrice: '2.200.000đ – 2.500.000đ',
        storePrice: '1.250.000đ – 1.450.000đ / bộ',
        note: 'Lụa Tencel 60s bóng mịn 22 màu phong thủy đón lộc đầu năm, tặng kèm Lịch Tết 2027 & túi đựng sang trọng',
      },
      {
        sizeOrOption: '3. Combo Tân Trang Phòng Ngủ Đón Tết: Đệm Chính Hãng (ELAN / Everhome / Vikosan / Sông Hồng) + Màn Hộp Vân Gỗ',
        marketPrice: 'Chiết khấu 15% ngoài thị trường',
        storePrice: 'Giảm 25% – 40% + Tặng Lịch Tết & Gối',
        note: 'Miễn phí xe bán tải Ngọc Tuyến – Tuyến Hoa chở và lắp đặt tận phòng ngủ trước thềm năm mới',
      },
    ],
    numericPrice: 1250000,
    unitLabel: 'Bộ sưu tập Chăn Ga Gối Đệm đón Xuân 2027 kèm Ấn phẩm Lịch Tết tri ân',
    standardDimensions: 'Ấn phẩm Lịch Tết 2027 Đinh Mùi 12 Tháng · Thơ Lục Bát Chúc Xuân Tuyến Hoa',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/L_ch_T_t_2027_Tuy_n_Hoa_R_c_R__bac55063.webp',
    secondaryImages: [
      '/assets/aistudio/L_ch_T_t_2027__Non_N__c_Vi_t_Nam_87c59690.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/L_ch_T_t_2027_Tuy_n_Hoa_R_c_R__bac55063.webp': {
        badge: 'Ấn Phẩm 1/2 · Lịch Tết 2027 Đinh Mùi "Chăn Ga Gối Đệm Tuyến Hoa – Giấc Ngủ Ngon, Cuộc Sống Đẹp Hơn"',
        caption: 'Ghi chú tác phẩm: Đầu lịch rực rỡ sắc đào hồng và mai vàng bên chiếc giường êm ái Tuyến Hoa đón bình minh. Mười hai ô lịch tháng là 12 bức tranh danh thắng kết hợp 12 lời chúc vàng: Tháng 1 An Khang Thịnh Vượng (Cầu Thê Húc) · Tháng 2 Vạn Sự Như Ý (Chùa cổ mai vàng) · Tháng 3 Tài Lộc Dồi Dào (Tháp Rùa Hồ Gươm) · Tháng 4 Phát Tài Phát Lộc (Đồng hoa vàng) · Tháng 5 Hạnh Phúc Bình An (Đầm sen hồng) · Tháng 6 Vạn Sự Tốt Lành (Thác bạc) · Tháng 7 Thịnh Vượng An Khang (Ruộng bậc thang) · Tháng 8 May Mắn Thành Công (Hồ sen thuyền chèo) · Tháng 9 Bình An Hạnh Phúc (Mùa vàng lúa chín) · Tháng 10 Tiến Bước Vững Vàng (Hồ thu lá vàng) · Tháng 11 Thành Công Rực Rỡ (Suối thu lá đỏ) · Tháng 12 An Lành Hạnh Phúc (Hồ thông tuyết trắng). Chân lịch kết dải lụa sen hồng: "Tuyến Hoa – Mang đến cho bạn không gian sống ấm áp và hạnh phúc!".',
      },
      '/assets/aistudio/L_ch_T_t_2027__Non_N__c_Vi_t_Nam_87c59690.webp': {
        badge: 'Ấn Phẩm 2/2 · Bộ Lịch Nghệ Thuật "Tuyến Hoa – Lịch Tết 2027: Non Nước Việt Nam 12 Tháng"',
        caption: 'Ghi chú tác phẩm: Bộ lịch 12 tháng thiết kế trên nền giấy mỹ thuật kem cổ điển với hoa văn vân mây đỏ vàng ở góc và dòng chữ "TUYẾN HOA – LỊCH TẾT 2027". Từng tháng mở ra một bức họa non sông cẩm tú: Tháng 1 Bình minh hoa đào bản cao · Tháng 2 Đình chùa cổ kính đèn lồng đỏ · Tháng 3 Suối ngàn hoa mận trắng · Tháng 4 Đồng lúa xanh yên bình · Tháng 5 Đầm sen thủy đình · Tháng 6 Thác nước đại ngàn · Tháng 7 Nắng sớm ruộng bậc thang · Tháng 8 Thuyền nan hồ sen · Tháng 9 Lúa vàng trĩu hạt · Tháng 10 Thu vàng vọng nguyệt · Tháng 11 Rừng phong suối đá · Tháng 12 Tuyết trắng rừng thông.',
      },
    },
    highlightTag: 'Thơ Lục Bát Chúc Xuân 2027 · Lịch Tết Tuyến Hoa',
    summary:
      'Khúc thơ Lục Bát chúc mừng năm mới Xuân Đinh Mùi 2027 bay bổng gửi gắm trọn tấm lòng tri ân của Showroom Chăn Ga Gối Đệm – Mành Rèm Tuyến Hoa: "Xuân sang én liệng lưng trời / Đinh Mùi gõ cửa, rạng ngời sắc hương / Non sông gấm vóc muôn phương / Mười hai tháng lịch mở đường phúc vinh / Tuyến Hoa dệt những yêu thương / Chăn êm nệm ấm, rèm vương nắng hồng...".',
    visualAnnotations: [
      {
        label: 'Bài Thơ Lục Bát Chúc Mừng Năm Mới Xuân Đinh Mùi 2027 – Tuyến Hoa Dệt Mộng Bình Yên',
        detail:
          '“Xuân sang én liệng lưng trời, / Đinh Mùi gõ cửa, rạng ngời sắc hương. / Non sông gấm vóc muôn phương, / Mười hai tháng lịch mở đường phúc vinh. / Đào hồng kết nụ bình minh, / Mai vàng trước ngõ đượm tình quê hương. / Tuyến Hoa dệt những yêu thương, / Chăn êm nệm ấm, rèm vương nắng hồng. / Giấc ngon trọn vẹn đêm đông, / Bốn mùa sum họp, tơ hồng bền duyên. / Chúc cho trăm họ bình yên, / An khang thịnh vượng, phúc điền nở hoa. / Tài lộc đầy ắp mọi nhà, / Vạn sự như ý, xuân ca ngập tràn!”',
      },
      {
        label: 'Ghi chú Ấn phẩm 1 (Lịch Tết 2027 Tuyến Hoa Rực Rỡ – Đinh Mùi): 12 Tháng – 12 Lời Chúc Vàng Cát Tường',
        detail:
          'Mỗi tờ lịch là một lời chúc đầu xuân trang trọng: Tháng 1 An Khang Thịnh Vượng · Tháng 2 Vạn Sự Như Ý · Tháng 3 Tài Lộc Dồi Dào · Tháng 4 Phát Tài Phát Lộc · Tháng 5 Hạnh Phúc Bình An · Tháng 6 Vạn Sự Tốt Lành · Tháng 7 Thịnh Vượng An Khang · Tháng 8 May Mắn Thành Công · Tháng 9 Bình An Hạnh Phúc · Tháng 10 Tiến Bước Vững Vàng · Tháng 11 Thành Công Rực Rỡ · Tháng 12 An Lành Hạnh Phúc.',
      },
      {
        label: 'Ghi chú Ấn phẩm 2 (Tuyến Hoa – Lịch Tết 2027 Non Nước Việt Nam): Hành trình 12 mùa hương sắc quê hương',
        detail:
          'Từ sắc đào sương sớm vùng cao tháng Giêng, đầm sen hồng tháng Năm, thác bạc tháng Sáu, mùa vàng ruộng bậc thang tháng Chín đến rừng phong lá đỏ tháng Mười Một và hồ tuyết tháng Chạp — biểu trưng cho sự đồng hành bền bỉ quanh năm của Tuyến Hoa bên giấc ngủ ấm êm của mỗi gia đình Việt.',
      },
    ],
    specs: [
      { label: 'Mã bài đăng Xuân', value: 'TET-2027-01 (Thơ Lục Bát Chúc Mừng Năm Mới 2027 & Bộ Lịch Tết Tuyến Hoa 12 Tháng)' },
      { label: 'Chủ đề năm mới', value: 'Xuân Đinh Mùi 2027 – Giấc Ngủ Ngon, Cuộc Sống Đẹp Hơn, Ấm Áp & Hạnh Phúc' },
      { label: 'Thể loại văn chương', value: 'Thơ Lục Bát truyền thống 14 câu bay bổng + Ghi chú chi tiết 12 tháng Non Nước Việt Nam' },
      { label: 'Chương trình tri ân', value: 'Tặng Lịch Tết 2027 & Ưu đãi 25%–40% toàn bộ Chăn Ga Gối Đệm – Mành Rèm đón Tết' },
      { label: 'Địa chỉ & Liên hệ', value: 'Showroom Ngọc Tuyến – Tuyến Hoa: Chợ Cháy, Ứng Hòa, Hà Nội (ĐT/Zalo: 0344.727.528)' },
    ],
    articleParagraphs: [
      'Khi những cánh én đầu tiên chao nghiêng giữa bầu trời trong biếc và sắc đào phai, mai vàng bắt đầu bung nở bên hiên nhà, Showroom Chăn Ga Gối Đệm – Mành Rèm Tuyến Hoa trân trọng gửi tới quý khách hàng, bà con quê hương Ứng Hòa cùng mọi miền Tổ quốc bộ ấn phẩm "Lịch Tết Đinh Mùi 2027 – Non Nước Việt Nam" kèm khúc thơ Lục Bát chúc xuân đầy cảm xúc:\n\n' +
        '🌸 “Xuân sang én liệng lưng trời,\n' +
        'Đinh Mùi gõ cửa, rạng ngời sắc hương.\n' +
        'Non sông gấm vóc muôn phương,\n' +
        'Mười hai tháng lịch mở đường phúc vinh.\n' +
        'Đào hồng kết nụ bình minh,\n' +
        'Mai vàng trước ngõ đượm tình quê hương.\n' +
        'Tuyến Hoa dệt những yêu thương,\n' +
        'Chăn êm nệm ấm, rèm vương nắng hồng.\n' +
        'Giấc ngon trọn vẹn đêm đông,\n' +
        'Bốn mùa sum họp, tơ hồng bền duyên.\n' +
        'Chúc cho trăm họ bình yên,\n' +
        'An khang thịnh vượng, phúc điền nở hoa.\n' +
        'Tài lộc đầy ắp mọi nhà,\n' +
        'Vạn sự như ý, xuân ca ngập tràn!” 🌸',
      'Qua hai bộ lịch "Chăn Ga Gối Đệm Tuyến Hoa – Lịch Tết 2027 Đinh Mùi" và "Tuyến Hoa – Non Nước Việt Nam", mỗi tháng đi qua không chỉ là sự chuyển mình kỳ diệu của thiên nhiên đất Việt — từ cầu Thê Húc, Tháp Rùa Hồ Gươm, đầm sen mùa hạ, thác bạc đại ngàn, ruộng bậc thang lúa chín vàng tới rừng thu lá đỏ — mà còn là lời nguyện ước chân thành của Tuyến Hoa: Mang đến cho mỗi tổ ấm những bộ chăn ga lụa Tencel mềm mại, những tấm đệm êm vững chãi và những khung rèm sang trọng để giữ trọn hơi ấm đoàn viên suốt 365 ngày.'
    ],
    facebookPostCopy:
      '🌸🎊 [THƠ LỤC BÁT CHÚC MỪNG NĂM MỚI XUÂN ĐINH MÙI 2027 – CHĂN GA GỐI ĐỆM & MÀNH RÈM TUYẾN HOA] 🎊🌸\n' +
      '--------------------------------------------\n' +
      '📜 KHÚC LỤC BÁT CHÚC XUÂN ĐINH MÙI 2027:\n' +
      '   "Xuân sang én liệng lưng trời,\n' +
      '   Đinh Mùi gõ cửa, rạng ngời sắc hương.\n' +
      '   Non sông gấm vóc muôn phương,\n' +
      '   Mười hai tháng lịch mở đường phúc vinh.\n' +
      '   Đào hồng kết nụ bình minh,\n' +
      '   Mai vàng trước ngõ đượm tình quê hương.\n' +
      '   Tuyến Hoa dệt những yêu thương,\n' +
      '   Chăn êm nệm ấm, rèm vương nắng hồng.\n' +
      '   Giấc ngon trọn vẹn đêm đông,\n' +
      '   Bốn mùa sum họp, tơ hồng bền duyên.\n' +
      '   Chúc cho trăm họ bình yên,\n' +
      '   An khang thịnh vượng, phúc điền nở hoa.\n' +
      '   Tài lộc đầy ắp mọi nhà,\n' +
      '   Vạn sự như ý, xuân ca ngập tràn!"\n' +
      '--------------------------------------------\n' +
      '🖼️ GHI CHÚ BỘ ĐÔI ẤN PHẨM LỊCH TẾT 2027 TUYẾN HOA:\n' +
      '1️⃣ Ấn phẩm "Chăn Ga Gối Đệm Tuyến Hoa – Giấc ngủ ngon, Cuộc sống đẹp hơn (Lịch Tết 2027 Đinh Mùi)": Kết tinh 12 bức tranh non nước Việt Nam cùng 12 lời chúc vàng suốt 12 tháng (An Khang Thịnh Vượng – Vạn Sự Như Ý – Tài Lộc Dồi Dào – Phát Tài Phát Lộc – Hạnh Phúc Bình An – Vạn Sự Tốt Lành – Thịnh Vượng An Khang – May Mắn Thành Công – Bình An Hạnh Phúc – Tiến Bước Vững Vàng – Thành Công Rực Rỡ – An Lành Hạnh Phúc).\n' +
      '2️⃣ Ấn phẩm "Tuyến Hoa – Lịch Tết 2027 Non Nước Việt Nam": Hành trình 12 mùa hoa trái và danh thắng đất Việt từ bình minh đào nở tháng Giêng, đầm sen tháng Năm, mùa vàng ruộng bậc thang tháng Chín đến rừng thông tuyết trắng tháng Chạp.\n' +
      '--------------------------------------------\n' +
      '🎁 ĐÓN XUÂN SANG – RƯỚC LỘC VÀNG CÙNG TUYẾN HOA: Ưu đãi giảm 25% – 40% toàn bộ Đệm Chính Hãng, Chăn Ga Lụa Tencel, Màn Hộp Thông Minh & Rèm Cửa May Đo + Tặng lịch Tết tri ân!\n' +
      '📍 Showroom Ngọc Tuyến – Tuyến Hoa: Chợ Cháy, Ứng Hòa, Hà Nội\n' +
      `🔗 Ứng dụng Nội Thất Thông Minh Tuyến Hoa: ${LINKED_AISTUDIO_APP_URL}\n` +
      '📞 Hotline / Zalo Anh Tuyến phục vụ tận nhà: 0344.727.528!',
  },
  {
    id: 'album-lich-tet-2027-bon-mua-xuan-ha-thu-dong-ai-ngoc-tuyen-tet02',
    code: 'TET-2027-02',
    category: 'cong-trinh-video',
    categoryName: 'Chúc Mừng Năm Mới 2027 · Bốn Mùa & Công Nghệ AI Ngọc Tuyến',
    title: '[Thơ Lục Bát Bốn Mùa Xuân Hạ Thu Đông 2027] Album Lịch Tết Chăn Ga Gối Đệm – Mành Rèm AI Ngọc Tuyến – Tuyến Hoa: Cùng Công Nghệ AI Kiến Tạo Tương Lai & Chuyến Xe Đỏ Chở Ấm Áp Khắp Mọi Miền',
    shortTitle: 'Album Lịch Tết 2027 Bốn Mùa & Thơ Lục Bát AI Ngọc Tuyến',
    priceDisplay: 'Miễn Phí Giao Lắp 4 Mùa',
    marketPriceRange: 'Sáng Tạo – Đổi Mới – Phát Triển · Cùng Công Nghệ AI Kiến Tạo Tương Lai',
    marketPriceNote: 'Tuyệt tác Album Lịch Tết 2027 "Kính Chúc An Khang Thịnh Vượng" & "Bốn Mùa Xuân – Hạ – Thu – Đông Ngọc Tuyến": Khắc họa hình ảnh chiếc xe bán tải Chăn Ga Gối Đệm AI Ngọc Tuyến lăn bánh không ngừng nghỉ qua 4 mùa Xuân đào thắm – Hạ biển xanh – Thu lá vàng – Đông tuyết trắng, kết hợp trí tuệ nhân tạo AI hiện đại để mang chăn êm, đệm ấm, mành rèm sang trọng đến tận cửa mọi gia đình.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Mùa Xuân & Mùa Hạ: Bộ Chăn Ga Lụa Tencel Mát Lưng, Chiếu Mây Điều Hòa & Rèm Cản Nắng 100%',
        marketPrice: 'Giá thị trường: 650k – 2.200k',
        storePrice: 'Chỉ từ 450.000đ – 1.250.000đ',
        note: 'Xe bán tải Ngọc Tuyến giao tận nhà mùa Xuân lễ hội & mùa Hạ nắng vàng rực rỡ',
      },
      {
        sizeOrOption: '2. Mùa Thu & Mùa Đông: Đệm Lò Xo Túi / Cao Su / Bông Ép Chính Hãng & Chăn Đông Lông Vũ Đại Hàn',
        marketPrice: 'Giá hãng: 2.500k – 12.500k',
        storePrice: 'Chiết khấu 25% – 40% tại xưởng',
        note: 'Giữ trọn hơi ấm gia đình qua mùa Thu lá đổ và mùa Đông giá lạnh (Bảo hành 5–15 năm)',
      },
      {
        sizeOrOption: '3. Dịch Vụ Xe Bán Tải Ngọc Tuyến – Tuyến Hoa & Tư Vấn Nội Thất Thông Minh AI Trực Tuyến 24/7',
        marketPrice: 'Phí vận chuyển & khảo sát: 300.000đ',
        storePrice: 'Miễn Phí 100% Tận Nhà',
        note: 'Gọi/Zalo 0344.727.528 mang mẫu đo đạc, giao đệm & lắp rèm tận phòng ngủ suốt 4 mùa',
      },
    ],
    numericPrice: 600000,
    unitLabel: 'Dịch vụ Chăn Ga Gối Đệm – Mành Rèm 4 mùa Xuân Hạ Thu Đông (Giao lắp miễn phí)',
    standardDimensions: 'Album Lịch Tết 2027 Bốn Mùa Xuân – Hạ – Thu – Đông · Chăn Ga Gối Đệm AI Ngọc Tuyến',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_q0bdc6q0bdc6q0bd_65f67820.webp',
    secondaryImages: [
      '/assets/aistudio/L_ch_qu_ng_c_o_Ng_c_Tuy_n_b_n_m_a_45874cdd.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/Gemini_Generated_Image_q0bdc6q0bdc6q0bd_65f67820.webp': {
        badge: 'Ấn Phẩm 1/2 · Album Lịch Tết 2027 "Kính Chúc An Khang Thịnh Vượng – Chăn Ga Gối Đệm AI Ngọc Tuyến"',
        caption: 'Ghi chú tác phẩm: Trung tâm bức tranh là chiếc xe bán tải Ford Ranger màu đỏ may mắn mang biển hiệu "CHĂN GA GỐI ĐỆM NGỌC TUYẾN – AI NGỌC TUYẾN" chở đầy ắp chăn đệm gấm vóc. Bốn góc là 4 bức họa hành trình phục vụ bà con suốt 4 mùa kèm bảng lịch quý: Mùa Xuân (xe lăn bánh qua phố cổ rợp hoa đào, hoa mai và đèn lồng đỏ, bà con mặc áo dài du xuân chúc Tết) · Mùa Hạ (xe chở chăn ga xanh mát băng qua cung đường biển nắng vàng rợp hoa phượng đỏ) · Mùa Thu (xe chở chăn nệm sắc vàng ấm áp đi dưới hàng cây lá phong mùa thu lãng mạn) · Mùa Đông (xe vượt tuyết trắng mang chăn bông đệm ấm tới từng mái nhà).',
      },
      '/assets/aistudio/L_ch_qu_ng_c_o_Ng_c_Tuy_n_b_n_m_a_45874cdd.webp': {
        badge: 'Ấn Phẩm 2/2 · Lịch Tết "Bốn Mùa Xuân – Hạ – Thu – Đông Ngọc Tuyến: Cùng Công Nghệ AI Kiến Tạo Tương Lai"',
        caption: 'Ghi chú tác phẩm: Banner phía trên kết hợp hài hòa giữa cành đào xuân truyền thống, biểu tượng trí tuệ nhân tạo AI, chiếc xe bán tải xanh Ngọc Tuyến trước biệt thự hiện đại và trợ lý Robot AI Ngọc Tuyến thân thiện với khẩu hiệu "Sáng Tạo – Đổi Mới – Phát Triển · Cùng Công Nghệ AI – Kiến Tạo Tương Lai". Mười hai tờ lịch tháng bên dưới đều in trang trọng thương hiệu "Chăn Ga Gối Đệm Mành Rèm Tuyến Hoa – 📞 0344727528" gắn với 12 chủ đề bốn mùa: Tháng 1 Xuân An Khang Thịnh Vượng · Tháng 2 Tết Sum Vầy · Tháng 3 Mùa Hoa Ban · Tháng 4 Mùa Hạ Rực Rỡ · Tháng 5 Mùa Sen Thanh Khiết · Tháng 6 Mùa Thác Nước · Tháng 7 Mùa Vàng Bội Thu · Tháng 8 Mùa Biển Gọi · Tháng 9 Mùa Lúa Chín · Tháng 10 Mùa Cúc Họa Mi · Tháng 11 Mùa Lá Đỏ · Tháng 12 Đông Ấm Yêu Thương.',
      },
    },
    highlightTag: 'Thơ Lục Bát Bốn Mùa · Album Lịch Tết AI Ngọc Tuyến',
    summary:
      'Bài thơ Lục Bát "Bốn Mùa Xe Chở Yêu Thương" viết riêng cho Album Lịch Tết 2027 của Chăn Ga Gối Đệm – Mành Rèm Ngọc Tuyến – Tuyến Hoa: "Bốn mùa bánh lăn dặm trường / Xe hồng Ngọc Tuyến chở thương về nhà / Mùa Xuân đào thắm nở hoa / Áo dài chúc Tết, chăn là gấm nhung / Mùa Hạ biển biếc nắng hồng / Lụa mềm Tencel mát lòng đêm thanh / Mùa Thu lá đổ vàng cành / Rèm buông êm ả, mộng lành bình yên / Mùa Đông tuyết phủ ngoài hiên / Đệm êm chăn ấm nối liền yêu thương...".',
    visualAnnotations: [
      {
        label: 'Bài Thơ Lục Bát Bốn Mùa Xuân – Hạ – Thu – Đông: Chuyến Xe Ngọc Tuyến Chở Ấm Áp Về Mọi Nhà',
        detail:
          '“Bốn mùa bánh lăn dặm trường, / Xe hồng Ngọc Tuyến chở thương về nhà. / Mùa Xuân đào thắm nở hoa, / Áo dài chúc Tết, chăn là gấm nhung. / Mùa Hạ biển biếc nắng hồng, / Lụa mềm Tencel mát lòng đêm thanh. / Mùa Thu lá đổ vàng cành, / Rèm buông êm ả, mộng lành bình yên. / Mùa Đông tuyết phủ ngoài hiên, / Đệm êm chăn ấm nối liền yêu thương. / Công nghệ chắp cánh muôn phương, / Sáng tạo đổi mới mở đường tương lai. / Tuyến Hoa – Ngọc Tuyến sánh vai, / Chúc năm Đinh Mùi phát tài vạn niên!”',
      },
      {
        label: 'Ghi chú Album Lịch Tết 2027 Chuyến Xe Bán Tải Đỏ AI Ngọc Tuyến (Ảnh 1): Biểu tượng tận tâm phục vụ 4 mùa',
        detail:
          'Dù là ngày Xuân phố phường trẩy hội, trưa Hạ nắng biển rực lửa, chiều Thu lá vàng rơi hay đêm Đông giá rét, chiếc xe bán tải Chăn Ga Gối Đệm Ngọc Tuyến vẫn luôn chất đầy những tấm đệm êm, bộ chăn ga lụa gấm để giao tận giường cho từng gia đình.',
      },
      {
        label: 'Ghi chú Lịch Quảng Cáo Bốn Mùa Cùng Công Nghệ AI (Ảnh 2): Kết nối truyền thống Chợ Cháy với kỷ nguyên số',
        detail:
          'Tiên phong ứng dụng công nghệ AI vào tư vấn phối rèm cửa, chọn đệm chuẩn y khoa và đặt hàng trực tuyến (Hotline/Zalo 0344.727.528), đồng hành qua 12 mùa hoa trái Việt Nam từ Xuân An Khang Thịnh Vượng đến Đông Ấm Yêu Thương.',
      },
    ],
    specs: [
      { label: 'Mã bài đăng Xuân', value: 'TET-2027-02 (Album Lịch Tết Bốn Mùa 2027 & Thơ Lục Bát AI Ngọc Tuyến – Tuyến Hoa)' },
      { label: 'Thông điệp thương hiệu', value: 'Ngọc Tuyến: Sáng Tạo – Đổi Mới – Phát Triển · Cùng Công Nghệ AI Kiến Tạo Tương Lai' },
      { label: 'Biểu tượng độc quyền', value: 'Xe bán tải Chăn Ga Gối Đệm AI Ngọc Tuyến lăn bánh qua 4 mùa Xuân – Hạ – Thu – Đông' },
      { label: 'Chuỗi 12 mùa trong năm', value: 'Xuân An Khang · Tết Sum Vầy · Hoa Ban · Hạ Rực Rỡ · Mùa Sen · Thác Nước · Mùa Vàng · Biển Gọi · Lúa Chín · Cúc Họa Mi · Lá Đỏ · Đông Ấm' },
      { label: 'Hotline / Zalo 4 mùa', value: '0344.727.528 – Chăn Ga Gối Đệm Mành Rèm Ngọc Tuyến – Tuyến Hoa (Chợ Cháy, Ứng Hòa)' },
    ],
    articleParagraphs: [
      'Không chỉ gìn giữ uy tín hơn 20 năm may đo rèm cửa, phân phối chăn ga gối đệm chính hãng và ủ tương truyền thống tại quê hương Chợ Cháy – Ứng Hòa, thương hiệu Ngọc Tuyến – Tuyến Hoa bước vào năm mới Đinh Mùi 2027 với tinh thần "Sáng Tạo – Đổi Mới – Phát Triển · Cùng Công Nghệ AI Kiến Tạo Tương Lai". Hai ấn phẩm Album Lịch Tết Bốn Mùa 2027 đã được khắc họa thành khúc thơ Lục Bát dạt dào cảm xúc:\n\n' +
        '🚗 “Bốn mùa bánh lăn dặm trường,\n' +
        'Xe hồng Ngọc Tuyến chở thương về nhà.\n' +
        'Mùa Xuân đào thắm nở hoa,\n' +
        'Áo dài chúc Tết, chăn là gấm nhung.\n' +
        'Mùa Hạ biển biếc nắng hồng,\n' +
        'Lụa mềm Tencel mát lòng đêm thanh.\n' +
        'Mùa Thu lá đổ vàng cành,\n' +
        'Rèm buông êm ả, mộng lành bình yên.\n' +
        'Mùa Đông tuyết phủ ngoài hiên,\n' +
        'Đệm êm chăn ấm nối liền yêu thương.\n' +
        'Công nghệ chắp cánh muôn phương,\n' +
        'Sáng tạo đổi mới mở đường tương lai.\n' +
        'Tuyến Hoa – Ngọc Tuyến sánh vai,\n' +
        'Chúc năm Đinh Mùi phát tài vạn niên!” 🚗',
      'Mỗi khung hình trên bộ lịch Bốn Mùa là một lời cam kết sống động: Mùa Xuân chở sắc đỏ may mắn cho phòng cưới và tổ ấm tân trang đón Tết; Mùa Hạ chở lụa Tencel, chiếu mây điều hòa và rèm cản nắng giải nhiệt; Mùa Thu chở sắc vàng dịu êm cho giấc ngủ thư thái; và Mùa Đông chở những tấm đệm dày, chăn bông ấm áp xua tan giá lạnh. Trên mỗi tờ lịch từ Tháng 1 đến Tháng 12 đều in rõ số điện thoại quen thuộc 0344.727.528 để bất cứ khi nào bà con cần, chuyến xe Ngọc Tuyến – Tuyến Hoa đều sẵn sàng lên đường phục vụ tận nơi.'
    ],
    facebookPostCopy:
      '🚗🌸 [THƠ LỤC BÁT BỐN MÙA XUÂN – HẠ – THU – ĐÔNG 2027 | ALBUM LỊCH TẾT CHĂN GA GỐI ĐỆM AI NGỌC TUYẾN – TUYẾN HOA] 🎊🤖\n' +
      '--------------------------------------------\n' +
      '📜 KHÚC LỤC BÁT "BỐN MÙA XE CHỞ YÊU THƯƠNG":\n' +
      '   "Bốn mùa bánh lăn dặm trường,\n' +
      '   Xe hồng Ngọc Tuyến chở thương về nhà.\n' +
      '   Mùa Xuân đào thắm nở hoa,\n' +
      '   Áo dài chúc Tết, chăn là gấm nhung.\n' +
      '   Mùa Hạ biển biếc nắng hồng,\n' +
      '   Lụa mềm Tencel mát lòng đêm thanh.\n' +
      '   Mùa Thu lá đổ vàng cành,\n' +
      '   Rèm buông êm ả, mộng lành bình yên.\n' +
      '   Mùa Đông tuyết phủ ngoài hiên,\n' +
      '   Đệm êm chăn ấm nối liền yêu thương.\n' +
      '   Công nghệ chắp cánh muôn phương,\n' +
      '   Sáng tạo đổi mới mở đường tương lai.\n' +
      '   Tuyến Hoa – Ngọc Tuyến sánh vai,\n' +
      '   Chúc năm Đinh Mùi phát tài vạn niên!"\n' +
      '--------------------------------------------\n' +
      '🖼️ GHI CHÚ CHI TIẾT 02 ẤN PHẨM LỊCH TẾT BỐN MÙA & CÔNG NGHỆ AI:\n' +
      '1️⃣ Album Lịch Tết 2027 "Kính Chúc An Khang Thịnh Vượng – Chăn Ga Gối Đệm AI Ngọc Tuyến": Hình ảnh chiếc xe bán tải đỏ Ford Ranger biển số "AI NGỌC TUYẾN" chở đầy ắp chăn ga gối đệm lăn bánh qua 4 mùa: Mùa Xuân phố cổ áo dài hoa đào mai · Mùa Hạ đường biển nắng vàng hoa phượng đỏ · Mùa Thu đại lộ lá phong vàng lãng mạn · Mùa Đông bản làng tuyết trắng ấm tình người.\n' +
      '2️⃣ Lịch Tết "Bốn Mùa Xuân Hạ Thu Đông – Ngọc Tuyến Sáng Tạo, Đổi Mới, Phát Triển Cùng Công Nghệ AI": Kết hợp vẻ đẹp 12 mùa hoa trái Việt Nam (Xuân An Khang · Tết Sum Vầy · Mùa Hoa Ban · Mùa Hạ Rực Rỡ · Mùa Sen Thanh Khiết · Mùa Thác Nước · Mùa Vàng Bội Thu · Mùa Biển Gọi · Mùa Lúa Chín · Mùa Cúc Họa Mi · Mùa Lá Đỏ · Đông Ấm Yêu Thương) cùng dấu ấn thương hiệu Chăn Ga Gối Đệm Mành Rèm Tuyến Hoa – 📞 0344727528.\n' +
      '--------------------------------------------\n' +
      '📍 Tổ hợp Nhà Máy & Showroom Ngọc Tuyến – Tuyến Hoa: Chợ Cháy, Ứng Hòa, Hà Nội\n' +
      `🔗 Ứng dụng Nội Thất Thông Minh Tuyến Hoa: ${LINKED_AISTUDIO_APP_URL}\n` +
      '📞 Gọi/Zalo đặt lịch xe bán tải giao chăn đệm & lắp rèm tận nhà: 0344.727.528!',
  },
  // ===========================================================================
  // 00-SMART-INTERIOR-TUYEN-HOA-2026. CHUYÊN ĐỀ NỘI THẤT THÔNG MINH TUYẾN HOA (02 VIDEO & 06 ẢNH THỰC TẾ):
  //   1. MH-TH-01: NỘI THẤT THÔNG MINH TUYẾN HOA – MÀN HỘP THÔNG MINH VÂN GỖ THU GỌN ĐẦU GIƯỜNG 3 GIÂY (IMG_9295 & IMG_9296)
  //   2. XMH-TH-01: [VIDEO XƯỞNG NỘI THẤT THÔNG MINH TUYẾN HOA] DÂY CHUYỀN KHẮC LASER CNC, LẮP RÁP BẢN LỀ INOX 304 & TỔNG KHO MÀN HỘP (VIDEO efac2904... + IMG_9297 & IMG_9294)
  //   3. VID-BT-01: [VIDEO & ẢNH BIỆT THỰ 3 TẦNG] GIẢI PHÁP NỘI THẤT THÔNG MINH TUYẾN HOA: MÀNH TRÚC TRANH HẠC RÒNG RỌC, RÈM VẢI 2 LỚP ÂM TRẦN & RÈM SÁO GỖ PHÒNG THỜ (VIDEO 2026-10-27... + IMG_9290 & IMG_9291)
  // ===========================================================================
  {
    id: 'man-hop-thong-minh-van-go-thu-gon-dau-giuong-mh01',
    code: 'MH-TH-01',
    category: 'man-khung-1tr',
    categoryName: 'Nội Thất Thông Minh · Màn Hộp & Đệm',
    title: 'Nội Thất Thông Minh Tuyến Hoa: Màn Hộp Thông Minh Vân Gỗ Thu Gọn Đầu Giường 3 Giây (Khung Tay Đòn Inox 304 & 201 · Hộp Vân Gỗ Khắc Laser CNC Chính Hãng) – Giải Phóng 100% Không Gian Phòng Ngủ',
    shortTitle: 'Nội Thất Thông Minh Tuyến Hoa: Màn Hộp Vân Gỗ Thu Gọn 3 Giây',
    priceDisplay: '1.350.000đ / bộ',
    marketPriceRange: 'Giá thị trường: 1.850.000đ – 2.200.000đ / bộ',
    marketPriceNote: 'Xu hướng Nội Thất Thông Minh Tuyến Hoa thế hệ mới nhất (đóng kiện xốp chống sốc nguyên hộp – IMG_9295 & IMG_9296): Thay thế hoàn toàn các bộ khung màn cố định cồng kềnh. Ban ngày xếp gọn 100% khung Inox và vải màn vào chiếc hộp vân gỗ sang trọng gắn trên đầu giường; ban đêm kéo nhẹ 3 giây là bung màn kín giường.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Màn Hộp Thông Minh Tuyến Hoa – Bản Hộp Trắng Sứ Hiện Đại (Giường 1,6m × 2,0m & 1,8m × 2,0m)',
        marketPrice: '1.750.000đ / bộ',
        storePrice: '1.250.000đ / bộ',
        note: 'Hộp nhựa PVC/ABS trắng sứ tối giản đồng bộ tường sơn sáng màu, khung căng tay đòn Inox 304 & 201 (Bao lắp tận giường)',
      },
      {
        sizeOrOption: '2. Màn Hộp Thông Minh Tuyến Hoa – Bản Hộp Vân Gỗ Khắc Laser CNC Cao Cấp (Giường 1,6m × 2,0m & 1,8m × 2,0m)',
        marketPrice: '1.950.000đ / bộ',
        storePrice: '1.350.000đ / bộ',
        note: 'Vỏ hộp vân gỗ hương / óc chó bo tròn sang trọng, khắc Laser CNC chống hàng giả, đồng màu giường tủ gỗ tự nhiên (Bao lắp)',
      },
      {
        sizeOrOption: '3. Màn Hộp Thông Minh Vân Gỗ Khổ Đại (Giường 2,0m × 2,2m) & Ưu Đãi Combo Lắp Từ 02 Phòng Ngủ',
        marketPrice: '2.200.000đ / bộ',
        storePrice: '1.550.000đ / bộ (Giảm 100k khi lắp 2 bộ)',
        note: 'Khung tay đòn trợ lực Inox 304 siêu khỏe, vải màn Polyester nguyên sinh mắt nhỏ chống muỗi 100%',
      },
    ],
    numericPrice: 1350000,
    unitLabel: '1 bộ hoàn thiện cả hộp vân gỗ khắc Laser, khung Inox 304 & công lắp đặt',
    standardDimensions: 'Hộp thu gọn 20cm × 17,5cm × 170cm (Bung màn chuẩn giường 1m6×2m, 1m8×2m & 2m×2m2)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/IMG_9295_0a9c81ad.webp',
    secondaryImages: [
      '/assets/aistudio/IMG_9296_1c66df97.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/IMG_9295_0a9c81ad.webp': {
        badge: 'Ảnh 1/2 (IMG_9295) · Mở Thùng Thực Tế Màn Hộp Thông Minh Vân Gỗ Nguyên Kiện Xốp Chống Sốc',
        caption: 'Hộp màn vân gỗ bo tròn sang trọng được bọc trong khay xốp trắng định hình dày dặn, nổi bật với khuyên kéo tròn Inox 304 sáng bóng và nắp hộp khắc Laser CNC tinh xảo.',
      },
      '/assets/aistudio/IMG_9296_1c66df97.webp': {
        badge: 'Ảnh 2/2 (IMG_9296) · Cận Cảnh Đầu Hộp Vân Gỗ Khắc Laser CNC Chống Hàng Giả & Khuyên Mở Inox 304',
        caption: 'Góc chụp cận cảnh độ hoàn thiện sắc nét của bề mặt vân gỗ óc chó / gỗ hương, biểu tượng tổ ấm và 5 chú ong khắc Laser chìm vĩnh viễn cùng khuyên tay nắm Inox đúc nguyên khối.',
      },
    },
    highlightTag: 'Nội Thất Thông Minh Tuyến Hoa · Thu Gọn 3 Giây',
    summary:
      'Điểm nhấn mở đầu trong chuỗi giải pháp Nội Thất Thông Minh Tuyến Hoa dành cho phòng ngủ hiện đại: Toàn bộ phần vải màn tuyn Polyester nguyên sinh và hệ khung tay đòn Inox 304 & 201 được thu gọn hoàn toàn vào bên trong chiếc Hộp Vân Gỗ bo tròn sang trọng gắn phía trên đầu giường. Ban ngày trả lại không gian phòng ngủ thoáng rộng 100%, ban đêm kéo nhẹ 3 giây là bung màn vững chãi.',
    visualAnnotations: [
      {
        label: 'Thiết kế Nội Thất Thông Minh "2 trong 1": Hộp trang trí vân gỗ ban ngày – Màn khung vững chãi ban đêm',
        detail:
          'Khi thu gọn, toàn bộ màn và khung xếp kín 100% vào hộp gỗ kích thước chỉ 20cm × 17,5cm × 170cm gắn gọn trên đầu giường như một chi tiết nội thất gỗ cao cấp, không che khuất tầm nhìn hay vướng lối đi.',
      },
      {
        label: 'Khuyên tròn Inox 304 mở nắp hộp & cơ cấu tay đòn trợ lực kéo bung chỉ trong 3 giây (Ảnh IMG_9295)',
        detail:
          'Chỉ cần móc nhẹ ngón tay vào khuyên tròn Inox để mở nắp hộp và kéo nhẹ về phía cuối giường, hệ khung căng liên kết Inox 304 & 201 sẽ tự động vươn ra êm ái, người già và trẻ nhỏ đều thao tác dễ dàng.',
      },
      {
        label: 'Logo thương hiệu khắc Laser CNC chìm trực tiếp trên đầu hộp gỗ (Ảnh cận cảnh IMG_9296)',
        detail:
          'Khắc Laser chìm sắc nét biểu tượng mái ấm gia đình và 5 chú ong chăm chỉ, đóng gói trong khay xốp trắng định hình chống va đập tuyệt đối từ nhà máy về tới Showroom Tuyến Hoa.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'MH-TH-01 (Nội Thất Thông Minh Tuyến Hoa – Màn Hộp Vân Gỗ Thu Gọn Đầu Giường)' },
      { label: 'Giá niêm yết tại Tuyến Hoa', value: '1.350.000đ / bộ Vân Gỗ | 1.250.000đ / bộ Trắng Sứ (Thị trường: 1,85Tr – 2,2Tr)' },
      { label: 'Quy cách hộp thu gọn', value: '200 × 175 × 1700 mm (Phù hợp giường 1,6m×2,0m, 1,8m×2,0m & 2,0m×2,2m)' },
      { label: 'Chất liệu khung & vải màn', value: 'Khung căng tay đòn Inox 304 & 201 không gỉ + Vải màn Polyester nguyên sinh trắng/xanh' },
      { label: 'Bảo hành & Lắp đặt', value: 'Bảo hành 5 năm hệ khung cơ khí & hộp màn – Miễn phí giao lắp tận giường tại Tuyến Hoa' },
    ],
    articleParagraphs: [
      'Trong xu hướng thiết kế Nội Thất Thông Minh Tuyến Hoa, mỗi sản phẩm trong ngôi nhà không chỉ cần bền đẹp mà còn phải tối ưu diện tích và giải phóng không gian sống. Nhiều gia đình muốn bảo vệ giấc ngủ khỏi muỗi và côn trùng nhưng lại e ngại các bộ khung màn cố định làm phòng ngủ trở nên chật chội. Màn Hộp Thông Minh Vân Gỗ (Mã MH-TH-01) chính là lời giải hoàn hảo: Ban ngày thu gọn 100% vào chiếc hộp vân gỗ nhỏ gọn trên đầu giường; ban đêm kéo nhẹ 3 giây là bung thành chiếc màn khung sang trọng, kín khít.',
      'Qua 02 bức ảnh chụp cận cảnh mở thùng thực tế (IMG_9295 và IMG_9296), quý khách có thể kiểm chứng trực tiếp độ hoàn thiện tinh xảo của bề mặt vân gỗ bóng mịn, khuyên tròn Inox 304 sáng bóng, đường khắc Laser CNC sắc sảo chống hàng nhái và lớp xốp định hình dày dặn bảo vệ sản phẩm nguyên vẹn từ nhà máy đến tận phòng ngủ gia đình.'
    ],
    facebookPostCopy:
      '✨🛌 [NỘI THẤT THÔNG MINH TUYẾN HOA] MÀN HỘP THÔNG MINH VÂN GỖ THU GỌN ĐẦU GIƯỜNG – KÉO 3 GIÂY LÀ BUNG, XẾP GỌN 100% VÀO HỘP GỖ! 👑🏡\n' +
      '--------------------------------------------\n' +
      '💡 Giải pháp phòng ngủ thông minh thế hệ mới tại Showroom Tuyến Hoa: Không còn khung màn vướng víu ban ngày! Toàn bộ khung Inox và vải màn được giấu kín 100% trong chiếc Hộp Vân Gỗ sang trọng ngay trên đầu giường.\n' +
      '💰 GIÁ THỊ TRƯỜNG: 1.850.000đ – 2.200.000đ / bộ\n' +
      '🔥 GIÁ ƯU ĐÃI TẠI TỔNG KHO NỘI THẤT THÔNG MINH TUYẾN HOA (BAO LẮP TẬN GIƯỜNG):\n' +
      '   👉 Bản Hộp Trắng Sứ Hiện Đại (Giường 1m6 & 1m8): Chỉ 1.250.000đ / 1 bộ\n' +
      '   👉 Bản Hộp Vân Gỗ Khắc Laser CNC Cao Cấp (Giường 1m6 & 1m8): Chỉ 1.350.000đ / 1 bộ\n' +
      '   👉 Bản Hộp Vân Gỗ Khổ Đại (Giường 2m0 × 2m2): Chỉ 1.550.000đ / 1 bộ\n' +
      '   👉 Ưu đãi lắp Combo từ 02 bộ trở lên: Giảm ngay 100.000đ/đơn!\n' +
      '--------------------------------------------\n' +
      '✅ Ban ngày xếp gọn 100% vào hộp vân gỗ (20×17,5×170cm) đồng điệu với giường tủ gỗ tự nhiên.\n' +
      '✅ Cơ cấu tay đòn trợ lực & bản lề Inox 304 & 201 siêu bền, kéo nhẹ 3 giây là bung màn kín giường.\n' +
      '✅ Hàng chính hãng khắc Laser CNC chống hàng giả, đóng thùng xốp nguyên kiện, bảo hành 5 năm!\n' +
      '📍 Showroom Nội Thất Thông Minh Ngọc Tuyến – Tuyến Hoa: Chợ Cháy, Ứng Hòa, Hà Nội\n' +
      `🔗 Ứng dụng Nội Thất Thông Minh Tuyến Hoa: ${LINKED_AISTUDIO_APP_URL}\n` +
      '📞 Gọi/Zalo Anh Tuyến mang mẫu lắp tận nhà: 0344.727.528!',
  },
  {
    id: 'video-xuong-san-xuat-man-hop-thong-minh-khac-laser-xmh01',
    code: 'XMH-TH-01',
    category: 'man-khung-1tr',
    categoryName: 'Nội Thất Thông Minh · Xưởng & Tổng Kho',
    title: '[Video Xưởng Nội Thất Thông Minh Tuyến Hoa] Cận Cảnh Máy Khắc Laser CNC, Lắp Ráp Bản Lề Tay Đòn Inox 304 & Tổng Kho Màn Hộp Thông Minh Vân Gỗ – Trắng Sứ Chính Hãng',
    shortTitle: 'Video Xưởng Khắc Laser CNC & Kho Nội Thất Thông Minh Tuyến Hoa',
    priceDisplay: '1.250.000đ – 1.350.000đ',
    marketPriceRange: 'Giá xuất xưởng trực tiếp – Tiết kiệm 500.000đ – 650.000đ/bộ',
    marketPriceNote: 'Video 1 phút 05 giây quay trực tiếp tại Xưởng Sản Xuất kèm 02 ảnh thực tế (IMG_9297 kỹ thuật viên lắp bản lề Inox 304 & IMG_9294 tổng kho hàng trăm hộp màn vân gỗ, trắng sứ): Minh chứng năng lực cung ứng dòng sản phẩm Nội Thất Thông Minh chính hãng đã cấp văn bằng sáng chế, xuất thẳng từ nhà máy về Showroom Tuyến Hoa.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Màn Hộp Thông Minh Vỏ Nhựa PVC/ABS Trắng Sứ Xuất Xưởng (Khung Inox 304 & 201)',
        marketPrice: '1.750.000đ / bộ',
        storePrice: '1.250.000đ / bộ',
        note: 'Sẵn hàng số lượng lớn tại tổng kho, phù hợp phòng ngủ hiện đại sơn tường trắng/kem',
      },
      {
        sizeOrOption: '2. Màn Hộp Thông Minh Vỏ Giả Gỗ / Vân Gỗ Khắc Laser CNC (1m6×2m & 1m8×2m)',
        marketPrice: '1.950.000đ / bộ',
        storePrice: '1.350.000đ / bộ',
        note: 'Khắc Laser CNC chống hàng giả trực tiếp trên nắp hộp, bản lề & tay đòn Inox 304 sáng bóng',
      },
      {
        sizeOrOption: '3. Chiết Khấu Sỉ Đại Lý / Lắp Trọn Gói Phòng Ngủ Thông Minh Cho Nhà Mới Xây',
        marketPrice: '3.900.000đ / 2 bộ',
        storePrice: 'Giảm ngay 100.000đ/đơn',
        note: 'Miễn phí xe tải Tuyến Hoa chở tận nhà và công thợ khoan lắp chuẩn mực, bảo hành 5 năm',
      },
    ],
    numericPrice: 1350000,
    unitLabel: '1 bộ chính hãng xuất xưởng (Đầy đủ khắc Laser CNC, tem QR & phiếu bảo hành)',
    standardDimensions: 'Đóng thùng nguyên kiện 200 × 175 × 1700 mm (Vỏ giả gỗ MDF · Khung Inox 304 & 201)',
    mediaType: 'video',
    imageUrl: '/assets/aistudio/IMG_9297_395de9ac.webp',
    videoUrl: '/assets/aistudio/efac290438e544afea301caf4816b714_2cb14457.mp4',
    secondaryImages: [
      '/assets/aistudio/IMG_9294_917bb5f1.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/IMG_9297_395de9ac.webp': {
        badge: 'Video Xưởng & Ảnh 1/2 (IMG_9297) · Dây Chuyền Lắp Ráp Bản Lề Inox 304 & Kiểm Định Vỏ Hộp Vân Gỗ',
        caption: 'Kỹ thuật viên tại xưởng trực tiếp lắp đặt bản lề Inox 304, kiểm tra cơ cấu tay đòn trợ lực và lau bóng hoàn thiện từng chiếc hộp màn vân gỗ trên giá chuyên dụng.',
      },
      '/assets/aistudio/IMG_9294_917bb5f1.webp': {
        badge: 'Ảnh 2/2 (IMG_9294) · Tổng Kho Hàng Trăm Bộ Màn Hộp Thông Minh Vân Gỗ & Trắng Sứ Sẵn Sàng Xuất Xưởng',
        caption: 'Quy mô tổng kho sản xuất với những kiện hộp màn vân gỗ bo tròn, hộp trắng sứ và thùng carton in mã QR xếp ngay ngắn, cung ứng trực tiếp cho hệ thống Nội Thất Thông Minh Tuyến Hoa.',
      },
    },
    highlightTag: 'Video Xưởng Khắc Laser · Tổng Kho Nội Thất Thông Minh',
    summary:
      'Video thực tế 1 phút 05 giây ghi hình trực tiếp tại nhà máy sản xuất Màn Hộp Thông Minh cung ứng cho Showroom Tuyến Hoa: Từ công đoạn tia Laser đỏ trên máy CNC Aiko khắc chìm logo thương hiệu lên đầu hộp vân gỗ, kiểm tra hệ thống tay đòn thủy lực – lò xo Inox 304 bên trong hộp, đến khu vực đóng thùng carton dán tem mã QR truy xuất nguồn gốc rõ ràng.',
    visualAnnotations: [
      {
        label: 'Phút 0:00 – 0:14: Máy khắc Laser CNC Aiko khắc logo chìm chống hàng giả lên đầu hộp vân gỗ',
        detail:
          'Tia laser công nghệ cao khắc trực tiếp biểu tượng ngôi nhà gia đình, 5 chú ong và thông số chính hãng lên nắp hộp vân gỗ với độ chính xác tuyệt đối, không bao giờ phai mờ.',
      },
      {
        label: 'Phút 0:14 – 0:27 & Ảnh IMG_9297: Kiểm định cơ cấu tay đòn trợ lực & bản lề Inox 304 bên trong hộp',
        detail:
          'Mở nắp hộp vân gỗ kiểm tra thanh pit-tông trợ lực, hệ khung căng Inox 304 & 201 và bản lề Inox sáng bóng giúp thao tác đóng mở màn nhẹ nhàng chỉ bằng một tay.',
      },
      {
        label: 'Phút 0:28 – 1:05 & Ảnh IMG_9294: Tổng kho hàng trăm hộp màn vân gỗ – trắng sứ & tem mã QR quy cách chuẩn',
        detail:
          'Mỗi thùng carton xuất xưởng đều dán tem mã QR chính hãng ghi rõ: Quy cách 200×175×1700mm, Vỏ hộp nhựa giả gỗ MDF, Khung căng Inox 304 & 201, Vải màn Polyester nguyên sinh trắng – xanh.',
      },
    ],
    specs: [
      { label: 'Mã tư liệu xưởng', value: 'XMH-TH-01 (Video Dây Chuyền Sản Xuất & Tổng Kho Nội Thất Thông Minh Tuyến Hoa)' },
      { label: 'Công nghệ nhận diện', value: 'Khắc Laser CNC trực tiếp trên đầu hộp + Tem mã QR chống hàng nhái' },
      { label: 'Vật liệu khung cơ khí', value: 'Khung căng Inox 304 & 201 kết hợp pit-tông & tay đòn trợ lực đóng mở 3 giây' },
      { label: 'Màu sắc hộp màn', value: 'Màu Vân Gỗ Tự Nhiên (1.350.000đ/bộ) & Màu Trắng Sứ Hiện Đại (1.250.000đ/bộ)' },
      { label: 'Phân phối & Lắp đặt', value: 'Showroom Nội Thất Thông Minh Tuyến Hoa – Chợ Cháy, Ứng Hòa (0344.727.528)' },
    ],
    articleParagraphs: [
      'Để quý khách hàng hoàn toàn yên tâm về chất lượng cơ khí và nguồn gốc xuất xứ khi lựa chọn các sản phẩm Nội Thất Thông Minh Tuyến Hoa, chúng tôi công khai trọn vẹn video quay trực tiếp tại nhà máy sản xuất cùng hình ảnh kỹ thuật viên lắp ráp bản lề Inox (IMG_9297) và tổng kho hàng trăm bộ hộp màn vân gỗ – trắng sứ (IMG_9294).',
      'Mỗi bộ Màn Hộp Thông Minh trước khi đưa về Showroom Tuyến Hoa đều trải qua quy trình kiểm định 3 bước nghiêm ngặt: Khắc Laser CNC chống hàng giả trên đầu hộp, căn chỉnh tay đòn Inox 304 & 201 đóng mở mượt mà, lót xốp định hình chống sốc 2 đầu và dán tem QR đầy đủ thông số kỹ thuật (200×175×1700mm) trước khi bàn giao tới tận phòng ngủ của khách hàng.'
    ],
    facebookPostCopy:
      '🏭🔬 [VIDEO TẠI XƯỞNG] CẬN CẢNH DÂY CHUYỀN KHẮC LASER CNC & TỔNG KHO NỘI THẤT THÔNG MINH TUYẾN HOA! ✨\n' +
      '--------------------------------------------\n' +
      '🎥 Mời bà con xem trực tiếp quy trình sản xuất & kiểm định một bộ Màn Hộp Thông Minh Vân Gỗ chính hãng:\n' +
      '1️⃣ Máy khắc Laser CNC Aiko khắc chìm biểu tượng chính hãng lên đầu hộp vân gỗ, chống hàng giả 100%.\n' +
      '2️⃣ Hệ tay đòn trợ lực & bản lề Inox 304 & 201 sáng bóng (Ảnh IMG_9297) giúp kéo bung màn hoặc thu gọn vào hộp chỉ trong 3 giây.\n' +
      '3️⃣ Tổng kho hàng trăm hộp màn vân gỗ & trắng sứ (Ảnh IMG_9294) đóng thùng carton nguyên kiện, lót xốp chống sốc kèm tem mã QR ghi rõ quy cách 200×175×1700mm.\n' +
      '--------------------------------------------\n' +
      '💰 GIÁ GỐC TẠI KHO TUYẾN HOA (BAO LẮP ĐẶT TẬN NHÀ):\n' +
      '   👉 Hộp Trắng Sứ Hiện Đại: 1.250.000đ / bộ | Hộp Vân Gỗ Khắc Laser: 1.350.000đ / bộ\n' +
      `🔗 Ứng dụng Nội Thất Thông Minh Tuyến Hoa: ${LINKED_AISTUDIO_APP_URL}\n` +
      '📞 Gọi/Zalo đặt hàng chính hãng: 0344.727.528 (Nội Thất Thông Minh Tuyến Hoa)!',
  },
  {
    id: 'video-biet-thu-3-tang-manh-truc-rem-vai-2-lop-rem-go-vidbt01',
    code: 'VID-BT-01',
    category: 'cong-trinh-video',
    categoryName: 'Nội Thất Thông Minh · Công Trình Biệt Thự',
    title: '[Video & Ảnh Thực Tế] Giải Pháp Nội Thất Thông Minh Tuyến Hoa Cho Biệt Thự 3 Tầng: Mành Trúc Tranh Hạc Cuộn Kéo Ròng Rọc, Rèm Vải 2 Lớp Âm Trần, Rèm Sáo Gỗ Xoay Lật 180° & Điện Mặt Trời Áp Mái',
    shortTitle: 'Nội Thất Thông Minh Biệt Thự 3 Tầng: Mành Trúc, Rèm Âm Trần & Rèm Gỗ',
    priceDisplay: '260.000đ – 850.000đ',
    marketPriceRange: 'Trọn gói Nội Thất Thông Minh Biệt Thự: Rẻ hơn thị trường 25% – 35%',
    marketPriceNote: 'Video thuyết minh toàn cảnh kết hợp 02 bức ảnh chụp thực tế mặt tiền (IMG_9290 khi thả kín 2 tầng mành trúc tranh đồng quê & IMG_9291 khi kéo lửng thông minh mở lối vào đại sảnh): Minh chứng trọn bộ giải pháp Nội Thất Thông Minh Tuyến Hoa kết hợp hài hòa giữa che nắng ngoại thất, điều sáng nội thất phòng khách – phòng thờ và năng lượng xanh trên mái.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Hệ Mành Trúc Nghệ Thuật Tranh Đồng Quê Đôi Hạc & Mục Đồng Lắp Sảnh Biệt Thự (Cơ cấu ròng rọc kéo lửng thông minh)',
        marketPrice: '380.000đ – 420.000đ / m²',
        storePrice: '260.000đ – 280.000đ / m²',
        note: 'Che nắng mưa hướng chính diện, bảo vệ cửa gỗ lim đại sảnh; kéo lửng linh hoạt đón gió (Xem ảnh IMG_9290 & IMG_9291)',
      },
      {
        sizeOrOption: '2. Hệ Rèm Vải 2 Lớp Âm Trần Phòng Khách Biệt Thự (Vải Gấm Nâu Kem Cản Sáng 98% + Voan Lụa Trắng)',
        marketPrice: '1.150.000đ / m ngang',
        storePrice: '850.000đ / m ngang',
        note: 'Ray âm trần thạch cao giấu hộp rèm thông minh, sóng vải suôn thẳng tắp đồng bộ sofa da hiện đại',
      },
      {
        sizeOrOption: '3. Rèm Sáo Gỗ Tự Nhiên Bản Lá 5cm Xoay Lật 180° (Lắp cửa sổ vách Tivi Phòng Khách & Gian Thờ Tầng 2)',
        marketPrice: '850.000đ / m²',
        storePrice: '680.000đ / m²',
        note: 'Gỗ tự nhiên sấy khô chống cong vênh, điều chỉnh ánh sáng thông minh 180 độ, tôn nghiêm không gian thờ tự',
      },
    ],
    numericPrice: 680000,
    unitLabel: '1 m² rèm sáo gỗ (680k) | Mành trúc (260k/m²) | Rèm 2 lớp âm trần (850k/m)',
    standardDimensions: 'Thi công đồng bộ Ngoại Thất – Phòng Khách – Phòng Thờ Biệt Thự 3 Tầng',
    mediaType: 'video',
    imageUrl: '/assets/aistudio/poster_biet_thu_manh_truc_rem_go.webp',
    videoUrl: '/assets/aistudio/2026-10-27-120102922_bd1f1539.mp4',
    secondaryImages: [
      '/assets/aistudio/IMG_9290_f6c3666b.webp',
      '/assets/aistudio/IMG_9291_36ef56a4.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/poster_biet_thu_manh_truc_rem_go.webp': {
        badge: 'Video Toàn Cảnh (0:09s) · Hành Trình Khám Phá Biệt Thự 3 Tầng Nội Thất Thông Minh Tuyến Hoa',
        caption: 'Video dẫn lối từ bức Mành Trúc Tranh Hạc cuộn mở tự nhiên ở đại sảnh gỗ lim, tiến vào Phòng Khách lắp Rèm Vải 2 Lớp Âm Trần & Rèm Sáo Gỗ, lên Phòng Thờ Tầng 2 và hệ Điện Mặt Trời Áp Mái.',
      },
      '/assets/aistudio/IMG_9290_f6c3666b.webp': {
        badge: 'Ảnh Thực Tế 1/2 (IMG_9290) · Mặt Tiền Biệt Thự 3 Tầng Khi Thả Kín 2 Tầng Mành Trúc Tranh Đồng Quê',
        caption: 'Khi nắng chiều chiếu trực diện, cả 2 bức mành trúc (Tầng 1: Đôi Hạc Lúa Vàng; Tầng 2: Mục Đồng Chăn Trâu) được thả kín sát bậc tam cấp để cản nhiệt 95% và bảo vệ bộ cửa gỗ lim.',
      },
      '/assets/aistudio/IMG_9291_36ef56a4.webp': {
        badge: 'Ảnh Thực Tế 2/2 (IMG_9291) · Cơ Cấu Ròng Rọc Kéo Lửng Thông Minh Mở Lối Vào Đại Sảnh Biệt Thự',
        caption: 'Nhờ hệ dây kéo con lăn ròng rọc trợ lực, gia chủ kéo gọn bức mành tầng 2 và kéo lửng bức mành tầng 1 chỉ trong vài giây để mở lối đi thông thoáng mà vẫn che mát phần hiên trên.',
      },
    },
    highlightTag: 'Video + 2 Ảnh Biệt Thự · Nội Thất Thông Minh',
    summary:
      'Tổ hợp giải pháp Nội Thất Thông Minh Tuyến Hoa thực tế tại căn Biệt Thự 3 Tầng hiện đại: Ngoại thất mặt tiền trang bị bộ đôi Mành Trúc vẽ tranh Đôi Hạc & Đồng Quê có ròng rọc kéo lửng thông minh (IMG_9290 & IMG_9291); Phòng khách lắp Hệ Rèm Vải 2 Lớp Âm Trần phối cùng Rèm Sáo Gỗ xoay lật 180 độ; Tầng 2 là không gian Phòng Thờ gỗ truyền thống trang nghiêm và trên mái là hệ thống điện năng lượng mặt trời.',
    visualAnnotations: [
      {
        label: 'Phút 0:00 – 0:02 & Bộ ảnh IMG_9290 – IMG_9291: Mành trúc tranh Đôi Hạc ròng rọc kéo lửng thông minh tại sảnh gỗ lim',
        detail:
          'Che nắng mưa bảo vệ cửa gỗ lim đại sảnh khi thả kín (IMG_9290), và dễ dàng cuộn lửng hoặc cuộn gọn lên cao (IMG_9291 & đầu video) để mở tầm nhìn xuyên suốt vào phòng khách.',
      },
      {
        label: 'Phút 0:02 – 0:04: Phòng khách hiện đại phối Rèm Vải 2 Lớp Âm Trần & Rèm Sáo Gỗ xoay lật 180 độ',
        detail:
          'Hệ ray âm trần giấu kín phần đầu rèm trong hốc thạch cao, kết hợp Rèm Vải 2 Lớp màu nâu kem đồng điệu với sofa da và Rèm Sáo Gỗ tự nhiên bản 5cm điều tiết ánh sáng linh hoạt.',
      },
      {
        label: 'Phút 0:04 – 0:09: Không gian Phòng Thờ Tầng 2 trang nghiêm & Hệ Điện Mặt Trời Áp Mái thông minh',
        detail:
          'Tầng 2 bố trí gian thờ tự hoành phi câu đối kết hợp Rèm Sáo Gỗ nâu trầm cản nắng hắt bát hương; trên mái biệt thự lắp đặt hệ thống pin năng lượng mặt trời xanh sạch, tiết kiệm điện năng.',
      },
    ],
    specs: [
      { label: 'Mã công trình', value: 'VID-BT-01 (Giải Pháp Nội Thất Thông Minh Biệt Thự 3 Tầng Tuyến Hoa)' },
      { label: 'Giá mành trúc tranh đồng quê', value: '260.000đ – 280.000đ / m² cả bộ ròng rọc & công lắp (Thị trường: 380k–420k/m²)' },
      { label: 'Giá rèm vải 2 lớp âm trần', value: '850.000đ / m ngang hoàn thiện (Thị trường: 1.150.000đ/m ngang)' },
      { label: 'Giá rèm sáo gỗ tự nhiên', value: '680.000đ / m² bản lá 5cm xoay lật 180° (Thị trường: 850.000đ/m²)' },
      { label: 'Đơn vị thiết kế & thi công', value: 'Showroom Nội Thất Thông Minh Tuyến Hoa (Hotline/Zalo: 0344.727.528)' },
    ],
    articleParagraphs: [
      'Công trình Biệt Thự 3 Tầng trong video và bộ ảnh thực tế (IMG_9290, IMG_9291) là hình mẫu tiêu biểu cho triết lý Nội Thất Thông Minh Tuyến Hoa: Mỗi vị trí cửa trong ngôi nhà đều được đo đạc và thiết kế hệ rèm – mành thông minh tối ưu công năng. Ở mặt tiền hướng nắng, bộ đôi Mành Trúc vẽ tranh Đôi Hạc Lúa Vàng và Mục Đồng Chăn Trâu sử dụng hệ ròng rọc trợ lực giúp gia chủ tùy chỉnh thả kín khi nắng gắt (IMG_9290) hoặc kéo lửng đón gió mát (IMG_9291) mà vẫn bảo vệ tuyệt đối bộ cửa gỗ lim.',
      'Bước qua cánh cửa đại sảnh vào bên trong, không gian Phòng Khách hiện đại bừng sáng với hệ Rèm Vải 2 Lớp Âm Trần giấu ray tinh tế trong khe thạch cao, phối hợp ăn ý cùng các bộ Rèm Sáo Gỗ tự nhiên bản lá 5cm có thể xoay lật 180 độ để lấy sáng tự nhiên mà không bị chói mắt. Lên tới Phòng Thờ Tầng 2, chất liệu Rèm Sáo Gỗ màu nâu cánh gián tiếp tục phát huy vẻ đẹp trang nghiêm, đồng điệu với hoành phi câu đối và nội thất gỗ truyền thống.'
    ],
    facebookPostCopy:
      '🎬🏡 [NỘI THẤT THÔNG MINH TUYẾN HOA] THAM QUAN BIỆT THỰ 3 TẦNG HOÀN THIỆN TRỌN GÓI: MÀNH TRÚC RÒNG RỌC, RÈM 2 LỚP ÂM TRẦN & RÈM SÁO GỖ PHÒNG THỜ! ✨\n' +
      '--------------------------------------------\n' +
      '💡 Một ngôi nhà thông minh và sang trọng là nơi ánh sáng, gió trời và nhiệt độ ở từng tầng đều được điều tiết linh hoạt:\n' +
      '1️⃣ Mặt tiền & Sảnh chính cửa gỗ lim (Ảnh IMG_9290 & IMG_9291): Lắp bộ đôi Mành Trúc vẽ tranh Đôi Hạc & Đồng Quê có ròng rọc kéo lửng thông minh, cản nắng mưa 95% – Giá gốc tại xưởng chỉ 260.000đ / m²!\n' +
      '2️⃣ Phòng khách sofa hiện đại: Lắp Hệ Rèm Vải 2 Lớp Âm Trần giấu ray thông minh màu nâu kem sang trọng – Giá chỉ 850.000đ / m ngang!\n' +
      '3️⃣ Cửa sổ vách Tivi & Không gian Phòng Thờ Tầng 2: Lắp Rèm Sáo Gỗ Tự Nhiên bản lá 5cm xoay lật 180 độ đồng màu đồ thờ gỗ – Giá chỉ 680.000đ / m²!\n' +
      '--------------------------------------------\n' +
      '🚛 Anh Tuyến trực tiếp mang mẫu khảo sát tận nhà, tư vấn giải pháp Nội Thất Thông Minh đồng bộ cho từng phòng và bảo hành 3–5 năm.\n' +
      '📍 Showroom Ngọc Tuyến – Tuyến Hoa: Chợ Cháy, Ứng Hòa, Hà Nội\n' +
      `🔗 Ứng dụng Nội Thất Thông Minh Tuyến Hoa: ${LINKED_AISTUDIO_APP_URL}\n` +
      '📞 Gọi/Zalo tư vấn & báo giá trọn gói: 0344.727.528!',
  },
  // ===========================================================================
  // 00-FACTORY-AND-TRADITIONAL-SOY-SAUCE-WORKSHOP-2026. TỔ HỢP NHÀ MÁY – SHOWROOM MAY RÈM CHĂN GA GỐI ĐỆM NGỌC TUYẾN & XƯỞNG SẢN XUẤT TƯƠNG TRUYỀN THỐNG NGỌC TUYẾN (NM-NT-01 & TNT-XUONG-01)
  // ===========================================================================
  {
    id: 'to-hop-nha-may-showroom-ngoc-tuyen-may-rem-chan-ga-goi-dem-nmnt01',
    code: 'NM-NT-01',
    category: 'cong-trinh-video',
    categoryName: 'Rèm Cửa · Bạt Che · Công Trình Thực Tế',
    title: 'Tổ Hợp Nhà Máy Sản Xuất & Showroom Ngọc Tuyến – May Gia Công Rèm Cửa, Chăn Ga Gối Đệm Quy Mô Lớn ("Chất Lượng Tạo Nên Thương Hiệu – Rèm Đẹp • Chăn Ấm • Đệm Êm • Không Gian Sang Trọng")',
    shortTitle: 'Nhà Máy – Showroom Ngọc Tuyến: Sản Xuất & May Gia Công Rèm, Chăn Ga Gối Đệm',
    priceDisplay: 'Giá Xuất Xưởng · Rẻ Hơn 25% – 40%',
    marketPriceRange: 'Chiết khấu trực tiếp 25% – 40% nhờ sản xuất & phân phối trực tiếp tại Nhà Máy Ngọc Tuyến',
    marketPriceNote: 'Tổ hợp Nhà Máy – Showroom Ngọc Tuyến tọa lạc giữa không gian đồng xanh thoáng đãng, vận hành hệ thống điện mặt trời áp mái bền vững: Phía trước là Showroom mặt kính trưng bày trọn bộ Rèm Vải, Rèm Cầu Vồng, Rèm Cuốn, Mành Trúc, Bạt Cuốn và các mẫu Giường – Chăn – Ga – Gối – Đệm cao cấp; phía sau là Phân xưởng May Gia Công Công Nghiệp quy mô hàng chục máy may cùng đội xe tải thùng kín Ngọc Tuyến sẵn sàng giao lắp toàn miền Bắc.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Phân Xưởng May Gia Công Hệ Rèm Cửa: Rèm Vải Âm Trần · Rèm Cầu Vồng · Rèm Cuốn · Mành Trúc & Bạt Tự Cuốn',
        marketPrice: '300.000đ – 1.150.000đ / m² (hoặc mét ngang)',
        storePrice: '220.000đ – 850.000đ / m² (Giá gốc xuất xưởng cả lắp)',
        note: 'Bạt tự cuốn & Mành trúc từ 220k/m² · Rèm cuốn văn phòng 280k/m² · Rèm cầu vồng Hàn Quốc 520k/m² · Rèm vải cản nắng 600k/m ngang hoàn thiện',
      },
      {
        sizeOrOption: '2. Phân Xưởng Chăn Ga Gối Lụa Tencel Gấm Jacquard · Alyda 7 Món · Sky Silk 60s & Màn Khung Inox / Màn Hộp Vân Gỗ',
        marketPrice: '580.000đ – 4.200.000đ / bộ',
        storePrice: '390.000đ – 2.150.000đ / bộ',
        note: 'May đo trực tiếp tại xưởng: Set Tencel EU 390k · Chăn hè thu Lụa Tencel Gấm Jacquard 5 món 1.250k · Màn khung Inox ròng rọc 1.000.000đ/bộ bao lắp',
      },
      {
        sizeOrOption: '3. Tổng Kho Phân Phối Đệm Chính Hãng (ELAN · Vikosan · Sông Hồng · Kim Cương · Liên Á · Everon · Everhome)',
        marketPrice: '2.100.000đ – 16.290.000đ / tấm',
        storePrice: '1.350.000đ – 10.850.000đ / tấm (Chiết khấu 30% – 40%)',
        note: 'Kho đệm quy mô lớn ngay cuối nhà máy, luôn sẵn đủ kích thước 1m2, 1m5, 1m6, 1m8, 2m0×2m2; xe tải chuyên dụng Ngọc Tuyến giao tận giường miễn phí',
      },
      {
        sizeOrOption: '4. Hợp Tác Đại Lý · Cung Cấp Sỉ Cho Khách Sạn, Nhà Nghỉ, Trường Học, Văn Phòng & Dự Án Biệt Thự',
        marketPrice: 'Báo giá dự án thông thường',
        storePrice: 'Chiết khấu Sỉ / Dự Án ưu đãi đặc biệt tận Nhà Máy',
        note: 'Năng lực sản xuất hàng trăm bộ rèm và chăn ga đệm mỗi ngày, xuất hóa đơn chứng từ đầy đủ, bảo hành dài hạn từ 5 – 12 năm',
      },
    ],
    numericPrice: 600000,
    unitLabel: 'sản phẩm may đo & xuất xưởng trực tiếp từ Nhà Máy – Showroom Ngọc Tuyến',
    standardDimensions: 'Tổ hợp Nhà Máy & Showroom Ngọc Tuyến – Khu vực Chợ Cháy, Huyện Ứng Hòa, TP. Hà Nội (Có sân đỗ ô tô & xe tải rộng rãi)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/Nh__m_y_Ng_c_Tuy_n_gi_a___ng_xanh_458fd435.webp',
    imageCaptions: {
      '/assets/aistudio/Nh__m_y_Ng_c_Tuy_n_gi_a___ng_xanh_458fd435.webp': {
        badge: 'Toàn Cảnh Flycam · Nhà Máy – Showroom Ngọc Tuyến May Rèm & Chăn Ga Gối Đệm Giữa Đồng Xanh',
        caption: 'Tổ hợp Nhà Máy – Showroom Ngọc Tuyến quy mô lớn với mái điện mặt trời xanh bền vững: Mặt tiền kính trưng bày các không gian phòng ngủ mẫu ("Rèm đẹp • Chăn ấm • Đệm êm • Không gian sang trọng"), phân xưởng hàng chục công nhân may gia công rèm – chăn ga và xe tải thùng kín Ngọc Tuyến bốc xếp hàng ngay tại xưởng',
      },
    },
    highlightTag: 'Quy Mô Nhà Máy · Giá Gốc Xuất Xưởng',
    summary:
      'Toàn cảnh Tổ Hợp Nhà Máy Sản Xuất & Showroom Ngọc Tuyến ("Chất lượng tạo nên thương hiệu – Uy tín • Chất lượng • Phát triển bền vững"): Kết hợp Showroom mặt kính trưng bày Rèm Vải, Rèm Cầu Vồng, Rèm Cuốn, Mành Trúc, Bạt Cuốn, Chăn Ga Gối Đệm với Phân xưởng May Gia Công Công Nghiệp và đội xe tải Ngọc Tuyến giao lắp tận nhà với giá gốc xuất xưởng.',
    visualAnnotations: [
      {
        label: '1. Khu Showroom Mặt Tiền Kính Trưng Bày Thực Tế "Rèm Đẹp • Chăn Ấm • Đệm Êm • Không Gian Sang Trọng"',
        detail:
          'Mặt tiền nhà máy được thiết kế như một trung tâm nội thất hiện đại với hệ vách kính lớn, phân chia rõ hai nhóm ngành hàng chủ lực: Hệ Rèm (Rèm vải, Rèm cầu vồng, Rèm cuốn, Mành trúc, Bạt cuốn) và Hệ Phòng Ngủ (Chăn, Ga, Gối, Đệm, Nội thất) được bài trí thành từng phòng ngủ mẫu sang trọng.',
      },
      {
        label: '2. Phân Xưởng Sản Xuất – May Gia Công Rèm & Chăn Ga Gối Đệm Quy Mô Công Nghiệp',
        detail:
          'Ngay phía sau Showroom là dây chuyền hàng chục bàn máy may công nghiệp hoạt động liên tục cùng đội ngũ thợ may lành nghề mặc đồng phục xanh Ngọc Tuyến, đảm bảo đường kim mũi chỉ sắc nét và tiến độ bàn giao nhanh chóng cho cả khách lẻ lẫn dự án lớn.',
      },
      {
        label: '3. Kho Đệm Tổng Hợp, Đội Xe Tải Ngọc Tuyến Giao Tận Nơi & Hệ Thống Năng Lượng Xanh Bền Vững',
        detail:
          'Toàn bộ phần mái nhà máy được phủ hệ thống pin năng lượng mặt trời hiện đại đúng định hướng "Uy tín – Chất lượng – Phát triển bền vững", đi kèm kho đệm nguyên khối cuối xưởng và xe tải thùng kín thương hiệu Ngọc Tuyến vận chuyển miễn phí tận nhà khách hàng.',
      },
    ],
    specs: [
      { label: 'Mã bài đăng', value: 'NM-NT-01 (Tổ Hợp Nhà Máy Sản Xuất & Showroom May Rèm – Chăn Ga Gối Đệm Ngọc Tuyến)' },
      { label: 'Năng lực sản xuất', value: 'Sản xuất & may gia công trực tiếp Rèm vải, Rèm cầu vồng, Rèm cuốn, Mành trúc, Bạt cuốn, Chăn ga gối đệm' },
      { label: 'Phương châm thương hiệu', value: '"Chất lượng tạo nên thương hiệu" · "Uy tín – Chất lượng – Phát triển bền vững"' },
      { label: 'Ưu thế giá thành', value: 'Mua hàng trực tiếp tại Nhà Máy không qua trung gian – Tiết kiệm 25% đến 40% chi phí' },
      { label: 'Liên hệ Nhà Máy & Showroom', value: 'Khu vực Chợ Cháy, Ứng Hòa, Hà Nội · Hotline/Zalo: 0344.727.528 – 0989.655.388' },
    ],
    articleParagraphs: [
      'Với tầm nhìn xây dựng một thương hiệu nội thất dệt may và mành rèm phát triển bền vững ngay tại quê hương Ứng Hòa – Hà Nội, Tổ Hợp Nhà Máy Sản Xuất & Showroom Ngọc Tuyến (Mã NM-NT-01) là sự kết hợp đồng bộ giữa dây chuyền sản xuất may gia công quy mô lớn và không gian trưng bày trải nghiệm tiêu chuẩn cao cấp. Ngay từ cổng đá hoa cương mặt đường lớn với dòng chữ vàng "Ngọc Tuyến: May Rèm – Chăn Ga Gối Đệm", khách hàng đã có thể cảm nhận sự bề thế, chỉn chu của một tổ hợp sản xuất chuyên nghiệp được phủ kín hệ thống điện năng lượng mặt trời xanh sạch trên toàn bộ mái xưởng.',
      'Tại khu vực Showroom mặt kính phía trước, từng bộ giường đệm Luxury, chăn ga gối lụa Tencel và các hệ rèm vải âm trần, rèm cầu vồng, rèm cuốn, mành trúc, bạt cuốn được bài trí trực quan đúng như thông điệp "Rèm đẹp • Chăn ấm • Đệm êm • Không gian sang trọng". Kết nối liền mạch phía sau là phân xưởng may gia công với hàng chục công nhân lành nghề, khu tập kết kho đệm số lượng lớn và đội xe tải thùng kín Ngọc Tuyến luôn sẵn sàng lăn bánh, mang sản phẩm giá gốc từ nhà máy đến tận từng ngôi nhà Việt.'
    ],
    facebookPostCopy:
      '🏭✨ [TỰ HÀO THƯƠNG HIỆU VIỆT] TỔ HỢP NHÀ MÁY SẢN XUẤT & SHOWROOM NGỌC TUYẾN – MAY GIA CÔNG RÈM CỬA, CHĂN GA GỐI ĐỆM QUY MÔ LỚN: MUA GIÁ GỐC TẬN XƯỞNG! 🚛💎\n' +
      '--------------------------------------------\n' +
      '🌟 "CHẤT LƯỢNG TẠO NÊN THƯƠNG HIỆU – UY TÍN • CHẤT LƯỢNG • PHÁT TRIỂN BỀN VỮNG"\n' +
      'Mời Quý khách hàng và Đối tác cùng chiêm ngưỡng toàn cảnh Tổ Hợp Nhà Máy – Showroom Ngọc Tuyến tọa lạc giữa đồng xanh với quy trình khép kín từ xưởng sản xuất đến tận tay gia chủ:\n\n' +
      '🏢 1. KHU SHOWROOM MẶT KÍNH SANG TRỌNG ("Rèm đẹp • Chăn ấm • Đệm êm • Không gian sang trọng"):\n' +
      '   ✔️ Trưng bày trực quan hàng chục không gian phòng ngủ mẫu, giúp Quý khách trực tiếp chạm tay vào từng chất vải rèm, nằm thử từng dòng đệm trước khi chọn mua.\n' +
      '   ✔️ Đầy đủ 10 nhóm sản phẩm chủ lực: Rèm vải · Rèm cầu vồng · Rèm cuốn · Mành trúc · Bạt cuốn · Chăn · Ga · Gối · Đệm · Nội thất phòng ngủ.\n\n' +
      '⚙️ 2. PHÂN XƯỞNG SẢN XUẤT – MAY GIA CÔNG CÔNG NGHIỆP & ĐỘI XE TẢI NGỌC TUYẾN:\n' +
      '   ✔️ Hệ thống hàng chục máy may công nghiệp hiện đại cùng đội ngũ thợ may lành nghề trực tiếp cắt may từng bộ rèm cửa, chăn ga gối theo đúng kích thước yêu cầu.\n' +
      '   ✔️ Kho tập kết đệm quy mô lớn + Đội xe tải thùng kín thương hiệu Ngọc Tuyến giao hàng và lắp đặt miễn phí tận nhà!\n\n' +
      '💰 BẢNG GIÁ GỐC XUẤT XƯỞNG TẠI NHÀ MÁY NGỌC TUYẾN (TIẾT KIỆM 25% – 40%):\n' +
      '   • Rèm vải cản nắng hoàn thiện cả thanh treo & lắp đặt: Chỉ từ 600.000đ / mét ngang\n' +
      '   • Rèm cầu vồng Hàn Quốc: 520.000đ/m² | Rèm cuốn chống nắng 100%: 280.000đ/m²\n' +
      '   • Mành trúc tự nhiên & Bạt tự cuốn che nắng mưa: Chỉ từ 220.000đ – 340.000đ/m² cả lắp\n' +
      '   • Chăn ga gối Lụa Tencel Gấm Jacquard / Sky Silk / Alyda 7 món: Chỉ từ 390.000đ – 2.150.000đ/bộ\n' +
      '   • Đệm Lò Xo · Đệm Cao Su · Đệm Bông Ép chính hãng: Chiết khấu trực tiếp 30% – 40% tại kho nhà máy!\n\n' +
      `🌐 Xem trọn bộ 80+ bộ sưu tập & bảng giá tại Website: ${OFFICIAL_WEBSITE_URL}\n` +
      '📍 Địa chỉ Nhà Máy & Showroom: Khu vực Chợ Cháy – Huyện Ứng Hòa – TP. Hà Nội\n' +
      '📞 Hotline / Zalo đặt hàng & hợp tác đại lý: 0344.727.528 – 0989.655.388',
  },
  {
    id: 'xuong-san-xuat-tuong-truyen-thong-ngoc-tuyen-tinh-hoa-am-thuc-viet-tntxuong01',
    code: 'TNT-XUONG-01',
    category: 'tuong-ngoc-tuyen',
    categoryName: 'Tương Ngọc Tuyến Thủ Công',
    title: 'Xưởng Sản Xuất Tương Truyền Thống Ngọc Tuyến – Tinh Hoa Ẩm Thực Việt ("Đậm Đà Hương Vị Quê Hương" – Ủ Chượp Hàng Trăm Chum Sành Cổ Truyền & Phơi Nong Đỗ Tương Vàng Tự Nhiên)',
    shortTitle: 'Xưởng Sản Xuất Tương Truyền Thống Ngọc Tuyến – "Đậm Đà Hương Vị Quê Hương"',
    priceDisplay: '65.000đ / chai 500ml · 120.000đ / bình 750ml',
    marketPriceRange: 'Giá thị trường đặc sản tương ủ chum sành tự nhiên: 85.000đ – 180.000đ',
    marketPriceNote: 'Toàn cảnh Xưởng Sản Xuất Tương Truyền Thống Ngọc Tuyến ("Tinh hoa ẩm thực Việt – Đậm đà hương vị quê hương"): Nơi gìn giữ bí quyết làm tương gia truyền lâu đời với sân phơi hàng chục nong đỗ tương vàng ươm và mốc nếp dưới nắng tự nhiên, hàng trăm chum sành nâu bóng khắc tên "Ngọc Tuyến" cùng hệ thống bồn gỗ – tháp bồn Inox thanh trùng đảm bảo "An toàn - Tự nhiên • Thơm ngon - Đậm đà • Vì sức khỏe cộng đồng".',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Chai Tương Truyền Thống Ngọc Tuyến 500ml (Nắp đỏ niêm phong, nhãn vàng chính hiệu)',
        marketPrice: '80.000đ – 90.000đ / chai',
        storePrice: '65.000đ / chai 500ml',
        note: 'Cốt tương sánh đặc màu nâu cánh gián óng ả, vị ngọt hậu tự nhiên từ đỗ tương quê và nếp cái hoa vàng ủ đủ nắng trong chum sành',
      },
      {
        sizeOrOption: '2. Bình Tương Ngọc Tuyến Lục Giác Bọc Giấy Kraft Thủ Công 750ml (Phiên bản Quà Biếu Đặc Sản)',
        marketPrice: '150.000đ – 180.000đ / bình',
        storePrice: '120.000đ / bình 750ml',
        note: 'Thiết kế bình thủy tinh lục giác chạm chữ Thọ sang trọng, thích hợp làm quà biếu người thân, đối tác dịp lễ Tết',
      },
      {
        sizeOrOption: '3. Combo Gia Đình 05 Chai Tương Truyền Thống 500ml (Hoặc Thùng Sỉ Nhà Hàng / Quán Ăn 10 – 20 Chai)',
        marketPrice: '400.000đ / 5 chai',
        storePrice: '300.000đ / 5 chai (Chỉ 60.000đ/chai)',
        note: 'Ưu đãi miễn phí giao hàng khi đặt kèm Chăn Ga Gối Đệm – Mành Rèm hoặc lấy sỉ cho nhà hàng, bếp ăn gia đình',
      },
    ],
    numericPrice: 65000,
    unitLabel: 'chai 500ml Tương Truyền Thống Ngọc Tuyến xuất xưởng trực tiếp từ chum sành',
    standardDimensions: 'Chai tiêu chuẩn 500ml · Bình quà biếu 750ml · Ủ chượp tự nhiên từ 6 – 12 tháng tại Xưởng Tương Ngọc Tuyến',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/X__ng_t__ng_Ng_c_Tuy_n_truy_n_th_ng_196aaa5d.webp',
    imageCaptions: {
      '/assets/aistudio/X__ng_t__ng_Ng_c_Tuy_n_truy_n_th_ng_196aaa5d.webp': {
        badge: 'Toàn Cảnh Xưởng Tương · "Xưởng Sản Xuất Tương Truyền Thống Ngọc Tuyến – Tinh Hoa Ẩm Thực Việt"',
        caption: 'Không gian Xưởng Sản Xuất Tương Truyền Thống Ngọc Tuyến với cổng gỗ chạm câu đối "Truyền thống lâu đời – Chất lượng vượt trội • Vì sức khỏe cộng đồng – Vì bữa ăn Việt thêm đậm đà", các nghệ nhân áo bà ba nâu đội nón lá đảo tương chum sành và phơi nong đỗ tương dưới nắng vàng',
      },
    },
    highlightTag: 'Xưởng Tương Gia Truyền · 100% Tự Nhiên',
    summary:
      'Khám phá Xưởng Sản Xuất Tương Truyền Thống Ngọc Tuyến – Tinh Hoa Ẩm Thực Việt ("Đậm đà hương vị quê hương"): Quy tụ hàng trăm chum sành cổ truyền, sân nắng phơi nong đỗ tương hạt vàng mẩy và quy trình ủ lên men tự nhiên 100% không chất bảo quản. Giá tại xưởng chỉ 65.000đ/chai 500ml và 120.000đ/bình quà biếu 750ml.',
    visualAnnotations: [
      {
        label: '1. Kiến Trúc Nhà Gỗ Truyền Thống & Đôi Câu Đối Tâm Huyết "Vì Sức Khỏe Cộng Đồng – Vì Bữa Ăn Việt Thêm Đậm Đà"',
        detail:
          'Cổng xưởng nổi bật với biển hiệu gỗ mộc chạm logo bát tương nóng hổi "Xưởng Sản Xuất Tương Truyền Thống Ngọc Tuyến – Tinh hoa ẩm thực Việt – Đậm đà hương vị quê hương" cùng hai liễn gỗ khẳng định triết lý nghề: "Truyền thống lâu đời – Chất lượng vượt trội" và "Vì sức khỏe cộng đồng – Vì bữa ăn Việt thêm đậm đà".',
      },
      {
        label: '2. Sân Phơi Nong Đỗ Tương Vàng Ươm & Dàn Hàng Trăm Chum Sành Khắc Chữ "Ngọc Tuyến"',
        detail:
          'Dưới ánh nắng tự nhiên, từng nong tre đan đầy ắp hạt đậu tương quê tròn mẩy và mốc gạo nếp được các nghệ nhân mặc áo bà ba nâu, đội nón lá đảo đều tay trước khi ngấu cùng nước muối tinh khiết trong hàng trăm chum sành nâu bóng và thùng gỗ lớn.',
      },
      {
        label: '3. Cam Kết 3 Chuẩn Vàng: Tương Truyền Thống • An Toàn Tự Nhiên • Thơm Ngon Đậm Đà (Hotline 0344.727.528)',
        detail:
          'Sự kết hợp giữa phương pháp ủ chum sành cổ truyền và tháp bồn Inox lọc nước tinh khiết phía sau giúp từng chai Tương Ngọc Tuyến đạt độ sánh mịn hoàn hảo, giữ trọn hương thơm nồng nàn khi chấm rau muống luộc, đậu phụ rán, thịt luộc hay kho cá đồng.',
      },
    ],
    specs: [
      { label: 'Mã bài đăng', value: 'TNT-XUONG-01 (Xưởng Sản Xuất Tương Truyền Thống Ngọc Tuyến – Tinh Hoa Ẩm Thực Việt)' },
      { label: 'Nguyên liệu tuyển chọn', value: '100% Đỗ tương vàng hạt mẩy + Gạo nếp cái hoa vàng + Muối biển sạch + Nước lọc tinh khiết' },
      { label: 'Phương pháp chế biến', value: 'Phơi nong tre làm mốc tự nhiên & ủ chượp trong chum sành cổ truyền từ 6 – 12 tháng' },
      { label: 'Giá niêm yết tại xưởng', value: '65.000đ / chai 500ml | 120.000đ / bình quà biếu 750ml | 300.000đ / combo 5 chai' },
      { label: 'Đặt hàng chính gốc', value: 'Xưởng Tương Ngọc Tuyến – Ứng Hòa, Hà Nội · Hotline/Zalo: 0344.727.528' },
    ],
    articleParagraphs: [
      'Giữa nhịp sống hiện đại, Xưởng Sản Xuất Tương Truyền Thống Ngọc Tuyến (Mã TNT-XUONG-01) vẫn bền bỉ gìn giữ trọn vẹn hồn cốt của nghệ thuật làm tương bần – tương quê cổ truyền Bắc Bộ. Dưới mái nhà gỗ ngói đỏ mộc mạc mang dòng chữ "Tinh hoa ẩm thực Việt – Đậm đà hương vị quê hương", hàng trăm chiếc chum sành đất nung nâu bóng được xếp thành từng hàng thẳng tắp bên cạnh những nong tre phơi đầy hạt đỗ tương vàng óng ánh dưới nắng sớm.',
      'Mỗi giọt Tương Ngọc Tuyến là kết tinh của nắng trời, gió quê và bàn tay cần mẫn của những người thợ lành nghề chăm chút đảo tương mỗi ngày theo đúng tôn chỉ "Vì sức khỏe cộng đồng – Vì bữa ăn Việt thêm đậm đà". Không sử dụng chất tạo màu hay hương liệu công nghiệp, cốt tương khi rót ra bát có độ sánh đặc như mật ong, dậy mùi thơm dịu của mốc nếp và vị ngọt hậu đậm đà của đạm đậu nành tự nhiên, làm dậy vị mọi món chấm và món kho truyền thống của gia đình Việt.'
    ],
    facebookPostCopy:
      '🏺🌾 [TINH HOA ẨM THỰC VIỆT] THăm XƯỞNG SẢN XUẤT TƯƠNG TRUYỀN THỐNG NGỌC TUYẾN – "ĐẬM ĐÀ HƯƠNG VỊ QUÊ HƯƠNG", Ủ CHUM SÀNH TỰ NHIÊN 100%! 🥢💛\n' +
      '--------------------------------------------\n' +
      '🌞 "Tương Ngọc Tuyến: Truyền thống lâu đời – Chất lượng vượt trội • Vì sức khỏe cộng đồng – Vì bữa ăn Việt thêm đậm đà"\n' +
      'Mời bà con và Quý khách gần xa cùng ghé thăm không gian Xưởng Sản Xuất Tương Truyền Thống Ngọc Tuyến những ngày nắng đẹp:\n\n' +
      '💎 BÍ QUYẾT LÀM NÊN GIỌT TƯƠNG NGỌC TUYẾN SÁNH ĐẶC NHƯ MẬT:\n' +
      '   ✔️ 100% Hạt đỗ tương quê tròn mẩy được chọn lọc kỹ lưỡng, rang chín đều và phơi trên những nong tre truyền thống dưới nắng vàng rực rỡ.\n' +
      '   ✔️ Ủ mốc gạo nếp cái hoa vàng tự nhiên, ngấu chượp ròng rã nhiều tháng trời trong hàng trăm chiếc chum sành đất nung nâu bóng, được các nghệ nhân khuấy đảo đều tay mỗi sớm.\n' +
      '   ✔️ Cam kết 3 chuẩn vàng: Tương truyền thống – An toàn, Tự nhiên (Không chất bảo quản, không phẩm màu) – Thơm ngon, Đậm đà!\n\n' +
      '🍲 DÙNG CHO MÓN GÌ CŨNG NGON KHÓ CƯỠNG:\n' +
      '   • Chấm rau muống luộc, cà pháo, đậu phụ rán nóng, thịt ba chỉ luộc, bê thui, bánh đúc...\n' +
      '   • Kho cá trắm, cá chép riềng mẻ tạo màu nâu cánh gián óng ả và hương thơm nức mũi cả gian bếp!\n\n' +
      '💰 BẢNG GIÁ TẠI XƯỞNG TƯƠNG NGỌC TUYẾN:\n' +
      '   • Chai tiêu chuẩn 500ml (Nắp đỏ niêm phong, nhãn vàng chính hiệu): Chỉ 65.000đ / chai\n' +
      '   • Bình thủy tinh lục giác chữ Thọ 750ml (Bọc giấy Kraft làm quà biếu sang trọng): Chỉ 120.000đ / bình\n' +
      '   • Combo tiết kiệm 05 chai 500ml: Chỉ 300.000đ (Còn 60.000đ/chai!)\n\n' +
      `🌐 Đặt hàng trực tuyến tại Website: ${OFFICIAL_WEBSITE_URL}\n` +
      '📍 Địa chỉ Xưởng & Showroom: Khu vực Chợ Cháy – Huyện Ứng Hòa – TP. Hà Nội\n' +
      '📞 Hotline / Zalo đặt Tương Ngọc Tuyến giao tận nhà: 0344.727.528',
  },
  // ===========================================================================
  // 00-WEDDING-AND-FLAGSHIP-SHOWROOM-2026. PHÔNG RÈM SẢNH CƯỚI HOÀNG GIA "NGỌC TUYẾN ❤ LÊ HOA" & TỔ HỢP SHOWROOM FLAGSHIP 3 TẦNG LÔ GÓC 2 MẶT TIỀN (SK-NT-01 & SR-NT-03)
  // ===========================================================================
  {
    id: 'phong-rem-sanh-cuoi-hoang-gia-combo-phong-tan-hon-ngoc-tuyen-le-hoa-sknt01',
    code: 'SK-NT-01',
    category: 'cong-trinh-video',
    categoryName: 'Rèm Cửa · Bạt Che · Công Trình Thực Tế',
    title: 'Thiết Kế & Thi Công Phông Rèm Sảnh Tiệc Cưới Hoàng Gia "Lễ Thành Hôn Ngọc Tuyến ❤ Lê Hoa – Trăm Năm Hạnh Phúc" & Combo Chăn Ga Gối Đệm Phòng Cưới Uyên Ương Trọn Gói',
    shortTitle: 'Phông Rèm Sảnh Cưới Hồng Phấn Vàng Hoàng Gia & Combo Phòng Cưới "Ngọc Tuyến ❤ Lê Hoa"',
    priceDisplay: '380.000đ / m² – Combo Cưới 3.950.000đ',
    marketPriceRange: 'Giá thị trường: 520.000đ – 750.000đ / m² (Combo Phòng Cưới: 5,8Tr – 12,5Tr)',
    marketPriceNote: 'Tuyệt phẩm không gian Lễ Thành Hôn "Ngọc Tuyến ❤ Lê Hoa – Trăm Năm Hạnh Phúc – Hạnh Phúc Viên Mãn – Bên Nhau Trọn Đời": Sự giao thoa hoàn mỹ giữa nghệ thuật may đo Phông Rèm Voan Lụa Xếp Ly 3D ánh đèn vàng Champagne, khăn trải bàn gấm hoa hồng – nơ ghế đồng bộ và gói Combo Chăn Ga Gối Đệm & Màn Khung Phòng Tân Hôn trọn gói tại Xưởng Ngọc Tuyến – Tuyến Hoa.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. May Đo & Thi Công Phông Rèm Voan Lụa Xếp Ly Sảnh Tiệc Cưới · Hội Trường · Nhà Hàng (Khổ lớn theo yêu cầu)',
        marketPrice: '520.000đ – 750.000đ / m²',
        storePrice: '380.000đ – 550.000đ / m² (Cả thanh ray & công lắp)',
        note: 'Gồm hệ phông lụa hồng phấn / kem vàng chống nhăn + lớp voan lụa rủ mềm kết hợp dải đèn LED vàng ấm, yếm lượn sóng hoặc khung vòm Trái Tim song hỷ',
      },
      {
        sizeOrOption: '2. Bộ Khăn Trải Bàn Tiệc Gấm Hoa Hồng Nổi · Quây Bàn Danh Dự Xếp Ly & Nơ Ghế Lụa Đồng Bộ Sảnh Cưới',
        marketPrice: '480.000đ – 680.000đ / bộ bàn tiệc',
        storePrice: '320.000đ – 450.000đ / bộ bàn tiệc',
        note: 'Vải gấm Jacquard dệt hoa hồng chìm chống bám bẩn + chân váy quây bàn voan xếp ly đa tầng & nơ ghế voan lụa thắt nơ bướm sang trọng',
      },
      {
        sizeOrOption: '3. Combo Phòng Tân Hôn Hạnh Phúc 01 (Bộ Chăn Ga Gối Cưới Lụa Tencel 7 Món + Đệm Bông Ép / Foam + Màn Khung Cưới)',
        marketPrice: '5.850.000đ – 7.200.000đ / combo',
        storePrice: '3.950.000đ – 4.850.000đ / combo',
        note: 'Tặng kèm đôi ruột gối hơi Hàn Quốc + Miễn phí vận chuyển & lắp đặt màn khung – trải giường cưới tận phòng tân hôn',
      },
      {
        sizeOrOption: '4. Combo Phòng Tân Hôn Hoàng Gia VIP 02 (Chăn Ga Lụa Tencel Alyda / Gấm Jacquard + Đệm Lò Xo Túi Độc Lập + Màn Khung + Rèm Cửa Phòng Cưới)',
        marketPrice: '10.800.000đ – 13.500.000đ / combo',
        storePrice: '7.450.000đ – 8.900.000đ / combo',
        note: 'Trọn gói nội thất phòng cưới đồng bộ tông Hồng Phấn – Vàng Hoàng Gia hoặc Đỏ Rượu Vang, bảo hành đệm chính hãng tới 10 năm',
      },
    ],
    numericPrice: 380000,
    unitLabel: 'm² phông rèm sảnh cưới voan lụa 3D hoàn thiện (hoặc chọn Combo Phòng Cưới trọn gói)',
    standardDimensions: 'May đo theo kích thước sảnh tiệc cưới, hội trường, rạp cưới gia tiên & phòng tân hôn (1m6×2m · 1m8×2m · 2m0×2m2)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/S_nh_c__i_h_ng_v_ng_Ng_c_Tuy_n_L__Hoa_a2276db1.webp',
    imageCaptions: {
      '/assets/aistudio/S_nh_c__i_h_ng_v_ng_Ng_c_Tuy_n_L__Hoa_a2276db1.webp': {
        badge: 'Tuyệt Tác Sảnh Cưới · Lễ Thành Hôn Ngọc Tuyến ❤ Lê Hoa – Trăm Năm Hạnh Phúc',
        caption: 'Không gian sảnh tiệc cưới hồng phấn – vàng hoàng gia lộng lẫy với phông rèm voan lụa xếp ly 3D kết hợp đèn LED ấm, vòm trái tim chữ Hỷ "Ngọc Tuyến ❤ Lê Hoa", bàn danh dự phủ voan hồng kết hoa tươi và hai dãy bàn tiệc trải gấm hoa hồng thắt nơ ghế đồng bộ',
      },
    },
    highlightTag: 'Mới Nhất · Phông Rèm Sảnh Cưới & Combo Tân Hôn',
    summary:
      'Dấu ấn trăm năm hạnh phúc "Lễ Thành Hôn Ngọc Tuyến ❤ Lê Hoa": Xưởng Chăn Ga Gối Đệm & Phông Rèm Ngọc Tuyến – Tuyến Hoa chuyên thiết kế, may đo trọn gói Phông Rèm Sảnh Tiệc Cưới – Hội Trường Khánh Tiết, Khăn Bàn Gấm – Nơ Ghế Sự Kiện và Combo Chăn Ga Gối Đệm – Màn Khung – Rèm Cửa Phòng Tân Hôn giá gốc tại xưởng.',
    visualAnnotations: [
      {
        label: '1. Hệ Phông Rèm Sân Khấu Voan Lụa Hồng Phấn Xếp Ly Đa Tầng & Vòm Trái Tim Đèn LED',
        detail:
          'Toàn bộ hậu cảnh sân khấu và hai vách sảnh tiệc được phủ lớp rèm lụa hồng phấn kết hợp voan tơ mềm mại, tạo chiều sâu 3D lộng lẫy dưới ánh đèn chùm pha lê và dải LED hắt sáng khung vòm "Lễ Thành Hôn Ngọc Tuyến ❤ Lê Hoa – Trăm Năm Hạnh Phúc".',
      },
      {
        label: '2. Quây Bàn Danh Dự Voan Lụa Rủ Sàn, Khăn Trải Bàn Gấm Hoa Hồng & Nơ Ghế Thắt Thủ Công',
        detail:
          'Bàn cô dâu chú rể trên bục tam cấp được may đo quây voan hồng xếp múi đều tăm tắp; hai dãy bàn tiệc khách mời phủ vải gấm Jacquard dệt hoa hồng nổi kết hợp áo ghế trắng và nơ voan hồng phấn ton-sur-ton.',
      },
      {
        label: '3. Dịch Vụ Trọn Gói Từ Sảnh Tiệc Cưới Đến Phòng Tân Hôn Hạnh Phúc Viên Mãn',
        detail:
          'Bên cạnh thi công phông rèm sảnh cưới – nhà hàng – hội trường, Ngọc Tuyến – Tuyến Hoa cung cấp trọn bộ Combo Phòng Cưới (Đệm lò xo/bông ép chính hãng + Chăn ga gối cưới Lụa Tencel/Gấm Jacquard + Màn khung rèm cưới) với mức chiết khấu ưu đãi tới 35% cho các cặp đôi.',
      },
    ],
    specs: [
      { label: 'Mã thiết kế', value: 'SK-NT-01 (Phông Rèm Sảnh Cưới Hoàng Gia "Ngọc Tuyến ❤ Lê Hoa" & Combo Phòng Cưới)' },
      { label: 'Chất liệu phông rèm', value: 'Lụa Habutai / Gấm Jacquard chống nhăn kết hợp Voan Tơ Cao Cấp & Đèn LED trang trí' },
      { label: 'Hạng mục thi công', value: 'Phông sân khấu cưới · Rèm vách sảnh tiệc · Quây bàn danh dự · Khăn bàn gấm · Áo & Nơ ghế' },
      { label: 'Giá ưu đãi tại xưởng', value: 'Phông rèm sảnh tiệc: 380.000đ – 550.000đ/m² | Combo Phòng Cưới trọn gói: từ 3.950.000đ' },
      { label: 'Tư vấn & Đặt lịch', value: 'Khảo sát tận nơi · May đo theo tông màu riêng · Hotline/Zalo: 0344.727.528 – 0989.655.388' },
    ],
    articleParagraphs: [
      'Lấy cảm hứng từ câu chuyện tình yêu viên mãn và sự gắn kết bền chặt của hai thương hiệu song hành "Ngọc Tuyến ❤ Lê Hoa", không gian Sảnh Cưới Hồng Phấn – Vàng Hoàng Gia (Mã SK-NT-01) là minh chứng sống động cho tay nghề may đo phông rèm sự kiện đỉnh cao của Xưởng Ngọc Tuyến – Tuyến Hoa. Từng nếp voan lụa hồng phấn trên sân khấu chính, hai khung vòm đối xứng "Hạnh Phúc Viên Mãn – Bên Nhau Trọn Đời" cho tới khăn trải bàn gấm hoa hồng và nơ ghế lụa đều được cắt may chuẩn xác từng centimet.',
      'Không chỉ kiến tạo những sảnh tiệc cưới, hội trường khánh tiết và rạp cưới gia tiên lộng lẫy, Showroom Chăn Ga Gối Đệm – Phông Rèm Ngọc Tuyến – Tuyến Hoa còn đồng hành cùng hàng ngàn cặp đôi bước vào cuộc sống hôn nhân với gói Combo Phòng Tân Hôn trọn gói. Chỉ với một lần ghé Showroom tại Chợ Cháy – Ứng Hòa – Hà Nội, cô dâu chú rể có thể chọn trọn bộ Đệm Lò Xo Túi Độc Lập, Bộ Chăn Ga Gối Cưới Lụa Tencel Thêu Hoàng Gia, Màn Khung Inox Bọc Ren và Rèm Cửa Phòng Cưới đồng điệu màu sắc với mức giá gốc tận xưởng.'
    ],
    facebookPostCopy:
      '💒💖 [TUYỆT TÁC MÙA CƯỚI] PHÔNG RÈM SẢNH TIỆC CƯỚI HOÀNG GIA "NGỌC TUYẾN ❤ LÊ HOA – TRĂM NĂM HẠNH PHÚC" & COMBO PHÒNG TÂN HÔN TRỌN GÓI GIÁ XƯỞNG! 👑✨\n' +
      '--------------------------------------------\n' +
      '🌸 "Hạnh Phúc Viên Mãn – Bên Nhau Trọn Đời" – Cùng chiêm ngưỡng không gian Sảnh Cưới Hồng Phấn – Vàng Hoàng Gia lộng lẫy với hệ Phông Rèm Voan Lụa Xếp Ly 3D, Khăn Bàn Gấm Hoa Hồng & Nơ Ghế Lụa đồng bộ do Xưởng Ngọc Tuyến – Tuyến Hoa thiết kế & may đo:\n\n' +
      '💎 ĐIỂM NHẤN THIẾT KẾ SẢNH CƯỚI & PHÒNG TÂN HÔN:\n' +
      '   ✔️ Hệ phông rèm sân khấu & vách sảnh tiệc bằng lụa hồng phấn phối voan tơ đa tầng rủ mềm mại, kết hợp đèn LED vàng ấm tôn vinh vòm Trái Tim Song Hỷ "Lễ Thành Hôn Ngọc Tuyến ❤ Lê Hoa".\n' +
      '   ✔️ Bàn danh dự cô dâu chú rể quây voan xếp múi bồng bềnh; hai dãy bàn tiệc trải khăn gấm Jacquard dệt hoa hồng nổi & nơ ghế voan lụa thắt nơ bướm kiêu sa.\n' +
      '   ✔️ Nhận thiết kế – may đo phông rèm hội trường, nhà hàng tiệc cưới, rạp cưới gia tiên và trọn bộ Combo Chăn Ga Gối Đệm – Màn Khung – Rèm Cửa Phòng Cưới theo đúng tông màu yêu thích!\n\n' +
      '💰 BẢNG GIÁ ƯU ĐÃI TẠI XƯỞNG NGỌC TUYẾN – TUYẾN HOA:\n' +
      '   • Thi công Phông Rèm Voan Lụa Xếp Ly Sảnh Tiệc / Hội Trường: Chỉ 380.000đ – 550.000đ / m² (Trọn gói phụ kiện & lắp đặt)\n' +
      '   • Bộ Khăn Trải Bàn Gấm Hoa Hồng + Quây Bàn & Nơ Ghế Sự Kiện: Chỉ 320.000đ – 450.000đ / bộ bàn tiệc\n' +
      '   • Combo Phòng Tân Hôn Hạnh Phúc (Chăn Ga Cưới 7 Món + Đệm + Màn Khung): Chỉ từ 3.950.000đ / trọn bộ\n' +
      '   • Combo Phòng Tân Hôn Hoàng Gia VIP (Chăn Ga Lụa Tencel/Gấm + Đệm Lò Xo Túi + Màn Khung + Rèm Phòng Cưới): Chỉ từ 7.450.000đ / trọn bộ (Tặng đôi gối hơi + Miễn phí lắp đặt tận phòng cưới!)\n\n' +
      `🌐 Xem chi tiết hình ảnh & bảng giá tại Website: ${OFFICIAL_WEBSITE_URL}\n` +
      '📍 Địa chỉ Showroom: Chợ Cháy – Huyện Ứng Hòa – Hà Nội\n' +
      '📞 Hotline / Zalo tư vấn & đặt lịch khảo sát miễn phí: 0344.727.528 – 0989.655.388',
  },
  {
    id: 'to-hop-showroom-flagship-3-tang-lo-goc-ngoc-tuyen-tuyen-hoa-srnt03',
    code: 'SR-NT-03',
    category: 'cong-trinh-video',
    categoryName: 'Rèm Cửa · Bạt Che · Công Trình Thực Tế',
    title: 'Tổ Hợp Showroom Flagship 3 Tầng Lô Góc 2 Mặt Tiền "Chăn Ga Gối Đệm – Phông Rèm Ngọc Tuyến – Tuyến Hoa" Tại Trung Tâm Chợ Cháy – Ứng Hòa – Hà Nội (03 Phối Cảnh Kiến Trúc Panorama, Mặt Dựng Lam Gỗ & Sa Bàn 3D)',
    shortTitle: 'Tổ Hợp Showroom Flagship 3 Tầng Lô Góc 2 Mặt Tiền Ngọc Tuyến – Tuyến Hoa (3 Phối Cảnh Mới)',
    priceDisplay: 'Giá Gốc Tại Xưởng · Giảm 25% – 40%',
    marketPriceRange: 'Chiết khấu trực tiếp 25% – 40% so với giá niêm yết thị trường',
    marketPriceNote: 'Tổ hợp Showroom 3 tầng quy mô bề thế bậc nhất khu vực Chợ Cháy – Ứng Hòa – Hà Nội: Quy tụ trọn bộ 03 phối cảnh kiến trúc mới nhất gồm Tòa nhà 3 tầng kính cường lực Panorama "CHĂN GA GỐI ĐỆM TUYẾN HOA – CHỢ CHÁY – ỨNG HÒA – HÀ NỘI", Tòa nhà 3 tầng lô góc 2 mặt tiền "CHĂN GA GỐI ĐỆM Ngọc Tuyến PHÔNG RÈM" mặt dựng lam gỗ – vách mây đan uốn lượn đèn LED và Sa bàn mô hình kiến trúc 3D thu nhỏ.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Tầng 1 – Tổng Kho Đệm Chính Hãng (ELAN · Vikosan · Sông Hồng · Kim Cương · Liên Á · Everon · Everhome)',
        marketPrice: 'Giá niêm yết hãng: 2,10Tr – 16,29Tr',
        storePrice: 'Chiết khấu 30% – 40% (Chỉ từ 1,35Tr – 10,85Tr)',
        note: 'Trưng bày hàng chục mẫu giường đệm thực tế để Quý khách nằm thử trực tiếp, giao đệm miễn phí tận giường trong ngày',
      },
      {
        sizeOrOption: '2. Tầng 2 – Trung Tâm Chăn Ga Gối Lụa Tencel Gấm Jacquard · Alyda 7 Món · Sky Silk & Không Gian Phòng Cưới',
        marketPrice: 'Giá thị trường: 580.000đ – 4.200.000đ / bộ',
        storePrice: 'Giá tại kho: 390.000đ – 2.150.000đ / bộ',
        note: 'Hơn 300 mẫu chăn ga gối lụa, chiếu mây điều hòa, màn khung inox & màn hộp thông minh vân gỗ sẵn hàng đủ mọi kích thước',
      },
      {
        sizeOrOption: '3. Tầng 3 – Xưởng Thiết Kế Phông Rèm · Mành Tre Trúc Nghệ Thuật · Rèm Tổ Ong · Giấy Dán Tường & Bạt Che',
        marketPrice: 'Giá thị trường: 110.000đ – 1.150.000đ / m²',
        storePrice: 'Giá gốc tại xưởng: 65.000đ – 750.000đ / m²',
        note: 'Đội ngũ kỹ thuật viên mang quyển mẫu vải – mẫu giấy dán tường – mẫu mành trúc đến khảo sát, đo đạc & báo giá miễn phí tận nhà',
      },
    ],
    numericPrice: 1000000,
    unitLabel: 'điểm đến mua sắm trọn gói Chăn Ga Gối Đệm – Mành Rèm – Giấy Dán Tường chính hãng giá xưởng',
    standardDimensions: 'Tòa nhà Showroom 3 Tầng Lô Góc 2 Mặt Tiền – Trung tâm Chợ Cháy, Huyện Ứng Hòa, TP. Hà Nội (Mở cửa 06:30 – 21:00 tất cả các ngày)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_pmcpzzpmcpzzpmcp_6d5cc9a9.webp',
    secondaryImages: [
      '/assets/aistudio/Gemini_Generated_Image_hul69ihul69ihul6_baf62305.webp',
      '/assets/aistudio/Gemini_Generated_Image_clbq1qclbq1qclbq_207ab3ca.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/Gemini_Generated_Image_pmcpzzpmcpzzpmcp_6d5cc9a9.webp': {
        badge: 'Phối Cảnh 01/03 · Tổ Hợp Showroom 3 Tầng Kính Panorama "Chăn Ga Gối Đệm Tuyến Hoa – Chợ Cháy – Ứng Hòa – Hà Nội"',
        caption: 'Toàn cảnh tòa nhà Showroom Flagship 3 tầng lô góc 2 mặt tiền rực rỡ ánh đèn vàng lúc hoàng hôn tại trung tâm Chợ Cháy – Ứng Hòa – Hà Nội, hệ vách kính thông tầng trưng bày hàng chục mẫu giường đệm Luxury và rèm hoàng gia',
      },
      '/assets/aistudio/Gemini_Generated_Image_hul69ihul69ihul6_baf62305.webp': {
        badge: 'Phối Cảnh 02/03 · Kiến Trúc Mặt Dựng Lam Gỗ & Vách Mây Đan Nghệ Thuật "Chăn Ga Gối Đệm Ngọc Tuyến Phông Rèm"',
        caption: 'Thiết kế kiến trúc đương đại 3 tầng lô góc với mặt dựng lam gỗ kết hợp vách lưới mây tre đan uốn lượn nghệ thuật, bảng hiệu chữ nổi phát sáng LED vàng ấm "CHĂN GA GỐI ĐỆM Ngọc Tuyến PHÔNG RÈM" cùng ban công xanh mát',
      },
      '/assets/aistudio/Gemini_Generated_Image_clbq1qclbq1qclbq_207ab3ca.webp': {
        badge: 'Phối Cảnh 03/03 · Sa Bàn Mô Hình Kiến Trúc 3D Thu Nhỏ Tòa Nhà Showroom Ngọc Tuyến',
        caption: 'Góc chụp cận cảnh sa bàn mô hình kiến trúc 3D tỷ lệ thu nhỏ đặt trên bàn bản vẽ kỹ thuật, tái hiện chi tiết từng không gian trưng bày chăn ga gối đệm và hệ thống phông rèm tại 3 tầng Showroom Ngọc Tuyến',
      },
    },
    highlightTag: 'Biểu Tượng Kiến Trúc · Showroom Flagship 3 Tầng',
    summary:
      'Chiêm ngưỡng trọn bộ 03 phối cảnh kiến trúc Tổ Hợp Showroom Flagship 3 Tầng Lô Góc 2 Mặt Tiền "Chăn Ga Gối Đệm – Phông Rèm Ngọc Tuyến – Tuyến Hoa" tại Chợ Cháy – Ứng Hòa – Hà Nội: Tòa nhà kính Panorama thông 3 tầng rực sáng lúc hoàng hôn, mặt dựng lam gỗ – vách mây đan uốn lượn nghệ thuật và sa bàn mô hình kiến trúc 3D tinh xảo.',
    visualAnnotations: [
      {
        label: '1. Tòa Nhà 3 Tầng Kính Cường Lực Panorama Lô Góc 2 Mặt Tiền Tại Trung Tâm Chợ Cháy',
        detail:
          'Sở hữu vị trí đắc địa ngay ngã tư sầm uất với vỉa hè rộng rãi đỗ ô tô thoải mái, hệ mặt dựng kính cường lực thông suốt cả 3 tầng giúp khách hàng dễ dàng chiêm ngưỡng hàng chục không gian phòng ngủ mẫu và hệ phông rèm hoàng gia từ bên ngoài.',
      },
      {
        label: '2. Ngôn Ngữ Kiến Trúc Lam Gỗ & Vách Mây Tre Đan Uốn Lượn Đậm Bản Sắc Thủ Công Ngọc Tuyến',
        detail:
          'Phối cảnh kiến trúc "CHĂN GA GỐI ĐỆM Ngọc Tuyến PHÔNG RÈM" gây ấn tượng mạnh với mảng mặt dựng vách mây tre đan kết hợp hệ lam đứng uốn cong mềm mại như dải lụa và mành trúc truyền thống, tôn vinh hai ngành hàng cốt lõi của thương hiệu.',
      },
      {
        label: '3. Sa Bàn Mô Hình Kiến Trúc 3D Quy Hoạch Khoa Học 3 Tầng Trải Nghiệm Nội Thất',
        detail:
          'Từ bản vẽ kỹ thuật trên sa bàn 3D đến không gian thực tế, cả 3 tầng Showroom được phân khu rõ ràng: Tầng 1 trưng bày Đệm chính hãng & Quầy tư vấn, Tầng 2 trưng bày Chăn Ga Gối Lụa & Phòng Cưới mẫu, Tầng 3 trưng bày Phông Rèm – Mành Trúc – Giấy Dán Tường.',
      },
    ],
    specs: [
      { label: 'Mã bài đăng', value: 'SR-NT-03 (Tổ Hợp Showroom Flagship 3 Tầng Lô Góc Ngọc Tuyến – Tuyến Hoa)' },
      { label: 'Quy mô trưng bày', value: 'Tòa nhà 3 tầng lô góc 2 mặt tiền kính Panorama · Hơn 2.500 mã Đệm, Chăn Ga, Mành Rèm, Giấy Dán Tường' },
      { label: 'Địa chỉ chính thức', value: 'Trung tâm Chợ Cháy, Huyện Ứng Hòa, TP. Hà Nội (Có chỗ đỗ ô tô rộng rãi trước cửa)' },
      { label: 'Chính sách dịch vụ', value: 'Mang mẫu tư vấn & đo đạc miễn phí tận nhà · Giao lắp hoàn thiện trong ngày · Bảo hành tới 12 năm' },
      { label: 'Liên hệ trực tiếp', value: 'Hotline / Zalo: 0344.727.528 – 0989.655.388 (Mở cửa 06:30 – 21:00 tất cả các ngày)' },
    ],
    articleParagraphs: [
      'Khẳng định vị thế thương hiệu Nội Thất Phòng Ngủ & Phông Rèm – Mành Trúc hàng đầu khu vực phía Nam Hà Nội, Tổ Hợp Showroom Flagship 3 Tầng Lô Góc 2 Mặt Tiền "Chăn Ga Gối Đệm – Phông Rèm Ngọc Tuyến – Tuyến Hoa" tại trung tâm Chợ Cháy – Ứng Hòa – Hà Nội mang đến không gian mua sắm hiện đại, sang trọng và đẳng cấp vượt trội. Với thiết kế mặt tiền kính cường lực Panorama kết hợp ngôn ngữ kiến trúc lam gỗ và vách mây đan uốn lượn nghệ thuật, toàn bộ tòa nhà 3 tầng tỏa sáng như một biểu tượng kiến trúc nội thất ấm áp giữa lòng phố thị.',
      'Tại đây, Quý khách hàng được trực tiếp trải nghiệm và chạm tay vào hơn 2.500 dòng sản phẩm chính hãng: từ Đệm Lò Xo Túi Độc Lập ELAN VIP III, Vikosan, Sông Hồng, Nệm Cao Su Kim Cương, Liên Á, Bộ Chăn Ga Gối Lụa Tencel Gấm Jacquard, Alyda 7 Món cho tới hệ thống Mành Tre Trúc Phòng Thờ – Phòng Trà, Rèm Vải Âm Trần, Vách Tổ Ong Cửa Vòm và Giấy Dán Tường Hàn Quốc. Mọi sản phẩm đều được phân phối với mức giá gốc tại xưởng cùng dịch vụ đo đạc – lắp đặt tận tâm tại nhà.'
    ],
    facebookPostCopy:
      '🏛️✨ [BIỂU TƯỢNG KIẾN TRÚC NỘI THẤT] TỔ HỢP SHOWROOM FLAGSHIP 3 TẦNG LÔ GÓC 2 MẶT TIỀN "CHĂN GA GỐI ĐỆM – PHÔNG RÈM NGỌC TUYẾN – TUYẾN HOA" TẠI CHỢ CHÁY – ỨNG HÒA – HÀ NỘI! 👑💎\n' +
      '--------------------------------------------\n' +
      '🌟 Tự hào giới thiệu trọn bộ 03 phối cảnh kiến trúc & sa bàn 3D của Tổ Hợp Showroom 3 Tầng Chăn Ga Gối Đệm – Phông Rèm Ngọc Tuyến – Tuyến Hoa:\n\n' +
      '🏢 03 GÓC NHÌN KIẾN TRÚC ĐẲNG CẤP TRÊN WEBSITE:\n' +
      '   • Phối cảnh 01: Tòa nhà Showroom 3 tầng kính Panorama lô góc 2 mặt tiền "CHĂN GA GỐI ĐỆM TUYẾN HOA – CHỢ CHÁY – ỨNG HÒA – HÀ NỘI" rực sáng ánh đèn vàng ấm áp lúc hoàng hôn.\n' +
      '   • Phối cảnh 02: Thiết kế mặt dựng lam gỗ & vách mây tre đan uốn lượn nghệ thuật gắn chữ nổi phát sáng LED "CHĂN GA GỐI ĐỆM Ngọc Tuyến PHÔNG RÈM" kết hợp ban công xanh nhiệt đới.\n' +
      '   • Phối cảnh 03: Sa bàn mô hình kiến trúc 3D tỷ lệ thu nhỏ đặt trên bàn bản vẽ kỹ thuật, quy hoạch khoa học 3 tầng trưng bày nội thất.\n\n' +
      '💎 TRẢI NGHIỆM MUA SẮM TRỌN GÓI 3 TẦNG – GIÁ GỐC TẠI XƯỞNG:\n' +
      '   ✔️ TẦNG 1: Tổng Kho Đệm Chính Hãng ELAN, Vikosan, Sông Hồng, Kim Cương, Liên Á, Everon, Everhome – Chiết khấu trực tiếp 30% – 40%!\n' +
      '   ✔️ TẦNG 2: Thiên đường Chăn Ga Gối Lụa Tencel Gấm Jacquard, Alyda 7 Món, Sky Silk 60s, Chiếu Mây Điều Hòa & Màn Khung Phòng Cưới.\n' +
      '   ✔️ TẦNG 3: Xưởng May Đo Phông Rèm Sự Kiện, Rèm Vải 2 Lớp, Rèm Cầu Vồng, Vách Tổ Ong, Mành Tre Trúc Nghệ Thuật & Giấy Dán Tường Hàn Quốc.\n\n' +
      '🎁 ĐẶC QUYỀN DÀNH CHO QUÝ KHÁCH HÀNG:\n' +
      '   • Miễn phí kỹ thuật viên mang mẫu vải, mẫu mành trúc & giấy dán tường tư vấn, đo đạc tận nhà.\n' +
      '   • Miễn phí vận chuyển & lắp đặt hoàn thiện tận phòng ngủ – Bảo hành chính hãng lên tới 10 – 12 năm!\n\n' +
      `🌐 Tham quan Showroom trực tuyến tại Website: ${OFFICIAL_WEBSITE_URL}\n` +
      '📍 Địa chỉ Showroom: Trung tâm Chợ Cháy – Huyện Ứng Hòa – TP. Hà Nội (Vỉa hè lô góc đỗ ô tô thoải mái)\n' +
      '📞 Hotline / Zalo tư vấn 24/7: 0344.727.528 – 0989.655.388',
  },
  // ===========================================================================
  // 00-JACQUARD-TENCEL-2026. BỘ SƯU TẬP 22 MẪU CHĂN HÈ THU LỤA TENCEL GẤM JACQUARD 5 MÓN CHẦN BÔNG ĐÍNH NÚT TRÒN (MÃ CGL-JC-01 & CGL-JC-02)
  // ===========================================================================
  {
    id: 'bo-chan-he-thu-lua-tencel-gam-jacquard-5-mon-det-hoa-noi-12-mau-cgljc01',
    code: 'CGL-JC-01',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung Cao Cấp',
    title: 'Bộ Sưu Tập Chăn Hè Thu Lụa Tencel Gấm Jacquard 5 Món Dệt Hoa Nổi & Thêu Lá Phong (12 Mã Màu Hoàng Gia: Hồng Champagne · Ghi Bạc · Tím Lavender · Xanh Băng · Hồng Ngọc Trai · Xám Bạc · Vàng Kem · Ghi Khói · Vàng Cát · Kem Sữa · Xanh Ngọc · Tím Khoai Môn)',
    shortTitle: 'Bộ Chăn Hè Thu Lụa Tencel Gấm Jacquard 5 Món Dệt Hoa Nổi (12 Màu Mới)',
    priceDisplay: '1.250.000đ – 1.450.000đ / bộ',
    marketPriceRange: 'Giá thị trường: 1.950.000đ – 2.550.000đ / bộ 5 món',
    marketPriceNote: 'Tuyệt phẩm Chăn Hè Thu Lụa Tencel Gấm Jacquard 5 Món thế hệ mới vừa cập bến Showroom Ngọc Tuyến – Tuyến Hoa: Kết hợp nghệ thuật dệt hoa nổi Jacquard 3D (Hoa Mẫu Đơn, Vân Lá Lông Vũ, Hoa Hồng Cổ Điển, Hoa Cúc Mùa Thu & Thêu Logo Lá Phong) với kỹ thuật chần bông tơ tằm đính nút tròn thủ công chống xô lệch ruột bông khi giặt máy.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Trọn Bộ 5 Món Lụa Tencel Gấm Jacquard Kèm Chăn Hè Chần Đính Nút (Giường 1,6m×2,0m & 1,8m×2,0m)',
        marketPrice: '1.950.000đ – 2.250.000đ / bộ',
        storePrice: '1.250.000đ / bộ',
        note: 'Gồm: 01 Chăn hè thu chần bông đính nút tròn (200×230cm) + 01 Ga lụa Tencel (bo chun theo cỡ đệm hoặc phủ) + 02 Vỏ gối nằm 48×74cm + 01 Vỏ gối tựa / gối ôm đồng bộ',
      },
      {
        sizeOrOption: '2. Trọn Bộ 5 Món Lụa Tencel Gấm Jacquard Kèm Chăn Hè Chần Đính Nút (Giường Đại King Size 2,0m×2,2m)',
        marketPrice: '2.350.000đ – 2.550.000đ / bộ',
        storePrice: '1.450.000đ / bộ',
        note: 'May đo ga bo chun ôm khít đệm lò xo / đệm cao su dày tới 30cm, chất lụa Tencel Modal 60s mát lạnh tự nhiên',
      },
      {
        sizeOrOption: '3. Ưu Đãi Combo 02 Bộ Hoặc Mua Kèm Đệm Lò Xo / Đệm Bông Ép Tại Ngọc Tuyến – Tuyến Hoa',
        marketPrice: '3.900.000đ / 2 bộ',
        storePrice: '2.350.000đ / 2 bộ (Tiết kiệm ngay 150.000đ)',
        note: 'Tặng kèm túi xách quà biếu sang trọng + Miễn phí giao hàng tận giường khu vực Ứng Hòa – Hà Nội',
      },
    ],
    numericPrice: 1250000,
    unitLabel: 'bộ 5 món Lụa Tencel Gấm Jacquard kèm chăn hè chần đính nút',
    standardDimensions: 'Đủ cỡ đệm 1,6m×2,0m · 1,8m×2,0m · 2,0m×2,2m (Chăn hè thu rộng 2,0m×2,3m)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/IMG_9507_1503f7a8.webp',
    secondaryImages: [
      '/assets/aistudio/IMG_9506_e047955f.webp',
      '/assets/aistudio/IMG_9512_e9aaf158.webp',
      '/assets/aistudio/IMG_9513_81d823f1.webp',
      '/assets/aistudio/IMG_9514_955b81f9.webp',
      '/assets/aistudio/IMG_9515_ea3f0c3c.webp',
      '/assets/aistudio/IMG_9516_fd63a5b2.webp',
      '/assets/aistudio/IMG_9517_5b38dbc3.webp',
      '/assets/aistudio/IMG_9508_5be2bb56.webp',
      '/assets/aistudio/IMG_9509_1ac6978f.webp',
      '/assets/aistudio/IMG_9510_240e560a.webp',
      '/assets/aistudio/IMG_9511_451e4a59.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/IMG_9507_1503f7a8.webp': {
        badge: 'Mẫu 01/12 · Hồng Phấn Champagne (Blush Pink) – Dệt Gấm Hoa Mẫu Đơn Nổi 3D',
        caption: 'Sắc hồng phấn Champagne ngọt ngào kiêu sa trên nền lụa Tencel 60s bóng mượt, dệt nổi những đóa hoa mẫu đơn bung nở và đính nút tròn chần bông tinh xảo (1.250.000đ/bộ)',
      },
      '/assets/aistudio/IMG_9506_e047955f.webp': {
        badge: 'Mẫu 02/12 · Ghi Bạc Ánh Kim (Silver Grey) – Dệt Gấm Vân Lá Lông Vũ Lượn Sóng',
        caption: 'Tông ghi bạc ánh kim chuẩn căn hộ Penthouse hiện đại với họa tiết vân lá liễu và lông vũ uốn lượn mềm mại, tạo hiệu ứng bắt sáng 3 chiều đầy cuốn hút',
      },
      '/assets/aistudio/IMG_9512_e9aaf158.webp': {
        badge: 'Mẫu 03/12 · Tím Lavender Phấn (Soft Lilac) – Dệt Gấm Hoa Hồng Cổ Điển',
        caption: 'Gam tím Lavender lãng mạn kết hợp hoa văn hoa hồng Pháp dệt chìm trên nền lụa mát rượi, mang lại không gian phòng ngủ thư thái chuẩn Spa 5 sao',
      },
      '/assets/aistudio/IMG_9513_81d823f1.webp': {
        badge: 'Mẫu 04/12 · Xanh Băng Ngọc Bích (Ice Celadon Blue) – Dệt Gấm Hoa Mẫu Đơn & Lá',
        caption: 'Màu xanh băng ngọc bích giúp giải nhiệt tức thì cho phòng ngủ mùa hè thu, bề mặt lụa Tencel Modal chạm vào mát lạnh như sương sớm',
      },
      '/assets/aistudio/IMG_9514_955b81f9.webp': {
        badge: 'Mẫu 05/12 · Hồng Ngọc Trai (Pearl Rose Pink) – Dệt Gấm Hoa Điệp & Cánh Bướm Mùa Xuân',
        caption: 'Phối màu hồng ngọc trai thanh khiết điểm xuyết hoa văn cành hoa mùa xuân và cánh bướm dệt nổi, cực kỳ được ưa chuộng cho phòng cưới và phòng ngủ Master',
      },
      '/assets/aistudio/IMG_9515_ea3f0c3c.webp': {
        badge: 'Mẫu 06/12 · Xám Bạc Hiện Đại (Modern Platinum Grey) – Dệt Gấm Vân Sọc Sơn Thủy',
        caption: 'Tông xám bạch kim tối giản mà đẳng cấp với họa tiết vân sọc mưa rơi – sơn thủy tinh tế, sạch sang và dễ phối cùng mọi tông nội thất gỗ hoặc da',
      },
      '/assets/aistudio/IMG_9516_fd63a5b2.webp': {
        badge: 'Mẫu 07/12 · Vàng Kem Champagne (Champagne Cream Gold) – Dệt Gấm Vân Sóng Lụa Mềm',
        caption: 'Sắc vàng kem Champagne vương giả tỏa ánh kim dịu nhẹ dưới ánh đèn ngủ ấm áp, tôn vinh vẻ đẹp quý phái cho không gian biệt thự và nhà phố',
      },
      '/assets/aistudio/IMG_9517_5b38dbc3.webp': {
        badge: 'Mẫu 08/12 · Ghi Đá Khói (Smoke Grey) – Dệt Gấm Hoa Cúc & Lá Mùa Thu',
        caption: 'Gam ghi đá khói trầm tĩnh kết hợp hoa văn cúc đại đóa dệt Jacquard sắc nét, giữ độ bóng mượt và bền màu vượt trội sau hàng trăm lần giặt',
      },
      '/assets/aistudio/IMG_9508_5be2bb56.webp': {
        badge: 'Mẫu 09/12 · Vàng Cát Hoàng Gia (Royal Sand Beige) – Dệt Gấm Thêu Logo Lá Phong',
        caption: 'Phiên bản màu vàng cát ấm áp đính kèm điểm nhấn thêu nổi hình chiếc lá phong nhỏ ở góc chăn và gối, viền khung bản rộng chuẩn khách sạn quốc tế',
      },
      '/assets/aistudio/IMG_9509_1ac6978f.webp': {
        badge: 'Mẫu 10/12 · Kem Sữa Ngọc Trai (Ivory Cream Pearl) – Dệt Gấm Hoa Văn Chìm & Lá Phong',
        caption: 'Tông kem sữa ngọc trai tinh khôi, trang nhã, làm bừng sáng những căn phòng ngủ có đầu giường bọc da tối màu hoặc ốp gỗ óc chó',
      },
      '/assets/aistudio/IMG_9510_240e560a.webp': {
        badge: 'Mẫu 11/12 · Xanh Ngọc Bạc Hà (Mint Jade Sage) – Dệt Gấm Vân Hoa Lá Chìm Mát Lạnh',
        caption: 'Gam xanh ngọc bạc hà tươi mát, dịu mắt, mang hơi thở thiên nhiên trong lành vào giấc ngủ sâu mỗi tối',
      },
      '/assets/aistudio/IMG_9511_451e4a59.webp': {
        badge: 'Mẫu 12/12 · Tím Khoai Môn Nhạt (Misty Mauve Lilac) – Dệt Gấm Hoa Văn Chìm & Lá Phong',
        caption: 'Sắc tím khoai môn pha ánh khói độc đáo, nhẹ nhàng và sang trọng, đi kèm chăn hè thu chần bông đính nút tròn êm nhẹ như mây',
      },
    },
    highlightTag: 'Mới Lên Kệ · 12 Màu Lụa Tencel Gấm Jacquard',
    summary:
      'Bộ sưu tập 12 mã màu Chăn Hè Thu Lụa Tencel Gấm Jacquard 5 Món cao cấp vừa lên kệ tại Showroom Ngọc Tuyến – Tuyến Hoa: Sợi lụa Tencel Modal 60s dệt hoa nổi Jacquard 3D bóng mượt, chăn hè thu chần bông tơ kháng khuẩn đính nút tròn bọc lụa thủ công. Giá ưu đãi tại kho chỉ 1.250.000đ/bộ (1m6 & 1m8) và 1.450.000đ/bộ (2m0×2m2).',
    visualAnnotations: [
      {
        label: '1. Công nghệ dệt Gấm Jacquard 3D trên nền Lụa Tencel Modal 60s thượng hạng',
        detail:
          'Hoa văn Hoa Mẫu Đơn, Vân Lá Lông Vũ, Hoa Hồng Pháp và Vân Sóng Lụa được dệt nổi trực tiếp từ sợi tơ Tencel sinh học (không phải in bề mặt), tạo hiệu ứng ánh kim đổi sắc theo góc nhìn và độ mềm mướt chạm da mát lạnh.',
      },
      {
        label: '2. Chăn hè thu chần bông tơ kháng khuẩn đính nút tròn bọc lụa đồng màu',
        detail:
          'Thay vì các đường chỉ chần dày cứng, mặt chăn được định vị bằng hệ thống nút tròn bọc lụa Tencel thủ công vừa tạo độ phồng bồng bềnh êm nhẹ, vừa cố định lớp bông Microfiber không bao giờ bị vón cục khi giặt máy.',
      },
      {
        label: '3. Bảng 12 gam màu Pastel & Ánh Kim thời thượng – Đủ mọi kích thước đệm',
        detail:
          'Từ Hồng Champagne, Ghi Bạc, Tím Lavender, Xanh Băng đến Vàng Kem, Kem Sữa, Xanh Ngọc Bạc Hà – hỗ trợ may bo chun miễn phí theo đúng độ dày đệm lò xo hoặc đệm bông ép của từng gia đình.',
      },
    ],
    specs: [
      { label: 'Mã bộ sưu tập', value: 'CGL-JC-01 (BST 12 Màu Chăn Hè Thu Lụa Tencel Gấm Jacquard 5 Món Dệt Hoa Nổi)' },
      { label: 'Chất liệu vải', value: 'Lụa Tencel Modal 60s dệt Gấm Jacquard 3D thoáng khí + Ruột bông tơ kháng khuẩn' },
      { label: 'Cấu tạo 5 món', value: '01 Chăn hè chần đính nút 2m×2m3 + 01 Ga lụa + 02 Vỏ gối nằm 48×74cm + 01 Vỏ gối tựa/ôm' },
      { label: 'Giá ưu đãi tại kho', value: '1.250.000đ / bộ (1m6×2m & 1m8×2m) | 1.450.000đ / bộ (Cỡ đại 2m0×2m2)' },
      { label: 'Đặt hàng & Giao nhận', value: 'Kiểm tra chất lụa mát mịn trước khi thanh toán · ĐT/Zalo: 0344.727.528 – 0989.655.388' },
    ],
    articleParagraphs: [
      'Hướng tới chuẩn mực nghỉ dưỡng đẳng cấp ngay tại phòng ngủ gia đình, Showroom Chăn Ga Gối Đệm Ngọc Tuyến – Tuyến Hoa chính thức ra mắt Bộ Sưu Tập Chăn Hè Thu Lụa Tencel Gấm Jacquard 5 Món (Mã CGL-JC-01) quy tụ 12 gam màu thời thượng nhất năm nay. Toàn bộ bề mặt sản phẩm được dệt từ sợi lụa Tencel Modal tự nhiên mật độ cao, mang lại cảm giác mát dịu tức thì khi tiếp xúc với làn da trong tiết trời mùa hè thu hoặc trong phòng điều hòa.',
      'Điểm đắt giá làm nên đẳng cấp riêng biệt của dòng sản phẩm này chính là kỹ thuật dệt Gấm Jacquard nổi 3 chiều kết hợp thiết kế chăn hè thu đính nút tròn bọc lụa thủ công. Không chỉ giữ cho lớp bông tơ bên trong luôn phẳng phiu, tơi xốp sau nhiều năm giặt máy, những chiếc cúc lụa tròn đồng màu còn tạo nên vẻ đẹp quý phái, thanh lịch như các phòng Suite khách sạn 5 sao quốc tế.'
    ],
    facebookPostCopy:
      '👑✨ [SIÊU PHẨM MỚI LÊN KỆ] BỘ SƯU TẬP 12 MÀU CHĂN HÈ THU LỤA TENCEL GẤM JACQUARD 5 MÓN DỆT HOA NỔI – MÁT LẠNH NHƯ BĂNG, SANG TRỌNG CHUẨN KHÁCH SẠN 5 SAO! 🛌💎\n' +
      '--------------------------------------------\n' +
      '🌸 Chạm tay vào là mê đắm! Showroom Ngọc Tuyến – Tuyến Hoa vừa cập bến trọn bộ 12 mã màu Chăn Hè Thu Lụa Tencel Gấm Jacquard 5 Món chần bông đính nút tròn thủ công tuyệt đẹp:\n\n' +
      '🎨 BẢNG 12 GAM MÀU HOÀNG GIA (Đủ ảnh thực tế từng màu trên web):\n' +
      '   • Mẫu 01: Hồng Phấn Champagne dệt Hoa Mẫu Đơn nổi 3D\n' +
      '   • Mẫu 02: Ghi Bạc Ánh Kim dệt Vân Lá Lông Vũ lượn sóng\n' +
      '   • Mẫu 03: Tím Lavender Phấn dệt Hoa Hồng Pháp cổ điển\n' +
      '   • Mẫu 04: Xanh Băng Ngọc Bích dệt Hoa Mẫu Đơn mát rượi\n' +
      '   • Mẫu 05: Hồng Ngọc Trai dệt Hoa Điệp & Cánh Bướm mùa xuân\n' +
      '   • Mẫu 06: Xám Bạc Hiện Đại dệt Vân Sọc Sơn Thủy tối giản\n' +
      '   • Mẫu 07: Vàng Kem Champagne dệt Vân Sóng Lụa vương giả\n' +
      '   • Mẫu 08: Ghi Đá Khói dệt Hoa Cúc & Lá Mùa Thu\n' +
      '   • Mẫu 09 – 12: Bộ tứ Vàng Cát · Kem Sữa · Xanh Ngọc Bạc Hà · Tím Khoai Môn thêu Logo Lá Phong tinh tế!\n\n' +
      '💎 TRỌN BỘ 5 MÓN ĐỒNG BỘ GỒM:\n' +
      '   ✔️ 01 Chăn hè thu chần bông tơ kháng khuẩn đính nút tròn (200×230cm)\n' +
      '   ✔️ 01 Ga lụa Tencel (Hỗ trợ bo chun miễn phí theo mọi độ dày đệm)\n' +
      '   ✔️ 02 Vỏ gối nằm viền khung bản rộng (48×74cm)\n' +
      '   ✔️ 01 Vỏ gối tựa / gối ôm đồng màu sang trọng\n\n' +
      '💰 BẢNG GIÁ ƯU ĐÃI TẬN GỐC TẠI KHO NGỌC TUYẾN – TUYẾN HOA:\n' +
      '   👉 Cỡ giường 1m6×2m & 1m8×2m: Chỉ 1.250.000đ / bộ (Giá thị trường: 1.950.000đ)\n' +
      '   👉 Cỡ giường đại 2m0×2m2: Chỉ 1.450.000đ / bộ (Giá thị trường: 2.350.000đ)\n' +
      '   🎁 Mua Combo 02 bộ chỉ còn 2.350.000đ + Miễn phí giao hàng tận nơi!\n' +
      '--------------------------------------------\n' +
      '🌐 Xem trọn bộ 22 màu trên web: https://tuyenhoa-weld.vercel.app\n' +
      '📞 Gọi/Zalo chốt mã màu ngay: 0344.727.528 – 0989.655.388 (Showroom Ngọc Tuyến – Tuyến Hoa, Chợ Cháy, Ứng Hòa, Hà Nội)',
  },
  {
    id: 'bo-chan-he-thu-lua-tencel-gam-jacquard-5-mon-ky-ha-hoa-hong-phap-10-mau-cgljc02',
    code: 'CGL-JC-02',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung Cao Cấp',
    title: 'Bộ Sưu Tập Chăn Hè Thu Lụa Tencel Gấm Jacquard 5 Món Hoàng Gia Kỷ Hà · Hoa Hồng Pháp & Monogram (10 Mã Màu: Vàng Đồng Champagne · Xám Ghi Ánh Bạc · Tím Khói · Hồng Đất · Ghi Sương Mù · Hồng Phấn · Tím Pastel · Xanh Bạc · Hồng Đào · Bạc Ngọc Trai)',
    shortTitle: 'Bộ Chăn Hè Thu Lụa Tencel Gấm Jacquard Kỷ Hà & Hoa Hồng Pháp (10 Màu Mới)',
    priceDisplay: '1.250.000đ – 1.450.000đ / bộ',
    marketPriceRange: 'Giá thị trường: 1.950.000đ – 2.550.000đ / bộ 5 món',
    marketPriceNote: 'Tiếp nối bộ sưu tập Lụa Tencel Gấm Jacquard cao cấp, 10 mẫu thiết kế mang phong cách Châu Âu Tân Cổ Điển & Kỷ Hà Đương Đại (Mã CGL-JC-02) gây ấn tượng mạnh với họa tiết Khung Triện Kỷ Hà, Cửa Sổ Triện Hoa Bốn Cánh, Hoa Hồng Pháp Leo, Vân Kẻ Đan Chéo Tweed và Cận Cảnh Đường Chần Đính Nút Tròn Thủ Công.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Trọn Bộ 5 Món Lụa Tencel Gấm Jacquard Kỷ Hà & Hoa Hồng Pháp (Giường 1,6m×2,0m & 1,8m×2,0m)',
        marketPrice: '1.950.000đ – 2.250.000đ / bộ',
        storePrice: '1.250.000đ / bộ',
        note: 'Đủ 10 phối màu Châu Âu: Vàng Đồng, Xám Ghi Bạc, Tím Khói, Hồng Đất, Ghi Sương Mù, Hồng Phấn, Tím Vân Đan, Xanh Bạc, Hồng Đào & Bạc Ngọc Trai',
      },
      {
        sizeOrOption: '2. Trọn Bộ 5 Món Lụa Tencel Gấm Jacquard Kỷ Hà & Hoa Hồng Pháp (Giường Đại 2,0m×2,2m)',
        marketPrice: '2.350.000đ – 2.550.000đ / bộ',
        storePrice: '1.450.000đ / bộ',
        note: 'Trọn bộ 5 món gồm chăn hè thu chần bông đính nút tròn 2m×2m3, ga lụa Tencel, 2 vỏ gối nằm 48×74cm & 1 vỏ gối tựa/ôm',
      },
      {
        sizeOrOption: '3. Combo Quà Tặng Tân Gia / Phòng Cưới (Mua 02 Bộ Hoặc Mua Kèm Đệm Tại Tuyến Hoa)',
        marketPrice: '3.900.000đ / 2 bộ',
        storePrice: '2.350.000đ / 2 bộ (Giảm trực tiếp 150.000đ)',
        note: 'Đóng túi quà biếu lịch sự, hỗ trợ bo chun theo kích thước đệm riêng và giao hàng tận nơi miễn phí',
      },
    ],
    numericPrice: 1250000,
    unitLabel: 'bộ 5 món Lụa Tencel Gấm Jacquard Kỷ Hà & Hoa Hồng Pháp',
    standardDimensions: 'Đủ cỡ giường 1,6m×2,0m · 1,8m×2,0m · 2,0m×2,2m (Chăn hè chần bông 2,0m×2,3m)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/IMG_9519_10ba7414.webp',
    secondaryImages: [
      '/assets/aistudio/IMG_9518_82ee7004.webp',
      '/assets/aistudio/IMG_9520_488e4b4f.webp',
      '/assets/aistudio/IMG_9521_f115ec3c.webp',
      '/assets/aistudio/IMG_9522_555ae32e.webp',
      '/assets/aistudio/IMG_9523_0b91cbf2.webp',
      '/assets/aistudio/IMG_9524_c2fbf7fd.webp',
      '/assets/aistudio/IMG_9525_f9557694.webp',
      '/assets/aistudio/IMG_9526_e4f36670.webp',
      '/assets/aistudio/IMG_9527_2e29d7ac.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/IMG_9519_10ba7414.webp': {
        badge: 'Mẫu 01/10 · Vàng Đồng Champagne (Champagne Gold) – Dệt Gấm Khung Triện Kỷ Hà',
        caption: 'Họa tiết khung triện kỷ hà (Geometric Fretwork) dệt nổi trên nền lụa Tencel màu vàng đồng Champagne quyền quý, tôn lên vẻ đẹp vương giả cho phòng ngủ Master (1.250.000đ/bộ)',
      },
      '/assets/aistudio/IMG_9518_82ee7004.webp': {
        badge: 'Mẫu 02/10 · Xám Ghi Ánh Bạc (Silver Slate) – Dệt Gấm Cửa Sổ Triện & Hoa Bốn Cánh',
        caption: 'Sự giao thoa hoàn hảo giữa sắc xám ghi ánh bạc lịch lãm và hoa văn cửa sổ triện lồng hoa bốn cánh Monogram tinh xảo',
      },
      '/assets/aistudio/IMG_9520_488e4b4f.webp': {
        badge: 'Mẫu 03/10 · Tím Khói Lavender (Lavender Mist) – Dệt Gấm Hoa Hồng Pháp Leo',
        caption: 'Những nhành hoa hồng Pháp leo mềm mại được dệt nổi óng ả trên nền lụa tím khói trầm ấm, dịu nhẹ với mắt nhìn',
      },
      '/assets/aistudio/IMG_9521_f115ec3c.webp': {
        badge: 'Mẫu 04/10 · Hồng Đất Rosegold (Dusty Rose Gold) – Dệt Gấm Hoa Lá Cổ Điển Châu Âu',
        caption: 'Gam hồng đất pha ánh vàng hồng (Rosegold) thời thượng, vừa ấm áp cho mùa thu đông vừa mát lịm lưng trong những ngày hè oi ả',
      },
      '/assets/aistudio/IMG_9522_555ae32e.webp': {
        badge: 'Mẫu 05/10 · Ghi Bạc Sương Mù (Misty Silver) – Dệt Gấm Hoa Mẫu Đơn & Lá Mềm',
        caption: 'Sắc ghi bạc sương mù thanh khiết giúp không gian phòng ngủ rộng thoáng hơn, bề mặt lụa kháng khuẩn và chống bám bụi vượt trội',
      },
      '/assets/aistudio/IMG_9523_0b91cbf2.webp': {
        badge: 'Mẫu 06/10 · Hồng Phấn Hoa Hồng (Rose Blossom Pink) – Dệt Gấm Hoa Hồng Xoáy Nổi',
        caption: 'Thiết kế dệt nổi những đóa hoa hồng xoáy cánh lớn đầy nghệ thuật trên nền hồng phấn dịu dàng, lựa chọn số 1 cho phòng tân hôn và quà tặng kỷ niệm',
      },
      '/assets/aistudio/IMG_9524_c2fbf7fd.webp': {
        badge: 'Mẫu 07/10 · Tím Pastel Vân Đan (Lilac Tweed Grid) – Dệt Gấm Vân Kẻ Đan Chéo',
        caption: 'Họa tiết vân kẻ đan chéo lấy cảm hứng từ vải Tweed cao cấp của Pháp trên nền lụa Tencel tím Pastel độc bản, trẻ trung và hiện đại',
      },
      '/assets/aistudio/IMG_9525_f9557694.webp': {
        badge: 'Mẫu 08/10 · Xanh Bạc Ánh Kim (Ice Silver Blue) – Dệt Gấm Kỷ Hà Mắt Xích Hiện Đại',
        caption: 'Phối màu xanh bạc ánh kim mát lạnh kết hợp hoa văn kỷ hà mắt xích lập thể, cực kỳ hợp với nội thất hiện đại và gia chủ yêu sự tối giản sang trọng',
      },
      '/assets/aistudio/IMG_9526_e4f36670.webp': {
        badge: 'Mẫu 09/10 · Hồng Đào Ánh Đồng (Peach Rose Gold) – Dệt Gấm Hoa Bốn Cánh Monogram',
        caption: 'Gam hồng đào ánh đồng rạng rỡ điểm xuyết họa tiết hoa bốn cánh Monogram kiểu Pháp, mang lại sinh khí ấm áp và tài lộc cho phòng ngủ',
      },
      '/assets/aistudio/IMG_9527_2e29d7ac.webp': {
        badge: 'Mẫu 10/10 · Cận Cảnh Bạc Ngọc Trai (Pearl Silver Close-up) – Đường Chần & Nút Bọc Lụa',
        caption: 'Góc chụp cận cảnh độ rủ mềm như dòng nước của Lụa Tencel Gấm Jacquard màu bạc ngọc trai cùng đường viền chăn bản rộng và nút tròn bọc lụa đính thủ công chắc chắn',
      },
    },
    highlightTag: 'Mới Lên Kệ · 10 Màu Gấm Jacquard Kỷ Hà & Hoa Hồng Pháp',
    summary:
      'Trọn bộ 10 mã màu Chăn Hè Thu Lụa Tencel Gấm Jacquard 5 Món phong cách Kỷ Hà Đương Đại, Monogram Hoa Bốn Cánh & Hoa Hồng Pháp (Mã CGL-JC-02): Chất lụa Tencel Modal 60s mát lạnh, độ bóng sang trọng cùng chăn hè thu chần bông đính nút tròn thủ công. Giá ưu đãi tại Tổng Kho Ngọc Tuyến – Tuyến Hoa chỉ 1.250.000đ/bộ (1m6 & 1m8) và 1.450.000đ/bộ (2m0×2m2).',
    visualAnnotations: [
      {
        label: '1. Họa tiết Kỷ Hà Fretwork, Hoa Bốn Cánh Monogram & Hoa Hồng Pháp tinh xảo',
        detail:
          'Được thiết kế theo xu hướng nội thất Luxury Châu Âu với các đường nét kỷ hà cân đối, vân đan chéo Tweed và hoa hồng Pháp dệt nổi có chiều sâu, nâng tầm thẩm mỹ cho mọi chiếc giường bọc da hay giường gỗ tự nhiên.',
      },
      {
        label: '2. Cận cảnh chất lụa rủ mềm, thoáng khí & Đường may viền bản rộng kèm cúc bọc lụa',
        detail:
          'Ảnh chụp cận cảnh (IMG_9527) cho thấy rõ kết cấu sợi lụa Tencel mịn màng không một gợn chỉ thừa, xung quanh mép chăn được may khung viền bản rộng kết hợp các nút tròn bọc lụa giữ phom chăn luôn phẳng đẹp.',
      },
      {
        label: '3. Giá gốc trực tiếp tại Tổng Kho Ngọc Tuyến – Tuyến Hoa (Tiết kiệm tới 40%)',
        detail:
          'So với mức giá 1.950.000đ – 2.550.000đ tại các trung tâm thương mại, quý khách mua trực tiếp tại Showroom Ngọc Tuyến – Tuyến Hoa chỉ với 1.250.000đ/bộ (cỡ 1m6/1m8) và 1.450.000đ/bộ (cỡ 2m2).',
      },
    ],
    specs: [
      { label: 'Mã bộ sưu tập', value: 'CGL-JC-02 (BST 10 Màu Lụa Tencel Gấm Jacquard Kỷ Hà & Hoa Hồng Pháp)' },
      { label: 'Chất liệu & Độ bền', value: '100% Lụa Tencel Modal dệt Gấm Jacquard · Không xù lông, không phai màu, giặt máy êm ái' },
      { label: 'Quy cách bộ 5 món', value: '01 Chăn hè chần đính nút 2m×2m3 + 01 Ga lụa + 02 Vỏ gối nằm 48×74cm + 01 Vỏ gối tựa/ôm' },
      { label: 'Đơn giá niêm yết', value: '1.250.000đ / bộ (1m6×2m & 1m8×2m) | 1.450.000đ / bộ (Cỡ đại 2m0×2m2)' },
      { label: 'Tư vấn & Giao hàng', value: 'Giao hàng toàn quốc · Miễn phí ship Ứng Hòa – Hà Nội (Zalo: 0344.727.528)' },
    ],
    articleParagraphs: [
      'Dành riêng cho những gia chủ yêu thích vẻ đẹp sang trọng mang hơi thở kiến trúc Pháp và Châu Âu đương đại, Bộ Sưu Tập Chăn Hè Thu Lụa Tencel Gấm Jacquard 5 Món (Mã CGL-JC-02) mang đến 10 phiên bản họa tiết độc đáo: từ Khung Triện Kỷ Hà Vàng Đồng Champagne, Cửa Sổ Triện Xám Ghi Ánh Bạc, Hoa Bốn Cánh Monogram Hồng Đào cho đến Vân Kẻ Tweed Tím Pastel và Hoa Hồng Pháp Leo.',
      'Mỗi bộ sản phẩm đều được hoàn thiện tỉ mỉ với chăn hè thu chần bông tơ siêu nhẹ đính nút tròn bọc lụa thủ công, đôi vỏ gối nằm viền khung bản rộng êm ái và ga trải giường Tencel mát lịm lưng. Sản phẩm hiện có sẵn đầy đủ các kích thước 1m6×2m, 1m8×2m và 2m0×2m2 tại Showroom Ngọc Tuyến – Tuyến Hoa với mức giá ưu đãi tận gốc.'
    ],
    facebookPostCopy:
      '⚜️✨ [BST HOÀNG GIA CHÂU ÂU] 10 MẪU CHĂN HÈ THU LỤA TENCEL GẤM JACQUARD 5 MÓN HỌA TIẾT KỶ HÀ · MONOGRAM & HOA HỒNG PHÁP! 🛌👑\n' +
      '--------------------------------------------\n' +
      '💎 Đẳng cấp từ chất liệu đến từng đường kim mũi chỉ! Tiếp nối cơn sốt Lụa Tencel Gấm Jacquard, Showroom Ngọc Tuyến – Tuyến Hoa lên sóng trọn bộ 10 mã màu Kỷ Hà & Hoa Hồng Pháp sang trọng bậc nhất:\n\n' +
      '🌟 ĐIỂM DANH 10 PHỐI MÀU ĐẲNG CẤP (Mã CGL-JC-02):\n' +
      '   1️⃣ Vàng Đồng Champagne – Dệt Gấm Khung Triện Kỷ Hà vương giả\n' +
      '   2️⃣ Xám Ghi Ánh Bạc – Dệt Gấm Cửa Sổ Triện & Hoa Bốn Cánh\n' +
      '   3️⃣ Tím Khói Lavender – Dệt Gấm Hoa Hồng Pháp Leo lãng mạn\n' +
      '   4️⃣ Hồng Đất Rosegold – Dệt Gấm Hoa Lá Cổ Điển Châu Âu\n' +
      '   5️⃣ Ghi Bạc Sương Mù – Dệt Gấm Hoa Mẫu Đơn thanh lịch\n' +
      '   6️⃣ Hồng Phấn Hoa Hồng – Dệt Gấm Hoa Hồng Xoáy Nổi ngọt ngào\n' +
      '   7️⃣ Tím Pastel Vân Đan – Dệt Gấm Vân Kẻ Tweed thời thượng\n' +
      '   8️⃣ Xanh Bạc Ánh Kim – Dệt Gấm Kỷ Hà Mắt Xích hiện đại\n' +
      '   9️⃣ Hồng Đào Ánh Đồng – Dệt Gấm Hoa Bốn Cánh Monogram\n' +
      '   🔟 Bạc Ngọc Trai (Cận cảnh đường chần khung viền & nút tròn bọc lụa thủ công)\n\n' +
      '💰 GIÁ ƯU ĐÃI TẠI TỔNG KHO NGỌC TUYẾN – TUYẾN HOA:\n' +
      '   👉 Cỡ 1m6×2m & 1m8×2m: Chỉ 1.250.000đ / bộ 5 món (Giá TT: 1.950.000đ)\n' +
      '   👉 Cỡ đại 2m0×2m2: Chỉ 1.450.000đ / bộ 5 món (Giá TT: 2.350.000đ)\n' +
      '   🎁 Mua 02 bộ chỉ còn 2.350.000đ – Tặng túi quà biếu & Miễn phí giao tận giường!\n' +
      '--------------------------------------------\n' +
      '🌐 Ngắm trọn bộ ảnh sắc nét tại: https://tuyenhoa-weld.vercel.app\n' +
      '📞 Gọi/Zalo đặt hàng: 0344.727.528 – 0989.655.388 (Showroom Ngọc Tuyến – Tuyến Hoa, Chợ Cháy, Ứng Hòa, Hà Nội)',
  },
  // ===========================================================================
  // 00-ELAN-MATTRESS-COLLECTION-2026. BỘ SƯU TẬP 19 ẢNH ĐỆM CHÍNH HÃNG ELAN (SINCE 1990) VỪA TẢI LÊN (MÃ DEL-NT-01 & DEL-NT-02)
  // ===========================================================================
  {
    id: 'dem-lo-xo-tui-elan-vip-iii-elannova-vimatt-1-mat-chinh-hang-delnt01',
    code: 'DEL-NT-01',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung Cao Cấp',
    title: 'Bảng Giá Đệm Lò Xo Túi Độc Lập ELAN VIP III Pillow Top · ELANNOVA · Lò Xo Túi Cuộn VIMATT 1 Mặt & Lò Xo Liên Kết Chính Hãng ELAN (Since 1990) – Ngọc Tuyến · Tuyến Hoa',
    shortTitle: 'Đệm Lò Xo Túi ELAN VIP III · ELANNOVA & Lò Xo Túi Cuộn VIMATT 1 Mặt (12 Ảnh Thực Tế)',
    priceDisplay: '2.450.000đ – 7.850.000đ',
    marketPriceRange: 'Giá niêm yết hãng ELAN: 3.500.000đ – 11.200.000đ',
    marketPriceNote: 'Đại lý cấp 1 Chăn Ga Gối Đệm ELAN Chính Hãng (Since 1990 – "Hân hoan chào ngày mới") Ngọc Tuyến – Tuyến Hoa niêm yết bảng giá ưu đãi chiết khấu 30% trực tiếp tại kho cho 04 dòng Đệm Lò Xo chủ lực vừa cập nhật: ELAN VIP III Pillow Top, Lò Xo Túi ELANNOVA, Lò Xo Túi Cuộn VIMATT 1 Mặt và Lò Xo Liên Kết ELANNOVA.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Đệm Lò Xo Túi Độc Lập ELAN VIP III Pillow Top (Dày 28–30cm · Thành Nhung Đen Thêu Vàng Hoàng Gia): Cỡ 1m6×2m / 1m8×2m / 2m0×2m2',
        marketPrice: '7.500.000đ – 11.200.000đ',
        storePrice: '5.250.000đ / 5.950.000đ / 7.850.000đ',
        note: 'Phiên bản Tổng Thống VIP III: Lò xo túi độc lập phân 5 vùng + Lớp Pillow Top Foam tỷ trọng cao chần múi sâu chuẩn khách sạn 5 sao, BH 10 năm',
      },
      {
        sizeOrOption: '2. Đệm Lò Xo Túi Độc Lập ELANNOVA Chính Hãng (Dày 25cm · Vải Gấm Dệt Kim Đan Mạch): Cỡ 1m5×1m9 / 1m6×2m / 1m8×2m / 2m0×2m2',
        marketPrice: '5.650.000đ – 8.350.000đ',
        storePrice: '3.950.000đ / 4.250.000đ / 4.750.000đ / 5.850.000đ',
        note: 'Hệ thống 800+ cuộn lò xo túi độc lập bọc vải không dệt triệt tiêu 100% rung động khi người nằm cạnh trở mình, BH 8 năm',
      },
      {
        sizeOrOption: '3. Đệm Lò Xo Túi Cuộn VIMATT 1 Mặt – ELAN (Dày 22–24cm · Thành Xám Than Chần Ô Vuông): Cỡ 1m2×1m9 / 1m6×2m / 1m8×2m / 2m0×2m2',
        marketPrice: '4.800.000đ – 7.100.000đ',
        storePrice: '3.350.000đ / 3.850.000đ / 4.250.000đ / 4.950.000đ',
        note: 'Thiết kế 1 mặt (Single-top) tích hợp lớp mút đàn hồi êm ái phía trên khung lò xo túi cuộn, không cần lật mặt đệm định kỳ, BH 8 năm',
      },
      {
        sizeOrOption: '4. Đệm Lò Xo Liên Kết ELANNOVA Bền Bỉ (Dày 23cm · Thép Cacbon Tôi Cao Tần): Cỡ 1m2×1m9 / 1m5×1m9 / 1m6×2m / 1m8×2m / 2m0×2m2',
        marketPrice: '3.500.000đ – 5.650.000đ',
        storePrice: '2.450.000đ / 2.750.000đ / 2.950.000đ / 3.250.000đ / 3.950.000đ',
        note: 'Khung lò xo cối Bonnell liên kết chịu lực cực cao, thoáng khí tối đa, phù hợp người thích nằm phẳng chắc chắn và nhà nghỉ, khách sạn, BH 7 năm',
      },
    ],
    numericPrice: 3350000,
    unitLabel: 'tấm (Đủ kích thước 1m2 · 1m5 · 1m6 · 1m8 · 2m2)',
    standardDimensions: '1m2×1m9 · 1m5×1m9 · 1m6×2m0 · 1m8×2m0 · 2m0×2m2 (Nhận đặt kích thước lẻ theo lòng giường)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/DEL_NT_01_dem_lo_xo_elan_vip_elannova_vimatt_hd.webp',
    secondaryImages: [
      '/assets/aistudio/IMG_9328_elan_vip_iii_phong_ngu_hd.webp',
      '/assets/aistudio/IMG_9333_35b91f1d.webp',
      '/assets/aistudio/IMG_9336_3e3faa81.webp',
      '/assets/aistudio/IMG_9337_a3577cac.webp',
      '/assets/aistudio/IMG_9335_fcb5d1ee.webp',
      '/assets/aistudio/IMG_9349_7a180d24.webp',
      '/assets/aistudio/IMG_9348_d3687c83.webp',
      '/assets/aistudio/IMG_9350_64fc72cc.webp',
      '/assets/aistudio/IMG_9344_849c9829.webp',
      '/assets/aistudio/IMG_9345_afaa35f8.webp',
      '/assets/aistudio/IMG_9330_elannova_lien_ket_phong_ngu_hd.webp',
      '/assets/aistudio/IMG_9339_ec72708c.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/DEL_NT_01_dem_lo_xo_elan_vip_elannova_vimatt_hd.webp': {
        badge: 'Poster Bảng Giá Đệm Lò Xo ELAN (DEL-NT-01)',
        caption: 'Bảng giá tổng hợp 04 dòng Đệm Lò Xo Chính Hãng ELAN (Since 1990): ELAN VIP III Pillow Top (5,25Tr–7,85Tr), Lò Xo Túi Độc Lập ELANNOVA (3,95Tr–5,85Tr), Lò Xo Túi Cuộn VIMATT 1 Mặt (3,35Tr–4,95Tr) và Lò Xo Liên Kết ELANNOVA (2,45Tr–3,95Tr)',
      },
      '/assets/aistudio/IMG_9328_elan_vip_iii_phong_ngu_hd.webp': {
        badge: 'Ảnh 01 · Phối Cảnh Phòng Ngủ Master Đệm Lò Xo ELAN VIP III (5,25Tr–7,85Tr)',
        caption: 'Tuyệt phẩm Đệm Lò Xo Túi Độc Lập ELAN VIP III dày 30cm đặt trong không gian phòng ngủ Luxury với vách đầu giường bọc da trắng chần quả trám và hệ đèn thả pha lê ấm cúng',
      },
      '/assets/aistudio/IMG_9333_35b91f1d.webp': {
        badge: 'Ảnh 02 · Kết Cấu Nguyên Khối Đệm Lò Xo ELAN VIP III Pillow Top 30cm',
        caption: 'Góc chụp tổng thể Đệm Lò Xo ELAN VIP III dày 28–30cm: Thiết kế Pillow Top 2 tầng sang trọng với thành đệm bọc nhung đen thêu logo vàng hoàng gia và mặt gấm xám bạc chần múi sâu',
      },
      '/assets/aistudio/IMG_9336_3e3faa81.webp': {
        badge: 'Ảnh 03 · Cận Cảnh Vải Gấm Đan Mạch & Viền Kép ELAN VIP III',
        caption: 'Zoom cận cảnh bề mặt vải gấm dệt kim nhập khẩu hoa văn lập thể kháng khuẩn và đường may viền chỉ đôi sắc sảo trên dòng Đệm Lò Xo ELAN VIP III',
      },
      '/assets/aistudio/IMG_9337_a3577cac.webp': {
        badge: 'Ảnh 04 · Đệm Lò Xo Túi Độc Lập ELANNOVA (3,95Tr–5,85Tr)',
        caption: 'Đệm Lò Xo Túi Độc Lập ELANNOVA dày 25cm đặt thực tế trên giường bọc nỉ xám hiện đại – Các cuộn lò xo hoạt động độc lập giúp người nằm cạnh xoay trở không gây tiếng động',
      },
      '/assets/aistudio/IMG_9335_fcb5d1ee.webp': {
        badge: 'Ảnh 05 · Chi Tiết Mặt Vải & Tem Thêu Đệm Lò Xo Túi ELANNOVA',
        caption: 'Đặc tả cấu trúc hoa văn vải gấm chần bông thoát ẩm và tem thêu chính hãng "CHĂN GA GỐI ĐỆM ELAN – SINCE 1990 – HÂN HOAN CHÀO NGÀY MỚI" bên thành đệm ELANNOVA',
      },
      '/assets/aistudio/IMG_9349_7a180d24.webp': {
        badge: 'Ảnh 06 · Đệm Lò Xo Túi Cuộn VIMATT 1 Mặt – ELAN (3,35Tr–4,95Tr)',
        caption: 'Phối cảnh tổng thể Đệm Lò Xo Túi Cuộn VIMATT 1 Mặt thương hiệu ELAN (Dày 22–24cm) với thiết kế Single-Top tập trung lớp mút êm ái ở mặt trên, tiện lợi không cần lật đệm',
      },
      '/assets/aistudio/IMG_9348_d3687c83.webp': {
        badge: 'Ảnh 07 · Cận Cảnh Tem Chính Hãng ELAN Trên Thành Đệm VIMATT 1 Mặt',
        caption: 'Cận cảnh thành đệm màu xám than chần ô vuông khỏe khoắn, chống bám bẩn cùng tem dệt vương miện cánh bướm ELAN Since 1990 trên dòng Lò Xo Túi Cuộn VIMATT 1 Mặt',
      },
      '/assets/aistudio/IMG_9350_64fc72cc.webp': {
        badge: 'Ảnh 08 · Góc Bo Viền Chịu Lực & Mặt Chần Kim Cương VIMATT 1 Mặt',
        caption: 'Góc nhìn từ trên xuống cho thấy đường bo viền tròn đường kính lớn ôm sát khung giường và các rãnh chần hoa văn kim cương giúp lưu thông không khí dưới lưng người nằm',
      },
      '/assets/aistudio/IMG_9344_849c9829.webp': {
        badge: 'Ảnh 09 · Bề Mặt Vải Gấm Dệt Kim Đàn Hồi VIMATT 1 Mặt',
        caption: 'Chi tiết bề mặt vải gấm dệt kim co giãn 4 chiều chần lớp mút Memory Foam dày dặn trên Đệm Lò Xo Túi Cuộn VIMATT 1 Mặt – Mát mẻ mùa hè, ấm áp mùa đông',
      },
      '/assets/aistudio/IMG_9345_afaa35f8.webp': {
        badge: 'Ảnh 10 · Cạnh Bên & Đường Viền Thành Đệm VIMATT 1 Mặt',
        caption: 'Đường tiếp giáp phẳng phiu giữa thành đệm VIMATT 1 Mặt và đầu giường bọc vải nỉ, tôn lên vẻ đẹp tối giản chuẩn căn hộ chung cư và biệt thự hiện đại',
      },
      '/assets/aistudio/IMG_9330_elannova_lien_ket_phong_ngu_hd.webp': {
        badge: 'Ảnh 11 · Phối Cảnh Phòng Ngủ Đệm Lò Xo Liên Kết ELANNOVA (2,45Tr–3,95Tr)',
        caption: 'Đệm Lò Xo Liên Kết ELANNOVA dày 23cm đặt trên giường bọc nỉ xám hiện đại – Bề mặt phẳng vững chãi, thoáng khí tối đa, rất được ưa chuộng cho gia đình và khách sạn',
      },
      '/assets/aistudio/IMG_9339_ec72708c.webp': {
        badge: 'Ảnh 12 · Cận Cảnh Mặt Gấm & Thành Chần Quả Trám Lò Xo Liên Kết ELANNOVA',
        caption: 'Zoom cận cảnh vải gấm dệt kim kẻ ô thoáng khí, đường bo viền sọc trắng và tem chính hãng ELAN Since 1990 trên dòng Đệm Lò Xo Liên Kết ELANNOVA bền bỉ trên 15 năm',
      },
    },
    highlightTag: 'ĐỆM LÒ XO ELAN CHÍNH HÃNG (SINCE 1990) · GIẢM 30% TẠI KHO',
    summary: 'Trọn bộ 12 ảnh chụp thực tế & bảng giá ưu đãi 04 dòng Đệm Lò Xo chính hãng thương hiệu ELAN (Since 1990) tại Đại lý cấp 1 Ngọc Tuyến – Tuyến Hoa: Đệm Lò Xo Túi Độc Lập ELAN VIP III Pillow Top (5,25Tr–7,85Tr), Đệm Lò Xo Túi Độc Lập ELANNOVA (3,95Tr–5,85Tr), Đệm Lò Xo Túi Cuộn VIMATT 1 Mặt (3,35Tr–4,95Tr) và Đệm Lò Xo Liên Kết ELANNOVA (2,45Tr–3,95Tr).',
    visualAnnotations: [
      {
        label: '1. Đệm Lò Xo Túi Độc Lập ELAN VIP III (Dòng Cao Cấp Nhất – Pillow Top 30cm)',
        detail: 'Trang bị lõi lò xo túi độc lập bằng thép cacbon nhập khẩu kết hợp lớp Pillow Top chần múi sâu phía trên và thành đệm bọc nhung đen thêu chỉ vàng sang trọng. Nâng đỡ trọn vẹn 5 vùng cơ thể (Đầu – Vai – Lưng – Hông – Chân), mang lại trải nghiệm êm ái như khách sạn 5 sao.',
      },
      {
        label: '2. Đệm Lò Xo Túi Độc Lập ELANNOVA (Triệt Tiêu Rung Động & Tiếng Ồn)',
        detail: 'Mỗi con lò xo được đặt trong một túi vải không dệt độc lập hoàn toàn, giúp hấp thụ chuyển động cục bộ. Khi người nằm cạnh xoay mình hoặc thức dậy ban đêm, mặt đệm bên cạnh hoàn toàn tĩnh lặng.',
      },
      {
        label: '3. Đệm Lò Xo Túi Cuộn VIMATT 1 Mặt (Thiết Kế Single-Top Hiện Đại)',
        detail: 'Ứng dụng công nghệ lò xo túi cuộn kết hợp thiết kế 1 mặt thông minh (toàn bộ lớp Foam đàn hồi cao cấp được tập trung ở mặt nằm phía trên, mặt đáy chống trượt cố định), giúp gia chủ không cần tốn sức lật mặt đệm định kỳ mà vẫn giữ độ êm tối đa.',
      },
      {
        label: '4. Đệm Lò Xo Liên Kết ELANNOVA (Khung Thép Tôi Cao Tần Bền 15 Năm)',
        detail: 'Sử dụng hệ khung lò xo cối Bonnell đan liên kết bằng thép hàm lượng cacbon cao, chịu tải trọng lớn không võng lún, cấu trúc rỗng bên trong giúp đối lưu không khí cực tốt cho khí hậu nóng ẩm miền Bắc.',
      },
    ],
    specs: [
      { label: 'Thương hiệu & Xuất xứ', value: 'ELAN Chính Hãng (Since 1990 – Công ty TNHH Chăn Ga Gối Đệm ELAN)' },
      { label: 'Các dòng sản phẩm', value: 'ELAN VIP III (30cm) · Túi ELANNOVA (25cm) · Túi VIMATT 1 Mặt (23cm) · Liên Kết ELANNOVA (23cm)' },
      { label: 'Cấu tạo lõi thép', value: 'Thép cacbon nhập khẩu chống gỉ sét, tôi nhiệt cao tần đàn hồi vĩnh cửu' },
      { label: 'Chất liệu áo đệm', value: 'Vải gấm dệt kim Jacquard kháng khuẩn, chống côn trùng & nấm mốc' },
      { label: 'Chế độ bảo hành', value: 'Bảo hành chính hãng 7 – 10 năm (1 đổi 1 nếu lõi lò xo xẹp lún)' },
      { label: 'Ưu đãi tại Ngọc Tuyến', value: 'Chiết khấu 30% giá hãng + Tặng kèm bộ ga gối + Miễn phí giao tận giường' },
    ],
    articleParagraphs: [
      'Với hơn 35 năm khẳng định vị thế trên thị trường nội thất phòng ngủ Việt Nam (Since 1990), thương hiệu Chăn Ga Gối Đệm ELAN ("Hân hoan chào ngày mới") nổi tiếng nhờ dây chuyền sản xuất lò xo thép cacbon chuẩn châu Âu và bề mặt vải gấm dệt kim kháng khuẩn bền đẹp theo năm tháng.',
      'Tại Đại lý cấp 1 Ngọc Tuyến – Tuyến Hoa, toàn bộ 12 hình ảnh thực tế của 04 dòng đệm lò xo chủ lực (ELAN VIP III Pillow Top, Lò Xo Túi Độc Lập ELANNOVA, Lò Xo Túi Cuộn VIMATT 1 Mặt và Lò Xo Liên Kết ELANNOVA) đều được trưng bày sẵn tại showroom để quý khách trực tiếp nằm thử, cảm nhận độ êm và độ nâng đỡ cột sống trước khi chọn mua.',
      'Nhờ nhập trực tiếp số lượng lớn từ nhà máy ELAN không qua trung gian, cửa hàng Ngọc Tuyến cam kết mức giá chiết khấu sâu tới 30% so với giá niêm yết hãng, tặng kèm bộ ga gối cao cấp và hỗ trợ vận chuyển, lắp đặt miễn phí tận giường cho mọi gia đình.',
    ],
    facebookPostCopy: `👑🛏️ BẢNG GIÁ ĐỆM LÒ XO CHÍNH HÃNG ELAN (SINCE 1990): ELAN VIP III · ELANNOVA & VIMATT 1 MẶT (MÃ: DEL-NT-01) 🛏️👑
✨ Tổng kho Chăn Ga Gối Đệm Ngọc Tuyến – Tuyến Hoa cập nhật trọn bộ 12 ảnh chụp thực tế & bảng giá chiết khấu 30% các dòng Đệm Lò Xo cao cấp nhất của thương hiệu ELAN!

📌 GHI CHÚ CHI TIẾT & BẢNG GIÁ ƯU ĐÃI TẠI KHO NGỌC TUYẾN:
1️⃣ Đệm Lò Xo Túi Độc Lập ELAN VIP III (Pillow Top dày 28–30cm · Thành nhung đen thêu vàng hoàng gia):
   👉 Cỡ 1m6×2m: 5.250.000đ | Cỡ 1m8×2m: 5.950.000đ | Cỡ 2m0×2m2: 7.850.000đ
   ✔️ Lớp Pillow Top chần múi sâu siêu êm chuẩn khách sạn 5 sao – Bảo hành 10 năm.
2️⃣ Đệm Lò Xo Túi Độc Lập ELANNOVA (Dày 25cm · Chống rung động tuyệt đối):
   👉 Cỡ 1m5×1m9: 3.950.000đ | Cỡ 1m6×2m: 4.250.000đ | Cỡ 1m8×2m: 4.750.000đ | Cỡ 2m0×2m2: 5.850.000đ
   ✔️ Các túi lò xo độc lập giúp người nằm cạnh trở mình êm ru không tiếng động – Bảo hành 8 năm.
3️⃣ Đệm Lò Xo Túi Cuộn VIMATT 1 Mặt – ELAN (Dày 22–24cm · Thành xám than hiện đại):
   👉 Cỡ 1m2×1m9: 3.350.000đ | Cỡ 1m6×2m: 3.850.000đ | Cỡ 1m8×2m: 4.250.000đ | Cỡ 2m0×2m2: 4.950.000đ
   ✔️ Thiết kế 1 mặt tiện lợi tích hợp lớp Foam dày phía trên, không cần lật đệm – Bảo hành 8 năm.
4️⃣ Đệm Lò Xo Liên Kết ELANNOVA (Dày 23cm · Khung thép tôi cao tần bền 15 năm):
   👉 Cỡ 1m2×1m9: 2.450.000đ | Cỡ 1m6×2m: 2.950.000đ | Cỡ 1m8×2m: 3.250.000đ | Cỡ 2m0×2m2: 3.950.000đ

🎁 CAM KẾT & QUÀ TẶNG ĐẶC BIỆT:
✔️ Cam kết chính hãng ELAN 100% nguyên tem mác, phiếu bảo hành nhà máy.
✔️ Tặng ngay 01 Bộ Ga Gối cùng kích thước + Miễn phí giao hàng tận giường!
📞 ĐT / Zalo đặt hàng: 0989.655.388 – 0344.727.528`,
  },
  {
    id: 'dem-nano-foam-massage-bong-ep-gap-2-vo-chan-see01-see05-elan-delnt02',
    code: 'DEL-NT-02',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung Cao Cấp',
    title: 'Bảng Giá Đệm Nano Foam Massage Đa Điểm & Đệm Bông Ép Gấp 2 Vỏ Chần SEE01 · SEE05 · Gấp 3 Vỏ Gấm Chính Hãng ELAN (Since 1990) – Ngọc Tuyến · Tuyến Hoa',
    shortTitle: 'Đệm Nano Foam Massage & Đệm Bông Ép Vỏ Chần SEE01 · SEE05 – ELAN (7 Ảnh Thực Tế)',
    priceDisplay: '1.450.000đ – 3.950.000đ',
    marketPriceRange: 'Giá niêm yết hãng ELAN: 2.100.000đ – 5.650.000đ',
    marketPriceNote: 'Tổng hợp 07 ảnh chụp thực tế & bảng giá kho cho các dòng Đệm Phẳng Chống Đau Lưng thương hiệu ELAN (Since 1990): Đệm Nano Foam Massage Nguyên Tấm, Đệm Bông Ép Gấp 2 SEE Vỏ Chần (Mã SEE01 & SEE05) và Đệm Bông Ép Gấp 3 Vỏ Gấm Jacquard.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Đệm Nano Foam Massage ELAN Nguyên Tấm (Dày 15cm / 18cm / 20cm · Lõi Foam Massage Huyệt Đạo): Cỡ 1m6×2m / 1m8×2m / 2m0×2m2',
        marketPrice: '3.850.000đ – 5.650.000đ',
        storePrice: '2.650.000đ / 3.150.000đ / 3.950.000đ',
        note: 'Cấu trúc núm gai massage đa điểm kích thích tuần hoàn máu, nâng đỡ đường cong sinh lý cột sống, cực kỳ êm ái và thoáng khí, BH 7 năm',
      },
      {
        sizeOrOption: '2. Đệm Bông Ép Gấp 2 SEE Vỏ Chần Mã SEE05 (Dày 12cm / 15cm / 18cm · Vỏ Gấm Xám Chần Bông Bo Viền Gân): Cỡ 1m6×2m / 1m8×2m / 2m0×2m2',
        marketPrice: '2.800.000đ – 4.100.000đ',
        storePrice: '1.950.000đ / 2.350.000đ / 2.850.000đ',
        note: 'Kết hợp hoàn hảo giữa lõi bông ép nhiệt cứng phẳng bảo vệ cột sống và lớp vỏ gấm chần bông múi nổi êm ái trên bề mặt, BH 5 năm',
      },
      {
        sizeOrOption: '3. Đệm Bông Ép Gấp 2 SEE Vỏ Chần Mã SEE01 (Dày 12cm / 15cm / 18cm · Vải Dệt Chìm Chữ SEE & Thành Thổ Cẩm): Cỡ 1m6×2m / 1m8×2m / 2m0×2m2',
        marketPrice: '2.800.000đ – 4.100.000đ',
        storePrice: '1.950.000đ / 2.350.000đ / 2.850.000đ',
        note: 'Thiết kế gấp 2 tấm bản lớn hạn chế tối đa khe ghép ở lưng, thành đệm dệt thổ cẩm bo viền bạc sang trọng, BH 5 năm',
      },
      {
        sizeOrOption: '4. Đệm Bông Ép Gấp 3 Vỏ Gấm ELAN (Dày 9cm / 14cm / 18cm · Màu Be Nâu & Xám Ghi): Cỡ 1m2×1m9 / 1m5×1m9 / 1m6×2m / 1m8×2m / 2m0×2m2',
        marketPrice: '2.100.000đ – 3.400.000đ',
        storePrice: '1.450.000đ / 1.650.000đ / 1.750.000đ / 1.950.000đ / 2.350.000đ',
        note: '100% bông Polyester tinh khiết ép nhiệt kháng khuẩn, gấp 3 gọn nhẹ dễ di chuyển và tháo vỏ giặt vệ sinh, BH 5 năm',
      },
    ],
    numericPrice: 1950000,
    unitLabel: 'tấm (Đủ kích thước 1m2 · 1m5 · 1m6 · 1m8 · 2m2)',
    standardDimensions: '1m2×1m9 · 1m5×1m9 · 1m6×2m0 · 1m8×2m0 · 2m0×2m2 (Độ dày 9cm · 12cm · 15cm · 18cm · 20cm)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/DEL_NT_02_dem_nano_foam_bong_ep_see_elan_hd.webp',
    secondaryImages: [
      '/assets/aistudio/IMG_9342_eab5c578.webp',
      '/assets/aistudio/IMG_9343_da454610.webp',
      '/assets/aistudio/IMG_9332_4bdf62c8.webp',
      '/assets/aistudio/IMG_9334_67a1ff08.webp',
      '/assets/aistudio/IMG_9346_3d36961c.webp',
      '/assets/aistudio/IMG_9338_7164f523.webp',
      '/assets/aistudio/IMG_9340_8a6dfc8b.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/DEL_NT_02_dem_nano_foam_bong_ep_see_elan_hd.webp': {
        badge: 'Poster Bảng Giá Nano Foam & Bông Ép ELAN (DEL-NT-02)',
        caption: 'Bảng giá niêm yết tại kho Ngọc Tuyến cho 03 dòng đệm phẳng chống đau lưng chính hãng ELAN: Đệm Nano Foam Massage (2,65Tr–3,95Tr), Đệm Bông Ép Gấp 2 Vỏ Chần SEE01 / SEE05 (1,95Tr–2,85Tr) và Đệm Bông Ép Gấp 3 Vỏ Gấm ELAN (1,45Tr–2,35Tr)',
      },
      '/assets/aistudio/IMG_9342_eab5c578.webp': {
        badge: 'Ảnh 01 · Đệm Nano Foam Massage ELAN Nguyên Tấm (2,65Tr–3,95Tr)',
        caption: 'Đệm Nano Foam Massage ELAN nguyên tấm với lõi PU Foam tỷ trọng cao tích hợp hàng ngàn núm massage giải tỏa áp lực vai gáy và thắt lưng',
      },
      '/assets/aistudio/IMG_9343_da454610.webp': {
        badge: 'Ảnh 02 · Thực Tế Bàn Giao Đệm Nano Foam Massage Trên Giường Da Kem',
        caption: 'Hình ảnh thực tế lắp đặt Đệm Nano Foam Massage ELAN vừa khít lòng giường bọc da kem tân cổ điển của khách hàng – Phẳng phiu, sang trọng và nâng đỡ êm ái',
      },
      '/assets/aistudio/IMG_9332_4bdf62c8.webp': {
        badge: 'Ảnh 03 · Đệm Bông Ép Gấp 2 SEE Vỏ Chần Mã SEE05 (1,95Tr–2,85Tr)',
        caption: 'Đệm Bông Ép Gấp 2 SEE Vỏ Chần Mã SEE05 (ELAN Since 1990): Thiết kế gấp 2 tấm phẳng phiu, bề mặt chần bông múi nổi có bo viền gân chịu lực như đệm lò xo cao cấp',
      },
      '/assets/aistudio/IMG_9334_67a1ff08.webp': {
        badge: 'Ảnh 04 · Đệm Bông Ép Gấp 2 SEE Vỏ Chần Mã SEE01 (Dệt Chìm Chữ SEE)',
        caption: 'Phiên bản Đệm Bông Ép Gấp 2 SEE Vỏ Chần Mã SEE01 với họa tiết dệt chìm chữ SEE tinh xảo trên nền vải gấm xám bạc kháng khuẩn',
      },
      '/assets/aistudio/IMG_9346_3d36961c.webp': {
        badge: 'Ảnh 05 · Cận Cảnh Thành Đệm Dệt Thổ Cẩm & Viền Bạc Cao Cấp',
        caption: 'Zoom cận cảnh khi gấp đôi đệm SEE: Thành đệm phối vải dệt hoa văn thổ cẩm sang trọng, đường bo viền bạc dày dặn giúp góc cạnh đệm không bao giờ bị xẹp méo',
      },
      '/assets/aistudio/IMG_9338_7164f523.webp': {
        badge: 'Ảnh 06 · Đệm Bông Ép Gấp 3 Vỏ Gấm ELAN Màu Be Nâu (1,45Tr–2,35Tr)',
        caption: 'Đệm Bông Ép Gấp 3 Vỏ Gấm ELAN tông màu Be Nâu ấm áp – Lõi bông ép nhiệt phẳng cứng truyền thống rất tốt cho người cao tuổi và trẻ nhỏ đang phát triển xương',
      },
      '/assets/aistudio/IMG_9340_8a6dfc8b.webp': {
        badge: 'Ảnh 07 · Đệm Bông Ép Gấp 3 Vỏ Gấm ELAN Màu Xám Ghi',
        caption: 'Đệm Bông Ép Gấp 3 Vỏ Gấm ELAN tông màu Xám Ghi sạch sẽ, hiện đại – Tích hợp khóa kéo chạy dọc 3 tấm giúp tháo rời vỏ gấm giặt máy dễ dàng',
      },
    },
    highlightTag: 'ĐỆM NANO FOAM & BÔNG ÉP VỎ CHẦN ELAN · CHỐNG ĐAU LƯNG',
    summary: 'Bộ sưu tập 07 ảnh thực tế & bảng giá ưu đãi các dòng Đệm Nano Foam Massage và Đệm Bông Ép Vỏ Chần SEE01 · SEE05 · Gấp 3 Vỏ Gấm chính hãng ELAN (Since 1990) tại Ngọc Tuyến – Tuyến Hoa. Giải pháp nâng đỡ phẳng chuẩn y khoa cho người đau lưng, thoát vị đĩa đệm và người lớn tuổi.',
    visualAnnotations: [
      {
        label: '1. Lõi Nano Foam Massage Đa Điểm – Thư Giãn Cột Sống Suốt Đêm',
        detail: 'Đệm Nano Foam Massage ELAN sử dụng khối Foam nguyên sinh đàn hồi cao được cắt CNC tạo hình các núm gai massage lượn sóng, giúp phân tán đều áp lực tại 7 điểm tiếp xúc và giữ thông thoáng lưng suốt 4 mùa.',
      },
      {
        label: '2. Đệm Bông Ép Gấp 2 SEE Vỏ Chần (SEE01 & SEE05) – "2 Trong 1"',
        detail: 'Khắc phục nhược điểm quá cứng của đệm bông ép thường, dòng SEE Vỏ Chần của ELAN có phần lõi bông ép nhiệt cứng phẳng nâng đỡ xương sống nhưng được bọc lớp áo gấm chần bông dày có bo viền gân xung quanh, tạo cảm giác êm dịu ngay khi đặt lưng xuống.',
      },
      {
        label: '3. Đệm Bông Ép Gấp 3 Vỏ Gấm Jacquard Truyền Thống Bền Bỉ',
        detail: 'Sử dụng 100% sợi bông Polyester tinh khiết nhập khẩu, ép cách nhiệt công nghệ cao không dùng hóa chất keo dính, không xẹp lún, gấp 3 gọn gàng tiết kiệm diện tích phòng ngủ.',
      },
    ],
    specs: [
      { label: 'Thương hiệu & Nhà sản xuất', value: 'ELAN Chính Hãng (Since 1990) – Phân phối bởi Ngọc Tuyến · Tuyến Hoa' },
      { label: 'Các dòng sản phẩm', value: 'Nano Foam Massage Nguyên Tấm · Bông Ép Gấp 2 SEE01 / SEE05 · Bông Ép Gấp 3 Vỏ Gấm' },
      { label: 'Độ dày tiêu chuẩn', value: '9cm · 12cm · 14cm · 15cm · 18cm · 20cm' },
      { label: 'Chất liệu vỏ bọc', value: 'Vải gấm dệt kim chần bông (SEE01/SEE05) & Gấm Jacquard có khóa kéo' },
      { label: 'Chế độ bảo hành', value: 'Bảo hành chính hãng 5 – 7 năm không xẹp lún' },
      { label: 'Dịch vụ giao nhận', value: 'Miễn phí vận chuyển tận nhà · Kiểm tra tem mác chính hãng trước khi thanh toán' },
    ],
    articleParagraphs: [
      'Đối với những khách hàng yêu thích bề mặt nằm phẳng phiu để bảo vệ cột sống, phòng ngừa đau mỏi thắt lưng nhưng vẫn mong muốn sự êm ái và thẩm mỹ sang trọng như đệm khách sạn, bộ đôi Đệm Nano Foam Massage và Đệm Bông Ép Gấp 2 SEE Vỏ Chần (Mã SEE01 & SEE05) của thương hiệu ELAN (Since 1990) chính là câu trả lời hoàn hảo.',
      'Trong khi Đệm Nano Foam Massage ELAN chinh phục người nằm bằng hệ thống núm gai massage giải tỏa căng thẳng cơ bắp và độ ôm sát vừa vặn trên các mẫu giường da hiện đại, thì dòng Đệm Bông Ép Gấp 2 SEE01 / SEE05 lại ghi điểm tuyệt đối nhờ kết cấu gấp 2 bản rộng kết hợp lớp mặt chần bông múi nổi và thành đệm dệt thổ cẩm bo viền bạc.',
      'Toàn bộ các dòng Đệm Nano Foam, Bông Ép Gấp 2 SEE và Bông Ép Gấp 3 Vỏ Gấm ELAN đều đang sẵn hàng đủ mọi kích thước (1m2, 1m5, 1m6, 1m8, 2m2) tại Tổng Kho Ngọc Tuyến – Tuyến Hoa với mức giá ưu đãi chỉ từ 1.450.000đ đến 3.950.000đ.',
    ],
    facebookPostCopy: `🌿🛏️ BẢNG GIÁ ĐỆM NANO FOAM MASSAGE & ĐỆM BÔNG ÉP VỎ CHẦN SEE01 · SEE05 – CHÍNH HÃNG ELAN (MÃ: DEL-NT-02) 🛏️🌿
💎 Giải pháp vàng cho người thích nằm phẳng chống đau lưng, người cao tuổi & gia đình yêu thích vẻ đẹp hiện đại, gọn gàng!

📌 GHI CHÚ & BẢNG GIÁ ƯU ĐÃI TẠI KHO NGỌC TUYẾN – TUYẾN HOA:
1️⃣ Đệm Nano Foam Massage ELAN Nguyên Tấm (Dày 15cm / 18cm / 20cm):
   👉 Cỡ 1m6×2m: 2.650.000đ | Cỡ 1m8×2m: 3.150.000đ | Cỡ 2m0×2m2: 3.950.000đ
   ✔️ Lõi Foam núm gai massage đa điểm thư giãn huyệt đạo cột sống, nằm êm mát 4 mùa – Bảo hành 7 năm.
2️⃣ Đệm Bông Ép Gấp 2 SEE Vỏ Chần Mã SEE05 & SEE01 (Dày 12cm / 15cm / 18cm):
   👉 Cỡ 1m6×2m: 1.950.000đ | Cỡ 1m8×2m: 2.350.000đ | Cỡ 2m0×2m2: 2.850.000đ
   ✔️ Lõi bông ép nhiệt phẳng cứng kết hợp vỏ gấm chần bông múi nổi & thành thổ cẩm bo viền bạc – Bảo hành 5 năm.
3️⃣ Đệm Bông Ép Gấp 3 Vỏ Gấm ELAN (Màu Be Nâu & Xám Ghi – Dày 9cm / 14cm / 18cm):
   👉 Cỡ 1m2×1m9: 1.450.000đ | Cỡ 1m6×2m: 1.750.000đ | Cỡ 1m8×2m: 1.950.000đ | Cỡ 2m0×2m2: 2.350.000đ
   ✔️ Gấp 3 gọn nhẹ, có khóa kéo tháo vỏ giặt dễ dàng – Bảo hành 5 năm.

🚚 MIỄN PHÍ GIAO HÀNG TẬN GIƯỜNG – CAM KẾT CHÍNH HÃNG ELAN 100%!
📞 ĐT / Zalo tư vấn & đặt hàng: 0344.727.528 – 0989.655.388`,
  },

  // ===========================================================================
  // 00-WALLPAPER-NGOC-TUYEN-2026. CHUYÊN ĐỀ & BẢNG GIÁ GIẤY DÁN TƯỜNG HÀN QUỐC · TRANH LỤA 3D · DECAL VÂN GỖ & CÓT TRE ĐAN NGỌC TUYẾN (MÃ GDT-NT-01)
  // ===========================================================================
  {
    id: 'giay-dan-tuong-han-quoc-tranh-lua-3d-cot-tre-dan-ngoc-tuyen-gdtnt01',
    code: 'GDT-NT-01',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Giấy Dán Tường · Showroom',
    title: 'Bảng Giá Giấy Dán Tường Hàn Quốc · Tranh Lụa Dán Tường 3D Phong Thủy Nguyên Khổ · Decal Vân Gỗ & Cót Tre Đan Cao Cấp Thương Hiệu Ngọc Tuyến (Thi Công Trọn Gói Trong Ngày)',
    shortTitle: 'Giấy Dán Tường Hàn Quốc · Tranh Lụa 3D & Cót Tre Đan Ngọc Tuyến (Bảng Giá Trọn Gói)',
    priceDisplay: '65.000đ – 95.000đ/m² (Cả dán)',
    marketPriceRange: 'Giá thị trường: 110.000đ – 380.000đ / m²',
    marketPriceNote: 'Tổng Kho Giấy Dán Tường & Vật Liệu Trang Trí Tường Ngọc Tuyến – Tuyến Hoa niêm yết bảng giá thi công trọn gói (Đã bao gồm giấy chính hãng + Keo sữa Hàn Quốc + Keo bột chống ẩm + Công thợ kỹ thuật dán hoàn thiện và bảo hành bong tróc 5 năm). Mang hơn 2.500 mẫu Catalogue tận nhà tư vấn miễn phí.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Giấy Dán Tường Hàn Quốc Cao Cấp Phòng Khách & Phòng Ngủ (Vân Lụa, Vân Vải Đũi, Giả Xi Măng, Hoa Văn Tân Cổ Điển – Cuộn 16,5m² khổ 1,06m × 15,6m)',
        marketPrice: '110.000đ – 145.000đ / m² (1,65Tr – 2,10Tr/cuộn)',
        storePrice: '65.000đ – 95.000đ / m² (850k – 1.250k/cuộn cả dán)',
        note: 'Bề mặt phủ Vinyl dập nổi chống thấm nước, lau chùi vết bẩn dễ dàng, độ bền 8–10 năm, thi công gọn sạch trong 2–4 giờ',
      },
      {
        sizeOrOption: '2. Tranh Dán Tường Lụa 3D / 5D Phong Thủy Nguyên Khổ Không Mối Nối (Sơn Thủy Tùng Hạc · Cửu Ngư Quần Hội · Thuận Buồm Xuôi Gió · Mã Đáo Thành Công)',
        marketPrice: '280.000đ – 380.000đ / m²',
        storePrice: '180.000đ – 250.000đ / m²',
        note: 'In UV hạt nổi 3D phủ bóng kim tuyến trên nền vải lụa nguyên khổ (rộng tới 3,2m không ghép mí), chống rách, bền màu 15 năm',
      },
      {
        sizeOrOption: '3. Giấy Dán Tường Phòng Thờ Gia Tiên & Không Gian Tâm Linh (Vân Hoa Sen Vàng · Chữ Thọ Triện · Nền Gấm Đỏ Trầm · Giả Gạch Cổ)',
        marketPrice: '130.000đ – 175.000đ / m²',
        storePrice: '85.000đ – 115.000đ / m²',
        note: 'Thiết kế chuyên biệt cho vách hậu bàn thờ gia tiên, từ đường họ tộc và phòng trà đạo, mang lại sinh khí ấm cúng trang nghiêm',
      },
      {
        sizeOrOption: '4. Cót Tre Đan Tự Nhiên & Mành Cót Ép Ốp Tường – Ốp Trần (Nhà Gỗ Cổ Truyền · Từ Đường · Nhà Hàng Đồng Quê · Quán Trà Cổ Phong)',
        marketPrice: '190.000đ – 260.000đ / m²',
        storePrice: '120.000đ – 160.000đ / m²',
        note: 'Cót tre cật già đan xương cá thủ công, xử lý hun khói chống mối mọt, thi công nẹp chỉ gỗ đồng bộ cực kỳ sang trọng',
      },
      {
        sizeOrOption: '5. Giấy Dán Tường Nhật Bản & Vải Dán Tường Sợi Thủy Tinh Cao Cấp (Kháng Khuẩn · Chống Trầy Xước · Tiêu Âm Khách Sạn 5 Sao)',
        marketPrice: '195.000đ – 280.000đ / m²',
        storePrice: '135.000đ – 185.000đ / m²',
        note: 'Cốt sợi vải dày gấp 3 lần giấy thông thường, chịu va đập mạnh, kháng ẩm tuyệt đối cho biệt thự và phòng ngủ Master',
      },
      {
        sizeOrOption: '6. Decal Dán Tường Sẵn Keo Vân Gỗ · Vân Đá & Xốp Dán Tường 3D Chống Ẩm (Giải Pháp Cho Tường Cũ Bong Tróc, Ẩm Thấp)',
        marketPrice: '55.000đ – 85.000đ / m²',
        storePrice: '35.000đ – 55.000đ / m²',
        note: 'Tích hợp sẵn keo siêu dính mặt sau hoặc thi công lót chống ẩm chuyên dụng, che phủ hoàn hảo tường vôi ve cũ lâu năm',
      },
    ],
    numericPrice: 65000,
    unitLabel: 'm² (Trọn gói cả giấy + keo Hàn Quốc + công thợ)',
    standardDimensions: 'Cuộn Hàn Quốc chuẩn: Rộng 1,06m × Dài 15,6m (16,53m²/cuộn) · Tranh lụa 3D in theo kích thước bức tường thực tế',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/GDT_NT_01_giay_dan_tuong_ngoc_tuyen_bang_gia_hd.webp',
    secondaryImages: [
      '/assets/aistudio/GDT_NT_phong_khach_han_quoc.webp',
      '/assets/aistudio/GDT_NT_tranh_lua_3d_son_thuy.webp',
      '/assets/aistudio/GDT_NT_phong_ngu_tan_co_dien.webp',
      '/assets/aistudio/GDT_NT_phong_tho_cot_tre.webp',
      '/assets/aistudio/GDT_NT_kho_mau_catalogue.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/GDT_NT_01_giay_dan_tuong_ngoc_tuyen_bang_gia_hd.webp': {
        badge: 'Poster Bảng Giá Niêm Yết HD (GDT-NT-01)',
        caption: 'Bảng giá tổng hợp Giấy Dán Tường Hàn Quốc (65k–95k/m² cả dán · Cuộn 16,5m²: 850k–1.250k), Tranh Lụa 3D Phong Thủy Nguyên Khổ (180k–250k/m²), Giấy Phòng Thờ Hoa Sen Vàng & Cót Tre Đan Tự Nhiên (85k–160k/m²) tại Tổng Kho Ngọc Tuyến – Tuyến Hoa',
      },
      '/assets/aistudio/GDT_NT_phong_khach_han_quoc.webp': {
        badge: 'Mẫu 01 · Giấy Dán Tường Hàn Quốc Phòng Khách (65k–95k/m²)',
        caption: 'Không gian phòng khách biệt thự thi công Giấy Dán Tường Hàn Quốc tông kem vàng vân lụa dệt nổi kết hợp khung phào chỉ gỗ óc chó – Tạo chiều sâu sang trọng, ấm áp và bắt sáng tự nhiên',
      },
      '/assets/aistudio/GDT_NT_tranh_lua_3d_son_thuy.webp': {
        badge: 'Mẫu 02 · Tranh Lụa 3D Sơn Thủy Tùng Hạc Nguyên Khổ (180k–250k/m²)',
        caption: 'Tuyệt tác Tranh Dán Tường Lụa 3D Phong Thủy "Sơn Thủy Hữu Tình – Tùng Hạc Diên Niên & Đầm Sen Hồng" in UV phủ bóng trên nền vải lụa nguyên tấm không mối nối sau sofa phòng khách',
      },
      '/assets/aistudio/GDT_NT_phong_ngu_tan_co_dien.webp': {
        badge: 'Mẫu 03 · Giấy Dán Tường Phòng Ngủ Master Tân Cổ Điển (75k–110k/m²)',
        caption: 'Giấy Dán Tường Hàn Quốc hoa văn Damask dập nổi ánh kim nhẹ nhàng cho vách đầu giường phòng ngủ Master & phòng cưới – Kháng khuẩn, không mùi, an toàn tuyệt đối cho giấc ngủ',
      },
      '/assets/aistudio/GDT_NT_phong_tho_cot_tre.webp': {
        badge: 'Mẫu 04 · Giấy Phòng Thờ Hoa Sen Vàng & Cót Tre Đan (85k–160k/m²)',
        caption: 'Phối cảnh thi công Giấy Dán Tường Phòng Thờ chạm nổi Hoa Sen Vàng ở vách hậu bàn thờ gia tiên kết hợp Cót Tre Đan xương cá tự nhiên và nẹp gỗ chữ Vạn cho không gian thờ tự tôn nghiêm',
      },
      '/assets/aistudio/GDT_NT_kho_mau_catalogue.webp': {
        badge: 'Mẫu 05 · Hơn 2.500 Mẫu Catalogue Hàn Quốc · Nhật Bản · Decal Vân Gỗ',
        caption: 'Bộ sưu tập quyển mẫu Catalogue Giấy Dán Tường Hàn Quốc, Vải dán tường Nhật Bản, Cót tre đan tự nhiên và Decal vân gỗ tại Cửa hàng Ngọc Tuyến – Hỗ trợ mang mẫu tận nhà chọn miễn phí',
      },
    },
    highlightTag: 'GIẤY DÁN TƯỜNG & TRANH LỤA 3D NGỌC TUYẾN · 65K–95K/M² CẢ DÁN',
    summary: 'Tổng kho phân phối và thi công trọn gói Giấy Dán Tường Hàn Quốc, Tranh Lụa Dán Tường 3D Phong Thủy nguyên khổ, Giấy dán tường phòng thờ Hoa Sen Vàng, Decal vân gỗ và Cót tre đan tự nhiên thương hiệu Ngọc Tuyến. Cam kết sử dụng keo sữa + keo bột Hàn Quốc chính hãng, thi công nhanh gọn trong ngày, bảo hành bong tróc 5 năm.',
    visualAnnotations: [
      {
        label: '1. Cấu Tạo Giấy Dán Tường Hàn Quốc 3 Lớp Chống Ẩm Mốc',
        detail: 'Lớp bề mặt phủ nhựa Vinyl dập nổi 3D chống thấm nước, chống bám bụi và dễ dàng lau sạch bằng khăn ẩm; lớp giữa là bột giấy nguyên sinh ép mật độ cao giữ form không co ngót; lớp đế giấy chuyên dụng thẩm thấu keo sữa Hàn Quốc giúp bám chặt vào tường sơn hoặc tường bả phẳng suốt 8–10 năm.',
      },
      {
        label: '2. Tranh Dán Tường Vải Lụa 3D / 5D Nguyên Khổ Không Mối Nối',
        detail: 'Khác biệt hoàn toàn với tranh giấy ghép nhiều mảnh dễ lộ vệt nối, Tranh Lụa 3D Ngọc Tuyến được in UV hạt nổi trực tiếp trên khổ vải lụa kim tuyến rộng tới 3,2m (dài bất kỳ), xé không rách, màu sắc Sơn Thủy – Tùng Hạc – Cửu Ngư – Hoa Mẫu Đơn sống động như tranh vẽ tay.',
      },
      {
        label: '3. Giải Pháp Tôn Nghiêm Cho Phòng Thờ Gia Tiên & Nhà Gỗ Cổ Truyền',
        detail: 'Dòng giấy dán tường chuyên dụng cho Phòng Thờ (họa tiết Hoa Sen Vàng, Chữ Thọ, Vân Gấm Đỏ Trầm) và Cót Tre Đan tự nhiên giúp biến bức tường sơn trắng đơn điệu thành không gian thờ tự trang nghiêm, ấm cúng, hợp phong thủy âm dương mà chi phí chỉ bằng 1/5 so với ốp gỗ tự nhiên.',
      },
      {
        label: '4. Quy Trình Thi Công Keo Kép Hàn Quốc & Bảo Hành 5 Năm Tại Nhà',
        detail: 'Đội thợ kỹ thuật lành nghề của Ngọc Tuyến xử lý vệ sinh bề mặt tường, pha kết hợp Keo Sữa (tăng độ bám dính mép) + Keo Bột Hàn Quốc (chống nấm mốc từ trong tường), cán phẳng tuyệt đối không bọt khí, dọn vệ sinh sạch sẽ ngay sau khi bàn giao.',
      },
    ],
    specs: [
      { label: 'Thương hiệu phân phối & thi công', value: 'Giấy Dán Tường & Nội Thất Ngọc Tuyến – Tuyến Hoa' },
      { label: 'Quy cách cuộn Hàn Quốc chuẩn', value: 'Khổ rộng 1,06m × Dài 15,6m = 16,53m² / cuộn nguyên seal' },
      { label: 'Đơn giá Giấy Hàn Quốc (Cả dán)', value: '65.000đ – 95.000đ / m² (850.000đ – 1.250.000đ / cuộn 16,5m²)' },
      { label: 'Đơn giá Tranh Lụa 3D Nguyên Khổ', value: '180.000đ – 250.000đ / m² (In theo kích thước tường thực tế)' },
      { label: 'Đơn giá Cót Tre & Giấy Phòng Thờ', value: '85.000đ – 160.000đ / m² · Decal sẵn keo: 35.000đ – 55.000đ / m²' },
      { label: 'Keo thi công & Bảo hành', value: 'Keo sữa + Keo bột Hàn Quốc chống ẩm · Bảo hành 5 năm' },
    ],
    articleParagraphs: [
      'Trong thiết kế nội thất hiện đại cũng như cải tạo nhà ở truyền thống, Giấy Dán Tường Hàn Quốc và Tranh Lụa Dán Tường 3D của thương hiệu Ngọc Tuyến đang là lựa chọn hàng đầu nhờ khả năng "lột xác" toàn bộ không gian phòng khách, phòng ngủ, phòng cưới và phòng thờ gia tiên chỉ trong vài giờ thi công mà không gây bụi bẩn hay mùi sơn độc hại.',
      'Tại Tổng Kho Ngọc Tuyến – Tuyến Hoa, khách hàng được trực tiếp lựa chọn trên 2.500 mẫu Catalogue mới nhất: từ các tông màu trơn vân vải đũi, vân lụa ánh kim nhẹ nhàng phong cách Hàn Quốc, các mẫu hoa văn Damask tân cổ điển sang trọng cho phòng ngủ Master, cho tới các bức Tranh Lụa 3D Phong Thủy nguyên khổ (Sơn Thủy Tùng Hạc, Cửu Ngư Quần Hội, Thuận Buồm Xuôi Gió) và Cót Tre Đan tự nhiên chuyên dụng cho phòng thờ, từ đường.',
      'Đặc biệt, Ngọc Tuyến niêm yết công khai đơn giá trọn gói từ 65.000đ – 95.000đ/m² (hoặc 850.000đ – 1.250.000đ/cuộn 16,5m² đã bao gồm keo sữa Hàn Quốc, keo bột chống ẩm và công thợ dán hoàn thiện). Kỹ thuật viên mang quyển mẫu tận nhà đo đạc, tư vấn phối màu theo mệnh gia chủ hoàn toàn miễn phí.',
    ],
    facebookPostCopy: `🏛️✨ TỔNG KHO GIẤY DÁN TƯỜNG HÀN QUỐC · TRANH LỤA 3D PHONG THỦY & CÓT TRE ĐAN NGỌC TUYẾN (MÃ: GDT-NT-01) ✨🏛️
💎 Thay áo mới sang trọng cho Phòng Khách – Phòng Ngủ – Phòng Cưới – Phòng Thờ chỉ trong nửa ngày, không bụi bẩn, không mùi sơn!

📌 GHI CHÚ & BẢNG GIÁ NIÊM YẾT TRỌN GÓI (CẢ GIẤY + KEO HÀN QUỐC + CÔNG THỢ DÁN):
1️⃣ Giấy Dán Tường Hàn Quốc Cao Cấp (Vân lụa, vân vải, giả xi măng, hoa văn tân cổ điển):
   👉 Giá trọn gói cả dán: 65.000đ – 95.000đ / m²
   👉 Tính theo cuộn nguyên seal 16,5m² (1,06m × 15,6m): 850.000đ – 1.250.000đ / cuộn (Dán được khoảng 13–15m² tường thực tế sau trừ hao ghép hoa)
2️⃣ Tranh Dán Tường Lụa 3D / 5D Phong Thủy Nguyên Khổ (Sơn Thủy Tùng Hạc, Cửu Ngư, Thuận Buồm, Hoa Mẫu Đơn):
   👉 Giá hoàn thiện: 180.000đ – 250.000đ / m² (In UV phủ bóng trên vải lụa nguyên khổ không mối nối, xé không rách)
3️⃣ Giấy Dán Tường Phòng Thờ Hoa Sen Vàng · Chữ Thọ & Cót Tre Đan Tự Nhiên:
   👉 Giấy phòng thờ tâm linh: 85.000đ – 115.000đ / m²
   👉 Cót tre cật già đan xương cá ốp tường – ốp trần nhà cổ, từ đường: 120.000đ – 160.000đ / m²
4️⃣ Decal Dán Tường Sẵn Keo Vân Gỗ · Vân Đá & Xốp 3D Chống Ẩm:
   👉 Giá chỉ từ: 35.000đ – 55.000đ / m² (Giải pháp tiết kiệm cho tường cũ bong tróc, ẩm mốc)

✅ CAM KẾT VÀNG TỪ THƯƠNG HIỆU NGỌC TUYẾN – TUYẾN HOA:
✔️ Sử dụng 100% Keo Sữa + Keo Bột Hàn Quốc chống nấm mốc, bo mép sắc nét.
✔️ Mang hơn 2.500 mẫu Catalogue tận nhà cho quý khách ướm thử ánh sáng thực tế miễn phí.
✔️ Bảo hành kỹ thuật bong tróc 05 năm – Độ bền thực tế 8 đến 12 năm.
📞 ĐT / Zalo khảo sát & báo giá tận nơi: 0344.727.528 – 0989.655.388`,
  },

  // ===========================================================================
  // 00-LATEST-12-BAMBOO-ARTWORKS-2026. BỘ SƯU TẬP 12 TUYỆT TÁC MÀNH TĂM TRE VỪA TẢI LÊN (ĐÃ VIẾT CHÚ THÍCH CHI TIẾT & ĐÓNG KHUNG HD MT-TC-05 & MT-TC-06)
  // ===========================================================================
  {
    id: 'manh-tam-tre-bo-3-buc-tam-lien-khung-trien-cua-so-bat-giac-long-chim-mttc05',
    code: 'MT-TC-05',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom & Công Trình',
    title: 'Bộ Sưu Tập Mành Tăm Tre Bộ 3 Bức Đối Xứng Tam Liên Khung Triện & Cửa Sổ Bát Giác Hoa Điểu (Tùng Hạc Nghênh Khách · Chim Xanh Hoa Đào · Chim Trĩ Bạch Ngọc Lan · Băng Mai Mộc Lan & Lồng Chim Quý Tộc) – Ngọc Tuyến',
    shortTitle: 'Mành Tăm Tre Bộ 3 Bức Tam Liên Khung Triện & Cửa Sổ Bát Giác Lồng Chim (6 Mẫu)',
    priceDisplay: '300.000đ – 340.000đ/m²',
    marketPriceRange: 'Giá thị trường: 450.000đ – 520.000đ / m²',
    marketPriceNote: 'Bộ sưu tập 06 mẫu Mành Tăm Tre Đại Cảnh Bộ 3 Bức Đối Xứng (Tam Liên Khung Triện) và Bộ Đôi Khung Cửa Sổ Bát Giác Lồng Chim Quý Tộc vừa cập nhật tại Xưởng Ngọc Tuyến – Tuyến Hoa: Chuyên dụng làm phông nền sau sofa phòng khách, bàn trà, vách kính lớn và vách ngăn ước lệ giữa phòng khách – phòng ăn. Đã bao gồm thanh treo gỗ, diềm che đồng bộ và con lăn dây kéo tự hãm.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Bộ Đôi 2 Bức Khung Cửa Sổ Bát Giác 3D ("Băng Mai Hoa Mộc Lan & Lồng Chim" · "Cửa Sổ Bát Giác Hoa Đào Hồng & Đàn Chim Sẻ")',
        marketPrice: '450.000đ / m²',
        storePrice: '300.000đ / m²',
        note: 'Hiệu ứng khung cửa sổ cổ điển đối xứng hai bên mở rộng chiều sâu 3D cho phòng khách & bàn trà',
      },
      {
        sizeOrOption: '2. Bộ 3 Bức Tam Liên Khung Triện Nút Thắt Cát Tường ("Chim Xanh Hoa Đào – Sơn Thủy – Trúc" & "Thanh Tùng Nghênh Khách – Song Hạc")',
        marketPrice: '480.000đ – 500.000đ / m²',
        storePrice: '320.000đ / m²',
        note: 'Bố cục 1 bức chính giữa + 2 bức đối xứng hai bên chuẩn đăng đối kiến trúc Á Đông',
      },
      {
        sizeOrOption: '3. Bộ 3 Bức Đại Cảnh Vương Giả ("Chim Trĩ Đỏ & Bạch Ngọc Lan Trên Ghềnh Đá" · Mã HĐ-05 "Khung Bán Nguyệt Hoa Đào & Lồng Chim")',
        marketPrice: '500.000đ – 520.000đ / m²',
        storePrice: '320.000đ – 340.000đ / m²',
        note: 'Chế tác chuẩn kích thước vách kính biệt thự hoặc vách ngăn phòng khách – phòng ăn, BH 5 năm',
      },
    ],
    numericPrice: 300000,
    unitLabel: '1m² Mành Tăm Tre Tam Liên Khung Triện & Cửa Sổ Bát Giác (Trọn gói phụ kiện)',
    standardDimensions: 'Đặt làm theo kích thước thực tế từng ô cửa (Bộ đôi 2 tấm hoặc Bộ 3 tấm Tam Liên đối xứng)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/MT_TC_05_tam_lien_khung_trien_long_chim_hd.webp',
    secondaryImages: [
      '/assets/aistudio/500739569_122100659330890917_1694898813546800220_n_0efe9cb1.webp',
      '/assets/aistudio/500763669_122100650714890917_5640505122017559987_n_f0196d09.webp',
      '/assets/aistudio/500740951_122100654650890917_65672671287950655_n_a36680ac.webp',
      '/assets/aistudio/500739763_122100650882890917_3729632059607191024_n_25084717.webp',
      '/assets/aistudio/500739985_122100650528890917_234871176915682253_n_d0aa2bed.webp',
      '/assets/aistudio/500761713_122100651074890917_8609774874102564285_n_e19483f4.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/MT_TC_05_tam_lien_khung_trien_long_chim_hd.webp': {
        badge: 'Ảnh 1/7 · Poster Bảng Giá HD: Bộ 3 Bức Đối Xứng Tam Liên Khung Triện & Cửa Sổ Bát Giác Hoa Điểu',
        caption: 'Thiết kế tổng hợp 06 mẫu Mành Tăm Tre Tam Liên Khung Triện & Cửa Sổ Bát Giác Lồng Chim kèm bảng giá niêm yết tại Xưởng Ngọc Tuyến – Tuyến Hoa (300.000đ – 340.000đ/m² · ĐT/Zalo: 0989.655.388 – 0344.727.528).',
      },
      '/assets/aistudio/500739569_122100659330890917_1694898813546800220_n_0efe9cb1.webp': {
        badge: 'Ảnh 2/7 · Bộ 3 Bức Tam Liên Khung Triện: "Chim Xanh Hoa Đào – Sơn Thủy Giang Nam – Trúc Quân Tử"',
        caption: 'Bố cục 3 tấm mành độc lập viền triện góc chữ Vạn kết hợp nút thắt cát tường đồng bộ: Tấm giữa là khung quạt tròn Chim Xanh đậu cành Đào Xuân, tấm trái là Sơn Thủy chim én và tấm phải là Trúc Quân Tử.',
      },
      '/assets/aistudio/500763669_122100650714890917_5640505122017559987_n_f0196d09.webp': {
        badge: 'Ảnh 3/7 · Bộ 3 Bức Đối Xứng "Thanh Tùng Nghênh Khách & Song Hạc Trường Xuân"',
        caption: 'Tấm chính giữa họa đại cảnh cây Tùng cổ thụ vươn mình trên đỉnh núi mây mù cùng đôi hạc trắng bay lượn và 4 chữ thư pháp "Thanh Tùng Nghênh Khách"; hai tấm bên là khung tròn Tùng Sơn đối xứng uy nghi.',
      },
      '/assets/aistudio/500740951_122100654650890917_65672671287950655_n_a36680ac.webp': {
        badge: 'Ảnh 4/7 · Bộ 3 Bức Đại Cảnh Công Bút "Chim Trĩ Đỏ & Hoa Bạch Ngọc Lan Trên Ghềnh Đá"',
        caption: 'Tuyệt tác hội họa công bút cung đình: Đôi chim trường thọ đậu trên mỏm đá cổ thưởng hoa Bạch Ngọc Lan và hoa Trà Hồng, chim trĩ đỏ sải cánh giữa vòng tròn trung tâm nối liền sang hai bức phụ hai bên.',
      },
      '/assets/aistudio/500739763_122100650882890917_3729632059607191024_n_25084717.webp': {
        badge: 'Ảnh 5/7 · Bộ Đôi 2 Tấm "Khung Cửa Bát Giác Băng Mai – Hoa Mộc Lan Hồng & Lồng Chim Cổ"',
        caption: 'Hai nửa khung cửa sổ bát giác chạm hoa văn băng mai (Ice-crack lattice) đặt đối xứng ở hai mép mành, vươn ra cành hoa mộc lan hồng phấn, đôi bướm xuân và chiếc lồng chim đồng cổ điển.',
      },
      '/assets/aistudio/500739985_122100650528890917_234871176915682253_n_d0aa2bed.webp': {
        badge: 'Ảnh 6/7 · Bộ Đôi 2 Tấm "Cửa Sổ Bát Giác Hoa Đào Hồng, Lồng Chim Quý Tộc & Chim Sẻ"',
        caption: 'Thiết kế 2 bức mành ghép đôi tạo ảo giác thị giác như đang mở hai ô cửa sổ bát giác gỗ lim nhìn ra vườn đào mùa xuân rực rỡ, rất hợp treo sau bàn trà hoặc bàn làm việc.',
      },
      '/assets/aistudio/500761713_122100651074890917_8609774874102564285_n_e19483f4.webp': {
        badge: 'Ảnh 7/7 · Mã HĐ-05: Bộ 3 Bức "Khung Bán Nguyệt Hoa Đào Xuân & Lồng Chim Quý Tộc"',
        caption: 'Bộ 3 tấm mành tăm tre ghép liên hoàn làm vách ngăn ước lệ giữa phòng khách và bàn ăn: Hai bên là nửa khung cửa tròn chạm triện, cành đào hồng vươn dài treo chiếc lồng chim thanh nhã.',
      },
    },
    highlightTag: 'Mới Đăng · Bộ 3 Bức Tam Liên Khung Triện & Cửa Sổ Bát Giác',
    summary:
      'Tuyển tập 06 mẫu Mành Tăm Tre Nghệ Thuật Bộ 3 Bức Tam Liên Đối Xứng & Bộ Đôi Khung Cửa Sổ Bát Giác Lồng Chim Quý Tộc (Mã MT-TC-05): Giải pháp trang trí và che nắng đẳng cấp giúp định hình phong cách Tân Cổ Điển Á Đông cho phòng khách, sảnh biệt thự, phòng trà và vách ngăn không gian mở.',
    visualAnnotations: [
      {
        label: 'Bố cục Tam Liên (3 bức đối xứng) chuẩn kiến trúc dinh thự & nhà gỗ cổ truyền',
        detail: 'Thay vì dùng 1 tấm mành quá rộng, việc chia thành 3 bức (1 bức chính + 2 bức phụ viền triện nút thắt cát tường) vừa giúp kéo thả nhẹ nhàng, vừa tạo thế "Tam Tài" vững chãi.',
      },
      {
        label: 'Hiệu ứng khung cửa sổ Bát Giác & Bán Nguyệt mở rộng chiều sâu 3D',
        detail: 'Kỹ thuật hội họa "Tá Cảnh" biến vách kính hoặc bức tường sau sofa thành khung cửa cổ nhìn ra vườn hoa đào, hoa mộc lan và lồng chim tao nhã.',
      },
      {
        label: 'Nan tăm tre tự nhiên chuốt mịn dệt chỉ dù bền bỉ trên 10 năm',
        detail: 'Xử lý hấp sấy chống mối mọt, cản nắng 80%–85% mà vẫn giữ luồng gió đối lưu mát mẻ, đi kèm bộ ròng rọc dây kéo tự hãm thông minh.',
      },
    ],
    specs: [
      { label: 'Mã bộ sưu tập', value: 'MT-TC-05 (06 mẫu Bộ 3 Bức Tam Liên Khung Triện & Cửa Sổ Bát Giác Lồng Chim)' },
      { label: 'Cấu hình bộ mành', value: 'Bộ đôi 2 tấm đối xứng · Bộ 3 tấm Tam Liên (1 tấm chính giữa + 2 tấm biên)' },
      { label: 'Chất liệu nan mành', value: 'Nan tăm tre / tăm trúc Bắc Bộ bào mịn 1,2mm, dệt chỉ dù chịu lực cao' },
      { label: 'Đơn giá tại xưởng', value: '300.000đ – 340.000đ/m² (Đã bao gồm thanh treo gỗ, diềm che & dây kéo tự hãm)' },
      { label: 'Chế độ bảo hành', value: 'Bảo hành 5 năm độ bền nan tre và cơ cấu con lăn khóa bi tại Xưởng Ngọc Tuyến' },
      { label: 'Liên hệ đặt hàng', value: 'Xưởng Ngọc Tuyến – Tuyến Hoa · ĐT/Zalo: 0989.655.388 – 0344.727.528' },
    ],
    articleParagraphs: [
      'Trong thiết kế nội thất Phòng Khách, Phòng Trà và Biệt Thự phong cách Á Đông đương đại, những ô cửa kính lớn hoặc khoảng tường rộng sau sofa luôn cần một điểm nhấn vừa che nắng dịu mắt, vừa có chiều sâu nghệ thuật. Bộ sưu tập Mành Tăm Tre Bộ 3 Bức Tam Liên Khung Triện & Cửa Sổ Bát Giác Hoa Điểu (Mã MT-TC-05) đáp ứng trọn vẹn cả hai tiêu chí đó.',
      'Từ vẻ uy nghi, hiếu khách của bộ 3 bức "Thanh Tùng Nghênh Khách", nét thanh quý của "Chim Xanh Hoa Đào – Sơn Thủy – Trúc", "Chim Trĩ Đỏ & Bạch Ngọc Lan" cho tới sự lãng mạn của các mẫu "Khung Cửa Sổ Bát Giác Lồng Chim", mỗi bộ mành đều được Xưởng Ngọc Tuyến – Tuyến Hoa đo đạc và chế tác chuẩn xác theo kích thước cửa của từng gia chủ.',
    ],
    facebookPostCopy: `🏯 [MỚI CẬP NHẬT] BỘ SƯU TẬP MÀNH TĂM TRE BỘ 3 BỨC ĐỐI XỨNG TAM LIÊN KHUNG TRIỆN & CỬA SỔ BÁT GIÁC HOA ĐIỂU – SANG TRỌNG CHO PHÒNG KHÁCH & PHÒNG TRÀ!
🔥 Giá tại Xưởng Ngọc Tuyến – Tuyến Hoa chỉ từ: 300.000đ – 340.000đ/m² (Giá thị trường: 450k – 520k/m²)
✨ Chi tiết 06 tuyệt phẩm trong bộ sưu tập MT-TC-05:
1️⃣ Bộ 3 Bức Tam Liên "Chim Xanh Hoa Đào – Sơn Thủy – Trúc Quân Tử" (Viền triện nút thắt cát tường): 320.000đ/m²
2️⃣ Bộ 3 Bức Đối Xứng "Thanh Tùng Nghênh Khách & Song Hạc Trường Xuân": 320.000đ/m²
3️⃣ Bộ 3 Bức Đại Cảnh "Chim Trĩ Đỏ & Hoa Bạch Ngọc Lan Trên Ghềnh Đá": 320.000đ/m²
4️⃣ Bộ Đôi "Khung Bát Giác Băng Mai – Hoa Mộc Lan Hồng & Lồng Chim Cổ": 300.000đ/m²
5️⃣ Bộ Đôi "Cửa Sổ Bát Giác Hoa Đào Hồng, Lồng Chim Quý Tộc & Chim Sẻ": 300.000đ/m²
6️⃣ Bộ 3 Bức Mã HĐ-05 "Khung Bán Nguyệt Hoa Đào & Lồng Chim" (Vách ngăn phòng khách / phòng ăn): 320.000đ/m²
✅ Tặng kèm đầy đủ thanh treo gỗ, diềm che đồng bộ & ròng rọc dây kéo tự hãm – Bảo hành 5 năm!
📍 Showroom & Xưởng: Chợ Cháy, Ứng Hòa, Hà Nội
📞 Hotline / Zalo tư vấn & đặt kích thước riêng: 0989.655.388 – 0344.727.528`,
  },
  {
    id: 'manh-tam-tre-lien-hoa-ngu-ngu-son-thuy-giang-nam-dao-nguyen-truc-quan-tu-mttc06',
    code: 'MT-TC-06',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom & Công Trình',
    title: 'Tuyệt Tác Mành Tăm Tre Phòng Trà · Phòng Thờ & Thư Phòng: Liên Hoa Ngũ Ngư Diềm Triện · Hà Đường Nguyệt Sắc · Sơn Thủy Giang Nam · Bạch Ngọc Lan · Thế Ngoại Đào Nguyên & Thanh Trúc Quân Tử – Ngọc Tuyến',
    shortTitle: 'Mành Tăm Tre Liên Hoa Ngũ Ngư · Sơn Thủy Giang Nam · Đào Nguyên & Trúc Quân Tử (6 Mẫu)',
    priceDisplay: '260.000đ – 320.000đ/m²',
    marketPriceRange: 'Giá thị trường: 390.000đ – 480.000đ / m²',
    marketPriceNote: 'Bộ sưu tập 06 mẫu Mành Tăm Tre Nghệ Thuật Tĩnh Tâm dành cho Phòng Trà, Phòng Thờ, Phòng Ngủ và Thư Phòng vừa lên kệ tại Xưởng Ngọc Tuyến – Tuyến Hoa: Quy tụ đầy đủ các chủ đề phong thủy thanh cao nhất gồm Hoa Sen Cá Chép (Liên Hoa Ngũ Ngư), Đại Hồng Liên (Hà Đường Nguyệt Sắc), Sơn Thủy Giang Nam, Bạch Ngọc Lan, Thế Ngoại Đào Nguyên và Trúc Xanh Quân Tử.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Mành Tăm Tre Đơn 1 Bức ("Hà Đường Nguyệt Sắc – Đại Hồng Liên" & "Thanh Trúc Quân Tử 竹")',
        marketPrice: '390.000đ – 420.000đ / m²',
        storePrice: '260.000đ / m²',
        note: 'Thích hợp lắp lọt lòng cửa sổ phòng ngủ, thư phòng, phòng thiền hoặc lối đi hành lang',
      },
      {
        sizeOrOption: '2. Bộ Đôi 2 Bức Ghép Khít Phòng Trà ("Liên Hoa Ngũ Ngư Diềm Triện" & "Thế Ngoại Đào Nguyên Phong Cách Zen")',
        marketPrice: '440.000đ – 450.000đ / m²',
        storePrice: '280.000đ / m²',
        note: '2 tấm mành ghép liền mạch tạo phông nền tịnh tâm, sang trọng phía sau bàn trà đạo',
      },
      {
        sizeOrOption: '3. Bộ 3 Bức Đại Cảnh Thủy Mặc ("Hoa Đào – Sơn Thủy Thuyền Câu – Đầm Sen" & "Bạch Ngọc Lan Khung Tròn Núi Mờ")',
        marketPrice: '480.000đ / m²',
        storePrice: '320.000đ / m²',
        note: 'Tranh panorama trải rộng trên 3 tấm mành cho cửa sổ lớn, kệ tivi hoặc vách trà thất rộng',
      },
    ],
    numericPrice: 260000,
    unitLabel: '1m² Mành Tăm Tre Nghệ Thuật Phòng Trà & Thư Phòng (Đầy đủ phụ kiện thanh treo & dây kéo)',
    standardDimensions: 'Nhận cắt may theo mọi kích thước cửa (Mành đơn 1 tấm, Bộ đôi 2 tấm hoặc Bộ 3 tấm)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/MT_TC_06_lien_hoa_ngu_ngu_son_thuy_truc_hd.webp',
    secondaryImages: [
      '/assets/aistudio/500742419_122100651926890917_2678072256097837987_n_3e96dbc4.webp',
      '/assets/aistudio/500740964_122100651800890917_6445939849596325175_n_aef97f54.webp',
      '/assets/aistudio/500741325_122100651254890917_9134618704346618147_n_9bb8c8f2.webp',
      '/assets/aistudio/500742756_122100651614890917_6342530107713701372_n_1104912c.webp',
      '/assets/aistudio/500741571_122100652178890917_6050608616275871117_n_1679b80f.webp',
      '/assets/aistudio/500761507_122100650810890917_2106910062024523522_n_4df92d19.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/MT_TC_06_lien_hoa_ngu_ngu_son_thuy_truc_hd.webp': {
        badge: 'Ảnh 1/7 · Poster Bảng Giá HD: Liên Hoa Ngũ Ngư · Sơn Thủy Giang Nam · Đào Nguyên & Trúc Quân Tử',
        caption: 'Tổng hợp 06 mẫu Mành Tăm Tre Phòng Trà, Phòng Thờ & Thư Phòng kèm bảng giá niêm yết tại Xưởng Ngọc Tuyến – Tuyến Hoa (260.000đ – 320.000đ/m² · ĐT/Zalo: 0989.655.388 – 0344.727.528).',
      },
      '/assets/aistudio/500742419_122100651926890917_2678072256097837987_n_3e96dbc4.webp': {
        badge: 'Ảnh 2/7 · Bộ Đôi "Liên Hoa Ngũ Ngư – Niên Niên Hữu Dư" Viền Diềm Triện Cổ Điển',
        caption: 'Phần diềm mành phía trên chạm đường triện cổ điển trang nhã; tâm bức mành là vòng tròn 5 chú cá chép đỏ (Ngũ Ngư) quây quần bên đóa sen hồng nở rộ, mang ý nghĩa tài lộc dư dả quanh năm.',
      },
      '/assets/aistudio/500740964_122100651800890917_6445939849596325175_n_aef97f54.webp': {
        badge: 'Ảnh 3/7 · Mẫu "Hà Đường Nguyệt Sắc" – Đại Hồng Liên Bung Cánh & Chuồn Chuồn Đỏ Đậu Búp Sen',
        caption: 'Đóa sen hồng lớn vươn cao thanh thoát trên nền nan tăm tre mịn màng, phía dưới là lá sen thủy mặc và chú chuồn chuồn đỏ đậu khẽ trên búp sen non — tạo cảm giác bình yên tuyệt đối cho phòng ngủ & phòng thiền.',
      },
      '/assets/aistudio/500741325_122100651254890917_9134618704346618147_n_9bb8c8f2.webp': {
        badge: 'Ảnh 4/7 · Bộ 3 Bức Thủy Mặc Đại Cảnh "Hoa Đào Xuân – Sơn Thủy Thuyền Câu – Đầm Sen Hồng"',
        caption: 'Bức họa sơn thủy hữu tình trải dài trên 3 tấm mành: Góc trên bên trái là cành đào xuân rủ xuống mặt hồ, ở giữa là đàn chim bay qua dãy núi mờ sương và thuyền câu, góc phải là khóm sen hồng thanh khiết.',
      },
      '/assets/aistudio/500742756_122100651614890917_6342530107713701372_n_1104912c.webp': {
        badge: 'Ảnh 5/7 · Bộ 3 Bức Khung Tròn Bán Nguyệt "Bạch Ngọc Lan, Đôi Chim Sẻ & Núi Non Mờ Sương"',
        caption: 'Tông màu kem ngà nhã nhặn với hai nửa ô cửa tròn chạm song gỗ ở hai biên, cành hoa Bạch Ngọc Lan trắng tinh khôi vươn dài đón đôi chim sẻ bay lượn trên nền núi non thủy mặc.',
      },
      '/assets/aistudio/500741571_122100652178890917_6050608616275871117_n_1679b80f.webp': {
        badge: 'Ảnh 6/7 · Bộ Đôi "Thế Ngoại Đào Nguyên" – Đôi Nhành Đào Đỏ Thắm Phong Cách Tối Giản (Zen)',
        caption: 'Dành cho gia chủ yêu thích vẻ đẹp khoảng trắng (Minimalist Zen): Nền nan tăm tre vàng mộc tự nhiên làm chủ đạo, điểm xuyết hai nhành đào xuân vươn nhẹ từ hai cạnh mành vào bàn trà.',
      },
      '/assets/aistudio/500761507_122100650810890917_2106910062024523522_n_4df92d19.webp': {
        badge: 'Ảnh 7/7 · Mẫu "Thanh Trúc Quân Tử" (竹) – Ba Thân Trúc Xanh Thẳng Tắp & Thơ Thư Pháp',
        caption: 'Ba thân trúc xanh vươn thẳng mạnh mẽ từng đốt rõ ràng kèm đại tự "Trúc" (竹) và hai câu thơ thư pháp — biểu tượng cho tiết tháo ngay thẳng, kiên cường và bình an bốn mùa.',
      },
    },
    highlightTag: 'Mới Đăng · Liên Hoa Ngũ Ngư · Sơn Thủy & Trúc Quân Tử',
    summary:
      'Bộ sưu tập 06 tác phẩm Mành Tăm Tre Phòng Trà, Phòng Thờ & Thư Phòng (Mã MT-TC-06) mang đậm tinh thần Thiền định và mỹ học phương Đông: Kết hợp chất liệu nan tăm tre tự nhiên lọc nắng dịu nhẹ với bút pháp thủy mặc thanh tao (Liên Hoa Ngũ Ngư, Hà Đường Nguyệt Sắc, Sơn Thủy Giang Nam, Bạch Ngọc Lan, Đào Nguyên và Trúc Quân Tử).',
    visualAnnotations: [
      {
        label: 'Lọc ánh sáng vàng ấm dịu mắt – Giữ trọn sự riêng tư và thông thoáng',
        detail: 'Nan tăm tre chuốt mịn đường kính 1,2mm giúp cản 80%–85% nắng gắt và tia UV nhưng vẫn cho phép gió trời lưu thông qua các khe nan mảnh.',
      },
      {
        label: 'Ý nghĩa phong thủy Tịnh Tâm · Chiêu Tài · Vượng Khí cho gia đạo',
        detail: 'Từ hình tượng 5 chú cá chép đỏ quây quần bên hoa sen (Ngũ Ngư Quần Liên – Niên Niên Hữu Dư) đến ba thân Trúc Xanh Quân Tử đều mang năng lượng bình an, cát tường.',
      },
      {
        label: 'Cơ cấu ròng rọc dây rút tự hãm êm nhẹ, bền bỉ trên 10 năm',
        detail: 'Tặng kèm đầy đủ thanh treo gỗ, diềm che hộp đồng màu và khóa bi tự hãm giúp kéo dừng mành ở bất kỳ độ cao nào chỉ bằng một thao tác nhẹ.',
      },
    ],
    specs: [
      { label: 'Mã bộ sưu tập', value: 'MT-TC-06 (06 mẫu Liên Hoa Ngũ Ngư, Hà Đường Nguyệt Sắc, Sơn Thủy & Trúc Quân Tử)' },
      { label: 'Chất liệu nan mành', value: 'Nan tăm tre / tăm trúc tự nhiên dệt chỉ mịn, xử lý hấp sấy chống ẩm mốc' },
      { label: 'Công nghệ in tranh', value: 'In UV nghệ thuật độ phân giải cao thấm sâu vào thớ tre, không phai màu' },
      { label: 'Đơn giá tại xưởng', value: '260.000đ – 320.000đ/m² (Đã bao gồm thanh treo gỗ, diềm che & dây kéo)' },
      { label: 'Không gian phù hợp', value: 'Phòng trà đạo, Phòng thờ gia tiên, Thư phòng, Phòng ngủ & Phòng khách' },
      { label: 'Liên hệ đặt hàng', value: 'Xưởng Ngọc Tuyến – Tuyến Hoa · ĐT/Zalo: 0989.655.388 – 0344.727.528' },
    ],
    articleParagraphs: [
      'Một không gian thưởng trà, đọc sách hay thờ phụng trang nghiêm không thể thiếu sự điều tiết ánh sáng tinh tế. Thay vì những tấm rèm vải dày bít kín, Mành Tăm Tre Nghệ Thuật (Mã MT-TC-06) giúp lọc ánh nắng chói chang thành làn sáng vàng ấm dịu dàng, đồng thời biến khung cửa sổ thành một bức tranh thủy mặc sống động.',
      'Tại Xưởng Mành Tre Trúc Ngọc Tuyến – Tuyến Hoa, cả 06 mẫu trong bộ sưu tập MT-TC-06 ("Liên Hoa Ngũ Ngư", "Hà Đường Nguyệt Sắc", "Sơn Thủy Giang Nam", "Bạch Ngọc Lan", "Thế Ngoại Đào Nguyên" và "Thanh Trúc Quân Tử") đều được gia công theo đúng số đo thực tế từng ô cửa của quý khách, giao hàng toàn quốc và bảo hành 5 năm.',
    ],
    facebookPostCopy: `🪷 [MỚI CẬP NHẬT] TUYỆT TÁC MÀNH TĂM TRE PHÒNG TRÀ · PHÒNG THỜ & THƯ PHÒNG: LIÊN HOA NGŨ NGƯ · SƠN THỦY GIANG NAM · ĐÀO NGUYÊN & TRÚC QUÂN TỬ!
🔥 Giá tại Xưởng Ngọc Tuyến – Tuyến Hoa chỉ từ: 260.000đ – 320.000đ/m² (Giá thị trường: 390k – 480k/m²)
✨ Chi tiết 06 mẫu Mành Tăm Tre Tịnh Tâm mới nhất (Mã MT-TC-06):
1️⃣ Bộ Đôi "Liên Hoa Ngũ Ngư – Niên Niên Hữu Dư" (Diềm triện cổ điển, 5 cá chép đỏ & đầm sen): 280.000đ/m²
2️⃣ Mẫu đơn "Hà Đường Nguyệt Sắc – Đại Hồng Liên & Chuồn Chuồn Đỏ": 260.000đ/m²
3️⃣ Bộ 3 Bức Thủy Mặc "Hoa Đào Xuân – Sơn Thủy Thuyền Câu – Đầm Sen Hồng": 320.000đ/m²
4️⃣ Bộ 3 Bức Khung Tròn "Bạch Ngọc Lan, Đôi Chim Sẻ & Núi Non Mờ Sương": 320.000đ/m²
5️⃣ Bộ Đôi "Thế Ngoại Đào Nguyên" (Nhành đào xuân phong cách Zen tối giản): 280.000đ/m²
6️⃣ Mẫu đơn "Thanh Trúc Quân Tử (竹)" (3 thân trúc xanh thẳng tắp & thơ thư pháp): 260.000đ/m²
✅ Nan tăm tre tự nhiên mịn đẹp, cản nắng 85% đón gió mát – Đầy đủ thanh treo & dây kéo tự hãm!
📍 Showroom & Xưởng: Chợ Cháy, Ứng Hòa, Hà Nội
📞 Hotline / Zalo tư vấn & đặt hàng: 0989.655.388 – 0344.727.528`,
  },

  // ===========================================================================
  // 00-NEWEST-BAMBOO-TEA-ROOM-2026. BỘ SƯU TẬP MÀNH TĂM TRE NGHỆ THUẬT TÂN CỔ ĐIỂN PHÒNG TRÀ · PHÒNG KHÁCH · THƯ PHÒNG (MT-TC-01 ĐẾN MT-TC-04)
  // ===========================================================================
  {
    id: 'manh-tam-tre-lien-hoa-thuy-mac-cuu-ngu-quan-hoi-phong-tra-mttc01',
    code: 'MT-TC-01',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom & Công Trình',
    title: 'Tuyệt Tác Mành Tăm Tre Liên Hoa Thủy Mặc & Cửu Ngư Quần Hội Phòng Trà · Phòng Thờ (Thượng Thiện Nhược Thủy · Thiền Ý Liên Hoa · Hà Vận Cửu Ngư · Tây Hồ Liên Hoa & Bảng 06 Mã Y19–Y24) – Ngọc Tuyến',
    shortTitle: 'Mành Tăm Tre Liên Hoa Thủy Mặc & Cửu Ngư Quần Hội Phòng Trà (5 Mẫu)',
    priceDisplay: '260.000đ – 340.000đ/m²',
    marketPriceRange: 'Giá thị trường: 390.000đ – 490.000đ / m²',
    marketPriceNote: 'Bộ sưu tập Mành Tăm Tre Nghệ Thuật chủ đề Hoa Sen Thủy Mặc & Cá Chép Cửu Ngư cao cấp nhất tại Xưởng Ngọc Tuyến – Tuyến Hoa: Nan tăm tre tự nhiên dệt chỉ mịn đều tăm tắp, xử lý hấp sấy chống mối mọt và in tranh thủy mặc sắc nét bền màu trên 10 năm. Tặng kèm đầy đủ thanh treo gỗ, diềm che hộp đồng bộ và bộ ròng rọc dây kéo tự hãm.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Mành Tăm Tre Đơn 1 Bức Liên Hoa Thủy Mặc (Thượng Thiện Nhược Thủy · Mã Y19–Y24)',
        marketPrice: '390.000đ – 420.000đ / m²',
        storePrice: '260.000đ – 280.000đ / m²',
        note: 'Nan tăm tre bào mịn dệt chỉ cao cấp, tặng kèm thanh treo & con lăn dây rút tự hãm',
      },
      {
        sizeOrOption: '2. Mành Tăm Tre Ghép Đôi & Khung Tròn Phòng Trà (Thiền Ý Liên Hoa 2 Tấm · Liên Hoa Cửu Ngư)',
        marketPrice: '440.000đ – 460.000đ / m²',
        storePrice: '280.000đ – 320.000đ / m²',
        note: 'Khớp nối hoa văn liền mạch giữa 2 bức mành, tạo vách ngăn trà đạo & phòng thờ thanh tịnh',
      },
      {
        sizeOrOption: '3. Bộ 3 Bức Đại Cảnh "Tây Hồ Liên Hoa & Thơ Đường Thi" (Ghép Panorama 3 Tấm Khổ Lớn)',
        marketPrice: '490.000đ – 520.000đ / m²',
        storePrice: '300.000đ – 340.000đ / m²',
        note: 'Chế tác chuẩn kích thước lọt lòng cửa sổ lớn hoặc vách kính phòng khách, bảo hành 5 năm',
      },
    ],
    numericPrice: 260000,
    unitLabel: '1m² Mành Tăm Tre Nghệ Thuật Liên Hoa Thủy Mặc (Đầy đủ phụ kiện thanh treo & dây kéo)',
    standardDimensions: 'Nhận đặt cắt theo mọi kích thước cửa (Rộng 0,8m – 3,6m × Cao 1,2m – 3,0m)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/MT_TC_01_manh_tam_tre_lien_hoa_cuu_ngu_hd.webp',
    secondaryImages: [
      '/assets/aistudio/501439073_122100651578890917_2395129595905034480_n_065c3a0c.webp',
      '/assets/aistudio/500763920_122100651068890917_3620382175483673444_n_c8f5b6f9.webp',
      '/assets/aistudio/501392157_122100652028890917_6115461266292499836_n_99c1b655.webp',
      '/assets/aistudio/502480647_122100650648890917_7349929286919644883_n_76c7f959.webp',
      '/assets/aistudio/500736970_122100651806890917_5635185355892112876_n_c18126cb.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/MT_TC_01_manh_tam_tre_lien_hoa_cuu_ngu_hd.webp': {
        badge: 'Ảnh 1/6 · Poster Bảng Giá HD: Bộ Sưu Tập Mành Tăm Tre Liên Hoa Thủy Mặc & Cửu Ngư Quần Hội',
        caption: 'Thiết kế tổng hợp 6 mẫu Mành Tăm Tre Liên Hoa tiêu biểu kèm bảng giá niêm yết tại Xưởng Ngọc Tuyến – Tuyến Hoa (260.000đ – 340.000đ/m² · ĐT/Zalo: 0989.655.388 – 0344.727.528).',
      },
      '/assets/aistudio/501439073_122100651578890917_2395129595905034480_n_065c3a0c.webp': {
        badge: 'Ảnh 2/6 · Mẫu "Thượng Thiện Nhược Thủy" – Hoa Sen Tam Sắc, Đôi Chim Én & Đàn Cá Dưới Nắng',
        caption: 'Bức mành tăm tre vàng ấm họa cảnh đầm sen tam sắc (Cam – Trắng – Đỏ), đôi chim én chao liệng dưới ánh mặt trời đỏ và đàn cá nhỏ tung tăng dưới làn nước tĩnh lặng.',
      },
      '/assets/aistudio/500763920_122100651068890917_3620382175483673444_n_c8f5b6f9.webp': {
        badge: 'Ảnh 3/6 · Bộ Đôi 2 Bức "Thiền Ý Liên Hoa" – Hoa Sen Hồng Nở Rộ & Đài Sen Thủy Mặc Bàn Trà',
        caption: 'Bộ đôi mành tăm tre ghép khít sau bàn trà gỗ nguyên khối: Tấm trái là đóa hồng liên bung nở cạnh lá sen thủy mặc, tấm phải là đài sen vươn cao thanh khiết.',
      },
      '/assets/aistudio/501392157_122100652028890917_6115461266292499836_n_99c1b655.webp': {
        badge: 'Ảnh 4/6 · Mẫu "Hà Vận Cửu Ngư – Liên Hoa Cửu Ngư" Trong Khung Tròn Thủy Mặc',
        caption: 'Bố cục vòng tròn viên mãn ở tâm bức mành với đóa sen hồng thanh tao và đàn 9 chú cá bơi lội nhịp nhàng, mang lại tài lộc và bình an cho không gian thưởng trà.',
      },
      '/assets/aistudio/502480647_122100650648890917_7349929286919644883_n_76c7f959.webp': {
        badge: 'Ảnh 5/6 · Bộ 3 Bức Đại Cảnh "Tây Hồ Liên Hoa & Thơ Đường Thi" (Sen Hồng, Chuồn Chuồn & Chim Én)',
        caption: 'Bộ 3 tấm mành tăm tre màu vàng mật ong ghép thành bức tranh đầm sen Tây Hồ rực rỡ, điểm xuyết đôi chim én, chuồn chuồn đậu nụ sen và bài thơ Đường thi cổ điển.',
      },
      '/assets/aistudio/500736970_122100651806890917_5635185355892112876_n_c18126cb.webp': {
        badge: 'Ảnh 6/6 · Bảng Tổng Hợp 06 Mã Mành Tăm Tre Liên Hoa Thủy Mặc (Mã Y19 – Y24)',
        caption: 'Bảng chọn nhanh 6 mẫu Liên Hoa bán chạy nhất: Mã Y19 (Đài Sen), Mã Y20 (Hồng Liên), Mã Y21 (Tam Liên), Mã Y22 (Bạch Liên), Mã Y23 (Liên Diệp) và Mã Y24 (Sen Hồng).',
      },
    },
    highlightTag: 'Mành Tăm Tre Liên Hoa & Cửu Ngư Phòng Trà',
    summary:
      'Bộ sưu tập tuyệt tác Mành Tăm Tre Nghệ Thuật chủ đề Hoa Sen Thủy Mặc & Cửu Ngư Quần Hội dành riêng cho không gian Phòng Trà, Phòng Thờ Gia Tiên, Thư Phòng và Phòng Khách Á Đông. Chất liệu nan tăm tre tự nhiên dệt chỉ mịn màng giúp cản nắng 80%, lọc ánh sáng dịu nhẹ và giữ trọn sự thông thoáng.',
    visualAnnotations: [
      {
        label: 'Chất liệu nan tăm tre tự nhiên bào mịn dệt chỉ bền bỉ 10 năm',
        detail: 'Từng nan tăm trúc Bắc Bộ đường kính 1,2mm–1,5mm được chuốt tròn đều, xử lý hấp sấy chống cong vênh, chống ẩm mốc và dệt bằng sợi chỉ dù chịu lực cao.',
      },
      {
        label: 'Họa tiết Liên Hoa & Cửu Ngư chuẩn phong thủy Tịnh Tâm – Chiêu Tài',
        detail: 'Hoa sen tượng trưng cho sự thanh tịnh, thoát tục; kết hợp đàn cá chép (Cửu Ngư) và chim én báo hỷ mang lại vượng khí, dư dả quanh năm.',
      },
      {
        label: 'Tích hợp đồng bộ diềm mành phẳng & ròng rọc dây kéo tự hãm nhẹ nhàng',
        detail: 'Mỗi bức mành đều có phần diềm che hộp thanh treo phía trên đồng màu nan trúc, dây rút tích hợp khóa bi tự hãm giúp kéo thả ở mọi độ cao mong muốn.',
      },
    ],
    specs: [
      { label: 'Mã bộ sưu tập', value: 'MT-TC-01 (Liên Hoa Thủy Mặc, Cửu Ngư & Bảng Mã Y19–Y24)' },
      { label: 'Chất liệu nan mành', value: 'Nan tăm tre / tăm trúc tự nhiên chuốt mịn, xử lý chống mối mọt' },
      { label: 'Công nghệ tạo hình', value: 'In tranh UV đa lớp thấm sâu vào thớ tre, không bong tróc, bền màu >10 năm' },
      { label: 'Khả năng cản sáng', value: 'Cản nắng 80%–85%, lọc ánh sáng vàng ấm dịu mắt, đón gió tự nhiên' },
      { label: 'Đơn giá tại xưởng', value: '260.000đ – 340.000đ/m² (Đã bao gồm thanh treo & bộ dây kéo tự hãm)' },
      { label: 'Liên hệ đặt hàng', value: 'Xưởng Ngọc Tuyến – Tuyến Hoa · ĐT/Zalo: 0989.655.388 – 0344.727.528' },
    ],
    articleParagraphs: [
      'Trong nghệ thuật bài trí không gian Trà Đạo, Phòng Thờ và Phòng Khách phong cách Á Đông đương đại, Mành Tăm Tre Liên Hoa Thủy Mặc (Mã MT-TC-01) luôn là lựa chọn hàng đầu nhờ vẻ đẹp mộc mạc, thanh khiết nhưng vô cùng sang trọng. Khi ánh nắng chiếu qua từng khe nan tăm tre mảnh mai, bức tranh Hoa Sen và Đàn Cá Chép hiện lên sống động như một bức họa lụa cổ điển.',
      'Xưởng Mành Tre Trúc Ngọc Tuyến – Tuyến Hoa tuyển chọn trọn bộ thiết kế Liên Hoa đặc sắc nhất: từ bức đơn "Thượng Thiện Nhược Thủy", "Liên Hoa Cửu Ngư" cho tới bộ đôi "Thiền Ý Liên Hoa", bộ 3 tấm đại cảnh "Tây Hồ Liên Hoa" và bảng 6 mã Y19–Y24 để quý khách dễ dàng đặt làm chuẩn theo kích thước từng ô cửa.',
    ],
    facebookPostCopy: `🪷 TUYỆT TÁC MÀNH TĂM TRE LIÊN HOA THỦY MẶC & CỬU NGƯ QUẦN HỘI – ĐIỂM NHẤN TỊNH TÂM CHO PHÒNG TRÀ, PHÒNG THỜ & PHÒNG KHÁCH!
🔥 Giá tại Xưởng Ngọc Tuyến – Tuyến Hoa chỉ từ: 260.000đ – 340.000đ/m² (Giá thị trường: 390k – 490k/m²)
✨ Trọn bộ các mẫu Mành Tăm Tre Liên Hoa tiêu biểu:
1️⃣ Mẫu "Thượng Thiện Nhược Thủy": Hoa sen tam sắc, đôi chim én & đàn cá dưới nắng mai – 260.000đ/m²
2️⃣ Bộ Đôi "Thiền Ý Liên Hoa": Đóa hồng liên bung nở & đài sen thủy mặc sau bàn trà – 280.000đ/m²
3️⃣ Mẫu "Liên Hoa Cửu Ngư" (Khung tròn): Sen hồng & 9 chú cá bơi lội viên mãn – 280.000đ/m²
4️⃣ Bộ 3 Bức Đại Cảnh "Tây Hồ Liên Hoa & Thơ Đường Thi": Ghép 3 tấm panorama sang trọng – 300.000đ/m²
5️⃣ Bảng 06 mã Liên Hoa (Y19 – Y24) nhận cắt theo mọi kích thước cửa!
✅ Đầy đủ phụ kiện thanh treo gỗ, diềm che đồng bộ & con lăn dây kéo tự hãm – Bảo hành 5 năm.
📍 Showroom & Xưởng: Chợ Cháy, Ứng Hòa, Hà Nội
📞 Hotline / Zalo tư vấn & đặt kích thước: 0989.655.388 – 0344.727.528`,
  },
  {
    id: 'manh-tam-tre-khung-trien-nguyet-mon-tung-hac-doi-xung-mttc02',
    code: 'MT-TC-02',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom & Công Trình',
    title: 'Bộ Sưu Tập Mành Tăm Tre Khung Triện Nguyệt Môn Ghép Đôi: Xuân Yến Đồ · Mộc Lan Dưới Trăng & Nguyệt Môn Bạch Mai Vân Mây – Ngọc Tuyến',
    shortTitle: 'Mành Tăm Tre Khung Triện Nguyệt Môn Xuân Yến & Mộc Lan Dưới Trăng',
    priceDisplay: '280.000đ – 320.000đ/m²',
    marketPriceRange: 'Giá thị trường: 420.000đ – 480.000đ / m²',
    marketPriceNote: 'Bộ sưu tập Mành Tăm Tre Khung Triện Cổ Điển & Bộ Đôi Ghép Khớp Khung Tròn Nguyệt Môn dành cho cửa chính phòng khách, vách sau sofa, kệ tivi và sảnh biệt thự: Họa tiết đường triện góc chữ Vạn kết hợp khung tròn Nguyệt Môn tạo sự đăng đối chuẩn mực theo kiến trúc Tân Cổ Điển Á Đông.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Mành Tăm Tre Đơn Khung Triện 4 Góc "Xuân Yến Đồ – Đôi Chim Én & Hoa Đào Xuân"',
        marketPrice: '420.000đ / m²',
        storePrice: '280.000đ / m²',
        note: 'Khung viền triện vuông 4 góc kết hợp tranh tròn đôi chim én đậu cành đào hồng',
      },
      {
        sizeOrOption: '2. Bộ Đôi 2 Tấm Ghép Khớp Vòng Tròn Nguyệt Môn ("Mộc Lan Dưới Trăng & Chim Trường Thọ")',
        marketPrice: '450.000đ / m²',
        storePrice: '300.000đ / m²',
        note: '2 tấm mành ghép khít tạo thành khung cửa sổ tròn Nguyệt Môn ở chính giữa vách trà / kệ tivi',
      },
      {
        sizeOrOption: '3. Bộ Đôi 2 Tấm Khổ Lớn "Nguyệt Môn Bạch Mai & Đường Triện Vân Mây" Phía Sau Kệ Tivi / Sofa',
        marketPrice: '480.000đ / m²',
        storePrice: '300.000đ – 320.000đ / m²',
        note: 'Các đường triện uốn lượn kết nối 2 tấm mành với ô cửa tròn chạm song gỗ cổ điển, BH 5 năm',
      },
    ],
    numericPrice: 280000,
    unitLabel: '1m² Mành Tăm Tre Khung Triện Nguyệt Môn (Trọn gói phụ kiện)',
    standardDimensions: 'Đặt làm theo kích thước thực tế (Mành đơn 1 tấm hoặc Bộ đôi 2 tấm ghép khớp)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/MT_TC_02_manh_tam_tre_khung_trien_tung_hac_hd.webp',
    secondaryImages: [
      '/assets/aistudio/500736269_122100652184890917_8967685661222471956_n_a0751511.webp',
      '/assets/aistudio/500768785_122100651674890917_5413807784532523595_n_b1101dcf.webp',
      '/assets/aistudio/502460507_122100651380890917_8044915949983403893_n_e19a8429.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/MT_TC_02_manh_tam_tre_khung_trien_tung_hac_hd.webp': {
        badge: 'Ảnh 1/4 · Poster Bảng Giá HD: Bộ Sưu Tập Mành Tăm Tre Khung Triện Nguyệt Môn & Tùng Hạc Đối Xứng',
        caption: 'Tổng hợp các mẫu Mành Tăm Tre Khung Triện Nguyệt Môn kèm bảng giá niêm yết tại Xưởng Ngọc Tuyến – Tuyến Hoa (280.000đ – 320.000đ/m²).',
      },
      '/assets/aistudio/500736269_122100652184890917_8967685661222471956_n_a0751511.webp': {
        badge: 'Ảnh 2/4 · Mẫu "Xuân Yến Đồ" – Đôi Chim Én Đậu Cành Đào Trong Khung Triện Cổ Điển',
        caption: 'Bức mành đơn nổi bật với đường diềm triện nâu trầm đóng khung 4 góc, trung tâm là vòng tròn đôi chim én mùa xuân đậu trên cành đào hồng rực rỡ.',
      },
      '/assets/aistudio/500768785_122100651674890917_5413807784532523595_n_b1101dcf.webp': {
        badge: 'Ảnh 3/4 · Bộ Đôi 2 Tấm Ghép Khớp Khung Tròn "Mộc Lan Dưới Trăng & Đôi Chim Trường Thọ"',
        caption: 'Thiết kế 2 bức mành ghép khít tạo thành khung cửa Nguyệt Môn tròn trịa, bên trong là cành bạch ngọc lan bung nở dưới ánh trăng rằm và đôi chim thiên đường.',
      },
      '/assets/aistudio/502460507_122100651380890917_8044915949983403893_n_e19a8429.webp': {
        badge: 'Ảnh 4/4 · Bộ Đôi 2 Tấm "Nguyệt Môn Bạch Mai & Đường Triện Vân Mây" Phía Sau Kệ Tivi',
        caption: 'Các đường triện uốn lượn như mây lành kết nối 2 tấm mành với ô cửa tròn chạm song gỗ cổ điển và nhành mai trắng tinh khôi — cực kỳ sang trọng cho phòng khách.',
      },
    },
    highlightTag: 'Khung Triện Cổ Điển · Bộ Đôi Nguyệt Môn Ghép Khớp',
    summary:
      'Dòng Mành Tăm Tre Khung Triện Nguyệt Môn (Mã MT-TC-02) được thiết kế chuyên biệt cho những ô cửa sổ rộng, vách sau kệ tivi, sofa gỗ và bàn trà với họa tiết vòng tròn Nguyệt Môn ghép khớp hoàn hảo.',
    visualAnnotations: [
      {
        label: 'Đường viền khung triện cổ điển định hình không gian',
        detail: 'Hoa văn đường triện vuông vức ở các góc giúp bức mành trông như một khung tranh gỗ chạm trổ tinh xảo, tôn lên vẻ bề thế cho phòng khách và từ đường.',
      },
      {
        label: 'Kỹ thuật chia tranh ghép đôi (2 tấm) chuẩn xác từng milimet',
        detail: 'Xưởng Ngọc Tuyến căn chỉnh tỷ lệ in tranh chuẩn xác theo kích thước từng tấm mành để khi thả xuống, vòng tròn Nguyệt Môn và cành cây khớp nối hoàn hảo.',
      },
      {
        label: 'Linh hoạt kéo thả từng tấm độc lập theo hướng nắng và lối đi',
        detail: 'Với bộ 2 tấm, gia chủ có thể thả 1 tấm hoặc cả 2 tấm tùy theo hướng nắng mà vẫn giữ trọn bố cục thẩm mỹ.',
      },
    ],
    specs: [
      { label: 'Mã bộ sưu tập', value: 'MT-TC-02 (Khung Triện Nguyệt Môn: Xuân Yến Đồ, Mộc Lan Dưới Trăng & Bạch Mai)' },
      { label: 'Cấu hình bộ mành', value: 'Mành đơn 1 tấm · Bộ đôi 2 tấm ghép khớp vòng tròn Nguyệt Môn' },
      { label: 'Chất liệu nan mành', value: 'Nan tăm tre tự nhiên dệt chỉ mịn, phủ lớp bảo vệ chống ẩm mốc & tia UV' },
      { label: 'Đơn giá tại xưởng', value: '280.000đ – 320.000đ/m² (Đã gồm thanh treo, diềm che & bộ dây rút tự hãm)' },
      { label: 'Chế độ bảo hành', value: 'Bảo hành 5 năm độ bền nan tre và bộ phụ kiện ròng rọc kéo' },
      { label: 'Liên hệ đặt hàng', value: 'Xưởng Ngọc Tuyến – Tuyến Hoa · ĐT/Zalo: 0989.655.388 – 0344.727.528' },
    ],
    articleParagraphs: [
      'Đối với các không gian phòng khách rộng, sảnh biệt thự hoặc phòng trà có vách kính lớn, giải pháp Bộ Đôi Nguyệt Môn (2 tấm) của Xưởng Ngọc Tuyến vừa giúp việc kéo thả nhẹ nhàng, vừa tạo nên hiệu ứng thị giác cân xứng, uy nghi như những bức bình phong cung đình.',
      'Từ họa tiết "Xuân Yến Đồ", "Mộc Lan Dưới Trăng" cho tới "Nguyệt Môn Bạch Mai Vân Mây", mỗi bộ mành đều được chế tác riêng theo số đo từng ô cửa của gia chủ.',
    ],
    facebookPostCopy: `🏯 BỘ SƯU TẬP MÀNH TĂM TRE KHUNG TRIỆN NGUYỆT MÔN GHÉP ĐÔI – ĐẲNG CẤP PHÒNG KHÁCH & PHÒNG TRÀ!
🔥 Giá tại Xưởng Ngọc Tuyến – Tuyến Hoa chỉ từ: 280.000đ – 320.000đ/m² (Giá thị trường: 420k – 480k/m²)
✨ Tuyển tập các mẫu Mành Tăm Tre Khung Triện Nguyệt Môn:
1️⃣ Mẫu đơn Khung Triện "Xuân Yến Đồ – Đôi Chim Én & Hoa Đào": 280.000đ/m²
2️⃣ Bộ Đôi Nguyệt Môn "Mộc Lan Dưới Trăng & Chim Trường Thọ" (2 tấm ghép tròn): 300.000đ/m²
3️⃣ Bộ Đôi "Nguyệt Môn Bạch Mai & Đường Triện Vân Mây" (Treo sau kệ tivi / sofa): 300.000đ/m²
✅ Nhận đặt làm theo mọi kích thước cửa – Tặng kèm thanh treo & ròng rọc kéo tự hãm – Bảo hành 5 năm!
📍 Showroom & Xưởng: Chợ Cháy, Ứng Hòa, Hà Nội
📞 Hotline / Zalo tư vấn & báo giá: 0989.655.388 – 0344.727.528`,
  },
  {
    id: 'manh-tam-tre-khung-cua-co-hoa-dieu-dao-nguyen-long-chim-mttc03',
    code: 'MT-TC-03',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom & Công Trình',
    title: 'Mành Tăm Tre Khung Cửa Cổ Bán Nguyệt Hoa Điểu & Thủy Đình Giang Nam (Song Hỷ Đào Hoa · Song Yến Đào Hoa & Mã C203) – Ngọc Tuyến',
    shortTitle: 'Mành Tăm Tre Khung Cửa Cổ Song Hỷ Đào Hoa · Song Yến & Thủy Đình C203',
    priceDisplay: '280.000đ – 300.000đ/m²',
    marketPriceRange: 'Giá thị trường: 420.000đ – 450.000đ / m²',
    marketPriceNote: 'Bộ sưu tập Mành Tăm Tre Nghệ Thuật lấy cảm hứng từ những khung cửa sổ Bán Nguyệt và Song Cửa Cổ của dinh thự phương Đông: Kết hợp hình ảnh Hoa Đào Xuân, Đôi Chim Ác Là Báo Hỷ, Đôi Chim Én và Thủy Đình Giang Nam tạo hiệu ứng chiều sâu 3D mở rộng không gian.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Bộ Đôi Mành Khung Song Cửa Cổ "Song Yến Đào Hoa & Ấn Triện Tròn Đỏ"',
        marketPrice: '420.000đ / m²',
        storePrice: '280.000đ – 300.000đ / m²',
        note: 'Họa tiết khung cửa gỗ nan dọc cổ điển mở ra cành đào phai và đôi chim én bay lượn',
      },
      {
        sizeOrOption: '2. Bộ Đôi Mành Khung Cửa Bán Nguyệt "Song Hỷ Đào Hoa – Đôi Chim Ác Là Xanh & Núi Non Thủy Mặc"',
        marketPrice: '450.000đ / m²',
        storePrice: '300.000đ / m²',
        note: 'Hiệu ứng khung cửa bán nguyệt 3D đối xứng hai bên, tạo chiều sâu thoáng đãng cho phòng khách & bàn trà',
      },
      {
        sizeOrOption: '3. Mẫu Mã C203: "Khung Bán Nguyệt Đào Hoa, Đôi Chim Ác Là & Thủy Đình Giang Nam"',
        marketPrice: '450.000đ / m²',
        storePrice: '300.000đ / m²',
        note: 'Tích hợp cảnh thủy đình bên bờ sông và con thuyền nhỏ phía chân mành, bảo hành 5 năm',
      },
    ],
    numericPrice: 280000,
    unitLabel: '1m² Mành Tăm Tre Khung Cửa Cổ Hoa Điểu & Đào Nguyên (Đầy đủ thanh treo & dây kéo)',
    standardDimensions: 'Đặt cắt may theo kích thước thực tế từng ô cửa sổ, vách trà & vách ngăn phòng',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/MT_TC_03_manh_tam_tre_hoa_dieu_dao_nguyen_hd.webp',
    secondaryImages: [
      '/assets/aistudio/500768768_122100651728890917_8427186635337617896_n_1b19b80b.webp',
      '/assets/aistudio/500737834_122100659534890917_4723543457688590189_n_e3e613f8.webp',
      '/assets/aistudio/500738305_122100650354890917_8237058888381360314_n_18f2db2e.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/MT_TC_03_manh_tam_tre_hoa_dieu_dao_nguyen_hd.webp': {
        badge: 'Ảnh 1/4 · Poster Bảng Giá HD: Mành Tăm Tre Khung Cửa Cổ Hoa Điểu · Đào Nguyên & Thủy Đình C203',
        caption: 'Thiết kế tổng hợp các mẫu Mành Tăm Tre Hoa Điểu Đào Nguyên kèm bảng giá niêm yết tại Xưởng Ngọc Tuyến – Tuyến Hoa (280.000đ – 300.000đ/m²).',
      },
      '/assets/aistudio/500768768_122100651728890917_8427186635337617896_n_1b19b80b.webp': {
        badge: 'Ảnh 2/4 · Bộ Đôi "Song Hỷ Đào Hoa" – Đôi Chim Ác Là Xanh, Khung Bán Nguyệt & Núi Non Thủy Mặc',
        caption: 'Hai nửa khung cửa bán nguyệt chạm triện đối xứng hai bên, ở giữa là cành đào xuân bung nở cùng đôi chim ác là xanh báo tin vui (Song Hỷ Lâm Môn) trên nền núi non mờ sương.',
      },
      '/assets/aistudio/500737834_122100659534890917_4723543457688590189_n_e3e613f8.webp': {
        badge: 'Ảnh 3/4 · Bộ Đôi "Song Yến Đào Hoa" – Khung Song Cửa Cổ & Ấn Triện Tròn Đỏ',
        caption: 'Họa tiết khung cửa gỗ nan dọc cổ điển mở ra cành đào phai dịu dàng và đôi chim én bay lượn, cực kỳ ăn nhập khi phối cùng bàn trà gỗ và chậu tùng bonsai.',
      },
      '/assets/aistudio/500738305_122100650354890917_8237058888381360314_n_18f2db2e.webp': {
        badge: 'Ảnh 4/4 · Mã C203: Khung Bán Nguyệt Đào Hoa, Đôi Chim Ác Là & Thủy Đình Giang Nam',
        caption: 'Phiên bản Mã C203 tích hợp thêm cảnh thủy đình bên bờ sông và con thuyền nhỏ phía chân mành, rất được ưa chuộng làm rèm ngăn phòng khách và phòng ăn.',
      },
    },
    highlightTag: 'Khung Cửa Cổ 3D · Song Hỷ Đào Hoa & Thủy Đình C203',
    summary:
      'Bộ sưu tập Mành Tăm Tre Khung Cửa Cổ Hoa Điểu (Mã MT-TC-03) mang đến nghệ thuật "Tá Cảnh" (mượn cảnh mở rộng không gian) đặc trưng của kiến trúc Á Đông: Biến những bức tường đặc hoặc ô cửa kính đơn điệu thành khung cửa sổ cổ điển nhìn ra vườn đào mùa xuân.',
    visualAnnotations: [
      {
        label: 'Nghệ thuật "Tá Cảnh" tạo chiều sâu 3D cho phòng khách & phòng trà nhỏ',
        detail: 'Nhờ hình ảnh khung cửa bán nguyệt và song cửa gỗ ở hai bên mép mành, không gian căn phòng như được nới rộng thêm, tạo cảm giác thoáng đãng và thư thái.',
      },
      {
        label: 'Biểu tượng "Hỷ Tước Đăng Mai / Đào" mang tin vui và vượng khí',
        detail: 'Đôi chim ác là xanh (Hỷ Tước) và chim én đậu trên cành đào hồng tượng trưng cho niềm vui sum họp, gia đình hạnh phúc và tài lộc gõ cửa.',
      },
      {
        label: 'Phù hợp hoàn hảo làm rèm cửa sổ lẫn vách ngăn ước lệ không gian mở',
        detail: 'Có thể lắp lọt lòng khung cửa sổ kính hoặc treo thả từ trần xuống làm vách ngăn mềm giữa phòng khách, phòng ăn và góc thưởng trà.',
      },
    ],
    specs: [
      { label: 'Mã bộ sưu tập', value: 'MT-TC-03 (Song Hỷ Đào Hoa, Song Yến Đào Hoa & Mã C203)' },
      { label: 'Chất liệu nan mành', value: 'Nan tăm tre tự nhiên dệt chỉ mịn, thơm mùi tre trúc mộc mạc' },
      { label: 'Đơn giá tại xưởng', value: '280.000đ – 300.000đ/m² (Trọn gói phụ kiện thanh treo & ròng rọc kéo)' },
      { label: 'Kích thước đặt làm', value: 'Gia công chuẩn theo số đo từng ô cửa (Nhận làm bộ đôi 2 tấm đối xứng)' },
      { label: 'Bảo hành chính hãng', value: 'Bảo hành 5 năm tại Xưởng Mành Tre Trúc Ngọc Tuyến – Tuyến Hoa' },
      { label: 'Liên hệ đặt hàng', value: 'ĐT/Zalo: 0989.655.388 – 0344.727.528 (Chợ Cháy, Ứng Hòa, Hà Nội)' },
    ],
    articleParagraphs: [
      'Lấy cảm hứng từ những ô cửa sổ Bán Nguyệt và Song Cửa Cổ trong các phủ đệ, trà thất cổ truyền, bộ sưu tập Mành Tăm Tre Hoa Điểu Đào Nguyên (Mã MT-TC-03) là sự giao thoa tuyệt vời giữa hội họa công bút và chất liệu tăm tre truyền thống.',
      'Dù treo sau sofa phòng khách, làm phông nền bàn trà hay làm vách ngăn giữa phòng khách và bếp ăn, các mẫu mành Song Hỷ Đào Hoa, Song Yến và Mã C203 đều mang lại hơi thở mùa xuân tươi mới, thanh lịch và sang trọng.',
    ],
    facebookPostCopy: `🌸 MÀNH TĂM TRE KHUNG CỬA CỔ SONG HỶ ĐÀO HOA · SONG YẾN & THỦY ĐÌNH C203 – MỞ RỘNG CHIỀU SÂU KHÔNG GIAN PHÒNG KHÁCH & PHÒNG TRÀ!
🔥 Giá tại Xưởng Ngọc Tuyến – Tuyến Hoa chỉ từ: 280.000đ – 300.000đ/m² (Giá thị trường: 420k – 450k/m²)
✨ Trọn bộ các mẫu Khung Cửa Cổ Bán Nguyệt:
1️⃣ Bộ Đôi "Song Hỷ Đào Hoa": Đôi chim ác là xanh báo hỷ, khung bán nguyệt & núi non thủy mặc – 300.000đ/m²
2️⃣ Bộ Đôi "Song Yến Đào Hoa": Khung song cửa cổ, cành đào phai & đôi chim én – 300.000đ/m²
3️⃣ Mẫu Mã C203 "Khung Bán Nguyệt Đào Hoa & Thủy Đình Giang Nam" – 300.000đ/m²
✅ Tặng kèm đầy đủ thanh treo gỗ, diềm che & dây rút tự hãm – Giao hàng toàn quốc, lắp đặt tận nhà!
📍 Showroom & Xưởng: Chợ Cháy, Ứng Hòa, Hà Nội
📞 Hotline / Zalo đặt hàng: 0989.655.388 – 0344.727.528`,
  },
  {
    id: 'manh-tam-tre-gia-hoa-van-su-hung-phu-quy-bach-dau-tu-khi-dong-lai-mttc04',
    code: 'MT-TC-04',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom & Công Trình',
    title: 'Tranh Mành Tăm Tre Thư Pháp Cát Tường: Gia Hòa Vạn Sự Hưng · Phú Quý Bạch Đầu · Tử Khí Đông Lai · Bộ 3 Bức Tam Bình Gốm Cổ & Trúc Lâm Chim Sẻ – Ngọc Tuyến',
    shortTitle: 'Mành Tăm Tre Gia Hòa Vạn Sự Hưng · Phú Quý Bạch Đầu & Tử Khí Đông Lai (5 Mẫu)',
    priceDisplay: '280.000đ – 340.000đ/m²',
    marketPriceRange: 'Giá thị trường: 420.000đ – 500.000đ / m²',
    marketPriceNote: 'Bộ sưu tập 05 mẫu Tranh Mành Tăm Tre Thư Pháp Cát Tường, Sơn Thủy Giang Nam, Tĩnh Vật Bình Gốm Cổ và Trúc Lâm Chim Sẻ: Mang thông điệp chúc phúc sâu sắc ("Gia Hòa Vạn Sự Hưng", "Phú Quý Bạch Đầu", "Tử Khí Đông Lai", "Gia Hòa – Bình An – Phú Quý") rất thích hợp treo tại Thư Phòng, Phòng Khách, Phòng Trà hoặc làm quà biếu Tân Gia cao cấp.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Mành Tăm Tre Đơn "Phú Quý Bạch Đầu – Hoa Mẫu Đơn Hồng & Chim Bạch Đầu Ông"',
        marketPrice: '420.000đ / m²',
        storePrice: '280.000đ / m²',
        note: 'Bức mành đơn treo cửa sổ thư phòng, phòng ngủ vợ chồng hoặc lối đi phòng trà',
      },
      {
        sizeOrOption: '2. Mành Tăm Tre Thư Pháp Sơn Thủy ("Gia Hòa Vạn Sự Hưng – Hoa Mộc Lan" & "Tử Khí Đông Lai – Hoa Tử Đằng")',
        marketPrice: '440.000đ / m²',
        storePrice: '280.000đ – 300.000đ / m²',
        note: 'Kết hợp thư pháp danh ngôn trên diềm mành cùng cảnh núi non, cầu đá, thuyền câu hữu tình',
      },
      {
        sizeOrOption: '3. Bộ 3 Bức Tam Bình Gốm Cổ ("Gia Hòa – Bình An – Phú Quý") & Bộ 3 Bức "Trúc Lâm Chim Sẻ"',
        marketPrice: '480.000đ – 500.000đ / m²',
        storePrice: '320.000đ – 340.000đ / m²',
        note: 'Bộ 3 tấm ghép liên hoàn cho vách trà đạo, phòng khách hoặc phòng đọc sách lớn',
      },
    ],
    numericPrice: 280000,
    unitLabel: '1m² Tranh Mành Tăm Tre Thư Pháp Cát Tường & Tĩnh Vật Bình Gốm (Đầy đủ phụ kiện)',
    standardDimensions: 'Đặt làm theo kích thước yêu cầu (Mành đơn 1 tấm hoặc Bộ 3 tấm ghép liên hoàn)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/MT_TC_04_manh_tam_tre_gia_hoa_phu_quy_hd.webp',
    secondaryImages: [
      '/assets/aistudio/500735211_122100651218890917_4863974148799086607_n_1e3c454f.webp',
      '/assets/aistudio/500770872_122100651404890917_3451250273236718655_n_ba5f9648.webp',
      '/assets/aistudio/500766734_122100651128890917_6452036645384295612_n_0ad0e7b1.webp',
      '/assets/aistudio/500767828_122100650486890917_3877120712230743096_n_a35fe60e.webp',
      '/assets/aistudio/500736031_122100654782890917_6223110425038700525_n_75f56c95.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/MT_TC_04_manh_tam_tre_gia_hoa_phu_quy_hd.webp': {
        badge: 'Ảnh 1/6 · Poster Bảng Giá HD: Tranh Mành Tăm Tre Gia Hòa Vạn Sự Hưng · Phú Quý Bạch Đầu & Tử Khí Đông Lai',
        caption: 'Tổng hợp các mẫu Tranh Mành Tăm Tre Thư Pháp Cát Tường & Tĩnh Vật Bình Gốm kèm bảng giá tại Xưởng Ngọc Tuyến – Tuyến Hoa (280.000đ – 340.000đ/m²).',
      },
      '/assets/aistudio/500735211_122100651218890917_4863974148799086607_n_1e3c454f.webp': {
        badge: 'Ảnh 2/6 · Mẫu "Gia Hòa Vạn Sự Hưng" (家和萬事興) – Hoa Mộc Lan Hồng & Chòi Trà Sơn Thủy',
        caption: 'Diềm mành đề 5 chữ thư pháp "Gia Hòa Vạn Sự Hưng" (Gia đình hòa thuận muôn việc đều hưng thịnh), bên dưới là cành mộc lan, mẫu đơn và chòi nghỉ bên sườn núi.',
      },
      '/assets/aistudio/500770872_122100651404890917_3451250273236718655_n_ba5f9648.webp': {
        badge: 'Ảnh 3/6 · Mẫu "Tử Khí Đông Lai" (紫氣東來) – Hoa Tử Đằng Tím Rủ, Cầu Đá & Thuyền Gỗ Giang Nam',
        caption: 'Giàn hoa Tử Đằng tím biếc buông rủ từ diềm mành xuống khung cảnh cầu đá vòm cổ kính và con thuyền gỗ neo đậu mặt hồ phẳng lặng — thu hút cát khí và quý nhân.',
      },
      '/assets/aistudio/500766734_122100651128890917_6452036645384295612_n_0ad0e7b1.webp': {
        badge: 'Ảnh 4/6 · Mẫu "Phú Quý Bạch Đầu" (富貴白頭) – Hoa Mẫu Đơn Hồng Phấn, Đôi Bướm & Chim Bạch Đầu Ông',
        caption: 'Đóa Mẫu Đơn hồng phấn (Bách Hoa Vương) nở rộ cùng đôi bướm lượn và cặp chim Bạch Đầu Ông đậu cành dưới, biểu trưng cho giàu sang phú quý và hạnh phúc bạc đầu.',
      },
      '/assets/aistudio/500767828_122100650486890917_3877120712230743096_n_a35fe60e.webp': {
        badge: 'Ảnh 5/6 · Bộ 3 Bức Tĩnh Vật Bình Gốm Cổ: "Gia Hòa (Mai Vàng) – Bình An (Bạch Liên) – Phú Quý (Hoa Đào)"',
        caption: 'Bộ 3 tấm mành tăm tre tông kem sáng hiện đại họa hình 3 chiếc bình gốm cổ đặt trên kệ triện, mỗi bức mang một lời chúc cát tường: Gia Hòa – Bình An – Phú Quý.',
      },
      '/assets/aistudio/500736031_122100654782890917_6223110425038700525_n_75f56c95.webp': {
        badge: 'Ảnh 6/6 · Bộ 3 Bức Đại Cảnh "Trúc Lâm Chim Sẻ & Thuyền Câu Tĩnh Lặng"',
        caption: 'Nhành trúc xanh mảnh mai vươn từ hai bên vào trung tâm cùng đàn chim sẻ và chiếc thuyền câu nhỏ phía xa, tạo cảm giác thư thái tuyệt đối cho phòng trà.',
      },
    },
    highlightTag: 'Thư Pháp Cát Tường · Gia Hòa · Phú Quý & Tam Bình Gốm',
    summary:
      'Bộ sưu tập Tranh Mành Tăm Tre Thư Pháp Cát Tường & Tĩnh Vật Phong Thủy (Mã MT-TC-04) hội tụ các tác phẩm giàu giá trị nhân văn và triết lý phương Đông: Vừa là rèm che nắng cản sáng tinh tế, vừa là bức tranh thư họa truyền tải lời chúc Gia Hòa, Bình An và Phú Quý.',
    visualAnnotations: [
      {
        label: 'Thông điệp phong thủy "Gia Hòa Vạn Sự Hưng – Phú Quý Bạch Đầu – Tử Khí Đông Lai"',
        detail: 'Mỗi bức mành đều mang một chủ đề cát tường rõ rệt, giúp gia tăng sinh khí cho phòng khách, phòng làm việc và gắn kết tình cảm gia đình.',
      },
      {
        label: 'Đa dạng phong cách từ Cổ Điển Sơn Thủy đến Hiện Đại Tối Giản (Bộ 3 Bình Gốm)',
        detail: 'Khách hàng có thể chọn bức sơn thủy truyền thống cho nhà gỗ/phòng trà cổ, hoặc bộ 3 bức Bình Gốm nền kem sáng cho căn hộ chung cư, biệt thự hiện đại.',
      },
      {
        label: 'Món quà biếu Tân Gia, Khai Trương & Mừng Thọ độc đáo, ý nghĩa',
        detail: 'Với độ bền trên 10 năm và ý nghĩa chúc phúc trang trọng, đây là món quà tặng nội thất vô cùng tinh tế dành tặng người thân, đối tác.',
      },
    ],
    specs: [
      { label: 'Mã bộ sưu tập', value: 'MT-TC-04 (Thư Pháp Gia Hòa, Phú Quý, Tử Khí Đông Lai & Tam Bình Gốm)' },
      { label: 'Chất liệu nan mành', value: 'Nan tăm tre / tăm trúc tự nhiên dệt chỉ mịn, chống cong vênh & ẩm mốc' },
      { label: 'Đơn giá tại xưởng', value: '280.000đ – 340.000đ/m² (Đã bao gồm thanh treo gỗ, diềm che & dây rút)' },
      { label: 'Ứng dụng không gian', value: 'Phòng trà, Thư phòng, Phòng khách, Phòng làm việc, Bàn thờ & Quà tân gia' },
      { label: 'Chế độ bảo hành', value: 'Bảo hành 5 năm chính hãng tại Xưởng Ngọc Tuyến – Tuyến Hoa' },
      { label: 'Liên hệ đặt hàng', value: 'ĐT/Zalo: 0989.655.388 – 0344.727.528 (Chợ Cháy, Ứng Hòa, Hà Nội)' },
    ],
    articleParagraphs: [
      'Người xưa có câu "Gia hòa vạn sự hưng" — gia đình êm ấm thuận hòa thì muôn việc ắt thành công. Khi đưa những câu chúc thư pháp cổ điển kết hợp cùng hình tượng Hoa Mẫu Đơn, Hoa Tử Đằng, Bình Gốm Cổ và Trúc Lâm lên nền Mành Tăm Tre tự nhiên, Xưởng Ngọc Tuyến đã tạo nên những tác phẩm nội thất vừa che nắng dịu mát, vừa nuôi dưỡng tâm hồn tĩnh tại.',
      'Tất cả các mẫu trong bộ sưu tập MT-TC-04 đều được Xưởng Ngọc Tuyến – Tuyến Hoa nhận đặt gia công theo kích thước riêng của từng gia đình, giao hàng toàn quốc và hỗ trợ lắp đặt tận nơi.',
    ],
    facebookPostCopy: `🎋 TRANH MÀNH TĂM TRE THƯ PHÁP CÁT TƯỜNG: GIA HÒA VẠN SỰ HƯNG · PHÚ QUÝ BẠCH ĐẦU · TỬ KHÍ ĐÔNG LAI & TAM BÌNH GỐM!
🔥 Giá tại Xưởng Ngọc Tuyến – Tuyến Hoa chỉ từ: 280.000đ – 340.000đ/m² (Giá thị trường: 420k – 500k/m²)
✨ Trọn bộ tuyệt phẩm Mành Tăm Tre Phong Thủy & Thư Phòng:
1️⃣ Mẫu "Gia Hòa Vạn Sự Hưng" (Hoa Mộc Lan hồng & Chòi trà sơn thủy): 280.000đ/m²
2️⃣ Mẫu "Tử Khí Đông Lai" (Hoa Tử Đằng tím rủ, Cầu đá & Thuyền gỗ Giang Nam): 280.000đ/m²
3️⃣ Mẫu "Phú Quý Bạch Đầu" (Hoa Mẫu Đơn hồng phấn & Đôi chim Bạch Đầu): 280.000đ/m²
4️⃣ Bộ 3 Bức Tĩnh Vật Bình Gốm Cổ "Gia Hòa – Bình An – Phú Quý": 320.000đ/m²
5️⃣ Bộ 3 Bức Đại Cảnh "Trúc Lâm Chim Sẻ & Thuyền Câu Tĩnh Lặng": 320.000đ/m²
✅ Nan tăm tre tự nhiên mịn đẹp – Tặng kèm thanh treo & ròng rọc dây kéo tự hãm – Bảo hành 5 năm!
📍 Showroom & Xưởng: Chợ Cháy, Ứng Hòa, Hà Nội
📞 Hotline / Zalo tư vấn & đặt hàng: 0989.655.388 – 0344.727.528`,
  },

  // ===========================================================================
  // 00-HERITAGE-BAMBOO-2026. BỘ ĐÔI TUYỆT TÁC MÀNH TRE TRÚC & VÁCH BÌNH PHONG CHỮ THỌ NGỌC TUYẾN (12 ẢNH):
  //   1. MT-NT-01: CÔNG TRÌNH VÁCH BÌNH PHONG TRE TRÚC CHỮ THỌ & MÀNH TRÚC ĐẠI TỰ NHÀ THỜ HỌ · TỪ ĐƯỜNG 3 GIAN · ĐÌNH CHÙA & BIỆT THỰ VEN HỒ
  //   2. MT-NT-02: BỘ SƯU TẬP MÀNH TRÚC THƯ PHÁP "PHÚC – ĐỨC" ĐẦM SEN, CHÙA MỘT CỘT, TÙNG TRÚC HẠC ĐỐI XỨNG & KHẮC TÊN THƯƠNG HIỆU RIÊNG (SALON TÓC THANH VÂN)
  // ===========================================================================
  {
    id: 'cong-trinh-vach-binh-phong-truc-chu-tho-nha-tho-ho-tu-duong-ngoc-tuyen-mtnt01',
    code: 'MT-NT-01',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom & Công Trình',
    title: 'Tuyệt Tác Vách Bình Phong Tre Trúc Chạm Chữ Thọ & Mành Trúc Đại Tự Nhà Thờ Họ · Từ Đường 3 Gian (Tùng – Liên Hoa Chữ Phúc – Trúc) · Đình Chùa & Biệt Thự Ven Hồ – Ngọc Tuyến',
    shortTitle: 'Vách Bình Phong Trúc Chữ Thọ & Mành Trúc Từ Đường 3 Gian · Biệt Thự',
    priceDisplay: '240.000đ – 650.000đ/m²',
    marketPriceRange: 'Giá thị trường: 360.000đ – 850.000đ / m²',
    marketPriceNote: 'Bộ sưu tập thực tế các công trình kiến trúc tâm linh & biệt thự cao cấp do Xưởng Mành Tre Trúc Ngọc Tuyến – Tuyến Hoa trực tiếp chế tác và thi công trọn gói: Bao gồm Hệ Vách Bình Phong & Cửa Bức Bàn Tre Trúc Chữ Thọ cho Nhà Thờ Họ – Đình Chùa, Bộ 3 bức Mành Trúc Đại Tự Từ Đường 3 Gian (Tùng Hạc – Đầm Sen Chữ Phúc 福 – Trúc Hạc) và Hệ 6 khoang Mành Trúc Đỏ Cánh Gián che nắng hành lang Biệt Thự Ven Hồ.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Mành Tre Trúc Đỏ Cánh Gián / Vàng Óng Che Nắng Hiên Nhà Gỗ & Hành Lang Biệt Thự Ven Hồ',
        marketPrice: '360.000đ – 400.000đ / m²',
        storePrice: '240.000đ – 280.000đ / m²',
        note: 'Nan trúc cật già xử lý nhiệt, sơn phủ PU 2K chống nắng mưa hướng Tây, độ bền 8–10 năm',
      },
      {
        sizeOrOption: '2. Bộ 3 Bức Mành Trúc Đại Tự Từ Đường 3 Gian (Gian Giữa Đầm Sen Chữ Phúc 福 · Hai Bên Tùng Hạc & Trúc Hạc)',
        marketPrice: '450.000đ – 520.000đ / m²',
        storePrice: '280.000đ – 320.000đ / m²',
        note: 'Nghệ nhân vẽ tay 100% đồng bộ theo khẩu độ 3 gian hoặc 5 gian nhà thờ họ, kèm ròng rọc đồng',
      },
      {
        sizeOrOption: '3. Hệ Vách Bình Phong & Cửa Bức Bàn Khung Cột Trúc Già Chạm Chữ Thọ Tròn Cổ Truyền (Đình Chùa · Từ Đường)',
        marketPrice: '750.000đ – 850.000đ / m²',
        storePrice: '450.000đ – 650.000đ / m²',
        note: 'Chế tác thủ công từ thân trúc già tuyển chọn, ghép mộng chữ Vạn – chữ Thọ tròn chuẩn kiến trúc cổ',
      },
    ],
    numericPrice: 280000,
    unitLabel: '1m² Mành Tre Trúc / Vách Bình Phong Trúc Cổ Truyền Ngọc Tuyến (Bao khảo sát & lắp đặt)',
    standardDimensions: 'Đo đạc & chế tác chuẩn theo từng khẩu độ gian thờ (3 gian, 5 gian) & hành lang biệt thự',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/MT_NT_01_cong_trinh_nha_tho_tu_duong_ngoc_tuyen_hd.webp',
    secondaryImages: [
      '/assets/aistudio/Gemini_Generated_Image_n9eggn9eggn9eggn_98e44927.webp',
      '/assets/aistudio/842422492_122116310523452474_4393011875885865224_n_d64c0603.webp',
      '/assets/aistudio/840601115_122116310565452474_6288815935226940809_n_5ce6244b.webp',
      '/assets/aistudio/MT_NT_vach_truc_chu_tho_clean_hd.webp',
      '/assets/aistudio/854835437_122118513585452474_3885401186457056246_n_114d87d9.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/MT_NT_01_cong_trinh_nha_tho_tu_duong_ngoc_tuyen_hd.webp': {
        badge: 'Ảnh 1/6 · Bảng Giá & Tổng Hợp Công Trình Nhà Thờ Họ · Từ Đường · Biệt Thự Ngọc Tuyến',
        caption: 'Thiết kế HD sang trọng tổng hợp 4 hạng mục tiêu biểu kèm bảng giá niêm yết tại Xưởng Tre Trúc Ngọc Tuyến (ĐT/Zalo: 0989.655.388 – 0344.727.528).',
      },
      '/assets/aistudio/Gemini_Generated_Image_n9eggn9eggn9eggn_98e44927.webp': {
        badge: 'Ảnh 2/6 · Hồ Sơ 06 Đại Công Trình "Ngọc Tuyến – Mành Che Nắng" Đình Chùa & Từ Đường',
        caption: 'Toàn cảnh 6 công trình thực tế lắp đặt hệ Vách Bình Phong Cửa Bức Bàn Tre Trúc Chữ Thọ tại các ngôi Chùa cổ, Nhà Thờ Họ 5 gian và Từ Đường gia tộc.',
      },
      '/assets/aistudio/842422492_122116310523452474_4393011875885865224_n_d64c0603.webp': {
        badge: 'Ảnh 3/6 · Từ Đường 3 Gian Mái Ngói Đỏ: Bộ 3 Bức Tùng – Đầm Sen Chữ Phúc (福) – Trúc Hạc',
        caption: 'Bố cục đăng đối hoàn mỹ cho Nhà Thờ Họ 3 gian: Gian chính giữa rực rỡ bức Đầm Sen Hồng nâng chữ Phúc (福) vàng kim, hai gian tả hữu là Tùng Hạc & Trúc Hạc.',
      },
      '/assets/aistudio/840601115_122116310565452474_6288815935226940809_n_5ce6244b.webp': {
        badge: 'Ảnh 4/6 · Vách Bình Phong Khung Cột Trúc Chạm Chữ Thọ Tròn Kết Hợp Mành Tranh Hai Bên',
        caption: 'Sự giao hòa đẳng cấp giữa bộ Vách Bình Phong cột trúc cật già chạm chữ Thọ tròn ở gian trung tâm và đôi mành trúc vẽ tranh Tùng Hạc có dây kéo ở hai gian bên.',
      },
      '/assets/aistudio/MT_NT_vach_truc_chu_tho_clean_hd.webp': {
        badge: 'Ảnh 5/6 · Cận Cảnh Vách Bình Phong Tre Trúc Chạm Chữ Thọ & Hoa Văn Chữ Vạn Cổ Truyền',
        caption: 'Từng thân trúc già thẳng tắp được xử lý chống mối mọt, soi rãnh và ghép mộng thủ công tạo hình chữ Thọ tròn ở tâm điểm cùng ô thoáng chữ Vạn tinh xảo.',
      },
      '/assets/aistudio/854835437_122118513585452474_3885401186457056246_n_114d87d9.webp': {
        badge: 'Ảnh 6/6 · Hệ 06 Khoang Mành Trúc Đỏ Cánh Gián Che Nắng Hành Lang Biệt Thự Ven Hồ',
        caption: 'Lắp đặt đồng bộ 6 tấm mành trúc phủ sơn đỏ cánh gián dọc hành lang biệt thự ven hồ có lan can sắt mỹ thuật, vừa cản nắng gắt vừa tôn vẻ quý phái.',
      },
    },
    highlightTag: 'Tuyệt Tác Kiến Trúc · Từ Đường · Đình Chùa & Biệt Thự',
    summary:
      'Bộ hồ sơ ảnh thực tế khẳng định vị thế dẫn đầu của Xưởng Mành Tre Trúc Ngọc Tuyến – Tuyến Hoa trong lĩnh vực chế tác Vách Bình Phong Tre Trúc Chữ Thọ và Mành Trúc Đại Tự cho Nhà Thờ Họ, Từ Đường 3 gian – 5 gian, Đình Chùa cổ tự và Biệt Thự sân vườn ven hồ.',
    visualAnnotations: [
      {
        label: 'Bố cục Tam Đa "Tùng – Liên Hoa Chữ Phúc (福) – Trúc" cho Từ Đường 3 Gian (Ảnh 3)',
        detail:
          'Gian giữa treo bức đại tự Đầm Sen Hồng nâng chữ Phúc (福) tròn viền triện vàng kim tụ vượng khí; gian trái vẽ Tùng Hạc Diên Niên, gian phải vẽ Trúc Hạc Bình An tạo thế phong thủy vững chãi, tôn nghiêm.',
      },
      {
        label: 'Nghệ thuật chế tác Vách Bình Phong & Cửa Bức Bàn Khung Cột Trúc Chữ Thọ (Ảnh 2, 4 & 5)',
        detail:
          'Sử dụng 100% thân trúc cật già đanh chắc làm khung cột chịu lực, kết hợp nan trúc vót mịn xếp dọc và phù điêu Chữ Thọ tròn – Chữ Vạn ở chính tâm, thay thế hoàn hảo cho cửa bức bàn gỗ với chi phí tiết kiệm một nửa.',
      },
      {
        label: 'Hệ 6 khoang Mành Trúc Đỏ Cánh Gián cho Biệt Thự Ven Hồ & Hiên Nhà Cổ (Ảnh 6)',
        detail:
          'Phủ sơn PU 2K màu đỏ cánh gián sang trọng, chịu nắng mưa trực tiếp bên mặt hồ mà không cong vênh, giữ cho hành lang biệt thự luôn mát rượi và kín đáo.',
      },
    ],
    specs: [
      { label: 'Mã bộ sưu tập', value: 'MT-NT-01 (Công Trình Từ Đường · Đình Chùa · Biệt Thự Ngọc Tuyến – 06 Ảnh)' },
      { label: 'Mành trúc đỏ biệt thự', value: '240.000đ – 280.000đ / m² (Giá TT: 360.000đ/m² · Bền 8–10 năm)' },
      { label: 'Mành tranh Từ Đường 3 gian', value: '280.000đ – 320.000đ / m² (Bộ 3 bức Tùng – Sen Phúc – Trúc vẽ tay)' },
      { label: 'Vách bình phong Chữ Thọ', value: '450.000đ – 650.000đ / m² (Chế tác thủ công cột trúc già theo kích thước gian)' },
      { label: 'Khảo sát & Bảo hành', value: 'Miễn phí đo đạc & lắp đặt tận nơi · Bảo hành 5 năm (ĐT/Zalo: 0989.655.388)' },
    ],
    articleParagraphs: [
      'Với những công trình tâm linh mang giá trị truyền đời như Nhà Thờ Họ, Từ Đường gia tộc, Đình Chùa hay các căn Biệt Thự nhà vườn truyền thống, việc lựa chọn hệ mành che nắng và vách bình phong không chỉ đòi hỏi độ bền vượt thời gian mà còn phải đạt chuẩn mực cao nhất về thẩm mỹ phong thủy Á Đông.',
      'Tại Xưởng Mành Tre Trúc Ngọc Tuyến – Tuyến Hoa, mỗi công trình đều được đo đạc tỉ mỉ theo thước Lỗ Ban và khẩu độ từng gian cột. Từ bộ 3 bức mành tranh "Tùng – Liên Hoa Chữ Phúc (福) – Trúc" che hiên Từ Đường 3 gian, hệ Vách Bình Phong khung cột trúc chạm Chữ Thọ tròn uy nghiêm, cho tới dãy 6 khoang mành trúc đỏ cánh gián ven hồ – tất cả đều toát lên khí chất sang trọng, cổ kính và trường tồn.'
    ],
    facebookPostCopy:
      '🏯🎋 [TUYỆT TÁC KIẾN TRÚC TÂM LINH & BIỆT THỰ] VÁCH BÌNH PHONG TRE TRÚC CHỮ THỌ & MÀNH TRÚC ĐẠI TỰ NHÀ THỜ HỌ – TỪ ĐƯỜNG 3 GIAN – ĐÌNH CHÙA | XƯỞNG NGỌC TUYẾN! 🐉✨\n' +
      '--------------------------------------------\n' +
      '🌟 Tự hào là đơn vị trực tiếp chế tác và thi công hàng trăm công trình Từ Đường, Nhà Thờ Họ, Đình Chùa và Biệt Thự Nhà Vườn trên toàn miền Bắc, Xưởng Mành Tre Trúc Ngọc Tuyến – Tuyến Hoa xin trân trọng giới thiệu các hạng mục cao cấp nhất:\n' +
      '🙏 1. BỘ 3 BỨC MÀNH TRÚC ĐẠI TỰ TỪ ĐƯỜNG 3 GIAN (TÙNG – SEN PHÚC – TRÚC):\n' +
      '   • Gian chính giữa: Đầm Sen Hồng nâng chữ PHÚC (福) tròn viền triện vàng kim rực rỡ\n' +
      '   • Hai gian tả hữu: Tùng Hạc Diên Niên & Trúc Hạc Bình An đăng đối, tụ khí lành cho từ đường\n' +
      '   👉 Đơn giá tại xưởng: Chỉ 280.000đ – 320.000đ / m² (Đã gồm con lăn ròng rọc & công lắp)\n' +
      '🏛️ 2. HỆ VÁCH BÌNH PHONG & CỬA BỨC BÀN KHUNG CỘT TRÚC CHẠM CHỮ THỌ TRÒN:\n' +
      '   • Chế tác thủ công 100% từ thân trúc cật già thẳng tắp, chạm chữ Thọ tròn & hoa văn chữ Vạn\n' +
      '   • Lắp đặt uy nghiêm cho Chùa, Đền, Nhà Thờ Họ 3 gian – 5 gian cổ truyền\n' +
      '   👉 Đơn giá chế tác theo gian: 450.000đ – 650.000đ / m² (Giá TT: 750k–850k/m²)\n' +
      '🏡 3. MÀNH TRÚC ĐỎ CÁNH GIÁN CHE NẮNG HÀNH LANG BIỆT THỰ VEN HỒ & NHÀ GỖ:\n' +
      '   • Sơn phủ PU 2K chống nắng mưa hướng Tây, bền màu 8–10 năm\n' +
      '   👉 Đơn giá tại xưởng: Chỉ 240.000đ – 280.000đ / m²\n' +
      '🚛 Khảo sát, đo đạc và lắp đặt hoàn thiện tận nơi – Bảo hành uy tín 5 năm!\n' +
      '📞 Gọi/Zalo tư vấn & báo giá trực tiếp: 0989.655.388 – 0344.727.528 (Ngọc Tuyến – Tuyến Hoa)!',
  },
  {
    id: 'bo-suu-tap-manh-truc-thu-phap-phuc-duc-chua-mot-cot-tung-truc-hac-mtnt02',
    code: 'MT-NT-02',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom & Công Trình',
    title: 'Bộ Sưu Tập Mành Trúc Nghệ Thuật Vẽ Tay Cao Cấp: Cặp Đầm Sen Thư Pháp "Phúc – Đức" · Danh Thắng Chùa Một Cột · Bộ Đôi Tùng Trúc Hạc Đối Xứng & Khắc Tên Thương Hiệu Riêng (Salon Tóc Thanh Vân)',
    shortTitle: 'Mành Trúc Thư Pháp Phúc – Đức · Chùa Một Cột & Khắc Tên Riêng',
    priceDisplay: '280.000đ – 320.000đ/m²',
    marketPriceRange: 'Giá thị trường: 420.000đ – 520.000đ / m²',
    marketPriceNote: 'Tuyển tập 06 tác phẩm Mành Tre Trúc vẽ tay sơn dầu nghệ thuật vừa hoàn thiện tại Xưởng Ngọc Tuyến – Tuyến Hoa: Gồm cặp mành nâu trầm Đầm Sen Hồng thư pháp vàng kim "PHÚC" – "ĐỨC", bức danh thắng "Chùa Một Cột – Liên Hoa Đài", cặp tranh mành treo tường đối xứng "Tùng Hạc – Trúc Hạc", bộ ghép đôi đại cảnh "Tùng Trúc Hạc Hội Tụ", bức "Trúc Lâm Sơn Thủy" và mẫu thiết kế tên thương hiệu riêng "Salon Tóc Thanh Vân".',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Mành Trúc Đầm Sen Thư Pháp "PHÚC" · "ĐỨC", "Chùa Một Cột", "Tùng Trúc Hạc Hội Tụ" & "Trúc Lâm Sơn Thủy"',
        marketPrice: '420.000đ – 450.000đ / m²',
        storePrice: '280.000đ / m²',
        note: 'Vẽ tay sơn dầu đa lớp trên nền trúc nâu cánh gián, kèm đầy đủ thanh treo & ròng rọc kéo',
      },
      {
        sizeOrOption: '2. Bộ Đôi 02 Bức Tranh Mành Trúc Treo Tường Đối Xứng "Tùng Hạc Trường Xuân – Trúc Hạc Diên Niên"',
        marketPrice: '1.450.000đ / cặp 2 bức',
        storePrice: '950.000đ / cặp 2 bức',
        note: 'Hoàn thiện nẹp gỗ hai đầu & dây đồng treo tường trang trí phòng khách, phòng thờ, phòng trà',
      },
      {
        sizeOrOption: '3. Mành Trúc Vẽ Tranh Phong Thủy Kèm Khắc Tên Thương Hiệu / Biểu Tượng Riêng (Như Mẫu "Salon Tóc Thanh Vân")',
        marketPrice: '480.000đ – 520.000đ / m²',
        storePrice: '300.000đ – 320.000đ / m²',
        note: 'Miễn phí thiết kế chữ thư pháp & biểu tượng ngành nghề (Salon tóc, Spa, Phòng trà, Nhà hàng)',
      },
    ],
    numericPrice: 280000,
    unitLabel: '1m² Mành Trúc Nghệ Thuật Vẽ Tay Sơn Dầu (Hoặc 950.000đ/cặp tranh đôi)',
    standardDimensions: 'Đủ mọi kích thước cửa sổ, cửa chính, gian thờ (Rộng 1,0m – 4,0m × Cao theo yêu cầu)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/MT_NT_02_manh_truc_phuc_duc_chua_mot_cot_hd.webp',
    secondaryImages: [
      '/assets/aistudio/870853899_122120622951452474_5205984175702478395_n_b6c310c0.webp',
      '/assets/aistudio/884248146_122120622945452474_6926611193855207442_n_a0bdc48f.webp',
      '/assets/aistudio/850377391_122117699481452474_5565931910353882378_n_c9a41c5a.webp',
      '/assets/aistudio/840419467_122116368951452474_7553969230243714643_n_d263ae98.webp',
      '/assets/aistudio/860180872_122119307565452474_8154266768295247578_n_913eab7e.webp',
      '/assets/aistudio/863444160_122119307577452474_9091571183187625771_n_3adffd96.webp',
      '/assets/aistudio/839936573_122116369563452474_6804773238405536847_n_4f5c9990.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/MT_NT_02_manh_truc_phuc_duc_chua_mot_cot_hd.webp': {
        badge: 'Ảnh 1/8 · Bảng Giá & Tổng Hợp 06 Tuyệt Tác Mành Trúc Thư Pháp Phúc – Đức · Chùa Một Cột',
        caption: 'Banner HD tổng hợp trọn bộ 6 mẫu mành trúc vẽ tay sơn dầu mới nhất kèm bảng giá niêm yết tại Xưởng Ngọc Tuyến – Tuyến Hoa.',
      },
      '/assets/aistudio/870853899_122120622951452474_5205984175702478395_n_b6c310c0.webp': {
        badge: 'Ảnh 2/8 · Mành Trúc Nâu Trầm Vẽ Đầm Sen Hồng & Thư Pháp Vàng Kim Chữ "PHÚC"',
        caption: 'Nét bút thư pháp chữ "Phúc" vàng rực bay bổng phía trên đầm sen hồng nở rộ và lá sen xanh mướt, mang lại phúc khí viên mãn cho gia đình.',
      },
      '/assets/aistudio/884248146_122120622945452474_6926611193855207442_n_a0bdc48f.webp': {
        badge: 'Ảnh 3/8 · Mành Trúc Nâu Trầm Vẽ Đầm Sen Hồng & Thư Pháp Vàng Kim Chữ "ĐỨC"',
        caption: 'Tác phẩm "Đầm Sen Chữ Đức" kết hợp hoàn hảo cùng bức chữ Phúc tạo thành bộ đôi "Phúc – Đức" treo gian thờ gia tiên hoặc phòng khách lớn.',
      },
      '/assets/aistudio/850377391_122117699481452474_5565931910353882378_n_c9a41c5a.webp': {
        badge: 'Ảnh 4/8 · Mành Trúc Vẽ Danh Thắng "Chùa Một Cột – Liên Hoa Đài" Cổ Kính',
        caption: 'Tái hiện sống động biểu tượng văn hóa ngàn năm Thăng Long – Hà Nội với mái chùa cong đỏ uy nghi trên trụ đá giữa hồ nước và hàng cau xanh.',
      },
      '/assets/aistudio/840419467_122116368951452474_7553969230243714643_n_d263ae98.webp': {
        badge: 'Ảnh 5/8 · Bộ Đôi 02 Bức Tranh Mành Trúc Treo Tường Đối Xứng "Trúc Hạc – Tùng Hạc"',
        caption: 'Cặp tranh mành trúc treo đối xứng dưới ánh đèn vàng ấm áp: Bên trái là khóm trúc xanh & đôi hạc trắng, bên phải là tùng cổ thụ & mặt trời đỏ.',
      },
      '/assets/aistudio/860180872_122119307565452474_8154266768295247578_n_913eab7e.webp': {
        badge: 'Ảnh 6/8 · Bộ Ghép Đôi 02 Tấm Mành Khổ Lớn "Đại Cảnh Tùng Trúc Hạc Hội Tụ"',
        caption: 'Hai tấm mành trúc khổ lớn ghép liền mạch tại xưởng tạo nên bức đại cảnh Tùng – Trúc – Hạc hùng vĩ dùng cho hiên nhà chính hoặc sảnh lớn.',
      },
      '/assets/aistudio/863444160_122119307577452474_9091571183187625771_n_3adffd96.webp': {
        badge: 'Ảnh 7/8 · Mành Trúc Vẽ Tranh "Trúc Lâm Sơn Thủy – Núi Non Trùng Điệp"',
        caption: 'Khóm trúc quân tử xanh biếc vươn lên bên ghềnh đá và dãy núi non ẩn hiện trong mây trắng, mang lại cảm giác thư thái, tĩnh tại.',
      },
      '/assets/aistudio/839936573_122116369563452474_6804773238405536847_n_4f5c9990.webp': {
        badge: 'Ảnh 8/8 · Thiết Kế & Vẽ Tên Thương Hiệu Riêng: Mẫu "Salon Tóc Thanh Vân"',
        caption: 'Bức mành trúc Trúc Hạc được nghệ nhân Ngọc Tuyến vẽ nổi tên thương hiệu "Salon Tóc Thanh Vân" và biểu tượng cây kéo vàng kim cực kỳ sang trọng.',
      },
    },
    highlightTag: 'Vẽ Tay Sơn Dầu · Đầm Sen Phúc Đức & Khắc Tên Riêng',
    summary:
      'Mỗi tấm mành tre trúc tại Xưởng Ngọc Tuyến – Tuyến Hoa là một tác phẩm hội họa độc bản được người nghệ nhân vẽ tay trực tiếp bằng sơn dầu cao cấp lên nền nan trúc cật già: Từ cặp Đầm Sen thư pháp "Phúc – Đức", danh thắng "Chùa Một Cột", bộ đôi "Tùng Hạc – Trúc Hạc" cho đến dịch vụ khắc họa tên riêng cho Salon, Spa, Phòng Trà.',
    visualAnnotations: [
      {
        label: 'Bộ đôi Mành Trúc Đầm Sen Thư Pháp Vàng Kim "PHÚC" & "ĐỨC" (Ảnh 2 & Ảnh 3)',
        detail:
          'Trên nền mành trúc màu nâu cánh gián trầm ấm, từng đóa sen hồng mãn khai và nụ sen chúm chím nâng đỡ chữ "Phúc" và chữ "Đức" viết theo lối thư pháp vàng rực, gửi gắm đạo lý uống nước nhớ nguồn.',
      },
      {
        label: 'Tranh Mành Danh Thắng "Chùa Một Cột" & Đại Cảnh "Tùng Trúc Hạc" (Ảnh 4, 5, 6 & 7)',
        detail:
          'Đường cọ tỉ mỉ khắc họa mái đao cong vút của Chùa Một Cột cùng thế đứng hiên ngang của cây Tùng cổ thụ, khóm Trúc xanh và đàn Hạc tiên biểu trưng cho trường thọ, thanh cao.',
      },
      {
        label: 'Chế tác Mành Trúc Biển Hiệu Độc Bản theo yêu cầu – Mẫu "Salon Tóc Thanh Vân" (Ảnh 8)',
        detail:
          'Khách hàng làm Salon Tóc, Spa dưỡng sinh, Quán Trà đạo, Nhà hàng được xưởng miễn phí thiết kế tên thương hiệu và biểu tượng riêng (như chiếc kéo vàng Salon Tóc Thanh Vân) hài hòa ngay trên bức tranh phong thủy.',
      },
    ],
    specs: [
      { label: 'Mã bộ sưu tập', value: 'MT-NT-02 (Mành Trúc Thư Pháp Phúc Đức · Chùa Một Cột · Tùng Trúc Hạc – 08 Ảnh)' },
      { label: 'Đơn giá mành tranh', value: '280.000đ / m² (Đầm Sen Phúc – Đức, Chùa Một Cột, Tùng Trúc Hạc, Sơn Thủy)' },
      { label: 'Cặp tranh đôi treo tường', value: '950.000đ / cặp 2 bức đối xứng (Tùng Hạc Trường Xuân – Trúc Hạc Diên Niên)' },
      { label: 'Mành vẽ tên & logo riêng', value: '300.000đ – 320.000đ / m² (Miễn phí thiết kế tên cửa hàng, Salon, Spa)' },
      { label: 'Chất liệu & Phụ kiện', value: 'Nan trúc cật già sơn PU + Sơn dầu vẽ tay bền màu 10 năm + Ròng rọc kéo' },
    ],
    articleParagraphs: [
      'Không chỉ đơn thuần là tấm rèm che nắng cản gió, bộ sưu tập Mành Trúc Nghệ Thuật Vẽ Tay (Mã MT-NT-02) của Xưởng Ngọc Tuyến – Tuyến Hoa nâng tầm không gian sống thành một phòng thưởng lãm nghệ thuật Á Đông đích thực. Từng nan trúc cật già được xử lý nhẵn mịn, phủ nền nâu trầm cổ điển trước khi các họa sĩ lành nghề điểm tô từng cánh sen hồng, nét bút thư pháp "Phúc – Đức" hay mái chùa Một Cột.',
      'Đặc biệt, Xưởng Ngọc Tuyến nhận chế tác mành trúc khắc tên thương hiệu và biểu tượng riêng theo yêu cầu – tiêu biểu như tác phẩm "Salon Tóc Thanh Vân" kết hợp khóm trúc xanh, cánh hạc trắng cùng hình ảnh cây kéo vàng nghệ thuật, tạo điểm nhấn sang trọng và thu hút tài lộc cho cửa tiệm.'
    ],
    facebookPostCopy:
      '🪷🎋 [TUYỆT TÁC MÀNH TRÚC VẼ TAY NGHỆ THUẬT] ĐẦM SEN THƯ PHÁP "PHÚC – ĐỨC" · CHÙA MỘT CỘT · TÙNG TRÚC HẠC & VẼ TÊN THƯƠNG HIỆU RIÊNG! 🖌️✨\n' +
      '--------------------------------------------\n' +
      '🌟 Ngắm nhìn trọn bộ 06 tuyệt phẩm Mành Tre Trúc vẽ tay sơn dầu vừa xuất xưởng tại Xưởng Tre Trúc Ngọc Tuyến – Tuyến Hoa, từng đường nét đều sắc sảo và có hồn như một bức tranh lụa cổ:\n' +
      '🪷 1. CẶP MÀNH ĐẦM SEN HỒNG THƯ PHÁP VÀNG KIM "PHÚC" – "ĐỨC":\n' +
      '   • Treo phòng thờ gia tiên, từ đường hoặc phòng khách lớn giúp tụ phúc đức, che nắng chắn gió lùa cực tốt.\n' +
      '🏯 2. MÀNH TRANH DANH THẮNG "CHÙA MỘT CỘT – LIÊN HOA ĐÀI":\n' +
      '   • Biểu tượng văn hóa ngàn năm Thăng Long cổ kính, sang trọng và thanh tịnh.\n' +
      '🦢 3. BỘ ĐÔI TRANH MÀNH ĐỐI XỨNG & ĐẠI CẢNH "TÙNG – TRÚC – HẠC HỘI TỤ":\n' +
      '   • Có cả bản cặp 2 bức treo tường đối xứng (950.000đ/cặp) và bản ghép đôi khổ lớn che hiên nhà.\n' +
      '✂️ 4. NHẬN VẼ TÊN THƯƠNG HIỆU & LOGO RIÊNG (NHƯ MẪU "SALON TÓC THANH VÂN"):\n' +
      '   • Thiết kế riêng tên Salon Tóc, Spa, Phòng Trà, Nhà Hàng kết hợp tranh phong thủy chiêu tài lộc!\n' +
      '💰 BẢNG GIÁ GỐC TẠI XƯỞNG NGỌC TUYẾN (Tặng kèm con lăn ròng rọc & dây kéo):\n' +
      '   👉 Mành trúc vẽ tranh Phúc – Đức / Chùa Một Cột / Tùng Trúc Hạc: Chỉ 280.000đ / m² (Giá TT: 420k/m²)\n' +
      '   👉 Cặp 2 bức tranh mành Tùng – Trúc Hạc treo tường: Chỉ 950.000đ / cặp\n' +
      '   👉 Mành trúc vẽ tên thương hiệu & logo riêng: Chỉ 300.000đ – 320.000đ / m²\n' +
      '📞 Gọi/Zalo đặt mành theo kích thước riêng: 0989.655.388 – 0344.727.528 (Ngọc Tuyến – Tuyến Hoa)!',
  },
  // ===========================================================================
  // 00-PRICE-FILLED-2026. BỘ BÀI ĐĂNG ĐÃ ĐIỀN ĐẦY ĐỦ BẢNG GIÁ THEO KÍCH THƯỚC:
  //   1. DLX-VK-01: BẢNG GIÁ ĐỆM LÒ XO TÚI ĐỘC LẬP VIKOSAN STANDARD 3 SAO (3*22) · 5 SAO (5*22) & VIP D'LUXE (VIP*30)
  //   2. CGL-EU-01: SET GA GỐI LỤA TENCEL EU (EUMD05–18), CHẦN BÔNG TỔ ONG & BỘ ĐŨI XƯỚC 5 MÓN (390K – 950K)
  //   3. CGL-DW-01: BỘ CHĂN GA GỐI LỤA TENCEL DREAM WORLD THÊU NHÀNH TRÚC 6 MÀU (1.350.000Đ/BỘ)
  // ===========================================================================
  {
    id: 'bang-gia-dem-lo-xo-tui-doc-lap-vikosan-3sao-5sao-vip-dluxe-dlxvk01',
    code: 'DLX-VK-01',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Bảng Giá Đệm Lò Xo Túi Độc Lập Vikosan Chính Hãng (Bảo Hành 7 Năm): Dòng Standard 3 Sao (3*22 Dày 22cm) · Standard 5 Sao (5*22 Dày 22cm) & VIP 5 Sao D\'luxe (VIP*30 Dày 30cm)',
    shortTitle: 'Bảng Giá Đệm Lò Xo Túi Vikosan 3 Sao · 5 Sao · VIP D\'luxe',
    priceDisplay: '3.480.000đ – 8.990.000đ',
    marketPriceRange: 'Giá niêm yết hãng Vikosan: 4.980.000đ – 12.900.000đ / tấm',
    marketPriceNote: 'Đã điền đầy đủ bảng giá niêm yết nhà máy Vikosan và giá chiết khấu 30% tại Đại Lý Cấp 1 Tuyến Hoa cho cả 3 dòng Đệm Lò Xo Túi Độc Lập Vikosan (Standard 3*22 dày 22cm, Standard 5*22 dày 22cm, VIP***** D\'luxe dày 30cm) và Đệm Bông Ép Vikosan theo đúng 5 kích thước giường tiêu chuẩn.',
    marketPriceTiers: [
      {
        sizeOrOption: 'Vikosan Standard 3 Sao (3*22 · Dày 22cm): 1m6×2m: 4.450.000đ | 1m8×2m: 4.890.000đ',
        marketPrice: '6.390.000đ – 6.990.000đ',
        storePrice: '4.450.000đ – 4.890.000đ',
        note: 'Cỡ 1m2×1m9: 3.480k (Hãng 4.980k) · 1m5×1m9: 4.050k · 2m0×2m2: 5.380k (Hãng 7.690k)',
      },
      {
        sizeOrOption: 'Vikosan Standard 5 Sao (5*22 · Dày 22cm): 1m6×2m: 5.800.000đ | 1m8×2m: 6.150.000đ',
        marketPrice: '8.290.000đ – 8.790.000đ',
        storePrice: '5.800.000đ – 6.150.000đ',
        note: 'Cỡ 1m2×1m9: 4.330k (Hãng 6.190k) · 1m5×1m9: 5.240k · 2m0×2m2: 6.600k (Hãng 9.450k)',
      },
      {
        sizeOrOption: 'Vikosan VIP 5 Sao D\'luxe (VIP*30 · Dày 30cm): 1m6×2m: 6.660.000đ | 1m8×2m: 7.350.000đ',
        marketPrice: '9.525.000đ – 10.500.000đ',
        storePrice: '6.660.000đ – 7.350.000đ',
        note: 'Cỡ 1m2×1m9: 6.080k · 1m5×1m9: 6.330k · 2m0×2m2: 8.990k (Giá hãng 12.900.000đ)',
      },
      {
        sizeOrOption: 'Đệm Bông Ép Gấp 3 Vikosan Chính Hãng: 1m6×2m: 1.690.000đ | 1m8×2m: 1.890.000đ',
        marketPrice: '2.450.000đ – 2.750.000đ',
        storePrice: '1.690.000đ – 1.890.000đ',
        note: 'Cỡ 1m2×1m9: 1.350k · 1m5×1m9: 1.550k · 2m0×2m2: 2.250k (Bảo hành 5 năm)',
      },
    ],
    numericPrice: 4450000,
    unitLabel: '1 tấm Đệm Lò Xo Túi Độc Lập Vikosan chính hãng (Chiết khấu 30% · Bảo hành 7 năm)',
    standardDimensions: 'Đủ 5 cỡ: 120×190cm | 150×190cm | 160×200cm | 180×200cm | 200×220cm (Dày 22cm & 30cm)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/DLX_VK_01_bang_gia_dem_lo_xo_vikosan_hd.webp',
    secondaryImages: [
      '/assets/aistudio/DLX_VK_02_vikosan_standard_3sao_5sao_hd.webp',
      '/assets/aistudio/DLX_VK_03_vikosan_vip_dluxe_30cm_hd.webp',
      '/assets/aistudio/IMG_5415_deebcd3c.webp',
      '/assets/aistudio/IMG_5416_0a1f5739.webp',
      '/assets/aistudio/IMG_5422_465eefd4.webp',
      '/assets/aistudio/IMG_5408_6fe9b9bd.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/DLX_VK_01_bang_gia_dem_lo_xo_vikosan_hd.webp': {
        badge: 'Ảnh 1/7 · Bảng Giá Tổng Hợp Đệm Lò Xo Túi Độc Lập Vikosan 3 Sao · 5 Sao · VIP D\'luxe',
        caption: 'Điền sẵn giá chiết khấu 30% tại Tuyến Hoa: Standard 3 Sao (3,48Tr–4,89Tr), Standard 5 Sao (4,33Tr–6,15Tr) và VIP 5 Sao D\'luxe dày 30cm (6,33Tr–8,99Tr).',
      },
      '/assets/aistudio/DLX_VK_02_vikosan_standard_3sao_5sao_hd.webp': {
        badge: 'Ảnh 2/7 · Bảng Giá Chi Tiết Từng Cỡ: Vikosan Standard 3 Sao (3*22) & 5 Sao (5*22)',
        caption: 'Đối chiếu trực tiếp Giá Hãng và Giá Tuyến Hoa cho 5 kích thước từ 120×190×22cm đến 200×220×22cm.',
      },
      '/assets/aistudio/DLX_VK_03_vikosan_vip_dluxe_30cm_hd.webp': {
        badge: 'Ảnh 3/7 · Bảng Giá Chi Tiết Vikosan VIP 5 Sao D\'luxe (Dày 30cm) & Đệm Bông Ép Vikosan',
        caption: 'Bản thượng hạng 3 viền EuroTop dày 30cm (6.080.000đ – 8.990.000đ) và bảng giá Đệm Bông Ép Gấp 3 Vikosan (1.350.000đ – 2.250.000đ).',
      },
      '/assets/aistudio/IMG_5415_deebcd3c.webp': {
        badge: 'Ảnh 4/7 · Thực Tế Đệm Lò Xo Túi Độc Lập Standard 3 Sao (Dày 22cm)',
        caption: 'Mặt đệm chần gấm trắng kháng khuẩn họa tiết lục giác, thành đệm bọc nỉ xám nâu chần múi dọc sang trọng.',
      },
      '/assets/aistudio/IMG_5416_0a1f5739.webp': {
        badge: 'Ảnh 5/7 · Thực Tế Đệm Lò Xo Túi Độc Lập Standard 5 Sao (Dày 22cm · Pillow Top)',
        caption: 'Tích hợp lớp Pillow Top êm ái phía trên hệ lò xo túi độc lập mật độ cao, triệt tiêu hoàn toàn rung động khi người nằm cạnh xoay mình.',
      },
      '/assets/aistudio/IMG_5422_465eefd4.webp': {
        badge: 'Ảnh 6/7 · Thực Tế Đệm Lò Xo Túi VIP 5 Sao D\'luxe (VIP*30 Dày 30cm Thượng Hạng)',
        caption: 'Thiết kế 3 viền hoàng gia bề thế dày 30cm kết hợp lớp EuroTop cao su và Foam đàn hồi kép chuẩn khách sạn 5 sao.',
      },
      '/assets/aistudio/IMG_5408_6fe9b9bd.webp': {
        badge: 'Ảnh 7/7 · Cận Cảnh Hệ Thống Lõi Lò Xo Túi Độc Lập & Kho Đệm Xuất Xưởng',
        caption: 'Hàng nghìn con lò xo thép cacbon chống gỉ được bọc trong từng túi vải không dệt độc lập, bảo hành chính hãng 7 năm.',
      },
    },
    highlightTag: 'Bảng Giá Điền Sẵn · Chiết Khấu 30% Vikosan',
    summary:
      'Bảng báo giá chính thức đã điền đầy đủ từng kích thước cho 3 dòng Đệm Lò Xo Túi Độc Lập Vikosan chính hãng (Bảo hành 7 năm): Standard 3 Sao (Mã 3*22 dày 22cm: từ 3.480.000đ), Standard 5 Sao (Mã 5*22 dày 22cm: từ 4.330.000đ) và VIP 5 Sao D\'luxe (Mã VIP*30 dày 30cm: từ 6.080.000đ) – Chiết khấu trực tiếp 30% tại Showroom Tuyến Hoa.',
    visualAnnotations: [
      {
        label: '1. Bảng giá Vikosan Standard 3 Sao (Mã 3*22 – Dày 22cm – Bảo hành 7 năm)',
        detail:
          '120×190cm: 3.480.000đ (Giá hãng 4.980.000đ) | 150×190cm: 4.050.000đ (Hãng 5.790.000đ) | 160×200cm: 4.450.000đ (Hãng 6.390.000đ) | 180×200cm: 4.890.000đ (Hãng 6.990.000đ) | 200×220cm: 5.380.000đ (Hãng 7.690.000đ).',
      },
      {
        label: '2. Bảng giá Vikosan Standard 5 Sao (Mã 5*22 – Dày 22cm – Bảo hành 7 năm)',
        detail:
          '120×190cm: 4.330.000đ (Giá hãng 6.190.000đ) | 150×190cm: 5.240.000đ (Hãng 7.490.000đ) | 160×200cm: 5.800.000đ (Hãng 8.290.000đ) | 180×200cm: 6.150.000đ (Hãng 8.790.000đ) | 200×220cm: 6.600.000đ (Hãng 9.450.000đ).',
      },
      {
        label: '3. Bảng giá Vikosan VIP***** D\'luxe (Mã VIP*30 – Dày 30cm Thượng Hạng)',
        detail:
          '120×190cm: 6.080.000đ (Giá hãng 8.690.000đ) | 150×190cm: 6.330.000đ (Hãng 9.050.000đ) | 160×200cm: 6.660.000đ (Hãng 9.525.000đ) | 180×200cm: 7.350.000đ (Hãng 10.500.000đ) | 200×220cm: 8.990.000đ (Hãng 12.900.000đ).',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'DLX-VK-01 (Bảng Giá Đệm Lò Xo Túi Độc Lập Vikosan 3 Sao · 5 Sao · VIP D\'luxe)' },
      { label: 'Giá Standard 3 Sao (22cm)', value: '1m2: 3,48Tr | 1m5: 4,05Tr | 1m6: 4,45Tr | 1m8: 4,89Tr | 2m2: 5,38Tr' },
      { label: 'Giá Standard 5 Sao (22cm)', value: '1m2: 4,33Tr | 1m5: 5,24Tr | 1m6: 5,80Tr | 1m8: 6,15Tr | 2m2: 6,60Tr' },
      { label: 'Giá VIP 5 Sao D\'luxe (30cm)', value: '1m2: 6,08Tr | 1m5: 6,33Tr | 1m6: 6,66Tr | 1m8: 7,35Tr | 2m2: 8,99Tr' },
      { label: 'Bảo hành & Vận chuyển', value: 'Bảo hành chính hãng Vikosan 7 năm · Miễn phí giao tận giường' },
    ],
    articleParagraphs: [
      'Đáp ứng nhu cầu tra cứu nhanh bảng giá chính xác theo từng kích thước giường của quý khách hàng, Đại Lý Cấp 1 Chăn Ga Gối Đệm Tuyến Hoa công bố bảng giá niêm yết nhà máy Vikosan đối chiếu trực tiếp với mức giá ưu đãi chiết khấu 30% tại kho cho cả 3 dòng Đệm Lò Xo Túi Độc Lập Vikosan (Bảo hành chính hãng 7 năm).',
      'Toàn bộ các dòng Vikosan Standard 3 Sao (dày 22cm), Standard 5 Sao (dày 22cm) và VIP 5 Sao D\'luxe (dày 30cm) đều sử dụng hệ thống lò xo túi độc lập kháng khuẩn chống rung lắc, có thể đóng gói nguyên tấm hoặc hút chân không cuộn gọn tiện lợi để vận chuyển lên cầu thang tầng cao.'
    ],
    facebookPostCopy:
      '🛏️👑 [BẢNG GIÁ NIÊM YẾT & CHIẾT KHẤU 30%] ĐỆM LÒ XO TÚI ĐỘC LẬP VIKOSAN CHÍNH HÃNG – BẢO HÀNH 7 NĂM! ✨\n' +
      '--------------------------------------------\n' +
      '🔥 Showroom Tuyến Hoa lên sóng bảng giá điền sẵn từng kích thước cho 3 dòng Đệm Lò Xo Túi Độc Lập Vikosan (Đã giảm trực tiếp 30% so với giá hãng):\n\n' +
      '⭐ 1. DÒNG VIKOSAN STANDARD 3 SAO (Mã 3*22 – Dày 22cm):\n' +
      '   • Cỡ 120 × 190cm: 3.480.000đ (Giá hãng: 4.980.000đ)\n' +
      '   • Cỡ 150 × 190cm: 4.050.000đ (Giá hãng: 5.790.000đ)\n' +
      '   • Cỡ 160 × 200cm: 4.450.000đ (Giá hãng: 6.390.000đ)\n' +
      '   • Cỡ 180 × 200cm: 4.890.000đ (Giá hãng: 6.990.000đ)\n' +
      '   • Cỡ 200 × 220cm: 5.380.000đ (Giá hãng: 7.690.000đ)\n\n' +
      '⭐⭐ 2. DÒNG VIKOSAN STANDARD 5 SAO (Mã 5*22 – Dày 22cm):\n' +
      '   • Cỡ 120 × 190cm: 4.330.000đ (Giá hãng: 6.190.000đ)\n' +
      '   • Cỡ 150 × 190cm: 5.240.000đ (Giá hãng: 7.490.000đ)\n' +
      '   • Cỡ 160 × 200cm: 5.800.000đ (Giá hãng: 8.290.000đ)\n' +
      '   • Cỡ 180 × 200cm: 6.150.000đ (Giá hãng: 8.790.000đ)\n' +
      '   • Cỡ 200 × 220cm: 6.600.000đ (Giá hãng: 9.450.000đ)\n\n' +
      '👑 3. DÒNG VIKOSAN VIP 5 SAO D\'LUXE (Mã VIP*30 – Dày 30cm Thượng Hạng):\n' +
      '   • Cỡ 120 × 190cm: 6.080.000đ (Giá hãng: 8.690.000đ)\n' +
      '   • Cỡ 150 × 190cm: 6.330.000đ (Giá hãng: 9.050.000đ)\n' +
      '   • Cỡ 160 × 200cm: 6.660.000đ (Giá hãng: 9.525.000đ)\n' +
      '   • Cỡ 180 × 200cm: 7.350.000đ (Giá hãng: 10.500.000đ)\n' +
      '   • Cỡ 200 × 220cm: 8.990.000đ (Giá hãng: 12.900.000đ)\n' +
      '--------------------------------------------\n' +
      '🚛 Miễn phí xe bán tải Tuyến Hoa giao đệm tận giường – Bảo hành chính hãng 7 năm!\n' +
      '📞 Gọi/Zalo đặt hàng: 0344.727.528 (Showroom Tuyến Hoa – Chợ Cháy, Ứng Hòa, Hà Nội)',
  },
  {
    id: 'set-ga-goi-lua-tencel-eu-eumd-chan-bong-to-ong-dui-xuoc-cgleu01',
    code: 'CGL-EU-01',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Bộ Sưu Tập Lụa Tencel EU Chính Hãng: Set Ga Gối Tencel EU (Mã EUMD05 · 06 · 09 · 10 · 11 · 18 Kèm Túi Khóa Kéo), Set Ga Gối Chần Bông Tổ Ong 4 Màu & Bộ Đũi Xước 5 Món Kèm Chăn Hè',
    shortTitle: 'Set Ga Gối Lụa Tencel EU (EUMD), Tổ Ong & Đũi Xước (390k–950k)',
    priceDisplay: '390.000đ – 950.000đ / bộ',
    marketPriceRange: 'Giá thị trường: 580.000đ – 1.450.000đ / bộ',
    marketPriceNote: 'Đã điền giá chi tiết cho 03 dòng chăn ga gối tiện dụng bán chạy nhất tại Showroom Tuyến Hoa: (1) Set Ga Gối Lụa Tencel EU trơn thêu viền kèm túi khóa kéo TENCEL EU (Mã EUMD05, EUMD06, EUMD09, EUMD10, EUMD11, EUMD18) giá 390.000đ/set; (2) Set Ga Gối Chần Bông Mặt Tổ Ong 4 màu giá 550.000đ/set; (3) Bộ Tencel EU Đũi Xước 5 Món kèm chăn hè chần bông giá 950.000đ/bộ.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Set Ga Gối Lụa Tencel EU (Mã EUMD05 · 06 · 09 · 10 · 11 · 18): 1m6 & 1m8',
        marketPrice: '580.000đ / set',
        storePrice: '390.000đ / set (Cỡ 2m2: 450.000đ)',
        note: 'Gồm 01 ga bo chun + 02 vỏ gối nằm đồng màu đính tag TENCEL EU kèm túi khóa kéo',
      },
      {
        sizeOrOption: '2. Set Ga Gối Chần Bông Mặt Tổ Ong Tencel (Xanh Da Trời · Xanh Dương · Hồng · Xám)',
        marketPrice: '790.000đ / set',
        storePrice: '550.000đ / set (Cỡ 2m2: 620.000đ)',
        note: 'Mặt ga và vỏ gối chần bông họa tiết tổ ong dày dặn, êm lưng, không xô lệch',
      },
      {
        sizeOrOption: '3. Bộ Tencel EU Đũi Xước 5 Món Kèm Chăn Hè Chần Bông (Hồng · Xanh Rêu · Biển · Ghi)',
        marketPrice: '1.350.000đ – 1.450.000đ / bộ',
        storePrice: '950.000đ / bộ (Cỡ 2m2: 1.050.000đ)',
        note: 'Trọn bộ 5 món: 01 Ga bo chun + 01 Chăn hè thu chần bông + 02 Vỏ gối đầu + 01 Vỏ gối ôm',
      },
    ],
    numericPrice: 390000,
    unitLabel: '1 set Ga Gối Lụa Tencel EU chính hãng kèm túi khóa kéo',
    standardDimensions: 'Đủ cỡ đệm 1,6m × 2,0m | 1,8m × 2,0m | 2,0m × 2,2m (Chun bo cao cấp ôm đệm dày tới 25cm)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/CGL_EU_01_tencel_eu_eumd_bang_gia_hd.webp',
    imageCaptions: {
      '/assets/aistudio/CGL_EU_01_tencel_eu_eumd_bang_gia_hd.webp': {
        badge: 'Bảng Giá Điền Sẵn: Set Ga Gối Tencel EU (390k), Tổ Ong (550k) & Đũi Xước (950k)',
        caption: 'Tổng hợp 3 phân khúc ga gối Tencel EU bán chạy nhất kèm đơn giá rõ ràng cho cỡ 1m6/1m8 và cỡ đại 2m2.',
      },
    },
    highlightTag: 'Bảng Giá Điền Sẵn · Tencel EU 390k – 950k',
    summary:
      'Trọn bộ bảng giá điền sẵn cho dòng Ga Gối Lụa Tencel EU chính hãng (Mã EUMD05 · EUMD06 · EUMD09 · EUMD10 · EUMD11 · EUMD18 kèm túi khóa kéo giá chỉ 390.000đ/set), Set Ga Gối Chần Bông Mặt Tổ Ong 4 màu (550.000đ/set) và Bộ Tencel EU Đũi Xước 5 Món kèm chăn hè chần bông (950.000đ/bộ).',
    visualAnnotations: [
      {
        label: '1. Set Ga Gối Lụa Tencel EU kèm túi khóa kéo (Mã EUMD05 · 06 · 09 · 10 · 11 · 18): 390.000đ/set',
        detail:
          'Bao gồm 01 ga bo chun theo kích thước đệm + 02 vỏ gối nằm viền khung đôi đính tag vải "TENCEL EU" chính hãng; cỡ đại 2m0×2m2 giá 450.000đ/set.',
      },
      {
        label: '2. Set Ga Gối Chần Bông Mặt Tổ Ong Tencel (4 Màu: Xanh Da Trời, Xanh Dương, Hồng, Xám): 550.000đ/set',
        detail:
          'Toàn bộ bề mặt ga và đôi vỏ gối được chần bông gòn mỏng họa tiết lục giác tổ ong êm ái, giữ mặt ga luôn căng phẳng trên đệm; cỡ 2m0×2m2 giá 620.000đ/set.',
      },
      {
        label: '3. Bộ Tencel EU Đũi Xước 5 Món Kèm Chăn Hè Chần Bông: 950.000đ/bộ',
        detail:
          'Trọn bộ 5 món đồng màu (Hồng Đậm, Xanh Rêu, Xanh Biển Đậm, Xám Ghi) gồm ga bo chun, chăn hè chần bông 2m×2m2, 2 vỏ gối nằm và 1 vỏ gối ôm; cỡ 2m2 giá 1.050.000đ/bộ.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'CGL-EU-01 (Set Ga Gối Tencel EU EUMD · Chần Bông Tổ Ong · Đũi Xước 5 Món)' },
      { label: 'Giá Set Tencel EU (EUMD)', value: '390.000đ / set (1m6 & 1m8) | 450.000đ / set (Cỡ đại 2m0×2m2)' },
      { label: 'Giá Set Chần Bông Tổ Ong', value: '550.000đ / set (1m6 & 1m8) | 620.000đ / set (Cỡ đại 2m0×2m2)' },
      { label: 'Giá Bộ Đũi Xước 5 Món', value: '950.000đ / bộ 5 món có chăn hè (1m6 & 1m8) | 1.050.000đ (2m0×2m2)' },
      { label: 'Ưu đãi vận chuyển', value: 'Mua từ 02 set trở lên được miễn phí giao hàng tận nhà' },
    ],
    articleParagraphs: [
      'Bên cạnh các bộ chăn ga cưới 7 món cầu kỳ, nhu cầu mua các Set Ga Gối Lụa Tencel EU (gồm 1 ga bo chun + 2 vỏ gối nằm) để thay đổi giặt giũ thường xuyên trong mùa hè thu là vô cùng lớn. Showroom Tuyến Hoa nhập sẵn đầy đủ các mã màu EUMD05 (Xanh Dương), EUMD06 (Hồng Đất), EUMD09 (Xám Ghi), EUMD10 (Xanh Ngọc), EUMD11 (Kem Vàng) và EUMD18 (Xanh Băng) đóng trong túi khóa kéo TENCEL EU chính hãng với giá chỉ 390.000đ/set.',
      'Nếu quý khách thích mặt ga dày dặn không xô lệch có thể chọn dòng Set Ga Gối Chần Bông Mặt Tổ Ong (550.000đ/set) hoặc chọn trọn bộ 5 món Tencel EU Đũi Xước kèm sẵn chăn hè chần bông (950.000đ/bộ).'
    ],
    facebookPostCopy:
      '🌿✨ [BẢNG GIÁ ĐIỀN SẴN] SET GA GỐI LỤA TENCEL EU (EUMD), GA GỐI CHẦN BÔNG TỔ ONG & BỘ ĐŨI XƯỚC 5 MÓN – CHỈ TỪ 390K! 🛌\n' +
      '--------------------------------------------\n' +
      '🔥 Sắm ga gối thay đổi hàng tuần mát lịm lưng với bảng giá tận gốc tại Showroom Tuyến Hoa:\n\n' +
      '1️⃣ SET GA GỐI LỤA TENCEL EU KÈM TÚI KHÓA KÉO (Mã EUMD05 · 06 · 09 · 10 · 11 · 18):\n' +
      '   👉 Cỡ 1m6×2m & 1m8×2m: Chỉ 390.000đ / set (1 ga bo chun + 2 vỏ gối nằm)\n' +
      '   👉 Cỡ đại 2m0×2m2: Chỉ 450.000đ / set\n\n' +
      '2️⃣ SET GA GỐI CHẦN BÔNG MẶT TỔ ONG TENCEL (Xanh Da Trời · Xanh Dương · Hồng · Xám):\n' +
      '   👉 Cỡ 1m6×2m & 1m8×2m: Chỉ 550.000đ / set (Mặt chần bông tổ ong êm phẳng)\n' +
      '   👉 Cỡ đại 2m0×2m2: Chỉ 620.000đ / set\n\n' +
      '3️⃣ BỘ TENCEL EU ĐŨI XƯỚC 5 MÓN KÈM CHĂN HÈ CHẦN BÔNG (Hồng · Xanh Rêu · Biển · Ghi):\n' +
      '   👉 Cỡ 1m6×2m & 1m8×2m: Chỉ 950.000đ / bộ 5 món\n' +
      '   👉 Cỡ đại 2m0×2m2: Chỉ 1.050.000đ / bộ 5 món\n' +
      '--------------------------------------------\n' +
      '🎁 Mua từ 02 set miễn phí giao hàng tận nơi – Kiểm tra chất lụa mát mịn mới thanh toán!\n' +
      '📞 Gọi/Zalo chốt mã màu: 0344.727.528 (Showroom Tuyến Hoa)',
  },
  {
    id: 'bo-chan-ga-goi-lua-tencel-dream-world-theu-nhanh-truc-6-mau-cgldw01',
    code: 'CGL-DW-01',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Bộ Chăn Ga Gối Lụa Tencel Dream World Thêu Nhành Trúc Thanh Khiết & Khung Viền Đôi (Đủ 06 Màu: Xanh Rêu · Xanh Tím Than · Đỏ Đô · Xám Ghi · Xanh Biển · Hồng Đất)',
    shortTitle: 'Bộ Chăn Ga Lụa Tencel Dream World Thêu Trúc (Đủ 6 Màu)',
    priceDisplay: '1.350.000đ / bộ',
    marketPriceRange: 'Giá thị trường: 1.950.000đ – 2.450.000đ / bộ',
    marketPriceNote: 'Đã điền giá ưu đãi tại Showroom Tuyến Hoa (1.350.000đ/bộ cho giường 1m6 & 1m8; 1.490.000đ/bộ cho giường đại 2m0×2m2) cho dòng Chăn Ga Gối Lụa Tencel Dream World chần bông thêu nổi Nhành Trúc Thanh Khiết: Đủ 6 màu phong thủy.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Trọn Bộ Lụa Tencel Dream World Thêu Nhành Trúc (Giường 1,6m×2,0m & 1,8m×2,0m)',
        marketPrice: '1.950.000đ – 2.150.000đ / bộ',
        storePrice: '1.350.000đ / bộ',
        note: 'Đủ 6 màu: Xanh Rêu · Xanh Tím Than · Đỏ Đô · Xám Ghi · Xanh Biển · Hồng Đất',
      },
      {
        sizeOrOption: '2. Trọn Bộ Lụa Tencel Dream World Thêu Nhành Trúc (Giường Đại 2,0m × 2,2m)',
        marketPrice: '2.250.000đ – 2.450.000đ / bộ',
        storePrice: '1.490.000đ / bộ',
        note: 'Gồm: 01 Ga chần bông (phủ hoặc bo chun) + 01 Chăn chần lụa Tencel + 02 Vỏ gối đầu + 01 Vỏ gối ôm',
      },
      {
        sizeOrOption: '3. Mua Combo 02 Bộ Dream World Hoặc Mua Kèm Đệm Tại Tuyến Hoa',
        marketPrice: '3.900.000đ / 2 bộ',
        storePrice: '2.550.000đ / 2 bộ (Tiết kiệm 150.000đ)',
        note: 'Tặng túi đựng cao cấp & miễn phí giao tận nhà khu vực Ứng Hòa – Hà Nội',
      },
    ],
    numericPrice: 1350000,
    unitLabel: '1 bộ Chăn Ga Gối Lụa Tencel Dream World Thêu Nhành Trúc (Đủ 6 màu)',
    standardDimensions: 'Đủ cỡ giường 1,6m × 2,0m | 1,8m × 2,0m | 2,0m × 2,2m (6 màu phong thủy)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/CGL_DW_01_dream_world_theu_truc_bang_gia_hd.webp',
    secondaryImages: [
      '/assets/aistudio/1792915265308_4373635352308930219_4373635352308930219_b56e4b9672559f5c6e88ef6004c1b545.webp',
      '/assets/aistudio/1792915265363_4373635352308930219_4373635352308930219_78b0d21996bd9d26062f5d73560dcf8b.webp',
      '/assets/aistudio/1792915265337_4373635352308930219_4373635352308930219_d8688e0d29240a931b6c455495632f75.webp',
      '/assets/aistudio/1792915265388_4373635352308930219_4373635352308930219_001d049ce5ae17faba67925ee554de97.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/CGL_DW_01_dream_world_theu_truc_bang_gia_hd.webp': {
        badge: 'Ảnh 1/5 · Bảng Giá Điền Sẵn Bộ Chăn Ga Gối Lụa Tencel Dream World Thêu Trúc (1.350.000đ)',
        caption: 'Tổng hợp bảng giá 6 gam màu phong thủy thêu nhành trúc & khung viền đôi sang trọng tại Showroom Tuyến Hoa.',
      },
      '/assets/aistudio/1792915265308_4373635352308930219_4373635352308930219_b56e4b9672559f5c6e88ef6004c1b545.webp': {
        badge: 'Ảnh 2/5 · Tông Xanh Rêu Trúc Lâm & Xanh Tím Than (Giá 1.350.000đ/bộ)',
        caption: 'Nền lụa Tencel xanh mát rượi kết hợp nhành lá thanh mảnh thêu chỉ tơ trắng bạc nổi bật.',
      },
      '/assets/aistudio/1792915265363_4373635352308930219_4373635352308930219_78b0d21996bd9d26062f5d73560dcf8b.webp': {
        badge: 'Ảnh 3/5 · Tông Đỏ Đô Hỷ Sự Phòng Cưới (Giá 1.350.000đ/bộ)',
        caption: 'Gam đỏ đô trầm ấm sang trọng, thêu khung viền đôi và họa tiết lá trúc may mắn cho phòng tân hôn.',
      },
      '/assets/aistudio/1792915265337_4373635352308930219_4373635352308930219_d8688e0d29240a931b6c455495632f75.webp': {
        badge: 'Ảnh 4/5 · Tông Hồng Đất Pastel Thanh Lịch (Giá 1.350.000đ/bộ)',
        caption: 'Sắc hồng đất dịu dàng, tôn sáng không gian nội thất gỗ và giường bọc nệm.',
      },
      '/assets/aistudio/1792915265388_4373635352308930219_4373635352308930219_001d049ce5ae17faba67925ee554de97.webp': {
        badge: 'Ảnh 5/5 · Tông Xám Ghi Chì Hiện Đại (Giá 1.350.000đ/bộ)',
        caption: 'Chăn và diềm ga chần bông quả trám tỉ mỉ, sạch sẽ và bền màu vượt thời gian.',
      },
    },
    highlightTag: 'Bảng Giá Điền Sẵn · Dream World Thêu Trúc (6 Màu)',
    summary:
      'Bộ Chăn Ga Gối Lụa Tencel Dream World thêu nổi Nhành Trúc Thanh Khiết và khung viền đôi trang nhã: Đầy đủ 06 màu sắc phong thủy (Xanh Rêu, Xanh Tím Than, Đỏ Đô, Xám Ghi, Xanh Biển, Hồng Đất) với giá niêm yết tại Showroom Tuyến Hoa chỉ 1.350.000đ/bộ (cỡ đại 2m0×2m2 giá 1.490.000đ/bộ).',
    visualAnnotations: [
      {
        label: 'Họa tiết thêu Nhành Trúc Thanh Khiết & Logo "Dream World" sắc sảo',
        detail:
          'Biểu tượng trúc quân tử thanh cao mang lại cảm giác bình yên, thư thái và giấc ngủ sâu sau ngày dài làm việc.',
      },
      {
        label: 'Bảng giá niêm yết rõ ràng theo kích thước giường',
        detail:
          'Giường 1,6m × 2,0m và 1,8m × 2,0m đồng giá 1.350.000đ/bộ; giường đại 2,0m × 2,2m giá 1.490.000đ/bộ (tiết kiệm 600.000đ so với giá thị trường).',
      },
      {
        label: 'Đủ 06 gam màu dễ phối nội thất: Xanh Rêu · Tím Than · Đỏ Đô · Xám Ghi · Xanh Biển · Hồng Đất',
        detail:
          'Mặt lụa Tencel 60s chần bông êm mịn, không tích điện mùa đông và mát mẻ vào mùa hè.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'CGL-DW-01 (Bộ Chăn Ga Gối Lụa Tencel Dream World Thêu Nhành Trúc)' },
      { label: 'Bảng 06 màu có sẵn', value: 'Xanh Rêu · Xanh Tím Than · Đỏ Đô · Xám Ghi · Xanh Biển · Hồng Đất' },
      { label: 'Giá cỡ 1m6×2m & 1m8×2m', value: '1.350.000đ / bộ (Giá thị trường: 1.950.000đ / bộ)' },
      { label: 'Giá cỡ đại 2m0×2m2', value: '1.490.000đ / bộ (Giá thị trường: 2.250.000đ / bộ)' },
      { label: 'Bảo hành & Giao hàng', value: 'Cam kết không xù lông, không phai màu · Giao hàng tận nhà' },
    ],
    articleParagraphs: [
      'Mẫu Chăn Ga Gối Lụa Tencel Dream World Thêu Nhành Trúc (Mã CGL-DW-01) chinh phục khách hàng nhờ phong cách thiết kế Á Đông thanh lịch: trên nền lụa Tencel bóng mượt là khung viền đôi thêu chỉ ánh kim cùng những nhành trúc vươn mình mềm mại.',
      'Showroom Tuyến Hoa đã cập nhật đầy đủ bảng giá điền sẵn cho cả 6 tông màu (Xanh Rêu, Xanh Tím Than, Đỏ Đô, Xám Ghi, Xanh Biển, Hồng Đất): chỉ 1.350.000đ/bộ cho giường 1m6 & 1m8 và 1.490.000đ/bộ cho giường đại 2m0×2m2.'
    ],
    facebookPostCopy:
      '🎋✨ [BẢNG GIÁ ĐIỀN SẴN] BỘ CHĂN GA GỐI LỤA TENCEL DREAM WORLD THÊU NHÀNH TRÚC THANH KHIẾT – ĐỦ 06 MÀU SANG TRỌNG! 🛌\n' +
      '💰 GIÁ THỊ TRƯỜNG: 1.950.000đ – 2.450.000đ / bộ\n' +
      '🔥 GIÁ ƯU ĐÃI TẠI SHOWROOM TUYẾN HOA:\n' +
      '   👉 Cỡ giường 1,6m × 2,0m & 1,8m × 2,0m: Chỉ 1.350.000đ / bộ\n' +
      '   👉 Cỡ giường đại 2,0m × 2,2m: Chỉ 1.490.000đ / bộ\n' +
      '--------------------------------------------\n' +
      '🎨 ĐỦ 06 GAM MÀU PHONG THỦY ĐẸP MÊ HỒN:\n' +
      '   🌿 1. Xanh Rêu Trúc Lâm thanh mát\n' +
      '   🌌 2. Xanh Tím Than Royal quyền quý\n' +
      '   🍷 3. Đỏ Đô Hỷ Sự ấm áp phòng cưới\n' +
      '   🩶 4. Xám Ghi Chì hiện đại, sạch sang\n' +
      '   🌊 5. Xanh Biển Đại Dương dịu mắt\n' +
      '   🌷 6. Hồng Đất Pastel ngọt ngào\n' +
      '✅ Chất Lụa Tencel chần bông êm mịn, thêu nổi nhành trúc & logo Dream World sắc nét.\n' +
      '📞 Gọi/Zalo chốt màu giao ngay: 0344.727.528 (Showroom Tuyến Hoa)!',
  },
  // ===========================================================================
  // 00-ULTRA-TOP-2026. BỘ BÀI ĐĂNG MỚI NHẤT VỪA CHỈNH SỬA HD & LÊN BÀI:
  //   1. MT-TH-01: BỘ SƯU TẬP 21 MẪU MÀNH TRE TRÚC PHÒNG THỜ GIA TIÊN & PHÒNG TRÀ NGHỆ THUẬT (ĐÃ XÓA SẠCH WATERMARK)
  //   2. KXD-TH-01: TỔNG KHO ĐỆM CAO SU NON AMERICAN, KING SLEEP, CUỘN VẢI GẤM XÁM & PHÔI ĐỆM ÉP NHIỆT
  //   3. DKC-TH-01: ĐỆM BÔNG TINH KHIẾT MẶT TRẦN KIM CƯƠNG (GOOD LUCK, LÁ TRÚC, TỔ ONG) & KIM CƯƠNG PLAZA AIRY
  //   4. DLV-TH-01: ĐỆM CAO SU NON & BÔNG ÉP GẤP 2 CHẦN MÚI TỔ ONG THÊU LÔNG VŨ TRẮNG DÀY 18–20CM
  //   5. DGD-TH-01: ĐỆM BÔNG ÉP GẤM ĐỎ HOÀNG GIA (PHÒNG CƯỚI) & GẤM XÁM LÁ PHONG ĐÓNG TÚI KIM CƯƠNG
  //   6. DVC-TH-01: ĐỆM CAO CẤP TH VICUNA LUXURY SLEEP CHUẨN 5 SAO BỌC GÓC DA THÊU KIM CƯƠNG
  //   7. DCR-TH-01: ĐỆM GẤP 2 CHẦN MÚI KẺ CARO THÀNH XÁM GHI & KEM SÁNG DÀY 18CM
  // ===========================================================================
  {
    id: 'manh-truc-nghe-thuat-tranh-dong-que-biet-thu-3-tang-mt01',
    code: 'MT-TH-01',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom & Video',
    title: 'Bộ Sưu Tập 21 Mẫu Mành Tre Trúc Phòng Thờ Gia Tiên (Lưỡng Long Chầu Thọ · Chữ Hiếu · Vạn Cổ Anh Linh · Hoa Sen Vàng) & Mành Trúc Nghệ Thuật Phòng Trà – Phòng Khách (Liên Hoa Cửu Ngư · Tùng Hạc · Hoa Mẫu Đơn)',
    shortTitle: '21 Mẫu Mành Tre Trúc Phòng Thờ & Phòng Trà (260k–320k/m²)',
    priceDisplay: '260.000đ – 320.000đ/m²',
    marketPriceRange: 'Giá thị trường: 380.000đ – 520.000đ / m²',
    marketPriceNote: 'Đã chỉnh sửa hậu kỳ xóa sạch 100% chữ chìm watermark trên cả 21 mẫu Mành Tre Trúc vừa tải lên và đóng khung Typography HD Be Vietnam Pro sắc nét: Đầy đủ 07 mẫu Mành Tre Trúc Che Bàn Thờ Gia Tiên (Lưỡng Long Chầu Chữ Thọ, Vạn Cổ Anh Linh – Âm Siêu Dương Thái, Tổ Tiên Công Đức, Chữ Hiếu Hoa Sen Vàng, Bạch Liên Hoa) và 14 mẫu Mành Trúc Vẽ Tranh Thủy Mặc Phòng Trà – Phòng Khách – Biệt Thự (Liên Hoa Cửu Ngư, Tùng Hạc Diên Niên, Hoa Mẫu Đơn Phú Quý, Đèn Lồng Hoa Đào, Hoa Mai Đỏ, Sâm Ngọc Linh).',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Mành Tre Trúc Nghệ Thuật Phòng Trà & Phòng Khách (Liên Hoa Cửu Ngư, Hoa Mai Đỏ, Đèn Lồng, Mẫu Đơn, Sơn Thủy Tùng Hạc)',
        marketPrice: '380.000đ – 420.000đ / m²',
        storePrice: '260.000đ – 280.000đ / m²',
        note: 'Nan trúc cật tự nhiên xử lý chống mối mọt, kèm con lăn ròng rọc dây kéo lụa êm nhẹ',
      },
      {
        sizeOrOption: '2. Mành Tre Trúc Phong Thủy Phòng Thờ Gia Tiên (Lưỡng Long Chầu Thọ Nhũ Vàng, Chữ Hiếu Hoa Sen Vàng, Hoa Sen Khắc Nổi)',
        marketPrice: '450.000đ – 480.000đ / m²',
        storePrice: '300.000đ – 320.000đ / m²',
        note: 'Tông nâu cánh gián / đỏ trầm trang nghiêm, cản gió lùa & ánh nắng chiếu trực diện bát hương',
      },
      {
        sizeOrOption: '3. Bộ 3 Tấm Mành Trúc Vách Ngăn Gian Thờ Cổ Truyền ("Vạn Cổ Anh Linh – Âm Siêu Dương Thái", "Tổ Tiên Công Đức", Bạch Liên Hoa & Viền Triện)',
        marketPrice: '480.000đ – 550.000đ / m²',
        storePrice: '320.000đ – 360.000đ / m²',
        note: 'Ghép 3 bức tranh liền mạch theo kích thước gian thờ gỗ, miễn phí đo đạc & lắp đặt tận nhà',
      },
    ],
    numericPrice: 260000,
    unitLabel: '1 m² hoàn thiện cả bộ dây kéo ròng rọc & công lắp đặt',
    standardDimensions: 'Nhận đặt làm theo mọi kích thước cửa sổ, vách phòng trà & gian thờ (Rộng 0,8m – 4,5m × Cao 1,2m – 3,5m)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/MT_PT_01_manh_truc_phong_tho_hd.webp',
    secondaryImages: [
      '/assets/aistudio/MT_TH_01_manh_truc_nghe_thuat_hd.webp',
      '/assets/aistudio/MT_PT_01_luong_long_chau_tho_hd.webp',
      '/assets/aistudio/MT_PT_01_van_co_anh_linh_sen_trang_hd.webp',
      '/assets/aistudio/MT_PT_01_chu_hieu_sen_vang_hd.webp',
      '/assets/aistudio/MT_TH_01_lien_hoa_cuu_ngu_hd.webp',
      '/assets/aistudio/MT_TH_01_son_thuy_tung_hac_binh_an_hd.webp',
      '/assets/aistudio/MT_TH_01_hoa_mau_don_den_long_hd.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/MT_PT_01_manh_truc_phong_tho_hd.webp': {
        badge: 'Ảnh 1/8 · Tổng Hợp Mành Tre Trúc Phòng Thờ Gia Tiên (Đã Xóa Sạch Watermark)',
        caption: 'Bố cục Typography HD sắc nét: Quy tụ 07 mẫu Mành Tre Trúc Phòng Thờ (Lưỡng Long Chầu Thọ, Vạn Cổ Anh Linh – Âm Siêu Dương Thái, Tổ Tiên Công Đức & Hoa Sen Chữ Hiếu).',
      },
      '/assets/aistudio/MT_TH_01_manh_truc_nghe_thuat_hd.webp': {
        badge: 'Ảnh 2/8 · Tổng Hợp 14 Mẫu Mành Trúc Nghệ Thuật Phòng Trà & Phòng Khách',
        caption: 'Bố cục Typography HD sắc nét: Các mẫu Liên Hoa Cửu Ngư (Hoa Sen & Cá Chép Koi), Sơn Thủy Tùng Hạc Bình An, Hoa Mẫu Đơn Phú Quý & Đèn Lồng Hoa Đào.',
      },
      '/assets/aistudio/MT_PT_01_luong_long_chau_tho_hd.webp': {
        badge: 'Ảnh 3/8 · Mành Trúc Nâu Đỏ Phòng Thờ Vẽ Nhũ Vàng "Lưỡng Long Chầu Chữ Thọ"',
        caption: 'Đôi rồng vàng chầu chữ Thọ tròn và hoa sen vàng nổi bật trên nền trúc nâu đỏ, che phía trên án gian thờ gia tiên cực kỳ uy nghiêm, ấm cúng.',
      },
      '/assets/aistudio/MT_PT_01_van_co_anh_linh_sen_trang_hd.webp': {
        badge: 'Ảnh 4/8 · Bộ 3 Tấm Mành Trúc Vách Ngăn Gian Thờ "Vạn Cổ Anh Linh – Tổ Tiên Công Đức"',
        caption: 'Thiết kế ghép 3 tấm mành trúc liền mạch vẽ Bạch Liên Hoa – Hồng Liên Hoa và thư pháp chữ Hán – Việt trang trọng, ánh nến xuyên qua khe trúc lung linh.',
      },
      '/assets/aistudio/MT_PT_01_chu_hieu_sen_vang_hd.webp': {
        badge: 'Ảnh 5/8 · Mành Trúc Nâu Cánh Gián Vẽ Hoa Sen Vàng Kim & Thư Pháp Chữ "HIẾU"',
        caption: 'Mẫu mành trúc nâu trầm vẽ Hoa Sen Vàng Kim và bài thơ thư pháp chữ "Hiếu", đồng điệu hoàn hảo với bàn thờ gỗ gụ, gỗ hương và hoành phi câu đối.',
      },
      '/assets/aistudio/MT_TH_01_lien_hoa_cuu_ngu_hd.webp': {
        badge: 'Ảnh 6/8 · Mành Trúc Phòng Trà "Liên Hoa Cửu Ngư" (Đầm Sen, Chim Bói Cá & Cá Chép Koi)',
        caption: 'Bức tranh đầm sen hồng nở rộ cùng đôi chim bói cá và đàn cá chép Koi bơi lội sống động, lọc nắng dịu nhẹ cho không gian thưởng trà, tiếp khách.',
      },
      '/assets/aistudio/MT_TH_01_son_thuy_tung_hac_binh_an_hd.webp': {
        badge: 'Ảnh 7/8 · Mành Trúc Thủy Mặc "Sơn Thủy Hữu Tình – Tùng Hạc Diên Niên & Hoa Mai Đỏ"',
        caption: 'Sự kết hợp tinh tế giữa núi non mây phủ, cây tùng cổ thụ, đôi hạc trắng và cành mai đỏ mùa xuân bên bức thư pháp "Bình An".',
      },
      '/assets/aistudio/MT_TH_01_hoa_mau_don_den_long_hd.webp': {
        badge: 'Ảnh 8/8 · Mành Trúc "Hoa Mẫu Đơn Phú Quý & Đèn Lồng Đỏ Hoa Đào Cổ Phong"',
        caption: 'Mẫu mành trúc đôi lắp khung cửa kính lớn phòng khách hiện đại: Bông mẫu đơn hồng rực rỡ kết hợp đèn lồng đỏ hoa đào mang vượng khí tài lộc.',
      },
    },
    highlightTag: 'Mới Đăng · Đủ 21 Mẫu Mành Trúc Phòng Thờ & Phòng Trà',
    summary:
      'Trọn bộ 21 mẫu Mành Tre Trúc Nghệ Thuật & Phong Thủy Phòng Thờ vừa được chỉnh sửa xóa sạch watermark và đóng khung Typography HD sắc nét tại Xưởng Tuyến Hoa – Ngọc Tuyến: Bao gồm 07 mẫu Mành Trúc Che Bàn Thờ Gia Tiên (Lưỡng Long Chầu Thọ, Vạn Cổ Anh Linh – Âm Siêu Dương Thái, Tổ Tiên Công Đức, Chữ Hiếu Hoa Sen Vàng, Bạch Liên Hoa) và 14 mẫu Mành Trúc Phòng Trà – Phòng Khách – Cửa Hàng (Liên Hoa Cửu Ngư, Sơn Thủy Tùng Hạc, Hoa Mẫu Đơn, Đèn Lồng Hoa Đào, Hoa Mai Đỏ, Phố Cổ Giang Nam, Sâm Ngọc Linh).',
    visualAnnotations: [
      {
        label: 'Nhóm 07 mẫu Mành Tre Trúc Phòng Thờ Gia Tiên (Lưỡng Long Chầu Thọ, Chữ Hiếu, Vạn Cổ Anh Linh, Hoa Sen)',
        detail:
          'Được xử lý trên nền nan trúc màu nâu cánh gián, nâu đỏ hoặc vàng óng cổ truyền; họa tiết vẽ nhũ vàng "Lưỡng Long Chầu Chữ Thọ", Hoa Sen Vàng Kim, Bạch Liên Hoa và thư pháp "Vạn Cổ Anh Linh – Âm Siêu Dương Thái", "Tổ Tiên Công Đức", "Chữ Hiếu" giúp che chắn gió lùa, cản ánh nắng chiếu thẳng vào bát hương và giữ sự tôn nghiêm ấm cúng cho gian thờ.',
      },
      {
        label: 'Nhóm 14 mẫu Mành Tre Trúc Nghệ Thuật Phòng Trà, Phòng Khách & Showroom (Liên Hoa Cửu Ngư, Tùng Hạc, Mẫu Đơn)',
        detail:
          'Gồm các họa tiết phong thủy kinh điển: Đầm Sen Hồng – Chim Bói Cá – Đàn Cá Chép Koi (Liên Hoa Cửu Ngư), Sơn Thủy Tùng Hạc Diên Niên, Song Hạc Đào Nguyên, Hoa Mai Đỏ Đôi Bướm, Đèn Lồng Đỏ Hoa Đào, Phố Cổ Giang Nam, Hoa Mẫu Đơn Phú Quý, Bộ 3 tấm Viền Triện Hoa Mai Tròn và mẫu đặt vẽ riêng biển hiệu "Cửa Hàng Sâm Ngọc Linh".',
      },
      {
        label: 'Đã chỉnh sửa xóa sạch 100% watermark & Nâng cấp chất lượng nan trúc cật già phủ PU 2K',
        detail:
          'Toàn bộ hình ảnh đã được làm sạch chữ chìm đè trên tranh, cân chỉnh ánh sáng sắc nét; sản phẩm thực tế tại Xưởng Tuyến Hoa đan bằng dây dù cường lực, phủ sơn bóng PU chống mối mọt và trang bị con lăn ròng rọc đồng kéo cực nhẹ tay.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'MT-TH-01 (Bộ Sưu Tập 21 Mẫu Mành Tre Trúc Phòng Thờ & Phòng Trà Nghệ Thuật)' },
      { label: 'Đơn giá tại xưởng', value: '260.000đ – 280.000đ/m² (Mành phòng trà) | 300.000đ – 320.000đ/m² (Mành phòng thờ nhũ vàng)' },
      { label: 'Chất liệu nan mành', value: '100% Trúc cật già tự nhiên xử lý chống mối mọt, cong vênh, đan dây dù chịu lực' },
      { label: 'Danh mục 21 họa tiết', value: 'Lưỡng Long Chầu Thọ · Chữ Hiếu · Vạn Cổ Anh Linh · Liên Hoa Cửu Ngư · Tùng Hạc · Mẫu Đơn · Hoa Mai' },
      { label: 'Bảo hành & Lắp đặt', value: 'Bảo hành 3–5 năm, miễn phí đo đạc & lắp đặt tận nơi (Hotline/Zalo: 0989.655.388 – 0344.727.528)' },
    ],
    articleParagraphs: [
      'Trong kiến trúc nhà truyền thống Việt Nam cũng như các căn biệt thự, nhà phố, chung cư hiện đại, Mành Tre Trúc Nghệ Thuật đóng vai trò vô cùng đặc biệt: vừa là bức bình phong phong thủy che chắn nắng gắt, gió lùa và tụ khí lành cho không gian Phòng Thờ Gia Tiên, vừa là bức tranh thủy mặc mộc mạc làm bừng sáng góc Phòng Trà, Phòng Khách hay Phòng Đọc Sách.',
      'Từ 21 mẫu thiết kế vừa tải lên, đội ngũ kỹ thuật của Xưởng Mành Tre Trúc Tuyến Hoa – Ngọc Tuyến đã xử lý hậu kỳ xóa sạch toàn bộ watermark cũ, phục chế độ nét cao và phân loại rõ ràng thành 02 dòng chủ đạo: Dòng Mành Trúc Phòng Thờ (Lưỡng Long Chầu Chữ Thọ nhũ vàng, Bộ 3 tấm Vạn Cổ Anh Linh – Âm Siêu Dương Thái, Tổ Tiên Công Đức, Chữ Hiếu Hoa Sen Vàng, Bạch Liên Hoa) và Dòng Mành Trúc Phòng Trà – Phòng Khách – Cửa Hàng (Liên Hoa Cửu Ngư, Sơn Thủy Tùng Hạc, Song Hạc Đào Nguyên, Hoa Mẫu Đơn Phú Quý, Đèn Lồng Hoa Đào, Hoa Mai Đỏ, Phố Cổ Giang Nam và nhận vẽ logo riêng như mẫu Cửa Hàng Sâm Ngọc Linh).'
    ],
    facebookPostCopy:
      '🎋🪷 [TUYỆT PHẨM 21 MẪU MÀNH TRE TRÚC PHÒNG THỜ GIA TIÊN & PHÒNG TRÀ NGHỆ THUẬT – GIÁ GỐC TẠI XƯỞNG TUYẾN HOA!] 🐉✨\n' +
      '--------------------------------------------\n' +
      '🔥 Các bác đang tìm mẫu Mành Tre Trúc che Bàn Thờ Gia Tiên trang nghiêm hay lắp cửa sổ Phòng Trà, Phòng Khách, Nhà Thờ Họ đậm chất Á Đông thì ngắm ngay trọn bộ 21 mẫu đẹp nhất vừa lên kệ tại Xưởng Tuyến Hoa – Ngọc Tuyến nhé!\n' +
      '🙏 1. NHÓM MÀNH TRÚC PHÒNG THỜ GIA TIÊN (Cản gió lùa, chắn nắng hắt bát hương, tụ vượng khí):\n' +
      '   • Mẫu "Lưỡng Long Chầu Chữ Thọ" vẽ nhũ vàng trên nền trúc nâu đỏ uy nghiêm\n' +
      '   • Bộ 3 tấm vách ngăn "Vạn Cổ Anh Linh – Âm Siêu Dương Thái" & "Tổ Tiên Công Đức – Chữ Hiếu"\n' +
      '   • Mẫu Nâu Cánh Gián khắc Hoa Sen Vàng Kim, Chữ Hiếu Hoa Sen & Bạch Liên Hoa thanh khiết\n' +
      '🍵 2. NHÓM MÀNH TRÚC VẼ TRANH PHÒNG TRÀ – PHÒNG KHÁCH – NHÀ HÀNG:\n' +
      '   • Liên Hoa Cửu Ngư (Hoa Sen Hồng, Chim Bói Cá & Đàn Cá Chép Koi)\n' +
      '   • Thủy Mặc Sơn Thủy Hữu Tình – Tùng Hạc Diên Niên – Song Hạc Đào Nguyên\n' +
      '   • Hoa Mẫu Đơn Phú Quý, Đèn Lồng Đỏ Hoa Đào, Hoa Mai Đỏ Đôi Bướm, Phố Cổ Giang Nam\n' +
      '   • Nhận vẽ tên riêng & thương hiệu theo yêu cầu (như mẫu Cửa Hàng Sâm Ngọc Linh)\n' +
      '💰 BẢNG GIÁ TRỌN GÓI CẢ CON LĂN RÒNG RỌC & CÔNG LẮP ĐẶT:\n' +
      '   👉 Mành trúc vẽ tranh Phòng Trà / Phòng Khách: Chỉ 260.000đ – 280.000đ / m² (Giá TT: 380k–420k/m²)\n' +
      '   👉 Mành trúc Phòng Thờ vẽ nhũ vàng & Bộ 3 tấm: Chỉ 300.000đ – 320.000đ / m² (Giá TT: 450k–520k/m²)\n' +
      '✅ Nan trúc cật già tự nhiên xử lý chống mối mọt, phủ bóng PU bền màu 10 năm!\n' +
      '📞 Gọi/Zalo đặt lịch mang mẫu tận nhà đo đạc: 0989.655.388 – 0344.727.528 (Showroom Tuyến Hoa – Ngọc Tuyến)!',
  },
  {
    id: 'tong-kho-xuong-phoi-dem-cao-su-tong-hop-tuyen-hoa-kxd01',
    code: 'KXD-TH-01',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom & Kho Xưởng',
    title: 'Tổng Kho Xưởng Đệm Cao Su Non American, Đệm King Sleep & Phôi Cao Su Tổng Hợp Ép Nhiệt Tuyến Hoa (Bọc Góc Kim Cương Vàng · Uốn Gập Dẻo Dai · Sỉ & Lẻ Tận Gốc)',
    shortTitle: 'Tổng Kho Đệm Cao Su Non American & King Sleep',
    priceDisplay: '1.150.000đ – 1.750.000đ',
    marketPriceRange: 'Giá thị trường: 1.750.000đ – 2.650.000đ / tấm',
    marketPriceNote: 'Bộ sưu tập thực tế vừa chụp tại Tổng Kho Xưởng Đệm Tuyến Hoa: Gồm các kiện Đệm Cao Su Non American bọc góc đen in logo Kim Cương vàng "100% Poly Ester" có khóa kéo trắng, dòng đệm trắng KING SLEEP, màn kiểm chứng uốn gập đôi 5 tấm đệm dẻo dai trong lồng thang nâng hàng inox, 2 cuộn vải gấm xám dệt caro may vỏ đệm và lõi phôi cao su tổng hợp ép nhiệt 18×2×19cm.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Đệm Cao Su Non American Nguyên Tấm / Gấp 3 (Bọc Góc Kim Cương Vàng Có Khóa Kéo)',
        marketPrice: '1.750.000đ – 2.250.000đ / tấm',
        storePrice: '1.150.000đ – 1.550.000đ / tấm',
        note: 'Uốn gập 180 độ dẻo dai không gãy lún – Êm lưng thoáng khí',
      },
      {
        sizeOrOption: '2. Đệm KING SLEEP & Phôi Đệm Cao Su Tổng Hợp Ép Nhiệt Dày 18–19cm (1,8m × 2,0m)',
        marketPrice: '2.450.000đ / tấm',
        storePrice: '1.750.000đ / tấm',
        note: 'Cốt đệm siêu đầm nặng, độ bền trên 10 năm không xẹp',
      },
      {
        sizeOrOption: '3. Đặt Cắt Đệm Theo Kích Thước Lẻ (Sập Gụ, Phản Gỗ, Giường Tầng) & Giá Sỉ Đại Lý',
        marketPrice: '1.950.000đ – 2.650.000đ / tấm',
        storePrice: '1.350.000đ – 1.650.000đ / tấm',
        note: 'May vỏ trực tiếp từ cuộn vải gấm xám caro tại xưởng',
      },
    ],
    numericPrice: 1350000,
    unitLabel: '1 tấm Đệm Cao Su Non American / King Sleep xuất xưởng',
    standardDimensions: 'Đủ cỡ: 1,2m×1,9m | 1,6m×2,0m | 1,8m×2,0m | 2,0m×2,2m (Nhận cắt mọi cỡ lẻ)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/KXD_AM_01_cao_su_non_american_hd.webp',
    secondaryImages: [
      '/assets/aistudio/1792918016702_4373635352308930219_4373635352308930219_4911d2249505ab896640c28518a2313f_4ecf452b.webp',
      '/assets/aistudio/1792918016727_4373635352308930219_4373635352308930219_7bf37d678a6e59c76c1278c6e258a872_b3bd3aac.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/KXD_AM_01_cao_su_non_american_hd.webp': {
        badge: 'Ảnh 1/3 · Banner HD Tổng Kho Đệm Cao Su Non American & King Sleep',
        caption: 'Bố cục Typography HD Be Vietnam Pro sắc nét: Tổng kho Đệm Cao Su Non American bọc góc đen logo Kim Cương vàng, khóa kéo trắng, uốn gập đôi dẻo dai trong thang nâng hàng inox.',
      },
      '/assets/aistudio/1792918016702_4373635352308930219_4373635352308930219_4911d2249505ab896640c28518a2313f_4ecf452b.webp': {
        badge: 'Ảnh 2/3 · Cận Cảnh Lõi Phôi Cao Su Tổng Hợp Ép Nhiệt (18×2×19cm)',
        caption: 'Công khai kết cấu lõi phôi đa sắc ép nhiệt đặc khít bên trong kết hợp mặt bông trắng chần múi và các kiện Cao Su Non American xếp tầng tại xưởng.',
      },
      '/assets/aistudio/1792918016727_4373635352308930219_4373635352308930219_7bf37d678a6e59c76c1278c6e258a872_b3bd3aac.webp': {
        badge: 'Ảnh 3/3 · Toàn Cảnh Tổng Kho Hàng Trăm Kiện Đệm Sẵn Sàng Xuất Xưởng',
        caption: 'Hàng trăm tấm đệm Cao Su Non American, King Sleep, DER LAMOR và đệm gấp 2 bo viền xếp thành từng kiện lớn từ 15–20 tấm tại kho xưởng mái tôn rộng lớn.',
      },
    },
    highlightTag: 'Mới Đăng · Kho Đệm Cao Su Non American & King Sleep',
    summary:
      'Trọn bộ phóng sự ảnh thực tế tại Tổng Kho Xưởng Đệm Tuyến Hoa: Từ chồng 11–20 tấm Đệm Cao Su Non American bọc góc đen in logo Kim Cương vàng có khóa kéo trắng, đệm trắng KING SLEEP, 2 cuộn vải gấm xám dệt caro may vỏ đệm, đến màn thử nghiệm uốn gập đôi 5 tấm đệm dẻo dai trong lồng thang nâng hàng inox.',
    visualAnnotations: [
      {
        label: 'Đệm Cao Su Non American bọc góc đen logo Kim Cương vàng & khóa kéo trắng',
        detail:
          'Ruột đệm màu kem vàng dẻo dai, bọc 4 góc bằng vải đen viền xám in logo Kim Cương vàng "100% Poly Ester", trang bị khóa kéo trắng chạy dọc thành đệm giúp kiểm tra ruột đệm dễ dàng.',
      },
      {
        label: 'Kiểm chứng độ dẻo dai: Uốn gập đôi 5 tấm đệm 180° trong lồng thang nâng hàng Inox',
        detail:
          'Các tấm đệm Cao Su Non American có thể uốn cong chữ U gập đôi hoàn toàn khi đưa vào lồng thang máy nâng hàng tại xưởng mà không hề bị gãy gập hay biến dạng phom đệm.',
      },
      {
        label: 'Dòng đệm trắng KING SLEEP & 2 cuộn vải gấm xám Caro dệt nổi tại xưởng may',
        detail:
          'Bên cạnh các kiện Cao Su Non American là dòng đệm trắng KING SLEEP sang trọng và những cuộn vải gấm xám dệt họa tiết hình học caro – kẻ sọc dùng để may áo đệm trực tiếp tại xưởng.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'KXD-TH-01 (Tổng Kho Đệm Cao Su Non American · King Sleep · Phôi Ép Nhiệt)' },
      { label: 'Thương hiệu & Dòng đệm', value: 'Cao Su Non American · King Sleep · Phôi Cao Su Tổng Hợp · DER LAMOR' },
      { label: 'Đặc điểm nhận diện', value: 'Góc bọc đen logo Kim Cương vàng "100% Poly Ester", khóa kéo trắng, uốn gập 180°' },
      { label: 'Giá xuất xưởng Tuyến Hoa', value: 'Chỉ từ 1.150.000đ – 1.750.000đ / tấm (Tiết kiệm 30%–35% so với giá thị trường)' },
      { label: 'Dịch vụ đặc biệt', value: 'Nhận cắt đặt mọi kích thước lẻ & Giao sỉ/lẻ tận nhà bằng xe tải riêng' },
    ],
    articleParagraphs: [
      'Bộ ảnh thực tế vừa ghi nhận tại Tổng Kho Xưởng Đệm Tuyến Hoa mang đến cái nhìn minh bạch 100% về quy mô sản xuất và lưu kho: Hàng trăm tấm Đệm Cao Su Non American và KING SLEEP được xếp ngay ngắn thành từng kiện cao từ 11 đến 20 tấm dưới mái xưởng rộng lớn, vận chuyển liên tục qua hệ thống lồng thang nâng hàng Inox chuyên dụng.',
      'Điểm ăn tiền nhất của dòng Đệm Cao Su Non American chính là độ đàn hồi dẻo dai vượt trội (uốn gập đôi 5 tấm cùng lúc không gãy lún), 4 góc bọc vải đen in logo Kim Cương vàng "100% Poly Ester" kèm khóa kéo trắng bền bỉ, cùng nguồn vải gấm xám caro nguyên cuộn nhập trực tiếp tại xưởng.'
    ],
    facebookPostCopy:
      '🏭 [MỤC SỞ THỊ TỔNG KHO XƯỞNG ĐỆM] ĐỆM CAO SU NON AMERICAN, KING SLEEP & PHÔI CAO SU TỔNG HỢP GIÁ TẬN GỐC! 🏭\n' +
      '--------------------------------------------\n' +
      '🔥 Quay chụp trực tiếp tại Tổng Kho Xưởng Đệm Tuyến Hoa: Hàng trăm tấm Đệm Cao Su Non American & KING SLEEP vừa ra lò, xếp kín lồng thang nâng hàng Inox chuẩn bị giao cho đại lý và bà con!\n' +
      '✅ Đệm Cao Su Non American: Uốn gập đôi 180 độ dẻo dai không gãy lún, nằm êm lưng, nâng đỡ cột sống cực tốt.\n' +
      '✅ Bọc góc đen in logo Kim Cương vàng "100% Poly Ester", có khóa kéo trắng kiểm tra ruột đệm thoải mái.\n' +
      '✅ Vải gấm xám dệt họa tiết hình học Caro nguyên cuộn tại xưởng – Nhận đặt cắt đệm mọi kích thước giường đóng riêng, sập gụ!\n' +
      '💰 GIÁ XUẤT XƯỞNG TRỰC TIẾP (Rẻ hơn thị trường 500k – 800k/tấm):\n' +
      '   • Đệm Cao Su Non American: Chỉ từ 1.150.000đ – 1.550.000đ / tấm\n' +
      '   • Đệm KING SLEEP & Phôi Cao Su Tổng Hợp dày 18–19cm: Chỉ 1.750.000đ / tấm\n' +
      '🚛 Xe bán tải Tuyến Hoa giao tận giường miễn phí – Kiểm tra hàng ưng ý mới thanh toán!\n' +
      '📞 Gọi/Zalo đặt đệm lẻ & sỉ: 0989.655.388 – 0344.727.528 (Showroom Tuyến Hoa)',
  },
  {
    id: 'dem-bong-tinh-khiet-kim-cuong-mat-tran-dkc01',
    code: 'DKC-TH-01',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Đệm Bông Tinh Khiết Mặt Chần Kim Cương (Mẫu Hoa Mai "GOOD LUCK" · Lá Trúc · Tổ Ong) & Kim Cương Plaza Hoàng Gia Airy Polyester (Bảo Hành 5 Năm)',
    shortTitle: 'Đệm Kim Cương Mặt Chần Good Luck & Plaza Airy',
    priceDisplay: '1.850.000đ / tấm',
    marketPriceRange: 'Giá thị trường: 2.450.000đ – 3.100.000đ / tấm',
    marketPriceNote: 'Trọn bộ Đệm Bông Tinh Khiết Mặt Chần thương hiệu Kim Cương (mẫu chần hoa 5 cánh chữ "GOOD LUCK", Lá Trúc, Tổ Ong góc bọc da đen-kem) & Kim Cương Plaza Hoàng Gia (Đệm Cao Su Non – Tổng Hợp – Bông Tinh Khiết Mặt Chần Airy Polyester Mattress) nguyên tem bảo hành 5 năm.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Giường 1,6m × 2,0m (Đệm Kim Cương Mặt Chần Mẫu Good Luck / Lá Trúc / Tổ Ong)',
        marketPrice: '2.450.000đ / tấm',
        storePrice: '1.850.000đ / tấm',
        note: 'Góc bọc da đen-kem sang trọng, chần bông nổi êm lưng',
      },
      {
        sizeOrOption: '2. Giường đôi 1,8m × 2,0m (Đệm Kim Cương Plaza Hoàng Gia Airy Polyester Mattress)',
        marketPrice: '2.750.000đ / tấm',
        storePrice: '2.050.000đ / tấm',
        note: 'Kết hợp Cao Su Non Tổng Hợp & Bông Tinh Khiết Mặt Chần',
      },
      {
        sizeOrOption: '3. Giường đại 2,0m × 2,2m (Bản Hoàng Gia Mặt Chần Cao Cấp Dày 14–18cm)',
        marketPrice: '3.100.000đ / tấm',
        storePrice: '2.350.000đ / tấm',
        note: 'Bảo hành chính hãng 5 năm – Kèm bảng giá niêm yết nhà máy',
      },
    ],
    numericPrice: 1850000,
    unitLabel: '1 tấm Đệm Kim Cương Mặt Chần chính hãng (Bảo hành 5 năm)',
    standardDimensions: 'Đủ kích thước: 1,5m×1,9m | 1,6m×2,0m | 1,8m×2,0m | 2,0m×2,2m (Độ dày 9cm / 14cm / 18cm)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/DKC_TH_01_kim_cuong_mat_tran_hd.webp',
    secondaryImages: [
      '/assets/aistudio/1792918003089_4373635352308930219_4373635352308930219_a5ccc3d45dfc907903e18cbbbb8e9365_bf882307.webp',
      '/assets/aistudio/1792918003163_4373635352308930219_4373635352308930219_3f68d7dd8f736b30aab8ab95a3d71907_285e6b75.webp',
      '/assets/aistudio/1792918016556_4373635352308930219_4373635352308930219_e5e9f00e0ae5608b681c11af93f12660_7e65653b.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/DKC_TH_01_kim_cuong_mat_tran_hd.webp': {
        badge: 'Ảnh 1/4 · Banner HD Đệm Kim Cương Mặt Chần Good Luck & Kim Cương Plaza',
        caption: 'Tổng hợp sắc nét dòng Đệm Bông Tinh Khiết Mặt Chần Kim Cương & Kim Cương Plaza Hoàng Gia Airy Polyester Mattress bảo hành 5 năm.',
      },
      '/assets/aistudio/1792918003089_4373635352308930219_4373635352308930219_a5ccc3d45dfc907903e18cbbbb8e9365_bf882307.webp': {
        badge: 'Ảnh 2/4 · Bộ 4 Tấm Đệm Mặt Chần Xám Ghi Xếp Chéo Kèm 4 Bộ Tem Nhãn Vàng Xanh',
        caption: 'So sánh trực tiếp 4 họa tiết mặt chần bông (Lá Trúc, Hoa Mai Good Luck, Kẻ Caro, Tổ Ong) kèm 4 bộ tem nhãn vàng xanh Kim Cương & bảng giá nhà máy.',
      },
      '/assets/aistudio/1792918003163_4373635352308930219_4373635352308930219_3f68d7dd8f736b30aab8ab95a3d71907_285e6b75.webp': {
        badge: 'Ảnh 3/4 · Đệm Kim Cương Plaza Hoàng Gia Airy Polyester Chần Lông Vũ Trắng',
        caption: '2 tấm đệm mặt chần xám ghi thêu lông vũ trắng, tem xanh dương "Kim Cương Plaza – Đệm Cao Su Non Tổng Hợp & Bông Tinh Khiết Mặt Chần – Bảo hành 5 năm".',
      },
      '/assets/aistudio/1792918016556_4373635352308930219_4373635352308930219_e5e9f00e0ae5608b681c11af93f12660_7e65653b.webp': {
        badge: 'Ảnh 4/4 · Cận Cảnh Góc Bọc Da Đen-Kem, Tem Kim Cương & Bảng Giá Niêm Yết',
        caption: 'Mỗi tấm đệm đều có 4 góc bọc da đen-kem chống trầy xước, tem xanh vàng "KIM CƯƠNG – ĐỆM BÔNG TINH KHIẾT" và bảng giá chính hãng.',
      },
    },
    highlightTag: 'Mới Đăng · Kim Cương Good Luck & Plaza Airy',
    summary:
      'Bộ sưu tập Đệm Bông Tinh Khiết Mặt Chần Kim Cương & Kim Cương Plaza Hoàng Gia chính hãng tại kho Tuyến Hoa: Nổi bật với mẫu chần hoa 5 cánh chữ "GOOD LUCK", mẫu Lá Trúc, Tổ Ong và Lông Vũ Trắng trên nền gấm xám chì sạch sang, góc bọc da đen-kem và nguyên tem bảo hành 5 năm.',
    visualAnnotations: [
      {
        label: 'Họa tiết chần bông hoa 5 cánh "GOOD LUCK", Lá Trúc & Tổ Ong trên nền xám chì',
        detail:
          'Bề mặt vải gấm xám than được chần nổi chữ "GOOD LUCK" cùng hoa mai 5 cánh, lá trúc hoặc tổ ong tinh xảo; hệ thống đã lọc bỏ bản ảnh nháp dính vệt bút đỏ để giữ bản chụp sắc nét nhất.',
      },
      {
        label: 'Tem xanh dương "Kim Cương Plaza – Kim Cương Hoàng Gia – Airy Polyester Mattress"',
        detail:
          'Phiên bản kết hợp Đệm Cao Su Non – Tổng Hợp & Đệm Bông Tinh Khiết Mặt Chần thêu lông vũ trắng, bảo hành chính hãng 5 năm.',
      },
      {
        label: '4 góc bọc da Đen – Kem sang trọng kèm bộ tem vàng xanh & bảng giá nhà máy',
        detail:
          'Gia cố 4 góc đệm bằng da công nghiệp 2 tông màu đen – kem vừa chống sờn góc khi vận chuyển vừa tôn lên vẻ lịch lãm cho phòng ngủ.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'DKC-TH-01 (Đệm Kim Cương Mặt Chần Good Luck & Kim Cương Plaza Airy)' },
      { label: 'Thương hiệu', value: 'Đệm Kim Cương & Kim Cương Plaza Hoàng Gia Chính Hãng' },
      { label: 'Họa tiết mặt chần', value: 'Hoa Mai "GOOD LUCK" · Lá Trúc · Tổ Ong · Lông Vũ Trắng (Màu Xám Chì / Xám Ghi)' },
      { label: 'Giá tại Tuyến Hoa', value: '1.850.000đ (1m6×2m) | 2.050.000đ (1m8×2m) | 2.350.000đ (2m×2m2)' },
      { label: 'Chế độ bảo hành', value: 'Bảo hành chính hãng 5 năm – Đổi mới nếu lỗi nhà sản xuất' },
    ],
    articleParagraphs: [
      'Dòng Đệm Bông Tinh Khiết Mặt Chần Kim Cương & Kim Cương Plaza Hoàng Gia (Mã DKC-TH-01) vừa cập bến kho Tuyến Hoa với đầy đủ 4 họa tiết chần nổi được ưa chuộng nhất: mẫu hoa mai 5 cánh dập chữ "GOOD LUCK" may mắn, mẫu Lá Trúc thanh lịch, mẫu Tổ Ong hiện đại và mẫu thêu Lông Vũ Trắng.',
      'Toàn bộ các tấm đệm đều được bọc góc da đen-kem chắc chắn, đính kèm bộ tem nhãn vàng xanh "KIM CƯƠNG – ĐỆM BÔNG TINH KHIẾT" hoặc tem xanh dương "Kim Cương Plaza – Airy Polyester Mattress" cùng bảng giá niêm yết và phiếu bảo hành 5 năm.'
    ],
    facebookPostCopy:
      '💎 ĐỆM BÔNG TINH KHIẾT MẶT CHẦN KIM CƯƠNG "GOOD LUCK" & KIM CƯƠNG PLAZA HOÀNG GIA – BẢO HÀNH 5 NĂM! 💎\n' +
      '--------------------------------------------\n' +
      '📸 Ảnh chụp thực tế tại kho Tuyến Hoa: Đủ các mẫu chần nổi Hoa Mai "GOOD LUCK", Lá Trúc, Tổ Ong & Lông Vũ Trắng trên nền vải gấm xám chì siêu sạch và sang trọng!\n' +
      '✅ Góc đệm bọc da Đen – Kem lịch lãm, nguyên bộ tem nhãn vàng xanh Kim Cương & bảng giá nhà máy.\n' +
      '✅ Phiên bản Kim Cương Plaza Hoàng Gia (Airy Polyester Mattress): Kết hợp Cao Su Non Tổng Hợp & Bông Tinh Khiết Mặt Chần êm lưng, thoáng khí 4 mùa.\n' +
      '💰 GIÁ ƯU ĐÃI TẠI SHOWROOM TUYẾN HOA:\n' +
      '   • Cỡ 1,6m × 2,0m: 1.850.000đ / tấm (Giá TT: 2.450.000đ)\n' +
      '   • Cỡ 1,8m × 2,0m: 2.050.000đ / tấm (Giá TT: 2.750.000đ)\n' +
      '   • Cỡ 2,0m × 2,2m: 2.350.000đ / tấm (Giá TT: 3.100.000đ)\n' +
      '🚛 Miễn phí giao đệm tận giường – Bảo hành chính hãng 5 năm!\n' +
      '📞 Hotline/Zalo đặt hàng: 0989.655.388 – 0344.727.528 (Tuyến Hoa)',
  },
  {
    id: 'dem-gap-2-chan-mui-long-vu-tuyen-hoa-dlv01',
    code: 'DLV-TH-01',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Đệm Cao Su Non & Bông Ép Gấp 2 Chần Múi Tổ Ong Thêu Lông Vũ Trắng Thành Vải Bố Cao Cấp (Dày 18cm – 20cm) – Đủ 05 Góc Chụp Sắc Nét',
    shortTitle: 'Đệm Gấp 2 Chần Múi Lông Vũ Dày 18–20cm',
    priceDisplay: '1.850.000đ / tấm',
    marketPriceRange: 'Giá thị trường: 2.500.000đ – 3.150.000đ / tấm',
    marketPriceNote: 'Dòng đệm gấp 2 cao cấp tại Showroom Tuyến Hoa: Lõi cao su tổng hợp kết hợp bông ép kháng khuẩn dày 18–20cm, mặt trên chần múi tổ ong 3D thêu họa tiết Lông Vũ Trắng tinh khôi, thành đệm bọc vải bố Canvas sang trọng.',
    marketPriceTiers: [
      {
        sizeOrOption: 'Cỡ giường 1,6m × 2,0m × Dày 18cm (Gấp 2 chần múi tổ ong thêu lông vũ)',
        marketPrice: '2.500.000đ / tấm',
        storePrice: '1.850.000đ / tấm',
        note: 'Tặng kèm bộ ga gối lụa Tencel đồng bộ',
      },
      {
        sizeOrOption: 'Cỡ giường đôi 1,8m × 2,0m × Dày 18cm–20cm (Bán chạy số 1)',
        marketPrice: '2.850.000đ / tấm',
        storePrice: '2.050.000đ / tấm',
        note: 'Nằm êm ái nâng đỡ cột sống – Không xẹp lún',
      },
      {
        sizeOrOption: 'Cỡ đại 2,0m × 2,2m × Dày 20cm (Phòng ngủ Master / Phòng cưới)',
        marketPrice: '3.150.000đ / tấm',
        storePrice: '2.350.000đ / tấm',
        note: 'Xe bán tải Tuyến Hoa giao tận giường miễn phí',
      },
    ],
    numericPrice: 1850000,
    unitLabel: '1 tấm đệm gấp 2 chần múi lông vũ (Bảo hành 5 năm)',
    standardDimensions: 'Đủ cỡ: 1,6m × 2,0m | 1,8m × 2,0m | 2,0m × 2,2m (Độ dày 18cm – 20cm)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/DLV_TH_01_dem_long_vu_mat_tran_hd.webp',
    secondaryImages: [
      '/assets/aistudio/1792918016457_4373635352308930219_4373635352308930219_ce5968c3bf0facffcac3c3337b6368f8_6a935b43.webp',
      '/assets/aistudio/1792918016482_4373635352308930219_4373635352308930219_4312b35fb8fb2294dae9814c0fd63b76_efca6d23.webp',
      '/assets/aistudio/1792918016506_4373635352308930219_4373635352308930219_64e0bdcea0b4a6a81dd49838bee4f92b_9aa612e6.webp',
      '/assets/aistudio/1792918016531_4373635352308930219_4373635352308930219_923776db7491fe49943cc0401d79b4a6_02f36a9c.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/DLV_TH_01_dem_long_vu_mat_tran_hd.webp': {
        badge: 'Ảnh 1/5 · Banner HD Đệm Gấp 2 Chần Múi Lông Vũ Thành Vải Bố Dày 18–20cm',
        caption: 'Tổng hợp sắc nét dáng gập chữ A thành vải bố Canvas kem ghi và bề mặt chần múi tổ ong thêu lông vũ trắng tinh khôi.',
      },
      '/assets/aistudio/1792918016457_4373635352308930219_4373635352308930219_ce5968c3bf0facffcac3c3337b6368f8_6a935b43.webp': {
        badge: 'Ảnh 2/5 · Bề Mặt Đệm Chần Múi Tổ Ong Thêu Lông Vũ Trắng Dựng Ngang Tại Kho',
        caption: 'Khi mở phẳng hai tấm liền mạch khít 100%, bề mặt vải gấm dệt kim xám bạc chần múi tổ ong thêu nổi họa tiết Lông Vũ trắng tinh xảo.',
      },
      '/assets/aistudio/1792918016482_4373635352308930219_4373635352308930219_4312b35fb8fb2294dae9814c0fd63b76_efca6d23.webp': {
        badge: 'Ảnh 3/5 · Dáng Gập Chữ A Thành Vải Bố Canvas Dày 18–20cm',
        caption: 'Thành đệm bọc vải bố Canvas kem ghi đứng phom vuông vức như đệm khách sạn 5 sao, gập đôi linh hoạt dễ qua cầu thang.',
      },
      '/assets/aistudio/1792918016506_4373635352308930219_4373635352308930219_64e0bdcea0b4a6a81dd49838bee4f92b_9aa612e6.webp': {
        badge: 'Ảnh 4/5 · Cận Cảnh Bản Lề Gập Đôi & Viền Bo Xương Cá',
        caption: 'Đường viền bo xương cá to bản khâu máy công nghiệp 2 kim ôm chặt cạnh đệm, chống sờn rách và chống xẹp góc suốt 10 năm.',
      },
      '/assets/aistudio/1792918016531_4373635352308930219_4373635352308930219_923776db7491fe49943cc0401d79b4a6_02f36a9c.webp': {
        badge: 'Ảnh 5/5 · Cận Cảnh Ô Múi Chần Nổi Đa Điểm Thoáng Khí',
        caption: 'Các rãnh múi chần sâu tạo khe thoáng khí đối lưu, nâng đỡ êm ái vùng vai gáy và thắt lưng, không gây hầm bí mùa hè.',
      },
    },
    highlightTag: 'Mới Đăng · Chần Múi Lông Vũ Dày 18–20cm',
    summary:
      'Bộ 5 góc chụp thực tế sắc nét của dòng Đệm Gấp 2 Chần Múi Tổ Ong Thêu Lông Vũ Trắng cao cấp tại xưởng Tuyến Hoa: Thiết kế gập đôi linh hoạt nhưng khi trải phẳng liền mạch như đệm lò xo nguyên tấm, thành đệm bọc vải bố màu kem ghi chống bám bẩn.',
    visualAnnotations: [
      {
        label: 'Bề mặt chần múi tổ ong 3D thêu họa tiết Lông Vũ Trắng tinh khôi (Ảnh 2 & Ảnh 5)',
        detail:
          'Các ô múi chần sâu hình tổ ong tạo rãnh thoáng khí đối lưu, điểm xuyết họa tiết lông vũ trắng nổi bật trên nền gấm xám ghi sang trọng.',
      },
      {
        label: 'Thành đệm cao 18cm–20cm bọc vải bố Canvas kèm viền bo xương cá (Ảnh 3 & Ảnh 4)',
        detail:
          'Thành đệm đứng phom vuông vức như đệm khách sạn 5 sao; đường bo viền to bản khâu máy công nghiệp 2 kim chống bung chỉ suốt 10 năm.',
      },
      {
        label: 'Bản lề gập 2 thông minh – Dễ dàng vận chuyển qua cầu thang hẹp',
        detail:
          'Khắc phục hoàn toàn nhược điểm cồng kềnh của đệm lò xo nguyên tấm: có thể gập chữ A để vệ sinh hoặc dựng gọn sát tường khi chưa sử dụng.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'DLV-TH-01 (Đệm Gấp 2 Chần Múi Lông Vũ Tuyến Hoa – Bộ 5 Ảnh)' },
      { label: 'Giá thị trường', value: '2.500.000đ – 3.150.000đ / tấm' },
      { label: 'Giá tại Tuyến Hoa', value: '1.850.000đ (1m6×2m) | 2.050.000đ (1m8×2m) | 2.350.000đ (2m×2m2)' },
      { label: 'Độ dày tiêu chuẩn', value: '18cm – 20cm (Phom đệm dày sang trọng chuẩn giường hiện đại)' },
      { label: 'Bảo hành & Vận chuyển', value: 'Bảo hành 5 năm không xẹp lún · Giao tận giường miễn phí' },
    ],
    articleParagraphs: [
      'Dòng Đệm Gấp 2 Chần Múi Lông Vũ (Mã DLV-TH-01) là lựa chọn hoàn hảo cho các gia đình yêu thích vẻ sang trọng, bề thế của đệm dày 18cm–20cm nhưng vẫn muốn sự gọn nhẹ, dễ di chuyển qua cầu thang của thiết kế gập đôi.',
      'Toàn bộ 5 bức ảnh thực tế tại xưởng hiển thị trọn vẹn từng chi tiết: mặt trên là vải gấm dệt kim xám bạc chần múi tổ ong thêu họa tiết lông vũ trắng thanh thoát; phần thành xung quanh bọc vải bố Canvas màu ghi kem hiện đại, chống sờn rách và cực kỳ sạch sẽ.'
    ],
    facebookPostCopy:
      '✨ [SIÊU PHẨM MỚI VỀ] ĐỆM GẤP 2 CHẦN MÚI TỔ ONG THÊU LÔNG VŨ TRẮNG DÀY 18–20CM – ĐẸP NHƯ ĐỆM KHÁCH SẠN 5 SAO! ✨\n' +
      '--------------------------------------------\n' +
      '🔥 Bác nào thích nằm đệm dày 18–20cm nhìn sang trọng như đệm lò xo nguyên tấm nhưng lại ngại bê vác qua cầu thang hẹp thì chốt ngay mẫu Đệm Gấp 2 Chần Múi Lông Vũ này tại Showroom Tuyến Hoa nhé!\n' +
      '✅ Mặt trên: Vải gấm dệt kim chần múi tổ ong 3D thêu họa tiết Lông Vũ Trắng cực kỳ êm lưng, thoáng khí.\n' +
      '✅ Thành đệm: Bọc vải bố Canvas màu kem ghi sang trọng, bo viền xương cá siêu bền, không lo xẹp góc.\n' +
      '✅ Lõi đệm: Phôi cao su tổng hợp & bông ép nhiệt tỷ trọng cao – Nằm êm mà không bị võng lưng!\n' +
      '💰 GIÁ TẠI KHO TUYẾN HOA (Rẻ hơn thị trường 650k – 800k/tấm):\n' +
      '   • Cỡ 1,6m × 2,0m × 18cm: Chỉ 1.850.000đ (Giá TT: 2.500.000đ)\n' +
      '   • Cỡ 1,8m × 2,0m × 18–20cm: Chỉ 2.050.000đ (Giá TT: 2.850.000đ)\n' +
      '   • Cỡ 2,0m × 2,2m × 20cm: Chỉ 2.350.000đ (Giá TT: 3.150.000đ)\n' +
      '🎁 Bảo hành chính hãng 5 năm – Miễn phí xe bán tải chở tận nhà!\n' +
      '📞 Gọi/Zalo chốt đơn ngay: 0989.655.388 – 0344.727.528 (Showroom Tuyến Hoa)',
  },
  {
    id: 'dem-bong-ep-gam-do-phong-cuoi-kim-cuong-dgd01',
    code: 'DGD-TH-01',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Đệm Bông Ép Gấm Đỏ Hoàng Gia (Phòng Cưới) & Gấm Xám Lá Phong · Hoa Văn Cổ Điển Đóng Túi Kim Cương (Đủ 03 Góc Chụp)',
    shortTitle: 'Đệm Gấm Đỏ Phòng Cưới & Gấm Xám Lá Phong',
    priceDisplay: '1.450.000đ / tấm',
    marketPriceRange: 'Giá thị trường: 1.850.000đ – 2.450.000đ / tấm',
    marketPriceNote: 'Đệm bông ép gấp 3 & mặt chần vỏ Gấm Đỏ Hoàng Gia (chuyên dùng cho phòng cưới may mắn) và Gấm Xám Lá Phong / Xám Hoa Văn Cổ Điển sạch đẹp, đóng túi khóa kéo góc đen logo Kim Cương vàng chính hãng.',
    marketPriceTiers: [
      {
        sizeOrOption: 'Giường 1,6m × 2,0m × 9cm (Vỏ Gấm Đỏ Hoàng Gia / Gấm Xám Lá Phong)',
        marketPrice: '1.850.000đ / tấm',
        storePrice: '1.450.000đ / tấm',
        note: 'Gấp 3 gọn nhẹ, vỏ gấm có khóa kéo tháo giặt dễ dàng',
      },
      {
        sizeOrOption: 'Giường đôi 1,8m × 2,0m × 9cm (Chuẩn giường cưới truyền thống)',
        marketPrice: '2.150.000đ / tấm',
        storePrice: '1.650.000đ / tấm',
        note: 'Mua kèm Màn khung 1.000.000đ được giảm thêm 50.000đ',
      },
      {
        sizeOrOption: 'Bản dày 14cm – 18cm (Cỡ 1,8m × 2,0m hoặc 2,0m × 2,2m Mặt Chần)',
        marketPrice: '2.450.000đ / tấm',
        storePrice: '1.950.000đ / tấm',
        note: 'Bông ép cứng cáp phẳng lưng – Bảo hành 5 năm',
      },
    ],
    numericPrice: 1450000,
    unitLabel: '1 tấm Đệm Gấm Đỏ / Gấm Xám Lá Phong chính hãng',
    standardDimensions: '1,5m×1,9m | 1,6m×2,0m | 1,8m×2,0m | 2,0m×2,2m (Độ dày 9cm / 14cm / 18cm)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/DGD_TH_01_dem_gam_do_la_phong_hd.webp',
    secondaryImages: [
      '/assets/aistudio/1792918003114_4373635352308930219_4373635352308930219_183a5322d1c3677c81ea3c6eed04d596_c7602f66.webp',
      '/assets/aistudio/1792918003138_4373635352308930219_4373635352308930219_8dab47a7f373f06a9c0f8a93b6f426a3_9e0a77a6.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/DGD_TH_01_dem_gam_do_la_phong_hd.webp': {
        badge: 'Ảnh 1/3 · Banner HD Đệm Gấm Đỏ Hoàng Gia & Gấm Xám Lá Phong',
        caption: 'Bố cục Typography HD Be Vietnam Pro sắc nét: Bộ sưu tập Đệm Gấm Đỏ Phòng Cưới và Gấm Xám Lá Phong đóng túi Kim Cương vàng.',
      },
      '/assets/aistudio/1792918003114_4373635352308930219_4373635352308930219_183a5322d1c3677c81ea3c6eed04d596_c7602f66.webp': {
        badge: 'Ảnh 2/3 · Bộ 3 Tấm Đệm Mặt Chần Dựng Đứng (2 Gấm Đỏ Hoàng Gia & 1 Gấm Xám Lá Phong)',
        caption: 'Hai tấm Đệm Gấm Đỏ Hoàng Gia chần bông rực rỡ đặt hai bên tấm Đệm Gấm Xám Lá Phong ở giữa, bọc góc đen-vàng sang trọng.',
      },
      '/assets/aistudio/1792918003138_4373635352308930219_4373635352308930219_8dab47a7f373f06a9c0f8a93b6f426a3_9e0a77a6.webp': {
        badge: 'Ảnh 3/3 · Chồng 6 Kiện Đệm Gấp 3 Đóng Túi Khóa Kéo Góc Đen Logo Kim Cương Vàng',
        caption: '6 kiện đệm gấp 3 đóng túi khóa kéo "100% Poly Ester": Gồm 2 kiện Gấm Đỏ, 2 kiện Gấm Lá Phong và 2 kiện Gấm Hoa Cổ Điển.',
      },
    },
    highlightTag: 'Mới Đăng · Gấm Đỏ Phòng Cưới & Lá Phong',
    summary:
      'Trọn bộ hình ảnh thực tế lô Đệm Bông Ép Gấp 3 & Mặt Chần đóng túi Kim Cương tại kho Tuyến Hoa: Nổi bật với 2 tấm Gấm Đỏ Hoàng Gia dựng đứng hai bên tấm Gấm Xám Lá Phong cùng chồng 6 kiện đệm gấp 3 bọc túi khóa kéo góc đen in logo Kim Cương vàng.',
    visualAnnotations: [
      {
        label: 'Bộ 3 tấm Đệm Mặt Chần dựng đứng: 2 Gấm Đỏ Hoàng Gia & 1 Gấm Xám Lá Phong (Ảnh 2)',
        detail:
          'Vải gấm đỏ dệt hoa văn nổi chần bông rực rỡ cho phòng tân hôn, đặt cạnh mẫu gấm xám dệt hình lá phong thanh lịch.',
      },
      {
        label: 'Chồng 6 kiện Đệm Gấp 3 bọc túi khóa kéo góc đen logo Kim Cương vàng (Ảnh 3)',
        detail:
          'Mỗi túi đựng gồm 3 tấm gập gọn, góc túi bọc vải đen in logo Kim Cương vàng "100% Poly Ester", chia rõ 3 cặp hoa văn: Đỏ Hoàng Gia, Xám Lá Phong và Xám Hoa Cổ Điển.',
      },
      {
        label: 'Cốt bông ép nhiệt phẳng lưng chuẩn y khoa – Bảo hành 5 năm',
        detail:
          'Độ phẳng tối ưu giúp nâng đỡ cột sống cho cả người lớn tuổi, trẻ nhỏ và các cặp đôi mới cưới.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'DGD-TH-01 (Đệm Bông Ép Gấm Đỏ & Gấm Xám Lá Phong – Bộ 3 Ảnh)' },
      { label: 'Chất liệu vỏ', value: 'Vải Gấm Đỏ Hoàng Gia · Gấm Xám Lá Phong · Gấm Hoa Cổ Điển (Có khóa kéo)' },
      { label: 'Giá thị trường', value: '1.850.000đ – 2.450.000đ / tấm' },
      { label: 'Giá tại Tuyến Hoa', value: '1.450.000đ (1m6×2m) | 1.650.000đ (1m8×2m) | 1.950.000đ (Bản dày)' },
      { label: 'Bảo hành', value: 'Bảo hành 5 năm – Miễn phí giao tận nhà' },
    ],
    articleParagraphs: [
      'Vào mỗi mùa cưới hỏi và dịp cuối năm, dòng Đệm Bông Ép Vỏ Gấm Đỏ Hoàng Gia (Mã DGD-TH-01) tại Showroom Tuyến Hoa luôn được các bậc phụ huynh ưu tiên lựa chọn để sắm trọn bộ chăn ga gối đệm + màn khung cho phòng tân hôn.',
      'Song song với màu đỏ truyền thống, kho Tuyến Hoa luôn sẵn các kiện đệm vỏ Gấm Xám Lá Phong và Gấm Hoa Cổ Điển đóng túi khóa kéo Kim Cương ép cứng phẳng lưng, giá chỉ từ 1.450.000đ/tấm.'
    ],
    facebookPostCopy:
      '🌺 ĐỆM BÔNG ÉP GẤM ĐỎ PHÒNG CƯỚI & GẤM XÁM LÁ PHONG – BỀN ĐẸP, PHẲNG LƯNG, GIÁ TẬN GỐC! 🌺\n' +
      '--------------------------------------------\n' +
      '💍 Gia đình chuẩn bị sắm giường cưới hay thay đệm mới cho ông bà, bố mẹ thì tham khảo ngay lô Đệm Gấm Đỏ Hoàng Gia & Gấm Xám Lá Phong vừa về ngập kho Tuyến Hoa nhé!\n' +
      '✅ Ruột bông ép nhiệt trắng tinh khiết, độ cứng tiêu chuẩn nâng đỡ cột sống, không lún võng.\n' +
      '✅ Vỏ gấm dệt dày dặn (Đỏ Hoàng Gia, Xám Lá Phong, Xám Hoa Cổ Điển), đóng túi khóa kéo góc đen logo Kim Cương vàng.\n' +
      '💰 GIÁ BÁN LẺ RẺ NHƯ GIÁ BUÔN:\n' +
      '   • Cỡ 1,6m × 2,0m: Chỉ 1.450.000đ / tấm (Giá TT: 1.850.000đ)\n' +
      '   • Cỡ 1,8m × 2,0m: Chỉ 1.650.000đ / tấm (Giá TT: 2.150.000đ)\n' +
      '   • Bản dày 14cm–18cm: Chỉ 1.950.000đ / tấm (Giá TT: 2.450.000đ)\n' +
      '🎁 Mua combo Đệm + Màn khung 1.000.000đ/bộ được giảm thêm ngay tiền mặt & bao lắp tận giường!\n' +
      '📞 Gọi/Zalo: 0989.655.388 – 0344.727.528 (Showroom Tuyến Hoa)',
  },
  {
    id: 'dem-th-vicuna-luxury-sleep-5-sao-dvc01',
    code: 'DVC-TH-01',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Đệm Cao Cấp TH VICUNA Luxury Sleep Chuẩn 5 Sao – Bọc Góc Da Thêu Kim Cương Sang Trọng (Đủ 03 Ảnh Thực Tế)',
    shortTitle: 'Đệm TH VICUNA Luxury Sleep 5 Sao',
    priceDisplay: '2.150.000đ / tấm',
    marketPriceRange: 'Giá thị trường: 2.850.000đ – 3.550.000đ / tấm',
    marketPriceNote: 'Dòng đệm thương hiệu TH VICUNA Luxury Sleep 5 sao cao cấp nguyên đai nguyên kiện tại kho Tuyến Hoa: Góc đệm bọc da thêu nổi logo kim cương, mặt gấm chần múi lông vũ 3D siêu êm.',
    marketPriceTiers: [
      {
        sizeOrOption: 'Giường 1,6m × 2,0m (Đệm TH VICUNA Luxury Sleep 5 Sao)',
        marketPrice: '2.850.000đ / tấm',
        storePrice: '2.150.000đ / tấm',
        note: 'Bọc góc da cao cấp chống trầy xước 4 góc đệm',
      },
      {
        sizeOrOption: 'Giường đôi 1,8m × 2,0m (Kích thước chuẩn phòng cưới sang trọng)',
        marketPrice: '3.150.000đ / tấm',
        storePrice: '2.350.000đ / tấm',
        note: 'Nằm êm tĩnh lặng, nâng đỡ cột sống chuẩn 5 sao',
      },
      {
        sizeOrOption: 'Giường đại 2,0m × 2,2m (Bản Luxury dày dặn cho phòng lớn)',
        marketPrice: '3.550.000đ / tấm',
        storePrice: '2.650.000đ / tấm',
        note: 'Tặng kèm ga chống thấm hoặc bộ vỏ gối cao cấp',
      },
    ],
    numericPrice: 2150000,
    unitLabel: '1 tấm Đệm TH VICUNA Luxury Sleep 5 Sao',
    standardDimensions: 'Đủ cỡ: 1,6m × 2,0m | 1,8m × 2,0m | 2,0m × 2,2m (Độ dày 18cm – 20cm)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/DVC_TH_01_th_vicuna_5sao_bang_gia_hd.webp',
    secondaryImages: [
      '/assets/aistudio/1792918016629_4373635352308930219_4373635352308930219_d5df01664878568ea8e6066bf3bdb431_97fe4b70.webp',
      '/assets/aistudio/1792918016605_4373635352308930219_4373635352308930219_ff42bd0c92e3d13ea3f0b5801bac59b4_4b51f748.webp',
      '/assets/aistudio/1792918016580_4373635352308930219_4373635352308930219_3fd82c5b2fa089ea2e68a07151974250_668f1bab.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/DVC_TH_01_th_vicuna_5sao_bang_gia_hd.webp': {
        badge: 'Bảng Giá Điền Sẵn · Đệm TH VICUNA Luxury Sleep 5 Sao (2,15Tr – 2,65Tr)',
        caption: 'Banner HD tổng hợp 3 góc chụp thực tế kèm bảng giá niêm yết theo kích thước 1m6×2m (2.150.000đ), 1m8×2m (2.350.000đ) và 2m0×2m2 (2.650.000đ).',
      },
      '/assets/aistudio/1792918016629_4373635352308930219_4373635352308930219_d5df01664878568ea8e6066bf3bdb431_97fe4b70.webp': {
        badge: 'Ảnh 2/4 · Trọn Vẹn Dáng Đứng Đệm TH VICUNA Luxury Sleep 5 Sao',
        caption: 'Đã căn chỉnh khung 4:3 hiển thị trọn vẹn 4 góc bọc da thêu kim cương vàng, mặt chần múi lông vũ & tem bảng giá xanh lá.',
      },
      '/assets/aistudio/1792918016605_4373635352308930219_4373635352308930219_ff42bd0c92e3d13ea3f0b5801bac59b4_4b51f748.webp': {
        badge: 'Ảnh 3/4 · Cận Cảnh Tem Góc Vàng Kim "TH VICUNA – 100% Poly Ester"',
        caption: 'Các kiện đệm TH VICUNA đóng túi khóa kéo nguyên đai nguyên kiện, thành túi thêu logo Vương Miện & Kim Cương vàng kim.',
      },
      '/assets/aistudio/1792918016580_4373635352308930219_4373635352308930219_3fd82c5b2fa089ea2e68a07151974250_668f1bab.webp': {
        badge: 'Ảnh 4/4 · Tổng Kho Hàng Trăm Tấm Đệm TH VICUNA Sẵn Hàng Xuất Xưởng',
        caption: 'Sẵn kho đầy đủ các độ dày 14cm, 18cm, 20cm và kích thước 1m6, 1m8, 2m2 phục vụ đại lý và khách mua lẻ giá gốc.',
      },
    },
    highlightTag: 'Luxury Sleep 5 Sao · Bọc Góc Da Kim Cương',
    summary:
      'Bộ 3 ảnh chụp thực tế đã được chỉnh sáng và đóng khung chuẩn 4:3 cho dòng Đệm TH VICUNA Luxury Sleep 5 Sao tại kho Tuyến Hoa: Nổi bật với tem xanh – vàng kim 5 sao, 4 góc đệm gia cố ốp da thêu kim cương, mặt đệm gấm xám bạc chần bông siêu đàn hồi.',
    visualAnnotations: [
      {
        label: 'Nhãn hiệu "TH VICUNA – Luxury Sleep" 5 Sao chính hãng (Ảnh 1)',
        detail:
          'Thiết kế tem nhãn sang trọng kèm bảng báo giá chính hãng, cam kết tiêu chuẩn chất lượng giấc ngủ khách sạn 5 sao.',
      },
      {
        label: 'Ốp bảo vệ 4 góc đệm bằng da thêu kim cương tinh tế (Ảnh 1 & Ảnh 2)',
        detail:
          'Giúp 4 góc đệm luôn vuông vức, chống sờn rách khi di chuyển hoặc thay ga giường, tạo điểm nhấn đẳng cấp.',
      },
      {
        label: 'Tổng kho số lượng lớn đủ kích thước tại Tuyến Hoa (Ảnh 3)',
        detail:
          'Nhập và phân phối trực tiếp tại tổng kho, giúp khách hàng mua lẻ tiết kiệm từ 700.000đ – 900.000đ mỗi tấm.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'DVC-TH-01 (Đệm TH VICUNA Luxury Sleep 5 Sao – Bộ 3 Ảnh)' },
      { label: 'Giá thị trường', value: '2.850.000đ – 3.550.000đ / tấm' },
      { label: 'Giá tại Tuyến Hoa', value: '2.150.000đ (1m6×2m) | 2.350.000đ (1m8×2m) | 2.650.000đ (2m×2m2)' },
      { label: 'Thiết kế đặc biệt', value: 'Ốp da 4 góc thêu kim cương + Mặt chần bông Luxury êm sâu' },
      { label: 'Bảo hành chính hãng', value: 'Bảo hành 7 năm – Miễn phí vận chuyển tận nhà' },
    ],
    articleParagraphs: [
      'Đệm TH VICUNA Luxury Sleep (Mã DVC-TH-01) là dòng đệm phân khúc cao cấp được nhiều gia đình chọn mua cho phòng ngủ chính và phòng cưới nhờ ngoại hình sang trọng vượt trội: từ tem góc vàng kim, ốp da thêu kim cương ở 4 góc cho đến lớp vải gấm chần nổi họa tiết lông vũ.',
      'Hàng luôn có sẵn số lượng lớn nguyên bọc nilon hút ẩm tại kho Tuyến Hoa để quý khách đến nằm thử trực tiếp và chọn kích thước chuẩn cho chiếc giường của gia đình.'
    ],
    facebookPostCopy:
      '👑 ĐỆM TH VICUNA LUXURY SLEEP 5 SAO – SANG TRỌNG ĐẲNG CẤP CHO PHÒNG NGỦ HIỆN ĐẠI! 👑\n' +
      '--------------------------------------------\n' +
      '✨ Nhìn cận cảnh 4 góc đệm bọc da thêu kim cương và mặt gấm chần nổi của dòng Đệm TH VICUNA Luxury Sleep là thấy ngay độ xịn sò chuẩn khách sạn 5 sao!\n' +
      '✅ Độ đàn hồi êm ái, nâng đỡ trọn vẹn đường cong cơ thể, xoay trở mình hoàn toàn êm ru không gây tiếng động.\n' +
      '✅ Áo đệm vải gấm cao cấp thoáng khí 4 mùa, nguyên đai nguyên kiện từ nhà máy.\n' +
      '💰 BẢNG GIÁ TẬN GỐC TẠI SHOWROOM TUYẾN HOA:\n' +
      '   • Cỡ 1,6m × 2,0m: 2.150.000đ / tấm (Giá TT: 2.850.000đ)\n' +
      '   • Cỡ 1,8m × 2,0m: 2.350.000đ / tấm (Giá TT: 3.150.000đ)\n' +
      '   • Cỡ 2,0m × 2,2m: 2.650.000đ / tấm (Giá TT: 3.550.000đ)\n' +
      '🚛 Giao đệm tận giường miễn phí – Kiểm tra đúng tem TH VICUNA 5 sao mới thanh toán!\n' +
      '📞 Gọi/Zalo ngay: 0344.727.528 (Showroom Tuyến Hoa)',
  },
  {
    id: 'dem-gap-2-chan-mui-ke-caro-xam-ghi-dcr01',
    code: 'DCR-TH-01',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Đệm Gấp 2 Chần Múi Kẻ Caro Thành Xám Ghi & Kem Sáng Cỡ Lớn (1,8m × 2,0m × Dày 18cm) – Đủ 02 Phiên Bản Màu Thành Đệm',
    shortTitle: 'Đệm Gấp 2 Chần Múi Kẻ Caro Dày 18cm',
    priceDisplay: '1.750.000đ / tấm',
    marketPriceRange: 'Giá thị trường: 2.350.000đ – 2.850.000đ / tấm',
    marketPriceNote: 'Mẫu đệm gấp 2 chần múi vuông kẻ Caro hiện đại, độ dày chuẩn 18cm (ghi rõ thông số 18×2×18 trên kiện phôi tại xưởng), có 2 tùy chọn thành đệm màu Xám Ghi đậm và Kem Sáng.',
    marketPriceTiers: [
      {
        sizeOrOption: 'Giường 1,6m × 2,0m × Dày 18cm (Múi kẻ Caro thành Xám / Kem)',
        marketPrice: '2.350.000đ / tấm',
        storePrice: '1.750.000đ / tấm',
        note: 'Thiết kế múi vuông khỏe khoắn, sạch sẽ',
      },
      {
        sizeOrOption: 'Giường đôi 1,8m × 2,0m × Dày 18cm (Thông số chuẩn 18×2×18)',
        marketPrice: '2.600.000đ / tấm',
        storePrice: '1.950.000đ / tấm',
        note: 'Sẵn hàng tại kho cả bản thành Xám Đậm & Kem Sáng',
      },
      {
        sizeOrOption: 'Giường đại 2,0m × 2,2m × Dày 18cm',
        marketPrice: '2.850.000đ / tấm',
        storePrice: '2.250.000đ / tấm',
        note: 'Bảo hành 5 năm – Giao tận nơi miễn phí',
      },
    ],
    numericPrice: 1750000,
    unitLabel: '1 tấm Đệm Gấp 2 Chần Múi Kẻ Caro dày 18cm',
    standardDimensions: '1,6m × 2,0m × 18cm | 1,8m × 2,0m × 18cm | 2,0m × 2,2m × 18cm',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/DCR_TH_01_dem_caro_18cm_bang_gia_hd.webp',
    secondaryImages: [
      '/assets/aistudio/1792918016653_4373635352308930219_4373635352308930219_4e5893d4d7b1a42ce14f5c79a80e3b74_5615ca60.webp',
      '/assets/aistudio/1792918016678_4373635352308930219_4373635352308930219_e02b93233d85d3ba3faf920984a28150_e939a0e0.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/DCR_TH_01_dem_caro_18cm_bang_gia_hd.webp': {
        badge: 'Bảng Giá Điền Sẵn · Đệm Gấp 2 Chần Múi Kẻ Caro Dày 18cm (1,75Tr – 2,25Tr)',
        caption: 'Banner HD so sánh trực tiếp 2 phiên bản màu thành đệm (Xám Ghi Đậm & Kem Sáng) kèm bảng giá theo cỡ 1m6 (1.750.000đ), 1m8 (1.950.000đ) và 2m2 (2.250.000đ).',
      },
      '/assets/aistudio/1792918016653_4373635352308930219_4373635352308930219_4e5893d4d7b1a42ce14f5c79a80e3b74_5615ca60.webp': {
        badge: 'Ảnh 2/3 · Phiên Bản Thành Vải Bố Màu Xám Ghi Đậm (Dày 18cm)',
        caption: 'Mặt trên chần múi vuông kẻ Caro khỏe khoắn, thành đệm bọc vải bố màu Xám Ghi đậm sạch sẽ, đặt trên kiện phôi 18×2×18.',
      },
      '/assets/aistudio/1792918016678_4373635352308930219_4373635352308930219_e02b93233d85d3ba3faf920984a28150_e939a0e0.webp': {
        badge: 'Ảnh 3/3 · Phiên Bản Thành Vải Bố Màu Kem Sáng (Thông Số 18×2×18)',
        caption: 'Cùng mặt chần múi vuông kẻ Caro nhưng phối thành vải bố màu Kem Sáng thanh lịch, có tem góc Kim Cương chính hãng.',
      },
    },
    highlightTag: 'Đủ 2 Màu Thành Đệm · Chần Múi Caro 18cm',
    summary:
      'Bộ đôi ảnh thực tế đã căn chỉnh khung 4:3 trọn vẹn dáng đứng chữ A của dòng Đệm Gấp 2 Chần Múi Kẻ Caro dày 18cm tại xưởng Tuyến Hoa: Khách hàng bấm chọn xem trực tiếp giữa bản thành vải bố màu Xám Đậm và màu Kem Sáng.',
    visualAnnotations: [
      {
        label: 'Hệ thống ô chần múi vuông Caro phân bổ lực đồng đều',
        detail:
          'Các đường rãnh chần vuông vức giữ lớp bông và mút mặt trên cố định tuyệt đối, không bị xô lệch sau nhiều năm sử dụng.',
      },
      {
        label: 'Hai phiên bản màu thành đệm: Xám Ghi Đậm (Ảnh 1) & Kem Sáng (Ảnh 2)',
        detail:
          'Thành đệm Xám Ghi cực kỳ sạch khi nhà có trẻ nhỏ; thành đệm Kem Sáng lại hợp với giường gỗ sồi hoặc phòng ngủ tông sáng.',
      },
      {
        label: 'Độ dày thực tế 18cm (Thông số xưởng 18×2×18 ghi rõ dưới kiện đệm)',
        detail:
          'Đặt lên giường không cần dùng thêm chiếu hay topper phụ, độ cao vừa tầm ngồi lên xuống thoải mái.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'DCR-TH-01 (Đệm Gấp 2 Chần Múi Kẻ Caro Dày 18cm – Bộ 2 Màu)' },
      { label: 'Màu sắc thành đệm', value: 'Xám Ghi Đậm (Ảnh 1) & Kem Sáng (Ảnh 2)' },
      { label: 'Giá thị trường', value: '2.350.000đ – 2.850.000đ / tấm' },
      { label: 'Giá tại Tuyến Hoa', value: '1.750.000đ (1m6×2m) | 1.950.000đ (1m8×2m) | 2.250.000đ (2m×2m2)' },
      { label: 'Bảo hành', value: 'Bảo hành 5 năm chính hãng tại Showroom Tuyến Hoa' },
    ],
    articleParagraphs: [
      'Bên cạnh mẫu chần múi lông vũ, Xưởng & Showroom Tuyến Hoa còn sản xuất và phân phối dòng Đệm Gấp 2 Chần Múi Kẻ Caro (Mã DCR-TH-01) với thiết kế ô vuông khỏe khoắn, hiện đại, độ dày chuẩn 18cm.',
      'Sản phẩm có sẵn cả hai tông màu thành đệm là Xám Ghi Đậm và Kem Sáng để quý khách dễ dàng bấm chọn đối chiếu ngay trên thẻ sản phẩm.'
    ],
    facebookPostCopy:
      '🛋️ ĐỆM GẤP 2 CHẦN MÚI KẺ CARO DÀY 18CM – ĐỦ 2 MÀU THÀNH XÁM GHI & KEM SÁNG! 🛋️\n' +
      '--------------------------------------------\n' +
      '✅ Thiết kế mặt chần múi vuông kẻ Caro hiện đại, độ dày thực tế đủ 18cm cực kỳ tôn dáng giường.\n' +
      '✅ Có sẵn 2 bản màu thành vải bố: Màu Xám Ghi sạch khỏe khoắn & Màu Kem Sáng sang trọng.\n' +
      '💰 GIÁ XƯỞNG TUYẾN HOA:\n' +
      '   • Cỡ 1,6m × 2,0m × 18cm: 1.750.000đ / tấm (Giá TT: 2.350.000đ)\n' +
      '   • Cỡ 1,8m × 2,0m × 18cm: 1.950.000đ / tấm (Giá TT: 2.600.000đ)\n' +
      '   • Cỡ 2,0m × 2,2m × 18cm: 2.250.000đ / tấm (Giá TT: 2.850.000đ)\n' +
      '🚛 Giao miễn phí tận nhà – Bảo hành 5 năm không xẹp lún!\n' +
      '📞 Gọi/Zalo đặt hàng: 0344.727.528 (Showroom Tuyến Hoa)',
  },
  // ===========================================================================
  // 00-NEWEST. BỘ 03 BÀI ĐĂNG MỚI NHẤT TỪ LÔ 18 ẢNH VỪA TẢI LÊN:
  //            1. CHIẾU MÂY ĐIỀU HÒA SỢI NGẢI CỨU LÓT LƯỚI 3D NICOLAS NATURE HOME (IMG_5508 -> IMG_5531)
  //            2. RÈM BẠT CUỐN LƯỚI ĐEN GHI XUYÊN SÁNG CHE NẮNG MƯA HIÊN NHÀ (IMG_5470.JPG)
  // ===========================================================================
  // 00-ULTRA-TOP. BỘ 06 BÀI ĐĂNG TỪ 18 ẢNH VỪA TẢI LÊN (ĐÃ CHỈNH SỬA PHÔNG CHỮ BE VIETNAM PRO SẮC NÉT):
  //   1. SR-TH-02: CỬA HÀNG CHĂN GA GỐI ĐỆM NGỌC TUYẾN (IMG_5432 ĐÃ PHỤC CHẾ BIỂN HIỆU) & TÒA NHÀ 2 TẦNG
  //   2. DLX-EH-01: ĐỆM LÒ XO GOLD 3 VIỀN, PILLOW TOP, LUXURY & LÒ XO TÚI EVERHOME (IMG_5413, 5416, 5422, 5415, 5408)
  //   3. DCS-EH-01: NỆM CAO SU 100% THIÊN NHIÊN EVERHOME NGUYÊN KHỐI (IMG_5412, 5410, 5411, 5405)
  //   4. RTO-TH-01: VÁCH RÈM TỔ ONG CỬA VÒM TÂN CỔ ĐIỂN & NGĂN PHÒNG ĐIỀU HÒA (IMG_5433, 5434)
  //   5. RC-TH-01: RÈM CUỐN CHỐNG NẮNG VĂN PHÒNG & CỬA SỔ CẢN SÁNG 100% (IMG_5435, 5436, 5437, 5438)
  //   6. BC-TH-01: BẠT TỰ CUỐN LÒ XO TRÚC XANH, KẺ SỌC, LÁ CỌ & RÈM BẠT LƯỚI (IMG_5454, 5457, 5458, 5470)
  // ===========================================================================
  {
    id: 'toan-canh-showroom-tuyen-hoa-2-tang-sr02',
    code: 'SR-TH-02',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom',
    title: 'Showroom Cửa Hàng Chăn Ga Gối Đệm Ngọc Tuyến – Tuyến Hoa (IMG_5432 Phông Chữ Biển Hiệu Sắc Nét) & Tòa Nhà 2 Tầng Mặt Đường Lớn',
    shortTitle: 'Cửa Hàng Chăn Ga Gối Đệm Ngọc Tuyến – Tuyến Hoa (Đủ 5 Góc Chụp)',
    priceDisplay: 'Đệm 1,35Tr · Màn 1Tr',
    marketPriceRange: 'Đại lý cấp 1 Sông Hồng · Everhome · Everon · Kymdan',
    marketPriceNote: 'Đã phục chế & làm nét hoàn toàn biển hiệu Cửa Hàng Chăn Ga Gối Đệm Ngọc Tuyến (IMG_5432.PNG) bằng phông chữ Be Vietnam Pro sang trọng, rõ nét từng dấu tiếng Việt và số Hotline/Zalo: 0344.727.528.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Chăn Ga Gối Đệm Chính Hãng: Sông Hồng · Everhome · Everon · Kymdan',
        marketPrice: '1.850.000đ – 7.800.000đ',
        storePrice: '1.350.000đ – 5.850.000đ',
        note: 'Chiết khấu trực tiếp 25% – 35% tại Cửa hàng Ngọc Tuyến – Tuyến Hoa',
      },
      {
        sizeOrOption: '2. Màn Khung Inox Cao Cấp (Rộng 1,8m × Dài 2,0m) & Chiếu Mây Điều Hòa',
        marketPrice: '650.000đ – 1.300.000đ / bộ',
        storePrice: '450.000đ – 1.000.000đ / bộ',
        note: 'Bao lắp đặt hoàn thiện tận giường ngủ',
      },
      {
        sizeOrOption: '3. Rèm Vải Cản Nắng 100% · Rèm Tổ Ong Cửa Vòm · Rèm Cuốn · Bạt Tự Cuốn',
        marketPrice: '300.000đ – 1.150.000đ',
        storePrice: '220.000đ – 850.000đ',
        note: 'Miễn phí mang mẫu, khảo sát & lắp đặt tận nơi',
      },
    ],
    numericPrice: 600000,
    unitLabel: 'Đại lý cấp 1 chính hãng – Giao & lắp đặt miễn phí tận nhà',
    standardDimensions: 'Mặt tiền 2 mặt thoáng · Chuyên Sông Hồng · Everhome · Everon · Kymdan',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/SR_NT_01_cua_hang_ngoc_tuyen_typography_hd.webp',
    secondaryImages: [
      '/assets/aistudio/IMG_5432_ngoc_tuyen_goc_1_hd.webp',
      '/assets/aistudio/IMG_5432_ngoc_tuyen_goc_2_hd.webp',
      '/assets/aistudio/Gemini_Generated_Image_v2fukev2fukev2fu_6f3f19ae.webp',
      '/assets/aistudio/SR_TH_02_gian_kinh_tang_1.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/SR_NT_01_cua_hang_ngoc_tuyen_typography_hd.webp': {
        badge: 'Ảnh 1/5 · Poster HD Cửa Hàng Chăn Ga Gối Đệm Ngọc Tuyến (Phông Chữ Rõ Nét)',
        caption: 'Bản thiết kế chuẩn phông chữ Be Vietnam Pro sắc nét: Cửa Hàng Chăn Ga Gối Đệm Ngọc Tuyến – Chuyên Sông Hồng, Everhome, Everon, Kymdan (ĐT/Zalo: 0344.727.528).',
      },
      '/assets/aistudio/IMG_5432_ngoc_tuyen_goc_1_hd.webp': {
        badge: 'Ảnh 2/5 · Mặt Tiền Góc Ngã Ba Cửa Hàng Ngọc Tuyến (Đã Phục Chế Biển Hiệu)',
        caption: 'Biển hiệu chính diện đã được thay thế hoàn toàn phần chữ AI bị nhòe bằng phông chữ vàng kim – trắng tinh khôi, đọc rõ từng thương hiệu và số điện thoại 0344.727.528.',
      },
      '/assets/aistudio/IMG_5432_ngoc_tuyen_goc_2_hd.webp': {
        badge: 'Ảnh 3/5 · Không Gian Trưng Bày Đệm Gấp 3 & Chăn Ga Cưới (Góc Phải)',
        caption: 'Hàng chục kiện đệm bông ép gấp 3 Sông Hồng, Everhome, Everon xếp ngay ngắn cùng hệ kệ chăn ga gối lụa rực rỡ bên trong cửa hàng.',
      },
      '/assets/aistudio/Gemini_Generated_Image_v2fukev2fukev2fu_6f3f19ae.webp': {
        badge: 'Ảnh 4/5 · Toàn Cảnh Mặt Tiền Tòa Nhà 2 Tầng Showroom Tuyến Hoa',
        caption: 'Mặt tiền 3 gian kính lớn nằm ngay trục đường chính, vỉa hè rộng rãi đỗ ô tô tận cửa.',
      },
      '/assets/aistudio/SR_TH_02_gian_kinh_tang_1.webp': {
        badge: 'Ảnh 5/5 · Cận Cảnh 3 Gian Kính Trưng Bày Giường Đệm & Rèm Vải',
        caption: 'Gian trái trưng bày giường chăn ga gối đệm mẫu; gian phải trưng bày hàng trăm dải phông rèm đủ sắc màu.',
      },
    },
    highlightTag: 'Mới Chỉnh Sửa · Phông Chữ Biển Hiệu Rõ Nét 100%',
    summary:
      'Toàn cảnh Cửa Hàng Chăn Ga Gối Đệm Ngọc Tuyến (IMG_5432 đã được phục chế biển hiệu sắc nét bằng phông chữ Be Vietnam Pro) và Tòa nhà 2 tầng Showroom Tuyến Hoa: Đại lý cấp 1 phân phối chính hãng Sông Hồng, Everhome, Everon, Kymdan cùng hệ thống Màn Khung, Rèm Cửa, Bạt Che Nắng.',
    visualAnnotations: [
      {
        label: 'Biển hiệu Ngọc Tuyến đã được thiết kế lại phông chữ siêu nét',
        detail: 'Xử lý triệt để lỗi chữ AI bị nhòe trong ảnh gốc IMG_5432, hiển thị rõ nét: SÔNG HỒNG • EVERHOME • EVERON • KYMDAN và Hotline 0344.727.528.',
      },
      {
        label: 'Trưng bày đầy đủ Đệm Gấp 3, Đệm Lò Xo, Đệm Cao Su & Chăn Ga Cưới',
        detail: 'Sẵn hàng trăm tấm đệm chính hãng đủ kích thước 1m6×2m, 1m8×2m, 2m×2m2 giao ngay trong ngày.',
      },
      {
        label: 'Tư vấn tận tâm – Giao & lắp đặt miễn phí tận giường ngủ',
        detail: 'Đội xe bán tải Ngọc Tuyến – Tuyến Hoa vận chuyển miễn phí tận nơi tại Ứng Hòa và các huyện lân cận.',
      },
    ],
    specs: [
      { label: 'Mã bài đăng', value: 'SR-TH-02 (Cửa Hàng Chăn Ga Gối Đệm Ngọc Tuyến & Showroom 2 Tầng)' },
      { label: 'Thương hiệu phân phối', value: 'Đại lý cấp 1: Sông Hồng · Everhome · Everon · Kymdan · Liên Á' },
      { label: 'Ngành hàng chủ lực', value: 'Chăn Ga Gối Đệm · Màn Khung Inox · Rèm Cửa · Rèm Tổ Ong · Bạt Cuốn' },
      { label: 'Giờ mở cửa', value: '06:30 – 21:00 tất cả các ngày trong tuần' },
      { label: 'Hotline / Zalo', value: '0344.727.528 (Anh Tuyến – Phục vụ tận nơi)' },
    ],
    articleParagraphs: [
      'Bức ảnh mặt tiền Cửa Hàng Chăn Ga Gối Đệm Ngọc Tuyến (IMG_5432.PNG) vừa được chỉnh sửa hậu kỳ chuyên sâu: toàn bộ phần chữ biển hiệu bị nhòe do camera AI đã được tái tạo bằng phông chữ Be Vietnam Pro ExtraBold sắc nét, nổi bật trên nền xanh Hoàng Gia – vàng kim sang trọng.',
      'Tại cửa hàng, quý khách có thể trực tiếp kiểm tra tem mác và độ êm của các dòng đệm bông ép gấp 3 Sông Hồng, đệm lò xo Gold 3 Viền & cao su thiên nhiên Everhome, đệm Everon và Kymdan chính hãng với mức chiết khấu từ 25% đến 35% so với giá niêm yết.',
      'Kết hợp cùng không gian Showroom 2 tầng Tuyến Hoa chuyên Màn Khung, Rèm Vải, Rèm Tổ Ong Cửa Vòm và Bạt Tự Cuốn, chúng tôi cam kết mang tới giải pháp nội thất phòng ngủ và che nắng mưa trọn gói với giá tận gốc.'
    ],
    facebookPostCopy:
      '🏢 [SHOWROOM CHÍNH HÃNG] CỬA HÀNG CHĂN GA GỐI ĐỆM NGỌC TUYẾN – TUYẾN HOA: ĐẠI LÝ CẤP 1 SÔNG HỒNG • EVERHOME • EVERON • KYMDAN!\n' +
      '--------------------------------------------\n' +
      '✨ Kính mời Quý khách ghé thăm Cửa hàng Ngọc Tuyến – Tuyến Hoa (Chợ Cháy, Ứng Hòa, Hà Nội):\n' +
      '🛏️ ĐỆM CHÍNH HÃNG CHIẾT KHẤU 25% – 35%: Đệm bông ép Sông Hồng, Đệm lò xo Gold 3 Viền & Cao su thiên nhiên Everhome, Everon, Kymdan.\n' +
      '👑 MÀN KHUNG INOX CAO CẤP (Rộng 1,8m × Dài 2,0m): Chỉ 1.000.000đ / 1 bộ cả lắp.\n' +
      '🪟 RÈM CỬA – RÈM TỔ ONG CỬA VÒM – RÈM CUỐN – BẠT TỰ CUỐN: Gia công tại xưởng, bao lắp đặt hoàn thiện.\n' +
      '--------------------------------------------\n' +
      '🚛 Miễn phí xe bán tải giao hàng & lắp đặt tận nhà!\n' +
      '📞 Gọi/Zalo ngay: 0344.727.528 (Ngọc Tuyến – Tuyến Hoa)',
  },
  {
    id: 'dem-lo-xo-tui-gold-3-vien-everhome-dlx01',
    code: 'DLX-EH-01',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Đệm Lò Xo Gold 3 Viền, Pillow Top, Luxury & Lò Xo Túi Độc Lập Everhome Chính Hãng – Đủ 8 Góc Chụp Chữ Rõ Nét',
    shortTitle: 'Đệm Lò Xo Gold 3 Viền & Pillow Top Everhome (8 Góc Chụp)',
    priceDisplay: '2.850.000đ – 5.250.000đ',
    marketPriceRange: 'Giá thị trường: 3.850.000đ – 6.800.000đ / tấm',
    marketPriceNote: 'Bộ sưu tập đầy đủ 5 mẫu Đệm Lò Xo Everhome mới nhất vừa cập nhật (IMG_5413 Gold 3 Viền, IMG_5416 Pillow Top viền xám than, IMG_5422 Luxury chần kim cương, IMG_5415 Lò xo túi thành nỉ nâu xám & IMG_5408 Kho lõi lò xo túi) đã được đóng khung Typography HD rõ nét từng mức giá.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Đệm Lò Xo Túi Độc Lập Everhome (Cỡ 1,6m × 2,0m × dày 23cm)',
        marketPrice: '3.850.000đ / tấm',
        storePrice: '2.850.000đ / tấm',
        note: 'Có cả bản nguyên tấm và bản cuộn hút chân không tiện lợi',
      },
      {
        sizeOrOption: '2. Đệm Lò Xo Gold 3 Viền Hoàng Gia Everhome (IMG_5413 – Dày 27cm)',
        marketPrice: '6.200.000đ / tấm',
        storePrice: '4.850.000đ / tấm',
        note: 'Vải gấm Đan Mạch chần nổi + Viền xanh Gold 3 đường chỉ đại',
      },
      {
        sizeOrOption: '3. Đệm Lò Xo Pillow Top Viền Xám Than & Bản Luxury (IMG_5416, IMG_5422)',
        marketPrice: '6.800.000đ / tấm',
        storePrice: '5.250.000đ – 5.600.000đ / tấm',
        note: 'Lớp Pillow Top êm ái chuẩn khách sạn 5 sao – Bảo hành 10 năm',
      },
    ],
    numericPrice: 2850000,
    unitLabel: '1 tấm chính hãng Everhome (Miễn phí xe bán tải giao tận giường)',
    standardDimensions: 'Đủ cỡ 1,6m × 2,0m · 1,8m × 2,0m · 2,0m × 2,2m (Dày 23cm – 30cm)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/DLX_EH_01_dem_lo_xo_everhome_typography_hd.webp',
    secondaryImages: [
      '/assets/aistudio/IMG_5413_everhome_gold_3_vien_studio.webp',
      '/assets/aistudio/IMG_5416_everhome_pillow_top_giuong_trang.webp',
      '/assets/aistudio/IMG_5422_everhome_luxury_phong_ngu_go.webp',
      '/assets/aistudio/IMG_5415_everhome_lo_xo_tui_giuong_trang.webp',
      '/assets/aistudio/IMG_5408_kho_loi_lo_xo_tui_everhome.webp',
      '/assets/aistudio/IMG_5406_everhome_lo_xo_tui_cuon.webp',
      '/assets/aistudio/IMG_5407_tem_everhome_lo_xo_tui.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/DLX_EH_01_dem_lo_xo_everhome_typography_hd.webp': {
        badge: 'Ảnh 1/8 · Bảng Báo Giá 4 Dòng Đệm Lò Xo Everhome Chính Hãng (Typography HD)',
        caption: 'Tổng hợp 4 phiên bản cao cấp nhất: Gold 3 Viền (4,85Tr), Pillow Top Viền Xám (5,25Tr), Luxury Chần Kim Cương (5,60Tr) và Lò Xo Túi Độc Lập.',
      },
      '/assets/aistudio/IMG_5413_everhome_gold_3_vien_studio.webp': {
        badge: 'Ảnh 2/8 · Đệm Lò Xo Everhome Gold 3 Viền Cao Cấp (IMG_5413)',
        caption: 'Thiết kế 3 đường viền bo tròn chắc chắn, thành đệm dệt lượn sóng thêu logo vàng kim "GOLD – everhome", bảo hành chính hãng 10 năm.',
      },
      '/assets/aistudio/IMG_5416_everhome_pillow_top_giuong_trang.webp': {
        badge: 'Ảnh 3/8 · Đệm Lò Xo Everhome Pillow Top Viền Xám Than Trên Giường Trắng (IMG_5416)',
        caption: 'Ảnh chụp thực tế tại phòng mẫu: Thành đệm xám than kẻ ô vuông thêu logo cam-xanh Everhome sắc nét, mặt trên phủ lớp Pillow Top trắng tinh khôi.',
      },
      '/assets/aistudio/IMG_5422_everhome_luxury_phong_ngu_go.webp': {
        badge: 'Ảnh 4/8 · Đệm Lò Xo Túi Độc Lập Everhome Luxury Phòng Ngủ Ốp Gỗ (IMG_5422)',
        caption: 'Bề mặt chần gấm kim cương dày dặn kết hợp thành đệm thêu vương miện vàng kim sang trọng bậc nhất cho phòng ngủ Master.',
      },
      '/assets/aistudio/IMG_5415_everhome_lo_xo_tui_giuong_trang.webp': {
        badge: 'Ảnh 5/8 · Đệm Lò Xo Túi Độc Lập Thành Nỉ Nâu Xám Múi Dọc (IMG_5415)',
        caption: 'Mặt đệm chần gấm trắng họa tiết lục giác tổ ong êm ái, thành đệm bọc nỉ nâu xám chần múi dọc hiện đại đặt trên giường tân cổ điển.',
      },
      '/assets/aistudio/IMG_5408_kho_loi_lo_xo_tui_everhome.webp': {
        badge: 'Ảnh 6/8 · Kho Lõi Lò Xo Túi Độc Lập & Đệm Chần Gấm Tại Nhà Máy (IMG_5408)',
        caption: 'Cận cảnh hàng nghìn con lò xo túi độc lập bọc vải không dệt trắng tinh khiết xếp tầng tại kho nhà máy trước khi bọc gấm.',
      },
      '/assets/aistudio/IMG_5406_everhome_lo_xo_tui_cuon.webp': {
        badge: 'Ảnh 7/8 · Lô Đệm Lò Xo Túi Độc Lập Cuộn Tròn Hút Chân Không (IMG_5406)',
        caption: 'Công nghệ ép hút chân không cuộn gọn (Roll-pack) dễ dàng vận chuyển qua cầu thang nhỏ hẹp.',
      },
      '/assets/aistudio/IMG_5407_tem_everhome_lo_xo_tui.webp': {
        badge: 'Ảnh 8/8 · Cận Cảnh Tem Chính Hãng Everhome Lò Xo Túi (IMG_5407)',
        caption: 'Tem cam chính hãng "everhome ĐỆM LÒ XO TÚI - Hạnh phúc bền lâu" có mã QR xác thực xuất xứ.',
      },
    },
    highlightTag: 'Chính Hãng Everhome · Đủ 8 Góc Chụp Chữ Rõ Nét',
    summary:
      'Trọn bộ 5 dòng Đệm Lò Xo Everhome chính hãng (Gold 3 Viền, Pillow Top viền xám than, Luxury chần kim cương, Lò xo túi thành nỉ múi dọc & Kho lõi lò xo túi độc lập) đã được biên tập phông chữ Be Vietnam Pro sắc nét kèm bảng giá ưu đãi chiết khấu 25%–30%.',
    visualAnnotations: [
      {
        label: 'Đầy đủ 4 phân khúc: Lò Xo Túi (2,85Tr) · Gold 3 Viền (4,85Tr) · Pillow Top (5,25Tr) · Luxury (5,60Tr)',
        detail: 'Mỗi bức ảnh đều được gắn nhãn tên dòng đệm, cấu tạo và mức giá niêm yết rõ ràng bằng phông chữ không chân sắc nét.',
      },
      {
        label: 'Hệ thống lõi lò xo túi độc lập kháng gỉ (IMG_5408)',
        detail: 'Mỗi con lò xo thép cacbon được bọc trong túi vải riêng biệt giúp nâng đỡ cột sống 5 vùng, trở mình hoàn toàn không gây tiếng động.',
      },
      {
        label: 'Bảo hành chính hãng 10 năm – Miễn phí giao tận giường ngủ',
        detail: 'Cam kết hàng chính hãng Everhome 100%, đền gấp 10 lần nếu phát hiện hàng nhái.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'DLX-EH-01 (Đệm Lò Xo Gold 3 Viền, Pillow Top & Lò Xo Túi Everhome)' },
      { label: 'Thương hiệu', value: 'Everhome Chính Hãng – Đại lý cấp 1 Ngọc Tuyến – Tuyến Hoa' },
      { label: 'Giá Lò Xo Túi 1,6m × 2,0m', value: '2.850.000đ / tấm (Giá thị trường: 3.850.000đ)' },
      { label: 'Giá Bản Gold 3 Viền (IMG_5413)', value: '4.850.000đ / tấm (Dày 27cm chuẩn khách sạn 5 sao)' },
      { label: 'Giá Bản Pillow Top & Luxury', value: '5.250.000đ – 5.600.000đ / tấm (IMG_5416 & IMG_5422)' },
      { label: 'Chế độ bảo hành', value: 'Bảo hành chính hãng Everhome 10 năm không xẹp lún' },
    ],
    articleParagraphs: [
      'Bộ 05 hình ảnh thực tế vừa tải lên (IMG_5413, IMG_5416, IMG_5422, IMG_5415 và IMG_5408) giới thiệu trọn vẹn các phân khúc Đệm Lò Xo cao cấp nhất của thương hiệu Everhome đang có sẵn tại Showroom Ngọc Tuyến – Tuyến Hoa.',
      'Từ mẫu Đệm Lò Xo Gold 3 Viền màu xanh ghi sang trọng (IMG_5413), mẫu Đệm Lò Xo Pillow Top thành xám than thêu logo cam nổi bật trên giường trắng tân cổ điển (IMG_5416), mẫu Đệm Everhome Luxury chần kim cương trong phòng ngủ ốp gỗ (IMG_5422), cho tới cận cảnh kho lõi lò xo túi độc lập trắng tinh khiết tại nhà máy (IMG_5408) – tất cả đều được gắn chú thích phông chữ Be Vietnam Pro sắc nét.',
      'Quý khách đặt mua tại Tổng Kho Tuyến Hoa được hưởng mức giá chiết khấu trực tiếp 25%–30%: chỉ từ 2.850.000đ/tấm cho dòng lò xo túi tiêu chuẩn và 4.850.000đ – 5.600.000đ/tấm cho các dòng Gold 3 Viền, Pillow Top và Luxury.'
    ],
    facebookPostCopy:
      '🛏️ [TỔNG KHO ĐỆM EVERHOME TUYẾN HOA] ĐỆM LÒ XO GOLD 3 VIỀN, PILLOW TOP & LÒ XO TÚI ĐỘC LẬP CHÍNH HÃNG!\n' +
      '💰 GIÁ THỊ TRƯỜNG: 3.850.000đ – 6.800.000đ / tấm\n' +
      '🔥 GIÁ ƯU ĐÃI TẠI SHOWROOM TUYẾN HOA (CHIẾT KHẤU NGAY 25% – 30%):\n' +
      '   👉 Đệm Lò Xo Túi Độc Lập Everhome (1,6m × 2,0m): Chỉ 2.850.000đ / tấm\n' +
      '   👉 Đệm Lò Xo Gold 3 Viền Everhome (IMG_5413): Chỉ 4.850.000đ / tấm\n' +
      '   👉 Đệm Lò Xo Pillow Top Viền Xám Than (IMG_5416): Chỉ 5.250.000đ / tấm\n' +
      '   👉 Đệm Lò Xo Luxury Chần Kim Cương (IMG_5422): Chỉ 5.600.000đ / tấm\n' +
      '--------------------------------------------\n' +
      '📌 ƯU ĐIỂM VƯỢT TRỘI:\n' +
      '✔️ Hệ lõi lò xo túi độc lập êm ái tuyệt đối, trở mình không rung lắc, nâng đỡ cột sống 5 vùng.\n' +
      '✔️ Lớp mặt Pillow Top & vải gấm Đan Mạch kháng khuẩn, mát mẻ mùa hè – ấm áp mùa đông.\n' +
      '✔️ Cam kết chính hãng Everhome 100% – Bảo hành 10 năm tận nhà!\n' +
      '📞 Gọi/Zalo giao ngay tận giường: 0344.727.528 (Showroom Ngọc Tuyến – Tuyến Hoa)',
  },
  {
    id: 'nem-cao-su-100-thien-nhien-everhome-dcs01',
    code: 'DCS-EH-01',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Nệm Cao Su 100% Thiên Nhiên Everhome Nguyên Khối – Lỗ Tròn Thoáng Khí & Chân Vuông Chịu Lực (Đủ 5 Góc Chụp Chữ Rõ Nét)',
    shortTitle: 'Nệm Cao Su 100% Thiên Nhiên Everhome (5 Góc Chụp)',
    priceDisplay: '4.850.000đ – 5.850.000đ',
    marketPriceRange: 'Giá thị trường: 6.500.000đ – 8.200.000đ / tấm',
    marketPriceNote: 'Trọn bộ 03 ảnh thực tế chụp tại kho phôi Nệm Cao Su 100% Thiên Nhiên Everhome vừa tải lên (IMG_5412 lộ rõ mặt lỗ tròn & chân vuông, IMG_5410 kiện 7 tấm phôi trắng sữa, IMG_5411 kho phôi bọc nilon) đã được đóng khung Typography HD sắc nét.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Nệm Cao Su Thiên Nhiên Everhome 1,6m × 2,0m (Dày 5cm)',
        marketPrice: '4.950.000đ / tấm',
        storePrice: '3.650.000đ / tấm',
        note: 'Êm ái, gọn nhẹ, bảo hành 10 năm',
      },
      {
        sizeOrOption: '2. Nệm Cao Su Thiên Nhiên Everhome 1,6m × 2,0m (Dày 10cm chuẩn)',
        marketPrice: '6.500.000đ / tấm',
        storePrice: '4.850.000đ / tấm',
        note: 'Bán chạy số 1 – Tặng kèm 2 gối cao su non',
      },
      {
        sizeOrOption: '3. Nệm Cao Su Thiên Nhiên Everhome 1,8m × 2,0m (Dày 10cm – 15cm)',
        marketPrice: '7.800.000đ – 8.500.000đ / tấm',
        storePrice: '5.450.000đ – 5.850.000đ / tấm',
        note: 'Nâng đỡ 5 vùng cơ thể, chống đau mỏi lưng chuẩn y khoa',
      },
    ],
    numericPrice: 4850000,
    unitLabel: '1 tấm cao su thiên nhiên nguyên khối (Tặng kèm 2 gối cao su)',
    standardDimensions: 'Đủ cỡ 1,6m × 2,0m · 1,8m × 2,0m · Độ dày 5cm / 10cm / 15cm',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/DCS_EH_01_nem_cao_su_everhome_typography_hd.webp',
    secondaryImages: [
      '/assets/aistudio/IMG_5412_phoi_cao_su_lo_vuong_hd.webp',
      '/assets/aistudio/IMG_5410_kien_7_tam_cao_su_hd.webp',
      '/assets/aistudio/IMG_5411_kho_phoi_cao_su_boc_nilon_hd.webp',
      '/assets/aistudio/IMG_5405_everhome_cao_su_chan_vuong.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/DCS_EH_01_nem_cao_su_everhome_typography_hd.webp': {
        badge: 'Ảnh 1/5 · Bảng Báo Giá & Cấu Tạo Nệm Cao Su 100% Thiên Nhiên Everhome (HD)',
        caption: 'Thiết kế 4 khung ảnh sắc nét với phông chữ Be Vietnam Pro rõ ràng: Phôi cao su trắng sữa nguyên khối, cấu trúc lỗ tròn – chân vuông và giá ưu đãi tại Tuyến Hoa.',
      },
      '/assets/aistudio/IMG_5412_phoi_cao_su_lo_vuong_hd.webp': {
        badge: 'Ảnh 2/5 · Thực Tế 3 Tấm Phôi Cao Su Lộ Rõ Mặt Lỗ Tròn & Chân Vuông (IMG_5412)',
        caption: 'Nhìn trực diện cả mặt trên hàng nghìn lỗ thông hơi tròn nhỏ và mặt đáy cấu trúc chân vuông chịu lực vững chãi (Đã gắn nhãn chữ sắc nét).',
      },
      '/assets/aistudio/IMG_5410_kien_7_tam_cao_su_hd.webp': {
        badge: 'Ảnh 3/5 · Kiện 7 Tấm Phôi Nệm Cao Su Trắng Sữa Nguyên Khối (IMG_5410)',
        caption: 'Phôi cao su thiên nhiên màu trắng sữa tinh khiết dày 10cm–15cm, khử mùi tuyệt đối, bọc nilon chống bụi nguyên kiện.',
      },
      '/assets/aistudio/IMG_5411_kho_phoi_cao_su_boc_nilon_hd.webp': {
        badge: 'Ảnh 4/5 · Kho Phôi Nệm Cao Su Đóng Gói Nilon Tiêu Chuẩn Tại Xưởng (IMG_5411)',
        caption: 'Sẵn hàng số lượng lớn đủ kích thước 1m6×2m, 1m8×2m, 2m×2m2 tại Tổng Kho Đệm Tuyến Hoa, giao ngay trong ngày.',
      },
      '/assets/aistudio/IMG_5405_everhome_cao_su_chan_vuong.webp': {
        badge: 'Ảnh 5/5 · Cận Cảnh Logo Dập Nổi EVERHOME 100% Thiên Nhiên (IMG_5405)',
        caption: 'Thành nệm dập nổi chữ EVERHOME chính hãng sắc nét, cam kết 15–20 năm không xẹp lún.',
      },
    },
    highlightTag: '100% Cao Su Thiên Nhiên · Đủ 5 Ảnh Chữ Sắc Nét',
    summary:
      'Nệm Cao Su 100% Thiên Nhiên Everhome nguyên khối tại kho Tuyến Hoa (IMG_5412, IMG_5410, IMG_5411, IMG_5405): Mặt trên hàng nghìn lỗ thông hơi tròn đối lưu khí, mặt dưới cấu trúc chân vuông vững chãi nâng đỡ cột sống hoàn hảo suốt 15–20 năm.',
    visualAnnotations: [
      {
        label: '100% mủ cao su thiên nhiên nguyên khối màu trắng sữa (IMG_5410, IMG_5412)',
        detail: 'Độ đàn hồi tự nhiên bền bỉ 15–20 năm không xẹp lún, nâng đỡ trọn vẹn 5 vùng cơ thể từ đầu đến chân.',
      },
      {
        label: 'Hệ thống lỗ thông hơi tròn mặt trên & chân vuông mặt dưới',
        detail: 'Lưu thông không khí liên tục, chống hầm nóng lưng vào mùa hè và giữ ấm áp vào mùa đông.',
      },
      {
        label: 'Giá gốc tại Tổng Kho Tuyến Hoa tiết kiệm gần 2 triệu/tấm',
        detail: 'Cỡ 1,6m×2m×10cm chỉ 4.850.000đ; cỡ 1,8m×2m×10cm–15cm chỉ 5.450.000đ – 5.850.000đ, tặng kèm 2 gối cao su non.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'DCS-EH-01 (Nệm Cao Su 100% Thiên Nhiên Everhome)' },
      { label: 'Chất liệu cốt lõi', value: '100% Cao su thiên nhiên nguyên khối kháng khuẩn khử mùi' },
      { label: 'Giá cỡ 1,6m × 2,0m × 10cm', value: '4.850.000đ / tấm (Thị trường: 6.500.000đ/tấm)' },
      { label: 'Giá cỡ 1,8m × 2,0m × 10cm–15cm', value: '5.450.000đ – 5.850.000đ / tấm (Thị trường: 7.800.000đ)' },
      { label: 'Quà tặng kèm', value: 'Tặng ngay 02 ruột gối cao su non + Miễn phí giao tận phòng' },
      { label: 'Bảo hành chính hãng', value: '10 Năm không xẹp lún (Độ bền thực tế 15–20 năm)' },
    ],
    articleParagraphs: [
      'Nệm Cao Su 100% Thiên Nhiên Everhome (Mã DCS-EH-01) được sản xuất từ nguồn mủ cao su tự nhiên tinh khiết qua dây chuyền xử lý kháng khuẩn và khử mùi hiện đại, mang lại giấc ngủ êm sâu và hỗ trợ trị liệu đau mỏi lưng hiệu quả.',
      'Qua bộ 03 ảnh thực tế chụp trực tiếp tại kho vừa được chỉnh sáng và gắn chú thích phông chữ sắc nét (IMG_5412, IMG_5410, IMG_5411), quý khách có thể quan sát tận mắt chất phôi cao su trắng sữa nguyên khối cùng hệ thống lỗ thoáng khí tròn mặt trên và chân đế vuông chịu lực mặt dưới.',
      'Showroom Tuyến Hoa cam kết phân phối chính hãng với giá tận kho chỉ từ 4.850.000đ – 5.850.000đ/tấm, tặng kèm 02 gối cao su non và bảo hành 10 năm tận nhà.'
    ],
    facebookPostCopy:
      '🌿 [KHO NỆM CAO SU TUYẾN HOA] NỆM CAO SU 100% THIÊN NHIÊN EVERHOME NGUYÊN KHỐI – BẢO HÀNH 10 NĂM!\n' +
      '💰 GIÁ THỊ TRƯỜNG: 6.500.000đ – 8.200.000đ / tấm\n' +
      '🔥 GIÁ GỐC TẠI KHO TUYẾN HOA (TẶNG KÈM 2 GỐI CAO SU NON):\n' +
      '   👉 Cỡ 1,6m × 2,0m (Dày 5cm): Chỉ 3.650.000đ / tấm\n' +
      '   👉 Cỡ 1,6m × 2,0m (Dày 10cm): Chỉ 4.850.000đ / tấm\n' +
      '   👉 Cỡ 1,8m × 2,0m (Dày 10cm – 15cm): Chỉ 5.450.000đ – 5.850.000đ / tấm\n' +
      '--------------------------------------------\n' +
      '✅ 100% Cao su thiên nhiên nguyên khối đàn hồi chuẩn y khoa, nâng đỡ cột sống chống đau lưng.\n' +
      '✅ Hàng nghìn lỗ thoáng khí mặt trên & chân vuông mặt dưới thông thoáng 4 mùa.\n' +
      '✅ Bảo hành chính hãng 10 năm – Độ bền 15 đến 20 năm!\n' +
      '📞 Gọi/Zalo giao ngay tận nhà: 0344.727.528 (Showroom Tuyến Hoa – Ứng Hòa, Hà Nội)',
  },
  {
    id: 'vach-rem-to-ong-cua-vom-phong-khach-rto01',
    code: 'RTO-TH-01',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom',
    title: 'Vách Rèm Tổ Ong Cửa Vòm Tân Cổ Điển Nan Quạt Xòe (IMG_5433) & Vách Ngăn Phòng Điều Hòa (IMG_5434) – Chữ Rõ Nét',
    shortTitle: 'Vách Rèm Tổ Ong Cửa Vòm & Ngăn Phòng (3 Góc Chụp)',
    priceDisplay: '650k – 950k / m²',
    marketPriceRange: 'Giá thị trường: 880.000đ – 1.250.000đ / m²',
    marketPriceNote: 'Trọn bộ 02 công trình thực tế Vách Rèm Tổ Ong vừa tải lên (IMG_5433 hệ cửa vòm nan quạt xòe màu nâu cà phê & IMG_5434 bộ đôi vách ngăn phòng khách có điều hòa) đã được chỉnh sáng và gắn chú thích phông chữ Be Vietnam Pro sắc nét.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Vách Rèm Tổ Ong Ngăn Phòng Khách / Cầu Thang (Hệ kéo ngang)',
        marketPrice: '880.000đ / m²',
        storePrice: '650.000đ – 850.000đ / m²',
        note: 'Lõi giấy bạc 2 lớp giữ nhiệt điều hòa 98%',
      },
      {
        sizeOrOption: '2. Vách Rèm Tổ Ong Lắp Cửa Vòm Tân Cổ Điển (Vòm nan quạt IMG_5433)',
        marketPrice: '1.250.000đ / m²',
        storePrice: '750.000đ – 950.000đ / m²',
        note: 'Uốn vòm nhôm chuẩn xác theo độ cong thực tế của cửa',
      },
      {
        sizeOrOption: '3. Cửa Đi 2 Cánh Ghép Tổ Ong + Lưới Chống Muỗi (2 trong 1)',
        marketPrice: '1.350.000đ / m²',
        storePrice: '950.000đ / m²',
        note: 'Ban ngày kéo lưới đón gió, bật điều hòa kéo rèm tổ ong',
      },
    ],
    numericPrice: 650000,
    unitLabel: '1 m² hoàn thiện khung nhôm định hình & công lắp đặt',
    standardDimensions: 'Gia công theo kích thước cửa vòm cong, cửa thông phòng, vách ngăn điều hòa',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/RTO_TH_01_vach_to_ong_cua_vom_typography_hd.webp',
    secondaryImages: [
      '/assets/aistudio/IMG_5433_vach_to_ong_cua_vom_nan_quat.webp',
      '/assets/aistudio/IMG_5434_vach_to_ong_doi_phong_khach.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/RTO_TH_01_vach_to_ong_cua_vom_typography_hd.webp': {
        badge: 'Ảnh 1/3 · Bảng Giá Vách Rèm Tổ Ong Cửa Vòm & Ngăn Phòng Điều Hòa (HD)',
        caption: 'So sánh trực quan 2 mẫu thi công thực tế: Cửa vòm nan quạt xòe (IMG_5433) và Bộ đôi vách rèm tổ ong phòng khách lắp điều hòa (IMG_5434).',
      },
      '/assets/aistudio/IMG_5433_vach_to_ong_cua_vom_nan_quat.webp': {
        badge: 'Ảnh 2/3 · Thực Tế Vách Rèm Tổ Ong Cửa Vòm Kết Hợp Nan Quạt Xòe (IMG_5433)',
        caption: 'Phần vòm cong phía trên tạo hình nan quạt xòe sang trọng, phần dưới là cửa kéo ngang 2 cánh màu nâu cà phê khít tuyệt đối.',
      },
      '/assets/aistudio/IMG_5434_vach_to_ong_doi_phong_khach.webp': {
        badge: 'Ảnh 3/3 · Bộ Đôi Vách Rèm Tổ Ong Lắp Ô Kính Vòm Phòng Khách (IMG_5434)',
        caption: 'Hai bộ vách rèm tổ ong lắp đồng bộ dưới ô kính vòm trong phòng khách có điều hòa, lõi tráng bạc cản nhiệt và giữ lạnh 98%.',
      },
    },
    highlightTag: 'Mới Chỉnh Sửa · Cửa Vòm Nan Quạt IMG_5433 & 5434',
    summary:
      'Thi công thực tế Vách Rèm Tổ Ong ngăn lạnh điều hòa cho hệ cửa vòm tân cổ điển kết hợp nan quạt xòe (IMG_5433) và bộ đôi vách ngăn phòng khách lắp dưới ô kính vòm hiện đại (IMG_5434) – đã đóng khung Typography HD sắc nét.',
    visualAnnotations: [
      {
        label: 'Thiết kế cửa vòm nan quạt xòe kết hợp vách kéo 2 cánh (IMG_5433)',
        detail: 'Phần vòm cong phía trên được xếp nan tổ ong hình rẻ quạt sang trọng, phần dưới kéo mở 2 cánh nhẹ nhàng.',
      },
      {
        label: 'Lõi tráng bạc 2 lớp giữ hơi lạnh điều hòa 98% (IMG_5434)',
        detail: 'Ngăn hoàn toàn hơi lạnh thất thoát sang phòng bếp hoặc cầu thang, giúp điều hòa làm mát nhanh và tiết kiệm 40% điện.',
      },
      {
        label: 'Xếp gọn sát tường chỉ 10cm – Không vướng ray sàn',
        detail: 'Khi không bật điều hòa, đẩy xếp gọn vào khung nhôm hai bên trả lại lối đi rộng thoáng hoàn toàn.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'RTO-TH-01 (Vách Rèm Tổ Ong Cửa Vòm & Phòng Khách)' },
      { label: 'Đơn giá vách phẳng', value: '650.000đ – 850.000đ / m² cả lắp (Giá thị trường: 880.000đ/m²)' },
      { label: 'Đơn giá hệ cửa vòm cong', value: '750.000đ – 950.000đ / m² cả lắp (Giá thị trường: 1.250.000đ/m²)' },
      { label: 'Cấu tạo vải rèm', value: 'Vải không dệt ép nếp tổ ong 26mm + Lõi tráng bạc cách nhiệt' },
      { label: 'Màu sắc khung & rèm', value: 'Khung nhôm nâu cafe, ghi xám, trắng sứ, vân gỗ | Vải kem, nâu, ghi' },
      { label: 'Bảo hành kỹ thuật', value: '3 Năm tận nhà bởi Xưởng Nhôm Kính & Rèm Tuyến Hoa' },
    ],
    articleParagraphs: [
      'Bộ đôi hình ảnh thực tế IMG_5433.JPG và IMG_5434.JPG vừa cập nhật minh họa rõ nét kỹ thuật gia công Vách Rèm Tổ Ong Cửa Vòm Tân Cổ Điển bậc thầy của Xưởng Rèm Tuyến Hoa.',
      'Ở công trình IMG_5433, ô cửa đi vòm cong được chia làm 2 phần tinh xảo: nửa vòm phía trên xếp nan tổ ong mở xòe hình rẻ quạt cố định khít sát vòm tường, nửa dưới là hệ vách kéo ngang 2 cánh khung nhôm nâu cà phê. Ở công trình IMG_5434, hai ô cửa vòm lớn trong phòng khách lắp máy lạnh được trang bị đồng bộ 2 bộ vách rèm tổ ong cản nắng và giữ nhiệt điều hòa tuyệt đối.',
      'Toàn bộ hình ảnh đã được gắn chú thích phông chữ Be Vietnam Pro rõ nét kèm đơn giá trọn gói chỉ từ 650.000đ – 950.000đ/m² bao gồm cả khảo sát và lắp đặt tận nhà.'
    ],
    facebookPostCopy:
      '🏛️ [SIÊU PHẨM CỬA VÒM & NGĂN PHÒNG] VÁCH RÈM TỔ ONG NGĂN LẠNH ĐIỀU HÒA TUYẾN HOA (IMG_5433 & IMG_5434)!\n' +
      '💰 GIÁ THỊ TRƯỜNG: 880.000đ – 1.250.000đ / m²\n' +
      '🔥 GIÁ XUẤT XƯỞNG TUYẾN HOA (BAO ĐO ĐẠC & LẮP ĐẶT TẬN NHÀ):\n' +
      '   👉 Vách rèm tổ ong ngăn phòng khách / cầu thang: Chỉ 650.000đ – 850.000đ / m²\n' +
      '   👉 Vách rèm tổ ong uốn Cửa Vòm Nan Quạt Xòe: Chỉ 750.000đ – 950.000đ / m²\n' +
      '--------------------------------------------\n' +
      '✅ Lõi tráng bạc 2 lớp giữ nhiệt điều hòa 98%, tiết kiệm 40% tiền điện mùa hè.\n' +
      '✅ Kéo ra thành vách ngăn sang trọng – Đẩy xếp gọn sát tường chỉ 10cm, không vướng lối đi!\n' +
      '📞 Gọi/Zalo Anh Tuyến khảo sát miễn phí: 0344.727.528!',
  },
  {
    id: 'rem-cuon-chong-nang-van-phong-gia-dinh-rc01',
    code: 'RC-TH-01',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom',
    title: 'Rèm Cuốn Chống Nắng Văn Phòng, Showroom & Cửa Sổ Gia Đình Cản Sáng 100% (Đủ 5 Ảnh Chữ Sắc Nét: Ghi Xám, Kem Vàng, Xanh Ghi, Kem Be)',
    shortTitle: 'Rèm Cuốn Chống Nắng Văn Phòng & Gia Đình (5 Góc Chụp)',
    priceDisplay: '280.000đ / m²',
    marketPriceRange: 'Giá thị trường: 380.000đ – 450.000đ / m²',
    marketPriceNote: 'Trọn bộ 04 công trình Rèm Cuốn Chống Nắng 100% vừa tải lên (IMG_5435 vách kính quầy bar màu ghi xám, IMG_5436 cửa sổ màu xanh ghi, IMG_5437 văn phòng vách kính góc màu kem vàng, IMG_5438 phòng làm việc A5 màu kem be) đã được gắn chú thích phông chữ Be Vietnam Pro sắc nét.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Rèm Cuốn Trơn Cản Sáng 100% (Ghi Xám / Kem Vàng / Xanh Ghi / Kem Be)',
        marketPrice: '380.000đ / m²',
        storePrice: '280.000đ / m²',
        note: 'Vải phủ nhựa PVC chống nắng & tia UV tuyệt đối – Cả lắp đặt',
      },
      {
        sizeOrOption: '2. Rèm Cuốn Lưới Xuyên Sáng Văn Phòng & Quán Cafe (Cản nắng 85%)',
        marketPrice: '450.000đ / m²',
        storePrice: '320.000đ / m²',
        note: 'Chống chói mắt nhưng vẫn nhìn được không gian bên ngoài',
      },
      {
        sizeOrOption: '3. Rèm Cầu Vồng Hàn Quốc 2 Lớp So Le Cao Cấp',
        marketPrice: '650.000đ / m²',
        storePrice: '520.000đ / m²',
        note: 'Hộp máng nhôm sơn tĩnh điện sang trọng',
      },
    ],
    numericPrice: 280000,
    unitLabel: '1 m² hoàn thiện cả phụ kiện ống nhôm & công lắp đặt',
    standardDimensions: 'May đo lọt lòng khuôn cửa sổ hoặc phủ bì vách kính văn phòng lớn',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/RC_TH_01_rem_cuon_van_phong_typography_hd.webp',
    secondaryImages: [
      '/assets/aistudio/IMG_5435_rem_cuon_ghi_xam_quay_bar.webp',
      '/assets/aistudio/IMG_5437_rem_cuon_kem_vang_vach_kinh.webp',
      '/assets/aistudio/IMG_5436_rem_cuon_xanh_ghi_cua_so.webp',
      '/assets/aistudio/IMG_5438_rem_cuon_kem_be_van_phong_a5.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/RC_TH_01_rem_cuon_van_phong_typography_hd.webp': {
        badge: 'Ảnh 1/5 · Bảng Báo Giá 4 Tông Màu Rèm Cuốn Chống Nắng 100% (Typography HD)',
        caption: 'Tổng hợp 4 công trình thực tế với phông chữ Be Vietnam Pro sắc nét: Ghi xám hiện đại, Kem vàng ấm áp, Xanh dương ghi và Kem be trang nhã (Đồng giá 280.000đ/m² cả lắp).',
      },
      '/assets/aistudio/IMG_5435_rem_cuon_ghi_xam_quay_bar.webp': {
        badge: 'Ảnh 2/5 · Dãy Rèm Cuốn Màu Ghi Xám Lắp Vách Kính Dài Quầy Bar (IMG_5435)',
        caption: 'Hệ 6 tấm rèm cuốn màu ghi xám buông phẳng phiu dọc hành lang kính lớn, cản nắng 100% và làm dịu mát toàn bộ không gian.',
      },
      '/assets/aistudio/IMG_5437_rem_cuon_kem_vang_vach_kinh.webp': {
        badge: 'Ảnh 3/5 · Hệ Rèm Cuốn Màu Kem Vàng Lắp Full Vách Kính Góc Văn Phòng (IMG_5437)',
        caption: 'Lắp đồng bộ 8 tấm rèm cuốn màu kem vàng dưới trần thạch cao đèn LED hắt sáng, cách nhiệt giảm tải cho điều hòa âm trần.',
      },
      '/assets/aistudio/IMG_5436_rem_cuon_xanh_ghi_cua_so.webp': {
        badge: 'Ảnh 4/5 · Rèm Cuốn Màu Xanh Dương Ghi Lắp Lọt Lòng Cửa Sổ (IMG_5436)',
        caption: 'Thiết kế lắp gọn trong hốc tường cửa sổ 2 cánh, dây kéo hạt nhựa trợ lực nhẹ nhàng, không chiếm diện tích phòng.',
      },
      '/assets/aistudio/IMG_5438_rem_cuon_kem_be_van_phong_a5.webp': {
        badge: 'Ảnh 5/5 · Rèm Cuốn Màu Kem Be Phòng Hành Chính Tủ Hồ Sơ A5 (IMG_5438)',
        caption: 'Chống chói màn hình máy tính và máy in tuyệt đối, bề mặt vải phủ nhựa chống bám bụi dễ lau chùi.',
      },
    },
    highlightTag: 'Trọn Gói 280.000đ/m² · Đủ 5 Ảnh Chữ Rõ Nét',
    summary:
      'Bộ sưu tập 04 công trình Rèm Cuốn Chống Nắng 100% vừa tải lên (IMG_5435 màu ghi xám, IMG_5437 màu kem vàng, IMG_5436 màu xanh dương ghi & IMG_5438 màu kem be) đã được chỉnh sáng và đóng khung Typography HD sắc nét.',
    visualAnnotations: [
      {
        label: 'Cản nắng & cách nhiệt 100% cho vách kính lớn (IMG_5435, IMG_5437)',
        detail: 'Vải Polyester tráng nhựa PVC cản 100% ánh nắng chói chang, giúp màn hình máy tính không bị lóa và giảm tải cho điều hòa.',
      },
      {
        label: 'Lắp gọn lọt lòng cửa sổ – Không chiếm diện tích (IMG_5436, IMG_5438)',
        detail: 'Cuộn gọn hoàn toàn lên ống nhôm phía trên khi cần mở rộng tầm nhìn, cực kỳ gọn gàng cho bàn làm việc và tủ hồ sơ.',
      },
      {
        label: 'Giá xuất xưởng chỉ 280.000đ/m² bao gồm cả công lắp đặt',
        detail: 'Đầy đủ bảng màu Ghi xám, Kem vàng, Xanh dương ghi, Kem be; độ bền cơ học trên 10 năm.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'RC-TH-01 (Rèm Cuốn Chống Nắng Văn Phòng & Gia Đình)' },
      { label: 'Đơn giá rèm cuốn trơn', value: '280.000đ / m² cả lắp (Giá thị trường: 380.000đ/m²)' },
      { label: 'Đơn giá rèm cuốn lưới', value: '320.000đ / m² cả lắp (Giá thị trường: 450.000đ/m²)' },
      { label: 'Chất liệu vải', value: '75% PVC + 25% Polyester chống nắng 100%, chống bám bụi & chống ẩm' },
      { label: 'Màu sắc thực tế', value: 'Ghi xám (IMG_5435), Xanh ghi (IMG_5436), Kem vàng (IMG_5437), Kem be (IMG_5438)' },
      { label: 'Bảo hành phụ kiện', value: '3 Năm cho ống nhôm, dây kéo hạt nhựa cường lực và đầu khóa bi' },
    ],
    articleParagraphs: [
      'Bốn bức ảnh công trình thực tế vừa tải lên (IMG_5435, IMG_5436, IMG_5437 và IMG_5438) giới thiệu trọn bộ 4 tông màu Rèm Cuốn Chống Nắng 100% được ưa chuộng nhất tại Xưởng Rèm Tuyến Hoa.',
      'Từ dãy rèm cuốn màu ghi xám hiện đại lắp dọc vách kính quầy bar (IMG_5435), hệ rèm cuốn màu kem vàng lắp full vách kính góc văn phòng có điều hòa âm trần (IMG_5437), cho tới các bộ rèm cuốn lắp lọt lòng cửa sổ phòng làm việc màu xanh ghi (IMG_5436) và kem be (IMG_5438) – mỗi bức ảnh đều đã được gắn nhãn thông số và đơn giá bằng phông chữ Be Vietnam Pro sắc nét.',
      'Chỉ với 280.000đ/m² trọn gói bao gồm cả ống nhôm hợp kim, bộ đầu kéo bi trợ lực và công thợ lắp đặt tận nơi, quý khách đã sở hữu giải pháp chống nắng gọn gàng, bền bỉ trên 10 năm.'
    ],
    facebookPostCopy:
      '🪟 [XƯỞNG RÈM CUỐN TUYẾN HOA] RÈM CUỐN CHỐNG NẮNG 100% CHO VĂN PHÒNG, SHOWROOM & GIA ĐÌNH (IMG_5435 – IMG_5438)!\n' +
      '💰 GIÁ THỊ TRƯỜNG: 380.000đ – 450.000đ / m²\n' +
      '🔥 GIÁ TẠI XƯỞNG TUYẾN HOA: CHỈ 280.000Đ / M² (BAO LẮP ĐẶT HOÀN THIỆN)!\n' +
      '--------------------------------------------\n' +
      '✅ Cản nắng – Cản nhiệt 100%, chống chói màn hình máy tính và bảo vệ đồ nội thất.\n' +
      '✅ Bề mặt phủ nhựa chống bám bụi, lau chùi cực nhanh, kéo lên hạ xuống nhẹ nhàng.\n' +
      '✅ Đủ 4 tông màu thực tế: Ghi xám (IMG_5435), Xanh ghi (IMG_5436), Kem vàng (IMG_5437), Kem be (IMG_5438).\n' +
      '📞 Gọi/Zalo mang mẫu đo đạc miễn phí tận nơi: 0344.727.528 (Tuyến Hoa)!',
  },
  {
    id: 'bat-tu-cuon-nang-mua-mai-hien-bc01',
    code: 'BC-TH-01',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom',
    title: 'Bạt Tự Cuốn Lò Xo Hoa Văn Trúc Xanh (IMG_5454), Kẻ Sọc Xanh Trắng (IMG_5457), Lá Cọ Nâu Đồng (IMG_5458) & Rèm Bạt Lưới (Đủ 5 Ảnh Chữ Sắc Nét)',
    shortTitle: 'Bạt Tự Cuốn Lò Xo & Rèm Bạt Lưới Hiên Nhà (5 Góc Chụp)',
    priceDisplay: '220k – 280k / m²',
    marketPriceRange: 'Giá thị trường: 300.000đ – 380.000đ / m²',
    marketPriceNote: 'Trọn bộ 03 ảnh thực tế Bạt Tự Cuốn Lò Xo vừa tải lên (IMG_5454 hoa văn trúc xanh biệt thự, IMG_5457 bạt PVC kẻ sọc xanh trắng, IMG_5458 rèm bạt cuốn lá cọ nâu đồng hành lang) cùng Rèm Bạt Lưới Xuyên Sáng (IMG_5470) đã được đóng khung Typography HD sắc nét.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Bạt Tự Cuốn Lò Xo Kẻ Sọc Xanh Trắng / Hoa Trúc Xanh (IMG_5454, IMG_5457)',
        marketPrice: '300.000đ / m²',
        storePrice: '220.000đ / m²',
        note: 'Bạt nhựa PVC tráng nhựa 2 mặt chống mưa nắng 100% – Cả lắp',
      },
      {
        sizeOrOption: '2. Hệ Rèm Bạt Cuốn Hoa Văn Lá Cọ Nâu Đồng Sang Trọng (IMG_5458)',
        marketPrice: '330.000đ / m²',
        storePrice: '240.000đ / m²',
        note: 'Mẫu cao cấp cho hành lang biệt thự, nhà phố, trường học',
      },
      {
        sizeOrOption: '3. Rèm Bạt Cuốn Lưới Đen Nâu Xuyên Sáng Hiên Nhà (Mẫu IMG_5470)',
        marketPrice: '380.000đ / m²',
        storePrice: '280.000đ / m²',
        note: 'Cản nắng mưa 95%, thoáng gió, nhìn rõ không gian bên ngoài',
      },
      {
        sizeOrOption: '4. Mái Hiên Di Động Tay Khuỷu Quay Tay Khổ Lớn',
        marketPrice: '580.000đ / m ngang',
        storePrice: '450.000đ / m ngang',
        note: 'Khung càng nhôm đúc hợp kim dày + Bạt Hàn Quốc',
      },
    ],
    numericPrice: 220000,
    unitLabel: '1 m² hoàn thiện cả ống nhôm, thanh đáy & công lắp đặt',
    standardDimensions: 'May đo chuẩn theo kích thước sảnh biệt thự, hiên nhà, hành lang dài',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/BC_TH_01_bat_tu_cuon_hien_nha_typography_hd.webp',
    secondaryImages: [
      '/assets/aistudio/IMG_5454_bat_cuon_hoa_truc_biet_thu.webp',
      '/assets/aistudio/IMG_5457_bat_cuon_ke_soc_xanh_trang_hd.webp',
      '/assets/aistudio/IMG_5458_rem_bat_cuon_la_co_hanh_lang.webp',
      '/assets/aistudio/IMG_5470_rem_bat_luoi_xuyen_sang_hien_nha.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/BC_TH_01_bat_tu_cuon_hien_nha_typography_hd.webp': {
        badge: 'Ảnh 1/5 · Bảng Báo Giá 4 Mẫu Bạt Tự Cuốn Lò Xo & Rèm Bạt Hiên Nhà (HD)',
        caption: 'Tổng hợp 4 mẫu thực tế với phông chữ Be Vietnam Pro sắc nét: Hoa trúc xanh (220k/m²), Kẻ sọc xanh trắng (220k/m²), Lá cọ nâu đồng (240k/m²) và Lưới xuyên sáng (280k/m²).',
      },
      '/assets/aistudio/IMG_5454_bat_cuon_hoa_truc_biet_thu.webp': {
        badge: 'Ảnh 2/5 · Bạt Tự Cuốn Hoa Văn Trúc Xanh Che Sảnh Biệt Thự Mái Nhật (IMG_5454)',
        caption: 'Lắp đặt 2 bộ bạt tự cuốn họa tiết lá trúc xanh dịu mát che nắng mưa cho sảnh chính và ban công tầng 2 biệt thự.',
      },
      '/assets/aistudio/IMG_5457_bat_cuon_ke_soc_xanh_trang_hd.webp': {
        badge: 'Ảnh 3/5 · Bạt Tự Cuốn Lò Xo PVC Kẻ Sọc Xanh Trắng Che Kín Hiên Nhà (IMG_5457)',
        caption: 'Bạt nhựa PVC 3 lớp tráng nhựa bóng 2 mặt cản mưa tạt và nắng gắt 100%, neo dây cố định chắc chắn chống gió bão.',
      },
      '/assets/aistudio/IMG_5458_rem_bat_cuon_la_co_hanh_lang.webp': {
        badge: 'Ảnh 4/5 · Hệ Rèm Bạt Cuốn Hoa Văn Lá Cọ Nâu Đồng Che Hành Lang Dài (IMG_5458)',
        caption: 'Dãy 4 tấm rèm bạt cuốn họa tiết lá cọ nhiệt đới tông nâu đồng sang trọng, bảo vệ cửa gỗ và hành lang khỏi nắng hướng Tây.',
      },
      '/assets/aistudio/IMG_5470_rem_bat_luoi_xuyen_sang_hien_nha.webp': {
        badge: 'Ảnh 5/5 · Thực Tế Rèm Bạt Cuốn Lưới Đen Nâu Lắp Hiên Mái Ngói (IMG_5470)',
        caption: 'Rèm bạt lưới Polyester phủ nhựa màu đen nâu lắp lọt khung hiên nhà mái ngói đỏ: Cản nắng mưa 95% nhưng vẫn giữ tầm nhìn thoáng đãng.',
      },
    },
    highlightTag: 'Mới Chỉnh Sửa · Đủ 5 Ảnh Bạt Cuốn Chữ Sắc Nét',
    summary:
      'Bộ sưu tập 04 mẫu Bạt Tự Cuốn Lò Xo & Rèm Bạt Hiên Nhà thực tế (IMG_5454 hoa văn trúc xanh biệt thự, IMG_5457 kẻ sọc xanh trắng, IMG_5458 lá cọ nâu đồng hành lang & IMG_5470 lưới xuyên sáng) đã được đóng khung Typography HD sắc nét, giá trọn gói từ 220.000đ – 280.000đ/m².',
    visualAnnotations: [
      {
        label: 'Bạt tự cuốn hoa văn trúc xanh & kẻ sọc xanh trắng (IMG_5454, IMG_5457 – 220k/m²)',
        detail: 'Chuyên lắp cho sảnh biệt thự, hiên nhà phố, trường học; chống thấm nước mưa và tia UV tuyệt đối 100%.',
      },
      {
        label: 'Hệ rèm bạt cuốn hoa văn lá cọ nâu đồng & bạt lưới (IMG_5458, IMG_5470)',
        detail: 'Tông màu sang trọng hài hòa với kiến trúc cửa gỗ và mái ngói, bảo vệ nội thất hiên nhà bền bỉ 8–10 năm.',
      },
      {
        label: 'Trục cuốn nhôm hợp kim Φ63 & Lò xo tự hãm Đài Loan bền bỉ',
        detail: 'Kéo nhẹ xuống cài chốt là mặt bạt căng phẳng phiu, khi trời mát nhả chốt bạt tự động cuộn gọn lên sát dầm trên.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'BC-TH-01 (Bạt Tự Cuốn Lò Xo & Rèm Bạt Cuốn Hiên Nhà Tuyến Hoa)' },
      { label: 'Giá bạt trúc xanh / kẻ sọc', value: '220.000đ / m² trọn gói cả lắp (IMG_5454 & IMG_5457)' },
      { label: 'Giá bạt hoa văn lá cọ nâu đồng', value: '240.000đ / m² trọn gói cả lắp (IMG_5458)' },
      { label: 'Giá rèm bạt lưới xuyên sáng', value: '280.000đ / m² trọn gói cả lắp (IMG_5470)' },
      { label: 'Cơ cấu vận hành', value: 'Ống nhôm Φ63 + Thanh đáy chống gió + Lò xo tự cuốn Đài Loan' },
    ],
    articleParagraphs: [
      'Ba bức ảnh công trình thực tế vừa tải lên (IMG_5454, IMG_5457 và IMG_5458) kết hợp cùng mẫu Rèm Bạt Lưới Xuyên Sáng (IMG_5470) mang đến cái nhìn toàn diện về các dòng Bạt Tự Cuốn Lò Xo do Xưởng Tuyến Hoa trực tiếp sản xuất và thi công.',
      'Tùy theo kiến trúc ngôi nhà, quý khách có thể chọn mẫu Bạt Tự Cuốn Hoa Văn Trúc Xanh thanh nhã cho sảnh biệt thự mái Nhật (IMG_5454), mẫu Bạt PVC Kẻ Sọc Xanh Trắng cản mưa nắng 100% cho hiên nhà phố (IMG_5457), hoặc mẫu Rèm Bạt Cuốn Hoa Văn Lá Cọ Nâu Đồng sang trọng cho hành lang dài (IMG_5458).',
      'Tất cả các bức ảnh đều đã được chỉnh sáng và in chú thích phông chữ Be Vietnam Pro rõ nét với đơn giá niêm yết công khai từ 220.000đ đến 280.000đ/m² bao gồm cả công thợ lắp đặt hoàn thiện.'
    ],
    facebookPostCopy:
      '☀️🌧️ [CÔNG TRÌNH MỚI – XƯỞNG BẠT TUYẾN HOA] BẠT TỰ CUỐN LÒ XO BIỆT THỰ, HIÊN NHÀ & RÈM BẠT LÁ CỌ SANG TRỌNG!\n' +
      '💰 BÁO GIÁ TẬN XƯỞNG BAO LẮP ĐẶT HOÀN THIỆN:\n' +
      '🔹 1. Bạt tự cuốn lò xo hoa văn trúc xanh & kẻ sọc xanh trắng (IMG_5454, IMG_5457): Chỉ 220.000đ / m².\n' +
      '🔹 2. Hệ rèm bạt cuốn hoa văn lá cọ nâu đồng hành lang (IMG_5458): Chỉ 240.000đ / m².\n' +
      '🔹 3. Rèm bạt cuốn lưới đen nâu xuyên sáng hiên mái ngói (IMG_5470): Chỉ 280.000đ / m².\n' +
      '🔹 4. Mái hiên di động tay khuỷu quay tay: Chỉ 450.000đ / m ngang hoàn thiện.\n' +
      '--------------------------------------------\n' +
      '✅ Bạt PVC 3 lớp chống mưa nắng 100%, bảo vệ cửa gỗ và hiên nhà bền bỉ 8–10 năm.\n' +
      '✅ Hệ trục cuốn nhôm Φ63 & lò xo tự hãm kéo thả nhẹ nhàng trong 3 giây!\n' +
      '📞 Gọi/Zalo ngay Xưởng Tuyến Hoa: 0344.727.528',
  },
  {
    id: 'chieu-may-dieu-hoa-tuyen-hoa-cm01',
    code: 'CM-TH-01',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Chiếu Mây Điều Hòa Sợi Ngải Cứu Tự Nhiên Lót Lưới Tổ Ong 3D NICOLAS Nature Home – Tặng Kèm 2 Vỏ Gối & Túi Xách (Đủ 4 Góc Chụp)',
    shortTitle: 'Chiếu Mây Điều Hòa Ngải Cứu NICOLAS Nature Home (4 Góc Chụp)',
    priceDisplay: '450.000đ / bộ',
    marketPriceRange: 'Giá thị trường: 650.000đ – 850.000đ / bộ',
    marketPriceNote: 'Trọn bộ Chiếu Mây Điều Hòa Sợi Ngải Cứu NICOLAS Nature Home (Luxury) tại Showroom Tuyến Hoa gồm: 01 chiếu mây viền gấm thêu vàng kim + 02 vỏ gối mây đồng bộ + 01 túi xách khóa kéo xanh navy sang trọng.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Giường 1,6m × 2,0m (Chiếu mây NICOLAS + 2 vỏ gối + Túi xách)',
        marketPrice: '650.000đ / bộ',
        storePrice: '450.000đ / bộ',
        note: 'Có đai chun NICOLAS LUXURY cài 4 góc đệm',
      },
      {
        sizeOrOption: '2. Giường 1,8m × 2,0m (Kích thước chuẩn giường đôi phổ biến)',
        marketPrice: '750.000đ / bộ',
        storePrice: '490.000đ / bộ',
        note: 'Bán chạy số 1 mùa hè – Thoáng mát lưng, không buốt lạnh',
      },
      {
        sizeOrOption: '3. Giường đại 2,0m × 2,2m (Khổ rộng gia đình)',
        marketPrice: '850.000đ / bộ',
        storePrice: '550.000đ / bộ',
        note: 'Miễn phí giao hàng tận nhà',
      },
    ],
    numericPrice: 450000,
    unitLabel: 'Trọn bộ: 1 Chiếu mây NICOLAS + 2 Vỏ gối mây + Túi xách xanh navy',
    standardDimensions: 'Đủ cỡ 1,6m × 2,0m (450k) · 1,8m × 2,0m (490k) · 2,0m × 2,2m (550k)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/chieu_may_dieu_hoa_tuyen_hoa.webp',
    secondaryImages: [
      '/assets/aistudio/IMG_5508_chieu_may_nicolas_mat_tren.webp',
      '/assets/aistudio/IMG_5519_chieu_may_nicolas_luoi_3d_tui_xanh.webp',
      '/assets/aistudio/IMG_5527_chieu_may_nicolas_dai_chun_luxury.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/chieu_may_dieu_hoa_tuyen_hoa.webp': {
        badge: 'Ảnh 1/4 · Bảng Giá & Cấu Tạo Chiếu Mây Ngải Cứu NICOLAS Nature Home',
        caption: 'Tổng hợp 3 kích thước chuẩn (1m6×2m: 450k · 1m8×2m: 490k · 2m0×2m2: 550k) kèm 2 vỏ gối mây và túi đựng chính hãng tại Showroom Tuyến Hoa.',
      },
      '/assets/aistudio/IMG_5508_chieu_may_nicolas_mat_tren.webp': {
        badge: 'Ảnh 2/4 · Bề Mặt Sợi Mây Tự Nhiên & Ngải Cứu Thêu Logo NICOLAS (IMG_5508 – IMG_5511)',
        caption: 'Mặt trên đan khít từ sợi mây tự nhiên kết hợp tinh chất ngải cứu kháng khuẩn màu nâu trà sang trọng, viền lụa gấm thêu nhành trúc & chữ NICOLAS Nature Home.',
      },
      '/assets/aistudio/IMG_5519_chieu_may_nicolas_luoi_3d_tui_xanh.webp': {
        badge: 'Ảnh 3/4 · Mặt Dưới Lót Lưới Tổ Ong 3D & Túi Đựng Xanh Navy (IMG_5519 – IMG_5523)',
        caption: 'Lớp đệm lưới tổ ong 3D màu xanh ghi dày dặn đối lưu không khí 100%, đi kèm túi xách bảo quản màu xanh navy có quai xách tiện lợi.',
      },
      '/assets/aistudio/IMG_5527_chieu_may_nicolas_dai_chun_luxury.webp': {
        badge: 'Ảnh 4/4 · Cận Cảnh Sợi Đan Mịn & Đai Chun Định Vị NICOLAS LUXURY (IMG_5527 – IMG_5531)',
        caption: 'Sợi mây đan chéo bóng mịn không dằm xước, mặt sau trang bị đai chun dệt chữ vàng "NICOLAS LUXURY" cố định chắc chắn vào 4 góc đệm.',
      },
    },
    highlightTag: 'Sợi Mây Ngải Cứu NICOLAS · 450k/Bộ',
    summary:
      'Chiếu Mây Điều Hòa Sợi Ngải Cứu Tự Nhiên NICOLAS Nature Home (Luxury) cấu tạo 2 lớp thông minh: Mặt trên đan sợi mây tự nhiên kết hợp ngải cứu thảo mộc kháng khuẩn mát dịu, bo viền gấm thêu nhành trúc vàng kim; mặt dưới lót lưới tổ ong 3D thoáng khí kèm đai chun NICOLAS LUXURY cài 4 góc đệm.',
    visualAnnotations: [
      {
        label: 'Mặt trên sợi mây tự nhiên & thảo mộc ngải cứu (Natural Mugwort)',
        detail: 'Sợi mây đan khít bóng mịn, không dằm xước, tỏa hương thảo mộc dịu nhẹ giúp an thần và mát lưng ngay khi nằm phòng điều hòa.',
      },
      {
        label: 'Mặt dưới lót lưới tổ ong 3D thoáng khí + Đai chun NICOLAS LUXURY',
        detail: 'Lớp đệm lưới 3D đàn hồi êm ái, thoát mồ hôi cực nhanh và có 4 đai chun dệt chữ vàng cố định chống xô lệch trên mọi dòng đệm.',
      },
      {
        label: 'Trọn bộ kèm 2 vỏ gối mây đồng màu & túi xách xanh navy',
        detail: 'Mua 1 được 3: Gồm 01 chiếu mây điều hòa NICOLAS Nature Home, 02 vỏ gối mây sang trọng và 01 túi khóa kéo có cửa sổ trong suốt.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'CM-TH-01 (Chiếu Mây Ngải Cứu NICOLAS Nature Home Luxury)' },
      { label: 'Chất liệu cấu tạo', value: 'Mặt trên sợi mây & ngải cứu tự nhiên + Mặt dưới lưới tổ ong 3D' },
      { label: 'Giá cỡ 1,6m × 2,0m', value: '450.000đ / bộ (Thị trường: 650.000đ/bộ)' },
      { label: 'Giá cỡ 1,8m × 2,0m', value: '490.000đ / bộ (Thị trường: 750.000đ/bộ)' },
      { label: 'Giá cỡ 2,0m × 2,2m', value: '550.000đ / bộ (Thị trường: 850.000đ/bộ)' },
      { label: 'Phụ kiện đi kèm', value: 'Tặng kèm 02 vỏ gối mây đồng bộ + 01 túi xách xanh navy NICOLAS' },
    ],
    articleParagraphs: [
      'Chiếu Mây Điều Hòa Sợi Ngải Cứu Tự Nhiên NICOLAS Nature Home (Mã CM-TH-01) là dòng chiếu trải đệm cao cấp kết hợp giữa sợi mây tự nhiên tuyển chọn và tinh chất ngải cứu thảo mộc (Natural Mugwort), mang lại cảm giác mát dịu tự nhiên, không gây lạnh buốt lưng cho người lớn tuổi và trẻ nhỏ khi nằm điều hòa.',
      'Mặt trên của chiếu được dệt chéo tỉ mỉ với độ bóng mịn cao, xung quanh bo viền vải gấm màu nâu trà thêu nổi logo vàng kim "NICOLAS Nature Home" cùng biểu tượng nhành trúc thanh lịch. Mặt dưới được ép lớp lưới tổ ong 3D thoáng khí màu xanh ghi dày dặn, kèm 4 dây đai chun bản rộng dệt chữ "NICOLAS LUXURY" giúp định vị phẳng phiu vào 4 góc đệm.',
      'Tại Showroom Tuyến Hoa, mỗi bộ chiếu đều đi kèm sẵn 02 vỏ gối mây đồng bộ và túi xách khóa kéo màu xanh navy sang trọng với mức giá gốc tận kho: cỡ 1,6m×2,0m chỉ 450.000đ/bộ; cỡ 1,8m×2,0m chỉ 490.000đ/bộ; cỡ đại 2,0m×2,2m chỉ 550.000đ/bộ.'
    ],
    facebookPostCopy:
      '🌿 [SHOWROOM TUYẾN HOA] CHIẾU MÂY ĐIỀU HÒA SỢI NGẢI CỨU TỰ NHIÊN NICOLAS NATURE HOME – LÓT LƯỚI 3D CAO CẤP!\n' +
      '💰 GIÁ THỊ TRƯỜNG: 650.000đ – 850.000đ / bộ\n' +
      '🔥 GIÁ ƯU ĐÃI TẠI TUYẾN HOA (TRỌN BỘ CHIẾU + 2 VỎ GỐI MÂY + TÚI XÁCH XANH NAVY):\n' +
      '   👉 Cỡ 1,6m × 2,0m: Chỉ 450.000đ / bộ\n' +
      '   👉 Cỡ 1,8m × 2,0m: Chỉ 490.000đ / bộ\n' +
      '   👉 Cỡ 2,0m × 2,2m: Chỉ 550.000đ / bộ\n' +
      '--------------------------------------------\n' +
      '📞 Gọi/Zalo đặt ngay: 0344.727.528 (Showroom Tuyến Hoa – Chợ Cháy, Ứng Hòa, Hà Nội)',
  },
  {
    id: 'showroom-chan-ga-goi-dem-rem-tuyen-hoa-sr01',
    code: 'SR-TH-01',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom',
    title: 'Showroom Chăn Ga Gối Đệm & Rèm Cửa Tuyến Hoa – Giấc Ngủ Ngon, Cuộc Sống Trọn Vẹn (Đủ 4 Góc Chụp)',
    shortTitle: 'Showroom Chăn Ga Gối Đệm & Rèm Tuyến Hoa (4 Góc Chụp)',
    priceDisplay: 'Đệm 1,35Tr · Rèm 600k',
    marketPriceRange: 'Tiết kiệm 15% – 30% so với giá thị trường',
    marketPriceNote: 'Trưng bày đầy đủ Chăn Ga êm ái, Gối thư giãn, Đệm chính hãng vững chãi và Rèm Cửa sang trọng tại Showroom Tuyến Hoa ("Giấc ngủ ngon - Cuộc sống trọn vẹn").',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Chăn Ga Gối Lụa Tencel & Đệm Bông Ép / Lò Xo Chính Hãng',
        marketPrice: '1.650.000đ – 5.950.000đ',
        storePrice: '1.350.000đ – 4.450.000đ',
        note: 'Cam kết chính hãng 100%, bảo hành 5–10 năm',
      },
      {
        sizeOrOption: '2. Chiếu Mây Điều Hòa Ngải Cứu NICOLAS & Màn Khung Inox (1,8m × 2,0m)',
        marketPrice: '650.000đ – 1.300.000đ / bộ',
        storePrice: '450.000đ – 1.000.000đ / bộ',
        note: 'Giao tận nơi & bao lắp đặt hoàn thiện tận giường',
      },
      {
        sizeOrOption: '3. Rèm Vải Cản Nắng – Rèm Gỗ – Rèm Trúc – Rèm Tổ Ong',
        marketPrice: '750.000đ / m ngang',
        storePrice: '600.000đ / m ngang',
        note: 'Miễn phí mang mẫu, khảo sát & lắp đặt tận nhà',
      },
    ],
    numericPrice: 1000000,
    unitLabel: 'Trưng bày đầy đủ Chăn Ga Gối Đệm & Rèm Cửa chính hãng',
    standardDimensions: 'Giấc ngủ ngon - Cuộc sống trọn vẹn (Kính chào Quý khách)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/Showroom_Ch_n_Ga_G_i___m_Tuy_n_Hoa_0311597c.webp',
    secondaryImages: [
      '/assets/aistudio/SR_TH_01_khu_chan_ga_goi_dem_ben_trai.webp',
      '/assets/aistudio/SR_TH_01_khu_rem_vai_rem_go_ben_phai.webp',
      '/assets/aistudio/showroom_tuyen_hoa_stamped.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/Showroom_Ch_n_Ga_G_i___m_Tuy_n_Hoa_0311597c.webp': {
        badge: 'Ảnh 1/4 · Toàn Cảnh Mặt Tiền Showroom Chăn Ga Gối Đệm & Rèm Cửa Tuyến Hoa',
        caption: 'Biển hiệu hoa sen hồng "Tuyến Hoa Chăn Ga Gối Đệm – Giấc ngủ ngon - Cuộc sống trọn vẹn" cùng không gian trưng bày sáng sang trọng.',
      },
      '/assets/aistudio/SR_TH_01_khu_chan_ga_goi_dem_ben_trai.webp': {
        badge: 'Ảnh 2/4 · Phân Khu Bên Trái: Kệ Gỗ Trưng Bày Chăn Ga – Gối – Đệm Chính Hãng',
        caption: 'Hệ tủ kệ gỗ chiếu sáng LED ấm áp trưng bày hàng trăm bộ chăn ga lụa, gối nằm thư giãn và giường mẫu trải sẵn để quý khách thử trực tiếp.',
      },
      '/assets/aistudio/SR_TH_01_khu_rem_vai_rem_go_ben_phai.webp': {
        badge: 'Ảnh 3/4 · Phân Khu Bên Phải: Hệ Rèm Vải – Rèm Cửa – Rèm Gỗ – Rèm Trúc',
        caption: 'Khu vực treo mẫu thực tế đa dạng sắc màu rèm vải cản nắng, rèm voan thêu, rèm gỗ tự nhiên và bộ giường mẫu hoa xanh thanh lịch.',
      },
      '/assets/aistudio/showroom_tuyen_hoa_stamped.webp': {
        badge: 'Ảnh 4/4 · Bảng Niêm Yết Giá Tận Xưởng & Hotline Tư Vấn Tuyến Hoa',
        caption: 'Tổng hợp thông tin liên hệ và cam kết dịch vụ "Tư vấn nhiệt tình – Phục vụ chu đáo – Giá hợp lý" tại Showroom Tuyến Hoa (0344.727.528).',
      },
    },
    highlightTag: 'Showroom Chính Hãng Tuyến Hoa',
    summary:
      'Không gian trưng bày hiện đại của Showroom Chăn Ga Gối Đệm & Rèm Cửa Tuyến Hoa ("Giấc ngủ ngon - Cuộc sống trọn vẹn"): Khu vực bên trái trưng bày kệ chăn ga, gối, đệm chính hãng; khu vực bên phải trưng bày hệ rèm vải, rèm cửa, rèm gỗ, rèm trúc sang trọng.',
    visualAnnotations: [
      {
        label: 'Chăn Ga êm ái – Gối thư giãn – Đệm vững chãi',
        detail: 'Trưng bày sẵn các bộ chăn ga gối lụa thêu, chiếu mây điều hòa và đệm chính hãng để quý khách trải nghiệm trực tiếp.',
      },
      {
        label: 'Hệ Rèm Vải – Rèm Cửa – Rèm Gỗ – Rèm Trúc sang trọng',
        detail: 'Hàng trăm mẫu vải cản nắng 100%, rèm cầu vồng, rèm gỗ tự nhiên treo mẫu thực tế dễ dàng chọn lựa.',
      },
      {
        label: 'Thảm đỏ "Kính Chào Quý Khách" & Dịch vụ tận tâm',
        detail: 'Không gian sáng đẹp, đón tiếp chu đáo, miễn phí mang mẫu, vận chuyển và lắp đặt tận phòng ngủ.',
      },
    ],
    specs: [
      { label: 'Mã hình ảnh', value: 'SR-TH-01 (Không Gian Showroom Chăn Ga Gối Đệm & Rèm Tuyến Hoa)' },
      { label: 'Thông điệp thương hiệu', value: 'Tuyến Hoa – Chăn Ga Gối Đệm: Giấc ngủ ngon - Cuộc sống trọn vẹn' },
      { label: 'Ngành hàng bên trái', value: 'Chăn ga êm ái thoáng mát | Gối thư giãn | Đệm êm ấm vững chãi' },
      { label: 'Ngành hàng bên phải', value: 'Rèm vải | Rèm cửa | Rèm gỗ | Rèm trúc sang trọng thẩm mỹ' },
      { label: 'Hotline / Zalo tư vấn', value: '0344.727.528 (Giao & lắp đặt miễn phí tận nhà)' },
    ],
    articleParagraphs: [
      'Chào mừng Quý khách đến với Showroom Chăn Ga Gối Đệm & Rèm Cửa Tuyến Hoa – điểm đến tin cậy mang lại "Giấc ngủ ngon – Cuộc sống trọn vẹn" cho mọi gia đình.',
      'Không gian bên trong Showroom được bố trí khoa học làm 2 phân khu chuyên biệt: Phía bên trái là hệ thống kệ gỗ âm đèn LED trưng bày hàng trăm mẫu Chăn Ga lụa thoáng mát, Gối nằm thư giãn tốt cho sức khỏe và Đệm chính hãng êm ấm vững chãi. Phía bên phải là khu trưng bày thực tế các mẫu Rèm Vải cản nắng, Rèm Gỗ, Rèm Trúc và Màn Khung cao cấp.',
      'Quý khách ghé thăm Showroom sẽ được trực tiếp sờ tận tay chất vải, nằm thử độ êm của đệm và nhận mức giá gốc tận xưởng tiết kiệm 15% – 30% so với thị trường.'
    ],
    facebookPostCopy:
      '🌸 [SHOWROOM CHÍNH HÃNG] CHĂN GA GỐI ĐỆM & RÈM CỬA TUYẾN HOA – GIẤC NGỦ NGON, CUỘC SỐNG TRỌN VẸN!\n' +
      '--------------------------------------------\n' +
      '✨ Kính mời Quý khách ghé thăm không gian trưng bày chính hãng của Showroom Tuyến Hoa:\n' +
      '🛏️ CHĂN GA & CHIẾU MÂY NICOLAS: Êm ái – Thoáng mát, đủ mẫu phòng cưới & gia đình (Chiếu mây 3D chỉ từ 450.000đ/bộ).\n' +
      '☁️ GỐI NẰM: Thư giãn cổ vai gáy – Tốt cho sức khỏe.\n' +
      '🛡️ ĐỆM CHÍNH HÃNG: Êm ấm – Vững chãi, bảo hành 5–10 năm (Từ 1.350.000đ/tấm).\n' +
      '🪟 RÈM CỬA – RÈM VẢI – RÈM GỖ – RÈM TRÚC: Sang trọng – Thẩm mỹ (Rèm vải cản nắng chỉ 600.000đ/m ngang cả lắp).\n' +
      '👑 MÀN KHUNG INOX CAO CẤP (1,8m × 2,0m): Chỉ 1.000.000đ / 1 bộ bao lắp tận giường!\n' +
      '--------------------------------------------\n' +
      '🚛 Tư vấn nhiệt tình – Phục vụ chu đáo – Miễn phí mang mẫu và lắp đặt tận nhà!\n' +
      '📞 Gọi/Zalo ngay: 0344.727.528 (Showroom Tuyến Hoa – Chợ Cháy, Ứng Hòa, Hà Nội)',
  },
  {
    id: 'bo-chan-ga-goi-chan-bong-phoi-ren-cong-chua-han-quoc-tim-lavender-cglcc01',
    code: 'CGL-CC-01',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Bộ Chăn Ga Gối Chần Bông Phối Ren Công Chúa Hàn Quốc (Korean Princess) – Ga Phủ Viền Ren Hoa Trắng & Bèo Nhún 2 Tầng (Đủ 08 Màu Pastel Ngọt Ngào)',
    shortTitle: 'Bộ Chăn Ga Chần Bông Phối Ren Công Chúa Hàn Quốc (Đủ 8 Màu)',
    priceDisplay: '1.350.000đ / bộ',
    marketPriceRange: 'Giá thị trường: 1.950.000đ – 2.650.000đ / bộ',
    marketPriceNote: 'Siêu phẩm chăn ga gối phong cách Tiểu Thư Hàn Quốc (Korean Princess) vừa cập nhật trọn bộ 08 gam màu Pastel ngọt ngào (đã lọc bỏ 1 ảnh trùng màu Xanh Cốm): Mặt gối và diềm ga chần bông quả trám nổi dày dặn, chân váy ga phủ phối dải ren hoa trắng thêu nổi và bèo nhún 2 tầng bồng bềnh.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Trọn Bộ Chăn Ga Gối Phối Ren Công Chúa Hàn Quốc (Giường 1,6m×2m & 1,8m×2m)',
        marketPrice: '1.950.000đ – 2.250.000đ / bộ',
        storePrice: '1.350.000đ / bộ',
        note: 'Chọn đủ 8 màu: Tím Khoai Môn · Hồng Phấn · Xanh Cốm · Xám Ghi · Hồng Đào · Xanh Băng · Tím Nhạt · Cam Đào',
      },
      {
        sizeOrOption: '2. Trọn Bộ Chăn Ga Gối Phối Ren Công Chúa Hàn Quốc (Giường Đại 2,0m × 2,2m)',
        marketPrice: '2.350.000đ – 2.650.000đ / bộ',
        storePrice: '1.550.000đ / bộ',
        note: 'Gồm: 01 Ga phủ chần bông phối ren trắng + 01 Chăn chần bèo nhún + 04 Vỏ gối viền bèo đồng bộ',
      },
      {
        sizeOrOption: '3. Combo Phòng Cưới / Phòng Tiểu Thư: Bộ Ren Công Chúa + Màn Khung Ròng Rọc Tuyến Hoa',
        marketPrice: '3.250.000đ – 3.700.000đ / combo',
        storePrice: '2.250.000đ / combo (Tiết kiệm 100.000đ)',
        note: 'Miễn phí vận chuyển & bao lắp đặt tận giường khu vực Ứng Hòa – Hà Nội',
      },
    ],
    numericPrice: 1350000,
    unitLabel: '1 bộ Chăn Ga Gối Chần Bông Phối Ren Công Chúa (Có sẵn ruột chăn chần · Đủ 8 màu)',
    standardDimensions: 'Đủ cỡ giường 1,6m × 2,0m, 1,8m × 2,0m & 2,0m × 2,2m (8 màu Pastel)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/CGL_CC_01_ren_cong_chua_bang_gia_hd.webp',
    secondaryImages: [
      '/assets/aistudio/1792915225334_4373635352308930219_4373635352308930219_b1cc4f9fe287531332cb288e86597c7e_3574b865.webp',
      '/assets/aistudio/1792915225360_4373635352308930219_4373635352308930219_e38fff738e62a19643254e199a9e5550.webp',
      '/assets/aistudio/1792915225384_4373635352308930219_4373635352308930219_5dc45ce571529f90650ad1416fd99bc4.webp',
      '/assets/aistudio/1792915225409_4373635352308930219_4373635352308930219_5b23f6c6a529f7a52a4e56fbaf9883e1.webp',
      '/assets/aistudio/1792915225435_4373635352308930219_4373635352308930219_9dadbcffcbb6a7f2dd3a6fc4e50c509b.webp',
      '/assets/aistudio/1792915225461_4373635352308930219_4373635352308930219_3c349c87e8e53b1f67cf72b3db09c36c.webp',
      '/assets/aistudio/1792915225486_4373635352308930219_4373635352308930219_da4f8871606e7946c006883a8d8cdad5.webp',
      '/assets/aistudio/1792915225513_4373635352308930219_4373635352308930219_8b6e1f9698779e80aff9b2765b034825.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/CGL_CC_01_ren_cong_chua_bang_gia_hd.webp': {
        badge: 'Bảng Giá Điền Sẵn · Trọn Bộ 08 Màu Ren Công Chúa Hàn Quốc (1.350.000đ/bộ)',
        caption: 'Banner HD quy tụ đủ 8 gam màu Pastel Ren Công Chúa Hàn Quốc kèm bảng giá niêm yết: 1.350.000đ/bộ (1m6 & 1m8) và 1.550.000đ/bộ (2m0×2m2).',
      },
      '/assets/aistudio/1792915225334_4373635352308930219_4373635352308930219_b1cc4f9fe287531332cb288e86597c7e_3574b865.webp': {
        badge: 'Màu 1/8 · Tím Khoai Môn Đậm (Deep Taro / Lavender)',
        caption: 'Gam màu Tím Khoai Môn lãng mạn, kết hợp dải ren hoa trắng nổi bật ở chân ga phủ chần bông quả trám.',
      },
      '/assets/aistudio/1792915225360_4373635352308930219_4373635352308930219_e38fff738e62a19643254e199a9e5550.webp': {
        badge: 'Màu 2/8 · Hồng Phấn Pastel (Blush Pink Tiểu Thư)',
        caption: 'Tông Hồng Phấn ngọt ngào chuẩn phòng cưới Hàn Quốc, tôn sáng không gian phòng ngủ của các cặp đôi trẻ.',
      },
      '/assets/aistudio/1792915225384_4373635352308930219_4373635352308930219_5dc45ce571529f90650ad1416fd99bc4.webp': {
        badge: 'Màu 3/8 · Xanh Cốm Matcha (Sage Green Thanh Mát)',
        caption: 'Sắc Xanh Cốm non dịu mắt, mang lại cảm giác thư thái, tươi mát suốt 4 mùa (Đã lọc 1 ảnh trùng lặp).',
      },
      '/assets/aistudio/1792915225409_4373635352308930219_4373635352308930219_5b23f6c6a529f7a52a4e56fbaf9883e1.webp': {
        badge: 'Màu 4/8 · Xám Ghi Ánh Tím (Lilac Ash Grey Hiện Đại)',
        caption: 'Gam Xám Ghi pha ánh tím nhẹ nhàng, cực kỳ sạch sẽ, sang trọng và dễ phối với mọi màu sơn tường.',
      },
      '/assets/aistudio/1792915225435_4373635352308930219_4373635352308930219_9dadbcffcbb6a7f2dd3a6fc4e50c509b.webp': {
        badge: 'Màu 5/8 · Hồng Đào Dâu Tây (Rose Pink Ấm Áp)',
        caption: 'Sắc Hồng Đào đậm đà, tươi tắn hơn hồng phấn, được ưa chuộng làm bộ chăn ga tân hôn may mắn.',
      },
      '/assets/aistudio/1792915225461_4373635352308930219_4373635352308930219_3c349c87e8e53b1f67cf72b3db09c36c.webp': {
        badge: 'Màu 6/8 · Xanh Ngọc Băng (Ice Blue Pastel Tinh Khôi)',
        caption: 'Gam Xanh Băng trong trẻo phối ren hoa trắng tạo hiệu ứng mát lạnh, thanh lịch cho phòng ngủ.',
      },
      '/assets/aistudio/1792915225486_4373635352308930219_4373635352308930219_da4f8871606e7946c006883a8d8cdad5.webp': {
        badge: 'Màu 7/8 · Tím Tử Đinh Hương Nhạt (Light Lilac Pastel)',
        caption: 'Tông Tím Lilac pha kem sáng nhẹ nhàng, dịu dàng hơn bản Tím Khoai Môn đậm.',
      },
      '/assets/aistudio/1792915225513_4373635352308930219_4373635352308930219_8b6e1f9698779e80aff9b2765b034825.webp': {
        badge: 'Màu 8/8 · Cam Đào San Hô (Peach Apricot Rạng Rỡ)',
        caption: 'Gam Cam Đào ấm áp, trẻ trung, lên đèn vàng phòng ngủ cực kỳ lung linh và ấm cúng.',
      },
    },
    highlightTag: 'Mới Lên Sóng · Đủ 08 Màu Ren Công Chúa Hàn Quốc',
    summary:
      'Trọn bộ 08 gam màu Pastel ngọt ngào của mẫu Chăn Ga Gối Chần Bông Phối Ren Công Chúa Hàn Quốc (Korean Princess): Mặt gối và diềm ga chần quả trám nổi dày dặn, viền bèo nhún tiểu thư quanh chăn và gối, chân ga phủ rủ 2 tầng điểm dải ren hoa trắng thêu nổi cực kỳ duyên dáng.',
    visualAnnotations: [
      {
        label: 'Bảng 08 màu Pastel Hàn Quốc bấm chọn trực tiếp trên thẻ sản phẩm',
        detail:
          'Từ Tím Khoai Môn, Hồng Phấn, Xanh Cốm Matcha, Xám Ghi Ánh Tím đến Hồng Đào, Xanh Ngọc Băng, Tím Nhạt và Cam Đào San Hô – đáp ứng mọi sở thích và bản mệnh phong thủy.',
      },
      {
        label: 'Chân ga phủ rủ 2 tầng phối dải Ren Thêu Hoa Trắng & Bèo Nhún Sóng Lượn',
        detail:
          'Che kín hoàn toàn thành đệm và khung giường, tạo độ bồng bềnh lãng mạn chuẩn studio Hàn Quốc.',
      },
      {
        label: 'Mặt gối và diềm ga chần bông họa tiết quả trám cổ điển dày dặn',
        detail:
          'Giữ bề mặt ga và gối luôn căng phồng, êm ái, không bị xô lệch khi nằm và giữ ấm tuyệt vời.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'CGL-CC-01 (Bộ Chăn Ga Gối Chần Bông Phối Ren Công Chúa – Full 8 Màu)' },
      { label: 'Đủ 08 màu Pastel', value: 'Tím Đậm · Hồng Phấn · Xanh Cốm · Xám Ghi · Hồng Đào · Xanh Băng · Tím Nhạt · Cam Đào' },
      { label: 'Giá tại Tuyến Hoa', value: '1.350.000đ / bộ (1m6 & 1m8) | 1.550.000đ / bộ (2m×2m2)' },
      { label: 'Giá thị trường', value: '1.950.000đ – 2.650.000đ / bộ' },
      { label: 'Thành phần bộ', value: '01 Ga phủ chần bông phối ren trắng + 01 Chăn chần bông viền bèo + 04 Vỏ gối chần bèo' },
    ],
    articleParagraphs: [
      'Bộ Chăn Ga Gối Chần Bông Phối Ren Công Chúa Hàn Quốc (Mã CGL-CC-01) vừa được Showroom Tuyến Hoa cập nhật đầy đủ 08 gam màu Pastel ngọt ngào nhất năm nay: Tím Khoai Môn, Hồng Phấn, Xanh Cốm Matcha, Xám Ghi, Hồng Đào, Xanh Ngọc Băng, Tím Nhạt và Cam Đào San Hô.',
      'Toàn bộ mặt gối và phần diềm ga được chần bông quả trám nổi kỹ lưỡng, kết hợp lớp ren thêu hoa trắng chạy quanh chân giường. Quý khách bấm vào từng ô màu dưới ảnh chính để xem cận cảnh và đặt hàng với giá ưu đãi tại kho Tuyến Hoa chỉ 1.350.000đ/bộ.'
    ],
    facebookPostCopy:
      '👑🌸 [BST REN CÔNG CHÚA HÀN QUỐC – ĐỦ 08 MÀU PASTEL] BỘ CHĂN GA GỐI CHẦN BÔNG QUẢ TRÁM PHỐI REN HOA TRẮNG & BÈO NHÚN TIỂU THƯ! ✨\n' +
      '💰 GIÁ THỊ TRƯỜNG: 1.950.000đ – 2.650.000đ / bộ\n' +
      '🔥 GIÁ TẬN GỐC TẠI SHOWROOM TUYẾN HOA: Chỉ 1.350.000đ / bộ (Cỡ đại 2m×2m2: 1.550.000đ)!\n' +
      '--------------------------------------------\n' +
      '🎨 BẢNG 08 GAM MÀU NGỌT NGÀO ĐÃ LÊN KỆ (Bấm xem từng màu trên web):\n' +
      '   💜 1. Tím Khoai Môn Đậm (Lavender) lãng mạn\n' +
      '   🌸 2. Hồng Phấn Pastel (Blush Pink) ngọt ngào\n' +
      '   🍵 3. Xanh Cốm Matcha (Sage Green) thanh mát\n' +
      '   🩶 4. Xám Ghi Ánh Tím hiện đại, sạch sang\n' +
      '   🌷 5. Hồng Đào Dâu Tây (Rose Pink) phòng cưới\n' +
      '   🧊 6. Xanh Ngọc Băng (Ice Blue) trong trẻo\n' +
      '   🪻 7. Tím Tử Đinh Hương Nhạt (Light Lilac) dịu dàng\n' +
      '   🍑 8. Cam Đào San Hô (Peach Coral) ấm áp\n' +
      '✅ Ga phủ chần bông quả trám dày dặn, chân ga rủ 2 tầng phối ren hoa trắng + Chăn chần có ruột + 04 vỏ gối viền bèo.\n' +
      '📞 Gọi/Zalo Anh Tuyến chốt màu giao ngay: 0344.727.528!',
  },
  {
    id: 'bo-chan-ga-goi-lua-tencel-theu-chu-d-dror-hoa-anh-dao-4-mau-cgldr01',
    code: 'CGL-DR-01',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Bộ Chăn Ga Gối Lụa Tencel Cao Cấp Chần Bông Thêu Chữ "D – Dror" & Nhành Hoa Anh Đào (Đủ 04 Màu: Xanh Rêu Ngọc Bích · Hồng Đất · Đỏ Ruby · Xám Ghi Chì)',
    shortTitle: 'Bộ Lụa Tencel Thêu Chữ D – Dror & Hoa Anh Đào (Đủ 4 Màu)',
    priceDisplay: '1.450.000đ / bộ',
    marketPriceRange: 'Giá thị trường: 2.250.000đ – 2.950.000đ / bộ',
    marketPriceNote: 'Mẫu chăn ga gối Lụa Tencel 60s chần bông cao cấp thêu biểu tượng chữ "D – Dror" kết hợp nhành Hoa Anh Đào tinh xảo trên chăn và gối, diềm ga chần bông quả trám viền bèo tròn sang trọng: Có đủ 04 màu Xanh Rêu Ngọc Bích, Hồng Đất, Đỏ Ruby và Xám Ghi Chì.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Trọn Bộ Lụa Tencel Thêu D – Dror & Hoa Anh Đào (Giường 1,6m×2m & 1,8m×2m)',
        marketPrice: '2.250.000đ – 2.550.000đ / bộ',
        storePrice: '1.450.000đ / bộ',
        note: 'Chọn 1 trong 4 màu: Xanh Rêu Ngọc Bích · Hồng Đất · Đỏ Ruby · Xám Ghi Chì',
      },
      {
        sizeOrOption: '2. Trọn Bộ Lụa Tencel Thêu D – Dror & Hoa Anh Đào (Giường Đại 2,0m × 2,2m)',
        marketPrice: '2.650.000đ – 2.950.000đ / bộ',
        storePrice: '1.650.000đ / bộ',
        note: 'Gồm: 01 Ga phủ chần quả trám + 01 Chăn chần lụa Tencel + 02 Vỏ gối nằm + 02 Vỏ gối tựa/ôm',
      },
      {
        sizeOrOption: '3. Ưu Đãi Mua Combo 02 Bộ Hoặc Mua Kèm Đệm Tại Showroom Tuyến Hoa',
        marketPrice: '4.500.000đ – 5.100.000đ / 2 bộ',
        storePrice: '2.750.000đ / 2 bộ (Tiết kiệm 150.000đ)',
        note: 'Tặng túi đựng cao cấp & miễn phí giao tận nhà khu vực Ứng Hòa – Hà Nội',
      },
    ],
    numericPrice: 1450000,
    unitLabel: '1 bộ Chăn Ga Gối Lụa Tencel Chần Bông Thêu D – Dror (Đủ 4 màu)',
    standardDimensions: 'Đủ cỡ giường 1,6m × 2,0m, 1,8m × 2,0m & 2,0m × 2,2m (4 màu sang trọng)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/CGL_DR_01_dror_hoa_anh_dao_bang_gia_hd.webp',
    secondaryImages: [
      '/assets/aistudio/1792915265308_4373635352308930219_4373635352308930219_b56e4b9672559f5c6e88ef6004c1b545.webp',
      '/assets/aistudio/1792915265337_4373635352308930219_4373635352308930219_d8688e0d29240a931b6c455495632f75.webp',
      '/assets/aistudio/1792915265363_4373635352308930219_4373635352308930219_78b0d21996bd9d26062f5d73560dcf8b.webp',
      '/assets/aistudio/1792915265388_4373635352308930219_4373635352308930219_001d049ce5ae17faba67925ee554de97.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/CGL_DR_01_dror_hoa_anh_dao_bang_gia_hd.webp': {
        badge: 'Bảng Giá Điền Sẵn · 04 Màu Lụa Tencel Thêu D – Dror & Hoa Anh Đào (1.450.000đ/bộ)',
        caption: 'Banner HD tổng hợp đủ 4 gam màu (Xanh Rêu Ngọc Bích, Hồng Đất, Đỏ Ruby, Xám Ghi Chì) kèm bảng giá 1.450.000đ/bộ (1m6 & 1m8) và 1.650.000đ/bộ (2m0×2m2).',
      },
      '/assets/aistudio/1792915265308_4373635352308930219_4373635352308930219_b56e4b9672559f5c6e88ef6004c1b545.webp': {
        badge: 'Màu 1/4 · Xanh Rêu Ngọc Bích (Sage Jade Green Sang Trọng)',
        caption: 'Nền lụa Tencel Xanh Rêu Ngọc Bích mát rượi làm nổi bật họa tiết thêu nhành Hoa Anh Đào kem trắng & biểu tượng D – Dror.',
      },
      '/assets/aistudio/1792915265337_4373635352308930219_4373635352308930219_d8688e0d29240a931b6c455495632f75.webp': {
        badge: 'Màu 2/4 · Hồng Đất Quý Phái (Dusty Rose Hiện Đại)',
        caption: 'Tông Hồng Đất trầm ấm, thanh lịch, không kén tuổi và giữ vẻ sang trọng chuẩn phòng ngủ Master.',
      },
      '/assets/aistudio/1792915265363_4373635352308930219_4373635352308930219_78b0d21996bd9d26062f5d73560dcf8b.webp': {
        badge: 'Màu 3/4 · Đỏ Ruby Hỷ Sự (Ruby Red Phòng Cưới)',
        caption: 'Sắc Đỏ Ruby rực rỡ vượng khí kết hợp hoa anh đào thêu nổi ánh kim, lựa chọn hoàn hảo cho mùa cưới hỏi.',
      },
      '/assets/aistudio/1792915265388_4373635352308930219_4373635352308930219_001d049ce5ae17faba67925ee554de97.webp': {
        badge: 'Màu 4/4 · Xám Ghi Chì Chần Quả Trám (Charcoal Grey)',
        caption: 'Gam Xám Ghi Chì nam tính, sạch sẽ, tôn bật đường chần bông quả trám và chỉ thêu nổi sắc nét.',
      },
    },
    highlightTag: 'Mới Lên Sóng · Lụa Tencel Thêu D – Dror & Hoa Anh Đào (4 Màu)',
    summary:
      'Sự kết hợp hoàn mỹ giữa chất liệu Lụa Tencel 60s bóng mượt, ga phủ chần bông quả trám dày dặn và nghệ thuật thêu nổi chữ "D – Dror" quyện cùng nhành Hoa Anh Đào thanh tao: Sẵn kho đủ 04 màu Xanh Rêu Ngọc Bích, Hồng Đất, Đỏ Ruby và Xám Ghi Chì.',
    visualAnnotations: [
      {
        label: 'Họa tiết thêu nổi chữ "D – Dror" & Nhành Hoa Anh Đào tinh xảo',
        detail:
          'Thêu vi tính mật độ cao bằng chỉ tơ bóng trên cả mặt chăn và vỏ gối, không bung chỉ, không cộm rát khi nằm.',
      },
      {
        label: 'Ga phủ & Chăn chần bông quả trám kèm viền bèo sò duyên dáng',
        detail:
          'Lớp bông tấm siêu nhẹ chần cố định giúp ga trải phẳng phiu trên mặt đệm, chăn đắp êm mát mùa hè và ấm áp mùa thu đông.',
      },
      {
        label: 'Đủ 04 gam màu thời thượng: Xanh Rêu · Hồng Đất · Đỏ Ruby · Xám Ghi Chì',
        detail:
          'Bấm chọn từng ô màu ngay trên thẻ sản phẩm để đối chiếu trực tiếp màu sắc phù hợp với nội thất phòng ngủ của gia đình.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'CGL-DR-01 (Bộ Lụa Tencel Chần Bông Thêu D – Dror & Hoa Anh Đào)' },
      { label: 'Bảng 04 màu có sẵn', value: '1. Xanh Rêu Ngọc Bích | 2. Hồng Đất | 3. Đỏ Ruby Cưới | 4. Xám Ghi Chì' },
      { label: 'Giá tại Tuyến Hoa', value: '1.450.000đ / bộ (1m6 & 1m8) | 1.650.000đ / bộ (2m×2m2)' },
      { label: 'Giá thị trường', value: '2.250.000đ – 2.950.000đ / bộ' },
      { label: 'Chất liệu & Quy cách', value: 'Lụa Tencel 60s chần bông quả trám – Ga phủ + Chăn chần + 4 Vỏ gối' },
    ],
    articleParagraphs: [
      'Dành cho những khách hàng yêu thích chất liệu Lụa Tencel mát mịn nhưng vẫn muốn bề mặt ga và chăn được chần bông đứng phom, mẫu Chăn Ga Gối Lụa Tencel Thêu Chữ "D – Dror" & Nhành Hoa Anh Đào (Mã CGL-DR-01) là thiết kế mới nhất vừa về tại Showroom Tuyến Hoa.',
      'Sản phẩm có đủ 04 tông màu sang trọng bậc nhất: Xanh Rêu Ngọc Bích mát lành, Hồng Đất thanh lịch, Đỏ Ruby phòng cưới và Xám Ghi Chì hiện đại. Giá ưu đãi trực tiếp tại Tổng Kho Tuyến Hoa chỉ 1.450.000đ/bộ (cỡ đại 2m×2m2 giá 1.650.000đ/bộ).'
    ],
    facebookPostCopy:
      '🌸✨ [MẪU MỚI VỀ KHO] BỘ CHĂN GA GỐI LỤA TENCEL CHẦN BÔNG THÊU CHỮ "D – DROR" & HOA ANH ĐÀO – ĐỦ 04 MÀU SANG TRỌNG! 👑\n' +
      '💰 GIÁ THỊ TRƯỜNG: 2.250.000đ – 2.950.000đ / bộ\n' +
      '🔥 GIÁ ƯU ĐÃI TẠI TỔNG KHO TUYẾN HOA: Chỉ 1.450.000đ / bộ (Cỡ đại 2m×2m2: 1.650.000đ)!\n' +
      '--------------------------------------------\n' +
      '🎨 ĐỦ 04 GAM MÀU THỜI THƯỢNG CHO MỌI PHÒNG NGỦ:\n' +
      '   🌿 1. Màu Xanh Rêu Ngọc Bích (Sage Green): Mát mắt, thư thái chuẩn Resort\n' +
      '   🌷 2. Màu Hồng Đất (Dusty Rose): Ngọt ngào, sang trọng, không kén tuổi\n' +
      '   ❤️ 3. Màu Đỏ Ruby Hỷ Sự: Rực rỡ, may mắn cho phòng tân hôn\n' +
      '   🩶 4. Màu Xám Ghi Chì (Charcoal Grey): Lịch lãm, hiện đại, siêu sạch\n' +
      '✅ Chất Lụa Tencel 60s mát lịm kết hợp ga phủ & chăn chần bông quả trám êm ái, thêu nổi chữ D – Dror & nhành Hoa Anh Đào sắc nét từng đường kim mũi chỉ.\n' +
      '📞 Gọi/Zalo Anh Tuyến đặt hàng giao tận nhà: 0344.727.528!',
  },

  // ===========================================================================
  // 00-LATEST. BỘ 06 BÀI ĐĂNG TỪ 18 ẢNH CHĂN GA CƯỚI LỤA TENCEL ALYDA® 7 MÓN THÊU HOÀNG GIA
  //            (MẪU ĐƠN, VERSAILLES, VƯƠNG MIỆN, BÁO GẤM, ĐÀN BƯỚM) & REN CÔNG CHÚA
  // ===========================================================================
  {
    id: 'bo-chan-ga-goi-cuoi-lua-tencel-alyda-theu-hoa-mau-don-phu-quy-cglal01',
    code: 'CGL-AL-01',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Bộ Chăn Ga Gối Cưới Lụa Tencel Alyda® 7 Món – Mẫu Thêu Hoa Mẫu Đơn Phú Quý Hoàng Gia (Đủ 03 Màu: Đỏ Hỷ Sự · Xanh Cổ Vịt · Xanh Tím Than)',
    shortTitle: 'Bộ Lụa Tencel Alyda 7 Món Thêu Hoa Mẫu Đơn (Đỏ · Xanh Cổ Vịt · Tím Than)',
    priceDisplay: '2.150.000đ / bộ 7 món',
    marketPriceRange: 'Giá thị trường: 3.200.000đ – 4.200.000đ / bộ 7 món',
    marketPriceNote: 'Tuyệt phẩm thêu Hoa Mẫu Đơn Phú Quý (Biểu tượng của sự vương giả, hạnh phúc viên mãn) trên nền Lụa Tencel Alyda® 7 món: Có đủ 3 màu Đỏ Hỷ Sự Phòng Cưới, Xanh Cổ Vịt Ngọc Lục Bảo và Xanh Tím Than.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Trọn Bộ 7 Món Lụa Tencel Alyda® Thêu Hoa Mẫu Đơn (Giường 1,6m×2,0m & 1,8m×2,0m)',
        marketPrice: '3.200.000đ – 3.650.000đ / bộ',
        storePrice: '2.150.000đ / bộ 7 món',
        note: 'Chọn 1 trong 3 màu: Đỏ Hỷ Sự (Ảnh 1) · Xanh Cổ Vịt (Ảnh 2) · Xanh Tím Than (Ảnh 3)',
      },
      {
        sizeOrOption: '2. Trọn Bộ 7 Món Lụa Tencel Alyda® Thêu Hoa Mẫu Đơn (Giường Đại 2,0m × 2,2m)',
        marketPrice: '3.850.000đ – 4.200.000đ / bộ',
        storePrice: '2.350.000đ / bộ 7 món',
        note: 'Đóng gói chuẩn 7 món: 1 Ga phủ + 1 Vỏ chăn có sẵn ruột + 4 Vỏ gối đầu + 1 Vỏ gối ôm',
      },
      {
        sizeOrOption: '3. Combo Phòng Cưới Hoàng Gia: Mua 02 Bộ Alyda® 7 Món (Thay Đổi 4 Mùa)',
        marketPrice: '6.400.000đ – 7.300.000đ / 2 bộ',
        storePrice: '4.100.000đ / 2 bộ (Tiết kiệm 200.000đ)',
        note: 'Tặng kèm túi xách quà cưới sang trọng & miễn phí xe tải giao tận giường',
      },
    ],
    numericPrice: 2150000,
    unitLabel: '1 bộ Full 7 món Lụa Tencel Alyda® (Có sẵn ruột chăn & đủ 3 màu)',
    standardDimensions: 'Đủ cỡ 1,6m × 2,0m, 1,8m × 2,0m & 2,0m × 2,2m (Quy cách 7 món)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/1792915211500_4373635352308930219_4373635352308930219_04e295b3aa5b354be1569c1d47ab183e_3f6b8135.webp',
    secondaryImages: [
      '/assets/aistudio/1792915211554_4373635352308930219_4373635352308930219_51ff76f8ad7f55bb77456bc2a8119010_91199a71.webp',
      '/assets/aistudio/1792915211670_4373635352308930219_4373635352308930219_dcf43bbff59df1a2035f4e523e822d87_1a356b82.webp',
    ],
    highlightTag: 'Alyda® 7 Món · Thêu Hoa Mẫu Đơn Phú Quý (3 Màu)',
    summary:
      'Bộ sưu tập Lụa Tencel Alyda® 7 Món thêu Hoa Mẫu Đơn Phú Quý Hoàng Gia đối xứng 3 cụm lớn ở chân chăn và chạy dọc gối ôm: Gồm 3 phiên bản màu sắc quyền quý – Đỏ Hỷ Sự Phòng Cưới (Ảnh 1), Xanh Cổ Vịt Ngọc Lục Bảo (Ảnh 2) và Xanh Tím Than Huyền Bí (Ảnh 3).',
    visualAnnotations: [
      {
        label: 'Ảnh 1 – Màu Đỏ Hỷ Sự Phòng Cưới thêu Hoa Mẫu Đơn chỉ vàng kim rực rỡ',
        detail:
          'Bố cục thêu đối xứng 3 đài hoa mẫu đơn nở rộ kết hợp khung viền hoa văn cung đình Châu Âu, mang lại vượng khí tài lộc cho đêm tân hôn.',
      },
      {
        label: 'Ảnh 2 – Màu Xanh Cổ Vịt Ngọc Lục Bảo (Peacock Teal) sang trọng, mát lành',
        detail:
          'Nền lụa Tencel xanh cổ vịt bóng mượt làm tôn bật từng cánh hoa mẫu đơn thêu chỉ vàng đồng và hồng phấn tinh xảo.',
      },
      {
        label: 'Ảnh 3 – Màu Xanh Tím Than (Midnight Blue) chiều sâu quý phái',
        detail:
          'Gam màu trầm lịch lãm cực kỳ tôn nội thất gỗ và giường bọc da cao cấp, giữ vẻ mới đẹp suốt nhiều năm sử dụng.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'CGL-AL-01 (Bộ Lụa Tencel Alyda® 7 Món Thêu Hoa Mẫu Đơn Phú Quý)' },
      { label: 'Bảng 03 màu có sẵn', value: '1. Đỏ Hỷ Sự | 2. Xanh Cổ Vịt (Peacock Teal) | 3. Xanh Tím Than' },
      { label: 'Giá ưu đãi Tuyến Hoa', value: '2.150.000đ / bộ 7 món (1m6 & 1m8) | 2.350.000đ (2m×2m2)' },
      { label: 'Quy cách đủ 07 món', value: '1 Ga phủ + 1 Vỏ chăn có ruột + 2 Gối đầu có viền + 2 Gối đầu không viền + 1 Gối ôm' },
      { label: 'Chất liệu & Bảo hành', value: 'Lụa Tencel sinh học mềm mướt, thêu vi tính mật độ cao không bung chỉ' },
    ],
    articleParagraphs: [
      'Trong nghệ thuật bài trí phòng ngủ Á Đông, Hoa Mẫu Đơn được mệnh danh là "Chúa tể của các loài hoa", biểu trưng cho sự phú quý, giàu sang và tình duyên sắt son. Mẫu chăn ga gối Lụa Tencel Alyda® 7 món mã CGL-AL-01 tái hiện sống động từng cánh hoa mẫu đơn bằng kỹ thuật thêu vi tính đa sắc chỉ vàng kim – bạc – hồng kem trên nền lụa Tencel bóng mượt.',
      'Quý khách có thể bấm trực tiếp vào 3 ô ảnh thu nhỏ trên thẻ sản phẩm để ngắm trọn vẹn cả 3 gam màu: Đỏ Hỷ Sự, Xanh Cổ Vịt và Xanh Tím Than với giá ưu đãi tại Tổng Kho Tuyến Hoa chỉ 2.150.000đ/bộ 7 món.'
    ],
    facebookPostCopy:
      '🌺👑 [SIÊU PHẨM ALYDA® 7 MÓN] BỘ CHĂN GA GỐI LỤA TENCEL THÊU HOA MẪU ĐƠN PHÚ QUÝ HOÀNG GIA – ĐỦ 3 MÀU ĐỎ CƯỚI · XANH CỔ VỊT & TÍM THAN! ✨\n' +
      '💰 GIÁ THỊ TRƯỜNG: 3.200.000đ – 4.200.000đ / bộ 7 món\n' +
      '🔥 GIÁ TẬN GỐC TẠI SHOWROOM TUYẾN HOA: Chỉ 2.150.000đ / trọn bộ 7 món (Cỡ 2m×2m2: 2.350.000đ)!\n' +
      '--------------------------------------------\n' +
      '🎨 ĐỦ 03 GAM MÀU ĐẲNG CẤP CHO PHÒNG CƯỚI & BIỆT THỰ:\n' +
      '   🔴 Màu Đỏ Hỷ Sự: Rực rỡ, viên mãn cho phòng tân hôn\n' +
      '   🦚 Màu Xanh Cổ Vịt (Peacock Teal): Mát mắt, sang trọng chuẩn Resort\n' +
      '   🌌 Màu Xanh Tím Than: Lịch lãm, chiều sâu, siêu sạch\n' +
      '🎁 Đóng gói đủ 7 món (1 Ga phủ + 1 Chăn Lụa CÓ SẴN RUỘT + 4 Vỏ gối đầu + 1 Vỏ gối ôm thêu nổi).\n' +
      '📞 Gọi/Zalo Anh Tuyến đặt hàng giao ngay: 0344.727.528!',
  },
  {
    id: 'bo-chan-ga-goi-cuoi-lua-tencel-alyda-theu-versailles-baroque-cglal02',
    code: 'CGL-AL-02',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Bộ Chăn Ga Gối Cưới Lụa Tencel Alyda® 7 Món – Mẫu Thêu Hoa Văn Cổ Điển Versailles & Baroque Đại Cát (03 Mẫu: Đỏ Baroque · Đỏ Versailles · Ghi Tím)',
    shortTitle: 'Bộ Lụa Tencel Alyda 7 Món Thêu Versailles & Baroque (3 Mẫu)',
    priceDisplay: '2.150.000đ / bộ 7 món',
    marketPriceRange: 'Giá thị trường: 3.200.000đ – 4.200.000đ / bộ 7 món',
    marketPriceNote: 'Bộ 3 thiết kế thêu hoa văn Cung Điện Versailles & Baroque Châu Âu sang trọng bậc nhất của thương hiệu Alyda®: Gồm Đỏ Hỷ Sự Baroque Đại Cát, Đỏ Hỷ Sự Khung Versailles Chỉ Vàng và Ghi Tím Khói Versailles.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Trọn Bộ 7 Món Lụa Tencel Alyda® Versailles / Baroque (1,6m×2,0m & 1,8m×2,0m)',
        marketPrice: '3.200.000đ – 3.650.000đ / bộ',
        storePrice: '2.150.000đ / bộ 7 món',
        note: 'Chọn Mẫu 1 (Đỏ Baroque), Mẫu 2 (Đỏ Versailles) hoặc Mẫu 3 (Ghi Tím Versailles)',
      },
      {
        sizeOrOption: '2. Trọn Bộ 7 Món Lụa Tencel Alyda® Versailles / Baroque (Giường Đại 2,0m×2,2m)',
        marketPrice: '3.850.000đ – 4.200.000đ / bộ',
        storePrice: '2.350.000đ / bộ 7 món',
        note: 'Lụa Tencel dệt vân Jacquard chìm + Thêu nổi hoa văn hoàng gia vàng kim',
      },
      {
        sizeOrOption: '3. Mua Kèm Đệm Cưới Hoặc Màn Hộp Thông Minh Vân Gỗ Tại Tuyến Hoa',
        marketPrice: '4.600.000đ – 5.800.000đ / combo',
        storePrice: 'Giảm trực tiếp 100.000đ – 200.000đ',
        note: 'Miễn phí xe tải giao lắp trọn gói phòng cưới tận nhà',
      },
    ],
    numericPrice: 2150000,
    unitLabel: '1 bộ Full 7 món Lụa Tencel Alyda® (Có sẵn ruột chăn & đủ 3 mẫu)',
    standardDimensions: 'Đủ cỡ 1,6m × 2,0m, 1,8m × 2,0m & 2,0m × 2,2m (Quy cách 7 món)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/1792915211805_4373635352308930219_4373635352308930219_6ca642034a200526a07f3b3f046af50c_fd787acc.webp',
    secondaryImages: [
      '/assets/aistudio/1792915211896_4373635352308930219_4373635352308930219_a5377eb5effcd428845780be6f157f97_effdffc5.webp',
      '/assets/aistudio/1792915211612_4373635352308930219_4373635352308930219_d492e56ecdfbfc29bbffc018169defff_bb528983.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/1792915211805_4373635352308930219_4373635352308930219_6ca642034a200526a07f3b3f046af50c_fd787acc.webp': {
        badge: 'Mẫu 1/3 · Đỏ Hỷ Sự Thêu Hoa Văn Baroque Đại Cát (Full 7 Món)',
        caption: 'Thêu cụm hoa văn Baroque vàng kim bề thế ở trung tâm chăn, dọc gối ôm và cả 2 góc chân ga phủ.',
      },
      '/assets/aistudio/1792915211896_4373635352308930219_4373635352308930219_a5377eb5effcd428845780be6f157f97_effdffc5.webp': {
        badge: 'Mẫu 2/3 · Đỏ Hỷ Sự Thêu Khung Cung Điện Versailles Chỉ Vàng',
        caption: 'Khung viền chữ U thêu hoa văn cổ điển Pháp chạy dọc mặt chăn và 4 góc vỏ gối đầu cực kỳ sang trọng.',
      },
      '/assets/aistudio/1792915211612_4373635352308930219_4373635352308930219_d492e56ecdfbfc29bbffc018169defff_bb528983.webp': {
        badge: 'Mẫu 3/3 · Ghi Tím Khói Thêu Khung Versailles Chỉ Vàng',
        caption: 'Phối màu Ghi Tím trầm ấm cùng chỉ thêu vàng ánh kim nổi bật cho phòng ngủ hiện đại.',
      },
    },
    highlightTag: 'Alyda® 7 Món · Thêu Cổ Điển Versailles & Baroque',
    summary:
      'Lấy cảm hứng từ hoa văn kiến trúc Cung Điện Versailles (Pháp), bộ 3 mẫu Lụa Tencel Alyda® 7 món (CGL-AL-02) gây ấn tượng mạnh mẽ với đường thêu uốn lượn ánh kim vương giả trên nền vải Đỏ Hỷ Sự dệt vân chìm và Ghi Tím Khói hiện đại.',
    visualAnnotations: [
      {
        label: 'Ảnh 1 – Mẫu Đỏ Hỷ Sự Baroque Đại Cát: Cụm thêu trung tâm bề thế & viền góc ga phủ',
        detail:
          'Mặt vải đỏ dệt vân chìm tinh tế kết hợp hoa văn Baroque thêu chỉ vàng kim – xanh ngọc ở chính giữa chăn, gối ôm và cả 2 góc chân ga phủ.',
      },
      {
        label: 'Ảnh 2 – Mẫu Đỏ Hỷ Sự Khung Versailles Chỉ Vàng thanh thoát, quý phái',
        detail:
          'Thiết kế khung viền chữ U thêu hoa văn cổ điển Pháp chạy dọc mặt chăn và 4 góc vỏ gối đầu, tôn vẻ đẹp sang trọng vượt thời gian.',
      },
      {
        label: 'Ảnh 3 – Mẫu Ghi Tím Khói Khung Versailles Chỉ Vàng lịch lãm',
        detail:
          'Sự kết hợp hoàn hảo giữa nền lụa Ghi Tím trầm ấm và hoa văn thêu chỉ vàng ánh kim nổi bật.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'CGL-AL-02 (Bộ Lụa Tencel Alyda® 7 Món Thêu Versailles & Baroque)' },
      { label: 'Bảng 03 mẫu trong bài', value: '1. Đỏ Baroque Đại Cát | 2. Đỏ Khung Versailles | 3. Ghi Tím Versailles' },
      { label: 'Giá tại Tuyến Hoa', value: '2.150.000đ / bộ 7 món (1m6 & 1m8) | 2.350.000đ (2m×2m2)' },
      { label: 'Chi tiết 07 món', value: '1 Ga phủ + 1 Vỏ chăn có ruột + 2 Gối đầu có viền + 2 Gối đầu không viền + 1 Gối ôm' },
      { label: 'Cam kết chất lượng', value: 'Chính hãng Alyda® – Mặt lụa Tencel mát mịn, không phai màu' },
    ],
    articleParagraphs: [
      'Đối với những gia chủ yêu thích vẻ đẹp sang trọng mang hơi hướng Tân Cổ Điển Châu Âu, bộ sưu tập Lụa Tencel Alyda® thêu hoa văn Versailles & Baroque (mã CGL-AL-02) là điểm nhấn hoàn mỹ cho chiếc giường cưới hoặc phòng ngủ Master.',
      'Toàn bộ 3 mẫu Đỏ Baroque, Đỏ Versailles và Ghi Tím Versailles đều được đóng gói chuẩn 7 món (kèm sẵn ruột chăn) với mức giá ưu đãi tại Showroom Tuyến Hoa chỉ 2.150.000đ/bộ.'
    ],
    facebookPostCopy:
      '🏛️👑 [ĐẲNG CẤP HOÀNG GIA PHÁP] BỘ CHĂN GA GỐI CƯỚI LỤA TENCEL ALYDA® 7 MÓN THÊU HOA VĂN VERSAILLES & BAROQUE! ✨\n' +
      '💰 GIÁ THỊ TRƯỜNG: 3.200.000đ – 4.200.000đ / bộ 7 món\n' +
      '🔥 GIÁ ƯU ĐÃI TẠI TỔNG KHO TUYẾN HOA: Chỉ 2.150.000đ / bộ 7 món (Cỡ 2m×2m2: 2.350.000đ)!\n' +
      '--------------------------------------------\n' +
      '🎨 03 MẪU THÊU HOÀNG GIA TRONG BÀI:\n' +
      '   ❤️ Mẫu 1: Đỏ Hỷ Sự Thêu Hoa Văn Baroque Đại Cát (Thêu cả góc chân ga phủ)\n' +
      '   💛 Mẫu 2: Đỏ Hỷ Sự Thêu Khung Cung Điện Versailles Chỉ Vàng\n' +
      '   💜 Mẫu 3: Ghi Tím Khói Thêu Khung Versailles Chỉ Vàng lịch lãm\n' +
      '🎁 Full bộ 7 món: 1 Ga phủ + 1 Chăn Lụa CÓ SẴN RUỘT + 4 Vỏ gối đầu + 1 Vỏ gối ôm.\n' +
      '📞 Gọi/Zalo chốt mẫu ngay: 0344.727.528 (Tuyến Hoa)!',
  },
  {
    id: 'bo-chan-ga-goi-lua-tencel-alyda-theu-vuong-mien-vien-song-cglal03',
    code: 'CGL-AL-03',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Bộ Chăn Ga Gối Lụa Tencel Alyda® 7 Món – Mẫu Thêu Vương Miện Hoàng Gia (Royal Crown) & Viền Sóng Thổ Cẩm (Hồng Phấn · Xanh Đại Dương · Ghi Tím)',
    shortTitle: 'Bộ Lụa Tencel Alyda 7 Món Thêu Vương Miện & Viền Sóng (3 Màu)',
    priceDisplay: '2.150.000đ / bộ 7 món',
    marketPriceRange: 'Giá thị trường: 3.200.000đ – 4.200.000đ / bộ 7 món',
    marketPriceNote: 'Thiết kế thêu khung Vương Miện Hoàng Gia Châu Âu (Royal Crown) và Viền Sóng Thổ Cẩm Vàng Kim trên nền Lụa Tencel Alyda® 7 món: Gồm Hồng Phấn Pastel, Xanh Đại Dương Đậm và Ghi Tím Than.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Trọn Bộ 7 Món Lụa Tencel Alyda® Vương Miện / Viền Sóng (1,6m×2m & 1,8m×2m)',
        marketPrice: '3.200.000đ – 3.650.000đ / bộ',
        storePrice: '2.150.000đ / bộ 7 món',
        note: 'Chọn màu: Hồng Phấn Vương Miện (Ảnh 1) · Xanh Đại Dương (Ảnh 2) · Ghi Tím (Ảnh 3)',
      },
      {
        sizeOrOption: '2. Trọn Bộ 7 Món Lụa Tencel Alyda® Cỡ Đại 2,0m × 2,2m',
        marketPrice: '3.850.000đ – 4.200.000đ / bộ',
        storePrice: '2.350.000đ / bộ 7 món',
        note: 'Đóng gói nguyên bộ 7 món có sẵn ruột chăn êm nhẹ',
      },
      {
        sizeOrOption: '3. Mua Từ 02 Bộ Alyda® 7 Món Trở Lên',
        marketPrice: '6.400.000đ – 7.300.000đ / 2 bộ',
        storePrice: '4.100.000đ / 2 bộ',
        note: 'Miễn phí vận chuyển tận giường khu vực Ứng Hòa – Hà Nội',
      },
    ],
    numericPrice: 2150000,
    unitLabel: '1 bộ Full 7 món Lụa Tencel Alyda® (Có sẵn ruột chăn & đủ 3 màu)',
    standardDimensions: 'Đủ cỡ 1,6m × 2,0m, 1,8m × 2,0m & 2,0m × 2,2m (Quy cách 7 món)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/1792915211449_4373635352308930219_4373635352308930219_e510b69a1604206e2f95a4c9066f8007_f46e8239.webp',
    secondaryImages: [
      '/assets/aistudio/1792915211725_4373635352308930219_4373635352308930219_1fa60294180917c6906684498dbe263c_d804d0dc.webp',
      '/assets/aistudio/1792915211527_4373635352308930219_4373635352308930219_d60f07cd91339803fe6a144c786dcbbe_6f96e9ba.webp',
    ],
    highlightTag: 'Alyda® 7 Món · Thêu Vương Miện & Viền Sóng (3 Màu)',
    summary:
      'Vẻ đẹp thanh lịch, quý phái chuẩn Hoàng Gia Châu Âu: Bộ đôi mẫu thêu Vương Miện (Royal Crown) màu Hồng Phấn Pastel (Ảnh 1) & Xanh Đại Dương Đậm (Ảnh 2) kết hợp cùng mẫu thêu Viền Sóng Lượn & Đai Gối Ôm Thổ Cẩm Vàng Kim màu Ghi Tím Than (Ảnh 3).',
    visualAnnotations: [
      {
        label: 'Ảnh 1 – Màu Hồng Phấn Pastel thêu khung Vương Miện Hoàng Gia ánh kim',
        detail:
          'Sắc hồng phấn ngọt ngào kết hợp đường thêu vương miện mềm mại trên cả 5 chiếc gối và mặt chăn, cực hợp phòng cưới trẻ trung.',
      },
      {
        label: 'Ảnh 2 – Màu Xanh Đại Dương Đậm thêu khung Vương Miện Hoàng Gia nổi bật',
        detail:
          'Nền lụa xanh biển sâu làm rực sáng từng đường chỉ thêu vàng đồng, tạo cảm giác mát lạnh và sang trọng.',
      },
      {
        label: 'Ảnh 3 – Màu Ghi Tím Than thêu Viền Sóng Kép & Đai Gối Ôm Thổ Cẩm',
        detail:
          'Điểm nhấn độc đáo ở đai thêu hoa văn thổ cẩm ánh kim ôm trọn chính giữa gối ôm và đường diềm lấp lánh dưới chân ga phủ.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'CGL-AL-03 (Bộ Lụa Tencel Alyda® 7 Món Thêu Vương Miện & Viền Sóng)' },
      { label: 'Bảng 03 mẫu màu', value: '1. Hồng Phấn Vương Miện | 2. Xanh Đại Dương Vương Miện | 3. Ghi Tím Viền Sóng' },
      { label: 'Giá tại Tuyến Hoa', value: '2.150.000đ / bộ 7 món (1m6 & 1m8) | 2.350.000đ (2m×2m2)' },
      { label: 'Trọn bộ 07 món', value: '1 Ga phủ + 1 Vỏ chăn có ruột + 2 Gối đầu có viền + 2 Gối đầu không viền + 1 Gối ôm' },
      { label: 'Ưu điểm vượt trội', value: 'Chất lụa Tencel 60s mát mịn, chống tĩnh điện, giặt máy bền màu' },
    ],
    articleParagraphs: [
      'Những đường thêu Vương Miện (Royal Crown) và Viền Sóng Lượn của thương hiệu Alyda® mang đến sự cân bằng tuyệt vời giữa nét sang trọng hoàng gia và sự tinh gọn hiện đại. Bề mặt chăn không bị quá dày đặc chi tiết mà chừa khoảng lụa trơn bóng mượt để tôn lên chất liệu Tencel thượng hạng.',
      'Bấm chọn từng ảnh nhỏ trên thẻ sản phẩm để xem cận cảnh 3 phiên bản Hồng Phấn, Xanh Đại Dương và Ghi Tím Than tại Showroom Tuyến Hoa.'
    ],
    facebookPostCopy:
      '👑🌸 [BST ALYDA® ROYAL CROWN 7 MÓN] BỘ CHĂN GA GỐI LỤA TENCEL THÊU VƯƠNG MIỆN HOÀNG GIA & VIỀN SÓNG VÀNG KIM! ✨\n' +
      '💰 GIÁ THỊ TRƯỜNG: 3.200.000đ – 4.200.000đ / bộ 7 món\n' +
      '🔥 GIÁ ƯU ĐÃI TẠI SHOWROOM TUYẾN HOA: Chỉ 2.150.000đ / trọn bộ 7 món (Cỡ 2m×2m2: 2.350.000đ)!\n' +
      '--------------------------------------------\n' +
      '🎨 03 MẪU MÀU SANG TRỌNG TRONG BÀI:\n' +
      '   🌸 Mẫu 1: Hồng Phấn Pastel Thêu Vương Miện Hoàng Gia ngọt ngào\n' +
      '   🌊 Mẫu 2: Xanh Đại Dương Đậm Thêu Vương Miện Chỉ Vàng quyền quý\n' +
      '   ✨ Mẫu 3: Ghi Tím Than Thêu Viền Sóng & Đai Gối Ôm Thổ Cẩm Vàng Kim\n' +
      '🎁 Đóng gói đủ 7 món (Có sẵn ruột chăn + Ga phủ + 5 Vỏ gối đồng bộ).\n' +
      '📞 Gọi/Zalo đặt hàng ngay: 0344.727.528 (Tuyến Hoa)!',
  },
  {
    id: 'bo-chan-ga-goi-lua-tencel-alyda-luxury-bao-gam-hoang-gia-cglal04',
    code: 'CGL-AL-04',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Bộ Chăn Ga Gối Lụa Tencel Alyda® Luxury 7 Món – Mẫu Thêu Biểu Tượng Báo Gấm Hoàng Gia (Leopard Couture) (02 Màu: Trắng Kem Phối Ghi & Ghi Xám Khói)',
    shortTitle: 'Bộ Lụa Tencel Alyda 7 Món Thêu Báo Gấm Luxury (Trắng Kem & Ghi Xám)',
    priceDisplay: '2.150.000đ / bộ 7 món',
    marketPriceRange: 'Giá thị trường: 3.200.000đ – 4.200.000đ / bộ 7 món',
    marketPriceNote: 'Phiên bản giới hạn mang phong cách thời trang cao cấp Ý (Italian Haute Couture) của Alyda®: Gối ôm thêu nổi biểu tượng Báo Gấm Hoàng Gia kèm chữ ký Alyda, viền chăn phối họa tiết vân báo & sóng vàng kim.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Trọn Bộ 7 Món Lụa Tencel Alyda® Báo Gấm Luxury (1,6m×2,0m & 1,8m×2,0m)',
        marketPrice: '3.200.000đ – 3.650.000đ / bộ',
        storePrice: '2.150.000đ / bộ 7 món',
        note: 'Chọn màu: Trắng Kem Sữa Phối Ghi (Ảnh 1) hoặc Ghi Xám Khói Phối Vàng (Ảnh 2)',
      },
      {
        sizeOrOption: '2. Trọn Bộ 7 Món Lụa Tencel Alyda® Báo Gấm Luxury (Giường Đại 2,0m × 2,2m)',
        marketPrice: '3.850.000đ – 4.200.000đ / bộ',
        storePrice: '2.350.000đ / bộ 7 món',
        note: 'Phong cách Penthouse & Biệt thự hiện đại, có sẵn ruột chăn đồng bộ',
      },
      {
        sizeOrOption: '3. Mua Kèm Đệm Cao Su Hoặc Đệm Sông Hồng Thế Hệ 4 Tại Tuyến Hoa',
        marketPrice: '4.600.000đ – 5.800.000đ',
        storePrice: 'Giảm ngay 150.000đ vào tổng đơn',
        note: 'Miễn phí xe tải Tuyến Hoa giao tận phòng ngủ',
      },
    ],
    numericPrice: 2150000,
    unitLabel: '1 bộ Full 7 món Lụa Tencel Alyda® Luxury (Có sẵn ruột chăn & đủ 2 màu)',
    standardDimensions: 'Đủ cỡ 1,6m × 2,0m, 1,8m × 2,0m & 2,0m × 2,2m (Quy cách 7 món)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/1792915211698_4373635352308930219_4373635352308930219_ded577f4f7bab7dfecdc3b7f2ecce26b_756efc26.webp',
    secondaryImages: [
      '/assets/aistudio/1792915211583_4373635352308930219_4373635352308930219_c93bd92548eea948f5817d2363fcc431_3d40a498.webp',
    ],
    highlightTag: 'Alyda® Luxury 7 Món · Báo Gấm Haute Couture (2 Màu)',
    summary:
      'Đậm chất thời trang xa xỉ Châu Âu cho phòng ngủ Penthouse & Biệt thự hiện đại: Bộ đôi Lụa Tencel Alyda® 7 món thêu biểu tượng Báo Gấm Hoàng Gia (Leopard Couture) cùng chữ ký "Alyda" trên gối ôm, có đủ 2 phối màu Trắng Kem Sữa Phối Ghi (Ảnh 1) và Ghi Xám Khói Phối Vàng Kim (Ảnh 2).',
    visualAnnotations: [
      {
        label: 'Ảnh 1 – Phối màu Trắng Kem Sữa & Ghi Bạc thanh lịch chuẩn Penthouse',
        detail:
          'Mặt chăn trắng kem sáng bừng phối mặt lật ghi xám và khung viền thêu vân báo gấm đan xen vân sóng vàng kim thời thượng.',
      },
      {
        label: 'Ảnh 2 – Phối màu Ghi Xám Khói & Vàng Ánh Kim mạnh mẽ, quyền lực',
        detail:
          'Gối ôm thêu nổi hình Báo Gấm bằng chỉ vàng kim lấp lánh trên nền lụa ghi xám, mang lại vẻ đẹp cá tính độc bản.',
      },
      {
        label: 'Quy cách đóng gói Full 07 Món cao cấp (Có sẵn ruột chăn êm ái)',
        detail:
          'Bao gồm: 01 Ga phủ phối viền + 01 Vỏ chăn có ruột + 04 Vỏ gối đầu viền chỉ vàng + 01 Vỏ gối ôm thêu Báo Gấm Alyda.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'CGL-AL-04 (Bộ Lụa Tencel Alyda® 7 Món Báo Gấm Leopard Couture)' },
      { label: 'Bảng 02 màu có sẵn', value: '1. Trắng Kem Sữa Phối Ghi Bạc | 2. Ghi Xám Khói Phối Vàng Kim' },
      { label: 'Giá tại Tuyến Hoa', value: '2.150.000đ / bộ 7 món (1m6 & 1m8) | 2.350.000đ (2m×2m2)' },
      { label: 'Trọn bộ 07 món', value: '1 Ga phủ + 1 Vỏ chăn có ruột + 4 Vỏ gối đầu + 1 Vỏ gối ôm thêu Báo Gấm' },
      { label: 'Phong cách thiết kế', value: 'Modern Luxury & Italian Couture – Chất lụa Tencel mát lạnh' },
    ],
    articleParagraphs: [
      'Khác biệt hoàn toàn với các mẫu thêu hoa truyền thống, dòng Alyda® Leopard Couture (mã CGL-AL-04) được thiết kế dành riêng cho các căn hộ hiện đại và gia chủ yêu thích phong cách thời trang cao cấp. Điểm nhấn đắt giá nhất nằm ở chiếc gối ôm thêu nổi hình Báo Gấm kiêu hãnh cùng khung viền chăn ghép dải họa tiết nghệ thuật.',
      'Sản phẩm có sẵn cả 2 tông màu Trắng Kem Phối Ghi và Ghi Xám Khói tại Showroom Tuyến Hoa với giá ưu đãi chỉ 2.150.000đ/bộ 7 món.'
    ],
    facebookPostCopy:
      '🐆✨ [PHIÊN BẢN LUXURY HAUTE COUTURE] BỘ CHĂN GA GỐI LỤA TENCEL ALYDA® 7 MÓN THÊU BÁO GẤM HOÀNG GIA (2 MÀU TRẮNG KEM & GHI XÁM)! 🛌\n' +
      '💰 GIÁ THỊ TRƯỜNG: 3.200.000đ – 4.200.000đ / bộ 7 món\n' +
      '🔥 GIÁ ƯU ĐÃI TẠI SHOWROOM TUYẾN HOA: Chỉ 2.150.000đ / trọn bộ 7 món (Cỡ 2m×2m2: 2.350.000đ)!\n' +
      '--------------------------------------------\n' +
      '🎨 02 PHỐI MÀU PENTHOUSE HIỆN ĐẠI:\n' +
      '   🤍 Mẫu 1: Trắng Kem Sữa phối viền Ghi Bạc thanh lịch, sáng phòng\n' +
      '   🩶 Mẫu 2: Ghi Xám Khói phối thêu Báo Gấm Vàng Kim sang trọng, cá tính\n' +
      '🎁 Đóng gói đủ 7 món: 1 Ga phủ + 1 Chăn Lụa CÓ SẴN RUỘT + 4 Vỏ gối đầu + 1 Vỏ gối ôm thêu Báo Gấm Alyda.\n' +
      '📞 Gọi/Zalo Anh Tuyến giao tận nhà: 0344.727.528!',
  },
  {
    id: 'bo-chan-ga-goi-lua-tencel-alyda-theu-dan-buom-vuon-hoa-cglal05',
    code: 'CGL-AL-05',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Bộ Chăn Ga Gối Lụa Tencel Alyda® 7 Món – BST Thêu Đàn Bướm Mùa Xuân, Hoa Mẫu Đơn Xanh & Hoa Nhí (05 Mẫu: Xanh Ngọc · Xanh Coban · Ghi Tím · Hồng Đào · Xanh Lam)',
    shortTitle: 'Bộ Lụa Tencel Alyda 7 Món Thêu Đàn Bướm & Hoa Nghệ Thuật (5 Mẫu)',
    priceDisplay: '2.150.000đ / bộ 7 món',
    marketPriceRange: 'Giá thị trường: 3.200.000đ – 4.200.000đ / bộ 7 món',
    marketPriceNote: 'Tuyển tập 05 mẫu thêu thiên nhiên nghệ thuật sống động nhất của Alyda® (Đàn Bướm Vũ Điệu Mùa Xuân, Hoa Mẫu Đơn Thanh Hoa, Vườn Hoa Love Is Promise & Hoa Nhí Lá Rơi): Mát lành, lãng mạn và tinh tế.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Trọn Bộ 7 Món Lụa Tencel Alyda® Thêu Hoa & Đàn Bướm (1,6m×2m & 1,8m×2m)',
        marketPrice: '3.200.000đ – 3.650.000đ / bộ',
        storePrice: '2.150.000đ / bộ 7 món',
        note: 'Bấm chọn 1 trong 5 mẫu trên thanh ảnh thu nhỏ ngay dưới hình chính',
      },
      {
        sizeOrOption: '2. Trọn Bộ 7 Món Lụa Tencel Alyda® Cỡ Đại 2,0m × 2,2m',
        marketPrice: '3.850.000đ – 4.200.000đ / bộ',
        storePrice: '2.350.000đ / bộ 7 món',
        note: 'Đủ 7 món: 1 Ga phủ + 1 Chăn có sẵn ruột + 4 Vỏ gối đầu + 1 Vỏ gối ôm',
      },
      {
        sizeOrOption: '3. Ưu Đãi Mua Từ 02 Bộ Alyda® 7 Món Bất Kỳ',
        marketPrice: '6.400.000đ – 7.300.000đ / 2 bộ',
        storePrice: '4.100.000đ / 2 bộ (Tiết kiệm 200.000đ)',
        note: 'Miễn phí vận chuyển tận nhà & tặng túi đựng bảo quản',
      },
    ],
    numericPrice: 2150000,
    unitLabel: '1 bộ Full 7 món Lụa Tencel Alyda® (Có sẵn ruột chăn & đủ 5 mẫu)',
    standardDimensions: 'Đủ cỡ 1,6m × 2,0m, 1,8m × 2,0m & 2,0m × 2,2m (Quy cách 7 món)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/1792915211832_4373635352308930219_4373635352308930219_c4966f3ae03156b04fa4394b17e74e2c_76003d64.webp',
    secondaryImages: [
      '/assets/aistudio/1792915211778_4373635352308930219_4373635352308930219_7598a63eeea1f74b3bb881fbcca01067_0e9245a1.webp',
      '/assets/aistudio/1792915211473_4373635352308930219_4373635352308930219_48ced99a070fee3313ed92993558ea0a_7180765f.webp',
      '/assets/aistudio/1792915211870_4373635352308930219_4373635352308930219_f450e9ac2d42de96976826e7ba24ebb8_90820a26.webp',
      '/assets/aistudio/1792915211641_4373635352308930219_4373635352308930219_9ff3cff2fc2aec1560b697991e4dbdae_15077a40.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/1792915211832_4373635352308930219_4373635352308930219_c4966f3ae03156b04fa4394b17e74e2c_76003d64.webp': {
        badge: 'Mẫu 1/5 · Xanh Ngọc Lục Bảo Thêu Đàn Bướm Mùa Xuân (Full 7 Món)',
        caption: 'Họa tiết đàn bướm 3D tung cánh sống động trên nền lụa Tencel xanh ngọc mát lành.',
      },
      '/assets/aistudio/1792915211778_4373635352308930219_4373635352308930219_7598a63eeea1f74b3bb881fbcca01067_0e9245a1.webp': {
        badge: 'Mẫu 2/5 · Xanh Coban Hoàng Gia Thêu Hoa Mẫu Đơn Thanh Hoa',
        caption: 'Nền lụa xanh Coban chiều sâu tôn bật đóa hoa mẫu đơn thêu chỉ kem trắng & vàng kim.',
      },
      '/assets/aistudio/1792915211473_4373635352308930219_4373635352308930219_48ced99a070fee3313ed92993558ea0a_7180765f.webp': {
        badge: 'Mẫu 3/5 · Ghi Tím Khói Thêu Vườn Hoa Cẩm Tú "Love is promise"',
        caption: 'Chân chăn thêu vườn hoa cẩm tú cầu và bướm nhỏ kèm dòng chữ "Alyda – Love is promise".',
      },
      '/assets/aistudio/1792915211870_4373635352308930219_4373635352308930219_f450e9ac2d42de96976826e7ba24ebb8_90820a26.webp': {
        badge: 'Mẫu 4/5 · Hồng Đào San Hô Thêu Hoa Nhí & Lá Ngân Hạnh Rơi',
        caption: 'Dải hoa nhí 5 cánh kết thành vòm ngang ngực chăn và điểm xuyết lá ngân hạnh rơi lãng mạn.',
      },
      '/assets/aistudio/1792915211641_4373635352308930219_4373635352308930219_9ff3cff2fc2aec1560b697991e4dbdae_15077a40.webp': {
        badge: 'Mẫu 5/5 · Xanh Lam Sapphire Thêu Hoa Nhí & Lá Ngân Hạnh Rơi',
        caption: 'Phiên bản màu Xanh Lam Sapphire mát mắt của họa tiết Hoa Nhí & Lá Ngân Hạnh Rơi.',
      },
    },
    highlightTag: 'Alyda® 7 Món · Thêu Đàn Bướm & Vườn Hoa (5 Mẫu)',
    summary:
      'Mang cả khu vườn mùa xuân mát lành vào phòng ngủ với 05 thiết kế thêu nổi 3D của Alyda®: (1) Xanh Ngọc Lục Bảo Thêu Đàn Bướm, (2) Xanh Coban Thêu Hoa Mẫu Đơn Thanh Hoa, (3) Ghi Tím Khói Thêu Vườn Hoa "Love is promise", (4) Hồng Đào San Hô Thêu Hoa Nhí Lá Rơi và (5) Xanh Lam Sapphire Thêu Hoa Nhí Lá Rơi.',
    visualAnnotations: [
      {
        label: 'Ảnh 1 & 2 – Xanh Ngọc Thêu Đàn Bướm (Butterfly) & Xanh Coban Thêu Hoa Mẫu Đơn',
        detail:
          'Kỹ thuật thêu chuyển màu 3D làm từng cánh bướm và đóa hoa mẫu đơn xanh trắng nổi bật sống động trên nền lụa Tencel mát rượi.',
      },
      {
        label: 'Ảnh 3 – Ghi Tím Khói Thêu Vườn Hoa Cẩm Tú ("Alyda – Love is promise")',
        detail:
          'Những nhành hoa cẩm tú cầu và bướm nhỏ vươn lên từ chân chăn kết hợp dòng chữ thêu tay lãng mạn trên cả 5 chiếc gối.',
      },
      {
        label: 'Ảnh 4 & 5 – Bộ đôi Thêu Hoa Nhí & Lá Ngân Hạnh Rơi (Hồng Đào & Xanh Lam Sapphire)',
        detail:
          'Dải hoa nhí 5 cánh kết thành vòm ngang ngực chăn và điểm xuyết những chiếc lá rơi nhẹ nhàng khắp mặt chăn.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'CGL-AL-05 (Bộ Lụa Tencel Alyda® 7 Món Thêu Đàn Bướm & Vườn Hoa)' },
      { label: 'Đủ 05 mẫu lựa chọn', value: '1. Xanh Ngọc Bướm | 2. Xanh Coban Hoa | 3. Ghi Tím Hoa | 4. Hồng Đào | 5. Xanh Sapphire' },
      { label: 'Giá tại Tuyến Hoa', value: '2.150.000đ / bộ 7 món (1m6 & 1m8) | 2.350.000đ (2m×2m2)' },
      { label: 'Quy cách 07 món', value: '1 Ga phủ + 1 Vỏ chăn có ruột + 2 Gối đầu có viền + 2 Gối đầu không viền + 1 Gối ôm' },
      { label: 'Chất liệu vải', value: '100% Lụa Tencel cao cấp thoáng khí, thân thiện làn da nhạy cảm' },
    ],
    articleParagraphs: [
      'Bộ sưu tập Lụa Tencel Alyda® 7 món chủ đề Thiên Nhiên & Mùa Xuân (mã CGL-AL-05) là lựa chọn tuyệt vời cho các gia đình yêu thích vẻ đẹp mềm mại, thơ mộng và tươi mát. Mỗi bộ sản phẩm là một bức tranh thêu nghệ thuật với hàng chục nghìn mũi chỉ thêu mật độ cao không xù, không cộm lưng.',
      'Quý khách bấm vào từng ô ảnh từ 1 đến 5 ngay dưới ảnh chính để chọn mẫu ưng ý nhất và nhắn cho Showroom Tuyến Hoa qua Zalo 0344.727.528.'
    ],
    facebookPostCopy:
      '🦋🌸 [TUYỆT TÁC THÊU 3D ALYDA® 7 MÓN] BST CHĂN GA GỐI LỤA TENCEL THÊU ĐÀN BƯỚM MÙA XUÂN & VƯỜN HOA NGHỆ THUẬT (ĐỦ 5 MẪU)! ✨\n' +
      '💰 GIÁ THỊ TRƯỜNG: 3.200.000đ – 4.200.000đ / bộ 7 món\n' +
      '🔥 GIÁ ƯU ĐÃI TẠI SHOWROOM TUYẾN HOA: Chỉ 2.150.000đ / trọn bộ 7 món (Cỡ 2m×2m2: 2.350.000đ)!\n' +
      '--------------------------------------------\n' +
      '🎨 05 MẪU THÊU HOA & BƯỚM ĐẸP MÊ HỒN:\n' +
      '   🦋 Mẫu 1: Xanh Ngọc Lục Bảo Thêu Đàn Bướm Vũ Điệu Mùa Xuân\n' +
      '   💠 Mẫu 2: Xanh Coban Hoàng Gia Thêu Hoa Mẫu Đơn Thanh Hoa\n' +
      '   💐 Mẫu 3: Ghi Tím Khói Thêu Vườn Hoa Cẩm Tú "Love is promise"\n' +
      '   🍑 Mẫu 4: Hồng Đào San Hô Thêu Hoa Nhí & Lá Ngân Hạnh Rơi\n' +
      '   💎 Mẫu 5: Xanh Lam Sapphire Thêu Hoa Nhí & Lá Ngân Hạnh Rơi\n' +
      '🎁 Đủ 7 món: 1 Ga phủ + 1 Chăn Lụa CÓ SẴN RUỘT + 4 Vỏ gối đầu + 1 Vỏ gối ôm.\n' +
      '📞 Gọi/Zalo chốt mẫu ngay: 0344.727.528 (Tuyến Hoa)!',
  },

  // ===========================================================================
  // 00-TOP. BỘ 06 BÀI ĐĂNG TỪ LÔ 18 ẢNH TRƯỚC:
  //         CHĂN GA GỐI CƯỚI LỤA TENCEL ALYDA® LT 28 (ĐỎ & XANH THAN) & 17 MÃ SKY SILK
  // ===========================================================================
  {
    id: 'bo-chan-ga-goi-cuoi-lua-tencel-alyda-lt28-7mon-cgllt28',
    code: 'CGL-LT-28',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Bộ Chăn Ga Gối Cưới Lụa Tencel Hoàng Gia Alyda® LT 28 – Quy Cách Đóng Gói Full 7 Món Cao Cấp (Đủ 02 Màu: Đỏ Hỷ Sự & Xanh Than Ghi Chì Thêu Hoa Văn Cung Đình)',
    shortTitle: 'Bộ Chăn Ga Cưới Lụa Tencel Alyda LT 28 (7 Món · Đỏ & Xanh Than)',
    priceDisplay: '2.150.000đ / bộ 7 món',
    marketPriceRange: 'Giá thị trường: 3.200.000đ – 4.200.000đ / bộ 7 món',
    marketPriceNote: 'Siêu phẩm chăn ga gối cưới dòng Lụa Tencel cao cấp thương hiệu Alyda® (Mã LT 28 chính hãng có mã QR kiểm định – Đủ 2 màu Đỏ Hỷ Sự & Xanh Than Ghi Chì): Đóng gói nguyên bộ 07 món đầy đủ cả ga phủ, vỏ chăn có sẵn ruột và 5 vỏ gối thêu nổi hoàng gia.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Trọn Bộ 7 Món Lụa Tencel Alyda® LT 28 Giường 1,6m × 2,0m & 1,8m × 2,0m',
        marketPrice: '3.200.000đ – 3.650.000đ / bộ',
        storePrice: '2.150.000đ / bộ 7 món',
        note: 'Chọn màu Đỏ Hỷ Sự (Ảnh 1) hoặc Xanh Than Ghi Chì (Ảnh 2) – Đủ 7 món có ruột chăn',
      },
      {
        sizeOrOption: '2. Trọn Bộ 7 Món Lụa Tencel Alyda® LT 28 Giường Đại 2,0m × 2,2m',
        marketPrice: '3.850.000đ – 4.200.000đ / bộ',
        storePrice: '2.350.000đ / bộ 7 món',
        note: 'Vải Lụa Tencel dệt vân chìm bóng mượt, thêu vi tính chỉ vàng kim sắc nét',
      },
      {
        sizeOrOption: '3. Combo Phòng Cưới Trọn Gói: Bộ Lụa Tencel LT 28 (7 Món) + Màn Khung / Màn Hộp',
        marketPrice: '4.600.000đ – 5.800.000đ / combo',
        storePrice: '3.050.000đ – 3.400.000đ / combo',
        note: 'Giảm ngay 100.000đ khi mua kèm Đệm hoặc Màn Khung tại Showroom Tuyến Hoa',
      },
    ],
    numericPrice: 2150000,
    unitLabel: '1 bộ Full 7 món chính hãng Alyda® (Có sẵn ruột chăn · Đủ 2 màu Đỏ & Xanh Than)',
    standardDimensions: 'Đủ cỡ giường 1,6m × 2,0m, 1,8m × 2,0m & 2,0m × 2,2m (Quy cách chuẩn 7 món)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/CGL_LT_28_alyda_7_mon_bang_gia_hd.webp',
    secondaryImages: [
      '/assets/aistudio/1792915211423_4373635352308930219_4373635352308930219_72e61c228464506313c098328bfdea78_43281348.webp',
      '/assets/aistudio/1792915211751_4373635352308930219_4373635352308930219_6920ebd645008b5baade37215ee7eea0_024ddbcb.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/CGL_LT_28_alyda_7_mon_bang_gia_hd.webp': {
        badge: 'Bảng Giá Điền Sẵn · Bộ Chăn Ga Gối Cưới Lụa Tencel Alyda® 7 Món (2.150.000đ/bộ)',
        caption: 'Banner HD tổng hợp 6 mã thêu Hoàng Gia tiêu biểu (LT 28, LT 26, LT 21, LT 19, LT 31, LT 35) kèm bảng giá trọn bộ 7 món có sẵn ruột chăn.',
      },
      '/assets/aistudio/1792915211423_4373635352308930219_4373635352308930219_72e61c228464506313c098328bfdea78_43281348.webp': {
        badge: 'Mẫu 1 · Bộ Lụa Tencel Alyda® LT 28 Đỏ Ruby Hoàng Gia (Full 7 Món)',
        caption: 'Sắc đỏ Ruby vượng khí phòng tân hôn, thêu nổi hoa văn cung đình Châu Âu ánh kim trên chăn và 5 vỏ gối.',
      },
      '/assets/aistudio/1792915211751_4373635352308930219_4373635352308930219_6920ebd645008b5baade37215ee7eea0_024ddbcb.webp': {
        badge: 'Mẫu 2 · Bộ Lụa Tencel Alyda® LT 28 Xanh Than Quý Phái (Full 7 Món)',
        caption: 'Phiên bản màu Xanh Than (Royal Navy) lịch lãm, làm nổi bật đường thêu chỉ vàng kim tinh xảo.',
      },
    },
    highlightTag: 'Siêu Phẩm Phòng Cưới · Alyda® LT 28 (Đỏ & Xanh Than)',
    summary:
      'Bộ Chăn Ga Gối Cưới Lụa Tencel Alyda® Mã LT 28 sang trọng bậc nhất mùa cưới: Sắc đỏ Ruby vượng khí kết hợp mặt vải dệt vân Jacquard chìm mềm mượt như lụa tơ tằm, điểm xuyết khung thêu hoa văn Hoàng Gia ánh kim tinh xảo và quy cách đóng gói đủ 7 món (có sẵn ruột chăn).',
    visualAnnotations: [
      {
        label: 'Quy cách đóng gói Full 07 Món chuẩn phòng cưới (In rõ trên Catalogue hãng)',
        detail:
          'Bao gồm: 01 Ga phủ rủ cạnh sang trọng + 01 Vỏ gối ôm thêu hoa văn + 02 Vỏ gối đầu có viền + 02 Vỏ gối đầu không viền + 01 Vỏ chăn có sẵn ruột êm nhẹ.',
      },
      {
        label: 'Chất liệu Lụa Tencel sinh học dệt vân chìm bóng mượt, mát lạnh tự nhiên',
        detail:
          'Chiết xuất từ sợi gỗ sồi tự nhiên thoáng khí gấp 3 lần cotton thường, không tích điện mùa đông, không xù lông hay phai màu khi giặt máy.',
      },
      {
        label: 'Nghệ thuật thêu nổi Hoàng Gia Châu Âu đối xứng trên chăn và 5 gối',
        detail:
          'Từng đường kim mũi chỉ ánh vàng kim và bạc đan xen sắc sảo, tôn lên vẻ đẹp quyền quý, viên mãn cho phòng tân hôn.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'CGL-LT-28 (Bộ Chăn Ga Gối Cưới Lụa Tencel Alyda® LT 28)' },
      { label: 'Giá ưu đãi Tuyến Hoa', value: '2.150.000đ / bộ 7 món (1m6 & 1m8) | 2.350.000đ (2m×2m2)' },
      { label: 'Giá thị trường', value: '3.200.000đ – 4.200.000đ / bộ 7 món' },
      { label: 'Chi tiết 07 món', value: '1 Ga phủ + 1 Vỏ chăn có ruột + 2 Vỏ gối có viền + 2 Vỏ gối không viền + 1 Vỏ gối ôm' },
      { label: 'Chất liệu & Bảo hành', value: '100% Lụa Tencel cao cấp dệt vân chìm – Cam kết không xù, không phai màu' },
    ],
    articleParagraphs: [
      'Bộ Chăn Ga Gối Cưới Lụa Tencel Alyda® LT 28 vừa cập bến Showroom Tuyến Hoa là lựa chọn số 1 cho các cặp đôi chuẩn bị cưới hỏi hoặc biếu tặng tân gia cao cấp. Khác với các bộ chăn ga 4–5 món thông thường phải mua thêm ruột chăn và gối tựa, bộ LT 28 được đóng gói tiêu chuẩn 07 món đồng bộ từ ga phủ, chăn có sẵn ruột đến 4 vỏ gối đầu (2 có viền, 2 không viền) và 1 vỏ gối ôm.',
      'Tại Tổng Kho Chăn Ga Gối Đệm Tuyến Hoa (Chợ Cháy, Ứng Hòa), quý khách được kiểm tra trực tiếp độ mướt mát của chất lụa Tencel chính hãng Alyda® với mức giá tận gốc chỉ 2.150.000đ/bộ 7 món (rẻ hơn thị trường trên 1.000.000đ/bộ).'
    ],
    facebookPostCopy:
      '👑💒 [SIÊU PHẨM PHÒNG CƯỚI] BỘ CHĂN GA GỐI LỤA TENCEL HOÀNG GIA ALYDA® MÃ LT 28 – FULL BỘ 7 MÓN CÓ SẴN RUỘT CHĂN! ✨\n' +
      '💰 GIÁ THỊ TRƯỜNG: 3.200.000đ – 4.200.000đ / bộ 7 món\n' +
      '🔥 GIÁ ƯU ĐÃI TẠI TỔNG KHO TUYẾN HOA:\n' +
      '   👉 Cỡ giường 1m6 × 2m & 1m8 × 2m: Chỉ 2.150.000đ / trọn bộ 7 món\n' +
      '   👉 Cỡ giường đại 2m0 × 2m2: Chỉ 2.350.000đ / trọn bộ 7 món\n' +
      '--------------------------------------------\n' +
      '🎁 QUY CÁCH ĐÓNG GÓI ĐỦ 07 MÓN CAO CẤP:\n' +
      '   ✅ 01 Ga phủ chần sang trọng\n' +
      '   ✅ 01 Vỏ chăn Lụa Tencel CÓ SẴN RUỘT êm nhẹ\n' +
      '   ✅ 02 Vỏ gối đầu có viền thêu nổi Hoàng Gia\n' +
      '   ✅ 02 Vỏ gối đầu không viền đồng bộ\n' +
      '   ✅ 01 Vỏ gối ôm thêu hoa văn cung đình\n' +
      '✨ Chất liệu Lụa Tencel dệt vân chìm mềm mướt như tơ, mát mùa hè – ấm mùa đông, cam kết không xù lông!\n' +
      '🚛 Miễn phí giao hàng tận nhà – Gọi/Zalo Anh Tuyến: 0344.727.528!',
  },
  {
    id: 'bo-chan-ga-goi-lua-tencel-sky-silk-do-cuoi-hong-pastel-cglsk01',
    code: 'CGL-SK-01',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Bộ Chăn Ga Gối Lụa Tencel Sky Silk 60s Tông Đỏ Phòng Cưới & Hồng Phấn Pastel (Đủ 03 Mã Màu: SKY24 Đỏ Tươi · SKY1 Đỏ Đô · SKY14 Hồng Phấn)',
    shortTitle: 'Bộ Chăn Ga Lụa Sky Silk Đỏ Cưới & Hồng (SKY24 · SKY1 · SKY14)',
    priceDisplay: '1.150.000đ / bộ 5 món',
    marketPriceRange: 'Giá thị trường: 1.650.000đ – 2.250.000đ / bộ',
    marketPriceNote: 'Bộ sưu tập Lụa Tencel Sky Silk đơn sắc thêu chữ nghệ thuật dành riêng cho phòng tân hôn và phòng ngủ lãng mạn: Đầy đủ 3 gam màu Đỏ Tươi (SKY24), Đỏ Đô Rượu Vang (SKY1) và Hồng Phấn Pastel (SKY14).',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Bộ 5 Món Lụa Sky Silk (Ga + Vỏ Chăn + 2 Vỏ Gối Đầu + 1 Vỏ Gối Ôm) – 1m6 & 1m8',
        marketPrice: '1.650.000đ – 1.850.000đ / bộ',
        storePrice: '1.150.000đ / bộ 5 món',
        note: 'Chọn mã màu: SKY24 (Đỏ Tươi), SKY1 (Đỏ Đô) hoặc SKY14 (Hồng Phấn)',
      },
      {
        sizeOrOption: '2. Bộ 5 Món Lụa Sky Silk Cỡ Đại 2,0m × 2,2m (Hoặc Chần Bông Ruột Chăn Hè Thu)',
        marketPrice: '1.950.000đ – 2.250.000đ / bộ',
        storePrice: '1.350.000đ / bộ',
        note: 'Miễn phí bo chun theo đúng độ dày đệm từ 9cm đến 30cm',
      },
      {
        sizeOrOption: '3. Mua Từ 02 Bộ Sky Silk Bất Kỳ (Hoặc Mua Kèm Đệm Tại Tuyến Hoa)',
        marketPrice: '3.300.000đ – 3.700.000đ / 2 bộ',
        storePrice: '2.150.000đ / 2 bộ (Tiết kiệm 150.000đ)',
        note: 'Tặng kèm túi giặt chuyên dụng bảo vệ sợi lụa Tencel',
      },
    ],
    numericPrice: 1150000,
    unitLabel: '1 bộ 5 món Lụa Tencel Sky Silk (Đủ 3 mã: SKY24, SKY1, SKY14)',
    standardDimensions: 'Đủ cỡ 1,6m × 2,0m, 1,8m × 2,0m & 2,0m × 2,2m (Miễn phí bo chun theo cỡ đệm)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/CGL_SK_01_sky_silk_17_mau_bang_gia_hd.webp',
    secondaryImages: [
      '/assets/aistudio/1792915211191_4373635352308930219_4373635352308930219_89ee19d8559544880707e8019ec9c5d6_3e4457fc.webp',
      '/assets/aistudio/1792915211216_4373635352308930219_4373635352308930219_937cb974dfdfec95a6dfdacbe4887284_d0d5f770.webp',
      '/assets/aistudio/1792915210976_4373635352308930219_4373635352308930219_230c053dddb35b8567efb4925e7f7e43_bcf990bc.webp',
    ],
    imageCaptions: {
      '/assets/aistudio/CGL_SK_01_sky_silk_17_mau_bang_gia_hd.webp': {
        badge: 'Bảng Giá Điền Sẵn · BST 17 Mã Màu Lụa Tencel Sky Silk 60s (1.150.000đ/bộ)',
        caption: 'Banner HD tổng hợp các mã màu Sky Silk 60s bán chạy kèm bảng giá niêm yết: 1.150.000đ/bộ 5 món (1m6 & 1m8) và 1.350.000đ/bộ (2m0×2m2).',
      },
      '/assets/aistudio/1792915211191_4373635352308930219_4373635352308930219_89ee19d8559544880707e8019ec9c5d6_3e4457fc.webp': {
        badge: 'Mã SKY24 · Đỏ Tươi Hỷ Sự Rực Rỡ Phòng Tân Hôn',
        caption: 'Sắc Đỏ Tươi truyền thống kết hợp chữ thêu nổi Sky Silk trắng tinh khôi trên mặt chăn và gối ôm.',
      },
      '/assets/aistudio/1792915211216_4373635352308930219_4373635352308930219_937cb974dfdfec95a6dfdacbe4887284_d0d5f770.webp': {
        badge: 'Mã SKY1 · Đỏ Đô Rượu Vang Trầm Ấm Quý Phái',
        caption: 'Gam Đỏ Đô chiều sâu chuẩn Châu Âu, tôn da và cực kỳ sang trọng dưới ánh đèn vàng phòng ngủ.',
      },
      '/assets/aistudio/1792915210976_4373635352308930219_4373635352308930219_230c053dddb35b8567efb4925e7f7e43_bcf990bc.webp': {
        badge: 'Mã SKY14 · Hồng Phấn Pastel Ngọt Ngào Lãng Mạn',
        caption: 'Sắc Hồng Phấn nhẹ nhàng, chất lụa Tencel 60s mát mịn nâng niu giấc ngủ suốt 4 mùa.',
      },
    },
    highlightTag: 'Lụa Tencel Sky Silk · Mã SKY24 · SKY1 · SKY14',
    summary:
      'Bộ 03 mã màu Lụa Tencel Sky Silk bán chạy nhất cho phòng cưới & phòng ngủ vợ chồng trẻ: Mã SKY24 (Đỏ Tươi Hỷ Sự), Mã SKY1 (Đỏ Đô Rượu Vang quyền quý) và Mã SKY14 (Hồng Phấn Pastel ngọt ngào). Bề mặt lụa Tencel 60s bóng mịn, thêu nổi chữ "Sky Silk" thanh lịch trên cả chăn, gối đầu và gối ôm.',
    visualAnnotations: [
      {
        label: 'Ảnh 1 – Mã SKY24: Sắc Đỏ Tươi Hỷ Sự rực rỡ cho đêm tân hôn viên mãn',
        detail:
          'Tông đỏ tươi chuẩn truyền thống Á Đông kết hợp chữ thêu Sky Silk trắng tinh khôi trên mặt chăn và gối ôm.',
      },
      {
        label: 'Ảnh 2 – Mã SKY1: Sắc Đỏ Đô Rượu Vang trầm ấm, sang trọng chuẩn Châu Âu',
        detail:
          'Gam đỏ đậm chiều sâu, cực kỳ tôn da và giữ vẻ ấm cúng, quý phái dưới ánh đèn vàng phòng ngủ.',
      },
      {
        label: 'Ảnh 3 – Mã SKY14: Sắc Hồng Phấn Pastel nhẹ nhàng, thư thái',
        detail:
          'Lựa chọn hoàn hảo để đổi gió cho phòng ngủ vợ chồng trẻ hoặc phòng bé gái với chất lụa mát mịn nâng niu làn da.',
      },
    ],
    specs: [
      { label: 'Mã bài & Mã màu', value: 'CGL-SK-01 | Gồm 03 mã màu: SKY24 (Đỏ Tươi), SKY1 (Đỏ Đô), SKY14 (Hồng Phấn)' },
      { label: 'Giá tại Tuyến Hoa', value: '1.150.000đ / bộ 5 món (1m6 & 1m8) | 1.350.000đ (Cỡ đại 2m×2m2)' },
      { label: 'Giá thị trường', value: '1.650.000đ – 2.250.000đ / bộ' },
      { label: 'Quy cách 05 món', value: '01 Ga (phủ hoặc bo chun) + 01 Vỏ chăn lụa + 02 Vỏ gối nằm + 01 Vỏ gối ôm' },
      { label: 'Chất liệu vải', value: 'Lụa Tencel Sky Silk 60s mềm mát, kháng khuẩn, không bám bụi' },
    ],
    articleParagraphs: [
      'Dòng chăn ga gối Lụa Tencel Sky Silk nổi tiếng với thiết kế tối giản chuẩn khách sạn 5 sao: Không cần họa tiết rườm rà, chính độ bóng mượt tự nhiên của sợi lụa Tencel kết hợp logo "Sky Silk" thêu chỉ nổi tinh tế đã tạo nên sức hút sang trọng vượt thời gian.',
      'Trong nhóm màu ấm cho phòng cưới, Showroom Tuyến Hoa có sẵn cả 3 mã: SKY24 (Đỏ tươi), SKY1 (Đỏ đô rượu vang) và SKY14 (Hồng phấn). Quý khách bấm vào từng ảnh nhỏ bên dưới để xem cận cảnh từng mã màu và đọc đúng mã số khi đặt hàng.'
    ],
    facebookPostCopy:
      '🌹✨ [BST LỤA TENCEL SKY SILK] BỘ 3 MÃ MÀU ĐỎ CƯỚI & HỒNG PASTEL ĐẸP MÊ ĐẮM (MÃ SKY24 · SKY1 · SKY14) – MÁT LẠNH NHƯ LỤA TƠ TẰM! 🛌\n' +
      '💰 GIÁ THỊ TRƯỜNG: 1.650.000đ – 2.250.000đ / bộ\n' +
      '🔥 GIÁ TẬN GỐC TẠI SHOWROOM TUYẾN HOA: Chỉ 1.150.000đ / bộ 5 món (Cỡ 2m×2m2: 1.350.000đ)!\n' +
      '--------------------------------------------\n' +
      '🎨 CHỌN NGAY 03 MÃ MÀU TRONG BÀI:\n' +
      '   🔴 Mã SKY24: Đỏ Tươi Hỷ Sự rực rỡ phòng cưới\n' +
      '   🍷 Mã SKY1: Đỏ Đô Rượu Vang trầm ấm, quý phái\n' +
      '   🌸 Mã SKY14: Hồng Phấn Pastel ngọt ngào, trẻ trung\n' +
      '✅ Trọn bộ 5 món: 01 Ga (miễn phí bo chun theo cỡ đệm) + 01 Chăn lụa + 02 Vỏ gối nằm + 01 Vỏ gối ôm thêu chữ Sky Silk.\n' +
      '📞 Gọi/Zalo chốt mã màu ngay: 0344.727.528 (Tuyến Hoa)!',
  },
  {
    id: 'bo-chan-ga-goi-lua-tencel-sky-silk-vang-kem-trang-su-cglsk02',
    code: 'CGL-SK-02',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Bộ Chăn Ga Gối Lụa Tencel Sky Silk 60s Tông Vàng Hoàng Gia, Trắng Sứ Khách Sạn 5 Sao & Kem Muji (Mã SKY225 · SKY25 · SKY27)',
    shortTitle: 'Bộ Chăn Ga Lụa Sky Silk Vàng · Trắng · Kem (SKY225 · SKY25 · SKY27)',
    priceDisplay: '1.150.000đ / bộ 5 món',
    marketPriceRange: 'Giá thị trường: 1.650.000đ – 2.250.000đ / bộ',
    marketPriceNote: 'Bộ 3 gam màu Sáng Sang Trọng giúp phòng ngủ rộng rãi và bừng sáng như Resort 5 sao: Vàng Hoàng Gia (SKY225), Trắng Kem Sữa (SKY25) và Kem Cát Muji (SKY27).',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Bộ 5 Món Lụa Sky Silk (Mã SKY225 Vàng · SKY25 Trắng · SKY27 Kem) – 1m6 & 1m8',
        marketPrice: '1.650.000đ – 1.850.000đ / bộ',
        storePrice: '1.150.000đ / bộ 5 món',
        note: 'Màu sáng sang trọng, hợp mệnh Kim – mệnh Thổ và nội thất gỗ hiện đại',
      },
      {
        sizeOrOption: '2. Bộ 5 Món Lụa Sky Silk Cỡ Đại 2,0m × 2,2m',
        marketPrice: '1.950.000đ – 2.250.000đ / bộ',
        storePrice: '1.350.000đ / bộ',
        note: 'Hỗ trợ may bo chun vừa khít mọi loại đệm cao su, đệm lò xo dày 10–32cm',
      },
      {
        sizeOrOption: '3. Ưu Đãi Mua Combo 02 Bộ Sky Silk (Thay Đổi Giặt Giũ Hàng Tuần)',
        marketPrice: '3.300.000đ – 3.700.000đ / 2 bộ',
        storePrice: '2.150.000đ / 2 bộ',
        note: 'Miễn phí vận chuyển tận nhà khu vực Ứng Hòa – Hà Nội',
      },
    ],
    numericPrice: 1150000,
    unitLabel: '1 bộ 5 món Lụa Tencel Sky Silk (Đủ 3 mã: SKY225, SKY25, SKY27)',
    standardDimensions: 'Đủ cỡ 1,6m × 2,0m, 1,8m × 2,0m & 2,0m × 2,2m (Ga phủ hoặc bo chun)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/1792915211087_4373635352308930219_4373635352308930219_04634c9b4c9c90fdaf3bdb657c425647_2906e971.webp',
    secondaryImages: [
      '/assets/aistudio/1792915211242_4373635352308930219_4373635352308930219_cdbc2ca46348ef830d619821cacb6431_2cabba17.webp',
      '/assets/aistudio/1792915211268_4373635352308930219_4373635352308930219_903485b44e9fa135a8195bf5ff38f066_3fd589a2.webp',
    ],
    highlightTag: 'Tông Sáng Resort 5 Sao · SKY225 · SKY25 · SKY27',
    summary:
      'Dành cho gia chủ yêu thích không gian phòng ngủ sáng bừng, tinh khiết và đẳng cấp: Mã SKY225 (Vàng Hoàng Gia phú quý), Mã SKY25 (Trắng Kem Sữa thêu chỉ vàng chuẩn khách sạn 5 sao) và Mã SKY27 (Kem Cát Muji nhẹ nhàng, ấm áp).',
    visualAnnotations: [
      {
        label: 'Ảnh 1 – Mã SKY225: Sắc Vàng Hoàng Gia (Golden Champagne) vượng tài lộc',
        detail:
          'Bề mặt lụa óng ả như tơ vàng, cực kỳ ăn nhập với giường bọc nệm nỉ, giường gỗ tự nhiên và ánh đèn chùm ấm.',
      },
      {
        label: 'Ảnh 2 – Mã SKY25: Sắc Trắng Kem Sữa thêu logo Sky Silk chỉ vàng kim',
        detail:
          'Mang trọn trải nghiệm nghỉ dưỡng khách sạn 5 sao về phòng ngủ gia đình, sạch sẽ và thoáng đãng tuyệt đối.',
      },
      {
        label: 'Ảnh 3 – Mã SKY27: Sắc Kem Cát (Sand Beige) phong cách Muji Nhật Bản',
        detail:
          'Tông màu trung tính dịu mắt, dễ phối với mọi màu rèm cửa và sơn tường, không lo lộ vết bẩn.',
      },
    ],
    specs: [
      { label: 'Mã bài & Mã màu', value: 'CGL-SK-02 | Gồm 03 mã màu: SKY225 (Vàng), SKY25 (Trắng Kem), SKY27 (Kem Be)' },
      { label: 'Giá tại Tuyến Hoa', value: '1.150.000đ / bộ 5 món (1m6 & 1m8) | 1.350.000đ (2m×2m2)' },
      { label: 'Giá thị trường', value: '1.650.000đ – 2.250.000đ / bộ' },
      { label: 'Thành phần bộ', value: '01 Ga + 01 Chăn lụa + 02 Vỏ gối đầu + 01 Vỏ gối ôm đồng bộ' },
      { label: 'Đặc tính nổi bật', value: 'Sợi Tencel tự nhiên mát mịn, thấm hút mồ hôi gấp 2 lần cotton' },
    ],
    articleParagraphs: [
      'Theo xu hướng thiết kế nội thất phòng ngủ hiện đại và biệt thự tân cổ điển, các gam màu sáng như Vàng Champagne (SKY225), Trắng Kem Sữa (SKY25) và Kem Cát Muji (SKY27) luôn được ưu tiên hàng đầu vì tạo hiệu ứng thị giác mở rộng không gian và mang lại cảm giác thư thái ngay khi bước vào phòng.',
      'Toàn bộ 3 mã màu SKY225, SKY25 và SKY27 đang có sẵn tại Showroom Tuyến Hoa với giá ưu đãi chỉ 1.150.000đ/bộ 5 món, miễn phí bo chun theo kích thước đệm thực tế của gia đình.'
    ],
    facebookPostCopy:
      '✨🏨 [CHUẨN RESORT 5 SAO] BỘ CHĂN GA GỐI LỤA TENCEL SKY SILK TÔNG VÀNG HOÀNG GIA · TRẮNG SỨ & KEM MUJI (MÃ SKY225 · SKY25 · SKY27)! 🛌\n' +
      '💰 GIÁ THỊ TRƯỜNG: 1.650.000đ – 2.250.000đ / bộ\n' +
      '🔥 GIÁ ƯU ĐÃI TẠI SHOWROOM TUYẾN HOA: Chỉ 1.150.000đ / bộ 5 món (Cỡ 2m×2m2: 1.350.000đ)!\n' +
      '--------------------------------------------\n' +
      '🎨 03 MÃ MÀU SÁNG SANG TRỌNG TRONG BÀI:\n' +
      '   💛 Mã SKY225: Vàng Hoàng Gia (Golden Champagne) phú quý, vượng khí\n' +
      '   🤍 Mã SKY25: Trắng Kem Sữa thêu chỉ vàng chuẩn Khách Sạn 5 Sao\n' +
      '   🤎 Mã SKY27: Kem Cát Be phong cách Muji Nhật Bản thanh lịch\n' +
      '✅ Chất lụa Tencel mềm mướt, mát rượi khi chạm lưng, giặt máy thoải mái không xù lông.\n' +
      '📞 Gọi/Zalo Anh Tuyến đặt hàng giao ngay: 0344.727.528!',
  },
  {
    id: 'bo-chan-ga-goi-lua-tencel-sky-silk-xanh-ngoc-xanh-com-cglsk03',
    code: 'CGL-SK-03',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Bộ Chăn Ga Gối Lụa Tencel Sky Silk 60s Tông Xanh Ngọc Bích, Xanh Cốm & Xanh Cổ Vịt Lục Bảo (Mã SKY352 · SKY12 · SKY362 · SKY7)',
    shortTitle: 'Bộ Chăn Ga Lụa Sky Silk Xanh Ngọc & Xanh Cốm (SKY352 · SKY12 · SKY362)',
    priceDisplay: '1.150.000đ / bộ 5 món',
    marketPriceRange: 'Giá thị trường: 1.650.000đ – 2.250.000đ / bộ',
    marketPriceNote: 'Nhóm màu Xanh Thiên Nhiên (Mint – Jade – Emerald) làm dịu mắt tức thì trong mùa hè: Gồm SKY352 (Xanh Ngọc Mint), SKY12 (Xanh Cốm Trà Non) và cặp mã SKY362 / SKY7 (Xanh Cổ Vịt Lục Bảo).',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Bộ 5 Món Lụa Sky Silk (Mã SKY352 · SKY12 · SKY362 / SKY7) – 1m6 & 1m8',
        marketPrice: '1.650.000đ – 1.850.000đ / bộ',
        storePrice: '1.150.000đ / bộ 5 món',
        note: 'Màu xanh mát lành, cực hợp mệnh Mộc – mệnh Hỏa – mệnh Thủy',
      },
      {
        sizeOrOption: '2. Bộ 5 Món Lụa Sky Silk Cỡ Đại 2,0m × 2,2m',
        marketPrice: '1.950.000đ – 2.250.000đ / bộ',
        storePrice: '1.350.000đ / bộ',
        note: 'Đường may viền gối bản rộng chuẩn khách sạn, khóa kéo chăn bền bỉ',
      },
      {
        sizeOrOption: '3. Mua Từ 02 Bộ Sky Silk Trở Lên',
        marketPrice: '3.300.000đ – 3.700.000đ / 2 bộ',
        storePrice: '2.150.000đ / 2 bộ',
        note: 'Miễn phí bo chun ga theo yêu cầu & giao tận phòng ngủ',
      },
    ],
    numericPrice: 1150000,
    unitLabel: '1 bộ 5 món Lụa Tencel Sky Silk (Đủ 4 mã: SKY352, SKY12, SKY362, SKY7)',
    standardDimensions: 'Đủ cỡ 1,6m × 2,0m, 1,8m × 2,0m & 2,0m × 2,2m',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/1792915211165_4373635352308930219_4373635352308930219_79e8453be4ed01196756b172fb03eaec_44e9bd52.webp',
    secondaryImages: [
      '/assets/aistudio/1792915211113_4373635352308930219_4373635352308930219_18656ab8f37e99d74e56ab19f48f4c07_5be1967c.webp',
      '/assets/aistudio/1792915211139_4373635352308930219_4373635352308930219_2001c9d89df8f4f1e251822c047364e5_c05643c5.webp',
      '/assets/aistudio/1792915211372_4373635352308930219_4373635352308930219_810a1836769f2bf469f1034cdce1e7e0_bddd1d35.webp',
    ],
    highlightTag: 'Xanh Ngọc & Lục Bảo · SKY352 · SKY12 · SKY362',
    summary:
      'Tuyển tập 04 mã màu Xanh Ngọc & Xanh Lục Bảo thanh mát nhất của dòng Lụa Tencel Sky Silk: Mã SKY352 (Xanh Ngọc Bích Nhạt Mint Sage), Mã SKY12 (Xanh Cốm Trà Non tươi mới) và bộ đôi Mã SKY362 / SKY7 (Xanh Cổ Vịt Ngọc Lục Bảo chiều sâu).',
    visualAnnotations: [
      {
        label: 'Ảnh 1 – Mã SKY352: Xanh Ngọc Bích Nhạt (Mint Celadon) dịu mát như sương sớm',
        detail:
          'Gam màu pastel thời thượng nhất năm, mang lại cảm giác hạ nhiệt 2–3 độ C ngay khi bước vào phòng ngủ.',
      },
      {
        label: 'Ảnh 2 – Mã SKY12: Xanh Cốm Ngọc (Jade Green) tươi trẻ, tràn đầy sinh khí',
        detail:
          'Sắc xanh lá non thanh nhã kết hợp chữ thêu Sky Silk ánh bạc mềm mại, rất được lòng các gia đình trẻ.',
      },
      {
        label: 'Ảnh 3 & 4 – Mã SKY362 & Mã SKY7: Xanh Cổ Vịt Ngọc Lục Bảo (Emerald Teal)',
        detail:
          'Hai mã số tương đương của cùng tông Xanh Lục Bảo đậm quyền quý (đồng bộ với rèm vải xanh cổ vịt tại Showroom Tuyến Hoa).',
      },
    ],
    specs: [
      { label: 'Mã bài & Mã màu', value: 'CGL-SK-03 | Gồm: SKY352 (Xanh Mint), SKY12 (Xanh Cốm), SKY362 & SKY7 (Xanh Cổ Vịt)' },
      { label: 'Giá tại Tuyến Hoa', value: '1.150.000đ / bộ 5 món (1m6 & 1m8) | 1.350.000đ (2m×2m2)' },
      { label: 'Giá thị trường', value: '1.650.000đ – 2.250.000đ / bộ' },
      { label: 'Trọn bộ 05 món', value: '01 Ga + 01 Vỏ chăn lụa + 02 Vỏ gối đầu + 01 Vỏ gối ôm thêu Sky Silk' },
      { label: 'Ưu điểm chất liệu', value: 'Lụa Tencel 60s điều hòa thân nhiệt, kháng khuẩn, thân thiện làn da nhạy cảm' },
    ],
    articleParagraphs: [
      'Những gam màu xanh ngọc bích và xanh lục bảo của bộ sưu tập Lụa Tencel Sky Silk luôn nằm trong nhóm cháy hàng nhanh nhất mỗi dịp hè thu tại Showroom Tuyến Hoa. Đặc biệt, khách hàng đã lắp rèm vải xanh cổ vịt hoặc rèm cầu vồng xanh ngọc thường chọn ngay mã SKY362 (hoặc mã tương đương SKY7) và SKY352 để tạo nên tổng thể phòng ngủ đồng điệu 100%.',
      'Bấm vào các ảnh phụ bên dưới để đối chiếu trực tiếp từng sắc độ xanh (SKY352, SKY12, SKY362, SKY7) trước khi đặt mua.'
    ],
    facebookPostCopy:
      '🌿💎 [MÁT LẠNH NHƯ BĂNG] BỘ CHĂN GA GỐI LỤA TENCEL SKY SILK TÔNG XANH NGỌC BÍCH · XANH CỐM & XANH CỔ VỊT (MÃ SKY352 · SKY12 · SKY362 · SKY7)! ✨\n' +
      '💰 GIÁ THỊ TRƯỜNG: 1.650.000đ – 2.250.000đ / bộ\n' +
      '🔥 GIÁ TẠI TỔNG KHO TUYẾN HOA: Chỉ 1.150.000đ / bộ 5 món (Cỡ 2m×2m2: 1.350.000đ)!\n' +
      '--------------------------------------------\n' +
      '🎨 ĐỦ 04 MÃ MÀU XANH PHONG THỦY ĐỂ LỰA CHỌN:\n' +
      '   🍵 Mã SKY352: Xanh Ngọc Bích Nhạt (Mint Sage) dịu mát, thư giãn\n' +
      '   🌱 Mã SKY12: Xanh Cốm Ngọc (Jade Green) tươi mới, trẻ trung\n' +
      '   🦚 Mã SKY362 & SKY7: Xanh Cổ Vịt Ngọc Lục Bảo (Emerald Teal) sang trọng, sạch sẽ\n' +
      '✅ Trọn bộ 5 món Lụa Tencel 60s bóng mượt, miễn phí bo chun theo đúng độ dày đệm!\n' +
      '📞 Gọi/Zalo chốt mã màu ngay: 0344.727.528 (Tuyến Hoa)!',
  },
  {
    id: 'bo-chan-ga-goi-lua-tencel-sky-silk-xanh-duong-bang-tuyet-cglsk04',
    code: 'CGL-SK-04',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Bộ Chăn Ga Gối Lụa Tencel Sky Silk 60s Tông Xanh Lam Pastel, Xanh Đại Dương & Xanh Băng Tuyết (Mã SKY343 · SKY308 · SKY338 · SKY26)',
    shortTitle: 'Bộ Chăn Ga Lụa Sky Silk Xanh Dương & Xanh Băng (SKY343 · SKY308 · SKY338)',
    priceDisplay: '1.150.000đ / bộ 5 món',
    marketPriceRange: 'Giá thị trường: 1.650.000đ – 2.250.000đ / bộ',
    marketPriceNote: 'Bộ sưu tập tông Xanh Dương (Ocean & Ice Blue) giúp giấc ngủ sâu và êm dịu hơn: Gồm SKY343 (Xanh Lam Pastel), SKY308 (Xanh Coban Đại Dương) và cặp mã SKY338 / SKY26 (Xanh Ghi Băng Tuyết).',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Bộ 5 Món Lụa Sky Silk (Mã SKY343 · SKY308 · SKY338 / SKY26) – 1m6 & 1m8',
        marketPrice: '1.650.000đ – 1.850.000đ / bộ',
        storePrice: '1.150.000đ / bộ 5 món',
        note: 'Tông màu làm dịu thần kinh, giúp dễ đi vào giấc ngủ sâu',
      },
      {
        sizeOrOption: '2. Bộ 5 Món Lụa Sky Silk Cỡ Đại 2,0m × 2,2m',
        marketPrice: '1.950.000đ – 2.250.000đ / bộ',
        storePrice: '1.350.000đ / bộ',
        note: 'Lụa Tencel thêu nổi chữ Sky Silk sắc nét trên cả chăn và gối',
      },
      {
        sizeOrOption: '3. Ưu Đãi Mua Combo 02 Bộ Sky Silk Bất Kỳ',
        marketPrice: '3.300.000đ – 3.700.000đ / 2 bộ',
        storePrice: '2.150.000đ / 2 bộ',
        note: 'Miễn phí giao hàng tận giường tại Ứng Hòa & Hà Nội',
      },
    ],
    numericPrice: 1150000,
    unitLabel: '1 bộ 5 món Lụa Tencel Sky Silk (Đủ 4 mã: SKY343, SKY308, SKY338, SKY26)',
    standardDimensions: 'Đủ cỡ 1,6m × 2,0m, 1,8m × 2,0m & 2,0m × 2,2m',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/1792915211346_4373635352308930219_4373635352308930219_35c17f5e89823d1d8ffeae5e4f272b12_233b5411.webp',
    secondaryImages: [
      '/assets/aistudio/1792915211320_4373635352308930219_4373635352308930219_44065cce3fbf14de9cf2d727d9537fa9_28379d5e.webp',
      '/assets/aistudio/1792915211397_4373635352308930219_4373635352308930219_b2fed4ab02f536dcc537698d21f4e6af_fde3fc32.webp',
      '/assets/aistudio/1792915211062_4373635352308930219_4373635352308930219_714d2bf69fc437cc1ebf50ebe5ee7cad_e319b6f9.webp',
    ],
    highlightTag: 'Xanh Dương & Băng Tuyết · SKY343 · SKY308 · SKY338',
    summary:
      'Trọn bộ 04 mã màu Xanh Dương – Xanh Băng Tuyết thanh lịch của dòng Lụa Tencel Sky Silk: Mã SKY343 (Xanh Da Trời Pastel), Mã SKY308 (Xanh Coban Đại Dương đậm nét) và cặp mã SKY338 / SKY26 (Xanh Ghi Băng Bắc Âu hiện đại).',
    visualAnnotations: [
      {
        label: 'Ảnh 1 – Mã SKY343: Xanh Lam Pastel (Sky Blue) trong trẻo, mát mắt',
        detail:
          'Gam màu đặc trưng của thương hiệu Sky Silk, mang lại vẻ trẻ trung, thoáng rộng cho phòng ngủ.',
      },
      {
        label: 'Ảnh 2 – Mã SKY308: Xanh Coban Đại Dương (Ocean Cobalt) lịch lãm, cá tính',
        detail:
          'Sắc xanh biển sâu nổi bật với dòng chữ thêu Sky Silk trắng tinh khôi, giữ độ mới bền bỉ theo năm tháng.',
      },
      {
        label: 'Ảnh 3 & 4 – Mã SKY338 & Mã SKY26: Xanh Ghi Băng Tuyết (Ice Grey Blue)',
        detail:
          'Sự pha trộn tinh tế giữa sắc xanh băng và ánh bạc sương mù (SKY26 là bản chụp sáng hơn của cùng mẫu phòng SKY338).',
      },
    ],
    specs: [
      { label: 'Mã bài & Mã màu', value: 'CGL-SK-04 | Gồm: SKY343 (Xanh Lam), SKY308 (Xanh Đại Dương), SKY338 & SKY26 (Xanh Băng)' },
      { label: 'Giá tại Tuyến Hoa', value: '1.150.000đ / bộ 5 món (1m6 & 1m8) | 1.350.000đ (2m×2m2)' },
      { label: 'Giá thị trường', value: '1.650.000đ – 2.250.000đ / bộ' },
      { label: 'Quy cách bộ', value: '01 Ga + 01 Chăn lụa + 02 Vỏ gối nằm + 01 Vỏ gối ôm đồng màu' },
      { label: 'Bảo hành chất lượng', value: 'Không bai dão, không xù lông, giặt máy êm ái' },
    ],
    articleParagraphs: [
      'Các nghiên cứu về giấc ngủ chỉ ra rằng gam màu xanh dương là tông màu giúp nhịp tim thư giãn và đi vào giấc ngủ nhanh nhất. Tại Showroom Tuyến Hoa, bộ tứ mã màu SKY343, SKY308, SKY338 và SKY26 đáp ứng trọn vẹn mọi sở thích từ xanh da trời nhẹ nhàng đến xanh đại dương đậm đà.',
      'Quý khách chỉ cần nhắn mã số trên góc ảnh (ví dụ: SKY343 hoặc SKY308) kèm kích thước đệm qua Zalo 0344.727.528, xưởng Tuyến Hoa sẽ bo chun chuẩn kích thước và giao tận nhà.'
    ],
    facebookPostCopy:
      '🌊❄️ [MÁT MỊN TỪNG CHẠM] BỘ CHĂN GA GỐI LỤA TENCEL SKY SILK TÔNG XANH LAM · XANH ĐẠI DƯƠNG & XANH BĂNG TUYẾT (MÃ SKY343 · SKY308 · SKY338 · SKY26)! ✨\n' +
      '💰 GIÁ THỊ TRƯỜNG: 1.650.000đ – 2.250.000đ / bộ\n' +
      '🔥 GIÁ ƯU ĐÃI TẠI SHOWROOM TUYẾN HOA: Chỉ 1.150.000đ / bộ 5 món (Cỡ 2m×2m2: 1.350.000đ)!\n' +
      '--------------------------------------------\n' +
      '🎨 04 MÃ MÀU XANH DƯƠNG ĐẲNG CẤP TRONG BÀI:\n' +
      '   💎 Mã SKY343: Xanh Lam Pastel (Sky Blue) trong trẻo, mát mắt\n' +
      '   🌊 Mã SKY308: Xanh Coban Đại Dương đậm nét, lịch lãm\n' +
      '   ❄️ Mã SKY338 & SKY26: Xanh Ghi Băng Tuyết chuẩn phong cách Bắc Âu\n' +
      '✅ Đủ 5 món đồng bộ: 1 Ga + 1 Chăn lụa + 2 Vỏ gối nằm + 1 Vỏ gối ôm thêu chữ Sky Silk.\n' +
      '📞 Gọi/Zalo đặt hàng ngay: 0344.727.528 (Tuyến Hoa)!',
  },
  {
    id: 'bo-chan-ga-goi-lua-tencel-sky-silk-ghi-xam-xanh-da-muji-cglsk05',
    code: 'CGL-SK-05',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Bộ Chăn Ga Gối Lụa Tencel Sky Silk 60s Tông Ghi Xám Khói, Xám Chì Than & Xanh Đá Muji Hiện Đại (Mã SKY10 · SKY334 · SKY8)',
    shortTitle: 'Bộ Chăn Ga Lụa Sky Silk Ghi Xám & Xanh Đá (SKY10 · SKY334 · SKY8)',
    priceDisplay: '1.150.000đ / bộ 5 món',
    marketPriceRange: 'Giá thị trường: 1.650.000đ – 2.250.000đ / bộ',
    marketPriceNote: 'Bộ 3 gam màu Ghi Xám & Xanh Đá tối giản hiện đại (Luxury Minimalist) được các gia đình trẻ và căn hộ chung cư, biệt thự săn đón nhiều nhất: SKY10 (Ghi Xám Khói), SKY334 (Xám Chì Than) và SKY8 (Xanh Đá Muji).',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Bộ 5 Món Lụa Sky Silk (Mã SKY10 Ghi Xám · SKY334 Xám Chì · SKY8 Xanh Đá) – 1m6 & 1m8',
        marketPrice: '1.650.000đ – 1.850.000đ / bộ',
        storePrice: '1.150.000đ / bộ 5 món',
        note: 'Màu trung tính sang trọng, sạch sẽ, không bao giờ lỗi mốt',
      },
      {
        sizeOrOption: '2. Bộ 5 Món Lụa Sky Silk Cỡ Đại 2,0m × 2,2m',
        marketPrice: '1.950.000đ – 2.250.000đ / bộ',
        storePrice: '1.350.000đ / bộ',
        note: 'Phối hoàn hảo với rèm cầu vồng ghi xám và đệm cao cấp tại Tuyến Hoa',
      },
      {
        sizeOrOption: '3. Mua Combo 02 Bộ Sky Silk Hoặc Mua Kèm Đệm Mới',
        marketPrice: '3.300.000đ – 3.700.000đ / 2 bộ',
        storePrice: '2.150.000đ / 2 bộ',
        note: 'Miễn phí bo chun theo cỡ đệm & giao tận giường',
      },
    ],
    numericPrice: 1150000,
    unitLabel: '1 bộ 5 món Lụa Tencel Sky Silk (Đủ 3 mã: SKY10, SKY334, SKY8)',
    standardDimensions: 'Đủ cỡ 1,6m × 2,0m, 1,8m × 2,0m & 2,0m × 2,2m',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/1792915211011_4373635352308930219_4373635352308930219_d1e3997b7240d7fb7f5069950733f5cc_99031ef0.webp',
    secondaryImages: [
      '/assets/aistudio/1792915211294_4373635352308930219_4373635352308930219_4dde5f640cbfc704aeeaecd7a0bd9224_276bd3a6.webp',
      '/assets/aistudio/1792915211036_4373635352308930219_4373635352308930219_a997e16bcd4b1084137a0e38f69d5377_08db1949.webp',
    ],
    highlightTag: 'Tông Ghi Xám Hiện Đại · SKY10 · SKY334 · SKY8',
    summary:
      'Đỉnh cao phong cách Tối Giản Hiện Đại (Modern Luxury): Mã SKY10 (Ghi Xám Khói trung tính), Mã SKY334 (Xám Chì Than trầm lịch lãm) và Mã SKY8 (Xanh Đá Muji trẻ trung). Cực kỳ sạch sẽ, tôn nổi bật nội thất phòng ngủ và đồng bộ hoàn hảo với rèm cầu vồng ghi xám.',
    visualAnnotations: [
      {
        label: 'Ảnh 1 – Mã SKY10: Ghi Xám Khói (Smoke Grey) chuẩn căn hộ Penthouse',
        detail:
          'Độ bóng nhẹ của lụa Tencel biến sắc ghi xám trở nên mềm mại, sang trọng như nhung lụa khách sạn 5 sao.',
      },
      {
        label: 'Ảnh 2 – Mã SKY334: Xám Chì Than (Charcoal Slate) lịch lãm, siêu sạch',
        detail:
          'Gam màu trầm vững chãi, cực kỳ phù hợp cho gia đình có trẻ nhỏ hoặc yêu thích tông màu tối giản châu Âu.',
      },
      {
        label: 'Ảnh 3 – Mã SKY8: Xanh Đá Muji (Slate Blue Grey) phối ga chần hoa văn nổi',
        detail:
          'Sự giao thoa giữa sắc ghi xám và ánh xanh đá Nhật Bản, mang lại không gian nghỉ ngơi yên tĩnh tuyệt đối.',
      },
    ],
    specs: [
      { label: 'Mã bài & Mã màu', value: 'CGL-SK-05 | Gồm 03 mã màu: SKY10 (Ghi Khói), SKY334 (Xám Chì), SKY8 (Xanh Đá)' },
      { label: 'Giá tại Tuyến Hoa', value: '1.150.000đ / bộ 5 món (1m6 & 1m8) | 1.350.000đ (2m×2m2)' },
      { label: 'Giá thị trường', value: '1.650.000đ – 2.250.000đ / bộ' },
      { label: 'Trọn bộ 05 món', value: '01 Ga + 01 Chăn lụa + 02 Vỏ gối nằm + 01 Vỏ gối ôm thêu Sky Silk' },
      { label: 'Dịch vụ đi kèm', value: 'Miễn phí bo chun theo cỡ đệm – Giao hàng tận nơi kiểm tra mới thanh toán' },
    ],
    articleParagraphs: [
      'Nếu bạn đang tìm kiếm một bộ chăn ga gối vừa sang trọng như khách sạn, vừa sạch sẽ và dễ phối với rèm cầu vồng hoặc rèm vải màu ghi xám, thì bộ ba mã màu SKY10, SKY334 và SKY8 chính là lựa chọn hoàn hảo nhất.',
      'Toàn bộ 18 mẫu Chăn Ga Gối Lụa Tencel Alyda® LT 28 và Sky Silk đều đang có sẵn tại Showroom 3 Tầng Tuyến Hoa (Chợ Cháy, Ứng Hòa) để quý khách đến sờ tận tay chất vải mát lạnh hoặc đặt giao tận giường ngay trong ngày.'
    ],
    facebookPostCopy:
      '🖤✨ [SANG TRỌNG & SIÊU SẠCH] BỘ CHĂN GA GỐI LỤA TENCEL SKY SILK TÔNG GHI XÁM KHÓI · XÁM CHÌ & XANH ĐÁ MUJI (MÃ SKY10 · SKY334 · SKY8)! 🛌\n' +
      '💰 GIÁ THỊ TRƯỜNG: 1.650.000đ – 2.250.000đ / bộ\n' +
      '🔥 GIÁ TẠI TỔNG KHO TUYẾN HOA: Chỉ 1.150.000đ / bộ 5 món (Cỡ 2m×2m2: 1.350.000đ)!\n' +
      '--------------------------------------------\n' +
      '🎨 03 MÃ MÀU GHI XÁM HIỆN ĐẠI TRONG BÀI:\n' +
      '   🩶 Mã SKY10: Ghi Xám Khói (Smoke Grey) sang trọng chuẩn căn hộ hiện đại\n' +
      '   🖤 Mã SKY334: Xám Chì Than (Charcoal Slate) trầm ấm, lịch lãm, siêu sạch\n' +
      '   🪨 Mã SKY8: Xanh Đá Muji (Slate Blue Grey) tối giản kiểu Nhật\n' +
      '✅ Trọn bộ 5 món Lụa Tencel 60s mát lạnh: 1 Ga (miễn phí bo chun) + 1 Chăn lụa + 2 Vỏ gối nằm + 1 Vỏ gối ôm.\n' +
      '📞 Gọi/Zalo chốt mã màu ngay: 0344.727.528 (Tuyến Hoa)!',
  },

  // ===========================================================================
  // 00-NEW. BỘ 05 BÀI ĐĂNG QUẢNG CÁO MẪU ĐỆM MỚI TẢI TỪ INTERNET (SÔNG HỒNG GEN 4,
  //         KIM CƯƠNG HAPPY GOLD, EVERON ARTEMIS/CERAMIC, LIÊN Á L'A DOME & HANVICO NANO)
  // ===========================================================================
  {
    id: 'dem-cao-cap-song-hong-back-essential-the-he-4-dshbe01',
    code: 'DSH-BE-01',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Đệm Cao Cấp Sông Hồng Back Essential Thế Hệ Thứ 4 (Gập 2 & Nguyên Tấm Dày 17cm–32cm) – Kết Hợp Bông Tinh Khiết Kháng Khuẩn & Memory Foam Đàn Hồi 98%',
    shortTitle: 'Đệm Sông Hồng Back Essential Thế Hệ 4 (6.750.000đ)',
    priceDisplay: '6.750.000đ / tấm',
    marketPriceRange: 'Giá niêm yết hãng: 11.300.000đ – 14.730.000đ (Ưu đãi giảm 40%)',
    marketPriceNote: 'Mẫu đệm thế hệ thứ 4 mới nhất của Sông Hồng (tải trực tiếp từ hệ thống phân phối chính hãng kèm ảnh nguyên tấm & gập 2): Thay thế hoàn hảo đệm lò xo và cao su tại các căn hộ, biệt thự cao cấp nhờ cấu trúc đa tầng Memory Foam kết hợp bông tinh khiết kháng khuẩn.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Kích thước 1,6m × 2,0m (Độ dày 17cm – 22cm · Gập 2 hoặc Nguyên Tấm)',
        marketPrice: '11.300.000đ – 11.900.000đ',
        storePrice: '6.750.000đ – 7.150.000đ',
        note: 'Chiết khấu trực tiếp 40% tại Tổng Kho Tuyến Hoa + Tặng bộ ga gối cao cấp',
      },
      {
        sizeOrOption: '2. Kích thước 1,8m × 2,0m (Độ dày 17cm – 22cm · Gập 2 hoặc Nguyên Tấm)',
        marketPrice: '11.490.000đ – 12.470.000đ',
        storePrice: '6.950.000đ – 7.450.000đ',
        note: 'Nâng đỡ cột sống chuẩn y khoa, độ phục hồi sau chuyển động đạt 98%',
      },
      {
        sizeOrOption: '3. Bản Biệt Thự Siêu Dày 27cm – 32cm (Kích thước 1,6m×2,0m & 1,8m×2,0m)',
        marketPrice: '12.310.000đ – 14.730.000đ',
        storePrice: '7.650.000đ – 8.850.000đ',
        note: 'Dáng đệm bề thế như khách sạn 5 sao, miễn phí xe tải giao tận giường',
      },
    ],
    numericPrice: 6750000,
    unitLabel: '1 tấm chính hãng Sông Hồng (Kèm quà tặng & miễn phí giao tận nhà)',
    standardDimensions: 'Đủ cỡ 1,6m × 2,0m & 1,8m × 2,0m (Độ dày: 17cm, 22cm, 27cm, 32cm)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/dem_song_hong_back_essential_1.webp',
    secondaryImages: [
      '/assets/aistudio/dem_song_hong_back_essential_2.webp',
    ],
    highlightTag: 'Mẫu Đệm Mới Nhất · Sông Hồng Thế Hệ 4',
    summary:
      'Siêu phẩm Đệm Sông Hồng Back Essential (Thế hệ thứ 4) đạt tiêu chuẩn chất lượng xuất khẩu Mỹ: Lõi đệm kết hợp Bông tinh khiết kháng khuẩn ép công nghệ cao cùng lớp Memory Foam siêu đàn hồi (độ phục hồi 98%), bề mặt vải gấm thun 4 chiều Viscose chần xoáy thoáng khí cực êm.',
    visualAnnotations: [
      {
        label: 'Cấu tạo đa tầng đột phá: Bông Tinh Khiết Kháng Khuẩn + Memory Foam Đàn Hồi',
        detail:
          'Khắc phục hoàn toàn nhược điểm quá cứng của đệm bông ép truyền thống và quá trũng của đệm lò xo cũ, giúp nâng đỡ 5 vùng cột sống và chống đau mỏi lưng.',
      },
      {
        label: 'Áo đệm vải Gấm Thun 4 chiều & sợi gỗ tự nhiên Viscose chần bông Microfiber',
        detail:
          'Mặt trên chần xoáy 3D lưu thông không khí tối ưu, kiểm soát độ ẩm mùa nồm và mang lại cảm giác êm mát ngay khi đặt lưng.',
      },
      {
        label: 'Có đủ 2 phiên bản: Gập 2 tiện di chuyển cầu thang & Nguyên tấm bề thế (17cm–32cm)',
        detail:
          'Bấm xem ảnh số 2 để chiêm ngưỡng phiên bản Nguyên Tấm thành đệm chần múi sang trọng chuẩn Resort 5 sao.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'DSH-BE-01 (Đệm Cao Cấp Sông Hồng Back Essential Thế Hệ 4)' },
      { label: 'Giá niêm yết hãng', value: '11.300.000đ – 14.730.000đ / tấm (Tùy độ dày 17cm – 32cm)' },
      { label: 'Giá ưu đãi Tuyến Hoa', value: 'Chỉ từ 6.750.000đ – 8.850.000đ / tấm (Chiết khấu tới 40%)' },
      { label: 'Chất liệu lõi & vỏ', value: 'Bông tinh khiết kháng khuẩn + Memory Foam | Vỏ Gấm Viscose chần Microfiber' },
      { label: 'Bảo hành & Vận chuyển', value: 'Bảo hành chính hãng 5 năm – Xe tải Tuyến Hoa giao miễn phí tận giường' },
    ],
    articleParagraphs: [
      'Đệm Sông Hồng Back Essential (Thế hệ thứ 4) là dòng đệm cao cấp mới nhất vừa được cập nhật vào danh mục phân phối chính hãng tại Showroom Tuyến Hoa. Sản phẩm được nghiên cứu chuyên sâu để thay thế các dòng đệm lò xo và cao su đắt đỏ, mang lại độ dày bề thế từ 17cm, 22cm, 27cm đến 32cm nhưng trọng lượng nhẹ hơn rất nhiều, dễ dàng vệ sinh và di chuyển.',
      'Tại Tổng Kho Chăn Ga Gối Đệm Tuyến Hoa (Chợ Cháy, Ứng Hòa), khách hàng đặt mua Đệm Sông Hồng Back Essential được hưởng mức chiết khấu trực tiếp lên tới 40% so với giá niêm yết hãng (chỉ từ 6.750.000đ cho cỡ 1m6×2m và 6.950.000đ cho cỡ 1m8×2m), kèm đầy đủ tem cào chống hàng giả và bảo hành chính hãng 5 năm.'
    ],
    facebookPostCopy:
      '👑🛌 [MẪU ĐỆM MỚI NHẤT] ĐỆM CAO CẤP SÔNG HỒNG BACK ESSENTIAL THẾ HỆ THỨ 4 – ÊM NHƯ KHÁCH SẠN 5 SAO, NÂNG ĐỠ CỘT SỐNG TUYỆT ĐỐI! ✨\n' +
      '💰 GIÁ NIÊM YẾT HÃNG: 11.300.000đ – 14.730.000đ / tấm\n' +
      '🔥 GIÁ KHUYẾN MÃI TẠI TỔNG KHO TUYẾN HOA (CHIẾT KHẤU TỚI 40%):\n' +
      '   👉 Cỡ 1m6 × 2m (Dày 17cm – 22cm): Chỉ 6.750.000đ – 7.150.000đ\n' +
      '   👉 Cỡ 1m8 × 2m (Dày 17cm – 22cm): Chỉ 6.950.000đ – 7.450.000đ\n' +
      '   👉 Bản Siêu Dày Biệt Thự 27cm – 32cm: Chỉ 7.650.000đ – 8.850.000đ\n' +
      '--------------------------------------------\n' +
      '✅ Cấu tạo đa tầng thế hệ 4: Kết hợp Bông tinh khiết kháng khuẩn siêu nhẹ & lớp Memory Foam đàn hồi 98%.\n' +
      '✅ Không quá cứng như bông ép cũ, không võng lưng như đệm lò xo thường – Cực tốt cho người đau lưng, thoát vị đĩa đệm!\n' +
      '✅ Áo đệm vải Gấm Viscose chần bông Microfiber thoáng mát 4 mùa, có cả bản Gập 2 tiện lợi & Nguyên Tấm.\n' +
      '🎁 Tặng ngay bộ ga gối cao cấp + Miễn phí xe tải Tuyến Hoa giao tận giường!\n' +
      '📞 Gọi/Zalo Anh Tuyến đặt hàng chính hãng: 0344.727.528!',
  },
  {
    id: 'nem-cao-su-thien-nhien-kim-cuong-happy-gold-dkchg01',
    code: 'DKC-HG-01',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Nệm Cao Su 100% Thiên Nhiên Kim Cương Happy Gold & Diamond Luxury (Hệ 5.000 Lỗ Thoáng Khí Kép – Nâng Đỡ 5 Vùng Cơ Thể, Bảo Hành 12 Năm)',
    shortTitle: 'Nệm Cao Su Thiên Nhiên Kim Cương Happy Gold',
    priceDisplay: '4.950.000đ / tấm',
    marketPriceRange: 'Giá thị trường: 6.840.000đ – 11.800.000đ / tấm',
    marketPriceNote: 'Dòng nệm cao su thiên nhiên "Quốc Dân" bán chạy số 1 của Nệm Kim Cương: Đúc nguyên khối từ 100% mủ cao su tự nhiên không pha tạp chất, thiết kế hơn 5.000 lỗ tròn nhỏ mặt trên và 500 lỗ vuông lớn mặt dưới đối lưu không khí mát rượi.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Nệm Cao Su Kim Cương Happy Gold Dày 5cm (Cỡ 1,6m × 2,0m & 1,8m × 2,0m)',
        marketPrice: '6.840.000đ – 7.500.000đ',
        storePrice: '4.950.000đ – 5.550.000đ',
        note: 'Tặng kèm 02 ruột gối cao su non cao cấp + Áo nệm gấm xốp',
      },
      {
        sizeOrOption: '2. Nệm Cao Su Kim Cương Happy Gold Dày 10cm Chuẩn Vàng (Cỡ 1,6m×2m & 1,8m×2m)',
        marketPrice: '10.530.000đ – 11.800.000đ',
        storePrice: '7.650.000đ – 8.550.000đ',
        note: 'Độ dày chuẩn nâng đỡ cột sống tối ưu, tặng 02 gối cao su + 01 bộ ga gối',
      },
      {
        sizeOrOption: '3. Nệm Cao Su Kim Cương Happy Gold Dày 15cm / Diamond Luxury 2 Mặt Lỗ (1m6 & 1m8)',
        marketPrice: '15.000.000đ – 18.200.000đ',
        storePrice: '10.950.000đ – 12.800.000đ',
        note: 'Bảo hành 12 năm chính hãng chống xẹp lún, đạt chứng chỉ LGA Đức & SGS Thụy Sĩ',
      },
    ],
    numericPrice: 4950000,
    unitLabel: '1 tấm 100% cao su thiên nhiên (Kèm quà tặng gối cao su & bảo hành 12 năm)',
    standardDimensions: 'Cỡ 1,6m × 2,0m, 1,8m × 2,0m & 2,0m × 2,2m (Độ dày: 5cm, 10cm, 15cm)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/nem_cao_su_kim_cuong_happy_gold_1.webp',
    highlightTag: '100% Cao Su Thiên Nhiên · Bảo Hành 12 Năm',
    summary:
      'Hình ảnh thực tế cấu tạo lõi Nệm Cao Su Thiên Nhiên Kim Cương Happy Gold: Phía trong lớp áo nệm vải gấm xốp kháng khuẩn khóa kéo sang trọng là phôi cao su trắng sữa 100% tự nhiên với hơn 5.000 lỗ thoáng khí tròn đều tăm tắp, khử sạch mùi cao su hắc và nâng đỡ êm ái suốt 20 năm.',
    visualAnnotations: [
      {
        label: 'Phôi nệm 100% Cao Su Thiên Nhiên nguyên khối đạt chuẩn xuất khẩu',
        detail:
          'Độ đàn hồi vượt trội giúp ôm sát đường cong sinh lý từ đầu, vai, lưng, hông đến chân mà không gây rung lắc khi người nằm cạnh xoay mình.',
      },
      {
        label: 'Hệ thống 5.000 lỗ thông hơi tròn mặt trên & 500 lỗ vuông mặt dưới',
        detail:
          'Tạo luồng khí đối lưu liên tục, giúp lưng người nằm luôn khô thoáng mát mẻ vào mùa hè và ấm áp vào mùa đông.',
      },
      {
        label: 'Áo nệm vải Gấm Xốp dệt hoa văn khóa kéo dễ tháo rời giặt giũ',
        detail:
          'Tích hợp lớp vải lót bảo vệ phôi cao su bên trong, đi kèm phiếu bảo hành chính hãng 12 năm của Tập đoàn Nệm Kim Cương.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'DKC-HG-01 (Nệm Cao Su Thiên Nhiên Kim Cương Happy Gold)' },
      { label: 'Giá tại Tuyến Hoa (Dày 5cm)', value: '4.950.000đ (1m6×2m) | 5.550.000đ (1m8×2m) – Thị trường: 6,84Tr – 7,5Tr' },
      { label: 'Giá tại Tuyến Hoa (Dày 10cm)', value: '7.650.000đ (1m6×2m) | 8.550.000đ (1m8×2m) – Thị trường: 10,53Tr – 11,8Tr' },
      { label: 'Chứng nhận quốc tế', value: 'LGA (Đức) về độ bền đàn hồi, SGS (Thụy Sĩ) kháng khuẩn & OEKO-TEX' },
      { label: 'Chế độ bảo hành', value: '12 Năm chính hãng Nệm Kim Cương – Đổi mới nếu xẹp lún' },
    ],
    articleParagraphs: [
      'Nệm Cao Su Thiên Nhiên Kim Cương Happy Gold là dòng sản phẩm chủ lực được nhiều gia đình tại Ứng Hòa lựa chọn khi muốn đầu tư một tấm nệm cao su 100% tự nhiên bền bỉ từ 15–20 năm với mức giá hợp lý nhất. Toàn bộ mủ cao su được xử lý khử mùi bằng dây chuyền công nghệ Đức, mang hương thơm dịu nhẹ tự nhiên và an toàn tuyệt đối cho cả trẻ sơ sinh.',
      'Khi đặt mua Nệm Cao Su Kim Cương Happy Gold tại Showroom Tuyến Hoa, quý khách được kiểm tra trực tiếp mặt cắt phôi cao su dập nổi logo Kim Cương chính hãng, hưởng mức giá sỉ rẻ hơn thị trường từ 2.000.000đ – 3.200.000đ/tấm cùng bộ quà tặng gối cao su non và ga gối cao cấp.'
    ],
    facebookPostCopy:
      '💎🌿 [KHUYẾN MÃI LỚN] NỆM CAO SU 100% THIÊN NHIÊN KIM CƯƠNG HAPPY GOLD – BẢO HÀNH CHÍNH HÃNG 12 NĂM, ĐỘ BỀN TRÊN 20 NĂM! ✨\n' +
      '💰 GIÁ THỊ TRƯỜNG: 6.840.000đ – 11.800.000đ / tấm\n' +
      '🔥 GIÁ SỈ TẠI TỔNG KHO TUYẾN HOA (TẶNG KÈM QUÀ LỚN):\n' +
      '   👉 Độ dày 5cm: Cỡ 1m6×2m chỉ 4.950.000đ | Cỡ 1m8×2m chỉ 5.550.000đ (Tặng 2 gối cao su non)\n' +
      '   👉 Độ dày 10cm: Cỡ 1m6×2m chỉ 7.650.000đ | Cỡ 1m8×2m chỉ 8.550.000đ (Tặng 2 gối cao su + 1 bộ ga gối)\n' +
      '   👉 Độ dày 15cm / Bản Diamond Luxury 2 mặt lỗ: Chỉ từ 10.950.000đ\n' +
      '--------------------------------------------\n' +
      '✅ Đúc nguyên khối từ 100% mủ cao su thiên nhiên, nâng đỡ 5 vùng cơ thể êm ái không tiếng động.\n' +
      '✅ Thiết kế >5.000 lỗ tròn nhỏ mặt trên & 500 lỗ vuông mặt dưới thoáng khí 4 mùa, không hầm bí lưng.\n' +
      '✅ Đạt chứng chỉ quốc tế SGS Thụy Sĩ & LGA Đức – Bảo hành chính hãng 12 năm!\n' +
      '🚛 Miễn phí xe tải Tuyến Hoa chở tận phòng ngủ – Kiểm tra hàng chính hãng mới thanh toán!\n' +
      '📞 Gọi/Zalo đặt hàng ngay: 0344.727.528!',
  },
  {
    id: 'dem-bong-ep-cao-cap-everon-artemis-ceramic-han-quoc-devat01',
    code: 'DEV-AT-01',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Đệm Bông Ép Cao Cấp Everon Artemis & Everon Ceramic Hàn Quốc (Bông Advansa Nhập Khẩu Đức Kháng Khuẩn, Phát Tia Hồng Ngoại Xa Tốt Cho Tuần Hoàn Máu)',
    shortTitle: 'Đệm Cao Cấp Everon Artemis & Ceramic Hàn Quốc',
    priceDisplay: '3.850.000đ / tấm',
    marketPriceRange: 'Giá niêm yết hãng: 5.190.000đ – 10.400.000đ / tấm',
    marketPriceNote: 'Bộ đôi dòng đệm danh tiếng nhất của thương hiệu Everon Hàn Quốc (gồm ảnh bộ Đệm Gập 2 Everon Artemis vỏ gấm vàng hoàng gia & chi tiết mặt chần bông Advansa Đức): Phù hợp tuyệt đối cho người lớn tuổi, phụ nữ mang thai và phòng cưới sang trọng.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Đệm Bông Ép Everon Padding / Ceramic Dày 9cm (Cỡ 1,6m × 2,0m & 1,8m × 2,0m)',
        marketPrice: '3.860.000đ – 5.590.000đ',
        storePrice: '2.950.000đ – 4.150.000đ',
        note: 'Sợi bông Ceramic phát tia hồng ngoại xa hỗ trợ tuần hoàn máu & giữ ấm mùa đông',
      },
      {
        sizeOrOption: '2. Đệm Bông Ép Everon Ceramic Dày 14cm – 15cm (Cỡ 1,6m × 2,0m & 1,8m × 2,0m)',
        marketPrice: '7.390.000đ – 8.290.000đ',
        storePrice: '5.450.000đ – 6.150.000đ',
        note: 'Độ phẳng chuẩn y khoa, không xẹp lún suốt 10 năm sử dụng',
      },
      {
        sizeOrOption: '3. Đệm Cao Cấp Everon Artemis Gập 2 Vỏ Gấm Hoàng Gia (Dày 15cm – 18cm · 1m6 & 1m8)',
        marketPrice: '7.750.000đ – 10.400.000đ',
        storePrice: '5.850.000đ – 7.800.000đ',
        note: 'Bông Advansa nhập khẩu Đức kháng khuẩn chống nấm mốc + Mặt chần gòn siêu êm',
      },
    ],
    numericPrice: 3850000,
    unitLabel: '1 tấm chính hãng Everon Hàn Quốc (Đầy đủ tem chống giả & bảo hành 5 năm)',
    standardDimensions: 'Cỡ 1,6m × 2,0m, 1,8m × 2,0m & 2,0m × 2,2m (Độ dày: 9cm, 15cm, 18cm)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/dem_everon_artemis_1.webp',
    secondaryImages: [
      '/assets/aistudio/dem_everon_artemis_2.webp',
    ],
    highlightTag: 'Chính Hãng Everon Hàn Quốc · Bông Advansa Đức',
    summary:
      'Đỉnh cao đệm bông ép thương hiệu Everon Hàn Quốc: Phiên bản cao cấp Artemis thiết kế gập 2 tấm sang trọng với lớp áo vải Gấm hoa văn Hoàng Gia màu vàng Champagne chần bông Advansa nhập khẩu từ Đức, kết hợp dòng Everon Ceramic phát tia hồng ngoại xa giúp lưu thông khí huyết và bảo vệ cột sống.',
    visualAnnotations: [
      {
        label: 'Lớp bông Advansa nhập khẩu CHLB Đức (4 lỗ thông khí siêu mịn)',
        detail:
          'Ngăn chặn sự xâm nhập của vi khuẩn, nấm mốc và bụi mịn, đạt chứng nhận tiêu chuẩn châu Âu, giữ bề mặt đệm luôn êm ái và thông thoáng.',
      },
      {
        label: 'Công nghệ sợi Ceramic phát tia hồng ngoại xa tốt cho sức khỏe',
        detail:
          'Tăng cường tuần hoàn máu và giữ nhiệt ổn định khi ngủ, đặc biệt hữu ích cho ông bà lớn tuổi hay bị đau nhức xương khớp mùa lạnh.',
      },
      {
        label: 'Thiết kế Gập 2 (Artemis) & Gập 3 (Ceramic) bọc vải Gấm الجاكار chính hãng',
        detail:
          'Đường viền may bo золотой tỉ mỉ, khóa kéo đồng dập nổi logo Everon và tem chống hàng giả điện tử chính hãng.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'DEV-AT-01 (Đệm Bông Ép Cao Cấp Everon Artemis & Everon Ceramic)' },
      { label: 'Giá Everon Ceramic (9cm)', value: '3.850.000đ (1m6×2m) | 4.150.000đ (1m8×2m) – Giá hãng: 5,19Tr – 5,59Tr' },
      { label: 'Giá Everon Artemis (15–18cm)', value: '5.850.000đ – 7.800.000đ (Giá hãng: 7.750.000đ – 10.400.000đ)' },
      { label: 'Nguyên liệu cốt lõi', value: 'Bông Advansa nhập khẩu Đức + Sợi Ceramic hồng ngoại Hàn Quốc' },
      { label: 'Bảo hành chính hãng', value: '5 Năm toàn quốc bởi Everon Việt Nam & Showroom Tuyến Hoa' },
    ],
    articleParagraphs: [
      'Trong phân khúc đệm bông ép cao cấp tại Việt Nam, Everon Artemis và Everon Ceramic luôn giữ vị trí dẫn đầu nhờ độ bền vượt thời gian và tính năng chăm sóc sức khỏe khác biệt. Nếu Everon Ceramic nổi tiếng với sợi gốm phát tia hồng ngoại xa giúp kích thích tuần hoàn máu, thì Everon Artemis lại chinh phục các gia đình trẻ và phòng cưới nhờ thiết kế gập 2 tấm dày 15cm–18cm chần bông Advansa nhập khẩu từ Đức.',
      'Showroom Tuyến Hoa cam kết cung cấp 100% sản phẩm Everon chính hãng nguyên tem mác nhà máy với mức chiết khấu sâu từ 20% – 25% so với giá niêm yết toàn quốc, hỗ trợ chở tận nhà và đặt lên khung giường hoàn toàn miễn phí.'
    ],
    facebookPostCopy:
      '👑🇰🇷 [ĐỆM EVERON HÀN QUỐC CHÍNH HÃNG] BỘ ĐÔI EVERON ARTEMIS BÔNG ĐỨC & EVERON CERAMIC HỒNG NGOẠI CHĂM SÓC CỘT SỐNG! ✨\n' +
      '💰 GIÁ NIÊM YẾT HÃNG: 5.190.000đ – 10.400.000đ / tấm\n' +
      '🔥 GIÁ ƯU ĐÃI ĐẶC BIỆT TẠI SHOWROOM TUYẾN HOA:\n' +
      '   👉 Đệm Everon Padding / Ceramic Dày 9cm (1m6 & 1m8): Chỉ từ 2.950.000đ – 4.150.000đ\n' +
      '   👉 Đệm Everon Ceramic Dày 14cm–15cm (1m6 & 1m8): Chỉ từ 5.450.000đ – 6.150.000đ\n' +
      '   👉 Đệm Hoàng Gia Everon Artemis Gập 2 Dày 15cm–18cm: Chỉ từ 5.850.000đ – 7.800.000đ\n' +
      '--------------------------------------------\n' +
      '✅ Sử dụng sợi bông Advansa nhập khẩu từ Đức kháng khuẩn, chống bụi mịn và nấm mốc tuyệt đối.\n' +
      '✅ Sợi Ceramic phát tia hồng ngoại xa giúp lưu thông máu, giảm đau lưng cho người lớn tuổi.\n' +
      '✅ Vỏ gấm Hoàng Gia chần bông sang trọng, độ phẳng chuẩn y khoa, bảo hành chính hãng 5 năm!\n' +
      '📞 Gọi/Zalo Anh Tuyến tư vấn & giao tận nhà miễn phí: 0344.727.528!',
  },
  {
    id: 'nem-cao-su-thien-nhien-lien-a-la-dome-cool-grey-dlald01',
    code: 'DLA-LD-01',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Nệm Cao Su Thiên Nhiên Liên Á L\'A Dome Cool & L\'A Dome Grey (Cấu Trúc Mái Vòm Độc Quyền, Vải CoolAdapt Làm Mát & Than Hoạt Tính Khử Khuẩn – Bảo Hành 12 Năm)',
    shortTitle: 'Nệm Cao Su Liên Á L\'A Dome Mái Vòm Thoáng Khí',
    priceDisplay: '8.950.000đ / tấm',
    marketPriceRange: 'Giá niêm yết hãng: 12.690.000đ – 17.500.000đ / tấm',
    marketPriceNote: 'Tuyệt phẩm nệm cao su 100% thiên nhiên thế hệ mới của Liên Á (tải trực tiếp bộ ảnh L\'A Dome Premium/Cool & mặt cắt cấu trúc mái vòm tròn): Chịu lực gấp đôi nệm cao su truyền thống, tích hợp công nghệ làm mát CoolAdapt và than hoạt tính C.Fusion Latex.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Nệm Cao Su Thiên Nhiên Liên Á Classic (Dày 10cm · Cỡ 1,6m × 2,0m & 1,8m × 2,0m)',
        marketPrice: '12.690.000đ – 15.690.000đ',
        storePrice: '8.950.000đ – 10.950.000đ',
        note: '100% cao su thiên nhiên thuần khiết, bảo hành chính hãng 10 năm',
      },
      {
        sizeOrOption: '2. Nệm Cao Su Liên Á L\'A Dome Blue / Cool Cấu Trúc Mái Vòm (Dày 10cm · 1m6 & 1m8)',
        marketPrice: '14.500.000đ – 16.290.000đ',
        storePrice: '10.450.000đ – 11.850.000đ',
        note: 'Áo nệm vải MicroModal / CoolAdapt tản nhiệt mát lạnh, tháo giặt cực dễ',
      },
      {
        sizeOrOption: '3. Nệm Cao Su Liên Á L\'A Dome Grey Than Hoạt Tính Khử Khuẩn (Dày 10cm · 1m6 & 1m8)',
        marketPrice: '16.500.000đ – 19.190.000đ',
        storePrice: '11.950.000đ – 13.850.000đ',
        note: 'Công nghệ C.Fusion Latex dẫn truyền than hoạt tính khử mùi & kháng khuẩn 99%',
      },
    ],
    numericPrice: 8950000,
    unitLabel: '1 tấm cao su Liên Á chính hãng (Bảo hành 12 năm & tặng bộ gối cao su)',
    standardDimensions: 'Cỡ 1,6m × 2,0m & 1,8m × 2,0m (Độ dày: 10cm, 15cm)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/nem_cao_su_lien_a_ladome_1.webp',
    secondaryImages: [
      '/assets/aistudio/nem_cao_su_lien_a_ladome_2.webp',
    ],
    highlightTag: 'Liên Á L\'A Dome · Cấu Trúc Mái Vòm 12 Năm BH',
    summary:
      'Lấy cảm hứng từ kiến trúc mái vòm (Dome) vững chãi, Nệm Cao Su Liên Á L\'A Dome sở hữu các chân trụ tròn rỗng mặt dưới cùng rãnh thoát nhiệt thông minh, giúp hấp thụ chuyển động mượt mà, nâng đỡ tối ưu và thoáng khí gấp 2 lần nệm lỗ vuông thông thường.',
    visualAnnotations: [
      {
        label: 'Thiết kế cấu trúc Mái Vòm (Dome) độc quyền chịu lực siêu bền',
        detail:
          'Các lỗ thông hơi dạng vòm tròn giúp phân tán trọng lực đồng đều theo mọi hướng, tăng tuổi thọ phôi cao su lên trên 25 năm (Bảo hành chính hãng 12 năm).',
      },
      {
        label: 'Công nghệ làm mát CoolAdapt & Vải sợi tự nhiên MicroModal',
        detail:
          'Thúc đẩy sự bay hơi độ ẩm và mồ hôi nhanh chóng, giữ mặt nệm luôn mát mịn tự nhiên ngay cả trong những đêm hè oi bức.',
      },
      {
        label: 'Tùy chọn phiên bản L\'A Dome Grey dẫn truyền Than Hoạt Tính',
        detail:
          'Khử sạch mùi hôi, ngăn ngừa nấm mốc và kháng khuẩn chủ động trong suốt vòng đời sử dụng sản phẩm.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'DLA-LD-01 (Nệm Cao Su Thiên Nhiên Liên Á L\'A Dome & Classic)' },
      { label: 'Giá Liên Á Classic (10cm)', value: '8.950.000đ (1m6×2m) | 10.950.000đ (1m8×2m) – Giá hãng: 12,69Tr – 15,69Tr' },
      { label: 'Giá Liên Á L\'A Dome (10cm)', value: '10.450.000đ – 13.850.000đ (Giá hãng: 14,50Tr – 19,19Tr)' },
      { label: 'Cấu trúc lõi nệm', value: '100% Cao su thiên nhiên cấu trúc Mái Vòm (Dome) & Than hoạt tính' },
      { label: 'Thời gian bảo hành', value: '12 Năm chính hãng Liên Á trên toàn quốc' },
    ],
    articleParagraphs: [
      'Nệm Cao Su Liên Á L\'A Dome là dòng sản phẩm cao cấp xuất khẩu sang hơn 45 quốc gia nhờ thiết kế cấu trúc Mái Vòm (Dome) đột phá. Thay vì các lỗ vuông truyền thống, hệ thống vòm tròn dưới đáy nệm hoạt động như hàng trăm chiếc lò xo cao su tự nhiên độc lập, vừa nâng đỡ êm ái từng đốt sống lưng, vừa đẩy luồng khí nóng thoát ra ngoài tức thì.',
      'Tại Showroom Tuyến Hoa, khách hàng đặt mua các dòng nệm Liên Á Classic, L\'A Dome Cool và L\'A Dome Grey được chiết khấu trực tiếp từ 25% – 30% so với giá niêm yết hãng, tặng kèm gối cao su Liên Á và miễn phí vận chuyển tận nhà.'
    ],
    facebookPostCopy:
      '🌿🏛️ [SIÊU PHẨM NỆM LIÊN Á] NỆM CAO SU THIÊN NHIÊN LIÊN Á L\'A DOME CẤU TRÚC MÁI VÒM & COOLADAPT LÀM MÁT – BẢO HÀNH 12 NĂM! ✨\n' +
      '💰 GIÁ NIÊM YẾT HÃNG: 12.690.000đ – 19.190.000đ / tấm\n' +
      '🔥 GIÁ KHUYẾN MÃI TẠI TỔNG KHO TUYẾN HOA (TIẾT KIỆM TỚI 5 TRIỆU/TẤM):\n' +
      '   👉 Nệm Cao Su Liên Á Classic 10cm (1m6 & 1m8): Chỉ 8.950.000đ – 10.950.000đ\n' +
      '   👉 Nệm Cao Su Liên Á L\'A Dome Cool Mái Vòm 10cm: Chỉ 10.450.000đ – 11.850.000đ\n' +
      '   👉 Nệm Cao Su Liên Á L\'A Dome Grey Than Hoạt Tính 10cm: Chỉ 11.950.000đ – 13.850.000đ\n' +
      '--------------------------------------------\n' +
      '✅ Cấu trúc Mái Vòm (Dome) độc quyền chịu lực gấp đôi và thoáng khí vượt trội.\n' +
      '✅ Áo nệm vải MicroModal kết hợp công nghệ CoolAdapt mát lạnh tự nhiên, có khóa kéo tháo giặt dễ dàng.\n' +
      '✅ Cam kết 100% chính hãng Liên Á, bảo hành 12 năm, tặng kèm bộ gối cao su cao cấp!\n' +
      '📞 Gọi/Zalo Anh Tuyến tư vấn & giao tận giường: 0344.727.528!',
  },
  {
    id: 'dem-chong-khuan-hanvico-nano-silver-eros-dhvnn01',
    code: 'DHV-NN-01',
    category: 'man-khung-1tr',
    categoryName: 'Đệm · Chiếu · Màn Khung',
    title: 'Đệm Chống Khuẩn Hanvico Nano Silver & Nano Eros Cao Cấp (Công Nghệ Bông Vô Trùng Fresh Ever Silver Diệt 99% Vi Khuẩn – Ấm Áp Như Lòng Mẹ)',
    shortTitle: 'Đệm Chống Khuẩn Hanvico Nano Silver & Eros',
    priceDisplay: '2.850.000đ / tấm',
    marketPriceRange: 'Giá niêm yết hãng: 3.950.000đ – 7.500.000đ / tấm',
    marketPriceNote: 'Dòng đệm bông ép kháng khuẩn nổi tiếng với thông điệp "Hanvico – Ấm Áp Như Lòng Mẹ" (gồm 02 mẫu mới nhất: Hanvico Nano Kháng Khuẩn Gập 3 & Hanvico Nano Eros tích hợp lớp Topper êm ái): Chống nấm mốc tuyệt đối trong thời tiết nồm ẩm miền Bắc.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Đệm Bông Ép Hanvico Gấm Chống Khuẩn / Nano Dày 9cm (Cỡ 1,6m×2m & 1,8m×2m)',
        marketPrice: '3.950.000đ – 4.650.000đ',
        storePrice: '2.850.000đ – 3.350.000đ',
        note: 'Lõi bông Nano phân tử bạc diệt 99% vi trùng, thiết kế gấp 3 gọn nhẹ',
      },
      {
        sizeOrOption: '2. Đệm Bông Ép Hanvico Nano Kháng Khuẩn Dày 14cm – 15cm (Cỡ 1,6m×2m & 1,8m×2m)',
        marketPrice: '5.500.000đ – 6.400.000đ',
        storePrice: '3.950.000đ – 4.550.000đ',
        note: 'Vỏ gấm CPS chống cháy lan, chống thấm bụi và giữ phẳng cột sống',
      },
      {
        sizeOrOption: '3. Đệm Cao Cấp Hanvico Nano Eros / U.Eros Tích Hợp Topper Êm Ái (1m6 & 1m8)',
        marketPrice: '6.800.000đ – 8.200.000đ',
        storePrice: '4.850.000đ – 5.850.000đ',
        note: 'Kết hợp lõi bông Nano cứng vững và lớp Foam Topper vải Tencel mát mịn',
      },
    ],
    numericPrice: 2850000,
    unitLabel: '1 tấm chính hãng Hanvico (Bảo hành 5 năm & miễn phí vận chuyển)',
    standardDimensions: 'Cỡ 1,6m × 2,0m, 1,8m × 2,0m & 2,0m × 2,2m (Độ dày: 9cm, 14cm, 18cm)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/dem_hanvico_nano_khang_khuan_1.webp',
    secondaryImages: [
      '/assets/aistudio/dem_hanvico_nano_eros_2.webp',
    ],
    highlightTag: 'Hanvico Nano Bạc · Diệt 99% Vi Khuẩn Mùa Nồm',
    summary:
      'Ứng dụng công nghệ trải bông đứng kết hợp sợi kháng khuẩn Nano Bạc (Fresh Ever Silver) độc quyền Hàn Quốc, Đệm Hanvico Nano tiêu diệt tới 99% vi khuẩn và nấm mốc gây mùi mùa nồm ẩm, bảo vệ hệ hô hấp cho trẻ nhỏ và người lớn tuổi.',
    visualAnnotations: [
      {
        label: 'Lõi bông Nano Bạc (Fresh Ever Silver) kháng khuẩn & khử mùi 99%',
        detail:
          'Các hạt Nano bạc bao phủ quanh sợi bông Polyester nguyên sinh giúp ngăn chặn vi trùng, nấm mốc phát triển ngay cả trong mùa mưa phùn nồm ẩm miền Bắc.',
      },
      {
        label: 'Công nghệ ép nhiệt đứng tạo độ đàn hồi vững chãi, không võng lún',
        detail:
          'Giúp nâng đỡ xương sống thẳng tự nhiên, cực kỳ thích hợp cho trẻ em đang tuổi phát triển chiều cao và người bị đau dây thần kinh tọa.',
      },
      {
        label: 'Phiên bản nâng cấp Hanvico Nano Eros (Xem ảnh số 2) bọc vải Tencel chần bông',
        detail:
          'Bề mặt chần múi sang trọng với họa tiết thêu tinh tế, mang lại độ êm ái vượt trội mà vẫn giữ cốt đệm phẳng phiu.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'DHV-NN-01 (Đệm Chống Khuẩn Hanvico Nano Silver & Nano Eros)' },
      { label: 'Giá Hanvico Nano (9cm)', value: '2.850.000đ (1m6×2m) | 3.350.000đ (1m8×2m) – Giá hãng: 3,95Tr – 4,65Tr' },
      { label: 'Giá Hanvico Eros Cao Cấp', value: '4.850.000đ – 5.850.000đ (Giá hãng: 6.800.000đ – 8.200.000đ)' },
      { label: 'Công nghệ độc quyền', value: 'Bông chống khuẩn Nano Bạc Fresh Ever Silver + Vỏ Gấm / Tencel CPS' },
      { label: 'Bảo hành chính hãng', value: '5 Năm toàn quốc – Tem chống hàng giả Hanvico' },
    ],
    articleParagraphs: [
      'Với khí hậu miền Bắc thường xuyên có mùa nồm ẩm kéo dài, các loại đệm thông thường rất dễ bị tích tụ hơi ẩm và phát sinh nấm mốc. Đệm chống khuẩn Hanvico Nano Silver và Hanvico Nano Eros chính là lời giải hoàn hảo nhờ lõi bông tích hợp phân tử Nano bạc kháng khuẩn 99%, kết hợp lớp vỏ gấm CPS chống thấm bụi và chống cháy lan.',
      'Tại Showroom Tuyến Hoa (Chợ Cháy, Ứng Hòa), trọn bộ các dòng đệm Hanvico chính hãng đang được trợ giá ưu đãi chỉ từ 2.850.000đ/tấm, giao hàng miễn phí tận phòng ngủ ngay trong ngày.'
    ],
    facebookPostCopy:
      '🛡️🛌 [HANVICO – ẤM ÁP NHƯ LÒNG MẸ] ĐỆM CHỐNG KHUẨN HANVICO NANO SILVER & NANO EROS – DIỆT 99% VI KHUẨN, CHỐNG NẤM MỐC MÙA NỒM! ✨\n' +
      '💰 GIÁ NIÊM YẾT HÃNG: 3.950.000đ – 8.200.000đ / tấm\n' +
      '🔥 GIÁ ƯU ĐÃI TẠI SHOWROOM TUYẾN HOA (CHIẾT KHẤU TỚI 30%):\n' +
      '   👉 Đệm Hanvico Gấm / Nano Chống Khuẩn Dày 9cm (1m6 & 1m8): Chỉ 2.850.000đ – 3.350.000đ\n' +
      '   👉 Đệm Hanvico Nano Chống Khuẩn Dày 14cm–15cm (1m6 & 1m8): Chỉ 3.950.000đ – 4.550.000đ\n' +
      '   👉 Đệm Cao Cấp Hanvico Nano Eros Tích Hợp Topper Êm Ái: Chỉ 4.850.000đ – 5.850.000đ\n' +
      '--------------------------------------------\n' +
      '✅ Công nghệ bông vô trùng Nano Bạc (Fresh Ever Silver) tiêu diệt 99% vi trùng, bảo vệ đường hô hấp cho bé.\n' +
      '✅ Ép nhiệt đứng giữ phẳng cột sống, không xẹp lún, vỏ gấm CPS chống bám bụi sang trọng.\n' +
      '✅ Bảo hành chính hãng 5 năm – Miễn phí xe tải Tuyến Hoa chở tận nhà!\n' +
      '📞 Gọi/Zalo đặt hàng ngay: 0344.727.528 (Tuyến Hoa)!',
  },

  // ===========================================================================
  // 00A. BỘ 04 BÀI ĐĂNG MỚI TỪ LÔ 24 ẢNH VỪA TẢI LÊN (ĐÃ LỌC BỎ 20 FILE "- COPY" TRÙNG LẶP)
  // ===========================================================================
  {
    id: 'rem-cau-vong-ngoc-tuyen-han-quoc-cua-so-inox-rcv01',
    code: 'RCV-NT-01',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom & Video',
    title: 'Rèm Cầu Vồng Ngọc Tuyến Hàn Quốc (Combi Blinds) Lắp Lọt Lòng Cửa Sổ Khung Inox An Toàn – Cản Sáng 95%',
    shortTitle: 'Rèm Cầu Vồng Ngọc Tuyến Hàn Quốc (520.000đ/m²)',
    priceDisplay: '520.000đ / m²',
    marketPriceRange: 'Giá thị trường: 650.000đ – 780.000đ / m²',
    marketPriceNote: 'Đã lọc bỏ 07 bản sao "- Copy" trùng lặp từ 08 ảnh tải lên: Giữ lại hình ảnh chuẩn sắc nét bộ Rèm Cầu Vồng Ngọc Tuyến màu nâu cafe lắp lọt lòng khung cửa sổ chấn song Inox an toàn, hộp máng nhôm sơn tĩnh điện đồng màu.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Rèm Cầu Vồng Hàn Quốc Ngọc Tuyến Dòng Tiêu Chuẩn (Cản sáng 85%–90%)',
        marketPrice: '650.000đ / m²',
        storePrice: '520.000đ / m²',
        note: 'Bao gồm hộp máng nhôm hợp kim & công thợ lắp đặt tận nơi',
      },
      {
        sizeOrOption: '2. Rèm Cầu Vồng Hàn Quốc Modero Cao Cấp (Cản sáng 95% – Màu Nâu Cafe / Ghi Đậm)',
        marketPrice: '720.000đ / m²',
        storePrice: '580.000đ / m²',
        note: 'Vải Polyester Hàn Quốc dệt 2 lớp đan xen chống bám bụi',
      },
      {
        sizeOrOption: '3. Rèm Cầu Vồng Blackout Cản Sáng Tuyệt Đối 100% (Phòng ngủ hướng Tây)',
        marketPrice: '850.000đ / m²',
        storePrice: '650.000đ / m²',
        note: 'Cản nhiệt điều hòa, bảo hành phụ kiện 3 năm tận nhà',
      },
    ],
    numericPrice: 520000,
    unitLabel: '1 m² hoàn thiện cả hộp máng nhôm & công lắp đặt',
    standardDimensions: 'May đo lọt lòng khuôn cửa sổ khung nhôm kính & chấn song Inox',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/1792619301615_1293093313519991016_1293093313519991016_001b83f41e2f124f06dffb5c9042fba8_3768728a.webp',
    highlightTag: 'Rèm Cầu Vồng Ngọc Tuyến · Đã Lọc 7 Bản Trùng',
    summary:
      'Hình ảnh thực tế bộ Rèm Cầu Vồng Ngọc Tuyến màu nâu cafe ấm áp được Anh Tuyến trực tiếp lắp lọt lòng trong khuôn cửa sổ có khung chấn song Inox bảo vệ. Thiết kế 2 lớp vải – lưới đan xen giúp điều chỉnh ánh sáng linh hoạt từ 0% đến 100% chỉ bằng thao tác kéo dây nhẹ nhàng.',
    visualAnnotations: [
      {
        label: 'Lắp gọn lọt lòng khuôn cửa sổ có chấn song Inox',
        detail:
          'Hộp máng rèm nằm gọn phía trên khung cửa nhôm kính và nan Inox bảo vệ, không chiếm diện tích mặt tường và không vướng víu khi mở cửa đón gió.',
      },
      {
        label: 'Cấu tạo 2 lớp Combi Hàn Quốc (Dải vải cản nắng + Dải voan lưới)',
        detail:
          'Kéo so le để lấy ánh sáng dịu nhẹ ban ngày hoặc kéo khít để cản nắng 95% và đảm bảo sự riêng tư tuyệt đối vào buổi tối.',
      },
      {
        label: 'Hộp kỹ thuật nhôm sơn tĩnh điện màu Champagne đồng bộ',
        detail:
          'Hệ đầu kéo trợ lực bi sứ chạy êm ru, dây dù cường lực bền bỉ trên 10 năm sử dụng.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'RCV-NT-01 (Rèm Cầu Vồng Ngọc Tuyến Hàn Quốc)' },
      { label: 'Đơn giá tại xưởng', value: '520.000đ / m² cả lắp đặt (Giá thị trường: 650.000đ – 780.000đ/m²)' },
      { label: 'Chất liệu vải', value: '100% Polyester Hàn Quốc dệt 2 lớp kháng khuẩn, không bám bụi' },
      { label: 'Phụ kiện đi kèm', value: 'Hộp máng nhôm tĩnh điện, thanh đáy nhôm tròn, dây kéo trợ lực' },
      { label: 'Bảo hành kỹ thuật', value: '3 Năm tận nhà bởi Xưởng Rèm Ngọc Tuyến – Tuyến Hoa (0344.727.528)' },
    ],
    articleParagraphs: [
      'Trong lô 24 ảnh khách hàng vừa gửi lên, bức ảnh "Rèm cầu vồng Ngọc Tuyến" có 08 bản sao trùng lặp (- Copy). Hệ thống đã tự động lọc bỏ 07 bản trùng và giữ lại hình ảnh thực tế sắc nét nhất của bộ Rèm Cầu Vồng Hàn Quốc màu nâu cafe lắp tại cửa sổ gia đình.',
      'Ưu điểm vượt trội của Rèm Cầu Vồng Ngọc Tuyến (Mã RCV-NT-01) là khả năng lắp lọt lòng gọn gàng ngay phía trên khung chấn song Inox cửa sổ, vừa giữ trọn nét hiện đại, thoáng sáng cho căn phòng, vừa chống nắng nóng và tia UV hiệu quả với đơn giá trọn gói chỉ 520.000đ/m².'
    ],
    facebookPostCopy:
      '🌈 [RÈM CẦU VỒNG NGỌC TUYẾN] SANG TRỌNG – GỌN GÀNG – ĐIỀU CHỈNH ÁNH SÁNG THÔNG MINH!\n' +
      '💰 GIÁ THỊ TRƯỜNG: 650.000đ – 780.000đ / m²\n' +
      '🔥 GIÁ TẠI XƯỞNG NGỌC TUYẾN – TUYẾN HOA: CHỈ 520.000Đ / M² (BAO ĐO ĐẠC & LẮP ĐẶT TẬN NHÀ)!\n' +
      '--------------------------------------------\n' +
      '✅ Thiết kế 2 lớp vải – lưới Hàn Quốc đan xen: Kéo nhẹ lấy sáng dịu mắt hoặc đóng kín cản nắng 95%–100%.\n' +
      '✅ Lắp gọn lọt lòng khuôn cửa sổ có chấn song Inox, cực kỳ thẩm mỹ và tiết kiệm diện tích.\n' +
      '✅ Hộp máng nhôm sơn tĩnh điện đồng màu, vải Polyester chống bám bụi, độ bền trên 10 năm.\n' +
      '📞 Gọi/Zalo Anh Tuyến mang mẫu tư vấn tận nhà miễn phí: 0344.727.528!',
  },
  {
    id: 'anh-tuyen-nghiem-thu-rem-cau-vong-thong-tang-rem-vai-rcv02',
    code: 'RCV-TH-02',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom & Video',
    title: 'Anh Tuyến Trực Tiếp Nghiệm Thu Hệ Rèm Cầu Vồng Ghi Đậm Cửa Sổ Phòng Học, Cầu Thang Thông Tầng & Rèm Vải Cửa Ban Công',
    shortTitle: 'Nghiệm Thu Rèm Cầu Vồng Ghi Đậm & Rèm Vải Thông Tầng',
    priceDisplay: '520.000đ / m²',
    marketPriceRange: 'Giá thị trường: Rèm cầu vồng 650k/m² | Rèm vải 750k/m ngang',
    marketPriceNote: 'Đã lọc bỏ 11 bản sao "- Copy" trùng lặp (từ 11 file ảnh Anh Tuyến tại cầu thang & 2 file ảnh rèm cầu vồng ghi đậm phòng học): Quy hoạch thành bộ sưu tập nghiệm thu thực tế sắc nét, rõ ràng.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Rèm Cầu Vồng Hàn Quốc Màu Ghi Đậm / Ghi Xám (Cửa sổ phòng học & cầu thang)',
        marketPrice: '650.000đ / m²',
        storePrice: '520.000đ / m²',
        note: 'Lắp gọn trong ô thoáng cầu thang & cửa sổ bàn học',
      },
      {
        sizeOrOption: '2. Rèm Vải Gấm Ghi Sáng Cản Nắng Cửa Mở Ra Ban Công (1 Lớp)',
        marketPrice: '750.000đ / m ngang',
        storePrice: '600.000đ / m ngang',
        note: 'Trọn gói thanh suốt trắng sứ, đầu vua & công lắp',
      },
      {
        sizeOrOption: '3. Combo Đồng Bộ Cả Nhà (Rèm Vải 2 Lớp Phòng Khách + Rèm Cầu Vồng Các Tầng)',
        marketPrice: '850.000đ / m ngang',
        storePrice: 'Ưu đãi giảm thêm 5%',
        note: 'Anh Tuyến trực tiếp đo đạc và bảo hành 3 năm',
      },
    ],
    numericPrice: 520000,
    unitLabel: '1 m² rèm cầu vồng | 600.000đ / m ngang rèm vải hoàn thiện',
    standardDimensions: 'May đo chuẩn theo ô cửa sổ phòng học, ô thoáng cầu thang & cửa ban công',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/20261017_162136_c08f9065.webp',
    secondaryImages: [
      '/assets/aistudio/1792619301743_1293093313519991016_1293093313519991016_c3b884b0135e24592fd618ad629e07fd_9004b446.webp',
    ],
    highlightTag: 'Anh Tuyến Trực Tiếp Lắp Đặt · Đã Lọc 11 Bản Trùng',
    summary:
      'Hình ảnh thực tế Anh Tuyến nở nụ cười rạng rỡ sau khi hoàn tất lắp đặt hệ thống Rèm Cầu Vồng Hàn Quốc màu ghi xám đậm cho các ô cửa sổ lấy sáng cầu thang, cửa sổ phòng học (nội thất tủ hồng pastel phối ghi hiện đại) và bộ Rèm Vải 2 Lớp mở ra ban công tầng 2.',
    visualAnnotations: [
      {
        label: 'Chủ tiệm Anh Tuyến trực tiếp thi công và kiểm tra từng bộ rèm',
        detail:
          'Không qua trung gian: Anh Tuyến trực tiếp đo đạc, khoan lắp và căn chỉnh độ phẳng của từng dải rèm cầu vồng trước khi bàn giao cho gia chủ.',
      },
      {
        label: 'Rèm cầu vồng màu ghi đậm lắp lọt lòng ô thoáng cầu thang & phòng học',
        detail:
          'Màu ghi xám hiện đại cực kỳ ăn nhập với sơn tường trắng và hệ tủ quần áo – bàn học phối màu hồng pastel – ghi xám của các bé.',
      },
      {
        label: 'Phối hợp đồng điệu giữa Rèm Cầu Vồng cửa sổ & Rèm Vải cửa ban công',
        detail:
          'Cửa đi ban công dùng rèm vải kéo ngang mềm mại (600.000đ/m), trong khi các ô cửa sổ dọc hành lang và bàn học dùng rèm cầu vồng cuốn gọn (520.000đ/m²).',
      },
    ],
    specs: [
      { label: 'Mã công trình', value: 'RCV-TH-02 (Hệ Rèm Cầu Vồng Ghi Đậm & Rèm Vải Ban Công Nhà Phố)' },
      { label: 'Đơn giá rèm cầu vồng', value: '520.000đ / m² hoàn thiện (Giá thị trường: 650.000đ/m²)' },
      { label: 'Đơn giá rèm vải ban công', value: '600.000đ / m ngang (1 lớp) | 850.000đ / m ngang (2 lớp)' },
      { label: 'Không gian lắp đặt', value: 'Ô thoáng cầu thang, cửa sổ bàn học tủ hồng – ghi, sảnh tầng 2' },
      { label: 'Người phụ trách', value: 'Anh Tuyến – Cửa hàng Tuyến Hoa (Hotline/Zalo: 0344.727.528)' },
    ],
    articleParagraphs: [
      'Từ 11 bản ảnh trùng lặp chụp Anh Tuyến tại sảnh cầu thang tầng 2 và 02 bản ảnh chụp ô cửa sổ phòng học nội thất hồng – ghi vừa tải lên, hệ thống đã lọc sạch các bản "- Copy" để đăng tải bài viết tổng hợp rõ ràng nhất.',
      'Giải pháp kết hợp Rèm Cầu Vồng Hàn Quốc màu ghi xám (520.000đ/m²) tại các ô cửa sổ đứng, ô thoáng cầu thang, cửa sổ bàn học cùng Rèm Vải Gấm cùng tông màu ghi sáng (600.000đ/m ngang) tại cửa ban công giúp không gian nhà phố 2–3 tầng vừa thông thoáng, hiện đại, vừa cản nắng tuyệt đối.'
    ],
    facebookPostCopy:
      '👷‍♂️✨ ANH TUYẾN TRỰC TIẾP BÀN GIAO HỆ RÈM CẦU VỒNG HÀN QUỐC & RÈM VẢI NHÀ PHỐ HIỆN ĐẠI! ✨\n' +
      '--------------------------------------------\n' +
      '✅ Ô cửa sổ cầu thang & cửa sổ bàn học của bé (tủ hồng phối ghi): Lắp Rèm Cầu Vồng Hàn Quốc màu ghi đậm gọn gàng, lấy sáng linh hoạt, không vướng bàn học – Giá chỉ 520.000đ / m²!\n' +
      '✅ Cửa chính mở ra ban công: Lắp Rèm Vải Gấm màu ghi sáng đồng bộ, sóng rèm suôn thẳng cản nắng 100% – Giá chỉ 600.000đ / m ngang!\n' +
      '✅ Anh Tuyến trực tiếp mang mẫu tư vấn tận nhà, đo đạc chuẩn từng milimet và bảo hành 3 năm chu đáo.\n' +
      '📞 Gọi/Zalo đặt lịch đo lắp ngay trong ngày: 0344.727.528 (Tuyến Hoa)!',
  },
  {
    id: 'cong-trinh-rem-vai-2-lop-phong-khach-xe-tai-tuyen-hoa-rv03',
    code: 'RV-TH-03',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom & Video',
    title: 'Hoàn Thiện Phòng Khách Nhà Phố Ứng Hòa: Rèm Vải 2 Lớp Gấm Ghi Xám + Voan Trắng & Xe Tải Tuyến Hoa Giao Lắp Tận Sân',
    shortTitle: 'Rèm Vải 2 Lớp Phòng Khách & Xe Tải Giao Tận Nhà',
    priceDisplay: '600.000đ / m ngang',
    marketPriceRange: 'Giá thị trường: 750.000đ – 1.150.000đ / m ngang',
    marketPriceNote: 'Trọn gói công trình thực tế tại Ứng Hòa: Xe tải chuyên dụng của Tuyến Hoa chở toàn bộ rèm cửa, thanh ray và phụ kiện vào tận sân nhà khách hàng và lắp đặt hoàn thiện trong ngày.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Rèm Vải Gấm Ghi Xám Cản Nắng 100% (Hệ 1 Lớp Tiêu Chuẩn)',
        marketPrice: '750.000đ / m ngang',
        storePrice: '600.000đ / m ngang',
        note: 'Đã bao gồm thanh suốt hợp kim, đai vén & công lắp',
      },
      {
        sizeOrOption: '2. Hệ Rèm Vải 2 Lớp Cao Cấp (Lớp Gấm Ghi Xám + Lớp Voan Trắng Lụa)',
        marketPrice: '1.150.000đ / m ngang',
        storePrice: '850.000đ / m ngang',
        note: 'Độ nhún sóng tiêu chuẩn 2,5m vải / 1m ngang cửa',
      },
      {
        sizeOrOption: '3. Rèm Cầu Vồng Cửa Sổ Phụ Cạnh Cầu Thang (Đồng màu ghi xám)',
        marketPrice: '650.000đ / m²',
        storePrice: '520.000đ / m²',
        note: 'Phối đồng bộ tông màu với bộ rèm vải cửa chính',
      },
    ],
    numericPrice: 600000,
    unitLabel: '1 mét ngang hoàn thiện (Miễn phí xe tải giao & lắp đặt)',
    standardDimensions: 'Cửa chính đại sảnh rộng 2,8m – 4,0m × cao 2,7m – 3,0m',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/1792619301814_1293093313519991016_1293093313519991016_7660cb9abb659911e5fe3cd71a7f60bb_2e6c2394.webp',
    secondaryImages: [
      '/assets/aistudio/1792619301680_1293093313519991016_1293093313519991016_e1e1340b0c22b60107b156d2a1eeaa43_4fe9d601.webp',
    ],
    highlightTag: 'Xe Tải Giao Tận Sân · Rèm Vải 600k/m',
    summary:
      'Toàn cảnh phòng khách nhà phố hiện đại vừa được đội ngũ Tuyến Hoa lắp đặt hoàn thiện: Bộ rèm vải 2 lớp màu ghi xám sang trọng tại cửa chính 4 cánh kết hợp rèm cầu vồng cùng tông màu bên ô cửa sổ cầu thang, phía ngoài sân là xe tải chuyên dụng Tuyến Hoa chở hàng tận nơi.',
    visualAnnotations: [
      {
        label: 'Sóng rèm vải 2 lớp may độ nhún 2,5 tạo múi tròn suôn thẳng',
        detail:
          'Lớp vải gấm ghi xám bên ngoài cản sáng 100%, lớp voan trắng lụa bên trong giúp đón ánh sáng dịu nhẹ và tôn lên vẻ sang trọng cho phòng khách.',
      },
      {
        label: 'Phối màu đồng bộ 100% giữa cửa chính và cửa sổ cầu thang',
        detail:
          'Ô cửa sổ bên cạnh cầu thang đá hoa cương được lắp bộ rèm cầu vồng cùng tông màu ghi xám, tạo tổng thể kiến trúc hài hòa, tinh tế.',
      },
      {
        label: 'Xe tải Tuyến Hoa đỗ tận cổng – Giao lắp trọn gói 0đ phí vận chuyển',
        detail:
          'Toàn bộ thanh ray dài 3m–4m và vải rèm đã là hơi phẳng phiu được chở bằng xe tải riêng của cửa hàng đến lắp đặt ngay trong ngày.',
      },
    ],
    specs: [
      { label: 'Mã công trình', value: 'RV-TH-03 (Rèm Vải 2 Lớp Phòng Khách & Rèm Cầu Vồng Đồng Bộ)' },
      { label: 'Giá rèm vải 1 lớp', value: '600.000đ / m ngang cả lắp (Giá thị trường: 750.000đ/m)' },
      { label: 'Giá rèm vải 2 lớp', value: '850.000đ / m ngang cả lắp (Giá thị trường: 1.150.000đ/m)' },
      { label: 'Tỉ lệ may nhún sóng', value: 'Chuẩn 2,5m vải hoàn thiện / 1m ngang cửa, là hơi định hình múi' },
      { label: 'Vận chuyển & Lắp đặt', value: 'Miễn phí 100% bằng xe tải Tuyến Hoa tại Ứng Hòa & vùng lân cận' },
    ],
    articleParagraphs: [
      'Bức ảnh thực tế chụp từ chính diện phòng khách nhìn ra sân cổng ghi lại trọn vẹn quy trình phục vụ tận tâm của Xưởng Rèm Tuyến Hoa: Chiếc xe tải trắng của cửa hàng đỗ ngay trước cổng, vận chuyển đầy đủ kiện phụ kiện và bộ rèm vải 2 lớp may đo riêng cho gia chủ.',
      'Từng nếp sóng rèm gấm màu ghi xám kết hợp lớp voan trắng xước đều được thợ may Tuyến Hoa căn chỉnh cách mặt sàn đúng 1,5cm – 2cm, vừa giữ vệ sinh sạch sẽ khi lau nhà, vừa tạo dáng rèm buông rủ bề thế như khách sạn 5 sao.'
    ],
    facebookPostCopy:
      '🚛🪟 XE TẢI TUYẾN HOA GIAO & LẮP ĐẶT HOÀN THIỆN BỘ RÈM VẢI 2 LỚP PHÒNG KHÁCH SANG TRỌNG!\n' +
      '💰 GIÁ THỊ TRƯỜNG: 750.000đ – 1.150.000đ / m ngang\n' +
      '🔥 GIÁ GỐC TẠI XƯỞNG TUYẾN HOA (BAO THANH TREO & CÔNG LẮP ĐẶT):\n' +
      '   👉 Rèm vải gấm cản nắng 100% (1 lớp): Chỉ 600.000đ / m ngang\n' +
      '   👉 Rèm vải 2 lớp cao cấp (Gấm cản nắng + Voan trắng lụa): Chỉ 850.000đ / m ngang\n' +
      '   👉 Rèm cầu vồng Hàn Quốc cửa sổ: Chỉ 520.000đ / m²\n' +
      '--------------------------------------------\n' +
      '✅ May đủ độ nhún 2,5m vải/1m cửa, sóng rèm tròn đều suôn thẳng từ trần xuống sàn.\n' +
      '✅ Xe tải cửa hàng chở hàng và thợ khoan lắp sạch sẽ tận nhà hoàn toàn MIỄN PHÍ!\n' +
      '📞 Gọi/Zalo Anh Tuyến: 0344.727.528',
  },
  {
    id: 'khao-sat-cua-nhom-kinh-view-ho-cua-luoi-rem-to-ong-ks01',
    code: 'KS-VH-01',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom & Video',
    title: 'Anh Tuyến Trực Tiếp Khảo Sát Hệ Cửa Nhôm Kính Lớn View Hồ & Nghiệm Thu Cửa Lưới Chống Muỗi – Vách Rèm Tổ Ong Cách Nhiệt',
    shortTitle: 'Khảo Sát Cửa Kính View Hồ & Lắp Cửa Lưới – Rèm Tổ Ong',
    priceDisplay: '550.000đ / m²',
    marketPriceRange: 'Giá thị trường: 750.000đ – 950.000đ / m² (Khảo sát tận nhà 0đ)',
    marketPriceNote: 'Đã lọc bỏ 02 bản sao "- Copy" trùng lặp từ 03 file ảnh tải lên: Giữ lại bức ảnh chuẩn Anh Tuyến đeo mic khảo sát thực tế hệ cửa nhôm kính lớn chấn song Inox view hồ kèm 02 ảnh nghiệm thu Cửa lưới chống muỗi & Vách rèm tổ ong.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Cửa Lưới Chống Muỗi Xếp Xích Sợi Thủy Tinh (Lắp lọt lòng cửa sổ & cửa đi)',
        marketPrice: '750.000đ / m²',
        storePrice: '550.000đ / m²',
        note: 'Ngăn 100% muỗi, côn trùng bay từ mặt hồ vào nhà mà vẫn đón gió mát',
      },
      {
        sizeOrOption: '2. Vách Rèm Tổ Ong Tráng Bạc 2 Lớp Cản Nhiệt Điều Hòa (Màu Ghi Than Chì)',
        marketPrice: '880.000đ / m²',
        storePrice: '650.000đ / m²',
        note: 'Giữ lạnh điều hòa 100%, kéo xếp gọn sát tường',
      },
      {
        sizeOrOption: '3. Khảo Sát Đo Đạc & Tư Vấn Giải Pháp Rèm Cửa – Cửa Lưới Tận Công Trình',
        marketPrice: '200.000đ – 300.000đ',
        storePrice: 'MIỄN PHÍ 100%',
        note: 'Anh Tuyến trực tiếp kiểm tra kích thước đố cửa nhôm Xingfa & nan Inox',
      },
    ],
    numericPrice: 550000,
    unitLabel: '1 m² cửa lưới chống muỗi | 650.000đ / m² vách rèm tổ ong',
    standardDimensions: 'Gia công theo kích thước lọt lòng đố cửa nhôm Xingfa (dày 3cm–4cm)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/1792658171296_1293093313519991016_1293093313519991016_f85acd8d91ec951798f3b410a5744ecc_-_Copy_-_Copy_78dd3953.webp',
    secondaryImages: [
      '/assets/aistudio/1792658171183_1293093313519991016_1293093313519991016_10108ab564c8fb6ade925f6a8e609889_1971346a.webp',
      '/assets/aistudio/1792658171075_1293093313519991016_1293093313519991016_0f9d66d4bfaa9005e2909eb62a753963_bebb2fef.webp',
    ],
    highlightTag: 'Khảo Sát Cửa View Hồ · Đã Lọc 2 Bản Trùng',
    summary:
      'Bộ 3 hình ảnh thực tế tại công trình nhà phố ven hồ: (1) Anh Tuyến trực tiếp khảo sát hệ cửa nhôm kính lớn có khung nan Inox bảo vệ nhìn ra mặt hồ; (2) Tư vấn lắp đặt hệ Cửa Lưới Chống Muỗi xếp ly lọt lòng khung cửa; và (3) Nghiệm thu hệ Vách Rèm Tổ Ong màu ghi than chì cản nhiệt điều hòa tuyệt đối.',
    visualAnnotations: [
      {
        label: 'Khảo sát thực tế hệ cửa nhôm Xingfa & chấn song Inox view hồ',
        detail:
          'Nhà ven sông hồ có gió mát nhưng nhiều muỗi và nắng chói mặt nước; Anh Tuyến trực tiếp đo khe hở đố cửa để lắp kết hợp cửa lưới chống muỗi và rèm cản nắng.',
      },
      {
        label: 'Cửa lưới chống muỗi xếp ly sợi thủy tinh đón trọn gió hồ tự nhiên',
        detail:
          'Mắt lưới siêu mịn ngăn 100% muỗi, dĩn, kiến ba khoang bay vào phòng mà không cản tầm nhìn ra mặt hồ xanh mát (Đơn giá: 550.000đ/m²).',
      },
      {
        label: 'Nghiệm thu vách rèm tổ ong tráng bạc màu ghi than chì hiện đại',
        detail:
          'Khi bật điều hòa, kéo vách rèm tổ ong (650.000đ/m²) để khóa chặt 100% hơi lạnh và cản nắng hướng Tây hoàn hảo.',
      },
    ],
    specs: [
      { label: 'Mã công trình', value: 'KS-VH-01 (Khảo Sát Cửa Sổ View Hồ & Thi Công Cửa Lưới – Rèm Tổ Ong)' },
      { label: 'Giá cửa lưới chống muỗi', value: '550.000đ / m² cả lắp (Giá thị trường: 750.000đ/m²)' },
      { label: 'Giá vách rèm tổ ong', value: '650.000đ / m² cả lắp (Giá thị trường: 880.000đ/m²)' },
      { label: 'Chi phí khảo sát đo đạc', value: 'Miễn phí 100% tận nhà tại Ứng Hòa và các huyện lân cận' },
      { label: 'Hotline / Zalo trực tiếp', value: '0344.727.528 (Anh Tuyến)' },
    ],
    articleParagraphs: [
      'Trong lô 24 ảnh mới tải lên, bức ảnh Anh Tuyến đứng khảo sát trước khung cửa nhôm kính lớn có chấn song Inox nhìn ra mặt hồ xuất hiện 03 lần (- Copy). Hệ thống đã lọc bỏ 02 bản trùng lặp và kết hợp cùng 02 bức ảnh nghiệm thu thực tế tại cùng công trình để tạo nên bài đăng hoàn chỉnh.',
      'Đối với các ngôi nhà có cửa sổ lớn nhìn ra hồ nước, cánh đồng hoặc vườn cây, giải pháp lắp đặt Cửa Lưới Chống Muỗi xếp xích (550.000đ/m²) kết hợp Vách Rèm Tổ Ong cản nhiệt (650.000đ/m²) hoặc Rèm Cầu Vồng (520.000đ/m²) của Xưởng Tuyến Hoa giúp gia chủ mở cửa đón gió trời mát rượi suốt bốn mùa mà không lo muỗi hay côn trùng xâm nhập.'
    ],
    facebookPostCopy:
      '🌊🪟 [KHẢO SÁT & THI CÔNG THỰC TẾ] GIẢI PHÁP CỬA LƯỚI CHỐNG MUỖI & VÁCH RÈM TỔ ONG CHO NHÀ VIEW HỒ THOÁNG MÁT!\n' +
      '--------------------------------------------\n' +
      '✅ Nhà ven hồ, ven sông hay gần vườn cây thường rất thoáng gió nhưng lại nhiều muỗi, dĩn và nắng gắt phản chiếu.\n' +
      '✅ Anh Tuyến trực tiếp đến tận công trình khảo sát đố cửa nhôm kính & chấn song Inox hoàn toàn MIỄN PHÍ!\n' +
      '💰 BÁO GIÁ GỐC TẠI XƯỞNG TUYẾN HOA (BAO LẮP ĐẶT HOÀN THIỆN):\n' +
      '   👉 Cửa lưới chống muỗi xếp xích cao cấp: Chỉ 550.000đ / m² (Mở cửa đón gió hồ 24/24 không lo muỗi)\n' +
      '   👉 Vách rèm tổ ong tráng bạc 2 lớp cản nhiệt điều hòa: Chỉ 650.000đ / m²\n' +
      '   👉 Rèm cầu vồng Hàn Quốc lấy sáng thông minh: Chỉ 520.000đ / m²\n' +
      '📞 Gọi/Zalo Anh Tuyến tư vấn & khảo sát ngay: 0344.727.528!',
  },
  // ===========================================================================
  // 00B. BỘ BÀI ĐĂNG TỔ HỢP SHOWROOM 3 TẦNG, RÈM TỰ ĐỘNG THÔNG MINH & VIDEO THI CÔNG (ĐÃ CẮT BỎ VIDEO/ẢNH TRÙNG LẶP)
  // ===========================================================================
  {
    id: 'rem-tu-dong-ngoi-nha-thong-minh-tuyen-hoa-rtd01',
    code: 'RTD-TH-01',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom & Video',
    title: 'Ngôi Nhà Thông Minh Tuyến Hoa: Hệ Rèm Vải 2 Lớp Tự Động & Rèm Cầu Vồng Tự Động Điều Khiển Remote Từ Xa (Đẳng Cấp Được Khẳng Định)',
    shortTitle: 'Rèm Vải & Rèm Cầu Vồng Tự Động Thông Minh',
    priceDisplay: '600.000đ / m ngang',
    marketPriceRange: 'Giá thị trường: Rèm vải 750k–1.150k/m | Động cơ tự động 3,8Tr–4,5Tr/bộ',
    marketPriceNote: 'Đã cắt bỏ các đoạn ghép ngoài lề và màn hình đen CapCut: Giữ trọn phân cảnh Anh Tuyến giới thiệu Hệ Rèm Vải 2 Lớp Tự Động & Rèm Cầu Vồng Tự Động điều khiển chỉ với 1 nút bấm kèm bộ đôi hình ảnh "Rèm Tuyến Hoa – Phục Vụ Anh Chị Em Mọi Miền Tổ Quốc".',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Rèm Vải Gấm Ghi Xám Cản Nắng 100% (May sóng Oze / Định hình)',
        marketPrice: '750.000đ / m ngang',
        storePrice: '600.000đ / m ngang',
        note: 'Bao gồm thanh treo hợp kim & công thợ lắp đặt',
      },
      {
        sizeOrOption: '2. Hệ Rèm Vải 2 Lớp Phòng Khách Hiện Đại (Vải chính + Voan trắng)',
        marketPrice: '1.150.000đ / m ngang',
        storePrice: '850.000đ / m ngang',
        note: 'Sóng rèm suôn thẳng kịch sàn, sang trọng chuẩn biệt thự',
      },
      {
        sizeOrOption: '3. Trọn Bộ Động Cơ Rèm Tự Động Thông Minh (Điều khiển Remote / App)',
        marketPrice: '3.800.000đ / bộ motor',
        storePrice: '2.850.000đ / bộ motor',
        note: 'Chỉ 1 nút bấm đóng mở rèm vải & rèm cầu vồng từ xa',
      },
    ],
    numericPrice: 600000,
    unitLabel: '1 mét ngang rèm hoàn thiện (Hỗ trợ nâng cấp Motor tự động)',
    standardDimensions: 'Thiết kế may đo theo cửa phòng khách, phòng thờ, biệt thự & nhà thông minh',
    mediaType: 'video',
    imageUrl: '/assets/aistudio/IMG_5314_ae0205c4.webp',
    videoUrl: '/assets/videos/motorized_drapery_dual.mp4',
    secondaryImages: [
      '/assets/aistudio/IMG_5312_c3f3e101.webp',
    ],
    highlightTag: 'Rèm Tự Động Thông Minh · Đã Lọc Video Trùng',
    summary:
      'Bài đăng chắt lọc từ bộ ảnh & video mới của Anh Tuyến ("Rèm Tuyến Hoa – Phục Vụ Anh Chị Em Mọi Miền Tổ Quốc" & "Đẳng Cấp Được Khẳng Định"): Chỉ với một nút bấm trên điều khiển từ xa (Remote), hệ rèm vải 2 lớp tự động kéo mở nhẹ nhàng và rèm cầu vồng tự động cuốn lên êm ái.',
    visualAnnotations: [
      {
        label: 'Anh Tuyến trực tiếp giới thiệu: "Phục Vụ Anh Chị Em Mọi Miền Tổ Quốc"',
        detail:
          'Hình ảnh thực tế Anh Tuyến đứng trước bộ rèm vải gấm màu ghi xám sang trọng và bộ rèm phòng thờ chuẩn mực ("Đẳng cấp được khẳng định").',
      },
      {
        label: 'Chỉ 1 nút bấm Remote: Rèm vải 2 lớp & Rèm cầu vồng tự động vận hành',
        detail:
          'Động cơ rèm thông minh chạy siêu êm, tích hợp điều khiển từ xa giúp người già và trẻ nhỏ đóng/mở rèm cửa cao kịch trần cực kỳ tiện nghi.',
      },
      {
        label: 'Đã cắt bỏ hoàn toàn cảnh ghép ngoài lề & logo CapCut cuối video',
        detail:
          'Biên tập tinh gọn, lịch sự, tập trung 100% vào không gian phòng khách hiện đại và chất lượng rèm cửa Tuyến Hoa.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'RTD-TH-01 (Rèm Vải Gấm & Hệ Rèm Tự Động Thông Minh Tuyến Hoa)' },
      { label: 'Thông điệp chủ tiệm', value: 'Rèm Tuyến Hoa – Đẳng Cấp Được Khẳng Định – Phục Vụ Mọi Miền Tổ Quốc' },
      { label: 'Giá rèm vải 1 lớp / 2 lớp', value: '600.000đ/m ngang (1 lớp) | 850.000đ/m ngang (2 lớp âm trần)' },
      { label: 'Giá rèm cầu vồng / Motor', value: 'Rèm cầu vồng: 520.000đ/m² | Motor tự động: 2.850.000đ/bộ' },
      { label: 'Hotline / Zalo tư vấn', value: '0344.727.528 (Anh Tuyến – Khảo sát & lắp đặt tận nơi)' },
    ],
    articleParagraphs: [
      'Chào mừng Quý khách đến với giải pháp Ngôi Nhà Thông Minh (Smart Home) do Xưởng Mành Rèm Tuyến Hoa trực tiếp thiết kế và thi công! Chỉ với một nút bấm trên điều khiển từ xa (Remote) hoặc điện thoại, hệ thống Rèm Vải 2 Lớp âm trần tự động kéo ra – đóng lại êm ru, đồng thời hệ Rèm Cầu Vồng cửa sổ cũng tự động cuốn lên đón ánh sáng tự nhiên.',
      'Bên cạnh dòng rèm tự động hiện đại, Tuyến Hoa luôn tự hào với các mẫu Rèm Vải Gấm màu ghi xám chống nắng 100% lắp cho phòng khách và không gian phòng thờ gia tiên ("Rèm Tuyến Hoa – Đẳng cấp được khẳng định"), cam kết đơn giá gốc tại xưởng chỉ 600.000đ/m ngang trọn gói cả thanh treo và công lắp đặt.'
    ],
    facebookPostCopy:
      '🏡✨ CHÀO MỪNG BẠN ĐẾN VỚI NGÔI NHÀ THÔNG MINH – RÈM TỰ ĐỘNG & RÈM VẢI CAO CẤP TUYẾN HOA! ✨🏡\n' +
      '("RÈM TUYẾN HOA – ĐẲNG CẤP ĐƯỢC KHẲNG ĐỊNH – PHỤC VỤ ANH CHỊ EM MỌI MIỀN TỔ QUỐC")\n' +
      '--------------------------------------------\n' +
      '🎮 Chỉ với MỘT NÚT BẤM trên điều khiển từ xa:\n' +
      '✅ Hệ Rèm Vải 2 Lớp Âm Trần tự động kéo ra và đóng lại nhẹ nhàng, sang trọng.\n' +
      '✅ Hệ Rèm Cầu Vồng Hàn Quốc tự động cuốn lên – hạ xuống điều chỉnh ánh sáng cực kỳ tiện nghi!\n' +
      '✅ Các mẫu Rèm Vải Gấm Ghi Xám phòng khách & phòng thờ suôn sóng tròn đều, cản nắng 100%.\n' +
      '💰 BẢNG GIÁ GỐC TẠI XƯỞNG TUYẾN HOA:\n' +
      '   • Rèm vải gấm cản nắng 1 lớp: 600.000đ / mét ngang (Cả thanh treo & công lắp)\n' +
      '   • Rèm vải 2 lớp (Vải gấm + Voan lụa): 850.000đ / mét ngang\n' +
      '   • Rèm cầu vồng Hàn Quốc: 520.000đ / m²\n' +
      '   • Động cơ Rèm Tự Động điều khiển Remote: 2.850.000đ / bộ (Bảo hành 3 năm)\n' +
      '🚛 Miễn phí mang mẫu khảo sát & lắp đặt tận nhà!\n' +
      '📞 Gọi/Zalo ngay Anh Tuyến: 0344.727.528',
  },
  {
    id: 'video-to-hop-showroom-3-tang-va-thi-cong-thuc-te-vid01',
    code: 'VID-TH-01',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom & Video',
    title: 'Video Toàn Cảnh Tổ Hợp Showroom 3 Tầng Năng Lượng Mặt Trời & Anh Tuyến Trực Tiếp Lắp Đặt Rèm Cửa – Đệm Tận Nhà (Đã Cắt Lọc Cảnh Trùng)',
    shortTitle: 'Video Tổ Hợp Showroom 3 Tầng & Lắp Đặt Thực Tế',
    priceDisplay: 'Rèm 600k/m · Đệm 1,35Tr',
    marketPriceRange: 'Đại lý cấp 1 & Xưởng sản xuất trực tiếp – Rẻ hơn thị trường 15% – 30%',
    marketPriceNote: 'Đã gộp 3 video cắt lẻ trùng lặp (Tầng 1, Tầng 2, Tầng 3) và cắt bỏ 2 giây màn hình đen CapCut ở cuối video để tạo thành 01 bài đăng tổng hợp chuyên nghiệp nhất.',
    marketPriceTiers: [
      {
        sizeOrOption: 'TẦNG 1: Rèm Vải (600k/m) · Rèm Cầu Vồng (520k/m²) · Rèm Cuốn (280k/m²) · Mành Trúc · Bạt Cuốn (220k/m²)',
        marketPrice: '300k – 850k / đơn vị',
        storePrice: '220k – 600k / đơn vị',
        note: 'Mặt tiền 3 ô rộng thoáng – Trưng bày hàng trăm mẫu thực tế',
      },
      {
        sizeOrOption: 'TẦNG 2: Chăn Ga Gối Đệm (Từ 1,35Tr) · Màn Khung 1,8m×2m (1Tr/bộ) · Sofa – Giường – Tủ & Livestream',
        marketPrice: '1,65Tr – 5,95Tr',
        storePrice: '1,0Tr – 4,45Tr',
        note: 'Không gian nội thất hiện đại & phòng Livestream báo giá trực tiếp',
      },
      {
        sizeOrOption: 'TẦNG 3: Công Nghệ Quản Lý Đơn Hàng & Đặc Sản Vùng Miền (Tương Ngọc Tuyến 65k/chai – 120k/bình)',
        marketPrice: '80k – 180k',
        storePrice: '65k – 120k',
        note: 'Mái bằng năng lượng mặt trời tiết kiệm điện, bảo vệ môi trường',
      },
    ],
    numericPrice: 600000,
    unitLabel: 'Tổ hợp 3 tầng: Mành Rèm – Chăn Ga Gối Đệm – Nội Thất – Đặc Sản Ngọc Tuyến',
    standardDimensions: 'Mặt tiền 3 ô rộng thoáng · Tầng 1 Rèm Cửa · Tầng 2 Đệm & Nội Thất · Tầng 3 Công Nghệ & Đặc Sản',
    mediaType: 'video',
    imageUrl: '/assets/aistudio/poster_tuyen_hoa_install.webp',
    videoUrl: '/assets/aistudio/lv_0_20260706112032_1ddbd08c.mp4',
    highlightTag: 'Tổ Hợp 3 Tầng · Đã Gộp 3 Video Trùng',
    summary:
      'Bài đăng tổng hợp quy mô Tổ Hợp Showroom 3 Tầng Tuyến Hoa (Mái năng lượng mặt trời xanh sạch) và thước phim thực tế Anh Tuyến cùng đội ngũ kỹ thuật trực tiếp cầm máy khoan lắp rèm cửa, bàn giao đệm tận giường cho khách hàng.',
    visualAnnotations: [
      {
        label: 'Tầng 1: Trung tâm Rèm Cửa – Mành Rèm – Bạt Tự Cuốn – Hạt Gỗ',
        detail:
          'Trưng bày đầy đủ Rèm vải cản nắng, Rèm cầu vồng Hàn Quốc, Rèm cuốn văn phòng, Mành trúc thường, Mành trúc vẽ tranh, Bạt cuốn và Rèm hạt gỗ phong thủy.',
      },
      {
        label: 'Tầng 2: Không gian Chăn Ga Gối Đệm, Sofa, Giường Tủ & Livestream Bán Hàng',
        detail:
          'Trưng bày các bộ Sofa hiện đại, Giường ngủ, Tủ quần áo, Bàn ghế ăn, Đệm chính hãng và khu vực Livestream tư vấn bán hàng trực tuyến.',
      },
      {
        label: 'Tầng 3 & Mái Năng Lượng Mặt Trời: Công Nghệ & Đặc Sản Vùng Miền',
        detail:
          'Ứng dụng công nghệ hiện đại trong quản lý vận hành kết hợp trưng bày sản phẩm thủ công mỹ nghệ và đặc sản Tương Ngọc Tuyến gia truyền.',
      },
    ],
    specs: [
      { label: 'Mã bài đăng', value: 'VID-TH-01 (Tổ Hợp Showroom 3 Tầng & Video Thi Công Thực Tế Tuyến Hoa)' },
      { label: 'Xử lý chống trùng lặp', value: 'Đã gộp 3 video 9 giây trùng lặp & cắt bỏ màn hình đen CapCut cuối video' },
      { label: 'Phân khu Tầng 1', value: 'Rèm vải (600k/m), Rèm cầu vồng (520k/m²), Rèm cuốn (280k/m²), Mành trúc, Bạt cuốn' },
      { label: 'Phân khu Tầng 2', value: 'Chăn Ga Gối Đệm, Màn khung (1Tr/bộ), Sofa, Giường tủ & Góc Livestream' },
      { label: 'Phân khu Tầng 3', value: 'Trung tâm Công nghệ & Đặc sản vùng miền Tương Ngọc Tuyến (65k – 120k)' },
    ],
    articleParagraphs: [
      'Nhằm mang đến trải nghiệm mua sắm "Tất cả cho ngôi nhà bạn thêm đẹp" tại một điểm đến duy nhất, Tổ hợp Showroom Chăn Ga Gối Đệm & Mành Rèm Tuyến Hoa được quy hoạch bài bản trên 3 tầng hiện đại sử dụng hệ thống điện mặt trời áp mái thân thiện với môi trường.',
      'Tại Tầng 1 với mặt tiền 3 ô kính rộng thoáng, quý khách dễ dàng lựa chọn mọi dòng Rèm vải, Rèm cầu vồng, Rèm cuốn trơn, Mành trúc vẽ tranh, Bạt cuốn và Rèm hạt gỗ. Bước lên Tầng 2 là thế giới Chăn ga gối đệm, Sofa, Giường tủ và khu vực Livestream báo giá trực tiếp. Tầng 3 là trung tâm công nghệ điều phối đơn hàng kết hợp trưng bày đặc sản vùng miền Tương Ngọc Tuyến thủ công.'
    ],
    facebookPostCopy:
      '🏢🌟 KHÁM PHÁ TỔ HỢP SHOWROOM 3 TẦNG TUYẾN HOA – TẤT CẢ CHO NGÔI NHÀ BẠN THÊM ĐẸP! 🌟🏢\n' +
      '--------------------------------------------\n' +
      '☀️ Tòa nhà 3 tầng hiện đại với Mái Năng Lượng Mặt Trời xanh sạch & Mặt tiền 3 ô rộng thoáng đỗ ô tô thoải mái:\n' +
      '🔹 TẦNG 1 – THẾ GIỚI RÈM CỬA & MÀNH RÈM:\n' +
      '   • Rèm vải cản nắng 100%: 600.000đ/m ngang cả lắp | Rèm cầu vồng: 520.000đ/m²\n' +
      '   • Rèm cuốn văn phòng: 280.000đ/m² | Bạt tự cuốn: 220.000đ/m² | Mành trúc & Rèm hạt gỗ phong thủy.\n' +
      '🔹 TẦNG 2 – CHĂN GA GỐI ĐỆM, NỘI THẤT & LIVESTREAM BÁN HÀNG:\n' +
      '   • Đệm Kim Cương, Everhome, TH VICUNA, Đệm Gấp 2 Chần Múi: Từ 1.350.000đ – 2.850.000đ/tấm.\n' +
      '   • Màn khung Inox 1,8m×2,0m: 1.000.000đ/bộ bao lắp | Sofa hiện đại, Giường ngủ, Tủ quần áo, Bàn ghế ăn.\n' +
      '🔹 TẦNG 3 – CÔNG NGHỆ & ĐẶC SẢN VÙNG MIỀN:\n' +
      '   • Trung tâm điều phối đơn hàng & Đặc sản Tương Ngọc Tuyến ủ chum sành (65k/chai 500ml – 120k/bình quà biếu).\n' +
      '--------------------------------------------\n' +
      '🚛 Giao hàng nhanh – Lắp đặt tận nơi – Giá gốc tận xưởng không lo về giá!\n' +
      '📞 Hotline / Zalo: 0344.727.528 (Showroom Tuyến Hoa – Chợ Cháy / Chợ Ngăm, Ứng Hòa, Hà Nội)',
  },
  {
    id: 'video-can-canh-rem-gam-xanh-co-vit-yem-no-dinh-da-vid02',
    code: 'VID-TH-02',
    category: 'cong-trinh-video',
    categoryName: 'Rèm · Bạt · Showroom & Video',
    title: 'Video Thực Tế Cận Cảnh Bộ Rèm Vải Gấm Xanh Cổ Vịt Thêu Hoa Vàng Phối Yếm Nơ Đính Đá Pha Lê Tuyến Hoa',
    shortTitle: 'Video Rèm Gấm Xanh Cổ Vịt Yếm Nơ Đính Đá',
    priceDisplay: '600.000đ / m ngang',
    marketPriceRange: 'Giá thị trường rèm thêu có yếm võng đính đá: 800.000đ – 950.000đ / m ngang',
    marketPriceNote: 'Video quay thực tế 100% tại nhà khách hàng: Bộ rèm vải gấm xanh cổ vịt thêu hoa cúc vàng nổi 3D kèm yếm võng đính nơ và tua rua hạt đá pha lê, đồng giá trọn gói 600.000đ/m ngang cả lắp.',
    marketPriceTiers: [
      {
        sizeOrOption: 'Rèm Vải Gấm Thêu Hoa Xanh Cổ Vịt (May hoàn thiện theo mét ngang cửa)',
        marketPrice: '800.000đ / m ngang',
        storePrice: '600.000đ / m ngang',
        note: 'Bao gồm thanh treo, trụ đỡ, dây vén & công lắp',
      },
      {
        sizeOrOption: 'Combo Rèm Cửa Buồng + Yếm Võng Đính Nơ Tua Rua Đá Pha Lê',
        marketPrice: '950.000đ / m ngang',
        storePrice: '650.000đ / m ngang',
        note: 'May thủ công tỉ mỉ cho phòng cưới & cửa buồng truyền thống',
      },
      {
        sizeOrOption: 'Rèm Hạt Gỗ / Hạt Nhựa Pha Lê Treo Cửa Phòng Thờ & Cửa Thông Phòng',
        marketPrice: '550.000đ / m²',
        storePrice: '420.000đ / m²',
        note: 'Đan chữ Phúc – Lộc – Thọ hợp phong thủy',
      },
    ],
    numericPrice: 600000,
    unitLabel: '1 mét ngang hoàn thiện cả thanh treo & công lắp',
    standardDimensions: 'May đo theo kích thước cửa buồng, cửa phòng cưới, cửa cầu thang & phòng khách',
    mediaType: 'video',
    imageUrl: '/assets/aistudio/poster_curtain_floral.webp',
    videoUrl: '/assets/aistudio/2026-07-05-161259219_b4419ba0.mp4',
    highlightTag: 'Video Quay Thật 100% · Yếm Nơ Pha Lê',
    summary:
      'Video quay cận cảnh từng đường kim mũi chỉ của bộ Rèm Vải Gấm Xanh Cổ Vịt thêu hoa vàng nổi 3D kết hợp phần yếm rèm lượn sóng đính nơ và rèm hạt pha lê lấp lánh do chính tay Anh Tuyến lắp đặt tại nhà khách hàng.',
    visualAnnotations: [
      {
        label: 'Chất vải gấm xanh cổ vịt (Teal Blue) thêu hoa vàng 3D sắc nét',
        detail:
          'Vải gấm lụa dày dặn cản sáng tuyệt đối, họa tiết hoa vàng thêu nổi tạo chiều sâu sang trọng và ấm cúng.',
      },
      {
        label: 'Yếm võng đính nơ & tua rua hạt đá pha lê thủ công',
        detail:
          'Che kín hoàn toàn thanh suốt treo rèm phía trên, tạo điểm nhấn mềm mại duyên dáng cho cửa buồng và phòng tân hôn.',
      },
      {
        label: 'Trọn gói 600.000đ/m ngang cả thanh treo & công thợ lắp tận nơi',
        detail:
          'Không phát sinh phụ phí, bảo hành 3 năm tận nhà cho toàn bộ phụ kiện và đường may.',
      },
    ],
    specs: [
      { label: 'Mã video', value: 'VID-TH-02 (Video Cận Cảnh Rèm Gấm Xanh Cổ Vịt Yếm Nơ Đính Đá)' },
      { label: 'Chất liệu', value: 'Vải gấm lụa thêu hoa nổi 3D + Yếm nơ viền ren hạt đá pha lê' },
      { label: 'Giá thị trường', value: '800.000đ – 950.000đ / mét ngang' },
      { label: 'Giá tại Tuyến Hoa', value: '600.000đ / mét ngang hoàn thiện (Có yếm nơ đính đá: 650.000đ/m)' },
      { label: 'Bảo hành', value: 'Bảo hành 3 năm tận nhà – Miễn phí mang mẫu tư vấn' },
    ],
    articleParagraphs: [
      'Trong đoạn video thực tế mã VID-TH-02, quý khách có thể quan sát cận cảnh chất lượng may đo thủ công của Xưởng Mành Rèm Tuyến Hoa qua bộ rèm vải gấm màu xanh cổ vịt thêu hoa vàng rực rỡ lắp đặt cho cửa buồng và không gian phòng khách gia đình.',
      'Từng múi sóng rèm được định hình tròn đều chuẩn tỷ lệ 2,5m vải trên 1m ngang cửa, kết hợp lớp yếm võng đính nơ và hạt đá pha lê lấp lánh giúp che khuyết điểm khung cửa và tôn lên vẻ trang trọng, đầm ấm cho ngôi nhà.'
    ],
    facebookPostCopy:
      '🌸🎬 [VIDEO QUAY THẬT 100%] CẬN CẢNH BỘ RÈM GẤM XANH CỔ VỊT THÊU HOA VÀNG & YẾM NƠ ĐÍNH ĐÁ TUYẾN HOA! 🎬🌸\n' +
      '--------------------------------------------\n' +
      '✨ Mời các bác xem cận cảnh từng đường kim mũi chỉ và độ rủ sóng của bộ rèm cửa buồng / phòng cưới vừa được Anh Tuyến lắp đặt hoàn thiện:\n' +
      '✅ Nền vải gấm lụa xanh cổ vịt dày dặn, thêu hoa cúc vàng nổi 3D cực sang.\n' +
      '✅ Phần yếm rèm lượn sóng đính nơ kèm tua rua hạt đá pha lê lấp lánh.\n' +
      '💰 GIÁ TRỌN GÓI TẠI XƯỞNG TUYẾN HOA:\n' +
      '   • Rèm vải gấm cản nắng / thêu hoa: Chỉ 600.000đ / mét ngang (Đã bao gồm thanh treo & công lắp đặt).\n' +
      '   • Thêm yếm võng đính nơ hạt đá thủ công: Chỉ 650.000đ / mét ngang (Giá thị trường 850k–950k/m).\n' +
      '📞 Gọi/Zalo Anh Tuyến mang mẫu tận nhà miễn phí: 0344.727.528!',
  },
  {
    id: 'video-vong-xep-ngoc-tuyen-cao-cap-vx01',
    code: 'VX-NT-01',
    category: 'man-khung-1tr',
    categoryName: 'Chăn Ga Gối Đệm & Màn Khung',
    title: 'Video Giới Thiệu Võng Xếp Ngọc Tuyến Cao Cấp Khung Chịu Lực 200kg – Vòng Bi Đưa Êm, Lưới Mát Lưng',
    shortTitle: 'Video Võng Xếp Ngọc Tuyến Chịu Lực 200kg',
    priceDisplay: '550.000đ / bộ',
    marketPriceRange: 'Giá thị trường: 750.000đ – 950.000đ / bộ cả khung & lưới',
    marketPriceNote: 'Trọn bộ Võng Xếp Ngọc Tuyến gồm khung ống thép/inox cỡ lớn chịu tải 200kg + Lưới võng Polyester 2 lớp thoáng khí + Túi đựng chuyên dụng.',
    marketPriceTiers: [
      {
        sizeOrOption: 'Bộ Võng Xếp Ngọc Tuyến Khung Thép Sơn Tĩnh Điện + Lưới 2 Lớp',
        marketPrice: '750.000đ / bộ',
        storePrice: '550.000đ / bộ',
        note: 'Khung ống phi 32 dày dặn, vòng bi bạc đạn đưa êm ru',
      },
      {
        sizeOrOption: 'Bộ Võng Xếp Ngọc Tuyến Khung Inox 100% Không Gỉ Cỡ Đại + Lưới Cao Cấp',
        marketPrice: '950.000đ / bộ',
        storePrice: '720.000đ / bộ',
        note: 'Chịu lực 200kg – Bảo hành khung võng 3 năm',
      },
      {
        sizeOrOption: 'Lưới Võng Cán Gỗ / Cán Thép Mua Lẻ Thay Thế (Khổ rộng gia đình)',
        marketPrice: '250.000đ / chiếc',
        storePrice: '180.000đ / chiếc',
        note: 'Lưới dày 2 lớp thoáng mát, không giãn xệ',
      },
    ],
    numericPrice: 550000,
    unitLabel: 'Trọn bộ Khung võng xếp + Lưới võng 2 lớp Ngọc Tuyến',
    standardDimensions: 'Khung ống chịu lực 200kg · Gấp gọn trong 30 giây · Có túi xách đi kèm',
    mediaType: 'video',
    imageUrl: '/assets/aistudio/poster_vong_xep_ngoc_tuyen.webp',
    videoUrl: '/assets/aistudio/gemini_generated_video_493AC8E9_855479a1.mp4',
    highlightTag: 'Video Võng Xếp Ngọc Tuyến · Đưa Êm Mát Lưng',
    summary:
      'Video giới thiệu dòng Võng Xếp Ngọc Tuyến chính hãng ("Võng Xếp Ngọc Tuyến – Hân Hạnh Phục Vụ Quý Khách"): Khung võng ống to vững chãi, đầu võng lắp vòng bi bạc đạn Nhật đưa êm không kêu cót két, lưới võng xanh mát rộng rãi.',
    visualAnnotations: [
      {
        label: 'Khung võng xếp ống to chịu tải trọng tới 200kg',
        detail:
          'Chân đế bọc cao su chống trượt sàn gạch, các thanh giằng khóa chốt an toàn tuyệt đối cho cả người lớn và trẻ nhỏ.',
      },
      {
        label: 'Đầu võng chạy vòng bi bạc đạn đôi siêu êm',
        detail:
          'Đưa võng nhẹ nhàng, êm ru, không phát ra tiếng kêu cót két gây mất giấc ngủ trưa.',
      },
      {
        label: 'Lưới võng Polyester 2 lớp cán rộng thoáng khí',
        detail:
          'Mặt lưới đan lỗ thoáng hơi mát lưng mùa hè, tháo giặt nhanh khô, gấp gọn cả khung trong 30 giây.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'VX-NT-01 (Võng Xếp Ngọc Tuyến Chính Hãng)' },
      { label: 'Tải trọng chịu lực', value: '200kg (Nằm 2 người lớn + trẻ nhỏ thoải mái)' },
      { label: 'Giá thị trường', value: '750.000đ – 950.000đ / bộ' },
      { label: 'Giá tại Tuyến Hoa', value: '550.000đ / bộ (Khung sơn tĩnh điện) | 720.000đ / bộ (Khung Inox)' },
      { label: 'Bảo hành & Giao hàng', value: 'Bảo hành khung 3 năm – Giao tận nhà miễn phí' },
    ],
    articleParagraphs: [
      'Bên cạnh Chăn Ga Gối Đệm, Màn Khung và Mành Rèm, cơ sở Ngọc Tuyến – Tuyến Hoa còn phân phối dòng Võng Xếp Ngọc Tuyến (Mã VX-NT-01) được bà con tin dùng nhờ khung võng ống to đầm chắc và lưới võng 2 lớp cực kỳ thoáng mát.',
      'Trọn bộ sản phẩm gồm cả khung võng xếp và lưới võng cán rộng chỉ từ 550.000đ/bộ (rẻ hơn thị trường 200.000đ/bộ), miễn phí vận chuyển tận nhà khi đặt kèm Đệm, Chiếu mây hoặc Màn khung.'
    ],
    facebookPostCopy:
      '🌿 [VIDEO THỰC TẾ] VÕNG XẾP NGỌC TUYẾN CAO CẤP – ĐƯA ÊM RU, MÁT LƯNG, BỀN BỈ 10 NĂM! 🌿\n' +
      '--------------------------------------------\n' +
      '✅ Khung võng ống to chịu lực tới 200kg, chân bọc cao su chống xước nền gạch.\n' +
      '✅ Đầu võng chạy vòng bi bạc đạn siêu êm, không kêu cót két.\n' +
      '✅ Lưới võng 2 lớp cán rộng thoáng khí, nằm êm lưng không bị hằn đau.\n' +
      '💰 GIÁ TẠI KHO NGỌC TUYẾN – TUYẾN HOA:\n' +
      '   • Bộ Khung Thép Sơn Tĩnh Điện + Lưới 2 Lớp: Chỉ 550.000đ / bộ (Giá TT: 750.000đ)\n' +
      '   • Bộ Khung Inox 100% Cỡ Đại + Lưới Cao Cấp: Chỉ 720.000đ / bộ (Giá TT: 950.000đ)\n' +
      '🚛 Giao hàng nhanh tận nhà – Kiểm tra ưng ý mới thanh toán!\n' +
      '📞 Gọi/Zalo đặt ngay: 0344.727.528 (Ngọc Tuyến – Tuyến Hoa)',
  },

  // ===========================================================================
  // 0B. XƯỞNG SẢN XUẤT & CÔNG TRÌNH VÁCH RÈM TỔ ONG TUYẾN HOA
  // ===========================================================================
  {
    id: 'xuong-san-xuat-rem-to-ong-cua-luoi-xsx01',
    code: 'XSX-TH-01',
    category: 'cong-trinh-video',
    categoryName: 'Showroom & Công Trình Thực Tế',
    title: 'Xưởng Sản Xuất Vách Rèm Tổ Ong Ngăn Lạnh Điều Hòa, Cửa Lưới Chống Muỗi & Rèm Cuốn Tuyến Hoa',
    shortTitle: 'Xưởng Rèm Tổ Ong & Cửa Lưới Muỗi Tuyến Hoa',
    priceDisplay: '550.000đ / m²',
    marketPriceRange: 'Giá thị trường: 750.000đ – 900.000đ / m²',
    marketPriceNote: 'Gia công trực tiếp tại Xưởng Nhôm Kính & Mành Rèm Tuyến Hoa không qua trung gian – Tiết kiệm 25% đến 30% chi phí cho mọi gia đình.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Cửa Lưới Chống Muỗi Xếp Xích Khung Nhôm Định Hình',
        marketPrice: '750.000đ / m²',
        storePrice: '550.000đ / m²',
        note: 'Ngăn muỗi & côn trùng 100%, đón gió tự nhiên',
      },
      {
        sizeOrOption: '2. Vách Rèm Tổ Ong Ngăn Phòng Điều Hòa (Tráng Bạc 2 Lớp)',
        marketPrice: '880.000đ / m²',
        storePrice: '650.000đ / m²',
        note: 'Giữ lạnh điều hòa tuyệt đối, kéo xếp gọn sát tường',
      },
      {
        sizeOrOption: '3. Rèm Tổ Ong Trên Kính & Rèm Cầu Vồng Hàn Quốc',
        marketPrice: '680.000đ / m²',
        storePrice: '520.000đ / m²',
        note: 'Cách nhiệt chống nóng cửa sổ hướng Tây',
      },
    ],
    numericPrice: 550000,
    unitLabel: '1 m² hoàn thiện khung nhôm sơn tĩnh điện & công lắp',
    standardDimensions: 'Cắt khung nhôm & gia công chuẩn từng milimet theo ô cửa thực tế',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/xuong_san_xuat_rem_tuyen_hoa.webp',
    secondaryImages: [],
    highlightTag: 'Ảnh Đã Chèn Chữ Tuyến Hoa',
    summary:
      'Dây chuyền cắt khung nhôm định hình, lắp ráp Vách Rèm Tổ Ong ngăn lạnh điều hòa, Cửa Lưới Chống Muỗi xếp xích và Bạt Cuốn trực tiếp tại Xưởng Tuyến Hoa – Đảm bảo chất lượng xuất xưởng bền bỉ và giá gốc tận gốc.',
    visualAnnotations: [
      {
        label: 'Dây chuyền gia công khung nhôm sơn tĩnh điện tại xưởng',
        detail: 'Khung nhôm hệ dày dặn đủ màu trắng sứ, ghi xám, nâu cafe, vân gỗ được cắt góc chính xác trên bàn máy.',
      },
      {
        label: 'Vách rèm tổ ong tráng bạc ngăn lạnh điều hòa (650k/m²)',
        detail: 'Lõi giấy bạc hình tổ ong cách nhiệt hoàn hảo, thay thế cửa kính nặng nề cho phòng khách, cầu thang, phòng ăn.',
      },
      {
        label: 'Cửa lưới chống muỗi xếp gọn không ray dưới (550k/m²)',
        detail: 'Lưới sợi thủy tinh phủ nhựa uPVC dẻo dai, kéo xếp nhẹ nhàng, an toàn cho trẻ nhỏ và người lớn tuổi.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'XSX-TH-01 (Xưởng Rèm Tổ Ong & Cửa Lưới Tuyến Hoa)' },
      { label: 'Thương hiệu trên ảnh', value: 'XƯỞNG SẢN XUẤT RÈM & BẠT TUYẾN HOA – 0344.727.528' },
      { label: 'Giá cửa lưới chống muỗi', value: '550.000đ / m² cả lắp (Thị trường: 750.000đ/m²)' },
      { label: 'Giá vách rèm tổ ong', value: '650.000đ / m² cả lắp (Thị trường: 880.000đ/m²)' },
      { label: 'Màu khung nhôm', value: 'Trắng sứ, Ghi xám Xingfa, Nâu Cafe, Vân gỗ' },
      { label: 'Chế độ bảo hành', value: 'Bảo hành khung nhôm & phụ kiện 3 năm tận nhà' },
    ],
    articleParagraphs: [
      'Hình ảnh thực tế tại Xưởng Sản Xuất Rèm & Bạt Tuyến Hoa với hệ thống bàn gá lắp ráp cơ khí chính xác, kệ phôi nhôm định hình sơn tĩnh điện và máy ép nhiệt hiện đại chuyên gia công các dòng sản phẩm thế hệ mới: Vách Rèm Tổ Ong ngăn phòng điều hòa, Cửa Lưới Chống Muỗi xếp xích và Bạt Cuốn che nắng mưa.',
      'Nhờ tự chủ 100% khâu sản xuất tại xưởng không qua trung gian thương mại, Tuyến Hoa cung cấp mức giá gốc tận xưởng: Cửa lưới chống muỗi xếp gọn chỉ 550.000đ/m² (thị trường 750.000đ/m²) và Vách rèm tổ ong có lớp tráng bạc cách nhiệt bên trong chỉ 650.000đ/m² (thị trường 880.000đ/m²).',
      'Khi kéo ra, vách rèm tổ ong tạo thành bức tường kín khít giữ nhiệt điều hòa mát lạnh; khi không dùng có thể đẩy xếp gọn hoàn toàn về một bên chỉ dày 10cm, trả lại không gian thông thoáng tuyệt đối cho ngôi nhà.'
    ],
    facebookPostCopy:
      '🏭 [TRỰC TIẾP TẠI XƯỞNG TUYẾN HOA] VÁCH RÈM TỔ ONG NGĂN LẠNH ĐIỀU HÒA & CỬA LƯỚI CHỐNG MUỖI!\n' +
      '💰 BÁO GIÁ XUẤT XƯỞNG KHÔNG QUA TRUNG GIAN:\n' +
      '🔹 1. Cửa lưới chống muỗi xếp xích cao cấp: Chỉ 550.000đ / m² cả lắp (Giá thị trường: 750.000đ/m²).\n' +
      '🔹 2. Vách rèm tổ ong ngăn lạnh điều hòa (lõi tráng bạc 2 lớp): Chỉ 650.000đ / m² cả lắp (Giá thị trường: 880.000đ/m²).\n' +
      '🔹 3. Rèm cầu vồng & Rèm tổ ong lắp trên kính cản nắng: Chỉ 520.000đ / m².\n' +
      '--------------------------------------------\n' +
      '✅ Gia công chuẩn kích thước từng ô cửa trên dây chuyền hiện đại tại Xưởng Tuyến Hoa.\n' +
      '✅ Kéo ra ngăn lạnh điều hòa & chặn muỗi 100% – Xếp gọn sát tường cực kỳ thẩm mỹ!\n' +
      '📞 Gọi/Zalo kỹ thuật đo đạc tận nhà miễn phí: 0344.727.528 (Tuyến Hoa)',
  },

  {
    id: 'quy-trinh-7-buoc-dich-vu-che-nang-ngoc-tuyen-qt01',
    code: 'QT-NT-01',
    category: 'cong-trinh-video',
    categoryName: 'Showroom & Công Trình Thực Tế',
    title: 'Quy Trình 7 Bước Dịch Vụ Rèm - Mành - Bạt Che Nắng & Đại Lý Chăn Ga Gối Đệm Ngọc Tuyến – Tuyến Hoa',
    shortTitle: 'Quy Trình 7 Bước Rèm Bạt & Đại Lý Đệm Ngọc Tuyến',
    priceDisplay: 'Khảo Sát & Lắp 0đ',
    marketPriceRange: 'Đại lý cấp 1 Sông Hồng · Everhome · Everon · Kim Đoan',
    marketPriceNote: 'Ngọc Tuyến – Tuyến Hoa: Mang bóng mát và giấc ngủ trọn vẹn đến mọi nhà với quy trình 7 bước chuyên nghiệp, minh bạch từ khảo sát đến bảo hành.',
    marketPriceTiers: [
      {
        sizeOrOption: 'Bước 1 – 3: Khảo Sát Tận Nhà + Tư Vấn Mẫu + Đo Đạc Chính Xác',
        marketPrice: '200.000đ – 300.000đ',
        storePrice: 'MIỄN PHÍ 100%',
        note: 'Anh Tuyến trực tiếp mang mẫu đến tận công trình',
      },
      {
        sizeOrOption: 'Bước 4 – 7: Gia Công Tại Xưởng + Lắp Đặt Sạch Sẽ + Nghiệm Thu',
        marketPrice: 'Tính thêm công lắp 15%',
        storePrice: 'BAO TRỌN GÓI 0Đ',
        note: 'Bảo hành chu đáo 3 – 10 năm tận nhà',
      },
      {
        sizeOrOption: 'Đại Lý Đệm Sông Hồng · Everhome · Everon · Kim Đoan Chính Hãng',
        marketPrice: 'Giá niêm yết hãng',
        storePrice: 'CHIẾT KHẤU 20% – 30%',
        note: 'Đền gấp 10 lần nếu phát hiện hàng giả',
      },
    ],
    numericPrice: 600000,
    unitLabel: 'Quy trình 7 bước chuẩn mực – Phục vụ tận tâm từ A đến Z',
    standardDimensions: 'Chuyên Sông Hồng · Everhome · Everon · Kim Đoan · Rèm Mành Bạt Che Nắng',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/quy_trinh_7_buoc_ngoc_tuyen.webp',
    secondaryImages: [
      '/assets/aistudio/20261023_112551_27542eea.webp',
    ],
    highlightTag: 'Quy Trình 7 Bước Chuẩn · Đại Lý Cấp 1',
    summary:
      'Quy trình 7 bước vàng "Ngọc Tuyến: Rèm - Mành - Bạt Che Nắng – Mang bóng mát đến mọi nhà!" kết hợp hệ thống Cửa Hàng Chăn Ga Gối Đệm Ngọc Tuyến – Tuyến Hoa chuyên phân phối Sông Hồng, Everhome, Everon, Kim Đoan chính hãng.',
    visualAnnotations: [
      {
        label: 'Quy trình 7 bước thi công Rèm – Mành – Bạt Che Nắng',
        detail: '1. Khảo sát -> 2. Tư vấn chọn mẫu -> 3. Đo đạc -> 4. Báo giá -> 5. Gia công tại xưởng -> 6. Lắp đặt -> 7. Hoàn thiện & Bảo hành.',
      },
      {
        label: 'Đại lý chính hãng Sông Hồng – Everhome – Everon – Kim Đoan',
        detail: 'Cửa hàng mặt phố lớn trưng bày đầy đủ chăn ga gối đệm chính hãng với mức chiết khấu gốc 20% – 30%.',
      },
      {
        label: 'Một số điện thoại duy nhất phục vụ tận nơi: 0344.727.528',
        detail: 'Gọi hoặc nhắn Zalo 0344.727.528 là đội ngũ Ngọc Tuyến – Tuyến Hoa có mặt khảo sát và giao lắp ngay trong ngày.',
      },
    ],
    specs: [
      { label: 'Mã dịch vụ', value: 'QT-NT-01 (Quy Trình 7 Bước & Đại Lý Đệm Ngọc Tuyến)' },
      { label: 'Lĩnh vực 1', value: 'Rèm Vải (600k/m) · Rèm Cầu Vồng (520k/m²) · Rèm Tổ Ong (650k/m²) · Bạt Cuốn (220k/m²)' },
      { label: 'Lĩnh vực 2', value: 'Đại lý Chăn Ga Gối Đệm Sông Hồng, Everhome, Everon, Kim Đoan, Vikosan' },
      { label: 'Lĩnh vực 3', value: 'Màn Khung Inox 1,8m×2,0m (1.000.000đ/bộ) & Đặc sản Tương Ngọc Tuyến' },
      { label: 'Hotline / Zalo', value: '0344.727.528 (Anh Tuyến – Chợ Cháy, Ứng Hòa, Hà Nội)' },
    ],
    articleParagraphs: [
      'Với phương châm "Mang bóng mát và giấc ngủ êm ái đến mọi nhà", cơ sở Ngọc Tuyến – Tuyến Hoa chuẩn hóa Quy Trình 7 Bước Dịch Vụ Rèm – Mành – Bạt Che Nắng chuyên nghiệp: (1) Khảo sát thực tế hiện trạng nắng hướng Tây/mưa hắt -> (2) Tư vấn mẫu mã phù hợp kiến trúc -> (3) Đo đạc kích thước chính xác -> (4) Báo giá gốc tận xưởng không phát sinh -> (5) Cắt may & gia công tại xưởng -> (6) Lắp đặt nhanh gọn, sạch sẽ -> (7) Hoàn thiện nghiệm thu & bảo hành dài hạn.',
      'Song song với xưởng mành rèm và bạt che nắng, Cửa Hàng Chăn Ga Gối Đệm Ngọc Tuyến – Tuyến Hoa tự hào là đại lý phân phối chính thức các thương hiệu lớn: Sông Hồng, Everhome, Everon, Kim Đoan và Vikosan.',
      'Dù quý khách cần lắp 1 bộ rèm cửa sổ, 1 mái bạt tự cuốn ban công hay sắm trọn bộ chăn ga gối đệm cưới, đội ngũ Ngọc Tuyến – Tuyến Hoa đều phục vụ tận tâm từ A đến Z qua số Hotline/Zalo: 0344.727.528.'
    ],
    facebookPostCopy:
      '🌟 [DỊCH VỤ UY TÍN SỐ 1] QUY TRÌNH 7 BƯỚC RÈM – MÀNH – BẠT CHE NẮNG & ĐẠI LÝ ĐỆM NGỌC TUYẾN – TUYẾN HOA!\n' +
      '--------------------------------------------\n' +
      '🛠️ QUY TRÌNH 7 BƯỚC MANG BÓNG MÁT ĐẾN MỌI NHÀ:\n' +
      '1️⃣ Khảo sát tận nơi miễn phí -> 2️⃣ Tư vấn mẫu vải/bạt -> 3️⃣ Đo đạc chuẩn xác -> 4️⃣ Báo giá gốc tận xưởng -> 5️⃣ Gia công sắc nét -> 6️⃣ Lắp đặt sạch sẽ -> 7️⃣ Nghiệm thu & Bảo hành 3–5 năm!\n' +
      '--------------------------------------------\n' +
      '🛏️ ĐẠI LÝ CHĂN GA GỐI ĐỆM CHÍNH HÃNG (CHIẾT KHẤU 20% – 30%):\n' +
      '✅ Chuyên phân phối: SÔNG HỒNG – EVERHOME – EVERON – KIM ĐOAN – VIKOSAN.\n' +
      '✅ Đầy đủ Đệm bông ép, Đệm lò xo túi, Nệm cao su 100% thiên nhiên, Chiếu mây điều hòa (450k/bộ) & Màn khung (1Tr/bộ).\n' +
      '📞 Liên hệ ngay Hotline/Zalo: 0344.727.528 (Phục vụ tận nhà trong ngày)!',
  },

  // ===========================================================================
  // 1. BỘ SƯU TẬP MÀN KHUNG CAO CẤP 1.000.000Đ / BỘ (RỘNG 1,8M × DÀI 2,0M)
  // ===========================================================================
  {
    id: 'man-khung-xanh-duong-hoa-mai-mk01',
    code: 'MK-TH-01',
    category: 'man-khung-1tr',
    categoryName: 'Màn Khung 1 Triệu / Bộ (1,8m × 2m)',
    title: 'Màn Khung Cao Cấp Màu Xanh Dương Thêu Hoa Mai Trắng & Diềm Ren Vàng Đồng (Rộng 1,8m × Dài 2,0m)',
    shortTitle: 'Màn Khung Xanh Dương Thêu Hoa Mai (1,8m × 2m)',
    priceDisplay: '1.000.000đ / 1 bộ',
    marketPriceRange: 'Giá thị trường: 1.250.000đ – 1.400.000đ / bộ',
    marketPriceNote: 'Tiết kiệm ngay 250.000đ – 400.000đ/bộ so với giá thị trường. Đã bao gồm khung Inox + màn tuyn thêu hoa + công lắp tận nhà.',
    marketPriceTiers: [
      {
        sizeOrOption: 'Giường 1,6m × 2,0m (Trọn bộ khung + màn)',
        marketPrice: '1.150.000đ',
        storePrice: '950.000đ / bộ',
        note: 'Miễn phí lắp đặt tận giường',
      },
      {
        sizeOrOption: 'Giường 1,8m × 2,0m (Kích thước chuẩn phổ biến)',
        marketPrice: '1.300.000đ',
        storePrice: '1.000.000đ / bộ',
        note: 'Bán chạy số 1 – Đúng giá niêm yết',
      },
      {
        sizeOrOption: 'Giường đại 2,0m × 2,2m (Khung đại chịu lực)',
        marketPrice: '1.500.000đ',
        storePrice: '1.150.000đ / bộ',
        note: 'Đặt may theo kích thước giường lớn',
      },
    ],
    numericPrice: 1000000,
    unitLabel: '1 bộ hoàn thiện (Rộng 1,8m × Dài 2,0m)',
    standardDimensions: 'Rộng 1,8m × Dài 2,0m × Cao 2,15m',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/IMG_4550_18a407c3.webp',
    highlightTag: '1.000.000đ / Bộ (1,8m × 2,0m)',
    summary:
      'Mẫu màn khung ròng rọc cao cấp màu xanh biển dịu mát, đỉnh màn 2 tầng thêu nổi cành hoa mai trắng nhụy vàng kết hợp chân diềm ren dệt kim tuyến vàng đồng hoàng gia. Trọn gói 1.000.000đ/bộ chuẩn giường 1,8m × 2,0m.',
    visualAnnotations: [
      {
        label: 'Đỉnh màn & Diềm 2 tầng thêu nổi',
        detail: 'Thêu họa tiết cành hoa mai trắng 5 cánh nhụy vàng trên nền voan xanh biển, viền lượn sóng mềm mại.',
      },
      {
        label: 'Chân diềm ren vàng đồng hoàng gia',
        detail: 'Phối dải ren dệt hoa văn kim tuyến vàng đồng 2 lớp rủ đều, tôn vẻ sang trọng cho phòng ngủ.',
      },
      {
        label: 'Thân màn tuyn lạnh mắt nhỏ',
        detail: 'Vải tuyn sợi kép dai bền, mắt lưới siêu nhỏ chặn tuyệt đối muỗi và côn trùng nhưng vẫn thoáng khí.',
      },
      {
        label: 'Khung inox chịu lực chuẩn 1,8m × 2,0m',
        detail: 'Khung hợp kim / inox sáng bóng, buông rủ kín chân chiếu và vén gọn nhẹ nhàng sau khi ngủ dậy.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'MK-TH-01 (Xanh Dương Hoa Mai)' },
      { label: 'Giá thị trường chung', value: '1.250.000đ – 1.400.000đ / bộ' },
      { label: 'Giá bán tại Tuyến Hoa', value: '1.000.000đ / 1 bộ hoàn thiện (1,8m × 2,0m)' },
      { label: 'Kích thước chuẩn', value: 'Rộng 1,8m × Dài 2,0m (Cao 2,15m)' },
      { label: 'Chất liệu khung & vải', value: 'Khung Inox chống gỉ + Tuyn lạnh thêu hoa & ren vàng đồng' },
      { label: 'Bảo hành & Lắp đặt', value: 'Miễn phí lắp đặt tận nhà – Bảo hành khung 3 năm' },
    ],
    articleParagraphs: [
      'Màn Khung Xanh Dương Thêu Hoa Mai (Mã MK-TH-01) là mẫu màn khung bán chạy hàng đầu tại cửa hàng Tuyến Hoa dành cho giường đôi tiêu chuẩn Rộng 1,8m × Dài 2,0m. Trong khi giá thị trường hiện nay dao động từ 1.250.000đ – 1.400.000đ/bộ, cửa hàng Tuyến Hoa niêm yết giá gốc tận xưởng chỉ đúng 1.000.000đ / 1 bộ trọn gói.',
      'Điểm nhấn đắt giá của mẫu MK-TH-01 nằm ở phần diềm đỉnh màn 2 tầng: tầng trên thêu nổi những nhánh hoa mai trắng nhụy vàng thanh tao, tầng dưới phối dải ren hoa văn vàng đồng hoàng gia lượn sóng. Thân màn sử dụng chất vải tuyn lạnh sợi dẻo, không nhăn, không co rút khi giặt và ngăn muỗi tuyệt đối 100%.',
      'Hình ảnh thực tế được đội thợ Tuyến Hoa lắp đặt hoàn thiện tại phòng ngủ tầng 2 (cạnh lan can cầu thang inox), chân màn phủ dài chạm chiếu giúp bảo vệ giấc ngủ an toàn tuyệt đối cho cả gia đình.'
    ],
    facebookPostCopy:
      '💙 [BÀI ĐĂNG SỐ 1] MÀN KHUNG CAO CẤP MÀU XANH DƯƠNG THÊU HOA MAI (MÃ MK-TH-01)\n' +
      '💰 GIÁ THỊ TRƯỜNG: 1.250.000đ – 1.400.000đ / bộ\n' +
      '🔥 GIÁ TẠI TUYẾN HOA: CHỈ 1.000.000Đ / 1 BỘ (RỘNG 1,8M × DÀI 2,0M – BAO LẮP ĐẶT TẬN NHÀ)!\n' +
      '--------------------------------------------\n' +
      '📌 GHI CHÚ RÕ TỪNG CHI TIẾT SẢN PHẨM:\n' +
      '✔️ Kích thước: Rộng 1,8m × Dài 2,0m × Cao 2,15m (Có đủ cỡ 1,6m×2m giá 950k và 2m×2,2m giá 1.150k).\n' +
      '✔️ Đỉnh màn: May 2 tầng thêu nổi hoa mai trắng nhụy vàng phối chân ren vàng đồng hoàng gia cực sang.\n' +
      '✔️ Thân màn: Vải tuyn lạnh sợi kép mắt nhỏ siêu bền, thoáng mát, chống muỗi 100%.\n' +
      '✔️ Khung màn: Khung Inox chịu lực sáng bóng, kéo ròng rọc nhẹ nhàng, bảo hành 3 năm.\n' +
      '📞 Gọi/Zalo đặt lắp ngay: 0344.727.528 (Cửa hàng Tuyến Hoa – Ứng Hòa, Hà Nội)',
  },
  {
    id: 'man-khung-tim-hue-lang-man-mk02',
    code: 'MK-TH-02',
    category: 'man-khung-1tr',
    categoryName: 'Màn Khung 1 Triệu / Bộ (1,8m × 2m)',
    title: 'Màn Khung Gấp Gọn Màu Tím Huế Lãng Mạn Thêu Hoa Kem & Viền Ren Trắng (Rộng 1,8m × Dài 2,0m)',
    shortTitle: 'Màn Khung Tím Huế Lãng Mạn (1,8m × 2m)',
    priceDisplay: '1.000.000đ / 1 bộ',
    marketPriceRange: 'Giá thị trường: 1.250.000đ – 1.450.000đ / bộ',
    marketPriceNote: 'Mẫu màn phòng cưới bán chạy nhất. Giá tại Tuyến Hoa chỉ 1.000.000đ/bộ (1,8m × 2,0m), rẻ hơn thị trường 250.000đ – 450.000đ.',
    marketPriceTiers: [
      {
        sizeOrOption: 'Giường 1,6m × 2,0m (Màn khung tím phòng cưới)',
        marketPrice: '1.200.000đ',
        storePrice: '950.000đ / bộ',
        note: 'Bao gồm khung Inox & công lắp',
      },
      {
        sizeOrOption: 'Giường 1,8m × 2,0m (Chuẩn giường cưới đôi)',
        marketPrice: '1.350.000đ',
        storePrice: '1.000.000đ / bộ',
        note: 'Đồng giá ưu đãi đặc biệt',
      },
      {
        sizeOrOption: 'Giường đại 2,0m × 2,2m',
        marketPrice: '1.550.000đ',
        storePrice: '1.150.000đ / bộ',
        note: 'Bảo hành khung 3 năm tận nhà',
      },
    ],
    numericPrice: 1000000,
    unitLabel: '1 bộ hoàn thiện (Rộng 1,8m × Dài 2,0m)',
    standardDimensions: 'Rộng 1,8m × Dài 2,0m × Cao 2,15m',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/IMG_4551_a163b8cb.webp',
    highlightTag: '1.000.000đ / Bộ Phòng Cưới',
    summary:
      'Mẫu màn khung màu tím Huế mộng mơ chuyên dụng cho phòng cưới và phòng ngủ vợ chồng. Khung bắt tường trên cao gọn gàng, diềm thêu hoa hồng kem phối ren trắng 2 tầng, giá trọn bộ 1.000.000đ (Rộng 1,8m × Dài 2,0m).',
    visualAnnotations: [
      {
        label: 'Bát khung inox bắt tường chắc chắn',
        detail: 'Cố định vững chãi vào tường bằng vít nở inox, không vướng thành giường hay chân giường.',
      },
      {
        label: 'Diềm đỉnh màn thêu hoa hồng kem trên nền tím',
        detail: 'Họa tiết hoa lá thêu chỉ nổi sắc nét, kết hợp đường viền ren trắng tinh khôi chạy dọc khung.',
      },
      {
        label: 'Đai vén màn gọn sát góc tường',
        detail: 'Ban ngày vén gọn toàn bộ thân màn vào góc tường giúp phòng ngủ thoáng đãng, sang trọng.',
      },
      {
        label: 'Kích thước tiêu chuẩn 1,8m × 2,0m',
        detail: 'Vừa khít mọi mẫu giường gỗ và đệm bông ép kích thước 1m8 × 2m thông dụng.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'MK-TH-02 (Tím Huế Phòng Cưới)' },
      { label: 'Giá thị trường chung', value: '1.250.000đ – 1.450.000đ / bộ' },
      { label: 'Giá bán tại Tuyến Hoa', value: '1.000.000đ / 1 bộ hoàn thiện (1,8m × 2,0m)' },
      { label: 'Kích thước chuẩn', value: 'Rộng 1,8m × Dài 2,0m (Cao 2,15m)' },
      { label: 'Kiểu khung', value: 'Khung inox cao cấp gắn tường vén gọn góc' },
      { label: 'Màu sắc & Họa tiết', value: 'Tím Huế lãng mạn thêu hoa kem, phối ren trắng & chân bèo tím' },
    ],
    articleParagraphs: [
      'Màn Khung Tím Huế Lãng Mạn (Mã MK-TH-02) mang sắc tím dịu dàng, ấm áp, luôn là lựa chọn số 1 của các cặp đôi chuẩn bị cưới hỏi hoặc gia chủ yêu thích phong cách phòng ngủ lãng mạn. So với giá thị trường 1.250.000đ – 1.450.000đ/bộ, tại Tuyến Hoa trọn bộ kích thước Rộng 1,8m × Dài 2,0m có giá niêm yết chỉ 1.000.000đ/bộ.',
      'Phần khung được thiết kế thông minh gắn trực tiếp lên tường ở độ cao hợp lý, giúp không gian bên dưới hoàn toàn thông thoáng. Khi không buông màn, toàn bộ thân màn tuyn tím được gom gọn vào góc tường kèm đai buộc đồng màu như một chiếc rèm trang trí hoàng gia.',
      'Đỉnh màn được may 2 lớp bèo rủ mềm mại, điểm xuyết họa tiết hoa hồng kem thêu nổi và đường ren trắng uốn lượn tỉ mỉ từng đường kim mũi chỉ.'
    ],
    facebookPostCopy:
      '💜 [BÀI ĐĂNG SỐ 2] MÀN KHUNG TÍM HUẾ PHÒNG CƯỚI SANG TRỌNG (MÃ MK-TH-02)\n' +
      '💰 GIÁ THỊ TRƯỜNG: 1.250.000đ – 1.450.000đ / bộ\n' +
      '🔥 GIÁ TẠI TUYẾN HOA: ĐỒNG GIÁ 1.000.000Đ / 1 BỘ (RỘNG 1,8M × DÀI 2,0M)!\n' +
      '--------------------------------------------\n' +
      '📌 GHI CHÚ RÕ TỪNG CHI TIẾT SẢN PHẨM:\n' +
      '✔️ Kích thước chuẩn giường đôi: Rộng 1,8m × Dài 2,0m × Cao 2,15m.\n' +
      '✔️ Màu sắc: Tông tím Huế ngọt ngào, đỉnh màn thêu hoa kem nổi 3D phối ren trắng 2 tầng.\n' +
      '✔️ Thiết kế: Khung Inox bắt tường chắc chắn, ban ngày vén gọn sát góc tường cực thoáng đẹp.\n' +
      '✔️ Dịch vụ: Miễn phí mang mẫu và khoan lắp tận giường ngủ.\n' +
      '📞 Gọi/Zalo đặt lắp ngay: 0344.727.528 (Tuyến Hoa – Ứng Hòa, Hà Nội)',
  },
  {
    id: 'combo-man-khung-xanh-lam-rem-ghi-mk03',
    code: 'MK-TH-03',
    category: 'man-khung-1tr',
    categoryName: 'Màn Khung 1 Triệu / Bộ (1,8m × 2m)',
    title: 'Combo Màn Khung Xanh Lam Phối Ren Trắng (1.000.000đ/Bộ 1,8m × 2m) & Rèm Cửa Sổ Ghi Xám Cản Nắng (600.000đ/m)',
    shortTitle: 'Màn Khung Xanh Lam Ren Trắng & Rèm Cửa',
    priceDisplay: '1.000.000đ / 1 bộ',
    marketPriceRange: 'Giá thị trường: Màn khung 1,3Tr/bộ + Rèm vải 750k/m ngang',
    marketPriceNote: 'Đặt cả Màn khung + Rèm cửa sổ tiết kiệm trên 500.000đ/phòng so với giá thị trường.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Màn Khung Xanh Lam Ren Trắng (1,8m × 2,0m)',
        marketPrice: '1.300.000đ / bộ',
        storePrice: '1.000.000đ / bộ',
        note: 'Bao gồm khung Inox & công lắp đặt',
      },
      {
        sizeOrOption: '2. Rèm Vải Gấm Cản Nắng Cửa Sổ (Tính theo mét ngang)',
        marketPrice: '750.000đ – 850.000đ / m',
        storePrice: '600.000đ / m ngang',
        note: 'Đã gồm thanh suốt, khuyên ore & công lắp',
      },
      {
        sizeOrOption: '3. Trọn bộ phòng ngủ (1 Màn khung 1,8m×2m + Cửa sổ 2m)',
        marketPrice: '2.800.000đ',
        storePrice: '2.200.000đ / trọn bộ',
        note: 'Tiết kiệm ngay 600.000đ',
      },
    ],
    numericPrice: 1000000,
    unitLabel: '1 bộ màn khung 1,8m × 2,0m (Rèm cửa tính riêng 600k/m)',
    standardDimensions: 'Màn khung: Rộng 1,8m × Dài 2,0m | Rèm cửa sổ: May đo theo cửa',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/IMG_4552_1e188f79.webp',
    highlightTag: '1.000.000đ / Bộ + Rèm Cửa 600k/m',
    summary:
      'Công trình thực tế lắp đặt trọn bộ phòng ngủ: Màn khung xanh lam pastel phối chân ren trắng tinh khôi (1.000.000đ/bộ rộng 1,8m dài 2,0m) kết hợp Rèm vải ore màu ghi đậm cản nắng 100% cho cửa sổ (600.000đ/m ngang).',
    visualAnnotations: [
      {
        label: 'Màn khung xanh lam phối ren trắng (Bên trái)',
        detail: 'Giá 1.000.000đ/bộ (Rộng 1,8m × Dài 2,0m), diềm thêu hoa vàng nhạt phối chân ren trắng 2 lớp thanh lịch.',
      },
      {
        label: 'Rèm vải cửa sổ màu ghi than (Bên phải)',
        detail: 'Giá 600.000đ/m ngang cả lắp đặt, may ore sóng đều, kèm suốt trắng và núm vén gọn hai bên cửa sổ.',
      },
      {
        label: 'Phối màu nội thất hài hòa, mát mắt',
        detail: 'Sự kết hợp giữa sắc xanh lam dịu nhẹ của màn khung và màu ghi hiện đại của rèm cửa giúp phòng ngủ luôn mát mẻ.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'MK-TH-03 (Xanh Lam Phối Ren Trắng + Rèm Ghi)' },
      { label: 'Giá màn khung (1,8m×2m)', value: '1.000.000đ / bộ (Thị trường: 1.300.000đ/bộ)' },
      { label: 'Giá rèm cửa sổ đi kèm', value: '600.000đ / m ngang (Thị trường: 750.000đ – 850.000đ/m)' },
      { label: 'Chất liệu màn', value: 'Tuyn lạnh xanh lam pastel + Diềm thêu hoa + Chân ren trắng' },
      { label: 'Chất liệu rèm cửa', value: 'Vải gấm bố dệt 3 lớp cản sáng 100%, chống tia UV' },
      { label: 'Thi công thực tế', value: 'Đội ngũ Tuyến Hoa đo đạc và lắp đặt trọn gói trong 45 phút' },
    ],
    articleParagraphs: [
      'Hình ảnh thực tế công trình phòng ngủ được Tuyến Hoa thi công đồng bộ cả 2 hạng mục theo giá gốc tận xưởng: Bộ Màn Khung Xanh Lam Phối Ren Trắng (Mã MK-TH-03, giá 1.000.000đ/bộ kích thước Rộng 1,8m × Dài 2,0m) và Bộ Rèm Vải Cửa Sổ Màu Ghi Đậm (600.000đ/m ngang cả công lắp).',
      'Mẫu màn khung MK-TH-03 sở hữu tông màu xanh lam nhạt (Baby Blue) vô cùng trang nhã, phần diềm trên thêu hoa dây ánh vàng đồng nhẹ nhàng, chân diềm viền ren trắng sữa tạo cảm giác bồng bềnh, thư thái mỗi khi bước vào phòng.',
      'Ngay bên cạnh là cửa sổ khung sắt bảo vệ được lắp bộ rèm vải gấm màu ghi xám 2 cánh vén gọn hai bên, giúp gia chủ chủ động điều chỉnh ánh sáng và giữ nhiệt độ điều hòa mát lạnh suốt mùa hè.'
    ],
    facebookPostCopy:
      '🏡 [BÀI ĐĂNG SỐ 3] COMBO PHÒNG NGỦ ĐẸP MÊ LY: MÀN KHUNG XANH LAM REN TRẮNG + RÈM CỬA SỔ CẢN NẮNG!\n' +
      '💰 BÁO GIÁ CÔNG KHAI THEO THỊ TRƯỜNG:\n' +
      '🔹 1. Màn khung Xanh Lam phối ren trắng (Rộng 1,8m × Dài 2,0m): Chỉ 1.000.000đ / 1 bộ (Giá thị trường 1.300.000đ/bộ).\n' +
      '🔹 2. Rèm vải gấm cản nắng 100% màu ghi sang trọng: Chỉ 600.000đ / mét ngang hoàn thiện cả thanh treo & công lắp (Giá thị trường 750.000đ/m).\n' +
      '--------------------------------------------\n' +
      '✅ Vải tuyn lạnh mềm mịn, đỉnh thêu hoa phối chân ren trắng 2 lớp cực mát mắt.\n' +
      '✅ Miễn phí mang mẫu tận nhà đo đạc và lắp đặt hoàn thiện trong 45 phút!\n' +
      '📞 Gọi/Zalo ngay Tuyến Hoa: 0344.727.528!',
  },
  {
    id: 'combo-man-khung-xanh-com-dem-rem-mk04',
    code: 'MK-TH-04',
    category: 'man-khung-1tr',
    categoryName: 'Màn Khung 1 Triệu / Bộ (1,8m × 2m)',
    title: 'Combo 3 Món Phòng Ngủ: Màn Khung Xanh Cốm Viền Vàng (1.000.000đ/Bộ 1,8m × 2m) + Đệm Bông Ép Gấp 3 + Rèm Cửa',
    shortTitle: 'Màn Khung Xanh Cốm Hoàng Gia (1,8m × 2m)',
    priceDisplay: '1.000.000đ / 1 bộ',
    marketPriceRange: 'Giá thị trường trọn bộ 3 món: 4.800.000đ – 5.600.000đ',
    marketPriceNote: 'Sắm trọn bộ 3 món (Màn khung + Đệm bông ép + Rèm cửa) tại Tuyến Hoa tiết kiệm từ 800.000đ – 1.200.000đ so với mua lẻ ngoài thị trường.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Màn Khung Xanh Cốm Hoàng Gia (1,8m × 2,0m)',
        marketPrice: '1.350.000đ / bộ',
        storePrice: '1.000.000đ / bộ',
        note: 'Đỉnh thêu hoa văn vàng kim sang trọng',
      },
      {
        sizeOrOption: '2. Đệm Bông Ép Hàn Quốc Gấp 3 (1,8m × 2,0m × dày 9cm)',
        marketPrice: '2.890.000đ / tấm',
        storePrice: '2.150.000đ – 2.450.000đ',
        note: 'Chính hãng Vikosan / Sông Hồng bảo hành 5 năm',
      },
      {
        sizeOrOption: '3. Rèm Vải Cửa Sổ Cản Nắng 100% (Màu ghi xám)',
        marketPrice: '750.000đ / m ngang',
        storePrice: '600.000đ / m ngang',
        note: 'Trọn gói thanh treo & công lắp đặt',
      },
    ],
    numericPrice: 1000000,
    unitLabel: '1 bộ màn khung 1,8m × 2,0m (Đệm & Rèm tính theo kích thước)',
    standardDimensions: 'Màn khung: Rộng 1,8m × Dài 2,0m | Đệm bông ép gấp 3 | Rèm cửa sổ',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/IMG_4553_3bdc7af1.webp',
    highlightTag: 'Trọn Bộ 3 Món Phòng Ngủ',
    summary:
      'Bàn giao trọn gói 3 sản phẩm tại phòng ngủ khách hàng: (1) Màn khung xanh cốm phối ren vàng hoàng gia 1.000.000đ/bộ rộng 1,8m dài 2,0m; (2) Đệm bông ép gấp 3 kháng khuẩn nguyên nilon; (3) Rèm vải cửa sổ màu ghi xám 600.000đ/m ngang.',
    visualAnnotations: [
      {
        label: '1. Màn khung xanh cốm viền vàng (Góc trái trên)',
        detail: 'Giá 1.000.000đ/bộ (Rộng 1,8m × Dài 2,0m), màu xanh cốm ngọc bích mát dịu, diềm thêu vương miện vàng đồng.',
      },
      {
        label: '2. Đệm bông ép gấp 3 chính hãng (Bên dưới)',
        detail: 'Đệm bông ép Hàn Quốc gấp 3 tấm gọn gàng, nguyên đai nguyên kiện bọc nilon chống ẩm, bảo hành 5 năm.',
      },
      {
        label: '3. Rèm vải cửa sổ màu ghi đậm (Bên phải)',
        detail: 'Trọn gói 600.000đ/m ngang bao gồm thanh treo hợp kim trắng, khoen ore và đai vén gọn hai bên.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'MK-TH-04 (Xanh Cốm Hoàng Gia + Combo Đệm Rèm)' },
      { label: 'Giá màn khung (1,8m×2m)', value: '1.000.000đ / 1 bộ (Thị trường: 1.350.000đ/bộ)' },
      { label: 'Giá rèm cửa sổ', value: '600.000đ / mét ngang (Thị trường: 750.000đ/m)' },
      { label: 'Giá đệm bông ép gấp 3', value: '1.350.000đ – 2.450.000đ (Rẻ hơn thị trường 400k–600k)' },
      { label: 'Màu sắc màn khung', value: 'Xanh cốm (Xanh ngọc) phối diềm thêu hoa văn vàng kim' },
      { label: 'Ưu đãi combo', value: 'Miễn phí vận chuyển & công lắp đặt toàn bộ 3 món tận phòng ngủ' },
    ],
    articleParagraphs: [
      'Nếu anh chị đang hoàn thiện nhà mới hoặc sắm sửa phòng ngủ đồng bộ, bức ảnh thực tế mã MK-TH-04 chính là minh chứng rõ nét nhất cho dịch vụ "Trọn Gói Một Điểm Đến – Giá Tốt Nhất Thị Trường" của Cửa hàng Chăn Ga Gối Đệm & Mành Rèm Tuyến Hoa.',
      'Trong cùng một buổi sáng, đội thợ Tuyến Hoa đã bàn giao và lắp đặt hoàn chỉnh 3 hạng mục: Bộ Màn Khung Xanh Cốm Hoàng Gia kích thước Rộng 1,8m × Dài 2,0m (giá đúng 1.000.000đ/bộ), chiếc Đệm Bông Ép Gấp 3 chính hãng còn nguyên lớp bọc nilon bảo vệ (từ 1.350.000đ – 2.450.000đ tùy cỡ), và Bộ Rèm Vải Cản Nắng màu ghi xám lắp cho ô cửa sổ (600.000đ/m ngang).',
      'Màu xanh cốm ngọc bích của màn khung mang ý nghĩa phong thủy sinh sôi, bình an và tạo cảm giác dịu mắt ngay khi bước vào phòng.'
    ],
    facebookPostCopy:
      '💚 [BÀI ĐĂNG SỐ 4] BÀN GIAO TRỌN BỘ 3 MÓN PHÒNG NGỦ TẠI NHÀ KHÁCH HÀNG – BÁO GIÁ RÕ RÀNG!\n' +
      '--------------------------------------------\n' +
      '1️⃣ MÀN KHUNG XANH CỐM HOÀNG GIA (Rộng 1,8m × Dài 2,0m):\n' +
      '   👉 Giá Tuyến Hoa: 1.000.000đ / 1 bộ cả lắp (Giá thị trường: 1.350.000đ/bộ).\n' +
      '2️⃣ ĐỆM BÔNG ÉP HÀN QUỐC GẤP 3 CHÍNH HÃNG (Nguyên bọc nilon, bảo hành 5 năm):\n' +
      '   👉 Cỡ 1m2×1m9: 1.350.000đ | Cỡ 1m6×2m: 1.950.000đ – 2.150.000đ | Cỡ 1m8×2m: 2.250.000đ – 2.450.000đ.\n' +
      '3️⃣ RÈM VẢI CẢN NẮNG CỬA SỔ MÀU GHI XÁM:\n' +
      '   👉 Giá Tuyến Hoa: 600.000đ / mét ngang hoàn thiện cả thanh treo & công lắp.\n' +
      '--------------------------------------------\n' +
      '🚛 Miễn phí 100% xe chở và thợ lắp đặt tận phòng ngủ!\n' +
      '📞 Gọi/Zalo ngay Anh Tuyến: 0344.727.528!',
  },

  // ===========================================================================
  // 2. ĐẶC SẢN TƯƠNG NGỌC TUYẾN THỦ CÔNG TRUYỀN THỐNG ("TƯƠNG NGON TỪ TÂM")
  // ===========================================================================
  {
    id: 'chai-tuong-ngoc-tuyen-500ml-tnt01',
    code: 'TNT-500ML',
    category: 'tuong-ngoc-tuyen',
    categoryName: 'Tương Ngọc Tuyến Thủ Công',
    title: 'Tương Ngọc Tuyến Thủ Công Truyền Thống – Chai Thủy Tinh Cao Cấp 500ml ("Đậm Đà Hương Vị Việt")',
    shortTitle: 'Chai Tương Ngọc Tuyến Thủy Tinh 500ml',
    priceDisplay: '65.000đ / chai 500ml',
    marketPriceRange: 'Giá thị trường: 75.000đ – 90.000đ / chai thủy tinh 500ml',
    marketPriceNote: 'Ủ chượp chum sành truyền thống 100% tự nhiên, đóng chai thủy tinh dày có màng co niêm phong. Mua từ 2 chai chỉ còn 60.000đ/chai.',
    marketPriceTiers: [
      {
        sizeOrOption: '1 Chai Thủy Tinh Cao Cấp 500ml',
        marketPrice: '80.000đ',
        storePrice: '65.000đ / chai',
        note: 'Nắp vặn kim loại & tem niêm phong cổ chai',
      },
      {
        sizeOrOption: 'Combo Tiết Kiệm 2 Chai Thủy Tinh (2 × 500ml)',
        marketPrice: '160.000đ',
        storePrice: '120.000đ / 2 chai',
        note: 'Chỉ 60.000đ / chai',
      },
      {
        sizeOrOption: 'Thùng Gia Đình / Làm Quà 6 Chai (6 × 500ml)',
        marketPrice: '450.000đ',
        storePrice: '350.000đ / thùng 6 chai',
        note: 'Miễn phí giao hàng nội huyện',
      },
    ],
    numericPrice: 65000,
    unitLabel: '1 chai thủy tinh 500ml niêm phong an toàn',
    standardDimensions: 'Dung tích thực: 500ml (Chai thủy tinh dày cao cấp)',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/Bao_b__t__ng_Ng_c_Tuy_n_th__c_ng_b04e6f94.webp',
    highlightTag: '65.000đ / Chai Thủy Tinh 500ml',
    summary:
      'Đặc sản Tương Ngọc Tuyến ủ chượp thủ công truyền thống từ đậu tương tuyển chọn, nếp cái hoa vàng ủ mốc tự nhiên và muối sạch trong chum sành. Đóng chai thủy tinh 500ml nắp vặn niêm phong an toàn thực phẩm.',
    visualAnnotations: [
      {
        label: 'Nắp chai kim loại đen & Tem niêm phong cổ chai',
        detail: 'Đóng nắp kín khí kèm tem niêm phong "Ngọc Tuyến" dán dọc cổ chai, giữ trọn hương vị tự nhiên.',
      },
      {
        label: 'Nhãn chính diện "Ngọc Tuyến – Tương Đậm Đà Hương Vị Việt"',
        detail: 'In rõ hình bát tương sánh mịn, hạt đậu tương vàng óng, ớt tươi và số điện thoại đặt hàng 0344.727.528.',
      },
      {
        label: 'Nhãn phụ mặt sau minh bạch thông tin',
        detail: 'Ghi rõ thành phần tự nhiên lên men truyền thống, hướng dẫn bảo quản nơi khô ráo thoáng mát, ngày sản xuất & hạn dùng.',
      },
      {
        label: 'Chai thủy tinh cao cấp 500ml thân thiện môi trường',
        detail: 'Thủy tinh trong suốt nhìn rõ cốt tương nâu sậm sánh đặc bên trong, an toàn sức khỏe và tái sử dụng tiện lợi.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'TNT-500ML (Chai Thủy Tinh 500ml)' },
      { label: 'Giá thị trường', value: '75.000đ – 90.000đ / chai thủy tinh 500ml' },
      { label: 'Giá bán lẻ tại cơ sở', value: '65.000đ / 1 chai 500ml (Combo 2 chai: 120.000đ)' },
      { label: 'Thành phần chính', value: 'Đậu tương quê tuyển chọn, cơm nếp ủ mốc tự nhiên, muối tinh khiết' },
      { label: 'Quy trình sản xuất', value: 'Ủ chượp truyền thống trong chum sành phơi nắng tự nhiên nhiều tháng' },
      { label: 'Cách dùng ngon nhất', value: 'Chấm rau muống luộc, cà muối, thịt luộc, đậu phụ rán, bê thui, kho cá' },
    ],
    articleParagraphs: [
      'Bên cạnh các sản phẩm nội thất – chăn ga gối đệm – màn khung, gia đình Ngọc Tuyến còn gìn giữ và phát triển nghề làm tương thủ công truyền thống với thương hiệu "Tương Ngọc Tuyến – Tương Ngon, Đậm Vị Quê Nhà".',
      'Mỗi chai Tương Ngọc Tuyến 500ml (giá niêm yết 65.000đ/chai, mua 2 chai chỉ 120.000đ) là kết tinh của hạt đậu tương quê chắc mẩy rang chín thơm lừng, cơm nếp cái hoa vàng ủ lên mốc tự nhiên và ngâm ủ trong chum sành dưới nắng vàng suốt nhiều tháng trời. Thành phẩm có màu nâu hổ phách sậm, sóng sánh, vị ngọt hậu tự nhiên của đạm đậu nành và hương thơm nếp quê không lẫn vào đâu được.',
      'Sản phẩm được đóng trong chai thủy tinh 500ml sang trọng, có tem niêm phong cổ chai chắc chắn, cam kết 3 KHÔNG: Không chất bảo quản hóa học – Không phẩm màu công nghiệp – Không hương liệu tổng hợp.'
    ],
    facebookPostCopy:
      '🏺 [BÀI ĐĂNG SỐ 5] ĐẶC SẢN TƯƠNG NGỌC TUYẾN THỦ CÔNG TRUYỀN THỐNG – CHAI THỦY TINH 500ML!\n' +
      '💰 BẢNG GIÁ NIÊM YẾT RÕ RÀNG:\n' +
      '👉 Lẻ 1 chai thủy tinh 500ml: 65.000đ / chai (Giá thị trường 80.000đ).\n' +
      '👉 Combo 2 chai thủy tinh 500ml: 120.000đ (Chỉ 60k/chai).\n' +
      '👉 Thùng gia đình 6 chai 500ml: 350.000đ.\n' +
      '--------------------------------------------\n' +
      '🌱 100% Nguyên liệu tự nhiên: Đậu tương quê chắc mẩy + Cơm nếp cái hoa vàng ủ mốc nắng + Ủ chượp chum sành truyền thống.\n' +
      '🍶 Đóng chai thủy tinh 500ml nắp kín có tem niêm phong cổ chai sạch sẽ, sang trọng.\n' +
      '🥢 Chấm rau muống luộc, thịt luộc, đậu rán, bê thui hay kho cá đồng đều thơm nức mũi!\n' +
      '📞 Gọi/Zalo đặt hàng: 0344.727.528 (Ngọc Tuyến – Tương ngon từ tâm)',
  },
  {
    id: 'quy-trinh-9-buoc-tuong-ngoc-tuyen-tnt02',
    code: 'TNT-STORY-01',
    category: 'tuong-ngoc-tuyen',
    categoryName: 'Tương Ngọc Tuyến Thủ Công',
    title: 'Bảng Quy Trình 9 Bước Làm Tương Đậu Nành & Cơm Nếp Ủ Chum Sành Truyền Thống Ngọc Tuyến',
    shortTitle: 'Quy Trình 9 Bước Ủ Chượp Tương Đậu Nành',
    priceDisplay: '65.000đ / chai 500ml',
    marketPriceRange: 'Giá thị trường tương chum sành nguyên chất: 75.000đ – 90.000đ / chai',
    marketPriceNote: 'Sản xuất trực tiếp tại cơ sở Ngọc Tuyến không qua trung gian, cam kết chuẩn tương ủ chum sành phơi nắng tự nhiên.',
    marketPriceTiers: [
      {
        sizeOrOption: 'Chai Thủy Tinh 500ml (Khách mua lẻ ăn gia đình)',
        marketPrice: '80.000đ / chai',
        storePrice: '65.000đ / chai',
        note: 'Ủ đủ tháng, sánh đặc thơm ngọt',
      },
      {
        sizeOrOption: 'Combo 2 Chai Thủy Tinh 500ml',
        marketPrice: '160.000đ',
        storePrice: '120.000đ / 2 chai',
        note: 'Tiết kiệm 40.000đ',
      },
      {
        sizeOrOption: 'Khách lấy sỉ nhà hàng / quán ăn (Từ 10 chai trở lên)',
        marketPrice: '650.000đ',
        storePrice: '550.000đ / 10 chai',
        note: 'Liên hệ trực tiếp 0344.727.528',
      },
    ],
    numericPrice: 65000,
    unitLabel: 'Đặt mua chai 500ml (Quy trình chuẩn truyền thống)',
    standardDimensions: 'Bảng giới thiệu 9 công đoạn vàng làm tương Ngọc Tuyến',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/B_ng_Qu_ng_C_o_T__ng_Ng_c_Tuy_n__m__p_86dbb55c.webp',
    highlightTag: 'Quy Trình 9 Bước Truyền Thống',
    summary:
      'Bảng thuyết minh chi tiết 9 công đoạn làm nên giọt Tương Ngọc Tuyến: Từ cánh đồng đậu tương xanh mướt, tuyển chọn hạt đậu, ủ mốc cơm nếp trên nong tre, ngâm ủ trong chum sành lớn đến khi rót ra dòng tương sánh mịn.',
    visualAnnotations: [
      {
        label: 'Bước 1–3: Tuyển chọn đậu tương & Phơi mốc cơm nếp (Hàng trên)',
        detail: 'Chọn hạt đậu tương chắc mẩy từ cánh đồng quê; cơm nếp nấu chín trải nong tre phơi nắng tạo mốc tự nhiên.',
      },
      {
        label: 'Bước 4–6: Ủ chượp chum sành & Đóng chai thủy tinh (Hàng giữa)',
        detail: 'Đậu nành, mốc nếp và muối ủ trong chum sành lớn cho ra cốt tương nâu sậm sánh mịn, đóng chai thủy tinh 500ml.',
      },
      {
        label: 'Bước 7–9: Tròn vị bữa cơm gia đình & Cam kết chất lượng (Hàng dưới)',
        detail: 'Dùng chấm, nêm, kho, xào; cam kết 100% nguyên liệu tự nhiên, nắp kín an toàn thực phẩm. Liên hệ: 0344.727.528.',
      },
    ],
    specs: [
      { label: 'Mã bài viết', value: 'TNT-STORY-01 (Quy trình Tương Đậu Nành & Cơm Nếp)' },
      { label: 'Giá bán niêm yết', value: '65.000đ / chai 500ml (Combo 2 chai: 120.000đ)' },
      { label: 'Nguyên liệu cốt lõi', value: 'Đậu tương quê + Cơm nếp ủ mốc nắng + Muối biển sạch' },
      { label: 'Dụng cụ ủ chượp', value: '100% Chum sành nung già truyền thống đặt ngoài sân nắng' },
      { label: 'Bao bì đóng gói', value: 'Chai thủy tinh cao cấp 500ml có thể tái sử dụng' },
      { label: 'Số điện thoại đặt hàng', value: '0344.727.528 (Giao hàng tận nơi toàn quốc)' },
    ],
    articleParagraphs: [
      'Để làm ra một mẻ Tương Ngọc Tuyến chuẩn vị quê xưa, người thợ thủ công phải tuân thủ nghiêm ngặt quy trình 9 bước truyền thống được minh họa rõ nét trên bảng quy trình:',
      '1. Từ những cánh đồng đậu tương xanh mướt quê nhà -> 2. Tuyển chọn kỹ càng từng hạt đậu tương tròn mẩy, không sâu lép -> 3. Cơm nếp cái hoa vàng nấu chín, xới tơi trên nong tre phơi nắng nhẹ để lên mốc vàng tự nhiên – tinh túy tạo nên vị ngọt của tương.',
      '4. Đậu nành, cơm nếp ủ mốc và nước muối tinh khiết được ủ chượp trong hàng chục chiếc chum sành lớn dưới ánh nắng mặt trời -> 5. Sau thời gian ủ kỹ, tương chuyển màu nâu sậm, sánh đặc và dậy mùi thơm dịu -> 6. Đóng chai thủy tinh 500ml nắp kín sang trọng (giá chỉ 65.000đ/chai), đưa hương vị quê nhà đến mọi bữa cơm gia đình Việt.'
    ],
    facebookPostCopy:
      '🌾 [BÀI ĐĂNG SỐ 6] HÀNH TRÌNH 9 BƯỚC TỪ HẠT ĐẬU TƯƠNG & NẾP QUÊ ĐẾN CHAI TƯƠNG NGỌC TUYẾN THƠM NGON!\n' +
      '💰 GIÁ BÁN TẬN CƠ SỞ: 65.000đ / chai thủy tinh 500ml (Mua 2 chai chỉ 120.000đ)!\n' +
      '--------------------------------------------\n' +
      '1️⃣ Tuyển chọn hạt đậu tương chắc mẩy từ cánh đồng quê.\n' +
      '2️⃣ Cơm nếp nấu chín ủ mốc vàng tự nhiên trên nong tre.\n' +
      '3️⃣ Ủ chượp hoàn toàn trong chum sành phơi nắng tự nhiên cho ra giọt tương sánh mịn, đậm đà.\n' +
      '4️⃣ Đóng chai thủy tinh 500ml nắp kín an toàn thực phẩm – Không chất bảo quản!\n' +
      '📞 Đặt mua Tương Ngọc Tuyến chính gốc: 0344.727.528!',
  },
  {
    id: 'bang-quang-cao-tuong-ngoc-tuyen-bua-com-viet-tnt03',
    code: 'TNT-STORY-02',
    category: 'tuong-ngoc-tuyen',
    categoryName: 'Tương Ngọc Tuyến Thủ Công',
    title: 'Bảng Quảng Cáo Tương & Nước Chấm Cổ Truyền Ngọc Tuyến – Gắn Kết Yêu Thương Bữa Cơm Gia Đình Việt',
    shortTitle: 'Bảng Quảng Cáo Tương Ngọc Tuyến Gia Đình Việt',
    priceDisplay: '65.000đ / chai 500ml',
    marketPriceRange: 'Giá thị trường: 75.000đ – 90.000đ / chai 500ml',
    marketPriceNote: 'Gia vị truyền thống lành sạch cho cả gia đình 3 thế hệ. Giao hàng tận nơi khi đặt kèm Chăn ga gối đệm hoặc gửi bưu điện toàn quốc.',
    marketPriceTiers: [
      {
        sizeOrOption: '1 Chai Thủy Tinh Vuông Bo Góc 500ml',
        marketPrice: '80.000đ',
        storePrice: '65.000đ / chai',
        note: 'Đặt trên bàn ăn sang trọng, sạch sẽ',
      },
      {
        sizeOrOption: 'Combo Gia Đình 2 Chai 500ml',
        marketPrice: '160.000đ',
        storePrice: '120.000đ / 2 chai',
        note: 'Dùng chấm & kho cá cả tháng',
      },
      {
        sizeOrOption: 'Thùng 6 Chai Thủy Tinh 500ml',
        marketPrice: '450.000đ',
        storePrice: '350.000đ / 6 chai',
        note: 'Tặng kèm túi xách lịch sự',
      },
    ],
    numericPrice: 65000,
    unitLabel: 'Chai thủy tinh 500ml (Đặt sỉ & lẻ 0344.727.528)',
    standardDimensions: 'Chai thủy tinh 500ml – Thùng quà 6 chai / 12 chai',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/_nh_ChatGPT_14_17_01_23_thg_10__2026_0ef46668.webp',
    highlightTag: 'Đậm Đà Bữa Cơm Việt',
    summary:
      'Bảng hình ảnh quảng bá dòng sản phẩm Tương & Nước chấm truyền thống Ngọc Tuyến: Ủ chượp tự nhiên giữ trọn vị ngon nguyên bản, giúp các món chấm, nêm, kho, xào thêm đậm đà và gắn kết bữa cơm gia đình 3 thế hệ.',
    visualAnnotations: [
      {
        label: 'Ủ chượp truyền thống giữ trọn vị ngon',
        detail: 'Lên men hoàn toàn tự nhiên theo phương pháp cổ truyền, không dùng hóa chất thúc chín.',
      },
      {
        label: 'Thiết kế chai thủy tinh 500ml cầm vừa tay',
        detail: 'Kiểu dáng chai vuông bo góc sang trọng, đặt trên bàn ăn hay kệ bếp đều gọn đẹp, sạch sẽ.',
      },
      {
        label: 'Gia vị vàng cho món chấm, nêm, kho, xào',
        detail: 'Chỉ cần một bát tương Ngọc Tuyến thêm vài lát ớt tươi là cả mâm cơm gia đình thêm ấm cúng, tròn vị.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'TNT-STORY-02 (Tương Ngọc Tuyến Bữa Cơm Gia Đình)' },
      { label: 'Đơn giá niêm yết', value: '65.000đ / chai 500ml (Giá thị trường: 80.000đ/chai)' },
      { label: 'Tiêu chuẩn bao bì', value: 'Thủy tinh cao cấp an toàn thực phẩm – Nắp kín giữ trọn hương vị' },
      { label: 'Cam kết thương hiệu', value: '100% nguyên liệu tự nhiên – An toàn cho sức khỏe – Thân thiện môi trường' },
      { label: 'Liên hệ đặt hàng', value: '0344.727.528 (Ngọc Tuyến)' },
    ],
    articleParagraphs: [
      'Trong văn hóa ẩm thực người Việt, bát tương quê đặt giữa mâm cơm chính là sợi dây gắn kết các thế hệ ông bà, cha mẹ và con cháu. Hiểu rõ giá trị ấy, Tương Ngọc Tuyến luôn đặt chữ "Tâm" lên hàng đầu trong từng mẻ ủ chượp.',
      'Dù dùng để chấm trực tiếp với rau luộc, thịt ba chỉ luộc, đậu phụ rán giòn hay dùng làm gia vị ướp kho cá trắm, kho thịt, chỉ cần 2–3 thìa Tương Ngọc Tuyến là món ăn đã dậy lên màu nâu cánh gián óng ả cùng hương thơm quyến rũ.',
      'Mỗi chai thủy tinh 500ml (giá 65.000đ/chai) đều có nhãn nhận diện rõ ràng kèm số điện thoại 0344.727.528 để quý khách dễ dàng gọi đặt thêm bất cứ lúc nào.'
    ],
    facebookPostCopy:
      '🍲 [BÀI ĐĂNG SỐ 7] MÓN NGON THÊM TRÒN VỊ CÙNG TƯƠNG NGỌC TUYẾN – TƯƠNG NGON TỪ TÂM!\n' +
      '💰 GIÁ BÁN: 65.000đ / chai thủy tinh 500ml (Combo 2 chai: 120.000đ)!\n' +
      '--------------------------------------------\n' +
      '✨ Từng giọt tương sánh mịn, thơm lừng mùi đậu tương & nếp quê ủ chượp tự nhiên trong chum sành.\n' +
      '✨ Dùng để chấm rau luộc, thịt luộc, đậu rán, bê thui hoặc nêm kho cá đồng đều tuyệt vời.\n' +
      '✨ Chai thủy tinh 500ml nắp vặn kín khí, an toàn sức khỏe cho cả gia đình.\n' +
      '📞 Gọi/Zalo ngay: 0344.727.528 để đặt Tương Ngọc Tuyến giao tận nhà!',
  },
  {
    id: 'binh-tuong-ngoc-tuyen-luc-giac-qua-bieu-tnt04',
    code: 'TNT-GIFT-750',
    category: 'tuong-ngoc-tuyen',
    categoryName: 'Tương Ngọc Tuyến Thủ Công',
    title: 'Bình Tương Ngọc Tuyến Gia Truyền Dáng Lục Giác Chữ Thọ Bọc Giấy Kraft Thủ Công (Phiên Bản Quà Biếu 750ml)',
    shortTitle: 'Bình Tương Ngọc Tuyến Lục Giác Quà Biếu 750ml',
    priceDisplay: '120.000đ / bình 750ml',
    marketPriceRange: 'Giá thị trường quà biếu đặc sản: 150.000đ – 180.000đ / bình',
    marketPriceNote: 'Phiên bản bình thủy tinh lục giác chạm chữ Thọ cao cấp đựng cốt tương ủ trên 12 tháng. Giá tại cơ sở Ngọc Tuyến chỉ 120.000đ/bình.',
    marketPriceTiers: [
      {
        sizeOrOption: '1 Bình Thủy Tinh Lục Giác Chữ Thọ 750ml (Bọc giấy Kraft)',
        marketPrice: '150.000đ / bình',
        storePrice: '120.000đ / bình',
        note: 'Kèm thẻ bài vẽ chum tương thủ công',
      },
      {
        sizeOrOption: 'Set Quà Biếu Cặp Đôi 2 Bình Lục Giác (2 × 750ml)',
        marketPrice: '300.000đ / cặp',
        storePrice: '230.000đ / cặp 2 bình',
        note: 'Quà biếu thông gia, đối tác cực sang',
      },
      {
        sizeOrOption: 'Set Quà Biếu Đại Gia Đình 4 Bình Lục Giác',
        marketPrice: '600.000đ',
        storePrice: '440.000đ / 4 bình',
        note: 'Miễn phí vận chuyển tận nơi',
      },
    ],
    numericPrice: 120000,
    unitLabel: '1 bình thủy tinh lục giác 750ml khắc chữ Thọ',
    standardDimensions: 'Dung tích 750ml – Bình thủy tinh lục giác dập nổi + Nút gỗ bọc giấy Kraft',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_a02k7ha02k7ha02k_8ab38dbe.webp',
    highlightTag: '120.000đ / Bình Quà Biếu 750ml',
    summary:
      'Phiên bản đặc biệt "Tương Ngọc Tuyến Gia Truyền" đựng trong bình thủy tinh lục giác chạm nổi hoa văn chữ Thọ cổ điển, cổ bình bọc giấy Kraft buộc dây gai mộc mạc kèm thẻ treo thủ công và nhãn họa tiết trống đồng Đông Sơn.',
    visualAnnotations: [
      {
        label: 'Nút gỗ & Cổ bình bọc giấy Kraft buộc dây gai',
        detail: 'Đóng gói thủ công mộc mạc kèm thẻ treo vẽ hình 3 chum sành và dòng chữ thư pháp "Tương Ngọc Tuyến".',
      },
      {
        label: 'Thân bình thủy tinh lục giác dập nổi chữ Thọ',
        detail: 'Thủy tinh dày cao cấp chạm nổi hoa văn chữ Thọ truyền thống, tôn vinh sắc tương vàng nâu óng ả bên trong.',
      },
      {
        label: 'Nhãn giấy mỹ thuật in họa tiết Trống Đồng',
        detail: 'In dòng chữ thư pháp "Tương Ngọc Gia Truyền – 0344727528" sang trọng, thích hợp làm quà biếu người thân, đối tác.',
      },
    ],
    specs: [
      { label: 'Mã sản phẩm', value: 'TNT-GIFT-750 (Bình Lục Giác Quà Biếu)' },
      { label: 'Giá thị trường', value: '150.000đ – 180.000đ / bình 750ml' },
      { label: 'Giá tại Ngọc Tuyến', value: '120.000đ / 1 bình 750ml (Cặp 2 bình: 230.000đ)' },
      { label: 'Chất liệu bình', value: 'Thủy tinh lục giác dày dập nổi hoa văn chữ Thọ + Nắp gỗ kín khí' },
      { label: 'Chất lượng cốt tương', value: 'Cốt tương đầu ủ chum sành trên 12 tháng, sánh đặc, thơm ngọt đậm đà' },
      { label: 'Hotline đặt hàng', value: '0344.727.528 (Tương Ngọc Tuyến Gia Truyền)' },
    ],
    articleParagraphs: [
      'Đáp ứng nhu cầu tìm kiếm một món quà quê mộc mạc nhưng sang trọng, tinh tế để biếu tặng ông bà, thông gia hay bạn bè phương xa, cơ sở Ngọc Tuyến ra mắt phiên bản Bình Tương Ngọc Tuyến Gia Truyền Lục Giác Chữ Thọ (Mã TNT-GIFT-750) với giá chỉ 120.000đ/bình (giá thị trường 150.000đ – 180.000đ).',
      'Bên trong bình là phần cốt tương hạng nhất được tuyển chọn từ những chum sành ủ đủ nắng trên 12 tháng, sánh đặc và thơm lừng. Bên ngoài là chiếc bình thủy tinh lục giác chạm nổi chữ Thọ mang ý nghĩa chúc sức khỏe, trường thọ, cổ bình bọc giấy Kraft buộc dây thừng gai và gắn thẻ bài vẽ tay hình chum tương truyền thống.',
      'Đây là món quà quê hương vừa thiết thực, vừa chứa đựng trọn vẹn tấm lòng hiếu thảo và nét đẹp văn hóa ẩm thực truyền thống Việt Nam.'
    ],
    facebookPostCopy:
      '🎁 [BÀI ĐĂNG SỐ 8] PHIÊN BẢN QUÀ BIẾU ĐẶC BIỆT: BÌNH TƯƠNG NGỌC TUYẾN GIA TRUYỀN LỤC GIÁC CHỮ THỌ (750ML)!\n' +
      '💰 GIÁ THỊ TRƯỜNG: 150.000đ – 180.000đ / bình\n' +
      '🔥 GIÁ TẠI CƠ SỞ NGỌC TUYẾN: CHỈ 120.000Đ / 1 BÌNH 750ML (CẶP 2 BÌNH QUÀ BIẾU: 230.000Đ)!\n' +
      '--------------------------------------------\n' +
      '🏺 Bình thủy tinh lục giác dày dập nổi hoa văn chữ Thọ, cổ bọc giấy Kraft buộc dây gai thủ công cực sang.\n' +
      '🌾 Cốt tương đầu ủ chum sành trên 12 tháng sánh đặc, thơm ngọt đậm đà.\n' +
      '🎉 Món quà quê ý nghĩa biếu ông bà, bố mẹ, thông gia, đối tác phương xa.\n' +
      '📞 Gọi/Zalo đặt hàng ngay: 0344.727.528!',
  },

  // ===========================================================================
  // 3. CÔNG TRÌNH BIỆT THỰ THỰC TẾ, VIDEO NGHIỆM THU & XE GIAO LẮP NGỌC TUYẾN
  // ===========================================================================
  {
    id: 'video-nghiem-thu-rem-nha-so-20-ct01',
    code: 'VID-TH-20',
    category: 'cong-trinh-video',
    categoryName: 'Công Trình Thực Tế & Video',
    title: 'Video Thực Tế: Anh Tuyến Nghiệm Thu Rèm Cầu Vồng Phòng Khách (520k/m²) & Rèm Vải Gấm Thêu Cây Tùng (600k/m) Tại Nhà Số 20',
    shortTitle: 'Video Rèm Cầu Vồng & Rèm Vải Nhà Số 20',
    priceDisplay: '520.000đ / m²',
    marketPriceRange: 'Giá thị trường: Rèm vải thêu 750k–900k/m | Rèm cầu vồng 620k–700k/m²',
    marketPriceNote: 'Báo giá trực tiếp tại công trình nhà số 20: Rèm cầu vồng Hàn Quốc 520.000đ/m², Rèm vải gấm thêu cây tùng 600.000đ/m ngang cả lắp.',
    marketPriceTiers: [
      {
        sizeOrOption: '1. Rèm Cầu Vồng Hàn Quốc Cản Sáng (Phòng khách)',
        marketPrice: '620.000đ – 700.000đ / m²',
        storePrice: '520.000đ / m²',
        note: 'Lắp gọn lọt lòng cửa sổ sau ghế trường kỷ',
      },
      {
        sizeOrOption: '2. Rèm Vải Gấm Thêu Cây Tùng Xanh Ngọc (Phòng ngủ)',
        marketPrice: '750.000đ – 900.000đ / m ngang',
        storePrice: '600.000đ / m ngang',
        note: 'Trọn gói cả thanh treo, khuyên ore & công lắp',
      },
      {
        sizeOrOption: '3. Màn Khung Phòng Ngủ Giường Đôi (1,8m × 2,0m)',
        marketPrice: '1.300.000đ / bộ',
        storePrice: '1.000.000đ / bộ',
        note: 'Lắp đồng bộ cho phòng ngủ gia đình',
      },
    ],
    numericPrice: 600000,
    unitLabel: 'mét ngang hoàn thiện (Rèm vải) / m² (Rèm cầu vồng)',
    standardDimensions: 'Thi công trọn gói phòng khách & phòng ngủ nhà vườn số 20',
    mediaType: 'video',
    imageUrl: '/assets/aistudio/poster_video_cong_trinh_so_20.webp',
    videoUrl: '/assets/aistudio/20261024_105539_124c8af1.mp4',
    secondaryImages: [
      '/assets/aistudio/poster_video_cong_trinh_so_20.webp',
    ],
    highlightTag: 'Video Thực Tế Tại Nhà Khách',
    summary:
      'Video quay trực tiếp hành trình Anh Tuyến đến cổng nhà khách hàng số 20, kiểm tra và kéo thử hệ Rèm Cầu Vồng Hàn Quốc màu ghi than lắp sau bộ trường kỷ gỗ chạm rồng, cùng bộ Rèm Vải Gấm Thêu Cây Tùng xanh ngọc trong phòng ngủ.',
    visualAnnotations: [
      {
        label: 'Đầu video: Lối vào nhà vườn số 20',
        detail: 'Quay thực tế từ ngoài ngõ bước qua cổng mái ngói xanh số nhà 20 vào sân gạch đỏ của gia chủ.',
      },
      {
        label: 'Giữa video: Test Rèm Cầu Vồng Hàn Quốc phòng khách',
        detail: 'Anh Tuyến trực tiếp kéo dây điều chỉnh các dải sáng – tối của bộ rèm cầu vồng màu ghi than ngay sau bộ ghế gỗ chạm rồng.',
      },
      {
        label: 'Cuối video: Cận cảnh Rèm Vải Gấm Thêu Cây Tùng phòng ngủ',
        detail: 'Bộ rèm vải gấm màu xanh ngọc phối cổ kem thêu họa tiết hàng cây tùng & chiếc lá (Đồng giá 600.000đ/m ngang cả lắp).',
      },
    ],
    specs: [
      { label: 'Mã công trình', value: 'VID-TH-20 (Nhà vườn số 20 – Ứng Hòa)' },
      { label: 'Hạng mục 1 (Phòng khách)', value: '2 Bộ Rèm Cầu Vồng Hàn Quốc màu ghi than: 520.000đ/m² (Thị trường 650k/m²)' },
      { label: 'Hạng mục 2 (Phòng ngủ)', value: 'Rèm Vải Gấm Thêu Cây Tùng xanh ngọc: 600.000đ/m ngang cả lắp' },
      { label: 'Người trực tiếp nghiệm thu', value: 'Anh Tuyến – Chủ cơ sở Rèm & Màn Khung Tuyến Hoa' },
      { label: 'Thời gian bảo hành', value: '3 Năm tận nhà cho toàn bộ phụ kiện và vải rèm' },
    ],
    articleParagraphs: [
      'Không gì chân thực hơn những thước phim quay trực tiếp tại nhà khách hàng! Trong video công trình mã VID-TH-20, quý khách sẽ theo chân Anh Tuyến bước vào ngôi nhà vườn số 20 để nghiệm thu toàn bộ hệ thống rèm cửa vừa lắp đặt hoàn tất.',
      'Tại phòng khách trang trọng với bộ bàn ghế gỗ chạm rồng phượng và bức tranh chữ "Cha Mẹ", hai ô cửa sổ hai bên được lắp đặt hệ Rèm Cầu Vồng Hàn Quốc màu ghi xám lọt lòng khuôn cửa (đơn giá chỉ 520.000đ/m² so với giá thị trường 620.000đ – 700.000đ/m²). Chỉ với thao tác kéo nhẹ nhàng, các dải vải cản nắng và lưới xuyên sáng đan xen giúp điều tiết ánh sáng cực kỳ gọn gàng, không hề vướng vào thành ghế gỗ.',
      'Tiếp đó, tại phòng ngủ của gia đình, bộ Rèm Vải Gấm Thêu Cây Tùng màu xanh ngọc phối diềm kem sữa (trọn gói 600.000đ/m ngang cả công lắp đặt) tạo nên điểm nhấn tươi mát, cản nắng tuyệt đối và hài hòa với không gian nghỉ ngơi.'
    ],
    facebookPostCopy:
      '🎬 [BÀI ĐĂNG SỐ 9 - VIDEO THỰC TẾ] NGHIỆM THU RÈM CẦU VỒNG PHÒNG KHÁCH & RÈM VẢI GẤM THÊU CÂY TÙNG TẠI NHÀ SỐ 20!\n' +
      '💰 BÁO GIÁ MINH BẠCH THEO THỊ TRƯỜNG:\n' +
      '✅ 1. Rèm cầu vồng Hàn Quốc phòng khách (Màu ghi than sang trọng): Chỉ 520.000đ / m² cả lắp (Giá thị trường 650.000đ/m²).\n' +
      '✅ 2. Rèm vải gấm xanh ngọc thêu họa tiết Cây Tùng phòng ngủ: Đồng giá 600.000đ / mét ngang hoàn thiện cả thanh treo & công lắp (Giá thị trường 800.000đ/m).\n' +
      '--------------------------------------------\n' +
      '🛠️ Anh Tuyến trực tiếp khảo sát, lắp đặt và bảo hành 3 năm tận nhà.\n' +
      '📞 Gọi/Zalo ngay Anh Tuyến: 0344.727.528 để được mang mẫu tư vấn miễn phí!',
  },
  {
    id: 'video-rem-tu-dong-anh-tuyen-gioi-thieu-ct02',
    code: 'VID-TH-40',
    category: 'cong-trinh-video',
    categoryName: 'Công Trình Thực Tế & Video',
    title: 'Video Giới Thiệu: Hệ Rèm Vải 2 Lớp Âm Trần Phòng Khách Hiện Đại (850k/m) & Chia Sẻ Trực Tiếp Từ Anh Tuyến',
    shortTitle: 'Video Rèm Vải 2 Lớp Âm Trần Phòng Khách',
    priceDisplay: '850.000đ / m ngang',
    marketPriceRange: 'Giá thị trường rèm 2 lớp âm trần: 1.050.000đ – 1.350.000đ / m ngang',
    marketPriceNote: 'Thi công chuẩn âm trần thạch cao khách sạn 5 sao: Rèm 1 lớp 600.000đ/m ngang, Rèm 2 lớp (Vải gấm + Voan trắng) chỉ 850.000đ/m ngang.',
    marketPriceTiers: [
      {
        sizeOrOption: 'Rèm Vải Gấm Cản Nắng 1 Lớp (Đủ màu)',
        marketPrice: '750.000đ / m ngang',
        storePrice: '600.000đ / m ngang',
        note: 'Cả thanh treo & công lắp hoàn thiện',
      },
      {
        sizeOrOption: 'Hệ Rèm Vải 2 Lớp Âm Trần (1 lớp vải chính + 1 lớp voan trắng)',
        marketPrice: '1.150.000đ / m ngang',
        storePrice: '850.000đ / m ngang',
        note: 'Bao gồm 2 đường ray trượt êm âm trần',
      },
      {
        sizeOrOption: 'Nâng cấp Động cơ Rèm Tự Động điều khiển Remote / Điện thoại',
        marketPrice: '3.800.000đ / bộ motor',
        storePrice: '2.850.000đ / bộ motor',
        note: 'Bảo hành động cơ 3 năm chính hãng',
      },
    ],
    numericPrice: 600000,
    unitLabel: 'mét ngang hoàn thiện trọn gói',
    standardDimensions: 'Lắp âm trần thạch cao full tường phòng khách hiện đại',
    mediaType: 'video',
    imageUrl: '/assets/aistudio/poster_video_anh_tuyen_rem_tu_dong.webp',
    videoUrl: '/assets/aistudio/f03efb8a2a264f82b668b69ba4ffc276_7aa20115.mov',
    secondaryImages: [
      '/assets/aistudio/poster_video_anh_tuyen_rem_tu_dong.webp',
    ],
    highlightTag: 'Video Chia Sẻ Từ Chủ Tiệm',
    summary:
      'Video giới thiệu không gian phòng khách chung cư – biệt thự hiện đại lắp đặt hệ rèm vải 2 lớp (vải cản nắng màu ghi sáng + voan trắng xuyên sáng) âm trần thạch cao có đèn hắt và phần chia sẻ trực tiếp của Anh Tuyến.',
    visualAnnotations: [
      {
        label: 'Hệ rèm vải 2 lớp âm trần thạch cao',
        detail: 'Lớp vải chính màu ghi sáng vén hai bên kết hợp lớp voan lụa trắng rủ mềm mại từ trần kịch sàn.',
      },
      {
        label: 'Đồng bộ nội thất Sofa & Kệ Tivi vách đá',
        detail: 'Tông màu ghi kem của rèm hòa quyện hoàn hảo với bộ sofa góc, quạt trần gỗ và ánh đèn LED âm trần ấm áp.',
      },
      {
        label: 'Anh Tuyến trực tiếp tư vấn & cam kết chất lượng',
        detail: 'Chủ cơ sở Tuyến Hoa trực tiếp chia sẻ tâm huyết nghề rèm và cam kết bảo hành uy tín với bà con.',
      },
    ],
    specs: [
      { label: 'Mã video', value: 'VID-TH-40 (Rèm Vải 2 Lớp Phòng Khách & Lời Chào Chủ Tiệm)' },
      { label: 'Kiểu rèm', value: 'Rèm vải 2 lớp (1 lớp vải gấm cản nắng + 1 lớp voan lụa trắng)' },
      { label: 'Giá thị trường', value: '1.050.000đ – 1.350.000đ / m ngang (Rèm 2 lớp)' },
      { label: 'Đơn giá tại Tuyến Hoa', value: '600.000đ/m ngang (Rèm 1 lớp) | 850.000đ/m ngang (Rèm 2 lớp)' },
      { label: 'Nâng cấp tự động', value: 'Hỗ trợ lắp động cơ rèm tự động điều khiển qua Remote / Smartphone' },
    ],
    articleParagraphs: [
      'Trong video mã VID-TH-40, quý khách có thể chiêm ngưỡng vẻ đẹp sang trọng của hệ Rèm Vải 2 Lớp lắp âm trần thạch cao cho không gian phòng khách hiện đại có vách tivi giả đá và đèn LED hắt trần.',
      'Lớp voan trắng bên trong giúp lọc ánh nắng chói chang thành luồng sáng dịu nhẹ và giữ sự riêng tư cho phòng khách vào ban ngày, trong khi lớp vải chính màu ghi sáng hai bên sẵn sàng kéo kín để cản nắng 100% khi cần nghỉ ngơi hoặc xem phim. Giá thi công trọn gói rèm 2 lớp tại Tuyến Hoa chỉ 850.000đ/m ngang (tiết kiệm 250.000đ – 400.000đ/m so với giá thị trường).',
      'Đặc biệt, phần cuối video là hình ảnh Anh Tuyến – người trực tiếp đo đạc, kiểm tra chất lượng và bảo hành từng bộ rèm, bộ màn khung cho khách hàng gần xa.'
    ],
    facebookPostCopy:
      '🌟 [BÀI ĐĂNG SỐ 10 - VIDEO] KHÔNG GIAN PHÒNG KHÁCH ĐẲNG CẤP VỚI HỆ RÈM VẢI 2 LỚP ÂM TRẦN TUYẾN HOA!\n' +
      '💰 BẢNG GIÁ RÕ RÀNG SO VỚI THỊ TRƯỜNG:\n' +
      '👉 Rèm vải gấm cản nắng 1 lớp: 600.000đ / m ngang cả lắp (Thị trường 750.000đ/m).\n' +
      '👉 Rèm vải 2 lớp âm trần (Vải chính + Voan lụa trắng): 850.000đ / m ngang cả lắp (Thị trường 1.150.000đ/m).\n' +
      '--------------------------------------------\n' +
      '✨ Sóng rèm suôn thẳng kịch sàn, cản nắng cách nhiệt tuyệt đối.\n' +
      '✨ Anh Tuyến trực tiếp tư vấn, đo đạc và bảo hành 3 năm tận nhà.\n' +
      '📞 Gọi/Zalo ngay: 0344.727.528!',
  },
  {
    id: 'cong-trinh-biet-thu-tan-co-dien-ho-koi-ct03',
    code: 'CT-BT-01',
    category: 'cong-trinh-video',
    categoryName: 'Công Trình Thực Tế & Video',
    title: 'Công Trình Trọn Gói Biệt Thự Tân Cổ Điển 3 Tầng Hồ Cá Koi: Lắp Rèm Vải 2 Lớp & Màn Khung Phòng Ngủ (1Tr/Bộ)',
    shortTitle: 'Trọn Gói Rèm & Màn Khung Biệt Thự 3 Tầng',
    priceDisplay: '600.000đ / m ngang',
    marketPriceRange: 'Giá thị trường trọn gói biệt thự: 35.000.000đ – 50.000.000đ',
    marketPriceNote: 'Thi công trọn gói toàn bộ rèm cửa 3 tầng & màn khung 4 phòng ngủ tại xưởng Tuyến Hoa giúp gia chủ tiết kiệm từ 7.000.000đ – 12.000.000đ.',
    marketPriceTiers: [
      {
        sizeOrOption: 'Rèm Vải Gấm 1 Lớp Cửa Sổ & Ban Công',
        marketPrice: '750.000đ / m ngang',
        storePrice: '600.000đ / m ngang',
        note: 'Bao gồm thanh treo & công lắp đặt',
      },
      {
        sizeOrOption: 'Rèm Vải 2 Lớp Hoàng Gia Đại Sảnh Phòng Khách',
        marketPrice: '1.200.000đ / m ngang',
        storePrice: '850.000đ / m ngang',
        note: 'Vải gấm kem vàng + Voan lụa cao cấp',
      },
      {
        sizeOrOption: 'Màn Khung Phòng Ngủ Giường Đôi (1,8m × 2,0m)',
        marketPrice: '1.350.000đ / bộ',
        storePrice: '1.000.000đ / bộ',
        note: 'Giảm thêm 50.000đ/bộ khi lắp từ 2 phòng',
      },
    ],
    numericPrice: 1000000,
    unitLabel: 'Trọn gói Rèm cửa & Màn khung biệt thự',
    standardDimensions: 'Full hệ thống cửa 3 tầng + 4 phòng ngủ giường 1,8m × 2,0m',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_ft96peft96peft96_a2a207a7.webp',
    highlightTag: 'Công Trình Biệt Thự Tiêu Biểu',
    summary:
      'Phối cảnh & phương án thi công trọn gói toàn bộ rèm cửa hoàng gia và màn khung phòng ngủ cho công trình biệt thự tân cổ điển 3 tầng có sân vườn hồ cá Koi và giàn hoa giấy.',
    visualAnnotations: [
      {
        label: 'Hệ rèm cửa sổ & cửa ban công tầng 1 – tầng 2',
        detail: 'Lắp đặt rèm vải gấm 2 lớp màu kem vàng đồng bộ với kiến trúc phào chỉ tân cổ điển nhìn từ mặt tiền.',
      },
      {
        label: 'Phòng khách đại sảnh tầng 1',
        detail: 'Kết hợp sofa da tân cổ điển với hệ rèm vải cản sáng 100% đơn giá 600.000đ/m ngang (1 lớp) – 850.000đ/m (2 lớp).',
      },
      {
        label: '4 Phòng ngủ lắp Màn khung 1.000.000đ/bộ (1,8m × 2,0m)',
        detail: 'Trang bị trọn bộ màn khung ròng rọc / gấp gọn cao cấp cho các giường đôi 1,8m × 2,0m trên tầng 2 và tầng 3.',
      },
    ],
    specs: [
      { label: 'Mã công trình', value: 'CT-BT-01 (Biệt Thự Tân Cổ Điển 3 Tầng Hồ Cá Koi)' },
      { label: 'Đơn giá rèm cửa biệt thự', value: '600.000đ/m ngang (1 lớp) – 850.000đ/m ngang (2 lớp)' },
      { label: 'Đơn giá màn khung 1,8m×2m', value: '1.000.000đ / 1 bộ hoàn thiện' },
      { label: 'Ưu đãi công trình lớn', value: 'Chiết khấu trực tiếp 5% – 10% khi làm trọn gói cả nhà mới' },
    ],
    articleParagraphs: [
      'Với các công trình biệt thự tân cổ điển 2–3 tầng, việc lựa chọn màu sắc rèm cửa nhìn từ mặt tiền bên ngoài lẫn từ không gian nội thất bên trong đóng vai trò quyết định đến vẻ sang trọng của toàn bộ ngôi nhà.',
      'Trong phương án thi công mã CT-BT-01, Tuyến Hoa sử dụng dòng rèm vải gấm kem vàng vén hai bên cho các ô cửa sổ nhôm kính lớn mặt tiền (đơn giá 600.000đ/m ngang cho rèm 1 lớp, 850.000đ/m ngang cho rèm 2 lớp), tạo sự cân đối hài hòa với hệ cột phào chỉ và hồ cá Koi sân vườn.',
      'Toàn bộ các phòng ngủ bên trong đều được lắp đặt Màn Khung Cao Cấp kích thước chuẩn Rộng 1,8m × Dài 2,0m (đơn giá 1.000.000đ/bộ) giúp không gian nghỉ ngơi vừa sang trọng như cung điện vừa bảo vệ sức khỏe tuyệt đối.'
    ],
    facebookPostCopy:
      '🏰 [BÀI ĐĂNG SỐ 11] THI CÔNG TRỌN GÓI RÈM CỬA HOÀNG GIA & MÀN KHUNG CHO BIỆT THỰ TÂN CỔ ĐIỂN 3 TẦNG!\n' +
      '💰 BÁO GIÁ TẬN XƯỞNG RẺ HƠN THỊ TRƯỜNG 20%:\n' +
      '✨ 1. Rèm vải cản nắng 100% (1 lớp): 600.000đ / m ngang cả công lắp đặt (Thị trường 750k/m).\n' +
      '✨ 2. Hệ rèm vải 2 lớp hoàng gia (Vải gấm + Voan lụa): 850.000đ / m ngang cả lắp (Thị trường 1.200k/m).\n' +
      '✨ 3. Màn khung phòng ngủ chuẩn giường 1,8m × 2,0m: Chỉ 1.000.000đ / 1 bộ!\n' +
      '🎁 Chiết khấu thêm 5% – 10% khi nhận thi công trọn gói nhà mới, biệt thự.\n' +
      '📞 Hotline khảo sát & báo giá tận nơi: 0344.727.528!',
  },
  {
    id: 'khao-sat-thuc-te-biet-thu-trang-cho-ngam-ct04',
    code: 'CT-BT-02',
    category: 'cong-trinh-video',
    categoryName: 'Công Trình Thực Tế & Video',
    title: 'Khảo Sát Đo Đạc Thực Tế Biệt Thự Tân Cổ Điển Trắng Đang Hoàn Thiện Tại Chợ Ngăm, Đại Cường, Ứng Hòa',
    shortTitle: 'Khảo Sát Biệt Thự Trắng (Chợ Ngăm, Ứng Hòa)',
    priceDisplay: '600.000đ / m ngang',
    marketPriceRange: 'Giá thị trường: Khảo sát + Rèm vải 750.000đ – 950.000đ / m ngang',
    marketPriceNote: 'Miễn phí 100% công khảo sát và tư vấn chừa hộc thạch cao âm trần từ khi nhà đang sơn bả. Cam kết giữ giá ưu đãi 600.000đ/m ngang đến ngày tân gia.',
    marketPriceTiers: [
      {
        sizeOrOption: 'Chi phí khảo sát & Tư vấn hộc rèm âm trần tại công trình',
        marketPrice: '200.000đ – 300.000đ',
        storePrice: 'MIỄN PHÍ 100%',
        note: 'Anh Tuyến trực tiếp đo đạc tận nơi',
      },
      {
        sizeOrOption: 'Rèm Vải Gấm Cản Nắng Cao Cấp (Đặt trước giữ giá)',
        marketPrice: '750.000đ / m ngang',
        storePrice: '600.000đ / m ngang',
        note: 'Bao gồm phụ kiện & công lắp đặt',
      },
      {
        sizeOrOption: 'Màn Khung Inox Phòng Ngủ (1,8m × 2,0m)',
        marketPrice: '1.350.000đ / bộ',
        storePrice: '1.000.000đ / bộ',
        note: 'Lắp gọn ngay trước ngày nhập trạch',
      },
    ],
    numericPrice: 600000,
    unitLabel: 'mét ngang rèm (Đặt lịch đo trước khi sơn hoàn thiện)',
    standardDimensions: 'Khảo sát hộc rèm âm trần & kích thước cửa biệt thự thực tế',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/20261023_112522_44728187.webp',
    secondaryImages: [
      '/assets/aistudio/20261023_112522_44728187.webp',
      '/assets/aistudio/20261023_112551_27542eea.webp',
      '/assets/aistudio/20261023_112553_6ffdc042.webp',
    ],
    highlightTag: 'Khảo Sát Công Trình Thực Tế',
    summary:
      'Hình ảnh thực tế Anh Tuyến có mặt tại công trình biệt thự tân cổ điển trắng đang hoàn thiện (đắp hoa văn cột trụ, ốp gạch chân tường) tại khu vực Chợ Ngăm, Đại Cường, Ứng Hòa để đo đạc kích thước hộc rèm âm trần và phòng ngủ.',
    visualAnnotations: [
      {
        label: 'Kiểm tra cốt trần thạch cao & Hộc rèm âm trần',
        detail: 'Tư vấn thợ thạch cao chừa khe rèm rộng 18cm–22cm (cho rèm 2 lớp) ngay từ giai đoạn đang hoàn thiện thô.',
      },
      {
        label: 'Đo kích thước lọt lòng & phủ bì cửa sổ mặt tiền',
        detail: 'Đo chuẩn từng milimet để gia công rèm vải 600.000đ/m ngang và màn khung 1.000.000đ/bộ (1,8m × 2,0m) kịp ngày tân gia.',
      },
      {
        label: 'Hệ cột trụ đắp phù điêu tân cổ điển trắng',
        detail: 'Không gian kiến trúc bề thế đòi hỏi các mẫu rèm vải gấm dày dặn, sóng rèm suôn thẳng từ trần xuống sàn.',
      },
    ],
    specs: [
      { label: 'Mã khảo sát', value: 'CT-BT-02 (Biệt Thự Trắng Chợ Ngăm – Đại Cường – Ứng Hòa)' },
      { label: 'Giai đoạn khảo sát', value: 'Khi công trình đang hoàn thiện trần thạch cao, sơn bả và ốp lát' },
      { label: 'Chi phí khảo sát', value: 'Miễn phí 100% đo đạc và mang quyển mẫu vải tận công trình' },
      { label: 'Báo giá cam kết', value: 'Rèm vải 600.000đ/m ngang | Màn khung 1,8m×2m: 1.000.000đ/bộ' },
    ],
    articleParagraphs: [
      'Kinh nghiệm vàng cho các gia chủ đang xây nhà mới hoặc biệt thự tân cổ điển: Hãy gọi đội kỹ thuật Rèm Tuyến Hoa đến khảo sát ngay khi công trình đang đóng trần thạch cao và sơn bả (như hình ảnh thực tế tại công trình biệt thự trắng mã CT-BT-02).',
      'Việc khảo sát sớm giúp Anh Tuyến trực tiếp hướng dẫn đội thợ thạch cao chừa kích thước hộc rèm âm trần chuẩn xác (rộng 15cm cho rèm 1 lớp, 20cm–22cm cho rèm 2 lớp) và đi sẵn nguồn điện chờ nếu gia chủ muốn lắp rèm tự động thông minh.',
      'Ngay khi gia chủ dọn vệ sinh chuẩn bị nhập trạch, toàn bộ rèm cửa (600.000đ/m ngang) và màn khung giường ngủ (1.000.000đ/bộ rộng 1,8m dài 2,0m) đã được may đo hoàn chỉnh, chỉ mất 1 buổi lắp đặt là ngôi nhà lộng lẫy đón khách tân gia.'
    ],
    facebookPostCopy:
      '📐 [BÀI ĐĂNG SỐ 12] KHẢO SÁT TRỰC TIẾP CÔNG TRÌNH BIỆT THỰ TÂN CỔ ĐIỂN ĐANG HOÀN THIỆN TẠI ỨNG HÒA!\n' +
      '💡 Gia chủ đang xây nhà mới hãy gọi ngay Anh Tuyến để được tư vấn chừa hộc rèm âm trần thạch cao chuẩn đẹp hoàn toàn MIỄN PHÍ.\n' +
      '💰 BẢNG GIÁ CAM KẾT KHÔNG PHÁT SINH:\n' +
      '✅ Rèm vải cản nắng trọn gói: 600.000đ / m ngang cả lắp (Thị trường 750.000đ/m).\n' +
      '✅ Rèm vải 2 lớp âm trần: 850.000đ / m ngang cả lắp.\n' +
      '✅ Màn khung phòng ngủ 1,8m × 2,0m: 1.000.000đ / 1 bộ.\n' +
      '📞 Hotline khảo sát miễn phí: 0344.727.528!',
  },
  {
    id: 'khu-pho-thuong-mai-chan-ga-goi-dem-cho-ngam-ct05',
    code: 'CT-BT-03',
    category: 'cong-trinh-video',
    categoryName: 'Công Trình Thực Tế & Video',
    title: 'Hình Ảnh Thực Tế Cửa Hàng Chăn Ga Gối Đệm & Công Trình Biệt Thự Trắng Tại Khu Vực Chợ Ngăm – Ứng Hòa',
    shortTitle: 'Cửa Hàng Chăn Ga Gối Đệm & Rèm Ứng Hòa',
    priceDisplay: '1.350.000đ / tấm đệm',
    marketPriceRange: 'Giá thị trường: Đệm bông ép 1,65Tr – 3,45Tr | Màn khung 1,3Tr',
    marketPriceNote: 'Phân phối trực tiếp tại cửa hàng khu vực Chợ Cháy – Chợ Ngăm, Ứng Hòa với mức chiết khấu 20% – 30% so với giá niêm yết hãng.',
    marketPriceTiers: [
      {
        sizeOrOption: 'Đệm Bông Ép Hàn Quốc Gấp 3 (Vikosan / Sông Hồng / Everon)',
        marketPrice: '1.650.000đ – 3.450.000đ',
        storePrice: '1.350.000đ – 2.450.000đ',
        note: 'Đủ kích thước 1m2, 1m5, 1m6, 1m8, 2m2',
      },
      {
        sizeOrOption: 'Màn Khung Inox Cao Cấp (Rộng 1,8m × Dài 2,0m)',
        marketPrice: '1.300.000đ / bộ',
        storePrice: '1.000.000đ / bộ',
        note: 'Bao gồm công thợ lắp tận giường',
      },
      {
        sizeOrOption: 'Mái Bạt Xếp Lượn Sóng & Rèm Cửa Cản Nắng',
        marketPrice: 'Bạt 420k/m² · Rèm 750k/m',
        storePrice: 'Bạt 350k/m² · Rèm 600k/m',
        note: 'Thi công trọn gói trong ngày tại Ứng Hòa',
      },
    ],
    numericPrice: 1000000,
    unitLabel: 'Đầy đủ Chăn Ga Gối Đệm – Màn Khung 1Tr – Rèm Cửa',
    standardDimensions: 'Phục vụ tận nơi tại Chợ Cháy, Chợ Ngăm, Đại Cường, Ứng Hòa & lân cận',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/20261023_112551_27542eea.webp',
    secondaryImages: [
      '/assets/aistudio/20261023_112553_6ffdc042.webp',
      '/assets/aistudio/20261023_112522_44728187.webp',
    ],
    highlightTag: 'Hình Ảnh Thực Tế Tại Ứng Hòa',
    summary:
      'Hình ảnh thực tế khu phố sầm uất dưới bóng cây đa cổ thụ tại khu vực Chợ Ngăm, Đại Cường, Ứng Hòa, Hà Nội – nơi cung ứng Chăn Ga Gối Đệm, Quần Áo Cao Cấp và thi công trọn gói cho tòa biệt thự tân cổ điển trắng phía sau.',
    visualAnnotations: [
      {
        label: 'Cửa hàng Chăn Ga Gối Đệm mặt đường lớn',
        detail: 'Trưng bày sẵn các mẫu chăn ga gối đệm, chiếu trúc, màn khung để bà con khu vực Ứng Hòa ghé xem trực tiếp.',
      },
      {
        label: 'Tòa biệt thự tân cổ điển trắng nổi bật phía sau',
        detail: 'Công trình biệt thự 3 tầng mái vòm trắng ngay sau cửa hàng đang được hoàn thiện nội thất rèm cửa & phòng ngủ.',
      },
      {
        label: 'Phục vụ nhanh chóng khắp các xã huyện Ứng Hòa',
        detail: 'Từ Chợ Cháy, Chợ Ngăm, Đại Cường, Trầm Lộng đến Kim Đường, Đông Lỗ đều được giao lắp miễn phí trong ngày.',
      },
    ],
    specs: [
      { label: 'Mã địa điểm', value: 'CT-BT-03 (Tuyến phố Chợ Ngăm – Đại Cường – Ứng Hòa – Hà Nội)' },
      { label: 'Sản phẩm chủ lực 1', value: 'Màn khung cao cấp rộng 1,8m × dài 2,0m: 1.000.000đ / 1 bộ' },
      { label: 'Sản phẩm chủ lực 2', value: 'Rèm vải cản nắng: 600.000đ / m ngang | Bạt xếp: 350.000đ / m²' },
      { label: 'Sản phẩm chủ lực 3', value: 'Chăn ga gối đệm Vikosan, Sông Hồng, Everon, Kymdan & Tương Ngọc Tuyến' },
    ],
    articleParagraphs: [
      'Bức ảnh thực tế ghi lại khung cảnh quen thuộc tại tuyến phố Chợ Ngăm – Đại Cường – Ứng Hòa – Hà Nội dưới tán cây đa cổ thụ rợp bóng mát, phía trước là cửa hàng Chăn Ga Gối Đệm – Quần Áo Cao Cấp, phía sau là tòa biệt thự tân cổ điển màu trắng nguy nga đang hoàn thiện.',
      'Nhờ lợi thế cơ sở sản xuất và kho hàng ngay tại địa phương, Tuyến Hoa luôn đảm bảo mức giá gốc tận xưởng tốt nhất thị trường cho bà con: Màn khung giường đôi rộng 1,8m dài 2,0m chỉ 1.000.000đ/bộ, Rèm vải chống nắng 600.000đ/m ngang cả công lắp, Bạt mái xếp lượn sóng 350.000đ/m² cả khung lẫn bạt.',
      'Bà con chỉ cần nhấc máy gọi 0344.727.528, đội thợ sẽ mang mẫu tận nhà đo đạc và lắp đặt chu đáo ngay trong ngày.'
    ],
    facebookPostCopy:
      '📍 [BÀI ĐĂNG SỐ 13] CỬA HÀNG CHĂN GA GỐI ĐỆM & MÀNH RÈM TẠI ỨNG HÒA – BÁO GIÁ TỐT NHẤT THỊ TRƯỜNG!\n' +
      '--------------------------------------------\n' +
      '✅ 1. Màn khung cao cấp rộng 1,8m × dài 2,0m: 1.000.000đ / 1 bộ cả lắp (Thị trường 1.300.000đ).\n' +
      '✅ 2. Rèm vải cản nắng 100%: 600.000đ / m ngang cả công lắp đặt (Thị trường 750.000đ).\n' +
      '✅ 3. Mái bạt xếp lượn sóng Hàn Quốc: 350.000đ / 1 m² cả khung & bạt (Thị trường 420.000đ).\n' +
      '✅ 4. Đệm bông ép chính hãng Vikosan, Sông Hồng, Everon: Chiết khấu 20%–30%, từ 1.350.000đ/tấm.\n' +
      '📞 Gọi/Zalo ngay: 0344.727.528 phục vụ tận nhà trong ngày!',
  },
  {
    id: 'doi-xe-ban-tai-dien-ngoc-tuyen-giao-lap-ct06',
    code: 'DV-NT-01',
    category: 'cong-trinh-video',
    categoryName: 'Công Trình Thực Tế & Video',
    title: 'Dịch Vụ Vận Chuyển & Giao Lắp Tận Nhà Bằng Đội Xe Bán Tải "Ngọc Tuyến" – Miễn Phí Ship Đơn Màn Khung, Đệm & Rèm',
    shortTitle: 'Đội Xe Bán Tải Ngọc Tuyến Giao Lắp Tận Nhà',
    priceDisplay: 'Miễn Phí Giao Lắp 0đ',
    marketPriceRange: 'Phí vận chuyển & khoan lắp ngoài thị trường: 200.000đ – 400.000đ / chuyến',
    marketPriceNote: 'Khách đặt Màn khung 1Tr/bộ, Đệm bông ép hoặc Rèm cửa tại Ngọc Tuyến – Tuyến Hoa được MIỄN PHÍ 100% phí xe bán tải chở hàng và công thợ lắp đặt.',
    marketPriceTiers: [
      {
        sizeOrOption: 'Phí xe bán tải chở Đệm 1,8m×2,0m & Khung rèm dài 3m–4m tận nhà',
        marketPrice: '200.000đ / chuyến',
        storePrice: 'MIỄN PHÍ 0đ',
        note: 'Áp dụng tại Ứng Hòa & khu vực lân cận',
      },
      {
        sizeOrOption: 'Công thợ khoan lắp Màn khung (1,8m×2,0m) & Rèm cửa tại nhà',
        marketPrice: '150.000đ – 250.000đ / bộ',
        storePrice: 'MIỄN PHÍ 0đ',
        note: 'Lắp sạch sẽ, nghiệm thu mới thanh toán',
      },
      {
        sizeOrOption: 'Bảo hành tận nơi cho Khung màn, Rèm cửa & Đệm chính hãng',
        marketPrice: 'Tính phí theo lần gọi',
        storePrice: 'MIỄN PHÍ 3 – 5 NĂM',
        note: 'Uy tín thương hiệu Ngọc Tuyến – Tuyến Hoa',
      },
    ],
    numericPrice: 1000000,
    unitLabel: 'Giao lắp miễn phí Màn khung 1Tr, Đệm & Rèm cửa',
    standardDimensions: 'Thùng xe rộng chở nguyên tấm đệm 1,8m × 2,0m & khung rèm dài 3m–4m',
    mediaType: 'image',
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_uzr9k0uzr9k0uzr9_704694ed.webp',
    highlightTag: 'Giao Lắp Miễn Phí Tận Nhà',
    summary:
      'Hình ảnh chiếc xe bán tải gắn biển thương hiệu "Ngọc Tuyến" đại diện cho dịch vụ vận chuyển chuyên nghiệp: Chở đệm bông ép, khung màn inox 1,8m × 2,0m, thanh ray rèm cửa và các thùng Tương Ngọc Tuyến giao tận cửa nhà khách hàng.',
    visualAnnotations: [
      {
        label: 'Biển tên thương hiệu "Ngọc Tuyến" phát sáng',
        detail: 'Khẳng định uy tín và phong cách phục vụ hiện đại, tận tâm của cơ sở Ngọc Tuyến – Tuyến Hoa.',
      },
      {
        label: 'Thùng xe bán tải rộng rãi, an toàn hàng hóa',
        detail: 'Vận chuyển đệm 1,8m × 2,0m, khung màn inox và các bình tương thủy tinh không lo cong vênh hay va đập.',
      },
      {
        label: 'Giao hàng & Lắp đặt bất kể nắng mưa',
        detail: 'Miễn phí 100% chi phí vận chuyển và công lắp đặt cho khách đặt màn khung, rèm cửa và đệm tại khu vực.',
      },
    ],
    specs: [
      { label: 'Mã dịch vụ', value: 'DV-NT-01 (Vận chuyển & Lắp đặt tận nhà Ngọc Tuyến)' },
      { label: 'Phí vận chuyển thị trường', value: '200.000đ – 400.000đ / chuyến xe & công lắp' },
      { label: 'Phí tại Ngọc Tuyến', value: 'MIỄN PHÍ 100% giao hàng & lắp đặt tận nhà' },
      { label: 'Thời gian đáp ứng', value: 'Giao nhanh trong 2 giờ đối với Đệm, Màn khung 1,8m×2m & Tương Ngọc Tuyến' },
      { label: 'Hotline điều phối', value: '0344.727.528 (Anh Tuyến)' },
    ],
    articleParagraphs: [
      'Nhằm mang đến trải nghiệm mua sắm thuận tiện nhất cho bà con, cơ sở Ngọc Tuyến – Tuyến Hoa hỗ trợ vận chuyển và lắp đặt tận nơi hoàn toàn miễn phí (tiết kiệm 200.000đ – 400.000đ phí xe và công thợ so với thị trường) đối với các đơn hàng Đệm bông ép, Màn khung (1.000.000đ/bộ 1,8m × 2,0m), Rèm cửa (600.000đ/m ngang) và Bạt mái xếp (350.000đ/m²).',
      'Khách hàng ở xa hoặc bận rộn công việc chỉ cần chọn mẫu trên website hoặc qua Zalo 0344.727.528, đội thợ sẽ chở đầy đủ vật tư, thang nhôm, máy khoan hút bụi đến lắp đặt sạch sẽ, nghiệm thu ưng ý mới thanh toán.'
    ],
    facebookPostCopy:
      '🛻 [BÀI ĐĂNG SỐ 14] ĐỘI XE BÁN TẢI NGỌC TUYẾN GIAO & LẮP ĐẶT MIỄN PHÍ TẬN NHÀ CHO QUÝ KHÁCH!\n' +
      '--------------------------------------------\n' +
      '✅ Mua Màn khung 1.000.000đ/bộ (1,8m × 2,0m) -> Miễn phí chở tận nơi & khoan lắp tận giường!\n' +
      '✅ Mua Đệm bông ép, Chăn ga gối, Rèm cửa (600k/m) -> Xe bán tải chở thẳng vào tận phòng không lo cồng kềnh!\n' +
      '✅ Đặt Đặc sản Tương Ngọc Tuyến (65k/chai 500ml, 120k/bình quà biếu 750ml) -> Ship tận tay an toàn!\n' +
      '📞 Gọi/Zalo đặt hàng ngay: 0344.727.528 (Phục vụ tận tâm từ 6h30 – 21h00 tất cả các ngày)!',
  },
];

export function getDeduplicatedProductPosts(
  posts: AnnotatedProductPost[] = ANNOTATED_PRODUCT_POSTS
): AnnotatedProductPost[] {
  const seenImages = new Set<string>();
  const seenCodes = new Set<string>();
  const result: AnnotatedProductPost[] = [];

  // First pass: collect all primary images
  for (const post of posts) {
    const normalizedImg = post.imageUrl.trim().replace(/__\d+__/, '_');
    const normalizedCode = post.code.trim().toUpperCase();
    if (seenImages.has(normalizedImg) || seenCodes.has(normalizedCode)) {
      continue;
    }
    seenImages.add(normalizedImg);
    seenCodes.add(normalizedCode);
    result.push(post);
  }

  // Second pass: deduplicate secondaryImages globally against all primary and already-used secondary images
  return result.map((post) => {
    if (!post.secondaryImages) {
      return post;
    }
    const uniqueSecondary: string[] = [];
    for (const img of post.secondaryImages) {
      const normalizedSec = img.trim().replace(/__\d+__/, '_');
      if (
        !seenImages.has(normalizedSec) &&
        !img.includes('Gemini_Generated_Image_v2fukev2fukev2fu__1__') &&
        !img.includes('Gemini_Generated_Image_v2fukev2fukev2fu__2__') &&
        !img.includes('IMG_5282__1__')
      ) {
        seenImages.add(normalizedSec);
        uniqueSecondary.push(img);
      }
    }
    return {
      ...post,
      secondaryImages: uniqueSecondary.length > 0 ? uniqueSecondary : undefined,
    };
  });
}

export function filterAnnotatedProducts(
  category: NewProductCategory,
  searchQuery: string = ''
): AnnotatedProductPost[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const deduplicated = getDeduplicatedProductPosts(ANNOTATED_PRODUCT_POSTS);
  return deduplicated.filter((item) => {
    if (category !== 'all' && item.category !== category) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    return (
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.code.toLowerCase().includes(normalizedQuery) ||
      item.summary.toLowerCase().includes(normalizedQuery) ||
      item.categoryName.toLowerCase().includes(normalizedQuery) ||
      item.priceDisplay.toLowerCase().includes(normalizedQuery) ||
      item.marketPriceRange.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function getCanopyProductById(idOrCode: string): AnnotatedProductPost | undefined {
  const target = idOrCode.trim().toLowerCase();
  return getDeduplicatedProductPosts(ANNOTATED_PRODUCT_POSTS).find(
    (item) => item.id.toLowerCase() === target || item.code.toLowerCase() === target
  );
}

export function generateFullCatalogFacebookPost(category: NewProductCategory = 'all'): string {
  const posts = filterAnnotatedProducts(category);
  const header =
    '🌟 TỔNG HỢP BÀI ĐĂNG & BẢNG GIÁ CÁC SẢN PHẨM TẠI SHOWROOM & XƯỞNG TUYẾN HOA 🌟\n' +
    '📍 Địa chỉ: Khu vực Chợ Cháy – Chợ Ngăm, Huyện Ứng Hòa, Hà Nội\n' +
    '📞 Hotline / Zalo đặt hàng & lắp đặt tận nhà: 0344.727.528\n' +
    `🌐 Website chính thức (Xem đủ ${ANNOTATED_PRODUCT_POSTS.length} mẫu & bảng giá): ${OFFICIAL_WEBSITE_URL}\n` +
    `🔗 Ứng dụng Nội Thất Thông Minh Tuyến Hoa: ${LINKED_AISTUDIO_APP_URL}\n` +
    '==================================================\n' +
    '📋 BẢNG GIÁ NIÊM YẾT RÕ RÀNG (RẺ HƠN GIÁ THỊ TRƯỜNG 15% – 40%):\n' +
    '1️⃣ BỘ CHĂN GA GỐI LỤA TENCEL ALYDA® LT 28 (7 MÓN), SKY SILK (17 MÃ MÀU) & CÁC MẪU ĐỆM ELAN MỚI NHẤT:\n' +
    '   • Đệm Lò Xo Túi Độc Lập ELAN VIP III Pillow Top (Dày 30cm): 5.250.000đ – 7.850.000đ | Lò Xo Túi ELANNOVA & VIMATT 1 Mặt: 3.350.000đ – 5.850.000đ | Lò Xo Liên Kết ELANNOVA: 2.450.000đ – 3.950.000đ.\n' +
    '   • Đệm Nano Foam Massage ELAN Nguyên Tấm: 2.650.000đ – 3.950.000đ | Đệm Bông Ép Gấp 2 SEE Vỏ Chần (SEE01 & SEE05): 1.950.000đ – 2.850.000đ | Bông Ép Gấp 3 Vỏ Gấm ELAN: 1.450.000đ – 2.350.000đ.\n' +
    '   • Bộ Chăn Ga Gối Cưới Lụa Tencel Hoàng Gia Alyda® LT 28 (Full 7 món có sẵn ruột chăn): Cỡ 1m6 & 1m8 giá 2.150.000đ/bộ | Cỡ 2m×2m2 giá 2.350.000đ/bộ (Thị trường: 3,2Tr – 4,2Tr).\n' +
    '   • Bộ Chăn Ga Gối Lụa Tencel Sky Silk 60s (Đủ 17 mã màu SKY1 – SKY362): Cỡ 1m6 & 1m8 giá 1.150.000đ/bộ 5 món | Cỡ 2m×2m2 giá 1.350.000đ/bộ.\n' +
    '   • Đệm Cao Cấp Sông Hồng Back Essential Thế Hệ 4 (Dày 17–32cm): Cỡ 1m6×2m chỉ từ 6.750.000đ | Cỡ 1m8×2m chỉ từ 6.950.000đ (Giá hãng: 11,3Tr – 14,7Tr).\n' +
    '   • Nệm Cao Su 100% Thiên Nhiên Kim Cương Happy Gold (BH 12 năm): Dày 5cm từ 4.950.000đ | Dày 10cm từ 7.650.000đ (Tặng bộ gối cao su non + ga gối).\n' +
    '   • Đệm Everon Hàn Quốc Chính Hãng: Dòng Ceramic hồng ngoại dày 9cm từ 3.850.000đ | Dòng Hoàng Gia Everon Artemis bông Đức dày 15–18cm từ 5.850.000đ.\n' +
    '   • Nệm Cao Su Thiên Nhiên Liên Á Classic & L\'A Dome Mái Vòm (BH 12 năm): Cỡ 1m6 & 1m8 dày 10cm từ 8.950.000đ – 11.950.000đ.\n' +
    '   • Đệm Chống Khuẩn Hanvico Nano Silver & Nano Eros: Cỡ 1m6 & 1m8 từ 2.850.000đ – 4.850.000đ.\n' +
    '   • Màn Hộp Thông Minh Thu Gọn Đầu Giường (Khung Inox 304 & 201, khắc Laser): Bản Hộp Trắng Sứ 1.250.000đ/bộ | Bản Hộp Vân Gỗ 1.350.000đ/bộ | Cỡ 2m×2m2 giá 1.550.000đ/bộ.\n' +
    '   • Màn khung Inox ròng rọc giường đôi Rộng 1,8m × Dài 2,0m: 1.000.000đ / 1 bộ (Giá thị trường: 1.250.000đ – 1.450.000đ).\n' +
    '   • Đệm Gấp 2 Chần Múi Lông Vũ, Kim Cương Mặt Chần & TH VICUNA 5 Sao (Dày 18–20cm): Từ 1.750.000đ – 2.350.000đ.\n' +
    '   • Đệm Lò Xo Túi Độc Lập Everhome: Cỡ 1m6×2m giá 2.850.000đ | Cỡ 1m8×2m giá 3.250.000đ | Nệm Cao Su Everhome 10cm giá 4.850.000đ.\n' +
    '   • Chiếu mây điều hòa lót lưới 3D & ngải cứu (tặng 2 vỏ gối + túi xách): Cỡ 1m6×2m giá 450.000đ/bộ | Cỡ 1m8×2m giá 490.000đ/bộ | Cỡ 2m×2m2 giá 550.000đ/bộ.\n\n' +
    '2️⃣ GIẤY DÁN TƯỜNG HÀN QUỐC, TRANH LỤA 3D, CÓT TRE ĐAN, MÀNH TRÚC BIỆT THỰ & BẠT TỰ CUỐN:\n' +
    '   • Giấy Dán Tường Hàn Quốc Ngọc Tuyến (Hơn 2.500 mẫu): 65.000đ – 95.000đ / m² cả dán (Cuộn 16,5m²: 850k – 1.250k trọn gói keo Hàn Quốc & công dán) | Tranh Lụa 3D Nguyên Khổ: 180.000đ – 250.000đ / m² | Giấy Phòng Thờ Hoa Sen Vàng & Cót Tre Đan: 85.000đ – 160.000đ / m².\n' +
    '   • Mành trúc tự nhiên sơn PU che nắng mưa: 220.000đ / 1 m² | Mành trúc vẽ tranh đồng quê (Đôi Hạc Lúa Vàng, Mục Đồng Chăn Trâu): 260.000đ / 1 m² cả lắp.\n' +
    '   • Bạt tự cuốn lò xo kẻ sọc xanh trắng / vàng xanh: 220.000đ / 1 m² cả lắp (Thị trường: 300.000đ/m²).\n' +
    '   • Bạt tự cuốn hoa văn nâu đồng & lá trúc: 240.000đ / 1 m² cả lắp | Bạt lưới đen xuyên sáng: 280.000đ / 1 m².\n' +
    '   • Mái bạt xếp lượn sóng Hàn Quốc 3 lớp: 350.000đ / 1 m² trọn gói cả khung sắt & công hàn lắp.\n\n' +
    '3️⃣ XƯỞNG RÈM VẢI, RÈM SÁO GỖ PHÒNG THỜ, RÈM CẦU VỒNG NGỌC TUYẾN, RÈM CUỐN, VÁCH TỔ ONG & CỬA LƯỚI:\n' +
    '   • Rèm sáo gỗ tự nhiên bản 5cm (Phòng khách & Phòng thờ biệt thự): 680.000đ / 1 m² cả lắp.\n' +
    '   • Rèm cuốn chống nắng 100% văn phòng & gia đình: 280.000đ / 1 m² cả lắp.\n' +
    '   • Rèm vải gấm cản nắng 100% (1 lớp): 600.000đ / mét ngang cả thanh treo & công lắp (Rèm 2 lớp âm trần: 850.000đ/m).\n' +
    '   • Rèm cầu vồng Hàn Quốc Ngọc Tuyến: 520.000đ / 1 m² | Cửa lưới chống muỗi xếp xích: 550.000đ / 1 m² | Vách rèm tổ ong ngăn lạnh điều hòa: 650.000đ / 1 m² (Cửa vòm cong: 750.000đ/m²).\n\n' +
    '4️⃣ ĐỆM BÔNG ÉP HÀN QUỐC GẤP 3 & ĐẶC SẢN TƯƠNG NGỌC TUYẾN:\n' +
    '   • Đệm bông ép gấp 3 chính hãng (Sông Hồng, Everhome, Everon, Kim Đoan, Vikosan): Từ 1.350.000đ – 2.450.000đ/tấm.\n' +
    '   • Đặc sản Tương Ngọc Tuyến ủ chum sành: 65.000đ / chai 500ml | 120.000đ / bình lục giác quà biếu 750ml.\n' +
    '==================================================\n' +
    `📌 CHI TIẾT ${posts.length} SẢN PHẨM ĐÃ CHÚ THÍCH RÕ RÀNG (ĐÃ LỌC BỎ ẢNH TRÙNG LẶP):\n\n`;

  const itemsText = posts
    .map(
      (p, index) =>
        `[${index + 1}] MÃ ${p.code}: ${p.title.toUpperCase()}\n` +
        `   - Giá tại cửa hàng: ${p.priceDisplay} (${p.marketPriceRange})\n` +
        `   - Quy cách: ${p.standardDimensions}\n` +
        `   - Đặc điểm nổi bật: ${p.summary}`
    )
    .join('\n\n');

  const footer =
    '\n\n==================================================\n' +
    '🚛 CAM KẾT: Miễn phí 100% xe bán tải Ngọc Tuyến – Tuyến Hoa giao hàng & thợ lắp đặt tận nhà – Nghiệm thu ưng ý mới thanh toán!\n' +
    `🌐 XEM BẢNG GIÁ & ẢNH THỰC TẾ TẠI WEBSITE: ${OFFICIAL_WEBSITE_URL}\n` +
    `🔗 ỨNG DỤNG NỘI THẤT THÔNG MINH TUYẾN HOA: ${LINKED_AISTUDIO_APP_URL}\n` +
    '📞 GỌI / KẾT BẠN ZALO NGAY: 0344.727.528 (Showroom Tuyến Hoa)';

  return header + itemsText + footer;
}
