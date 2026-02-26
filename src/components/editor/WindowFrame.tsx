import { useRef } from "react";

type Position = { x: number; y: number };
type Size = { width: number; height: number };

type Props = {
  x: number;
  y: number;
  width: number;
  height: number;

  onMove: (pos: Position) => void;
  onDragEnd: (pos: Position) => void;

  onResize: (size: Size) => void;
  onResizeEnd: (size: Size) => void;

  children: React.ReactNode;
};

function WindowFrame({
  x,
  y,
  width,
  height,
  onMove,
  onDragEnd,
  onResize,
  onResizeEnd,
  children,
}: Props) {
  /* =========================
     Drag state
  ========================= */

  const dragRef = useRef<{
    start: Position | null;
    current: Position;
  }>({
    start: null,
    current: { x, y },
  });

  /* =========================
     Resize state
  ========================= */

  const resizeRef = useRef<{
    start: (Position & Size) | null;
    current: Size;
    active: boolean;
  }>({
    start: null,
    current: { width, height },
    active: false,
  });

  /* =========================
     Drag handlers
  ========================= */

  const handleDragStart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (resizeRef.current.active) return;

    dragRef.current.start = {
      x: e.clientX - x,
      y: e.clientY - y,
    };
    dragRef.current.current = { x, y };

    window.addEventListener("mousemove", handleDragMove);
    window.addEventListener("mouseup", handleDragEnd);
  };

  const handleDragMove = (e: MouseEvent) => {
    if (!dragRef.current.start) return;

    const next = {
      x: e.clientX - dragRef.current.start.x,
      y: e.clientY - dragRef.current.start.y,
    };

    dragRef.current.current = next;
    onMove(next);
  };

  const handleDragEnd = () => {
    if (dragRef.current.start) {
      onDragEnd(dragRef.current.current);
    }

    dragRef.current.start = null;

    window.removeEventListener("mousemove", handleDragMove);
    window.removeEventListener("mouseup", handleDragEnd);
  };

  /* =========================
     Resize handlers
  ========================= */

  const handleResizeStart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    resizeRef.current.active = true;
    resizeRef.current.start = {
      x: e.clientX,
      y: e.clientY,
      width,
      height,
    };

    window.addEventListener("mousemove", handleResizeMove);
    window.addEventListener("mouseup", handleResizeEnd);
  };

  const handleResizeMove = (e: MouseEvent) => {
    if (!resizeRef.current.start) return;

    const next = {
      width:
        resizeRef.current.start.width +
        (e.clientX - resizeRef.current.start.x),
      height:
        resizeRef.current.start.height +
        (e.clientY - resizeRef.current.start.y),
    };

    resizeRef.current.current = next;
    onResize(next);
  };

  const handleResizeEnd = () => {
    if (resizeRef.current.start) {
      onResizeEnd(resizeRef.current.current);
    }

    resizeRef.current.start = null;
    resizeRef.current.active = false;

    window.removeEventListener("mousemove", handleResizeMove);
    window.removeEventListener("mouseup", handleResizeEnd);
  };

  /* =========================
     Render
  ========================= */

  return (
    <div
      className="window-frame"
      style={{ left: x, top: y, width, height }}
    >
      <div
        className="window-drag-handle"
        onMouseDown={handleDragStart}
        aria-label="ウインドウをドラッグ"
      >
        ⠿
      </div>

      <div className="window-body">{children}</div>

      <div
        className="resize-handle"
        onMouseDown={handleResizeStart}
      />
    </div>
  );
}

export default WindowFrame;
