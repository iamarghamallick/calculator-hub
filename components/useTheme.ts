'use client'

import { useLayoutEffect, useState } from 'react'

function validTheme(value: string | null) {
  return value === 'dark' || value === 'light' ? value : 'system'
}

export function useTheme() {
  const [theme, setTheme] = useState<string>('system')

  useLayoutEffect(() => {
    function restore() {
      const root = document.documentElement
      let next = validTheme(root.dataset.theme ?? null)
      try {
        next = validTheme(window.localStorage.getItem('theme'))
      } catch {
        // Keep the current selection if storage is restricted.
      }
      root.dataset.theme = next
      setTheme(next)
    }

    function sync(event: StorageEvent) {
      if (event.key === 'theme' || event.key === null) restore()
    }

    restore()
    window.addEventListener('storage', sync)
    window.addEventListener('pageshow', restore)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener('pageshow', restore)
    }
  }, [])

  function changeTheme(value: string) {
    const next = validTheme(value)
    document.documentElement.dataset.theme = next
    setTheme(next)
    try {
      window.localStorage.setItem('theme', next)
    } catch {
      // The current page can still use the selected theme.
    }
  }

  return [theme, changeTheme] as const
}
