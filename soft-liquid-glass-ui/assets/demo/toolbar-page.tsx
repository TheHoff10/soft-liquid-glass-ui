/**
 * Floating toolbar example (variant "frost" + .lg-studio--cool): one horizontal lens stadium on a cool
 * blue-gray sweep, three circular icon buttons and a raised primary pill. The primary is LIGHT and raised, not black.
 */
import { Bell, FolderOpen, MessageCircle } from "lucide-react";
import { Button, IconButton, Toolbar } from "@/components/glass";

export default function ToolbarPage() {
  return (
    <div data-variant="frost" className="lg-studio lg-studio--cool grid min-h-[100dvh] place-items-center overflow-hidden p-10">
      <Toolbar aria-label="Quick actions" className="origin-center gap-6 px-5 py-4 max-md:scale-[0.5]">
        <IconButton size="lg" label="Messages" icon={<MessageCircle />} className="size-[72px] [&_svg]:size-7" />
        <IconButton size="lg" label="Files" icon={<FolderOpen />} className="size-[72px] [&_svg]:size-7" />
        <IconButton size="lg" label="Alerts" icon={<Bell />} className="size-[72px] [&_svg]:size-7" />
        <Button variant="raised" size="xl" className="h-[72px] px-11 text-[26px] font-normal">Get started</Button>
      </Toolbar>
    </div>
  );
}
