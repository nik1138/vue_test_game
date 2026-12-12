// Preference-only storage. Quiz progress and rounds are never stored.
// Change the prefix when you start a new game from this template.
export const STORAGE_KEYS = {
  theme: 'vue-test-game-theme',
  language: 'vue-test-game-language',
  questionMode: 'vue-test-game-question-mode',
  questionTopics: 'vue-test-game-question-topics',
  gameMode: 'vue-test-game-game-mode',
  timer: 'vue-test-game-timer',
};

export function readStoredValue(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}
