'use client'
import useTheme from "@/hooks/useTheme"

const TestPage = () => {
    const {theme, setThemeWithStorage} = useTheme()
    const toggleTheme = () => {
        if (theme === 'dark') {
            setThemeWithStorage('light')
        } else {            
            setThemeWithStorage('dark')
        }
    }
  return (
    <div>
        <h1 className='text-2xl font-extrabold px-5 py-2'>
            Test Page
        </h1>
        <div>
            <h2 className="text-lg font-semibold">Current Theme: {theme}</h2>
            <button onClick={toggleTheme} className="ml-5 px-3 py-1 bg-blue-500 text-white rounded">
                Toggle Theme
            </button>
        </div>
    </div>
  )
}

export default TestPage