import type { ComponentType } from "react";

type Variant = "menu" | "editor";

type Props = {
  icon: ComponentType<{ size?: number }>;
  variant: Variant;
  ariaLabel: string;
  onClick?: () => void;
  title?: string;
  active?: boolean; 
};

function IconButton({
  icon: Icon,
  variant,
  ariaLabel,
  onClick,
  title,
  active = false,
}: Props) {
  return (
    <button
      className={`icon-button icon-${variant} ${
        active ? "is-active" : ""
      }`}
      aria-label={ariaLabel}
      title={title}
      onClick={onClick}
    >
      <Icon size={variant === "menu" ? 18 : 20} />
    </button>
  );
}


export default IconButton;
