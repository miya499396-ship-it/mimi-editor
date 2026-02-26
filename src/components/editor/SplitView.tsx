import { useEffect, useRef } from "react";

type Props = {
  left: React.ReactNode;
  right: React.ReactNode;
  ratio: number;
  onChangeRatio: (ratio: number) => void;
  onDragEnd: (ratio: number) => void;
};

function SplitView({
  left,
  right,
  ratio,
  onChangeRatio,
  onDragEnd,
}: Props) {
  /* =========================
     Refs
  ========================= */

  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const latestRatioRef = useRef(ratio);

  /* =========================
     Sync latest ratio
  ========================= */

  useEffect(() => {
    latestRatioRef.current = ratio;
  }, [ratio]);

  /* =========================
     Drag handlers
  ========================= */

  const startDrag = () => {
    isDraggingRef.current = true;
    document.body.style.cursor = "col-resize";

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  };

  const endDrag = () => {
    if (!isDraggingRef.current) return;

    isDraggingRef.current = false;
    document.body.style.cursor = "";

    window.removeEventListener("mousemove", handleMouseMove);
    window.removeEventListener("mouseup", handleMouseUp);

    onDragEnd(latestRatioRef.current);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDraggingRef.current || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const newRatio = (offsetX / rect.width) * 100;

    if (newRatio < 10 || newRatio > 90) return;

    latestRatioRef.current = newRatio;
    onChangeRatio(newRatio);
  };

  const handleMouseUp = () => {
    endDrag();
  };

  /* =========================
     Render
  ========================= */

  return (
    <div className="split-view" ref={containerRef}>
      <div className="split-panes">
        <div
          className="split-pane left-pane"
          style={{ width: `${ratio}%` }}
        >
          {left}
        </div>

        <div
          className="split-handle"
          onMouseDown={(e) => {
            e.preventDefault();
            startDrag();
          }}
          aria-label="画面を分割"
        >
          ⋮
        </div>

        <div
          className="split-pane right-pane"
          style={{ width: `${100 - ratio}%` }}
        >
          {right}
        </div>
      </div>
    </div>
  );
}

export default SplitView;
