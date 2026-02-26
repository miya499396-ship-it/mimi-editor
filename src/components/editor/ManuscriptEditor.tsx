import { useState } from "react";
import TextEditor from "./TextEditor";
import SingleViewSwitcher from "./SingleViewSwitcher";
import { Pencil, Download } from "lucide-react";
import IconButton from "../ui/IconButton";
import { ChevronDown, ChevronUp } from "lucide-react";

type PaneType = "manuscript" | "plot";

type Props = {
  value: string;
  onChange: (value: string) => void;

  title: string;
  onChangeTitle: (value: string) => void;

  progress: number;
  onChangeProgress: (value: number) => void;

  onRequestEvaluation: () => void;
  onRequestExport: () => void;

  isSplitView: boolean;

  activePane: PaneType;
  onSwitchToManuscript: () => void;
  onSwitchToPlot: () => void;
};

function ManuscriptEditor({
  value,
  onChange,

  title,
  onChangeTitle,

  progress,
  onChangeProgress,

  onRequestEvaluation,
  onRequestExport,

  isSplitView,
  activePane,
  onSwitchToManuscript,
  onSwitchToPlot,
}: Props) {

  const showSwitcher = !isSplitView;

  const [isMetaOpen, setIsMetaOpen] = useState(false);


  return (
    <div className="manuscript-editor">
<div className="editor-paper">

  {/* ▼ 左上 */}
<div className="meta-toggle-left">
  <IconButton
    icon={isMetaOpen ? ChevronUp : ChevronDown}
    variant="editor"
    ariaLabel="メタ情報を開閉"
    onClick={() => setIsMetaOpen(v => !v)}
  />
</div>

<div className="editor-indexes">
  <IconButton
    icon={Pencil}
    variant="editor"
    ariaLabel="本文をコピー"
    onClick={onRequestEvaluation}
  />

  <IconButton
    icon={Download}
    variant="editor"
    ariaLabel="本文を出力"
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

{isMetaOpen && (
  <div className="meta-body">

    <input
      className="meta-title-input"
      type="text"
      value={title}
      onChange={(e) => onChangeTitle(e.target.value)}
      placeholder="作品タイトル"
    />

    <div className="progress-row">
      <span className="progress-label">進捗</span>

<input
  type="range"
  min={0}
  max={100}
  step={10}
  value={progress}
  style={{ "--progress": `${progress}%` } as React.CSSProperties}
  onChange={(e) =>
    onChangeProgress(Number(e.target.value))
  }
/>

      <span className="progress-value">
        {progress === 100 ? "完成" : `${progress}%`}
      </span>
    </div>

  </div>
)}

<TextEditor
  value={value}
  onChange={onChange}
  placeholder="本文"
  editorType="manuscript"
/>
</div>
    </div>
  );
}

export default ManuscriptEditor;
