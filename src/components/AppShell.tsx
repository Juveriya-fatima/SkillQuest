import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  Bell,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  FlaskConical,
  Home,
  LogOut,
  Menu,
  Search,
  Settings,
  Star,
  Trophy,
  User,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { searchLessonsAndCourses } from '../data/courses';
import { formatRelativeTime, getLevelProgress } from '../lib/gamification';
import { CourseId } from '../types';
import { TrophyVisual } from './SkillQuestVisuals';

export type NavRoute =
  | 'dashboard'
  | 'courses'
  | 'lesson'
  | 'practice'
  | 'playground'
  | 'achievements'
  | 'profile'
  | 'settings';

interface AppShellProps {
  currentRoute: NavRoute;
  onNavigate: (route: NavRoute) => void;
  onOpenCourse: (courseId: CourseId) => void;
  onOpenLesson: (lessonId: string) => void;
  children: React.ReactNode;
}

export function AppShell({
  currentRoute,
  onNavigate,
  onOpenCourse,
  onOpenLesson,
  children,
}: AppShellProps) {
  const { user, profile, recentActivities, logout, firestoreOffline } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const [notifOpen, setNotifOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const readKey = `sq_notif_read_${user?.uid || 'anon'}`;
  const [lastReadAt, setLastReadAt] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(readKey);
      return saved ? Number(saved) : 0;
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(readKey);
      setLastReadAt(saved ? Number(saved) : 0);
    } catch {
      setLastReadAt(0);
    }
  }, [readKey]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const totalXp = profile?.totalXp ?? 0;
  const { level } = getLevelProgress(totalXp);

  const unreadCount = useMemo(() => {
    return recentActivities.filter((a) => {
      const t = a.createdAt?.getTime() ?? 0;
      return t > lastReadAt;
    }).length;
  }, [recentActivities, lastReadAt]);

  const markNotificationsRead = () => {
    const now = Date.now();
    setLastReadAt(now);
    try {
      localStorage.setItem(readKey, String(now));
    } catch {
      // Ignore storage error
    }
  };

  const searchResults = useMemo(() => searchLessonsAndCourses(searchQuery), [searchQuery]);
  const hasSearchResults =
    searchResults.courses.length > 0 || searchResults.lessons.length > 0;

  const navItems: Array<{ id: NavRoute; label: string; icon: React.ReactNode }> = [
    { id: 'dashboard', label: 'Dashboard', icon: <Home className="w-[18px] h-[18px]" /> },
    { id: 'courses', label: 'My Courses', icon: <BookOpen className="w-[18px] h-[18px]" /> },
    { id: 'practice', label: 'Practice', icon: <FlaskConical className="w-[18px] h-[18px]" /> },
    { id: 'playground', label: 'Coding Playground', icon: <Code2 className="w-[18px] h-[18px]" /> },
    { id: 'achievements', label: 'Achievements', icon: <Trophy className="w-[18px] h-[18px]" /> },
    { id: 'profile', label: 'My Profile', icon: <User className="w-[18px] h-[18px]" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-[18px] h-[18px]" /> },
  ];

  const isNavActive = (id: NavRoute) =>
    currentRoute === id || (id === 'courses' && currentRoute === 'lesson');

  const handleNavClick = (id: NavRoute) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  const initials = (profile?.displayName || 'SQ')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');

  return (
    <div className="min-h-screen bg-[#F6F7FB] flex text-[#0F172A]">
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-[1px] lg:hidden transition-opacity"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 bg-white border-r border-[#EAECEF] flex flex-col justify-between transition-all duration-200 ease-out lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        } ${collapsed ? 'lg:w-[82px]' : 'w-[250px]'}`}
      >
        <div className="flex flex-col flex-1 min-h-0">
          {/* Brand Header */}
          <div
            className={`h-[72px] px-4 flex items-center shrink-0 ${
              collapsed ? 'lg:justify-center' : 'justify-between'
            }`}
          >
            <button
              type="button"
              onClick={() => handleNavClick('dashboard')}
              className="flex items-center gap-3 text-left focus:outline-none min-w-0"
              title="SkillQuest Dashboard"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6D28D9] to-[#4338CA] text-white flex items-center justify-center shadow-sm shadow-indigo-900/15 shrink-0">
                <Code2 className="w-5 h-5" />
              </div>
              {!collapsed && (
                <div className="min-w-0">
                  <span className="font-display text-lg font-extrabold tracking-tight text-[#1E1B4B] block leading-none">
                    SkillQuest
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium block mt-1 whitespace-nowrap">
                    Learn · Practice · Grow
                  </span>
                </div>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>

            {!collapsed && (
              <button
                type="button"
                onClick={() => setCollapsed(true)}
                className="hidden lg:inline-flex p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                title="Collapse sidebar"
                aria-label="Collapse sidebar"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}
          </div>

          {collapsed && (
            <div className="hidden lg:flex justify-center pb-2">
              <button
                type="button"
                onClick={() => setCollapsed(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                title="Expand sidebar"
                aria-label="Expand sidebar"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Navigation Links */}
          <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const active = isNavActive(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  title={collapsed ? item.label : undefined}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-all whitespace-nowrap ${
                    collapsed ? 'lg:justify-center lg:px-0' : ''
                  } ${
                    active
                      ? 'bg-[#EDE9FE] text-[#4C1D95] font-semibold'
                      : 'text-slate-600 font-medium hover:text-[#1E1B4B] hover:bg-slate-50'
                  }`}
                >
                  <span className={active ? 'text-[#5B21B6]' : 'text-slate-400'}>{item.icon}</span>
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}

            <div className="my-3 border-t border-slate-100" />

            <button
              type="button"
              onClick={logout}
              title={collapsed ? 'Logout' : undefined}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:text-red-700 hover:bg-red-50/70 transition-colors whitespace-nowrap ${
                collapsed ? 'lg:justify-center lg:px-0' : ''
              }`}
            >
              <LogOut className="w-[18px] h-[18px] text-slate-400" />
              {!collapsed && <span>Logout</span>}
            </button>
          </nav>
        </div>

        {/* Bottom Motivation Card */}
        {!collapsed && (
          <div className="p-3.5 shrink-0">
            <div className="rounded-2xl bg-gradient-to-br from-[#EEF2FF] via-[#EDE9FE] to-[#E0E7FF] border border-indigo-100/80 p-4 text-center relative overflow-hidden">
              <div className="w-16 h-16 mx-auto mb-1.5">
                <TrophyVisual className="w-full h-full" />
              </div>
              <p className="font-display text-sm font-bold text-[#1E1B4B]">Keep Learning!</p>
              <p className="text-xs text-slate-600 mt-0.5">You&apos;re doing great!</p>
            </div>
          </div>
        )}
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="h-[72px] bg-[#F6F7FB]/95 backdrop-blur border-b border-[#EAECEF] px-4 sm:px-7 flex items-center justify-between gap-4 sticky top-0 z-30">
          {/* Left: Mobile Menu + Global Search */}
          <div className="flex items-center gap-3 flex-1 min-w-0 max-w-md">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-1 rounded-xl text-slate-600 hover:bg-white border border-transparent hover:border-slate-200"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="relative flex-1" ref={searchRef}>
              <div className="flex items-center gap-2.5 bg-white border border-[#E5E7EB] focus-within:border-[#7C3AED] focus-within:ring-2 focus-within:ring-[#7C3AED]/15 rounded-full px-4 py-2 transition-all shadow-xs">
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="search"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      setSearchFocused(false);
                    }
                  }}
                  placeholder="Search for courses, lessons..."
                  aria-label="Search courses and lessons"
                  className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
                />
              </div>

              {searchFocused && searchQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 mt-2 bg-white border border-[#EAECEF] rounded-2xl shadow-xl shadow-indigo-950/10 overflow-hidden z-50">
                  {!hasSearchResults ? (
                    <div className="p-4 text-xs text-slate-500 text-center">
                      No courses or lessons match &ldquo;{searchQuery}&rdquo;.
                    </div>
                  ) : (
                    <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                      {searchResults.courses.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => {
                            setSearchQuery('');
                            setSearchFocused(false);
                            onOpenCourse(c.id);
                          }}
                          className="w-full px-4 py-2.5 text-left hover:bg-[#F5F3FF] transition-colors flex items-center justify-between gap-2"
                        >
                          <div>
                            <p className="text-xs font-semibold text-[#5B21B6]">Course Track</p>
                            <p className="text-sm font-medium text-slate-900">{c.title}</p>
                          </div>
                          <span className="text-xs text-slate-400">{c.totalLessons} lessons</span>
                        </button>
                      ))}
                      {searchResults.lessons.map((l) => (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() => {
                            setSearchQuery('');
                            setSearchFocused(false);
                            onOpenLesson(l.id);
                          }}
                          className="w-full px-4 py-2.5 text-left hover:bg-[#F5F3FF] transition-colors flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="text-[11px] font-medium text-slate-400 truncate">
                              {l.courseId === 'python' ? 'Python' : 'Java'} · Module {l.moduleNumber}
                            </p>
                            <p className="text-sm font-medium text-slate-900 truncate">{l.title}</p>
                          </div>
                          <span className="text-xs text-[#5B21B6] font-medium shrink-0">Open</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right: Notifications, XP Badge, Avatar Dropdown */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
            {/* Notifications Bell */}
            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => {
                  const next = !notifOpen;
                  setNotifOpen(next);
                  setProfileMenuOpen(false);
                  if (next) markNotificationsRead();
                }}
                aria-label="Notifications"
                className="relative w-10 h-10 rounded-full bg-white border border-[#E5E7EB] hover:border-indigo-200 flex items-center justify-center text-slate-700 hover:text-[#5B21B6] transition-colors"
              >
                <Bell className="w-[18px] h-[18px]" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-[#EAECEF] rounded-2xl shadow-xl shadow-indigo-950/10 overflow-hidden z-50">
                  <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                    <span className="font-display text-sm font-bold text-[#1E1B4B]">
                      Learning Updates
                    </span>
                    <span className="text-xs text-slate-400">Level {level}</span>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                    {recentActivities.length === 0 ? (
                      <div className="p-5 text-center text-xs text-slate-500">
                        No activity notifications yet. Complete a lesson or quiz to get started!
                      </div>
                    ) : (
                      recentActivities.slice(0, 6).map((act) => (
                        <div key={act.id} className="px-4 py-3 flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-slate-800 truncate">
                              {act.title}
                            </p>
                            <p className="text-[11px] text-slate-500 mt-0.5">
                              {formatRelativeTime(act.createdAt)}
                            </p>
                          </div>
                          {act.xpDelta > 0 && (
                            <span className="text-[11px] font-mono font-semibold text-emerald-600 shrink-0 tabular-nums">
                              +{act.xpDelta} XP
                            </span>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* XP Pill */}
            <button
              type="button"
              onClick={() => handleNavClick('achievements')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#EDE9FE] hover:bg-[#E0E7FF] border border-indigo-200/70 text-[#4C1D95] text-xs font-bold transition-colors whitespace-nowrap"
              title="View Achievements & XP"
            >
              <span className="w-5 h-5 rounded-full bg-[#5B21B6] text-white inline-flex items-center justify-center">
                <Star className="w-3 h-3 fill-current" />
              </span>
              <span className="tabular-nums">{totalXp.toLocaleString()} XP</span>
            </button>

            {/* Student Avatar Dropdown */}
            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => {
                  setProfileMenuOpen((v) => !v);
                  setNotifOpen(false);
                }}
                aria-label="Open student account menu"
                className="flex items-center gap-1.5 pl-1 pr-2 py-1 rounded-full bg-white border border-[#E5E7EB] hover:border-indigo-200 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#5B21B6] to-[#4338CA] text-white text-xs font-bold flex items-center justify-center">
                  {initials || 'SQ'}
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white border border-[#EAECEF] rounded-2xl shadow-xl shadow-indigo-950/10 py-1.5 z-50">
                  <div className="px-4 py-2.5 border-b border-slate-100">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {profile?.displayName || 'Student'}
                    </p>
                    <p className="text-xs text-slate-500 truncate">{profile?.email || ''}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      handleNavClick('profile');
                    }}
                    className="w-full px-4 py-2 text-left text-xs font-medium text-slate-700 hover:bg-[#F5F3FF] hover:text-[#4C1D95] flex items-center gap-2.5"
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>My Profile</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      handleNavClick('achievements');
                    }}
                    className="w-full px-4 py-2 text-left text-xs font-medium text-slate-700 hover:bg-[#F5F3FF] hover:text-[#4C1D95] flex items-center gap-2.5"
                  >
                    <Award className="w-3.5 h-3.5" />
                    <span>Achievements</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      handleNavClick('settings');
                    }}
                    className="w-full px-4 py-2 text-left text-xs font-medium text-slate-700 hover:bg-[#F5F3FF] hover:text-[#4C1D95] flex items-center gap-2.5"
                  >
                    <Settings className="w-3.5 h-3.5" />
                    <span>Settings</span>
                  </button>
                  <div className="my-1 border-t border-slate-100" />
                  <button
                    type="button"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      logout();
                    }}
                    className="w-full px-4 py-2 text-left text-xs font-medium text-red-600 hover:bg-red-50 flex items-center gap-2.5"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {firestoreOffline && (
          <div className="bg-amber-50 border-b border-amber-200 px-4 sm:px-7 py-2.5 text-xs text-amber-800">
            Firestore appears offline or unreachable. Check your internet connection or Firebase
            configuration if progress fails to sync.
          </div>
        )}

        <main className="flex-1 p-4 sm:p-6 lg:p-7 max-w-[1440px] w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
