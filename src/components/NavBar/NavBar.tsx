import type React from "react";

interface NavBarProps {
  children?: React.ReactNode;
}

export const NavBar: React.FC<NavBarProps> = ({ children }) => (
  <div className="flex items-center w-full h-20 bg-white border-b border-gray-200 shadow-sm">
    <div className="px-8">{children}</div>
  </div>
);
