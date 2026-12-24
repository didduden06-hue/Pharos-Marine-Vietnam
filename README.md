# 파로스마린 제품 홍보 사이트

Next.js App Router, TypeScript, Tailwind CSS로 만든 한국어 페이지입니다. 제품 소개, 회사 소개, 관련 소식, 이메일 도입 문의를 제공합니다.

## 실행

Node.js 20.9 이상이 필요합니다.

```sh
npm ci
npm run dev
```

개발 서버는 [http://localhost:3000](http://localhost:3000)에서 열립니다. 배포 전에는 `npm run build`로 빌드하고 `npm start`로 실행할 수 있습니다.

## 콘텐츠

제품 문구와 링크는 `app/product-showcase.tsx`, 회사 소개·뉴스·문의 정보는 `app/page.tsx`에서 관리합니다. `public/images`는 파로스마린 공식 사이트에서 수집한 조사 폴더의 제품·운항 이미지 사본입니다. 첫 화면의 추진기 입자 애니메이션은 Canvas로 렌더링하며, 기기의 동작 줄이기 설정을 따릅니다. 공식 사양과 기사 원문은 페이지에 연결되어 있습니다.
