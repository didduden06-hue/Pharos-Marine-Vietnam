import { notFound } from "next/navigation";
import type { Metadata } from "next";
import MarineSite from "../../marine-site";
import { products } from "../../content";

export function generateStaticParams() {
  return products.map(({ id }) => ({ id }));
}
export const dynamicParams = false;
export async function generateMetadata({params}:{params:Promise<{id:string}>}):Promise<Metadata>{
  const {id}=await params;
  const product=products.find(p=>p.id===id);
  if(!product)return {};
  return {title:product.name[0]+" | PHAROS MARINE",description:product.description[0]};
}
export default async function ProductPage({params}:{params:Promise<{id:string}>}){
  const {id}=await params;
  if(!products.some(p=>p.id===id))notFound();
  return <MarineSite view="product" productId={id}/>;
}
