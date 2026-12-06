import { ACTIVE_CAMPAIGN } from "@/campaigns";
import { Landing } from "@/components/Landing";

export default function Home() {
  return <Landing c={ACTIVE_CAMPAIGN} v={ACTIVE_CAMPAIGN.defaultVariant} />;
}
