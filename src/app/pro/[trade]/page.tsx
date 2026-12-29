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
    title: { absolute: `${trade.jobs} in Accra · GRID Pro` },
    description: `Get ${trade.jobs.replace(/^(?!AC)./, (c) => c.toLowerCase())} in Accra with GRID Pro. See estimated pay per job, what you need to join and how verification works. Free to apply before bookings open.`,
    alternates: { canonical: `/pro/${trade.path}` },
  };
}
export default async function TradePage({ params }: PageProps<"/pro/[trade]">) {
  const trade = tradeByPath((await params).trade);
  if (!trade) notFound();
  return <Recruitment trade={trade} />;
}
