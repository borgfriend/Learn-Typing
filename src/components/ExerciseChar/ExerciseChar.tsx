import type React from "react";

interface IExerciseChar {
  data: CharField;
  isCurrent: boolean;
}

export const ExerciseChar: React.FC<IExerciseChar> = ({ data, isCurrent }) => {
  let displayChar: React.ReactNode = <>{data.value}</>;
  if (data.value === "\n") {
    displayChar = (
      <span>
        <br />
      </span>
    );
  }

  let className = "font-mono";

  if (isCurrent) {
    className += " bg-yellow-400 text-black animate-pulse";
  } else if (data.color === "ok") {
    className += " bg-green-500 text-black font-bold";
  } else if (data.color === "error") {
    className += " bg-red-500 text-white font-bold";
  }

  return <span className={className}>{displayChar}</span>;
};
