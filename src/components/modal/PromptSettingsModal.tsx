import ModalBase from "./ModalBase";

const DEFAULT_PROMPTS = {
  plot: "PromptSettingsModal_プロット用プロンプト",
  manuscriptDraft: "PromptSettingsModal_未完成本文用プロンプト",
  manuscriptCompleted: "PromptSettingsModal_完成本文用プロンプト",
};

type Prompts = {
  plot: string;
  manuscriptDraft: string;
  manuscriptCompleted: string;
};

type Props = {
  prompts: Prompts;
  onChangePrompts: (p: Prompts) => void;
  onSave: () => void;
  onClose: () => void;
};

function PromptSettingsModal({
  prompts,
  onChangePrompts,
  onSave,
  onClose,
}: Props) {
  const update = (key: keyof Prompts, value: string) => {
    onChangePrompts({
      ...prompts,
      [key]: value,
    });
  };

  return (
    <ModalBase
      onClose={onClose}
      rightActions={[
        { label: "保存", onClick: onSave },
        { label: "閉じる", onClick: onClose },
      ]}
    >
      <h2>指示文設定</h2>

      <div className="prompt-section">
        <label className="prompt-label">プロット用</label>
        <textarea
          className="prompt-textarea"
          value={prompts.plot || DEFAULT_PROMPTS.plot}
          onChange={(e) => update("plot", e.target.value)}
        />
      </div>

      <div className="prompt-section">
        <label className="prompt-label">未完成本文用</label>
        <textarea
          className="prompt-textarea"
          value={
            prompts.manuscriptDraft ||
            DEFAULT_PROMPTS.manuscriptDraft
          }
          onChange={(e) =>
            update("manuscriptDraft", e.target.value)
          }
        />
      </div>

      <div className="prompt-section">
        <label className="prompt-label">完成本文用</label>
        <textarea
          className="prompt-textarea"
          value={
            prompts.manuscriptCompleted ||
            DEFAULT_PROMPTS.manuscriptCompleted
          }
          onChange={(e) =>
            update("manuscriptCompleted", e.target.value)
          }
        />
      </div>
    </ModalBase>
  );
}

export default PromptSettingsModal;
