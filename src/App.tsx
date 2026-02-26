import { useEffect, useRef, useState } from "react";
import MenuBar from "./components/layout/MenuBar";
import StatusBar from "./components/layout/StatusBar";
import Workspace from "./components/layout/Workspace";
import WindowFrame from "./components/editor/WindowFrame";
import SplitView from "./components/editor/SplitView";
import ManuscriptEditor from "./components/editor/ManuscriptEditor";
import PlotEditor from "./components/editor/PlotEditor";
import PromptSettingsModal from "./components/modal/PromptSettingsModal";
import GlobalSettingModal from "./components/modal/GlobalSettingModal";
import GuideModal from "./components/modal/GuideModal";
import { buildPrompt } from "./logic/buildPrompt";
import { interpolateHex, hexToRgb, rgbToHex } from "./logic/colorUtils";


/* =========================
   Types
========================= */

type ViewMode = "single" | "split";
type PaneType = "manuscript" | "plot";
type ModalType =
  | null
  | "prompt"
  | "globalSetting"
  | "guide";

type TextSettings = {
  mode: "light" | "dark";

  backgroundLevel: number;   // 0–100
  textLevel: number;         // 0–100

  fontFamily: string;

  fontSize: number;          // px
  lineHeight: number;        // %
};


/* =========================
   Constants
========================= */

const MIN_WIDTH = 400;
const MIN_HEIGHT = 300;

/* =========================
   App
========================= */

function App() {
  /* =========================
     UI / Layout
  ========================= */

  const [isMenuVisible, setIsMenuVisible] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>("split");
  const [splitRatio, setSplitRatio] = useState(50);
  const [activePane, setActivePane] = useState<PaneType>("manuscript");

  /* =========================
     Editor state
  ========================= */

  const [manuscript, setManuscript] = useState("");
  const [plot, setPlot] = useState("");
  const [title, setTitle] = useState("");
  const [progress, setProgress] = useState(0);

  /* =========================
     Window geometry
  ========================= */

  const [windowPos, setWindowPos] = useState({ x: 0, y: 0 });
  const [windowSize, setWindowSize] = useState({ width: 800, height: 600 });
  const workspaceRef = useRef<HTMLDivElement | null>(null);

  /* =========================
     Prompt / Settings
  ========================= */

  const [prompts, setPrompts] = useState({
    plot: "プロットを評価してください。",
    manuscriptDraft: "未完成の本文を評価してください。",
    manuscriptCompleted: "完成した本文を評価してください。",
  });

  const [showCharCount, setShowCharCount] = useState(true);
  const [showState, setShowState] = useState(true);

  const [textSettings, setTextSettings] = useState<TextSettings>({
  mode: "light",

  backgroundLevel: 0,
  textLevel: 0,

  fontFamily: "serif",

  fontSize: 16,
  lineHeight: 160,
});

// =========================
// モード別 色レンジ定義
// =========================

const lightRanges = {
  background: {
    min: "#fffefd",
    max: "#e5e4e4",
  },
  text: {
    min: "#000000",
    max: "#4a4a4a",
  },
};

const darkRanges = {
  background: {
    min: "#1e1e1e",
    max: "#4a4a4a",
  },
  text: {
    min: "#ffffff",
    max: "#cfcfcf",
  },
};

// =========================
// 現在モードのレンジ取得
// =========================

const currentRanges =
  textSettings.mode === "light"
    ? lightRanges
    : darkRanges;

    // =========================
// 実際の色を計算
// =========================

const computedBackgroundColor = interpolateHex(
  currentRanges.background.min,
  currentRanges.background.max,
  textSettings.backgroundLevel
);

const computedTextColor = interpolateHex(
  currentRanges.text.min,
  currentRanges.text.max,
  textSettings.textLevel
);

// =========================
// surface 色（ウインドウ用）
// =========================

// 背景色を少し補正するためのヘルパー
const adjustHex = (
  hex: string,
  amount: number // -255 ～ +255
) => {
  const { r, g, b } = hexToRgb(hex);

  const clamp = (v: number) =>
    Math.max(0, Math.min(255, v));

  return rgbToHex(
    clamp(r + amount),
    clamp(g + amount),
    clamp(b + amount)
  );
};

// ライト時は少し暗く、ダーク時は少し明るく
const computedSurfaceColor =
  textSettings.mode === "light"
    ? adjustHex(computedBackgroundColor, -10)
    : adjustHex(computedBackgroundColor, 10);


  /* =========================
     Auto save
  ========================= */

const [autoSaveInterval, setAutoSaveInterval] =
  useState<"off" | "low" | "medium" | "high">("high");

  /* =========================
     Modal / Status
  ========================= */

  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  /* =========================
     Persistence helpers
  ========================= */

  const [isRestored, setIsRestored] = useState(false);
  const autoSaveTimerRef = useRef<number | null>(null);

const latestStateRef = useRef({
  manuscript,
  plot,
  title,
  progress,
  prompts,
  viewMode,
  activePane,
  windowPos,
  windowSize,
  showState,
  showCharCount,
  autoSaveInterval,
  textSettings,   
});


useEffect(() => {
latestStateRef.current = {
  manuscript,
  plot,
  title,
  progress,
  prompts,
  viewMode,
  activePane,
  windowPos,
  windowSize,
  showState,
  showCharCount,
  autoSaveInterval,
  textSettings,   
};

},[
  manuscript,
  plot,
  title,
  progress,
  prompts,
  viewMode,
  activePane,
  windowPos,
  windowSize,
  showState,
  showCharCount,
  autoSaveInterval,
  textSettings,  
]);




  /* =========================
     Restore
  ========================= */

  useEffect(() => {
    try {
      const raw = localStorage.getItem("mimi-editor-state");
      if (raw) {
        const data = JSON.parse(raw);

        if (typeof data.manuscript === "string") setManuscript(data.manuscript);
        if (typeof data.plot === "string") setPlot(data.plot);
        if (typeof data.title === "string") setTitle(data.title);
        if (typeof data.progress === "number") setProgress(data.progress);
        if (data.prompts) setPrompts(data.prompts);

        if (data.viewMode === "single" || data.viewMode === "split")
          setViewMode(data.viewMode);
        if (data.activePane === "manuscript" || data.activePane === "plot")
          setActivePane(data.activePane);

if (typeof data.showState === "boolean")
  setShowState(data.showState);

if (typeof data.showCharCount === "boolean")
  setShowCharCount(data.showCharCount);


  if (
    data.autoSaveInterval === "off" ||
    data.autoSaveInterval === "low" ||
    data.autoSaveInterval === "medium" ||
    data.autoSaveInterval === "high"
  )
    setAutoSaveInterval(data.autoSaveInterval);

  if (data.textSettings) {
    setTextSettings(data.textSettings);
  }

  if (data.windowPos) setWindowPos(data.windowPos);
  if (data.windowSize) setWindowSize(data.windowSize);

      }

      const layoutRaw = localStorage.getItem("mimi-editor-layout");
      if (layoutRaw) {
        const layout = JSON.parse(layoutRaw);
        if (typeof layout.splitRatio === "number")
          setSplitRatio(layout.splitRatio);
      }
    } catch (e) {
      console.error("restore error", e);
    } finally {
      setIsRestored(true);
    }
  }, []);

  /* =========================
     Auto save
  ========================= */

useEffect(() => {
  if (!isRestored || autoSaveInterval === "off") return;

  const intervalMs =
    autoSaveInterval === "low"
      ? 30000
      : autoSaveInterval === "medium"
      ? 10000
      : 800;

    if (autoSaveTimerRef.current)
      clearInterval(autoSaveTimerRef.current);

    autoSaveTimerRef.current = window.setInterval(() => {
      localStorage.setItem(
        "mimi-editor-state",
        JSON.stringify(latestStateRef.current)
      );
    }, intervalMs);

    return () => {
      if (autoSaveTimerRef.current) {
        clearInterval(autoSaveTimerRef.current);
        autoSaveTimerRef.current = null;
      }
    };
 }, [isRestored, autoSaveInterval]);



  /* =========================
     Window control
  ========================= */

  const clampWindowPos = (pos: { x: number; y: number }) => {
    if (!workspaceRef.current) return pos;
    const rect = workspaceRef.current.getBoundingClientRect();

    return {
      x: Math.max(0, Math.min(pos.x, rect.width - windowSize.width)),
      y: Math.max(0, Math.min(pos.y, rect.height - windowSize.height)),
    };
  };

const handleMoveWindow = (pos: { x: number; y: number }) => {
  const clamped = clampWindowPos(pos);
  setWindowPos(clamped);
};


  const handleResize = (size: { width: number; height: number }) => {
    if (!workspaceRef.current) return;
    const rect = workspaceRef.current.getBoundingClientRect();

    const clamped = {
      width: Math.max(
        MIN_WIDTH,
        Math.min(size.width, rect.width - windowPos.x)
      ),
      height: Math.max(
        MIN_HEIGHT,
        Math.min(size.height, rect.height - windowPos.y)
      ),
    };

    setWindowSize(clamped);
  };
useEffect(() => {
  const handleResizeWindow = () => {
    if (!workspaceRef.current) return;

    const rect = workspaceRef.current.getBoundingClientRect();

    setWindowSize((prev) => {
      const newWidth = Math.min(prev.width, rect.width);
      const newHeight = Math.min(prev.height, rect.height);

      return {
        width: Math.max(MIN_WIDTH, newWidth),
        height: Math.max(MIN_HEIGHT, newHeight),
      };
    });

    setWindowPos((prev) => {
      return clampWindowPos(prev);
    });
  };

  window.addEventListener("resize", handleResizeWindow);

  return () => {
    window.removeEventListener("resize", handleResizeWindow);
  };
}, []);
  /* =========================
     Save helpers
  ========================= */

  const notify = (message: string) => {
    setStatusMessage(message);
    setTimeout(() => setStatusMessage(null), 2000);
  };

  const saveAppState = () => {
    try {
      localStorage.setItem(
        "mimi-editor-state",
        JSON.stringify(latestStateRef.current)
      );
      notify("保存しました");
    } catch (e) {
      console.error("save error", e);
    }
  };

  const saveSplitRatioLayout = (ratio: number) => {
    try {
      localStorage.setItem(
        "mimi-editor-layout",
        JSON.stringify({ splitRatio: ratio })
      );
    } catch (e) {
      console.error("layout save error", e);
    }
  };

  /* =========================
     Actions
  ========================= */
const pad = (num: number) => num.toString().padStart(2, "0");

const getTimestamp = () => {
  const now = new Date();
  const MM = pad(now.getMonth() + 1);
  const DD = pad(now.getDate());
  const HH = pad(now.getHours());
  const mm = pad(now.getMinutes());
  return `${MM}${DD}${HH}${mm}`;
};

const sanitizeTitle = (raw: string) => {
  const trimmed = raw.trim();
  if (!trimmed) return "無題";
  return trimmed.replace(/[\\/:*?"<>|]/g, "");
};

const handleExportManuscript = () => {
  const safeTitle = sanitizeTitle(title);
  const timestamp = getTimestamp();
  const fileName = `${safeTitle}_${timestamp}.txt`;

  const blob = new Blob([manuscript], {
    type: "text/plain;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);

  notify("出力を開始しました");
};

const handleExportPlot = () => {
  const safeTitle = sanitizeTitle(title);
  const timestamp = getTimestamp();

  const baseName =
    safeTitle === "無題"
      ? "Plot_無題"
      : `Plot_${safeTitle}`;

  const fileName = `${baseName}_${timestamp}.txt`;

  const blob = new Blob([plot], {
    type: "text/plain;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);

  notify("出力を開始しました");
};

const handleRequestEvaluation = async (target: PaneType) => {
  const prompt =
    target === "manuscript"
      ? buildPrompt({
          type: "manuscript",
          completed: progress === 100,
          title,
          manuscript,
          plot,
          prompts,
        })
      : buildPrompt({ type: "plot", plot, prompts });

  await navigator.clipboard.writeText(prompt);
  notify("コピーしました");
};

/* =========================
   Keyboard shortcuts
========================= */

useEffect(() => {
  const handleKeyDown = (e: KeyboardEvent) => {
    const isCtrl = e.ctrlKey || e.metaKey;

    // Ctrl + Enter → 出力（フォーカス依存）
    if (isCtrl && e.key === "Enter") {
      const activeEl = document.activeElement as HTMLElement | null;
      const editorType = activeEl?.getAttribute("data-editor-type");

      if (!editorType) return; // textarea以外なら何もしない

      e.preventDefault();

      if (editorType === "manuscript") {
        handleExportManuscript();
      } else if (editorType === "plot") {
        handleExportPlot();
      }

      return;
    }

    // Ctrl + S → 内部保存
    if (isCtrl && e.key.toLowerCase() === "s") {
      e.preventDefault();
      saveAppState();
    }
  };

  window.addEventListener("keydown", handleKeyDown);
  return () => {
    window.removeEventListener("keydown", handleKeyDown);
  };
}, [
  handleExportManuscript,
  handleExportPlot,
  saveAppState,
]);

  /* =========================
     Render
  ========================= */

  const isSplit = viewMode === "split" && isRestored;

return (
<div
  className="app-root"
  style={
  {
    "--theme-bg": computedBackgroundColor,
    "--theme-surface": computedSurfaceColor,
    "--theme-text": computedTextColor,
    "--theme-font-size": `${textSettings.fontSize}px`,
    "--theme-line-height": `${textSettings.lineHeight}%`,
    "--theme-font-family": textSettings.fontFamily,
    "--theme-border": textSettings.mode === "light"
      ? adjustHex(computedBackgroundColor, -25)
      : adjustHex(computedBackgroundColor, 25),
"--theme-icon": interpolateHex(
  computedTextColor,
  computedBackgroundColor,
  30
),
"--theme-icon-hover": interpolateHex(
  computedTextColor,
  computedBackgroundColor,
  10
),

"--theme-hover": textSettings.mode === "light"
  ? adjustHex(computedSurfaceColor, -10)
  : adjustHex(computedSurfaceColor, 10),

"--theme-active": textSettings.mode === "light"
  ? adjustHex(computedSurfaceColor, -5)
  : adjustHex(computedSurfaceColor, 5),

    "--theme-shadow": textSettings.mode === "light"
      ? "0 1px 2px rgba(0,0,0,0.08)"
      : "0 1px 2px rgba(255,255,255,0.06)",

  } as React.CSSProperties
}
>

      <MenuBar
        viewMode={viewMode}
        isMenuVisible={isMenuVisible}
        onToggleMenu={() => setIsMenuVisible(v => !v)}
        onToggleView={() =>
          setViewMode(viewMode === "split" ? "single" : "split")
        }
        onOpenPromptSettings={() => setActiveModal("prompt")}
        onOpenGlobalSettings={() => setActiveModal("globalSetting")}
        onOpenGuide={() => setActiveModal("guide")}
      />

      <Workspace ref={workspaceRef}>
        <WindowFrame
          {...windowPos}
          {...windowSize}
          onMove={handleMoveWindow}
          onDragEnd={handleMoveWindow}
          onResize={handleResize}
          onResizeEnd={handleResize}
        >
          {isSplit ? (
<SplitView
  ratio={splitRatio}
  onChangeRatio={setSplitRatio}
  onDragEnd={saveSplitRatioLayout}
left={
<ManuscriptEditor
  value={manuscript}
  onChange={setManuscript}

  title={title}
  onChangeTitle={setTitle}

  progress={progress}
  onChangeProgress={setProgress}

  onRequestEvaluation={() =>
    handleRequestEvaluation("manuscript")
  }
  onRequestExport={handleExportManuscript}

  isSplitView
  activePane={activePane}
  onSwitchToManuscript={() => setActivePane("manuscript")}
  onSwitchToPlot={() => setActivePane("plot")}
/>
}
right={
  <PlotEditor
    value={plot}
    onChange={setPlot}
    onRequestEvaluation={() =>
      handleRequestEvaluation("plot")
    }
    onRequestExport={handleExportPlot}
    isSplitView  
    activePane={activePane}
    onSwitchToManuscript={() => setActivePane("manuscript")}
    onSwitchToPlot={() => setActivePane("plot")}
  />
}
            />
          ) : activePane === "manuscript" ? (
<ManuscriptEditor
  value={manuscript}
  onChange={setManuscript}

  title={title}
  onChangeTitle={setTitle}

  progress={progress}
  onChangeProgress={setProgress}

  onRequestEvaluation={() =>
    handleRequestEvaluation("manuscript")
  }
  onRequestExport={handleExportManuscript}

  isSplitView={false}
  activePane={activePane}
  onSwitchToManuscript={() => setActivePane("manuscript")}
  onSwitchToPlot={() => setActivePane("plot")}
/>
          ) : (
<PlotEditor
  value={plot}
  onChange={setPlot}
  onRequestEvaluation={() =>
    handleRequestEvaluation("plot")
  }
  onRequestExport={handleExportPlot}
  isSplitView={false}
  activePane={activePane}
  onSwitchToManuscript={() => setActivePane("manuscript")}
  onSwitchToPlot={() => setActivePane("plot")}
/>
          )}
        </WindowFrame>
      </Workspace>

<StatusBar
  manuscript={manuscript}
  message={statusMessage}
  showState={showState}
  showCount={showCharCount}
/>


      {activeModal === "prompt" && (
        <PromptSettingsModal
          prompts={prompts}
          onChangePrompts={setPrompts}
          onSave={saveAppState}
          onClose={() => setActiveModal(null)}
        />
      )}



{activeModal === "globalSetting" && (
  <GlobalSettingModal
    autoSaveInterval={autoSaveInterval}

    textSettings={textSettings}
    onChangeTextSettings={setTextSettings}

    showState={showState}
    showCharCount={showCharCount}

    onChangeAutoSaveInterval={setAutoSaveInterval}
    onChangeShowState={setShowState}
    onChangeShowCharCount={setShowCharCount}

    onSave={saveAppState}
    onClose={() => setActiveModal(null)}

    backgroundColor={computedBackgroundColor}
    textColor={computedTextColor}
  />
)}

      {activeModal === "guide" && (
        <GuideModal onClose={() => setActiveModal(null)} />
      )}
    </div>
  );
}

export default App;
