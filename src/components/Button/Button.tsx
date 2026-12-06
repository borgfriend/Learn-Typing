import type React from "react";

type colors = "default" | "primary";

interface IButtonProps {
  onClick?: () => void;
  color?: colors;
  children?: React.ReactNode;
}

const buttonStyles = {
  default: "bg-red-600 hover:bg-red-700",
  primary: "bg-blue-600 hover:bg-blue-700",
};

/**
 * A Button Component
 * A button executes an action when clicked
 */
export const Button: React.FC<IButtonProps> = ({ onClick, children, color = "default" }) => {
  const styles = buttonStyles[color];
  return (
    <button
      onClick={onClick}
      className={`px-3 py-2 font-bold text-white cursor-pointer transition-colors ${styles}`}
    >
      {children}
    </button>
  );
};
