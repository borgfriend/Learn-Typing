export interface LessonStats {
  lessonId: number;
  bestTime: number;
  completedAt: string;
  mistakes: number;
}

const STORAGE_KEY = "learn-typing-lessons";

export const lessonStorage = {
  getAllStats(): LessonStats[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  getStats(lessonId: number): LessonStats | undefined {
    const stats = this.getAllStats();
    return stats.find((s) => s.lessonId === lessonId);
  },

  updateStats(lessonId: number, time: number, mistakes: number): LessonStats {
    const allStats = this.getAllStats();
    const existingIndex = allStats.findIndex((s) => s.lessonId === lessonId);

    const newStats: LessonStats = {
      lessonId,
      bestTime: time,
      completedAt: new Date().toISOString(),
      mistakes,
    };

    if (existingIndex >= 0) {
      const existing = allStats[existingIndex];
      newStats.bestTime = Math.min(existing.bestTime, time);
      allStats[existingIndex] = newStats;
    } else {
      allStats.push(newStats);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(allStats));
    return newStats;
  },

  isCompleted(lessonId: number): boolean {
    return this.getStats(lessonId) !== undefined;
  },
};
