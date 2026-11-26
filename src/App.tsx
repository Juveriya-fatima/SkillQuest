import { useCallback, useEffect, useMemo, useState } from 'react';
import { Code2 } from 'lucide-react';
import { AppShell, NavRoute } from './components/AppShell';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ToastMessage, ToastStack } from './components/ToastBanner';
import { AuthProvider, useAuth } from './context/AuthContext';
import { getLessonById } from './data/courses';
import { pythonLessons } from './data/pythonCourse';
import { loadWorkspacePreferences, saveWorkspacePreferences } from './lib/preferences';
import { AchievementsPage } from './pages/AchievementsPage';
import { AuthPage } from './pages/AuthPage';
import { CoursesPage } from './pages/CoursesPage';
import { DashboardPage } from './pages/DashboardPage';
import { LessonPage } from './pages/LessonPage';
import { DEFAULT_EXAMPLES, PlaygroundPage } from './pages/PlaygroundPage';
import { PracticePage } from './pages/PracticePage';
import { ProfilePage } from './pages/ProfilePage';
import { SettingsPage } from './pages/SettingsPage';
import { CourseId, WorkspacePreferences } from './types';

function AuthenticatedWorkspace() {
  const { user, authReady } = useAuth();

  const [route, setRoute] = useState<NavRoute>('dashboard');
  const [selectedCourse, setSelectedCourse] = useState<CourseId>('python');
  const [activeLessonId, setActiveLessonId] = useState<string>(pythonLessons[0].id);
  const [playgroundState, setPlaygroundState] = useState<{
    language: CourseId;
    code: string;
  }>({
    language: 'python',
    code: DEFAULT_EXAMPLES.python,
  });
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [preferences, setPreferences] = useState<WorkspacePreferences>(() =>
    loadWorkspacePreferences(user?.uid)
  );

  useEffect(() => {
    setPreferences(loadWorkspacePreferences(user?.uid));
  }, [user?.uid]);

  const handleUpdatePreferences = useCallback(
    (next: WorkspacePreferences) => {
      setPreferences(next);
      saveWorkspacePreferences(user?.uid, next);
    },
    [user?.uid]
  );

  const pushToast = useCallback(
    (title: string, detail?: string, variant: 'success' | 'badge' | 'info' = 'success') => {
      if (!preferences.showMotivationalToasts && variant !== 'info') return;
      const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, title, detail, variant }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4500);
    },
    [preferences.showMotivationalToasts]
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const activeLesson = useMemo(
    () => getLessonById(activeLessonId) || pythonLessons[0],
    [activeLessonId]
  );

  const handleOpenCourse = (courseId: CourseId) => {
    setSelectedCourse(courseId);
    setRoute('courses');
  };

  const handleOpenLesson = (lessonId: string) => {
    const found = getLessonById(lessonId);
    if (found) {
      setSelectedCourse(found.courseId);
      setActiveLessonId(found.id);
      setRoute('lesson');
    }
  };

  const handleOpenInPlayground = (language: CourseId, code: string) => {
    setPlaygroundState({ language, code });
    setRoute('playground');
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#F6F7FB] flex items-center justify-center p-6">
        <div className="text-center space-y-3">
          <div className="w-11 h-11 mx-auto rounded-xl bg-gradient-to-br from-[#6D28D9] to-[#4338CA] text-white flex items-center justify-center shadow-sm">
            <Code2 className="w-5 h-5" />
          </div>
          <p className="text-sm font-medium text-slate-600">Loading your SkillQuest workspace...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthPage />;
  }

  return (
    <>
      <AppShell
        currentRoute={route}
        onNavigate={setRoute}
        onOpenCourse={handleOpenCourse}
        onOpenLesson={handleOpenLesson}
      >
        {route === 'dashboard' && (
          <DashboardPage
            onOpenCourse={handleOpenCourse}
            onOpenCourses={() => setRoute('courses')}
            onOpenLesson={handleOpenLesson}
            onOpenAchievements={() => setRoute('achievements')}
            onOpenProfile={() => setRoute('profile')}
          />
        )}

        {route === 'courses' && (
          <CoursesPage
            selectedCourse={selectedCourse}
            onSelectCourse={setSelectedCourse}
            onOpenLesson={handleOpenLesson}
          />
        )}

        {route === 'lesson' && (
          <LessonPage
            lesson={activeLesson}
            onBackToCourse={handleOpenCourse}
            onSelectLesson={handleOpenLesson}
            onOpenInPlayground={handleOpenInPlayground}
            onNotify={pushToast}
          />
        )}

        {route === 'practice' && (
          <PracticePage
            editorFontSize={preferences.editorFontSize}
            onNotify={pushToast}
          />
        )}

        {route === 'playground' && (
          <PlaygroundPage
            initialLanguage={playgroundState.language}
            initialCode={playgroundState.code}
            editorFontSize={preferences.editorFontSize}
          />
        )}

        {route === 'achievements' && <AchievementsPage />}

        {route === 'profile' && <ProfilePage onNotify={pushToast} />}

        {route === 'settings' && (
          <SettingsPage
            preferences={preferences}
            onUpdatePreferences={handleUpdatePreferences}
            onNotify={pushToast}
          />
        )}
      </AppShell>

      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AuthenticatedWorkspace />
      </AuthProvider>
    </ErrorBoundary>
  );
}
