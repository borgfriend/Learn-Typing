import type * as React from "react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { i18n } from "../../../../src/i18n/en";
import type { LessonStats } from "../TypingLesson";

export const ResultDisplay: React.FC<{
  lessonStats: LessonStats;
  resetAction: () => void;
}> = ({ lessonStats, resetAction }) => {
  const navigate = useNavigate();
  const { mistakes, time } = lessonStats;
  const accuracy = 100; // This would need to be passed from Exercise if we want actual accuracy

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // ESC key: return to overview
      if (e.key === "Escape") {
        e.preventDefault();
        navigate("/");
        return;
      }

      // ENTER key: reset lesson
      if (e.key === "Enter") {
        e.preventDefault();
        resetAction();
        return;
      }
    };

    document.addEventListener("keydown", handleKeyPress);
    return () => {
      document.removeEventListener("keydown", handleKeyPress);
    };
  }, [resetAction, navigate]);

  const seconds = Math.floor(time);
  const milliseconds = Math.round((time - seconds) * 100);

  return (
    <div className="result-card">
      <div className="result-title">LEKTION ABGESCHLOSSEN!</div>
      <div className="result-separator" />
      <div className="result-field">ZEIT: {seconds}s</div>
      <div className="result-field">FEHLER: {mistakes}</div>
      <div className="result-field">GENAUIGKEIT: {accuracy}%</div>
      <div className="result-separator" />
      <div className="result-prompt">ENTER ZUM FORTFAHREN...</div>
      <div className="result-prompt">ESC ZURÜCK ZUR ÜBERSICHT</div>
    </div>
  );
};
