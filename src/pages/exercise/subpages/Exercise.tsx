import type React from "react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ExerciseChar } from "../../../../src/components/ExerciseChar/ExerciseChar";

export const Exercise: React.FC<{
  lesson: CharField[];
  completeLesson: (stats: { mistakes: number; time: number }) => void;
}> = ({ lesson, completeLesson }) => {
  const navigate = useNavigate();
  const [exerciseFields, setExerciseFields] = useState<CharField[]>(lesson);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [startTime, setStartTime] = useState<Date>(new Date());

  const isLastIndex = currentIndex === exerciseFields.length;
  const mistakes = exerciseFields.filter((val) => val.color === "error").length;
  const accuracy =
    currentIndex > 0 ? Math.round(((currentIndex - mistakes) / currentIndex) * 100) : 0;
  const elapsed = Math.floor(calculatePassedTime(startTime));

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // ESC key: return to overview
      if (e.key === "Escape") {
        e.preventDefault();
        navigate("/");
        return;
      }

      // Prevent spacebar from scrolling
      if (e.key === " ") {
        e.preventDefault();
      }

      if (currentIndex === 0) {
        setStartTime(new Date());
      }

      if (isLastIndex) {
        completeLesson({
          mistakes: calculateMistakes(exerciseFields),
          time: calculatePassedTime(startTime),
        });
        return;
      }
      const keyValue = e.key === "Enter" ? "\n" : e.key;

      const newExerciseFields = [...exerciseFields];
      const field = exerciseFields[currentIndex];
      newExerciseFields[currentIndex] = {
        color: field.value === keyValue ? "ok" : "error",
        value: field.value,
      };
      setExerciseFields(newExerciseFields);
      setCurrentIndex(currentIndex + 1);
    };

    document.addEventListener("keydown", handleKeyPress);

    return () => {
      document.removeEventListener("keydown", handleKeyPress);
    };
  }, [isLastIndex, exerciseFields, currentIndex, completeLesson, startTime, navigate]);

  const text = exerciseFields.map((item, index) => (
    <ExerciseChar key={`${item.value}-${index}`} data={item} isCurrent={index === currentIndex} />
  ));

  const progress = currentIndex > 0 ? Math.round((currentIndex / exerciseFields.length) * 100) : 0;

  return (
    <section className="exercise-container">
      <div className="exercise-status-bar">
        <span>Fortschritt: {progress}%</span>
        <span>Genauigkeit: {accuracy}%</span>
        <span>Zeit: 0:{elapsed.toString().padStart(2, "0")}</span>
      </div>
      <div className="exercise-text-area">{text}</div>
      <div className="exercise-hint">ESC Zurück</div>
    </section>
  );
};

const calculateMistakes = (lesson: CharField[]) => {
  return lesson.filter((val) => val.color === "error").length;
};

export const calculatePassedTime = (startTime: Date) => {
  return (Date.now() - startTime.getTime()) / 1000;
};
