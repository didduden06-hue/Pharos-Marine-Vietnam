"use client";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Leaf, Settings2, Globe2, Menu, X, MessageCircle, Send, Check } from "lucide-react";
import { useEffect, useState, useRef, type FormEvent } from "react";
import { copy, tr, products, specLabels, news, values, type Lang } from "./content";

const links = ["about","products","compare","news","contact"];
const languages = [{id:"ko",label:"한국어"},{id:"en",label:"English"},{id:"vi",label:"Tiếng Việt"}] as const;
type Message = { role: "user" | "assistant"; content: string };

export default function Home() {
  const [lang,setLang]=useState<Lang>("ko");
  const [menu,setMenu]=useState(false);
  const [selected,setSelected]=useState<string[]>(products.map(p=>p.id));
  const [open,setOpen]=useState(false);
  const [messages,setMessages]=useState<Message[]>([]);
  const [question,setQuestion]=useState("");
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState(false);
  const chatRef=useRef<HTMLDivElement>(null);
  const t=(value: Parameters<typeof tr>[0])=>tr(value,lang);
  useEffect(()=>{const q=new URLSearchParams(location.search).get("lang");const stored=localStorage.getItem("pharos-language");const v=q||stored;if(v==="ko"||v==="en"||v==="vi")setLang(v);},[]);
  useEffect(()=>{document.documentElement.lang=lang;},[lang]);
  useEffect(()=>{chatRef.current?.scrollTo({top:chatRef.current.scrollHeight,behavior:"smooth"});},[messages,busy,open]);
  function chooseLanguage(value:Lang){setLang(value);localStorage.setItem("pharos-language",value);const url=new URL(location.href);url.searchParams.set("lang",value);history.replaceState({}, "",url);setMenu(false);}
  async function send(e?:FormEvent, suggestion?:string){
    e?.preventDefault(); const content=(suggestion||question).trim();if(!content||busy)return;
    const next:Message[]=[...messages,{role:"user",content}];setMessages(next);setQuestion("");setBusy(true);setError(false);
    try{
      const res=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({lang,messages:next.slice(-8)})});
      const data=await res.json();if(!res.ok||typeof data.answer!=="string")throw new Error("unavailable");
      setMessages(prev=>[...prev,{role:"assistant",content:data.answer}]);
    }catch{setError(true);}finally{setBusy(false);}
  }
  return <>
    <a className="skip-link" href="#main">{t(copy.skip)}</a>
    <header className="site-header"><div className="shell nav-shell">
      <a href="#top" className="brand" onClick={()=>setMenu(false)}><Image src="/images/pharos-logo.png" alt="Pharos Marine" width={1567} height={336} className="brand-logo" priority unoptimized/></a>
      <nav className="desktop-nav" aria-label="Navigation">{links.map((id,i)=><a key={id} href={"#"+id}>{t(copy.nav[i])}</a>)}</nav>
      <div className="nav-actions"><div className="language-control"><Globe2 size={17}/><select aria-label="Language" value={lang} onChange={e=>chooseLanguage(e.target.value as Lang)}>{languages.map(l=><option lang={l.id} value={l.id} key={l.id}>{l.label}</option>)}</select></div><button type="button" className="menu-toggle" aria-label={menu?"Close menu":"Open menu"} aria-expanded={menu} aria-controls="mobile-nav" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div>
      {menu&&<nav id="mobile-nav" className="mobile-nav">{links.map((id,i)=><a key={id} href={"#"+id} onClick={()=>setMenu(false)}>{t(copy.nav[i])}<ArrowRight size={16}/></a>)}</nav>}
    </div></header>
    <main id="main">
      <section className="hero" id="top"><div className="hero-image" aria-hidden="true"/><div className="hero-overlay"/><div className="shell hero-inner">
        <p className="eyebrow hero-eyebrow"><span className="signal-dot"/>{t(copy.welcome)}</p>
        <h1>{t(copy.headline)}<br/><span>{t(copy.headline2)}</span></h1>
        <p className="hero-intro">{t(copy.intro)}</p>
        <div className="hero-actions"><a className="button primary" href="#about">{t(copy.learn)}<ArrowDown size={17}/></a><a className="button secondary" href="#products">{t(copy.explore)}<ArrowRight size={17}/></a></div>
      </div><span className="hero-note">PHAROS MARINE · KOREA / VIETNAM</span></section>
      <section id="about" className="section shell">
        <div className="about-grid"><div><p className="eyebrow">ABOUT PHAROS</p><h2>{t(copy.aboutTitle)}</h2><p className="body-copy">{t(copy.aboutBody)}</p><a className="text-link" href="https://pharosmarine.kr/#about-company" target="_blank" rel="noreferrer">{t(copy.aboutLink)}<ArrowUpRight size={17}/></a></div><figure className="about-picture"><Image src="/images/on-water.jpg" alt={t(copy.caption)} fill sizes="(max-width: 800px) 100vw, 50vw"/><figcaption>{t(copy.caption)}</figcaption></figure></div>
        <div className="value-grid">{values.map((v,i)=>{const Icon=[Leaf,Settings2,Globe2][i];return <div className="value-card" key={i}><Icon size={28} strokeWidth={1.5}/><h3>{t(v.title)}</h3><p>{t(v.body)}</p></div>})}</div>
      </section>
      <section id="products" className="section tint"><div className="shell"><p className="eyebrow">OUR PRODUCTS</p><h2>{t(copy.productsTitle)}</h2><p className="body-copy">{t(copy.productsBody)}</p><div className="product-grid">{products.map((p,i)=><article key={p.id} className="product-card"><div className="product-image"><Image src={p.image} alt={t(p.name)} fill sizes="(max-width: 650px) 100vw, 33vw"/></div><div className="product-content"><span className="eyebrow">TECHNOLOGY 0{i+1}</span><h3>{t(p.name)}</h3><p>{t(p.description)}</p><a className="text-link" href={p.url} target="_blank" rel="noreferrer">{t(copy.official)}<ArrowUpRight size={16}/></a></div></article>)}</div></div></section>
      <section id="compare" className="section shell"><p className="eyebrow">COMPARE PRODUCTS</p><h2>{t(copy.compareTitle)}</h2><p className="body-copy">{t(copy.compareHint)}</p>
        <div className="compare-controls">{products.map(p=><button key={p.id} type="button" className={"chip "+(selected.includes(p.id)?"chosen":"")} aria-pressed={selected.includes(p.id)} onClick={()=>setSelected(prev=>prev.includes(p.id)?prev.length>1?prev.filter(x=>x!==p.id):prev:[...prev,p.id])}>{selected.includes(p.id)&&<Check size={16}/>} {t(p.name)}</button>)}</div>
        <div className="compare-wrap" tabIndex={0}><table><thead><tr><th scope="col">{t(copy.spec)}</th>{products.filter(p=>selected.includes(p.id)).map(p=><th key={p.id} scope="col">{t(p.name)}</th>)}</tr></thead><tbody>{specLabels.map((label,i)=><tr key={i}><th scope="row">{t(label)}</th>{products.filter(p=>selected.includes(p.id)).map(p=><td key={p.id}>{t(p.specs[i])}</td>)}</tr>)}</tbody></table></div>
        <p className="fine-print"><a href="https://pharosmarine.kr/" target="_blank" rel="noreferrer">Source: Pharos Marine ↗</a></p>
      </section>
      <section id="news" className="section tint"><div className="shell"><p className="eyebrow">FIELD NOTES</p><h2>{t(copy.newsTitle)}</h2><div className="news-list">{news.map(n=><a key={n.url} href={n.url} target="_blank" rel="noreferrer"><time dateTime={n.date}>{n.date}</time><strong>{t(n.title)}</strong><small>{n.publisher}</small><ArrowUpRight size={19}/></a>)}</div></div></section>
      <section id="contact" className="section contact"><div className="shell contact-grid"><div><p className="eyebrow">CONTACT</p><h2>{t(copy.contactTitle)}</h2><p className="body-copy">{t(copy.contactBody)}</p></div><div><a className="button primary" href="mailto:contact@pharosmarine.kr">{t(copy.email)}<ArrowUpRight size={18}/></a><p>contact@pharosmarine.kr</p></div></div></section>
    </main>
    <footer className="shell footer"><a className="brand" href="#top"><Image src="/images/pharos-logo.png" alt="Pharos Marine" width={1567} height={336} className="brand-logo" unoptimized/></a><address>{t(copy.address)}</address><small>© {new Date().getFullYear()} Pharos Marine Inc.</small></footer>
    {open&&<aside className="chat-panel" aria-label={t(copy.chatTitle)}><div className="chat-header"><MessageCircle size={21}/><strong>{t(copy.chatTitle)}</strong><button type="button" aria-label="Close chat" onClick={()=>setOpen(false)}><X size={22}/></button></div><div className="chat-messages" ref={chatRef} aria-live="polite"><div className="message assistant">{t(copy.chatIntro)}</div>{messages.length===0&&<button type="button" className="chat-suggestion" onClick={()=>send(undefined,t(copy.chatExample))}>{t(copy.chatExample)}</button>}{messages.map((m,i)=><div className={"message "+m.role} key={i}>{m.content}</div>)}{busy&&<div className="message assistant">{t(copy.chatting)}</div>}{error&&<div className="message assistant" role="alert">{t(copy.unavailable)}</div>}</div><form className="chat-form" onSubmit={send}><input aria-label={t(copy.chatPlaceholder)} placeholder={t(copy.chatPlaceholder)} value={question} onChange={e=>setQuestion(e.target.value)} maxLength={1000}/><button disabled={busy||!question.trim()} aria-label="Send" type="submit"><Send size={18}/></button></form><p className="chat-note">{t(copy.chatNote)}</p></aside>}
    <button className="chat-launch" type="button" aria-label={t(copy.chatTitle)} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X size={23}/>:<MessageCircle size={24}/>}<span>{t(copy.chatTitle)}</span></button>
  </>;
}
