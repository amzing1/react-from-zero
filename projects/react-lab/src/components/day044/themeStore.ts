import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

type ThemeStore = {
  theme: 'light' | 'dark'
  toggleTheme: () => void
}

const themeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: 'light',
      toggleTheme: () =>
        set((prev) => ({ theme: prev.theme === 'light' ? 'dark' : 'light' })),
    }),
    {
      version: 1,
      name: 'react-lab-theme',
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ theme: s.theme }),
      migrate(persisted, version) {
        if (version === 0) {
          const old = persisted as { mode?: 'light' | 'dark' }
          return { theme: old.mode ?? 'light' }
        }
        return persisted as { theme: 'light' | 'dark' }
      },
      onRehydrateStorage: () => (_, error) => {
        if (error) console.error('rehydrate failed', error)
      },
    },
  ),
)

export { themeStore }
