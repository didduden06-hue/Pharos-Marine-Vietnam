export type Lang = "ko" | "en" | "vi";
type Triple = [string, string, string];
export const tr = (text: Triple, lang: Lang) => text[lang === "ko" ? 0 : lang === "en" ? 1 : 2];
export const copy = {
  nav: [["회사 소개","About us","Giới thiệu"],["제품","Products","Sản phẩm"],["사양 비교","Compare","So sánh"],["소식","News","Tin tức"],["문의","Contact","Liên hệ"]] as Triple[],
  skip: ["본문 바로가기","Skip to content","Đến nội dung chính"] as Triple,
  welcome: ["지속 가능한 수상 모빌리티","SUSTAINABLE WATER MOBILITY","GIAO THÔNG ĐƯỜNG THỦY BỀN VỮNG"] as Triple,
  headline: ["더 조용한 물길,","Quieter waterways,","Dòng nước êm đềm,"] as Triple,
  headline2: ["더 깨끗한 미래.","a cleaner future.","tương lai xanh hơn."] as Triple,
  intro: ["파로스마린은 기존 소형 선박의 추진체계를 전환하는 친환경 추진 기술 기업입니다. 강과 호수에서 시작하는 지속 가능한 항해를 설계합니다.","Pharos Marine develops cleaner propulsion for existing small vessels. We design a more sustainable journey, starting with rivers and lakes.","Pharos Marine phát triển công nghệ động lực xanh cho tàu thuyền nhỏ hiện có. Chúng tôi hướng tới hành trình bền vững, bắt đầu từ sông và hồ."] as Triple,
  explore: ["주요 제품 보기","Explore products","Khám phá sản phẩm"] as Triple,
  learn: ["기업 소개","About Pharos","Về Pharos"] as Triple,
  aboutTitle: ["기존 선박에 새로운 가능성을.","New possibilities for existing vessels.","Mở ra khả năng mới cho tàu thuyền hiện có."] as Triple,
  aboutBody: ["2021년 울산에서 설립된 파로스마린은 선박 추진체계의 설계, 시스템 통합, 현장 설치 및 검증을 수행합니다. 기존 선체를 활용하는 레트로핏 방식으로 전환을 지원합니다.","Founded in Ulsan in 2021, Pharos Marine designs and integrates propulsion systems, supports on-site installation and validates performance. Retrofitting makes use of existing hulls.","Thành lập tại Ulsan năm 2021, Pharos Marine thiết kế, tích hợp, lắp đặt và kiểm chứng hệ thống động lực. Giải pháp cải hoán tận dụng thân tàu hiện có."] as Triple,
  aboutLink: ["공식 회사 소개","Official company profile","Hồ sơ doanh nghiệp"] as Triple,
  caption: ["공식 제품 운항 이미지","Official vessel operation image","Hình ảnh vận hành chính thức"] as Triple,
  productsTitle: ["세 가지 추진 솔루션","Three propulsion solutions","Ba giải pháp động lực"] as Triple,
  productsBody: ["운항 환경과 선박 조건에 맞는 추진 방식, 에너지원 및 제어 시스템을 선택하세요.","Explore propulsion, energy and control systems suited to vessel and operating conditions.","Khám phá hệ động lực, nguồn năng lượng và điều khiển phù hợp điều kiện vận hành."] as Triple,
  official: ["공식 제품 상세","Official product details","Chi tiết sản phẩm chính thức"] as Triple,
  compareTitle: ["내 선박에 맞는 추진 방식","Find the right propulsion","Chọn hệ động lực phù hợp"] as Triple,
  compareHint: ["비교할 제품을 선택하세요. 공개되지 않은 수치는 임의로 기재하지 않았습니다.","Choose products to compare. Unpublished specifications are not estimated.","Chọn sản phẩm để so sánh. Thông số chưa công bố không được ước tính."] as Triple,
  spec: ["비교 항목","Specification","Thông số"] as Triple,
  unknown: ["공개 사양 없음 · 문의","Not published · enquire","Chưa công bố · liên hệ"] as Triple,
  newsTitle: ["베트남 현장에서 온 소식","Updates from Vietnam","Tin tức từ Việt Nam"] as Triple,
  contactTitle: ["친환경 전환을 함께 시작하세요.","Start your cleaner transition with us.","Cùng bắt đầu chuyển đổi xanh."] as Triple,
  contactBody: ["선박 종류, 운항 조건 및 수량을 알려주시면 적합한 추진 시스템과 도입 절차를 협의합니다.","Tell us about your vessels, operating conditions and fleet size to discuss a suitable system and deployment process.","Hãy cho chúng tôi biết loại tàu, điều kiện vận hành và số lượng để trao đổi giải pháp phù hợp."] as Triple,
  email: ["이메일 문의","Email us","Gửi email"] as Triple,
  address: ["울산광역시 남구 정광로 8, 102호","Room 102, 8 Jeonggwang-ro, Nam-gu, Ulsan, Korea","Phòng 102, 8 Jeonggwang-ro, Nam-gu, Ulsan, Hàn Quốc"] as Triple,
  chatTitle: ["AI 제품 상담","AI product assistant","Trợ lý AI sản phẩm"] as Triple,
  chatIntro: ["안녕하세요! 파로스마린의 제품과 도입 방식에 대해 질문해 주세요.","Hello! Ask me about Pharos Marine products and adoption.","Xin chào! Hãy hỏi về sản phẩm và giải pháp của Pharos Marine."] as Triple,
  chatExample: ["전기 선외기와 림구동의 차이는?","How do electric outboards and rim drives differ?","Động cơ điện ngoài và động cơ vành khác nhau thế nào?"] as Triple,
  chatPlaceholder: ["제품에 대해 질문하세요","Ask about our products","Hỏi về sản phẩm"] as Triple,
  chatting: ["답변 생성 중…","Generating a reply…","Đang tạo câu trả lời…"] as Triple,
  unavailable: ["현재 AI 연결을 사용할 수 없습니다. 공식 제품 상세 또는 이메일 문의를 이용해 주세요.","The AI service is currently unavailable. Please consult official product details or email us.","Dịch vụ AI hiện chưa khả dụng. Vui lòng xem thông tin chính thức hoặc gửi email."] as Triple,
  chatNote: ["AI 답변은 참고용이며 실제 사양과 견적은 기업에 확인해 주세요. 개인정보는 입력하지 마세요.","AI answers are informational; confirm specifications and quotations with Pharos Marine. Do not enter personal data.","Câu trả lời AI chỉ để tham khảo; xác nhận thông số và báo giá với Pharos Marine. Không nhập dữ liệu cá nhân."] as Triple
};
export const values: {title:Triple; body:Triple}[] = [
 {title:["기존 선체 활용","Retrofit-first","Ưu tiên cải hoán"],body:["운용 중인 소형 선박의 전환","Transition in-service small vessels","Chuyển đổi tàu thuyền đang vận hành"]},
 {title:["통합 엔지니어링","Integrated engineering","Kỹ thuật tích hợp"],body:["설계부터 현장 설치 및 검증까지","From design to installation and validation","Từ thiết kế đến lắp đặt và kiểm chứng"]},
 {title:["베트남 수로","Vietnam waterways","Đường thủy Việt Nam"],body:["강·호수의 운항 환경에 맞는 도입 검토","Evaluate adoption for rivers and lakes","Đánh giá ứng dụng cho sông và hồ"]}
];
export const products: {id:string; name:Triple; description:Triple; image:string; url:string; specs:Triple[]}[] = [
 {id:"rim",name:["림구동 추진 시스템","Rim-driven propulsion","Hệ động lực vành"],description:["프로펠러와 모터를 외곽 림으로 통합해 샤프트와 감속기를 없앤 전기 추진 방식입니다.","Electric propulsion integrating the motor and propeller into an outer rim, without a drive shaft or gearbox.","Hệ động lực điện tích hợp động cơ và chân vịt vào vành ngoài, không cần trục truyền động hay hộp số."],image:"/images/rim-propulsion.png",url:"https://pharosmarine.kr/Home",specs:[["전기","Electric","Điện"],["샤프트리스 림구동","Shaftless rim drive","Động cơ vành không trục"],["특수목적선 · 레트로핏","Special-purpose vessels · retrofit","Tàu chuyên dụng · cải hoán"],["레트로핏 · OEM","Retrofit · OEM","Cải hoán · OEM"],["공식 상세는 시제품 단계, 연혁은 2025년 납품 기록","Product page: prototype; timeline: 2025 deliveries","Trang sản phẩm: mẫu thử; lịch sử: giao hàng năm 2025"],["효율 7%↑ · 수중 방사소음 80%↓ (회사 해석 기준)","Efficiency +7% · radiated underwater noise −80% (company analysis)","Hiệu suất +7% · tiếng ồn dưới nước −80% (phân tích của công ty)"],["공개 사양 없음","Not published","Chưa công bố"]]},
 {id:"elec",name:["전기 선외기","Electric outboard","Động cơ điện gắn ngoài"],description:["호환되는 기존 선외기 마운트를 활용하는 배터리 기반 드롭인 추진 패키지입니다.","A battery-powered drop-in package using compatible existing outboard mounts.","Gói động lực điện dùng pin, lắp trực tiếp vào giá đỡ động cơ ngoài tương thích."],image:"/images/electric-outboard.png",url:"https://pharosmarine.kr/Electric-Outboard",specs:[["배터리 전기","Battery electric","Điện từ pin"],["기존 클램프 마운트 호환","Compatible clamp mount","Tương thích giá kẹp"],["소형 어선 · 통근선","Small fishing and commuter boats","Thuyền đánh cá nhỏ · tàu đi lại"],["단품 · 선단 공급","Individual · fleet supply","Đơn lẻ · đội tàu"],["2025년 해외 수출 기록","Overseas exports recorded in 2025","Ghi nhận xuất khẩu năm 2025"],["호환 선박 기준 설치 약 4–6시간 (회사 안내)","Installation about 4–6 h on compatible vessels (company guidance)","Lắp đặt khoảng 4–6 giờ với tàu tương thích (theo công ty)"],["공개 사양 없음","Not published","Chưa công bố"]]},
 {id:"h2",name:["수소연료전지 선외기","Hydrogen fuel-cell outboard","Động cơ ngoài pin nhiên liệu hydro"],description:["수소연료전지와 배터리가 함께 전력을 공급하는 개발 단계의 하이브리드 추진 장치입니다.","A hybrid propulsion system in development, combining a hydrogen fuel cell and battery.","Hệ động lực lai đang phát triển, kết hợp pin nhiên liệu hydro và pin điện."],image:"/images/hydrogen-outboard.png",url:"https://pharosmarine.kr/Hydrogen-Outboard",specs:[["수소연료전지 + 배터리","Hydrogen fuel cell + battery","Pin nhiên liệu hydro + pin"],["FC-PHEV · 해수 열교환","FC-PHEV · seawater heat exchange","FC-PHEV · trao đổi nhiệt nước biển"],["특수선 · 장거리 운항 검토","Special vessels · longer voyages","Tàu chuyên dụng · hành trình dài"],["공동 개발 · 도입 협의","Joint development · early adoption","Đồng phát triển · trao đổi triển khai"],["2023년 실해역 시운행 · 성능 검증 단계","2023 sea trial · performance validation stage","Thử nghiệm thực địa năm 2023 · đang kiểm chứng"],["약 2시간 (2023년 1회 실해역 시운행)","About 2 h (one 2023 sea trial)","Khoảng 2 giờ (một lần thử nghiệm năm 2023)"],["25 kW (2023 시운행 합산 출력, 정격 아님)","25 kW (combined trial output in 2023, not rated power)","25 kW (tổng công suất thử nghiệm 2023, không phải định mức)"]]}
];
export const specLabels: Triple[] = [["에너지원","Energy source","Nguồn năng lượng"],["추진 구조","Architecture","Cấu trúc"],["적용 환경","Use cases","Ứng dụng"],["공급 방식","Supply","Cung cấp"],["개발·공급 상태","Status","Trạng thái"],["공개 성능·설치 정보","Published performance / installation","Hiệu suất / lắp đặt công bố"],["공개 출력 정보","Published power","Công suất công bố"]];
export const news: {date:string; title:Triple; publisher:string; url:string}[] = [
 {date:"2026-12-20",title:["하롱베이 관광선 전기화 협력 양해각서 체결","MoU on electrifying Ha Long Bay tourist vessels","Biên bản ghi nhớ về điện hóa tàu du lịch Vịnh Hạ Long"],publisher:"Báo Quảng Ninh",url:"https://baoquangninh.vn/nang-cao-vi-the-hoi-nhap-quoc-te-sau-rong-post3431791.html"},
 {date:"2026-10-15",title:["메콩강에서 전기 보트로 전환하는 현지 어민들","Local fishers switch to electric boats on the Mekong River","Ngư dân địa phương chuyển sang thuyền điện trên sông Mekong"],publisher:"Yonhap",url:"https://www.yna.co.kr/amp/view/AKR20261011037500371"},
 {date:"2026-06-16",title:["베트남 껀터에 전기 선외기 100세트 인계","100 electric outboard sets handed over in Can Tho","Bàn giao 100 bộ động cơ điện gắn ngoài tại Cần Thơ"],publisher:"CASTA",url:"https://mekongx.vn/tin-tuc-su-kien/trung-tam-ung-dung-tien-bo-khoa-hoc-va-cong-nghe-thanh-pho-can-tho-thuc-day-hop-tac-quoc-te-ung-dung-cong-nghe-xanh-trong-giao-thong-thuy-vung-dong-bang-song-cuu-long-117079"}
];
