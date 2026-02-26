import {
  Columns,
  MessageCircle,
  Settings,
  Info,
} from "lucide-react";
import IconButton from "../ui/IconButton";

type Props = {
  viewMode: "single" | "split";
  isMenuVisible: boolean;
  onToggleMenu: () => void;
  onToggleView: () => void;
  onOpenPromptSettings: () => void;
  onOpenGlobalSettings: () => void;
  onOpenGuide: () => void;
};



function MenuBar({
  viewMode,
  isMenuVisible,
  onToggleMenu,
  onToggleView,
  onOpenPromptSettings,
  onOpenGlobalSettings,
  onOpenGuide,
}: Props) {

  return (
    <div className="menu-bar">
      <div className="menu-left">
        {isMenuVisible && "mimi-editor"}
      </div>

      <div className="menu-right">
{isMenuVisible && (
  <>
<IconButton
  icon={Columns}
  variant="menu"
  ariaLabel="画面分割切替"
  title={
    viewMode === "split"
      ? "分割表示中（クリックで1画面）"
      : "1画面表示中（クリックで分割）"
  }
  active={viewMode === "split"}
  onClick={onToggleView}
/>

<IconButton
  icon={MessageCircle}
  variant="menu"
  ariaLabel="プロンプト設定"
  onClick={onOpenPromptSettings}
/>

<IconButton
  icon={Settings}
  variant="menu"
  ariaLabel="全体設定"
  onClick={onOpenGlobalSettings}
/>

<IconButton
  icon={Info}
  variant="menu"
  ariaLabel="ガイド"
  onClick={onOpenGuide}
/>

  </>
)}


        <button
          className="menu-toggle-button"
          onClick={onToggleMenu}
        >
          {isMenuVisible ? "×" : "≡"}
        </button>
      </div>
    </div>
  );
}


export default MenuBar;
