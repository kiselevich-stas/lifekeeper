import { computed, ref } from 'vue'

export type UiMode = 'rich' | 'simple'

const STORAGE_KEY = 'lifekeeper-ui-mode'
const uiMode = ref<UiMode>('rich')

function canUseBrowserStorage() {
  return typeof window !== 'undefined' && typeof localStorage !== 'undefined'
}

function syncBodyMode(mode: UiMode) {
  if (typeof document !== 'undefined') {
    document.body.dataset.uiMode = mode
  }
}

function loadSavedMode(): UiMode {
  if (!canUseBrowserStorage()) {
    return 'rich'
  }

  return localStorage.getItem(STORAGE_KEY) === 'simple' ? 'simple' : 'rich'
}

function persistMode(mode: UiMode) {
  if (canUseBrowserStorage()) {
    localStorage.setItem(STORAGE_KEY, mode)
  }
}

const initialMode = loadSavedMode()
uiMode.value = initialMode
syncBodyMode(initialMode)

export function useUiMode() {
  function setUiMode(mode: UiMode) {
    uiMode.value = mode
    persistMode(mode)
    syncBodyMode(mode)
  }

  return {
    uiMode,
    isSimpleMode: computed(() => uiMode.value === 'simple'),
    setUiMode,
  }
}
