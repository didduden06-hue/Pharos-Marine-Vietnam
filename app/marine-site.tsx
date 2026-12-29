"use client";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, ChevronDown, Leaf, Settings2, Globe2, Menu, X, MessageCircle, Send } from "lucide-react";
import { useEffect, useState, useRef, type FormEvent } from "react";
import { copy, tr, news, values, type Lang } from "./content";

import { ProductLineup, ProductComparison, ProductDetail } from "./product-experience";
import { PropulsionField, CursorWake } from "./propulsion-field";
import { careCopy, ContactPage, SupportPage, SupportMenu, contactHref, supportHref } from "./customer-care";

const links = ["about","products","compare","news","contact"];
const languages = [{id:"ko",label:"한국어"},{id:"en",label:"English"},{id:"vi",label:"Tiếng Việt"}] as const;
type Message = { role: "user" | "assistant"; content: string };

export default function MarineSite({view="home",productId}:{view?:"home"|"compare"|"contact"|"support"|"product";productId?:string}) {
  const isHome=view==="home";
  const [lang,setLang]=useState<Lang>("ko");
  const [menu,setMenu]=useState(false);
  const [supportMenu,setSupportMenu]=useState(false);
  const [open,setOpen]=useState(false);
  const [canScrollTop,setCanScrollTop]=useState(false);
  const [messages,setMessages]=useState<Message[]>([]);
  const [question,setQuestion]=useState("");
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState<string|null>(null);
  const chatRef=useRef<HTMLDivElement>(null);
  const t=(value: Parameters<typeof tr>[0])=>tr(value,lang);
  useEffect(()=>{const q=new URLSearchParams(location.search).get("lang");const stored=localStorage.getItem("pharos-language");const v=q||stored;if(v==="ko"||v==="en"||v==="vi")setLang(v);},[]);
  useEffect(()=>{document.documentElement.lang=lang;},[lang]);
  useEffect(()=>{
    const update=()=>setCanScrollTop(window.scrollY>220);
    update();
    window.addEventListener("scroll",update,{passive:true});
    return ()=>window.removeEventListener("scroll",update);
  },[]);
  function scrollToTop(){
    const url=new URL(location.href);
    if(url.hash){url.hash="";history.replaceState(history.state,"",url);}
    document.querySelector<HTMLAnchorElement>(".site-header .brand")?.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
  }
  useEffect(()=>{chatRef.current?.scrollTo({top:chatRef.current.scrollHeight,behavior:"smooth"});},[messages,busy,open]);
  // Animate each section once as it enters view; retain fully usable content with reduced motion.
  useEffect(()=>{
    if(!("IntersectionObserver" in window)||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const selectors=[
      ".lineup-heading",".lineup-item",".about-grid > div:first-child",".about-media",
      ".value-card",".news-list a",".contact-grid > div",".comparison-heading",
      ".comparison-product",".product-page-head",".product-page-layout > div",".sound-card",".care-hero-grid > div",".care-section-head",".enquiry-card",
      ".support-product",".support-topic",".support-steps > div",".care-side",".request-box",".care-faq details"
    ].join(",");
    const nodes=Array.from(document.querySelectorAll<HTMLElement>(selectors));
    const groups=new WeakMap<Element,number>();
    const reveal=(element:HTMLElement)=>{
      element.classList.remove("motion-pending");
      element.classList.add("motion-entered");
    };
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting){
        reveal(entry.target as HTMLElement);
        observer.unobserve(entry.target);
      }
    },{threshold:0.025,rootMargin:"0px 0px 20px 0px"});
    for(const node of nodes){
      const parent=node.parentElement!;
      const index=groups.get(parent)||0;
      groups.set(parent,index+1);
      node.style.setProperty("--motion-delay",Math.min(index%5,4)*65+"ms");
      if(node.getBoundingClientRect().top>window.innerHeight+12){node.classList.add("motion-pending");observer.observe(node);}
    }
    const onFocus=(event:FocusEvent)=>{
      const pending=(event.target as HTMLElement|null)?.closest<HTMLElement>(".motion-pending");
      if(pending){reveal(pending);observer.unobserve(pending);}
    };
    document.addEventListener("focusin",onFocus);
    return ()=>{
      observer.disconnect();
      document.removeEventListener("focusin",onFocus);
      for(const node of nodes){node.classList.remove("motion-pending","motion-entered");node.style.removeProperty("--motion-delay");}
    };
  },[view]);
  const homeHref=(id:string)=>isHome?"#"+id:"/?lang="+lang+"#"+id;
  const navHref=(id:string)=>id==="compare"?"/compare?lang="+lang:id==="contact"?contactHref(lang):homeHref(id);
  function chooseLanguage(value:Lang){setLang(value);localStorage.setItem("pharos-language",value);const url=new URL(location.href);url.searchParams.set("lang",value);history.replaceState({}, "",url);setMenu(false);setSupportMenu(false);}
  async function send(e?:FormEvent, suggestion?:string){
    e?.preventDefault(); const content=(suggestion||question).trim();if(!content||busy)return;
    const next:Message[]=[...messages,{role:"user",content}];setMessages(next);setQuestion("");setBusy(true);setError(null);
    try{
      const res=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({lang,messages:next.slice(-8)})});
      const data=await res.json();if(!res.ok||typeof data.answer!=="string"){setError(typeof data.code==="string"?data.code:"unavailable");return;}
      setMessages(prev=>[...prev,{role:"assistant",content:data.answer}]);
    }catch{setError("unavailable");}finally{setBusy(false);}
  }
  return <>
    <CursorWake/>
    <a className="skip-link" href="#main">{t(copy.skip)}</a>
    <header className="site-header"><div className="shell nav-shell">
      <a href={homeHref("top")} className="brand" onClick={()=>setMenu(false)}><span className="brand-logo" role="img" aria-label="Pharos Marine"/></a>
      <nav className="desktop-nav" aria-label="Navigation">{links.map((id,i)=><a key={id} href={navHref(id)}>{t(copy.nav[i])}</a>)}<div className="nav-support" onMouseEnter={()=>setSupportMenu(true)} onMouseLeave={()=>setSupportMenu(false)} onKeyDown={e=>{if(e.key==="Escape")setSupportMenu(false);}}><a href={supportHref(lang)}>{t(careCopy.support)}</a><button type="button" className="support-menu-toggle" aria-label={t(careCopy.support)} aria-expanded={supportMenu} aria-controls="desktop-support-menu" onClick={()=>setSupportMenu(v=>!v)}><ChevronDown size={14}/></button>{supportMenu&&<SupportMenu lang={lang} onClose={()=>setSupportMenu(false)}/>}</div></nav>
      <div className="nav-actions"><a className="nav-official" href="https://pharosmarine.kr/" target="_blank" rel="noreferrer">{t(careCopy.official)}<ArrowUpRight size={14}/></a><div className="language-control"><Globe2 size={17}/><select aria-label="Language" value={lang} onChange={e=>chooseLanguage(e.target.value as Lang)}>{languages.map(l=><option lang={l.id} value={l.id} key={l.id}>{l.label}</option>)}</select></div><button type="button" className="menu-toggle" aria-label={menu?"Close menu":"Open menu"} aria-expanded={menu} aria-controls="mobile-nav" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div>
      {menu&&<nav id="mobile-nav" className="mobile-nav">{links.map((id,i)=><a key={id} href={navHref(id)} onClick={()=>setMenu(false)}>{t(copy.nav[i])}<ArrowRight size={16}/></a>)}<a href={supportHref(lang)} onClick={()=>setMenu(false)}>{t(careCopy.support)}<ArrowRight size={16}/></a><a href="https://pharosmarine.kr/" target="_blank" rel="noreferrer">{t(careCopy.official)}<ArrowUpRight size={16}/></a></nav>}
    </div></header>
    <main id="main">
      {isHome?<><section className="hero" id="top"><div className="shell hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span className="signal-dot"/>{t(copy.welcome)}</p>
          <h1><span className="hero-line">{t(copy.headline)}</span><span className="hero-line hero-accent">{t(copy.headline2)}</span></h1>
          <p className="hero-intro">{t(copy.intro)}</p>
          <div className="hero-actions"><a className="button primary" href="#about">{t(copy.learn)}<ArrowDown size={17}/></a><a className="button secondary" href="#products">{t(copy.explore)}<ArrowRight size={17}/></a></div>
          <p className="hero-note">PHAROS MARINE · KOREA / VIETNAM</p>
        </div>
        <figure className="hero-visual">
          <PropulsionField/>
          <figcaption><span/>{tr(["림구동 추진 시스템","Rim-driven propulsion","Hệ động lực vành"],lang)}</figcaption>
        </figure>
      </div></section>
      <ProductLineup lang={lang}/>
      <section id="about" className="section shell">
        <div className="about-grid"><div><p className="eyebrow">ABOUT PHAROS</p><h2>{t(copy.aboutTitle)}</h2><p className="body-copy">{t(copy.aboutBody)}</p><a className="text-link" href="https://pharosmarine.kr/#about-company" target="_blank" rel="noreferrer">{t(copy.aboutLink)}<ArrowUpRight size={17}/></a></div><div className="about-media"><figure className="about-picture"><Image src="/images/on-water.jpg" alt={t(copy.caption)} fill sizes="(max-width: 800px) 100vw, 50vw"/><figcaption>{t(copy.caption)}</figcaption></figure><figure className="river-picture"><Image src="/images/vietnam-river.jpg" alt={tr(["베트남 수로 환경을 표현한 이미지","Illustration of Vietnamese waterways","Hình minh họa đường thủy Việt Nam"],lang)} fill sizes="(max-width: 800px) 100vw, 50vw"/><figcaption>{tr(["베트남 수로 환경 이미지 (예시)","Vietnam waterways (illustrative image)","Đường thủy Việt Nam (hình minh họa)"],lang)}</figcaption></figure></div></div>
        <div className="value-grid">{values.map((v,i)=>{const Icon=[Leaf,Settings2,Globe2][i];return <div className="value-card" key={i}><Icon size={28} strokeWidth={1.5}/><h3>{t(v.title)}</h3><p>{t(v.body)}</p></div>})}</div>
      </section>
      <section id="news" className="section tint"><div className="shell"><p className="eyebrow">FIELD NOTES</p><h2>{t(copy.newsTitle)}</h2><div className="news-list">{news.map(n=><a key={n.url} href={n.url} target="_blank" rel="noreferrer"><time dateTime={n.date}>{n.date}</time><strong>{t(n.title)}</strong><small>{n.publisher}</small><ArrowUpRight size={19}/></a>)}</div></div></section>
      <section id="contact" className="section contact"><div className="shell contact-grid"><div><p className="eyebrow">CONTACT</p><h2>{t(copy.contactTitle)}</h2><p className="body-copy">{t(copy.contactBody)}</p></div><div><div className="home-contact-actions"><a className="button primary" href={contactHref(lang)}>{t(careCopy.contactCTA)}<ArrowRight size={18}/></a><a className="button secondary" href={supportHref(lang)}>{t(careCopy.support)}<ArrowRight size={18}/></a></div><p><a href="https://pharosmarine.kr/" target="_blank" rel="noreferrer">{t(careCopy.official)} ↗</a> · contact@pharosmarine.kr</p></div></div></section>
      </>:view==="contact"?<ContactPage lang={lang}/>:view==="support"?<SupportPage lang={lang}/>:view==="product"&&productId?<ProductDetail productId={productId} lang={lang}/>:<ProductComparison lang={lang}/>}
    </main>
    <footer className="shell footer"><a className="brand" href={homeHref("top")}><span className="brand-logo" role="img" aria-label="Pharos Marine"/></a><address>{t(copy.address)}</address><div className="footer-links"><a href={contactHref(lang)}>{t(careCopy.contact)}</a><a href={supportHref(lang)}>{t(careCopy.support)}</a><a href="https://pharosmarine.kr/" target="_blank" rel="noreferrer">{t(careCopy.official)} <ArrowUpRight size={13}/></a></div><small>© {new Date().getFullYear()} Pharos Marine Inc.</small></footer>
    {open&&<aside className="chat-panel" aria-label={t(copy.chatTitle)}><div className="chat-header"><MessageCircle size={21}/><strong>{t(copy.chatTitle)}</strong><button type="button" aria-label="Close chat" onClick={()=>setOpen(false)}><X size={22}/></button></div><div className="chat-messages" ref={chatRef} aria-live="polite"><div className="message assistant">{t(copy.chatIntro)}</div>{messages.length===0&&<button type="button" className="chat-suggestion" onClick={()=>send(undefined,t(copy.chatExample))}>{t(copy.chatExample)}</button>}{messages.map((m,i)=><div className={"message "+m.role} key={i}>{m.content}</div>)}{busy&&<div className="message assistant">{t(copy.chatting)}</div>}{error&&<div className="message assistant" role="alert">{t(error==="rate_limit"?["잠시 후 다시 질문해 주세요.","Please wait a moment before trying again.","Vui lòng đợi một lát rồi thử lại."]:error==="verification"?["AI 제공사 계정 확인이 필요합니다. 공식 제품 정보 또는 이메일 문의를 이용해 주세요.","The AI provider account needs verification. Please use official product details or email support.","Tài khoản nhà cung cấp AI cần được xác minh. Vui lòng xem thông tin sản phẩm hoặc liên hệ email."]:error==="credits"?["AI 서비스 이용 한도 또는 크레딧이 부족합니다. 공식 제품 정보 또는 이메일 문의를 이용해 주세요.","The AI service has reached its credit or usage limit. Please use official product details or email support.","Dịch vụ AI đã đạt giới hạn tín dụng hoặc sử dụng. Vui lòng xem thông tin sản phẩm hoặc liên hệ email."]:error==="auth"?["AI 서버 인증 설정을 확인해야 합니다. 공식 제품 정보 또는 이메일 문의를 이용해 주세요.","The AI server authentication needs configuration. Please use official product details or email support.","Máy chủ AI cần cấu hình xác thực. Vui lòng xem thông tin sản phẩm hoặc liên hệ email."]:copy.unavailable)}</div>}</div><form className="chat-form" onSubmit={send}><input aria-label={t(copy.chatPlaceholder)} placeholder={t(copy.chatPlaceholder)} value={question} onChange={e=>setQuestion(e.target.value)} maxLength={1000}/><button disabled={busy||!question.trim()} aria-label="Send" type="submit"><Send size={18}/></button></form><p className="chat-note">{t(copy.chatNote)}</p></aside>}
    <div className="floating-actions">
      {canScrollTop&&!open&&<button className="back-to-top" type="button" aria-label={t(["맨 위로","Back to top","Về đầu trang"])} title={t(["맨 위로","Back to top","Về đầu trang"])} onClick={scrollToTop}><ArrowUp size={22} strokeWidth={2}/><span>TOP</span></button>}
      <button className="chat-launch" type="button" aria-label={t(copy.chatTitle)} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X size={23}/>:<MessageCircle size={24}/>}<span>{t(copy.chatTitle)}</span></button>
    </div>
  </>;
}
