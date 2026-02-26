import { useState, useEffect } from "react";
import ModalBase from "./ModalBase";

type AutoSaveInterval = "off" | "low" | "medium" | "high";

type TextSettings = {
  mode: "light" | "dark";
  backgroundLevel: number;
  textLevel: number;
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
};

type Props = {
  autoSaveInterval: AutoSaveInterval;
  textSettings: TextSettings;
  onChangeTextSettings: (value: TextSettings) => void;
  showState: boolean;
  showCharCount: boolean;
  onChangeAutoSaveInterval: (value: AutoSaveInterval) => void;
  onChangeShowState: (value: boolean) => void;
  onChangeShowCharCount: (value: boolean) => void;
  onSave: () => void;
  onClose: () => void;

  backgroundColor?: string;
  textColor?: string;
};

function GlobalSettingModal({
  autoSaveInterval,
  textSettings,
  onChangeTextSettings,
  showState,
  showCharCount,
  onChangeAutoSaveInterval,
  onChangeShowState,
  onChangeShowCharCount,
  onSave,
  onClose,
  backgroundColor,
  textColor,
}: Props) {

  const [fontSizeInput, setFontSizeInput] = useState(String(textSettings.fontSize));
  const [lineHeightInput, setLineHeightInput] = useState(String(textSettings.lineHeight));

  useEffect(() => {
    setFontSizeInput(String(textSettings.fontSize));
  }, [textSettings.fontSize]);

  useEffect(() => {
    setLineHeightInput(String(textSettings.lineHeight));
  }, [textSettings.lineHeight]);

  return (
<ModalBase
  onClose={onClose}
  backgroundColor={backgroundColor}
  textColor={textColor}
  rightActions={[
        { label: "保存", onClick: onSave },
        { label: "閉じる", onClick: onClose },
      ]}
    >
      <h2>全体設定</h2>

      {/* ================= 自動保存 ================= */}
      <div className="setting-section">
        <div className="setting-title">自動保存</div>

        <label>
          <input
            type="radio"
            checked={autoSaveInterval === "off"}
            onChange={() => onChangeAutoSaveInterval("off")}
          />
          OFF　推奨本文：制限なし
        </label>

        <label>
          <input
            type="radio"
            checked={autoSaveInterval === "low"}
            onChange={() => onChangeAutoSaveInterval("low")}
          />
          低（30秒）　推奨本文：10万字以下
        </label>

        <label>
          <input
            type="radio"
            checked={autoSaveInterval === "medium"}
            onChange={() => onChangeAutoSaveInterval("medium")}
          />
          　中（10秒）　推奨本文：6万字以下
        </label>

        <label>
          <input
            type="radio"
            checked={autoSaveInterval === "high"}
            onChange={() => onChangeAutoSaveInterval("high")}
          />
          高（0.8秒）　推奨本文：2万字以下
        </label>
      </div>

{/* ================= テーマ ================= */}
<div className="setting-section">
  <div className="setting-title">テーマ</div>

  <label>
    <input
      type="radio"
      checked={textSettings.mode === "light"}
      onChange={() =>
        onChangeTextSettings({ ...textSettings, mode: "light" })
      }
    />
    ライトモード
  </label>

  <label>
    <input
      type="radio"
      checked={textSettings.mode === "dark"}
      onChange={() =>
        onChangeTextSettings({ ...textSettings, mode: "dark" })
      }
    />
    ダークモード
  </label>

  <div className="setting-row">
    <span className="setting-label">　背景明度</span>
    <input
      type="range"
      min={0}
      max={100}
      value={textSettings.backgroundLevel}
      onChange={(e) =>
        onChangeTextSettings({
          ...textSettings,
          backgroundLevel: Number(e.target.value),
        })
      }
    />
    <input
      type="number"
      min={0}
      max={100}
      value={textSettings.backgroundLevel}
      onChange={(e) =>
        onChangeTextSettings({
          ...textSettings,
          backgroundLevel: Number(e.target.value),
        })
      }
      className="number-input"
    />
  </div>

  <div className="setting-row">
    <span className="setting-label">　文字明度</span>
    <input
      type="range"
      min={0}
      max={100}
      value={textSettings.textLevel}
      onChange={(e) =>
        onChangeTextSettings({
          ...textSettings,
          textLevel: Number(e.target.value),
        })
      }
    />
    <input
      type="number"
      min={0}
      max={100}
      value={textSettings.textLevel}
      onChange={(e) =>
        onChangeTextSettings({
          ...textSettings,
          textLevel: Number(e.target.value),
        })
      }
      className="number-input"
    />
  </div>
</div>


{/* ================= 文字設定 ================= */}
<div className="setting-section">
  <div className="setting-title">文字設定</div>

  <div className="setting-row">
    <span className="setting-label">　フォント</span>
    <select
      value={textSettings.fontFamily}
      onChange={(e) =>
        onChangeTextSettings({
          ...textSettings,
          fontFamily: e.target.value,
        })
      }
    >
      <option value='"Yu Mincho", serif'>Yu Mincho</option>
      <option value='"Yu Gothic", sans-serif'>Yu Gothic</option>
      <option value="serif">Serif</option>
      <option value="sans-serif">Sans-serif</option>
      <option value="monospace">Monospace</option>
    </select>
  </div>

  <div className="setting-row">
    <span className="setting-label">　サイズ</span>
    <input
      type="number"
      min={10}
      max={40}
      value={fontSizeInput}
      onChange={(e) => setFontSizeInput(e.target.value)}
      onBlur={() => {
        const v = Math.min(40, Math.max(10, Number(fontSizeInput)));
        onChangeTextSettings({ ...textSettings, fontSize: v });
        setFontSizeInput(String(v));
      }}
      className="number-input"
    />
    <span className="unit">px</span>
  </div>

  <div className="setting-row">
    <span className="setting-label">　行間</span>
    <input
      type="number"
      min={100}
      max={300}
      value={lineHeightInput}
      onChange={(e) => setLineHeightInput(e.target.value)}
      onBlur={() => {
        const v = Math.min(300, Math.max(100, Number(lineHeightInput)));
        onChangeTextSettings({ ...textSettings, lineHeight: v });
        setLineHeightInput(String(v));
      }}
      className="number-input"
    />
    <span className="unit">%</span>
  </div>

  <div className="preview-box">
    これは表示サンプルです。<br />
    これは表示サンプルです。<br />
    これは表示サンプルです。
  </div>
</div>

      {/* ================= 表示 ================= */}
      <div className="setting-section">
        <div className="setting-title">表示</div>

        <label>
          <input
            type="checkbox"
            checked={showState}
            onChange={(e) => onChangeShowState(e.target.checked)}
          />
          ステータス表示
        </label>

        <label>
          <input
            type="checkbox"
            checked={showCharCount}
            onChange={(e) => onChangeShowCharCount(e.target.checked)}
          />
          本文文字数表示
        </label>
      </div>
    </ModalBase>
  );
}

export default GlobalSettingModal;