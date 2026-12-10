/**
 * Product-shot frame: the app console window floating on the studio sweep
 * with a slight 3D tilt. For a video, animate `tilt` / scale with a 3D tool or CSS keyframes
 * (ease in ~1.5 s, slow orbit, punch in on a card, pull back). See references/fidelity-rubric.md.
 */
import { ProductShot } from "@/components/glass";
import { OverviewScreen } from "./dashboard-page";

export default function MarketingPage() {
  return (
    <div data-variant="lumen">
      <ProductShot tilt={7}>
        <OverviewScreen />
      </ProductShot>
    </div>
  );
}
