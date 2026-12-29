# Pharos Marine Vietnam
Next.js 16 + Tailwind CSS. Mint/white responsive company website with Korean, English and Vietnamese, product comparison and AI-backed product assistant.
```sh
npm ci
npm run dev
npm run typecheck
npm run build
```
Product data and translations: app/content.ts. Values are drawn from the official company site; unpublished power, price and runtime specs are not invented. Trial data is labelled separately.
The chatbot calls Vercel AI Gateway /v1/chat/completions from the server. On Vercel it uses VERCEL_OIDC_TOKEN, or set AI_GATEWAY_API_KEY in server-only environment settings. Optionally configure AI_GATEWAY_MODEL to a supported model. Set PHAROS_CHAT_DISABLED=true to disable it. Never expose secrets in client code. Configure AI Gateway spend limits before enabling broad public access; the route has basic per-instance request throttling but this is not a distributed rate limiter. If authentication or credits are unavailable the chatbot displays a localized error rather than a pretend AI answer.
Hero photograph is illustrative; official product images remain in public/images.
