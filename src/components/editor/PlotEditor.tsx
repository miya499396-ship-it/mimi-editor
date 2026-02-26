import { Lightbulb, Download } from "lucide-react";
import IconButton from "../ui/IconButton";

import TextEditor from "./TextEditor";
import SingleViewSwitcher from "./SingleViewSwitcher";

type PaneType = "manuscript" | "plot";

type Props = {
  value: string;
  onChange: (value: string) => void;

  onRequestEvaluation: () => void;
  onRequestExport: () => void;

  isSplitView: boolean;

  activePane: PaneType;
  onSwitchToManuscript: () => void;
  onSwitchToPlot: () => void;
};

function PlotEditor({
  value,
  onChange,
  onRequestEvaluation,
  onRequestExport,
  isSplitView,
  activePane,
  onSwitchToManuscript,
  onSwitchToPlot,
}: Props) {
  const showSwitcher = !isSplitView;


  return (
    <div className="plot-editor">
      <div className="editor-paper">
<div className="editor-indexes">
  <IconButton
    icon={Lightbulb}
    variant="editor"
    ariaLabel="プロットをコピー"
    onClick={onRequestEvaluation}
  />

  <IconButton
    icon={Download}
    variant="editor"
    ariaLabel="プロットを出力"
    onClick={onRequestExport}
  />

  {showSwitcher && (
            <SingleViewSwitcher
              activePane={activePane}
              onSwitchToManuscript={onSwitchToManuscript}
              onSwitchToPlot={onSwitchToPlot}
            />
          )}
        </div>

<TextEditor
  value={value}
  onChange={onChange}
  placeholder="プロット"
  editorType="plot"
/>
      </div>
    </div>
  );
}

export default PlotEditor;
