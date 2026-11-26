import { WorkspacePreferences } from '../types';

export const DEFAULT_PREFERENCES: WorkspacePreferences = {
  editorFontSize: 14,
  dailyXpGoal: 50,
  showMotivationalToasts: true,
};

function storageKey(uid?: string) {
  return `skillquest_prefs_${uid || 'default'}`;
}

export function loadWorkspacePreferences(uid?: string): WorkspacePreferences {
  try {
    const raw = localStorage.getItem(storageKey(uid));
    if (!raw) return DEFAULT_PREFERENCES;
    const parsed = JSON.parse(raw) as Partial<WorkspacePreferences>;
    return {
      editorFontSize:
        parsed.editorFontSize === 13 ||
        parsed.editorFontSize === 14 ||
        parsed.editorFontSize === 15 ||
        parsed.editorFontSize === 16
          ? parsed.editorFontSize
          : DEFAULT_PREFERENCES.editorFontSize,
      dailyXpGoal:
        parsed.dailyXpGoal === 25 ||
        parsed.dailyXpGoal === 50 ||
        parsed.dailyXpGoal === 100
          ? parsed.dailyXpGoal
          : DEFAULT_PREFERENCES.dailyXpGoal,
      showMotivationalToasts:
        typeof parsed.showMotivationalToasts === 'boolean'
          ? parsed.showMotivationalToasts
          : DEFAULT_PREFERENCES.showMotivationalToasts,
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function saveWorkspacePreferences(uid: string | undefined, prefs: WorkspacePreferences) {
  try {
    localStorage.setItem(storageKey(uid), JSON.stringify(prefs));
  } catch {
    // Ignore storage quota errors cleanly
  }
}
