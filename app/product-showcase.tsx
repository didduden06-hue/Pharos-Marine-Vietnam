"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";

const products = [
  {
    id: "rim",
    name: "림구동 추진",
    title: "림구동 추진 시스템",
    label: "RIM-DRIVEN PROPULSION",
    description: "모터와 프로펠러를 외곽 림에 통합한 전기 추진기입니다. 구동축과 감속기를 없앤 구조로 진동과 소음이 전달되는 경로를 줄입니다.",
    features: ["샤프트리스 구조", "레트로핏 · OEM 공급"],
    alt: "외곽 링 안에 블레이드가 배치된 림구동 추진기",
    image: "/images/rim-propulsion.png",
  },
  {
    id: "elec",
    name: "전기 선외기",
    title: "전기 선외기",
    label: "ELECTRIC OUTBOARD",
    description: "기존 내연기관 선외기를 배터리 기반 추진 장치로 교체합니다. 호환 선박은 기존 마운트를 활용할 수 있어 소형 어선과 연안 선박의 전환에 적합합니다.",
    features: ["기존 마운트 활용", "단품 · 선단 공급"],
    alt: "프로펠러와 마운트가 보이는 전기 선외기",
    image: "/images/electric-outboard.png",
  },
  {
    id: "h2",
    name: "수소 선외기",
    title: "수소연료전지 선외기",
    label: "HYDROGEN OUTBOARD",
    description: "수소연료전지가 지속 전력을 공급하고 배터리가 순간 출력을 보완합니다. 2023년 부산 연안에서 실선 시운행을 진행한 개발 제품입니다.",
    features: ["FC-PHEV 하이브리드", "해수 열교환 구조"],
    alt: "수소연료전지 선외기 측면",
    image: "/images/hydrogen-outboard.png",
  },
];

export function ProductShowcase() {
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const positions: Record<string, number> = {
      ArrowLeft: (index + products.length - 1) % products.length,
      ArrowRight: (index + 1) % products.length,
      Home: 0,
      End: products.length - 1,
    };
    const next = positions[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="showcase">
      <div className="product-tabs grid grid-cols-3" role="tablist" aria-label="추진 솔루션 선택">
        {products.map((product, index) => (
          <button key={product.id} ref={(element) => { tabs.current[index] = element; }} type="button"
            id={`tab-${product.id}`} role="tab" aria-selected={active === index} aria-controls={`panel-${product.id}`}
            tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={(event) => moveTab(event, index)}>
            {product.name}
          </button>
        ))}
      </div>
      {products.map((product, index) => (
        <div key={product.id} id={`panel-${product.id}`} role="tabpanel" aria-labelledby={`tab-${product.id}`} tabIndex={0} hidden={active !== index}>
          {active === index && (
            <div className="product-panel">
              <figure className="product-figure" data-product={product.id}>
                <Image src={product.image} alt={product.alt} fill sizes="(max-width: 767px) 94vw, 55vw" />
              </figure>
              <div className="product-info">
                <p className="eyebrow">{product.label}</p>
                <h3>{product.title}</h3>
                <p className="support-copy">{product.description}</p>
                <ul className="product-features" role="list">
                  {product.features.map((feature) => <li key={feature}><span />{feature}</li>)}
                </ul>
                <a href={`https://pharosmarine.kr/#product-${product.id}`} className="text-action inline-flex items-center gap-2.5">
                  공식 제품 상세 <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
