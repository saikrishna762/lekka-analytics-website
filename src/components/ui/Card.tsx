import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  id?: string;
}

export function Card({
  children,
  className = "",
  hover = false,
  id,
}: CardProps) {
  return (
    <div
      id={id}
      className={`glass-panel relative rounded-xl p-6 ${
        hover ? "glass-panel-hover" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
