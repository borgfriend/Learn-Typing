import type React from "react";

interface CardProps {
  children?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ children }) => (
  <div className="p-6 m-4 bg-gray-800 rounded-sm shadow-lg">{children}</div>
);
