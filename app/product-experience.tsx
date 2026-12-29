"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Headphones, Mail, Plus, X, Volume2, Zap, Fuel } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { copy, products, specLabels, tr, type Lang } from "./content";
import { contactHref } from "./customer-care";

type Product = typeof products[number];
type Words = Parameters<typeof tr>[0];
const ui = {
  lineup: ["제품 라인업", "Product lineup", "Dòng sản phẩm"] as Words,
  detail: ["자세히 보기", "Explore product", "Xem chi tiết"] as Words,
  compare: ["제품 비교", "Compare products", "So sánh sản phẩm"] as Words,
  summary: ["제품 주요 정보", "Product highlights", "Thông tin nổi bật"] as Words,
  lineupOther: ["다른 추진 시스템 살펴보기","Explore other propulsion systems","Khám phá hệ động lực khác"] as Words,
  sound: ["모터 소리 비교","Compare motor sounds","So sánh âm thanh động cơ"] as Words,
  request: ["도입 문의", "Discuss deployment", "Tư vấn triển khai"] as Words,
  image: ["제품 이미지", "Product image", "Hình ảnh sản phẩm"] as Words,
  installation: ["현장 설치", "On-site installation", "Lắp đặt thực tế"] as Words,
  operation: ["실제 운항", "Vessel in operation", "Vận hành thực tế"] as Words,
  upper: ["상부 렌더링", "Upper housing rendering", "Hình dựng phần trên"] as Words,
  housing: ["상부 디테일", "Housing detail", "Chi tiết vỏ"] as Words,
  imageBefore: ["이전 이미지", "Previous image", "Ảnh trước"] as Words,
  imageNext: ["다음 이미지", "Next image", "Ảnh tiếp theo"] as Words,
  back: ["제품 라인업으로", "Back to product lineup", "Về dòng sản phẩm"] as Words,
  compareIntro: ["추진 시스템 비교", "Compare propulsion systems", "So sánh hệ động lực"] as Words,
  choose: ["비교할 제품 선택", "Select a product to compare", "Chọn sản phẩm để so sánh"] as Words,
  specifications: ["상세 사양", "Specifications", "Thông số chi tiết"] as Words,
  disclaimer: ["이미지는 실제 크기 비율 비교가 아닙니다. 공개 사양 및 회사 실증 자료를 기반으로 하며 미공개 수치는 문의가 필요합니다.", "Images are not to scale. Data is based on published specifications and company trials; enquire about unpublished figures.", "Hình ảnh không theo tỷ lệ thực tế. Dữ liệu dựa trên thông số công bố và thử nghiệm của công ty; vui lòng liên hệ về số liệu chưa công bố."] as Words,
  openSpecs: ["상세 사양 보기", "View specifications", "Xem thông số"] as Words,
  compareAll: ["세 제품 모두 비교", "Compare all three", "So sánh cả ba"] as Words,
  compareTwo: ["두 제품 비교", "Compare two", "So sánh hai sản phẩm"] as Words,
};
const types: Record<string, Words> = {
  rim: ["림구동 전기 추진", "Rim-drive electric", "Điện vành ngoài"],
  elec: ["배터리 전기 추진", "Battery electric", "Điện từ pin"],
  h2: ["수소 하이브리드", "Hydrogen hybrid", "Lai hydro"],
};
const galleries: Record<string, { src: string; title: Words; art?: boolean }[]> = {
  rim: [
    {src: "/images/rim-propulsion.png", title: ui.image, art: true},
    {src: "/images/rim-installation.png", title: ui.installation},
    {src: "/images/on-water.jpg", title: ui.operation},
  ],
  elec: [{src: "/images/electric-outboard.png", title: ui.image, art: true}],
  h2: [
    {src: "/images/hydrogen-outboard.png", title: ui.upper, art: true},
    {src: "/images/hydrogen-detail.png", title: ui.housing},
  ],
};
const productHref = (lang: Lang, product: Product) => "/products/" + product.id + "?lang=" + lang;
const compareLink = (lang: Lang, product?: Product) => "/compare?lang=" + lang + (product ? "&left=" + product.id : "");

function ProductVisual({product, lang, className = ""}: {product: Product; lang: Lang; className?: string}) {
  const height = product.id === "elec" ? 1131 : 900;
  return <div className={"product-visual visual-" + product.id + " " + className}>
    <Image src={product.image} alt={tr(product.name,lang)} width={1600} height={height} sizes="(max-width: 550px) 90vw, (max-width: 1000px) 46vw, 540px"/>
  </div>;
}

function ProductGallery({product,lang}:{product:Product;lang:Lang}) {
  const [photo,setPhoto] = useState(0);
  const items = galleries[product.id];
  const t = (s: Words) => tr(s, lang);
  function advance(offset: number) {setPhoto(p => (p+offset+items.length)%items.length);}
  const current = items[photo];
  return <div className="detail-visuals">
    <div className="detail-photo" key={current.src}>
      {current.art ? <ProductVisual product={product} lang={lang}/> : <Image className="gallery-image" src={current.src} alt={t(current.title)} fill sizes="(max-width: 760px) 90vw, 580px"/>}
      {items.length>1&&<><button type="button" className="round-icon gallery-prev" onClick={()=>advance(-1)} aria-label={t(ui.imageBefore)}><ChevronLeft size={19}/></button><button type="button" className="round-icon gallery-next" onClick={()=>advance(1)} aria-label={t(ui.imageNext)}><ChevronRight size={19}/></button></>}
    </div>
    <div className="gallery-caption"><span>{t(current.title)}</span><span>{photo+1} / {items.length}</span></div>
    {items.length>1&&<div className="gallery-thumbnails">{items.map((item,i)=><button className={i===photo?"active":""} key={item.src} type="button" aria-label={t(item.title)} aria-pressed={i===photo} onClick={()=>setPhoto(i)}><Image src={item.src} fill sizes="76px" alt=""/></button>)}</div>}
  </div>;
}

const sounds = [
  {id:"gas",name:["내연기관 선외기","Gasoline outboard","Động cơ xăng gắn ngoài"] as Words,description:["엔진의 연소음과 진동감, 프로펠러 물살 소리","Combustion pulses, engine rattle and propeller wash","Tiếng động cơ đốt trong, rung động và dòng nước chân vịt"] as Words,Icon:Fuel},
  {id:"electric",name:["전기 선외기","Electric outboard","Động cơ điện gắn ngoài"] as Words,description:["전기 모터의 일정한 구동음과 프로펠러 물살 소리","Even electric motor whirr and propeller wash","Tiếng động cơ điện đều và dòng nước chân vịt"] as Words,Icon:Zap},
];
export function SoundComparison({lang}:{lang:Lang}) {
  const t=(s:Words)=>tr(s,lang);
  const players=useRef<(HTMLAudioElement|null)[]>([]);
  const [playing,setPlaying]=useState<string|null>(null);
  const [failed,setFailed]=useState<string[]>([]);
  function play(index:number) {
    players.current.forEach((player,i)=>{if(player&&i!==index)player.pause();});
    setPlaying(sounds[index].id);
  }
  function stop(id:string) {setPlaying(previous=>previous===id?null:previous);}
  return <section id="sound" className="sound-comparison" aria-labelledby="sound-title">
    <div className="sound-heading"><div><p className="eyebrow">LISTEN & COMPARE</p><h2 id="sound-title">{t(["모터의 차이, 직접 들어보세요.","Hear the difference.","Lắng nghe sự khác biệt."])}</h2><p className="body-copy">{t(["기존 기름모터와 전기 선외기의 구동음 예시를 번갈아 들어보세요.","Listen to illustrative sounds of a conventional gasoline outboard and an electric outboard, one at a time.","Nghe lần lượt âm thanh minh họa của động cơ xăng và động cơ điện gắn ngoài."])}</p></div><Headphones aria-hidden="true" size={38} strokeWidth={1.3}/></div>
    <div className="sound-grid">{sounds.map(({id,name,description,Icon},i)=><article className={"sound-card sound-"+id+(playing===id?" sound-playing":"")} key={id}>
      <div className="sound-card-head"><span className="sound-icon"><Icon size={24} strokeWidth={1.65}/></span><div><h3>{t(name)}</h3><p>{t(description)}</p></div></div>
      <div className="sound-listening"><Volume2 aria-hidden="true" size={16}/><span>{t(playing===id?["재생 중","Playing","Đang phát"]:["10초 음원","10-second sample","Âm thanh 10 giây"])}</span></div>
      <audio ref={node=>{players.current[i]=node;}} controls preload="metadata" src={"/audio/"+id+"-outboard.mp3"} aria-label={t(name)} onPlay={()=>play(i)} onPause={()=>stop(id)} onEnded={()=>stop(id)} onError={()=>setFailed(old=>old.includes(id)?old:[...old,id])}/>
      {failed.includes(id)&&<p role="alert" className="sound-notice">{t(["음원을 불러오지 못했습니다. 페이지를 새로고침해 주세요.","Audio could not be loaded. Refresh the page.","Không tải được âm thanh. Vui lòng tải lại trang."])}</p>}
    </article>)}</div>
    <p className="sound-notice">{t(["AI로 생성한 일반적인 모터음 예시입니다. 파로스마린 제품의 실측 녹음이나 소음 시험 결과가 아니며, 실제 소리는 출력·부하·선체·수면 조건에 따라 달라집니다. 재생 볼륨을 실제 소음 크기로 해석하지 마세요.","AI-generated illustrative motor sounds, not Pharos Marine recordings or measured noise-test results. Real sound depends on power, load, hull and water conditions. Playback volume does not represent measured noise levels.","Âm thanh động cơ minh họa tạo bằng AI, không phải bản ghi hay kết quả đo tiếng ồn của Pharos Marine. Âm thanh thực tế phụ thuộc công suất, tải, thân tàu và mặt nước. Âm lượng phát không thể hiện mức tiếng ồn đo được."])}</p>
  </section>;
}

export function ProductDetail({productId,lang}:{productId:string;lang:Lang}) {
  const product=products.find(p=>p.id===productId)!;
  const t=(s:Words)=>tr(s,lang);
  return <section id="top" className="shell product-page">
    <a href={"/?lang="+lang+"#products"} className="back-link"><ArrowLeft size={18}/>{t(ui.back)}</a>
    <div className="product-page-head"><p className="eyebrow">{t(types[product.id])}</p><h1>{t(product.name)}</h1><p className="body-copy">{t(product.description)}</p></div>
    <div className="detail-layout product-page-layout">
      <ProductGallery product={product} lang={lang} key={product.id}/>
      <div className="detail-info">
        <h2>{t(ui.summary)}</h2>
        <dl className="detail-specs">{specLabels.map((label,i)=><div key={i}><dt>{t(label)}</dt><dd>{t(product.specs[i])}</dd></div>)}</dl>
        <div className="detail-actions"><a href={contactHref(lang,product.id)} className="button primary">{t(ui.request)}<Mail size={17}/></a><a href={compareLink(lang,product)} className="button outline-button">{t(ui.compare)}<ArrowRight size={16}/></a></div>
        <a className="text-link" href={product.url} target="_blank" rel="noreferrer">{t(copy.official)}<ArrowUpRight size={16}/></a>
        {product.id!=="elec"&&<a className="text-link sound-detail-link" href={"/compare?lang="+lang+"&left="+product.id+"#sound"}>{t(ui.sound)}<Headphones size={17}/></a>}
      </div>
    </div>
    {product.id==="elec"&&<SoundComparison lang={lang}/>}
    <section className="related-products"><h2>{t(ui.lineupOther)}</h2><div className="lineup-grid">{products.filter(p=>p.id!==product.id).map(p=><ProductCard product={p} lang={lang} key={p.id}/>)}</div></section>
  </section>;
}

function ProductCard({product:p,lang}:{product:Product;lang:Lang}) {
  const t=(s:Words)=>tr(s,lang);
  return <a className="lineup-item" href={productHref(lang,p)}>
      <div className="lineup-figure"><ProductVisual product={p} lang={lang}/><span className="lineup-plus"><ArrowUpRight size={19}/></span></div>
      <div className="lineup-label"><div><span className="lineup-type">{t(types[p.id])}</span><h3>{t(p.name)}</h3></div><ArrowRight size={18} className="lineup-arrow"/></div>
      <span className="lineup-detail">{t(ui.detail)}</span>
    </a>;
}
export function ProductLineup({lang}: {lang: Lang}) {
  const t=(s:Words)=>tr(s,lang);
  return <section className="section lineup-section" id="products"><div className="shell">
    <div className="lineup-heading"><div><p className="eyebrow">PHAROS PROPULSION</p><h2>{t(ui.lineup)}</h2><p className="body-copy">{t(copy.productsBody)}</p></div><div className="lineup-links"><a className="text-link lineup-compare" href={compareLink(lang)}>{t(ui.compare)}<ArrowUpRight size={18}/></a><a className="text-link lineup-compare" href={"/compare?lang="+lang+"#sound"}>{t(ui.sound)}<Headphones size={18}/></a></div></div>
    <div className="lineup-grid">{products.map(p=><ProductCard key={p.id} product={p} lang={lang}/>)}</div>
  </div></section>;
}
export function ProductComparison({lang}: {lang:Lang}) {
  const [ids,setIds]=useState<string[]>(["rim","elec"]);
  const t=(s:Words)=>tr(s,lang);
  useEffect(()=>{
    const requested=new URLSearchParams(location.search).get("left");
    if(requested&&products.some(p=>p.id===requested))setIds([requested,products.find(p=>p.id!==requested)!.id]);
  },[]);
  const chosen=ids.map(id=>products.find(p=>p.id===id)!);
  function change(index:number,id:string) {
    setIds(old=>{
      const next=[...old]; const other=next.indexOf(id);
      if(other!==-1 && other!==index) next[other]=next[index];
      next[index]=id; return next;
    });
  }
  function toggleCount() {setIds(old=>old.length===3?old.slice(0,2):[...old,products.find(p=>!old.includes(p.id))!.id]);}
  return <section className="shell comparison-page" id="top">
    <a href={"/?lang="+lang+"#products"} className="back-link"><ArrowLeft size={18}/>{t(ui.back)}</a>
    <div className="comparison-heading"><div><p className="eyebrow">PHAROS PROPULSION</p><h1>{t(ui.compareIntro)}</h1><p>{t(copy.compareHint)}</p></div><button type="button" className="button outline-button" onClick={toggleCount}>{t(ids.length===3?ui.compareTwo:ui.compareAll)}{ids.length===2?<Plus size={17}/>:<X size={17}/>}</button></div>
    <div className="comparison-scroll"><div className={"comparison-board comparison-count-"+ids.length}>
      <div className="comparison-products" style={{gridTemplateColumns:"repeat("+ids.length+",minmax(0,1fr))"}}>
        {chosen.map((p,i)=><article className="comparison-product" key={i}>
          <label className="compare-select"><span className="sr-only">{t(ui.choose)} {i+1}</span><select aria-label={t(ui.choose)+" "+(i+1)} value={p.id} onChange={e=>change(i,e.target.value)}>{products.map(option=><option key={option.id} value={option.id}>{t(option.name)}</option>)}</select><span className="selected-product-name" aria-hidden="true">{t(p.name)}</span><ChevronDown size={18} aria-hidden="true"/></label>
          <div className="comparison-visual" key={p.id}><ProductVisual product={p} lang={lang}/></div>
          <p className="comparison-energy">{t(types[p.id])}</p>
          <h2>{t(p.name)}</h2>
          <p className="comparison-desc">{t(p.description)}</p>
          <a className="text-link" href={productHref(lang,p)}>{t(ui.detail)}<ArrowRight size={16}/></a>
          <a className="button primary comparison-request" href={contactHref(lang,p.id)}>{t(ui.request)}<Mail size={16}/></a>
        </article>)}
      </div>
      <div className="compare-specs" id="specifications"><h2>{t(ui.specifications)}</h2>
        <table className="comparison-table"><caption className="sr-only">{t(ui.compareIntro)}</caption>
          <thead><tr>{chosen.map(p=><th key={p.id} scope="col">{t(p.name)}</th>)}</tr></thead>
          {specLabels.map((label,i)=><tbody key={i}><tr className="comparison-spec-label"><th colSpan={ids.length} scope="rowgroup">{t(label)}</th></tr><tr>{chosen.map(p=><td key={p.id}><div className="comparison-value">{t(p.specs[i])}</div></td>)}</tr></tbody>)}
        </table>
      </div>
    </div></div>
    <p className="comparison-disclaimer">{t(ui.disclaimer)} <a href="https://pharosmarine.kr/" target="_blank" rel="noreferrer">Pharos Marine ↗</a></p>
    <SoundComparison lang={lang}/>
  </section>;
}
