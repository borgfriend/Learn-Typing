import lessonData from "./lessons.json";

export const loadLesson = (id: number) => {
  const lesson = lessonData.find((val: Lesson) => {
    return val.id === id;
  });
  const exerciseFields: CharField[] = [];
  if (lesson) {
    for (const item of lesson.lesson.split("")) {
      exerciseFields.push({ value: item, color: "transparent" });
    }
  }

  return exerciseFields;
};
