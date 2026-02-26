import { countCharacters } from "../../logic/countText";

type Props = {
  manuscript: string;
  message?: string | null;

  // 表示設定
  showState?: boolean;
  showCount?: boolean;
};

function StatusBar({
  manuscript,
  message,
  showState = true,
  showCount = true,
}: Props) {
  const charCount = countCharacters(manuscript);

  return (
<div className="status-bar">
  <div className="status-left">
    {showState &&
      (message ? `State: ${message}` : "State:")}
  </div>

  <div className="status-right">
    {showCount && (
      <>
        {charCount} 文字
      </>
    )}
  </div>
</div>

  );
}

export default StatusBar;
