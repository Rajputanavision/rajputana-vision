import React from "react";

export function Card({ children, className }) {
  return (
    <div className={'bg-white dark:bg-[#1f1f1f] shadow-md rounded-2xl p-6 ${className}'}>
      {children}
    </div>
  );
}

export function CardContent({ children, className }) {
  return (
    <div className={'text-gray-800 dark:text-gray-200 ${className}'}>
      {children}
    </div>
  );
}