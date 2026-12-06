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
    className += " bg-yellow-400 animate-blink";
  } else if (data.color === "ok") {
    className += " bg-green-400";
  } else if (data.color === "error") {
    className += " bg-red-500";
  }

  return <span className={className}>{displayChar}</span>;
};
