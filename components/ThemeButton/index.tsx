'use client'

import useTheme from "@/hooks/useTheme"

const ThemeButton = () => {
    const {setThemeWithStorage,theme,nextTheme} = useTheme()
  return (
    <button onClick={() => setThemeWithStorage(theme === 'dark' ? 'light' : 'dark')}
    className='bg-blue-500 text-white px-3 py-1 rounded-md text-sm'
    >
        {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        {`Current theme: ${theme}, Next.js theme: ${nextTheme}`} 
    </button>
  )
}

export default ThemeButton