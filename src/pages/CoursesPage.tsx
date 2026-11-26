import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock,
  FileCheck2,
  Search,
} from 'lucide-react';
import { ProgressBar } from '../components/AnimatedCounter';
import { JavaEmblem, PythonEmblem } from '../components/SkillQuestVisuals';
import { useAuth } from '../context/AuthContext';
import { COURSES } from '../data/courses';
import { CourseId } from '../types';

interface CoursesPageProps {
  selectedCourse: CourseId;
  onSelectCourse: (courseId: CourseId) => void;
  onOpenLesson: (lessonId: string) => void;
}

export function CoursesPage({
  selectedCourse,
  onSelectCourse,
  onOpenLesson,
}: CoursesPageProps) {
  const { profile, lessonProgress } = useAuth();
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState('');

  const course = COURSES[selectedCourse];
  const completedSet = new Set(profile?.completedLessonIds ?? []);
  const passedQuizSet = new Set(profile?.passedQuizIds ?? []);

  const doneInTrack = course.modules
    .flatMap((m) => m.lessons)
    .filter((l) => completedSet.has(l.id)).length;
  const pct = Math.round((doneInTrack / course.totalLessons) * 100);

  const toggleModule = (modId: string) => {
    setExpandedModules((prev) => ({
      ...prev,
      [modId]: prev[modId] === undefined ? false : !prev[modId],
    }));
  };

  const isModuleOpen = (modId: string) => expandedModules[modId] ?? true;

  const q = searchQuery.trim().toLowerCase();
  const filteredModules = course.modules
    .map((mod) => {
      if (!q) return mod;
      const moduleMatch =
        mod.title.toLowerCase().includes(q) || mod.summary.toLowerCase().includes(q);
      const matchingLessons = mod.lessons.filter(
        (l) =>
          moduleMatch ||
          l.title.toLowerCase().includes(q) ||
          l.explanation.some((p) => p.toLowerCase().includes(q))
      );
      return { ...mod, lessons: matchingLessons };
    })
    .filter((mod) => mod.lessons.length > 0);

  const nextRecommendedLesson =
    course.modules.flatMap((m) => m.lessons).find((l) => !completedSet.has(l.id)) ||
    course.modules[0].lessons[0];

  return (
    <div className="space-y-6 animate-fade-slide-up">
      {/* Track Switcher + Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="inline-flex items-center gap-1 p-1 bg-white border border-[#EAECEF] rounded-xl self-start shadow-xs">
          {(['python', 'java'] as CourseId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => onSelectCourse(id)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                selectedCourse === id
                  ? 'bg-[#EDE9FE] text-[#4C1D95]'
                  : 'text-slate-600 hover:text-[#1E1B4B]'
              }`}
            >
              {id === 'python' ? (
                <PythonEmblem className="w-4 h-4" />
              ) : (
                <JavaEmblem className="w-4 h-4" />
              )}
              <span>{id === 'python' ? 'Python Track (11 Modules)' : 'Java Track (12 Modules)'}</span>
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Filter ${course.title} topics...`}
            className="w-full pl-9 pr-3.5 py-2 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5B21B6]/15 focus:border-[#5B21B6]"
          />
        </div>
      </div>

      {/* Course Overview Banner */}
      <section className="bg-gradient-to-r from-[#EEF2FF] via-[#EAE8FF] to-[#E0E7FF] border border-indigo-100 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xs">
        <div className="flex items-start gap-4 max-w-2xl">
          <div className="w-16 h-16 rounded-2xl bg-white border border-indigo-100 flex items-center justify-center shrink-0 shadow-xs">
            {selectedCourse === 'python' ? (
              <PythonEmblem className="w-11 h-11" />
            ) : (
              <JavaEmblem className="w-11 h-11" />
            )}
          </div>
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-[#5B21B6]">
              {course.modules.length} modules · {course.totalLessons} lessons · +100 XP completion
              bonus
            </p>
            <h1 className="font-display text-2xl font-extrabold text-[#1E1B4B]">{course.title}</h1>
            <p className="text-sm text-slate-600 leading-relaxed">{course.description}</p>

            <div className="pt-1 max-w-md">
              <div className="flex items-center justify-between text-xs text-slate-600 mb-1.5">
                <span className="tabular-nums font-medium">
                  {doneInTrack} of {course.totalLessons} lessons completed
                </span>
                <span className="font-mono font-bold text-[#1E1B4B] tabular-nums">{pct}%</span>
              </div>
              <ProgressBar percent={pct} colorClass="bg-[#5B21B6]" />
            </div>
          </div>
        </div>

        <div className="flex lg:justify-end shrink-0">
          <button
            type="button"
            onClick={() => onOpenLesson(nextRecommendedLesson.id)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#5B21B6] hover:bg-[#4C1D95] text-white text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shadow-sm shadow-indigo-950/15"
          >
            <span>{doneInTrack > 0 ? 'Resume Next Lesson' : 'Start Module 1'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Modules & Lessons List */}
      {filteredModules.length === 0 ? (
        <div className="bg-white border border-[#EAECEF] rounded-2xl p-10 text-center shadow-xs">
          <p className="text-sm font-semibold text-[#1E1B4B]">No matching lessons found</p>
          <p className="text-xs text-slate-500 mt-1">
            Try clearing your search query or switching tracks.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="mt-4 px-4 py-2 text-xs font-semibold text-[#5B21B6] bg-[#EDE9FE] rounded-xl hover:bg-[#DDD6FE]"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredModules.map((mod) => {
            const modDone = mod.lessons.filter((l) => completedSet.has(l.id)).length;
            const open = isModuleOpen(mod.id);

            return (
              <div
                key={mod.id}
                className="bg-white border border-[#EAECEF] rounded-2xl overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#FAFBFD] transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-bold text-[#5B21B6]">
                        Module {String(mod.number).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {modDone}/{mod.lessons.length} completed
                      </span>
                    </div>
                    <h2 className="font-display text-base sm:text-lg font-bold text-[#1E1B4B] mt-0.5">
                      {mod.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{mod.summary}</p>
                  </div>

                  <span className="text-slate-400 shrink-0">
                    {open ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </span>
                </button>

                {open && (
                  <div className="border-t border-slate-100 divide-y divide-slate-100">
                    {mod.lessons.map((lesson) => {
                      const isDone = completedSet.has(lesson.id);
                      const isQuizPassed =
                        passedQuizSet.has(lesson.id) || lessonProgress[lesson.id]?.quizPassed;

                      return (
                        <div
                          key={lesson.id}
                          className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAFBFD] transition-colors"
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <span className="mt-0.5 shrink-0">
                              {isDone ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                              ) : (
                                <Circle className="w-5 h-5 text-slate-300" />
                              )}
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[#1E1B4B]">{lesson.title}</p>
                              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-1">
                                <span>{lesson.level}</span>
                                <span aria-hidden="true">·</span>
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {lesson.durationMinutes} min
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>+25 XP</span>
                                {isQuizPassed && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                      <FileCheck2 className="w-3.5 h-3.5" />
                                      Quiz passed
                                    </span>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => onOpenLesson(lesson.id)}
                            className={`px-4 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 ${
                              isDone
                                ? 'bg-[#EDE9FE] hover:bg-[#DDD6FE] text-[#4C1D95]'
                                : 'bg-[#5B21B6] hover:bg-[#4C1D95] text-white'
                            }`}
                          >
                            {isDone ? 'Review Lesson' : 'Start Lesson'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
