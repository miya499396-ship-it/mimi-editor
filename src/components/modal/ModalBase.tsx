import { useEffect } from "react";

type ModalAction = {
  label: string;
  onClick: () => void;
};

type Props = {
  onClose: () => void;
  children: React.ReactNode;

  backgroundColor?: string; 
  textColor?: string;       

  leftActions?: ModalAction[];
  rightActions?: ModalAction[];
};


function ModalBase({
  onClose,
  children,
  backgroundColor,
  textColor,
  leftActions = [],
  rightActions = [],
}: Props) {

  // Escキーで閉じる
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
<div
  className="modal-container"
  onClick={(e) => e.stopPropagation()}
  style={{
    background: backgroundColor,
    color: textColor,
  }}
>
  <div className="modal-header">
    <button className="modal-close" onClick={onClose}>
      ×
    </button>
  </div>

  <div className="modal-content">
    {children}
  </div>

        {/* フッター（常に最下部） */}
        {(leftActions.length > 0 || rightActions.length > 0) && (
          <div className="modal-footer">
            <div className="modal-actions-left">
              {leftActions.map((action, index) => (
                <button key={index} onClick={action.onClick}>
                  {action.label}
                </button>
              ))}
            </div>

            <div className="modal-actions-right">
              {rightActions.map((action, index) => (
                <button key={index} onClick={action.onClick}>
                  {action.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ModalBase;
