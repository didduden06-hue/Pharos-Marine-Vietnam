import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Waves } from "lucide-react";
import { SiteHeader } from "./site-header";
import { PropulsionField } from "./propulsion-field";
import { ProductShowcase } from "./product-showcase";

const email = "contact@pharosmarine.kr";
const updates = [
  {
    date: "2026-12-20",
    publisher: "꽝닌신문",
    title: "하롱베이 관광선 전기화 협력 양해각서 체결",
    url: "https://baoquangninh.vn/nang-cao-vi-the-hoi-nhap-quoc-te-sau-rong-post3431791.html",
  },
  {
    date: "2026-10-15",
    publisher: "연합뉴스",
    title: "메콩강에서 전기 보트로 전환하는 현지 어민들",
    url: "https://www.yna.co.kr/amp/view/AKR20261011037500371",
  },
  {
    date: "2026-06-16",
    publisher: "CASTA",
    title: "베트남 껀터에 전기 선외기 100세트 인계",
    url: "https://mekongx.vn/tin-tuc-su-kien/trung-tam-ung-dung-tien-bo-khoa-hoc-va-cong-nghe-thanh-pho-can-tho-thuc-day-hop-tac-quoc-te-ung-dung-cong-nghe-xanh-trong-giao-thong-thuy-vung-dong-bang-song-cuu-long-117079",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">본문 바로가기</a>
      <SiteHeader />
      <main id="main">
        <section className="hero shell relative isolate" aria-labelledby="hero-title">
          <div className="hero-art"><PropulsionField /></div>
          <div className="hero-copy relative z-10">
            <p className="eyebrow"><span className="signal-dot" /> MARINE PROPULSION RETROFIT</p>
            <h1 id="hero-title" className="display hero-title">바다를 움직이는<br />새로운 동력<span>.</span></h1>
            <p className="hero-description">운항 중인 선박에 새로운 추진 시스템을.<br className="max-sm:hidden" /> 림구동·전기·수소 기술로 선박의 다음 항해를 설계합니다.</p>
            <a className="button-primary inline-flex items-center gap-3" href="#products">
              제품 둘러보기 <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-bottom flex items-center justify-between">
            <a className="scroll-link inline-grid place-items-center" href="#products" aria-label="제품 섹션으로 이동"><ArrowDown size={17} aria-hidden="true" /></a>
            <span className="figure-label max-sm:hidden"><span /> RIM-DRIVEN PROPULSION</span>
          </div>
        </section>

        <section id="products" className="shell section-space" aria-labelledby="products-title">
          <div className="section-intro">
            <div>
              <p className="eyebrow"><span className="signal-dot" /> OUR PRODUCTS</p>
              <h2 id="products-title" className="display section-title">세 가지 추진 솔루션<span>.</span></h2>
            </div>
            <p className="support-copy">선체와 운항 조건에 맞춰 추진기, 에너지원, 제어 시스템을 하나의 패키지로 구성합니다.</p>
          </div>
          <ProductShowcase />
        </section>

        <section id="about" className="shell section-space" aria-labelledby="about-title">
          <div className="about-grid grid gap-10 lg:grid-cols-[1.05fr_.8fr] lg:items-center lg:gap-24">
            <figure className="about-image relative overflow-hidden">
              <Image src="/images/on-water.jpg" alt="파로스마린 추진 시스템을 장착한 선박의 운항 모습" fill sizes="(max-width: 1023px) 94vw, 55vw" />
              <figcaption><span className="signal-dot" /> 파로스마린 추진 시스템 운항 현장</figcaption>
            </figure>
            <div>
              <p className="eyebrow"><span className="signal-dot" /> ABOUT PHAROS</p>
              <h2 id="about-title" className="display section-title">기존 선박의<br />다음 항해<span>.</span></h2>
              <p className="support-copy mt-6">파로스마린은 2021년 울산에서 설립된 해양 추진 전문 기업입니다. 기존 선박의 운항 환경을 파악하고, 추진 시스템 설계부터 현장 설치와 시운전까지 함께합니다.</p>
              <a className="text-action mt-8 inline-flex items-center gap-2.5" href="https://pharosmarine.kr/#about-company">공식 회사 소개 <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section id="news" className="shell section-space" aria-labelledby="news-title">
          <p className="eyebrow"><span className="signal-dot" /> FIELD NOTES</p>
          <h2 id="news-title" className="display section-title">현장에서 온 소식<span>.</span></h2>
          <ul className="news-list mt-10" role="list">
            {updates.map(({ date, publisher, title, url }) => (
              <li key={url}>
                <a className="news-link" href={url} target="_blank" rel="noreferrer">
                  <time dateTime={date}>{date.replaceAll("-", ".")}</time>
                  <span className="news-title">{title}</span>
                  <span className="news-source">{publisher}</span>
                  <ArrowUpRight size={19} aria-hidden="true" />
                  <span className="sr-only"> (새 탭)</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="shell section-space contact" aria-labelledby="contact-title">
          <p className="eyebrow"><span className="signal-dot" /> CONTACT</p>
          <div className="section-intro">
            <h2 id="contact-title" className="display section-title">어떤 선박에<br />적용하고 싶으신가요<span>?</span></h2>
            <div>
              <p className="support-copy">선박 종류와 운항 조건을 알려주시면 적합한 추진 시스템과 도입 절차를 안내합니다.</p>
              <a className="button-primary mt-7 inline-flex items-center gap-3" href={`mailto:${email}?subject=${encodeURIComponent("파로스마린 추진 시스템 도입 문의")}`}>이메일로 문의 <ArrowUpRight size={17} aria-hidden="true" /></a>
              <p className="contact-address mt-4">{email}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="shell site-footer">
        <div className="flex flex-wrap items-start justify-between gap-7">
          <a href="#top" className="brand inline-flex items-center gap-2.5" aria-label="파로스마린 맨 위로"><Waves size={24} className="brand-icon" aria-hidden="true" /> PHAROS <span>MARINE</span></a>
          <address>주식회사 파로스마린 · 울산광역시 남구 정광로 8, 102호</address>
        </div>
        <p className="mt-7">© {new Date().getFullYear()} Pharos Marine Inc.</p>
      </footer>
    </>
  );
}
