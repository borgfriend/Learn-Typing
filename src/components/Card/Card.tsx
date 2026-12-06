import type React from "react";

interface CardProps {
  children?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ children }) => (
  <div className="terminal-card">{children}</div>
);
