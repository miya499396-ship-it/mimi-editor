import { Repeat } from "lucide-react";
import IconButton from "../ui/IconButton";

type PaneType = "manuscript" | "plot";

type Props = {
  activePane: PaneType;
  onSwitchToManuscript: () => void;
  onSwitchToPlot: () => void;
};

function SingleViewSwitcher({
  activePane,
  onSwitchToManuscript,
  onSwitchToPlot,
}: Props) {
  const isManuscriptActive = activePane === "manuscript";

  return (
<IconButton
  icon={Repeat}
  variant="editor"
  ariaLabel={
    isManuscriptActive
      ? "プロットに切り替え"
      : "本文に切り替え"
  }
  onClick={
    isManuscriptActive
      ? onSwitchToPlot
      : onSwitchToManuscript
  }
/>

  );
}

export default SingleViewSwitcher;
