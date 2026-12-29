"use client";

import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Building2, Check, ChevronDown, ClipboardCheck, ClipboardList, Copy, FileText, Globe2, LifeBuoy, Mail, MapPin, Package, Settings2, ShieldCheck, Wrench } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { copy, products, tr, type Lang } from "./content";

type Words=Parameters<typeof tr>[0];
type Mode="contact"|"support";
const w=(ko:string,en:string,vi:string):Words=>[ko,en,vi];
export const careCopy={
  contact:w("문의","Contact","Liên hệ"),
  support:w("고객지원","Support","Hỗ trợ"),
  official:w("공식 홈페이지","Official website","Website chính thức"),
  officialForm:w("공식 문의 양식","Official enquiry form","Biểu mẫu chính thức"),
  contactTitle:w("파로스마린과 함께 시작하세요.","Start your next journey with Pharos.","Bắt đầu hành trình cùng Pharos."),
  contactIntro:w("선박 전동화, 제품 도입, 선단 공급 및 기술 협력 등 목적에 맞는 문의를 남겨주세요. 선박 및 운항 정보를 함께 알려주시면 도입 협의에 도움이 됩니다.","Tell us about your electrification plans, procurement, fleet supply or technology partnership. Vessel and operating details help the company assess your needs.","Hãy cho chúng tôi biết nhu cầu điện hóa tàu, mua sản phẩm, cung cấp đội tàu hoặc hợp tác kỹ thuật. Thông tin tàu và điều kiện vận hành giúp công ty đánh giá nhu cầu."),
  supportTitle:w("도입 이후에도, 함께.","Here for the journey after installation.","Đồng hành sau khi lắp đặt."),
  supportIntro:w("파로스마린 제품을 사용 중이신가요? 설치 안내, 점검, 정비, 부품 및 서비스 조건까지 필요한 지원 항목을 선택해 담당자에게 문의할 수 있습니다.","Already using a Pharos Marine product? Select the help you need, from installation and maintenance to parts and service terms, and contact the company.","Đang sử dụng sản phẩm Pharos Marine? Chọn nội dung cần hỗ trợ từ lắp đặt, bảo dưỡng đến phụ tùng và điều kiện dịch vụ, rồi liên hệ công ty."),
  contactCTA:w("문의 내용 작성","Prepare an enquiry","Soạn nội dung liên hệ"),
  supportCTA:w("지원 요청 작성","Prepare a support request","Soạn yêu cầu hỗ trợ"),
  email:w("이메일","Email","Email"),
  address:w("본사 소재지","Head office","Trụ sở chính"),
  business:w("사업자등록번호","Business registration","Mã đăng ký doanh nghiệp"),
  channels:w("문의 유형","Enquiry type","Loại yêu cầu"),
  productHeading:w("제품별 지원","Support by product","Hỗ trợ theo sản phẩm"),
  helpHeading:w("어떤 지원이 필요하신가요?","What do you need help with?","Bạn cần hỗ trợ gì?"),
  resources:w("유용한 안내","Helpful resources","Thông tin hữu ích"),
  allSupport:w("고객지원 홈","Support home","Trang hỗ trợ"),
  formHead:w("도입·협력 문의","Product and partnership enquiries","Liên hệ sản phẩm và hợp tác"),
  formSupport:w("서비스 및 후속 관리 요청","Service and follow-up request","Yêu cầu dịch vụ và theo dõi"),
  formIntro:w("아래 정보를 입력하면 담당자에게 보낼 이메일 초안이 만들어집니다.","Complete the details below to prepare an email to the company.","Điền thông tin bên dưới để soạn email gửi công ty."),
  name:w("담당자 이름","Contact name","Tên người liên hệ"),
  company:w("기업·기관명","Company / organization","Doanh nghiệp / tổ chức"),
  reply:w("회신 이메일","Reply email","Email phản hồi"),
  location:w("국가 / 지역","Country / region","Quốc gia / khu vực"),
  product:w("관심 제품","Product of interest","Sản phẩm quan tâm"),
  productSupport:w("사용 중인 제품","Product in use","Sản phẩm đang sử dụng"),
  select:w("선택해 주세요","Please select","Vui lòng chọn"),
  unsure:w("미정 / 잘 모르겠음","Undecided / not sure","Chưa xác định / không rõ"),
  other:w("기타","Other","Khác"),
  vessel:w("선박 종류 및 운항 환경","Vessel type and operating conditions","Loại tàu và điều kiện vận hành"),
  quantity:w("예상 도입 수량","Estimated quantity","Số lượng dự kiến"),
  serial:w("제품 모델 / 일련번호","Model / serial number","Model / số sê-ri"),
  installDate:w("설치일 (알고 있는 경우)","Installation date (if known)","Ngày lắp đặt (nếu biết)"),
  reference:w("기존 문의 번호 / 참조 정보","Previous request or reference","Mã yêu cầu trước / thông tin tham chiếu"),
  details:w("문의 상세 내용","Enquiry details","Nội dung liên hệ"),
  supportDetails:w("증상 및 요청 사항","Symptoms and requested assistance","Triệu chứng và yêu cầu hỗ trợ"),
  supportPlaceholder:w("발생 시점, 증상, 오류 메시지, 운항 조건, 필요한 지원을 적어주세요.","Describe when the issue occurred, symptoms, error messages, operating conditions and the help you need.","Mô tả thời điểm xảy ra, triệu chứng, thông báo lỗi, điều kiện vận hành và hỗ trợ cần thiết."),
  contactPlaceholder:w("도입 목적, 운항 조건, 희망 일정 등 담당자에게 전달할 내용을 작성해 주세요.","Describe the purpose, operating conditions, desired timing and any questions.","Mô tả mục đích, điều kiện vận hành, thời gian dự kiến và câu hỏi."),
  optional:w("선택","Optional","Không bắt buộc"),
  requiredHint:w("* 필수 입력","* Required fields","* Trường bắt buộc"),
  privacy:w("문의 내용은 이 웹사이트에 저장되지 않습니다. 이메일 앱에서 수신자와 내용을 확인한 후 직접 전송해 주세요. 비밀번호·결제정보 등은 입력하지 마세요.","Your details are not stored by this website. Review the recipient and contents in your email app before sending. Do not include passwords or payment details.","Thông tin không được lưu trên website này. Hãy kiểm tra người nhận và nội dung trong ứng dụng email trước khi gửi. Không nhập mật khẩu hoặc thông tin thanh toán."),
  prepare:w("이메일 초안 만들기","Prepare email","Soạn email"),
  draft:w("문의 이메일 초안","Your enquiry draft","Bản nháp email"),
  draftNote:w("아직 전송되지 않았습니다. 메일 앱을 열거나 내용을 복사해 공식 이메일로 직접 보내주세요.","Not sent yet. Open your email app or copy the text and send it to the official address.","Chưa gửi. Mở ứng dụng email hoặc sao chép nội dung rồi gửi đến địa chỉ chính thức."),
  openMail:w("메일 앱 열기","Open email app","Mở ứng dụng email"),
  copyText:w("내용 복사","Copy message","Sao chép nội dung"),
  copied:w("복사되었습니다.","Copied.","Đã sao chép."),
  copyFailed:w("복사할 수 없습니다. 아래 초안을 직접 선택해 복사해 주세요.","Unable to copy. Select and copy the draft manually.","Không thể sao chép. Hãy chọn và sao chép bản nháp thủ công."),
  to:w("수신","To","Đến"),
  subject:w("제목","Subject","Tiêu đề"),
  faq:w("자주 묻는 질문","Frequently asked questions","Câu hỏi thường gặp"),
  compare:w("제품 사양 비교","Compare specifications","So sánh thông số"),
  enquiryTitle:w("어떤 협력이 필요하신가요?","How can we work together?","Chúng ta có thể hợp tác như thế nào?"),
  process:w("지원 문의 절차","How to request support","Quy trình yêu cầu hỗ trợ"),
  safety:w("운항 중 이상, 과열, 연기 등 위험 징후가 있으면 안전을 우선하고 운항·사용을 중단한 뒤 제조사의 안내를 받으세요. 임의 분해나 고전압·수소 계통 작업은 하지 마세요.","If you notice a hazardous fault, overheating or smoke, prioritize safety, stop use when safe and obtain manufacturer guidance. Do not disassemble or work on high-voltage or hydrogen systems yourself.","Nếu có dấu hiệu nguy hiểm, quá nhiệt hoặc khói, ưu tiên an toàn, dừng sử dụng khi an toàn và xin hướng dẫn của nhà sản xuất. Không tự tháo lắp hoặc thao tác hệ thống điện áp cao hoặc hydro."),
  scope:w("보증 기간, 수리 가능 여부, 부품 재고 및 비용은 제품과 계약 조건에 따라 공식 담당자 확인이 필요합니다. 본 사이트는 실시간 접수·보증 조회 시스템이 아닙니다.","Warranty periods, repair availability, parts inventory and costs require confirmation by the company and depend on the product and contract. This website does not provide live case or warranty lookup.","Thời hạn bảo hành, khả năng sửa chữa, tồn kho phụ tùng và chi phí cần công ty xác nhận theo sản phẩm và hợp đồng. Website không tra cứu bảo hành hoặc hồ sơ trực tiếp."),
};
const enquiries=[
  {id:"vessel",icon:Settings2,title:w("선박 전동화 · 제품 도입","Vessel electrification","Điện hóa tàu"),body:w("기존 선박에 맞는 추진 시스템 및 도입 검토","Discuss a propulsion system for existing vessels","Trao đổi hệ động lực phù hợp tàu hiện có")},
  {id:"fleet",icon:Package,title:w("선단 공급 · 구매","Fleet supply & procurement","Cung cấp đội tàu & mua hàng"),body:w("도입 수량, 운항 조건 및 공급 일정 협의","Discuss fleet size, conditions and delivery needs","Trao đổi số lượng, điều kiện và lịch cung cấp")},
  {id:"government",icon:Building2,title:w("정부 · 공공기관 협력","Public-sector cooperation","Hợp tác khu vực công"),body:w("친환경 전환 사업 및 실증 협력","Discuss green transition projects and pilots","Trao đổi dự án chuyển đổi xanh và thí điểm")},
  {id:"oem",icon:Globe2,title:w("OEM · 기술 파트너십","OEM & technology partnership","Hợp tác OEM & công nghệ"),body:w("시스템 통합 및 공동 개발 협의","Explore integration and joint development","Trao đổi tích hợp và đồng phát triển")},
  {id:"briefing",icon:BookOpen,title:w("기술 브리핑","Technical briefing","Trao đổi kỹ thuật"),body:w("제품 구조, 사양 및 적용 가능성 문의","Discuss architecture, specifications and fit","Hỏi về cấu trúc, thông số và khả năng áp dụng")},
];
export const supportTopics=[
  {id:"installation",icon:Settings2,title:w("설치 · 초기 사용","Installation & setup","Lắp đặt & thiết lập"),body:w("설치 조건, 호환성, 초기 운용 안내 문의","Ask about installation, compatibility and first use","Hỏi về lắp đặt, tương thích và sử dụng ban đầu")},
  {id:"maintenance",icon:ClipboardCheck,title:w("점검 · 정기 관리","Inspection & maintenance","Kiểm tra & bảo dưỡng"),body:w("제품별 점검 및 유지관리 안내 요청","Request product-specific maintenance guidance","Yêu cầu hướng dẫn bảo dưỡng theo sản phẩm")},
  {id:"repair",icon:Wrench,title:w("고장 · 수리 문의","Faults & repair","Sự cố & sửa chữa"),body:w("증상, 오류 및 수리 가능 여부 문의","Describe symptoms and ask about repair options","Mô tả triệu chứng và hỏi khả năng sửa chữa")},
  {id:"parts",icon:Package,title:w("부품 · 소모품","Parts & consumables","Phụ tùng & vật tư"),body:w("호환 부품, 교체 및 공급 문의","Ask about compatible parts and supply","Hỏi về phụ tùng tương thích và cung cấp")},
  {id:"warranty",icon:ShieldCheck,title:w("보증 · 서비스 조건","Warranty & service terms","Bảo hành & dịch vụ"),body:w("제품별 보증 및 서비스 범위 확인 요청","Request confirmation of warranty and service terms","Yêu cầu xác nhận phạm vi bảo hành và dịch vụ")},
  {id:"status",icon:FileText,title:w("기존 문의 진행 확인","Follow up on a request","Theo dõi yêu cầu"),body:w("기존 문의 내용이나 참조번호로 담당자에게 확인","Contact the company with previous request details","Liên hệ công ty bằng thông tin yêu cầu trước")},
];
const officialUrl="https://pharosmarine.kr/";
const officialContact="https://pharosmarine.kr/#contact";
const email="contact@pharosmarine.kr";
export const supportHref=(lang:Lang,product?:string,topic?:string)=>"/support?lang="+lang+(product?"&product="+product:"")+(topic?"&topic="+topic:"")+(product||topic?"#support-request":"");
export const contactHref=(lang:Lang,product?:string,topic?:string)=>"/contact?lang="+lang+(product?"&product="+product:"")+(topic?"&topic="+topic:"")+(product||topic?"#request":"");

export function SupportMenu({lang,onClose}:{lang:Lang;onClose:()=>void}){
  const t=(s:Words)=>tr(s,lang);
  return <div className="support-mega" id="desktop-support-menu"><div className="support-mega-inner">
    <div className="mega-product-links"><p>{t(careCopy.productHeading)}</p>{products.map(p=><a href={supportHref(lang,p.id)} onClick={onClose} key={p.id}>{t(p.name)}<ArrowUpRight size={15}/></a>)}<a className="mega-home" href={supportHref(lang)} onClick={onClose}>{t(careCopy.allSupport)}<ArrowRight size={15}/></a></div>
    <div className="mega-topic-links"><p>{t(careCopy.support)}</p>{supportTopics.map(s=><a href={supportHref(lang,undefined,s.id)} key={s.id} onClick={onClose}>{t(s.title)}</a>)}</div>
    <div className="mega-topic-links"><p>{t(careCopy.resources)}</p><a href={"/support?lang="+lang+"#faq"} onClick={onClose}>{t(careCopy.faq)}</a><a href={"/compare?lang="+lang} onClick={onClose}>{t(careCopy.compare)}</a><a href={officialContact} target="_blank" rel="noreferrer" onClick={onClose}>{t(careCopy.officialForm)}<ArrowUpRight size={14}/></a><a href={officialUrl} target="_blank" rel="noreferrer" onClick={onClose}>{t(careCopy.official)}<ArrowUpRight size={14}/></a></div>
    <div className="mega-feature"><LifeBuoy size={28} strokeWidth={1.6}/><strong>{t(careCopy.formSupport)}</strong><a href={"/support?lang="+lang+"#support-request"} onClick={onClose}>{t(careCopy.supportCTA)}<ArrowRight size={16}/></a></div>
  </div></div>;
}

function CareHero({lang,mode}:{lang:Lang;mode:Mode}){
  const t=(s:Words)=>tr(s,lang);const support=mode==="support";
  return <section className="care-hero" id="top"><div className="shell care-hero-grid">
    <div><p className="eyebrow">{support?"PHAROS MARINE SUPPORT":"CONTACT PHAROS MARINE"}</p><h1>{t(support?careCopy.supportTitle:careCopy.contactTitle)}</h1><p className="care-intro">{t(support?careCopy.supportIntro:careCopy.contactIntro)}</p><div className="care-actions"><a className="button primary" href={support?"#support-request":"#request"}>{t(support?careCopy.supportCTA:careCopy.contactCTA)}<ArrowDown size={17}/></a><a className="button outline-button" href={officialUrl} target="_blank" rel="noreferrer">{t(careCopy.official)}<ArrowUpRight size={17}/></a></div></div>
    <div className="care-brand-card"><Image src="/images/pharos-logo.png" alt="Pharos Marine" width={1567} height={336} unoptimized/><div className="care-brand-lines"><a href={"mailto:"+email}><Mail size={20}/><span><small>{t(careCopy.email)}</small><strong>{email}</strong></span><ArrowUpRight size={16}/></a><div><MapPin size={20}/><span><small>{t(careCopy.address)}</small><strong>{t(copy.address)}</strong></span></div><div><Building2 size={20}/><span><small>{t(careCopy.business)}</small><strong>760-81-02318</strong></span></div></div><a href={officialContact} target="_blank" rel="noreferrer" className="text-link">{t(careCopy.officialForm)}<ArrowUpRight size={16}/></a></div>
  </div></section>;
}

function RequestForm({lang,mode}:{lang:Lang;mode:Mode}){
  const t=(s:Words)=>tr(s,lang);const support=mode==="support";
  const [product,setProduct]=useState("");const [topic,setTopic]=useState("");
  const [draft,setDraft]=useState<{subject:string;body:string}|null>(null);const [status,setStatus]=useState("");
  const draftRef=useRef<HTMLDivElement>(null);
  const options=support?supportTopics:enquiries;
  useEffect(()=>{const p=new URLSearchParams(location.search);const pr=p.get("product");const tp=p.get("topic");if(pr&&products.some(x=>x.id===pr))setProduct(pr);if(tp&&options.some(x=>x.id===tp))setTopic(tp);},[mode]);
  function makeDraft(e:FormEvent<HTMLFormElement>){
    e.preventDefault();const data=new FormData(e.currentTarget);
    const value=(key:string)=>String(data.get(key)||"").trim();
    const selectedProduct=products.find(x=>x.id===product);
    const selectedTopic=options.find(x=>x.id===topic);
    const body=[
      ["["+t(support?careCopy.formSupport:careCopy.formHead)+"]",""],
      [t(careCopy.name),value("name")],
      [t(careCopy.company),value("company")],
      [t(careCopy.reply),value("email")],
      [t(careCopy.location),value("location")],
      [t(support?careCopy.productSupport:careCopy.product),selectedProduct?t(selectedProduct.name):product==="unsure"?t(careCopy.unsure):t(careCopy.other)],
      [t(careCopy.channels),selectedTopic?t(selectedTopic.title):t(careCopy.other)],
      ...(support?[[t(careCopy.serial),value("serial")],[t(careCopy.installDate),value("date")],[t(careCopy.reference),value("reference")]]:[[t(careCopy.vessel),value("vessel")],[t(careCopy.quantity),value("quantity")]]),
      [t(support?careCopy.supportDetails:careCopy.details),"\n"+value("message")],
    ].filter(([label,v],i)=>i===0||v.trim()).map(([label,v])=>v?label+": "+v:label).join("\n");
    setDraft({subject:"[Pharos Marine] "+(selectedTopic?t(selectedTopic.title):t(support?careCopy.support:careCopy.contact))+" — "+(selectedProduct?t(selectedProduct.name):t(careCopy.other)),body});setStatus("");
    requestAnimationFrame(()=>draftRef.current?.scrollIntoView({behavior:"smooth",block:"nearest"}));
  }
  async function copyDraft(){if(!draft)return;try{await navigator.clipboard.writeText(t(careCopy.to)+": "+email+"\n"+t(careCopy.subject)+": "+draft.subject+"\n\n"+draft.body);setStatus(t(careCopy.copied));}catch{setStatus(t(careCopy.copyFailed));}}
  return <div className="request-box" id={support?"support-request":"request"}>
    <div className="request-title"><p className="eyebrow">{support?"SERVICE REQUEST":"BUSINESS ENQUIRY"}</p><h2>{t(support?careCopy.formSupport:careCopy.formHead)}</h2><p className="body-copy">{t(careCopy.formIntro)}</p><p className="required-hint">{t(careCopy.requiredHint)}</p></div>
    <form className="care-form" onSubmit={makeDraft}>
      <div className="care-form-grid">
        <label>{t(careCopy.name)} *<input name="name" required maxLength={120} autoComplete="name"/></label>
        <label>{t(careCopy.company)}<input name="company" maxLength={160} autoComplete="organization"/></label>
        <label>{t(careCopy.reply)} *<input name="email" type="email" required maxLength={200} autoComplete="email"/></label>
        <label>{t(careCopy.location)} *<input name="location" required maxLength={120} autoComplete="country-name" placeholder={lang==="ko"?"예: 베트남 껀터":lang==="vi"?"VD: Cần Thơ, Việt Nam":"e.g. Can Tho, Vietnam"}/></label>
        <label>{t(support?careCopy.productSupport:careCopy.product)} *<select required value={product} onChange={e=>setProduct(e.target.value)}><option value="">{t(careCopy.select)}</option>{products.map(p=><option value={p.id} key={p.id}>{t(p.name)}</option>)}<option value="unsure">{t(careCopy.unsure)}</option><option value="other">{t(careCopy.other)}</option></select></label>
        <label>{t(careCopy.channels)} *<select required value={topic} onChange={e=>setTopic(e.target.value)}><option value="">{t(careCopy.select)}</option>{options.map(x=><option key={x.id} value={x.id}>{t(x.title)}</option>)}<option value="other">{t(careCopy.other)}</option></select></label>
        {support?<><label>{t(careCopy.serial)}<input name="serial" maxLength={180}/></label><label>{t(careCopy.installDate)}<input name="date" type="date"/></label><label className="full-field">{t(careCopy.reference)}<input name="reference" maxLength={200}/></label></>:<><label>{t(careCopy.vessel)}<input name="vessel" maxLength={200}/></label><label>{t(careCopy.quantity)}<input name="quantity" type="text" inputMode="numeric" maxLength={80}/></label></>}
        <label className="full-field">{t(support?careCopy.supportDetails:careCopy.details)} *<textarea name="message" required rows={6} maxLength={1800} placeholder={t(support?careCopy.supportPlaceholder:careCopy.contactPlaceholder)}/></label>
      </div><p className="care-privacy">{t(careCopy.privacy)}</p><button type="submit" className="button primary">{t(careCopy.prepare)}<Mail size={18}/></button>
    </form>
    {draft&&<div className="care-draft" ref={draftRef} aria-live="polite"><h3>{t(careCopy.draft)}</h3><p>{t(careCopy.draftNote)}</p><p className="draft-address">{t(careCopy.to)}: <strong>{email}</strong></p><p className="draft-address">{t(careCopy.subject)}: {draft.subject}</p><pre>{draft.body}</pre><div className="care-actions"><a className="button primary" href={"mailto:"+email+"?subject="+encodeURIComponent(draft.subject)+"&body="+encodeURIComponent(draft.body)}>{t(careCopy.openMail)}<Mail size={17}/></a><button type="button" className="button outline-button" onClick={copyDraft}>{t(careCopy.copyText)}<Copy size={17}/></button></div><p role="status">{status}</p></div>}
  </div>;
}

export function ContactPage({lang}:{lang:Lang}){
  const t=(s:Words)=>tr(s,lang);
  return <><CareHero lang={lang} mode="contact"/><section className="section shell care-section"><div className="care-section-head"><p className="eyebrow">PARTNERSHIP</p><h2>{t(careCopy.enquiryTitle)}</h2></div><div className="enquiry-grid">{enquiries.map(x=><a className="enquiry-card" href={contactHref(lang,undefined,x.id)} key={x.id}><x.icon size={25} strokeWidth={1.6}/><h3>{t(x.title)}</h3><p>{t(x.body)}</p><ArrowRight className="care-card-arrow" size={18}/></a>)}</div></section><section className="care-form-section"><div className="shell care-form-layout"><aside className="care-side"><p className="eyebrow">PHAROS MARINE</p><h2>{t(careCopy.contactCTA)}</h2><p>{t(careCopy.contactIntro)}</p><a href={"mailto:"+email} className="care-side-link"><Mail size={19}/>{email}</a><a href={officialContact} target="_blank" rel="noreferrer" className="care-side-link"><Globe2 size={19}/>{t(careCopy.officialForm)}<ArrowUpRight size={16}/></a><a href={supportHref(lang)} className="care-side-link"><LifeBuoy size={19}/>{t(careCopy.support)}<ArrowRight size={16}/></a></aside><RequestForm mode="contact" lang={lang}/></div></section></>;
}

const steps=[
  {icon:ClipboardList,title:w("제품과 상황 확인","Identify your product and issue","Xác định sản phẩm và tình trạng"),body:w("모델, 설치일, 운항 조건, 증상을 준비하세요.","Prepare model, installation date, operating conditions and symptoms.","Chuẩn bị model, ngày lắp đặt, điều kiện vận hành và triệu chứng.")},
  {icon:Mail,title:w("지원 요청 전달","Send a support request","Gửi yêu cầu hỗ trợ"),body:w("아래 양식으로 이메일 초안을 만들고 공식 담당자에게 전송하세요.","Prepare an email below and send it to the official contact.","Soạn email bên dưới rồi gửi đến địa chỉ liên hệ chính thức.")},
  {icon:Check,title:w("확인 및 후속 협의","Confirm and arrange next steps","Xác nhận và trao đổi bước tiếp theo"),body:w("서비스 범위, 비용, 일정은 담당자 회신을 통해 확인하세요.","Confirm service scope, cost and timing with the company's reply.","Xác nhận phạm vi dịch vụ, chi phí và thời gian qua phản hồi của công ty.")},
];
const faq=[
  {q:w("보증 기간과 서비스 적용 여부는 어떻게 확인하나요?","How do I confirm warranty and service eligibility?","Làm sao xác nhận bảo hành và điều kiện dịch vụ?"),a:w("제품 모델, 일련번호, 구매·설치 정보와 기존 계약 정보를 준비해 보증·서비스 조건 항목으로 문의해 주세요. 적용 여부는 회사가 확인합니다.","Prepare your model, serial number, purchase/installation details and existing contract, then request warranty and service confirmation from the company.","Chuẩn bị model, số sê-ri, thông tin mua/lắp đặt và hợp đồng hiện có rồi yêu cầu công ty xác nhận điều kiện bảo hành và dịch vụ.")},
  {q:w("이상 증상이 발생하면 어떤 정보를 전달해야 하나요?","What information should I provide if a fault occurs?","Cần cung cấp gì khi xảy ra sự cố?"),a:w("제품 모델, 발생 시점, 오류 메시지, 사용 환경과 증상을 정리해 고장·수리 항목으로 문의하세요. 안전이 우선이며 제품을 임의로 분해하지 마세요.","Provide the model, time of occurrence, error messages, operating conditions and symptoms in a repair enquiry. Prioritize safety and do not disassemble the product.","Cung cấp model, thời điểm xảy ra, thông báo lỗi, điều kiện vận hành và triệu chứng trong yêu cầu sửa chữa. Ưu tiên an toàn và không tự tháo sản phẩm.")},
  {q:w("부품이나 정비 안내를 받을 수 있나요?","How can I ask about parts or maintenance?","Làm sao hỏi về phụ tùng hoặc bảo dưỡng?"),a:w("부품·소모품 또는 점검·정기 관리 항목에서 제품과 필요한 내용을 선택해 문의하세요. 호환성 및 공급 여부는 담당자에게 확인해야 합니다.","Select parts or maintenance and describe your product and needs. The company must confirm compatibility and availability.","Chọn phụ tùng hoặc bảo dưỡng, mô tả sản phẩm và nhu cầu. Công ty cần xác nhận khả năng tương thích và cung cấp.")},
  {q:w("이미 보낸 문의를 다시 확인할 수 있나요?","How can I follow up on a previous enquiry?","Làm sao theo dõi yêu cầu đã gửi?"),a:w("기존 문의 날짜, 발신 이메일, 참조번호가 있다면 함께 전달해 주세요. 이 웹사이트에서 접수 현황을 실시간으로 조회할 수는 없습니다.","Include the previous enquiry date, sender email and reference number if available. This website cannot show live enquiry status.","Gửi kèm ngày yêu cầu trước, email người gửi và mã tham chiếu nếu có. Website không hiển thị trạng thái yêu cầu theo thời gian thực.")},
];

export function SupportPage({lang}:{lang:Lang}){
  const t=(s:Words)=>tr(s,lang);
  return <><CareHero lang={lang} mode="support"/>
  <section className="section shell care-section" id="support-products"><div className="care-section-head"><p className="eyebrow">PRODUCT SUPPORT</p><h2>{t(careCopy.productHeading)}</h2></div><div className="support-products">{products.map(p=><a href={supportHref(lang,p.id)} className="support-product" key={p.id}><div className={"product-visual support-product-visual visual-"+p.id}><Image src={p.image} alt={t(p.name)} width={1600} height={p.id==="elec"?1131:900} sizes="(max-width: 550px) 30vw, 300px"/></div><h3>{t(p.name)}</h3><span>{t(careCopy.supportCTA)}<ArrowRight size={16}/></span></a>)}</div></section>
  <section className="section care-topics-section" id="support-topics"><div className="shell"><div className="care-section-head"><p className="eyebrow">SERVICE & MAINTENANCE</p><h2>{t(careCopy.helpHeading)}</h2></div><div className="support-topic-grid">{supportTopics.map(s=><a href={supportHref(lang,undefined,s.id)} key={s.id} className="support-topic"><s.icon size={27} strokeWidth={1.6}/><div><h3>{t(s.title)}</h3><p>{t(s.body)}</p></div><ArrowRight size={18} className="care-card-arrow"/></a>)}</div></div></section>
  <section className="section shell care-section"><div className="care-section-head"><p className="eyebrow">FOLLOW-UP</p><h2>{t(careCopy.process)}</h2></div><div className="support-steps">{steps.map(s=><div key={s.title[0]}><s.icon size={28} strokeWidth={1.7}/><h3>{t(s.title)}</h3><p>{t(s.body)}</p></div>)}</div></section>
  <section className="care-form-section"><div className="shell care-form-layout"><aside className="care-side"><p className="eyebrow">SERVICE DESK</p><h2>{t(careCopy.formSupport)}</h2><p>{t(careCopy.scope)}</p><div className="support-safety"><ShieldCheck size={22}/><p>{t(careCopy.safety)}</p></div><a href={"mailto:"+email} className="care-side-link"><Mail size={19}/>{email}</a><a href={officialContact} target="_blank" rel="noreferrer" className="care-side-link"><Globe2 size={19}/>{t(careCopy.officialForm)}<ArrowUpRight size={16}/></a></aside><RequestForm lang={lang} mode="support"/></div></section>
  <section className="section shell care-section" id="faq"><div className="care-section-head"><p className="eyebrow">FAQ</p><h2>{t(careCopy.faq)}</h2></div><div className="care-faq">{faq.map(f=><details key={f.q[0]}><summary>{t(f.q)}<ChevronDown size={19}/></summary><p>{t(f.a)}</p></details>)}</div></section></>;
}
