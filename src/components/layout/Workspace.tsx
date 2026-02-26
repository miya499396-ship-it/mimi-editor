import { forwardRef } from "react";

const Workspace = forwardRef<HTMLDivElement, { children: React.ReactNode }>(
  ({ children }, ref) => {
    return (
      <div className="workspace" ref={ref}>
        <div className="workspace-inner">
          {children}
        </div>
      </div>
    );
  }
);

export default Workspace;
