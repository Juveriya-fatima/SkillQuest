import { CourseCatalog, CourseId, Lesson, LessonProgressRecord, UserProfile } from '../types';
import { javaCourse, javaLessons } from './javaCourse';
import { pythonCourse, pythonLessons } from './pythonCourse';

export const COURSES: Record<CourseId, CourseCatalog> = {
  python: pythonCourse,
  java: javaCourse,
};

export const ALL_COURSES: CourseCatalog[] = [pythonCourse, javaCourse];
export const ALL_LESSONS: Lesson[] = [...pythonLessons, ...javaLessons];

export function getLessonById(lessonId: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === lessonId);
}

export function getAdjacentLessons(lesson: Lesson): {
  prev: Lesson | null;
  next: Lesson | null;
} {
  const trackLessons = lesson.courseId === 'python' ? pythonLessons : javaLessons;
  const idx = trackLessons.findIndex((l) => l.id === lesson.id);
  return {
    prev: idx > 0 ? trackLessons[idx - 1] : null,
    next: idx >= 0 && idx < trackLessons.length - 1 ? trackLessons[idx + 1] : null,
  };
}

/**
 * Resolves the student's actual last incomplete lesson:
 * 1. If lastLessonId is incomplete, return it.
 * 2. Otherwise search forward in that course for the next incomplete lesson.
 * 3. Otherwise search preferredTrack / all tracks for the first incomplete lesson.
 * 4. If all lessons are completed, fall back to lastLessonId or first Python lesson.
 */
export function resolveContinueLearningLesson(
  profile: UserProfile | null,
  lessonProgress: Record<string, LessonProgressRecord>
): { lesson: Lesson; allCompleted: boolean } {
  const completedSet = new Set<string>(profile?.completedLessonIds ?? []);
  for (const [id, rec] of Object.entries(lessonProgress)) {
    if (rec?.completed) completedSet.add(id);
  }

  const isIncomplete = (l: Lesson) => !completedSet.has(l.id);

  if (profile?.lastLessonId) {
    const last = getLessonById(profile.lastLessonId);
    if (last) {
      if (isIncomplete(last)) {
        return { lesson: last, allCompleted: false };
      }
      const trackLessons = last.courseId === 'python' ? pythonLessons : javaLessons;
      const lastIdx = trackLessons.findIndex((l) => l.id === last.id);
      const nextAfter = trackLessons.slice(lastIdx + 1).find(isIncomplete);
      if (nextAfter) return { lesson: nextAfter, allCompleted: false };
      const earlierInTrack = trackLessons.find(isIncomplete);
      if (earlierInTrack) return { lesson: earlierInTrack, allCompleted: false };
    }
  }

  const orderedPool =
    profile?.preferredTrack === 'java'
      ? [...javaLessons, ...pythonLessons]
      : [...pythonLessons, ...javaLessons];

  const firstIncomplete = orderedPool.find(isIncomplete);
  if (firstIncomplete) {
    return { lesson: firstIncomplete, allCompleted: false };
  }

  const fallback =
    (profile?.lastLessonId && getLessonById(profile.lastLessonId)) || pythonLessons[0];
  return { lesson: fallback, allCompleted: true };
}

export function searchLessonsAndCourses(query: string): {
  courses: CourseCatalog[];
  lessons: Lesson[];
} {
  const q = query.trim().toLowerCase();
  if (!q) return { courses: [], lessons: [] };

  const courses = ALL_COURSES.filter(
    (c) =>
      c.title.toLowerCase().includes(q) ||
      c.subtitle.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q)
  );

  const lessons = ALL_LESSONS.filter(
    (l) =>
      l.title.toLowerCase().includes(q) ||
      l.moduleTitle.toLowerCase().includes(q) ||
      l.courseId.toLowerCase().includes(q)
  ).slice(0, 7);

  return { courses, lessons };
}
