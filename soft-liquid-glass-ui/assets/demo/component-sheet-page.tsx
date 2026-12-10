/**
 * Control sheet example (variant "frost"): thick lens controls on a light gray studio.
 * Blue lens primary / raised clear secondary, recessed search, two-option tint segment + toggle on,
 * three-option text segment + toggle off, a glass card. All labels are invented.
 */
import { Search } from "lucide-react";
import { Button, SearchField, SegmentedControl, Toggle } from "@/components/glass";

export default function ComponentSheetPage() {
  return (
    <div data-variant="frost" className="lg-studio grid place-items-center p-4 sm:p-10">
      <div className="flex w-full max-w-[460px] flex-col gap-7">
        <div className="grid grid-cols-2 gap-5">
          <Button variant="tint" size="xl" className="h-[64px] text-[22px]">Save</Button>
          <Button variant="raised" size="xl" className="lg-thick h-[64px] text-[22px] text-lg-ink">Discard</Button>
        </div>
        <SearchField size="lg" label="Search" placeholder="Search" icon={<Search />} className="h-[70px] text-[21px] [&_svg]:size-6" />
        <div className="flex items-start gap-3 sm:gap-5">
          <SegmentedControl look="tint" label="Range" options={["Day", "Month"]} className="h-[54px] min-w-0 flex-1" />
          <Toggle label="Auto-sync" showLabel defaultChecked />
        </div>
        <div className="flex items-start gap-3 sm:gap-5">
          <SegmentedControl look="text" label="Section" options={["Inbox", "Starred", "Sent"]} className="h-[50px] min-w-0 flex-1 [&_button]:px-2 [&_button]:text-[16px] sm:[&_button]:text-[18px]" />
          <Toggle label="Haptics" />
        </div>
        <section className="lg-card lg-thick p-6">
          <h2 className="text-[21px] font-semibold text-lg-ink">Tip of the week</h2>
          <p className="mt-2 text-[15px] text-lg-muted">Pin the views you open most. They stay one click away on every device.</p>
        </section>
      </div>
    </div>
  );
}
