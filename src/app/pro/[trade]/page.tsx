import { notFound } from "next/navigation";
import { Recruitment } from "@/components/recruitment";
import { tradeByPath, trades } from "@/content/trades";

export function generateStaticParams() {
  return trades.map((t) => ({ trade: t.path }));
}
export async function generateMetadata({ params }: PageProps<"/pro/[trade]">) {
  const trade = tradeByPath((await params).trade);
  if (!trade) return {};
  return {
    title: trade.label + " in Accra · Join GRID Pro",
    description: trade.lead + " Apply before bookings open.",
  };
}
export default async function TradePage({ params }: PageProps<"/pro/[trade]">) {
  const trade = tradeByPath((await params).trade);
  if (!trade) notFound();
  return <Recruitment trade={trade} />;
}
