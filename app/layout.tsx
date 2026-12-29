import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/noto-sans-kr";
import "./globals.css";
export const metadata:Metadata={title:"PHAROS MARINE | Cleaner Waterways",icons:{icon:"/images/pharos-icon.png"},description:"파로스마린 — 강과 호수의 지속 가능한 추진 기술. Clean propulsion for rivers and lakes. Giải pháp động lực xanh cho đường thủy."};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="ko"><body>{children}</body></html>;}
