"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Menu, Waves, X } from "lucide-react";

const navigation = [
  { label: "제품", href: "#products" },
  { label: "회사 소개", href: "#about" },
  { label: "소식", href: "#news" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header id="top" className="site-header shell relative z-20" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <a href="#top" className="brand inline-flex items-center gap-2.5" aria-label="파로스마린 홈" onClick={() => setOpen(false)}>
        <Waves size={25} className="brand-icon" aria-hidden="true" />
        <span className="brand-name">PHAROS <span>MARINE</span></span>
      </a>
      <nav aria-label="주 메뉴" className="desktop-nav hidden items-center md:flex">
        {navigation.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <a href="#contact" className="header-contact hidden items-center gap-2 md:inline-flex">
        도입 문의 <ArrowUpRight size={15} aria-hidden="true" />
      </a>
      <button ref={toggle} type="button" className="menu-toggle md:hidden" aria-label={open ? "메뉴 닫기" : "메뉴 열기"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
        {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
      </button>
      <nav id="mobile-navigation" aria-label="모바일 메뉴" className="mobile-nav md:hidden" hidden={!open}>
        {[...navigation, { label: "도입 문의", href: "#contact" }].map(({ label, href }) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={16} aria-hidden="true" /></a>
        ))}
      </nav>
    </header>
  );
}
