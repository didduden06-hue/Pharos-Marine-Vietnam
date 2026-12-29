"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Mail, Plus, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { copy, products, specLabels, tr, type Lang } from "./content";

type Product = typeof products[number];
type Words = Parameters<typeof tr>[0];
const ui = {
  lineup: ["제품 라인업", "Product lineup", "Dòng sản phẩm"] as Words,
  detail: ["자세히 보기", "Explore product", "Xem chi tiết"] as Words,
  compare: ["제품 비교", "Compare products", "So sánh sản phẩm"] as Words,
  close: ["닫기", "Close", "Đóng"] as Words,
  summary: ["제품 주요 정보", "Product highlights", "Thông tin nổi bật"] as Words,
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
const officialProduct = (product: Product) => product.url;
const compareLink = (lang: Lang, product?: Product) => "/compare?lang=" + lang + (product ? "&left=" + product.id : "");

function ProductVisual({product, lang, className = ""}: {product: Product; lang: Lang; className?: string}) {
  const height = product.id === "elec" ? 1131 : 900;
  return <div className={"product-visual visual-" + product.id + " " + className}>
    <Image src={product.image} alt={tr(product.name,lang)} width={1600} height={height} sizes="(max-width: 600px) 45vw, (max-width: 1000px) 44vw, 480px"/>
  </div>;
}

export function ProductDialog({product, lang, onClose}: {product: Product; lang: Lang; onClose: () => void}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [photo,setPhoto] = useState(0);
  const items = galleries[product.id];
  const t = (s: Words) => tr(s, lang);
  useEffect(() => {
    const dialog = dialogRef.current;
    const oldOverflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = oldOverflow;
    };
  }, []);
  function advance(offset: number) {setPhoto(p => (p+offset+items.length)%items.length);}
  const current = items[photo];
  return <dialog ref={dialogRef} className="product-dialog" aria-labelledby="detail-title"
    onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===e.currentTarget)onClose();}}>
    <div className="detail-panel">
      <button type="button" autoFocus className="round-icon dialog-close" aria-label={t(ui.close)} onClick={onClose}><X size={22}/></button>
      <div className="detail-layout">
        <div className="detail-visuals">
          <div className="detail-photo" key={current.src}>
            {current.art ? <ProductVisual product={product} lang={lang}/> : <Image className="gallery-image" src={current.src} alt={t(current.title)} fill sizes="(max-width: 760px) 85vw, 500px"/>}
            {items.length>1&&<><button type="button" className="round-icon gallery-prev" onClick={()=>advance(-1)} aria-label={t(ui.imageBefore)}><ChevronLeft size={19}/></button><button type="button" className="round-icon gallery-next" onClick={()=>advance(1)} aria-label={t(ui.imageNext)}><ChevronRight size={19}/></button></>}
          </div>
          <div className="gallery-caption"><span>{t(current.title)}</span><span>{photo+1} / {items.length}</span></div>
          {items.length>1&&<div className="gallery-thumbnails">{items.map((item,i)=><button className={i===photo?"active":""} key={item.src} type="button" aria-label={t(item.title)} aria-pressed={i===photo} onClick={()=>setPhoto(i)}><Image src={item.src} fill sizes="72px" alt=""/></button>)}</div>}
        </div>
        <div className="detail-info">
          <p className="eyebrow">{t(types[product.id])}</p>
          <h2 id="detail-title">{t(product.name)}</h2>
          <p className="body-copy">{t(product.description)}</p>
          <h3 className="detail-spec-title">{t(ui.summary)}</h3>
          <dl className="detail-specs">{[0,1,2,4,5,6].map(i=><div key={i}><dt>{t(specLabels[i])}</dt><dd>{t(product.specs[i])}</dd></div>)}</dl>
          <div className="detail-actions"><a href={"mailto:contact@pharosmarine.kr?subject="+encodeURIComponent("Pharos Marine — "+t(product.name))} className="button primary">{t(ui.request)}<Mail size={17}/></a><a href={compareLink(lang,product)} className="button outline-button">{t(ui.compare)}<ArrowRight size={16}/></a></div>
          <a className="text-link" href={officialProduct(product)} target="_blank" rel="noreferrer">{t(copy.official)}<ArrowUpRight size={16}/></a>
        </div>
      </div>
    </div>
  </dialog>;
}
export function ProductLineup({lang}: {lang: Lang}) {
  const [active, setActive]=useState<Product|null>(null);
  const t=(s:Words)=>tr(s,lang);
  return <section className="section lineup-section" id="products"><div className="shell">
    <div className="lineup-heading"><div><p className="eyebrow">PHAROS PROPULSION</p><h2>{t(ui.lineup)}</h2><p className="body-copy">{t(copy.productsBody)}</p></div><a className="text-link lineup-compare" href={compareLink(lang)}>{t(ui.compare)}<ArrowUpRight size={18}/></a></div>
    <div className="lineup-grid">{products.map(p=><button className="lineup-item" type="button" key={p.id} onClick={()=>setActive(p)} aria-haspopup="dialog">
      <div className="lineup-figure"><ProductVisual product={p} lang={lang}/><span className="lineup-plus"><Plus size={19}/></span></div>
      <div className="lineup-label"><div><span className="lineup-type">{t(types[p.id])}</span><h3>{t(p.name)}</h3></div><ArrowRight size={18} className="lineup-arrow"/></div>
      <span className="lineup-detail">{t(ui.detail)}</span>
    </button>)}</div>
  </div>{active&&<ProductDialog key={active.id} product={active} lang={lang} onClose={()=>setActive(null)}/>}</section>;
}
export function ProductComparison({lang}: {lang:Lang}) {
  const [ids,setIds]=useState<string[]>(["rim","elec"]);
  const [active,setActive]=useState<Product|null>(null);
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
          <label className="compare-select"><span className="sr-only">{t(ui.choose)} {i+1}</span><select aria-label={t(ui.choose)+" "+(i+1)} value={p.id} onChange={e=>change(i,e.target.value)}>{products.map(option=><option key={option.id} value={option.id}>{t(option.name)}</option>)}</select><ChevronDown size={18} aria-hidden="true"/></label>
          <div className="comparison-visual" key={p.id}><ProductVisual product={p} lang={lang}/></div>
          <p className="comparison-energy">{t(types[p.id])}</p>
          <h2>{t(p.name)}</h2>
          <p className="comparison-desc">{t(p.description)}</p>
          <button type="button" className="text-link" onClick={()=>setActive(p)}>{t(ui.detail)}<ArrowRight size={16}/></button>
          <a className="button primary comparison-request" href={"mailto:contact@pharosmarine.kr?subject="+encodeURIComponent("Pharos Marine — "+t(p.name))}>{t(ui.request)}<Mail size={16}/></a>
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
    {active&&<ProductDialog key={active.id} product={active} lang={lang} onClose={()=>setActive(null)}/>}
  </section>;
}
