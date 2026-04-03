import { useLayoutEffect, useState } from "react"


type Theme = "light" | "dark"

/***
 * This is a placeholder for the useTheme hook. 
 * It currently does not return any theme-related values or functions, 
 * but it can be expanded in the future to provide theme management capabilities for the application.
 */
const useTheme = () => {
    const [theme, setTheme]  = useState<Theme>()
    
    const setThemeWithStorage = (newTheme: Theme) => {
        setTheme(newTheme)
        localStorage.setItem("theme", newTheme)
    }

    useLayoutEffect(() => {
        (()=>{
        
        if (localStorage.getItem("theme")) {
            setTheme(localStorage.getItem("theme") as Theme)
        } else {
            if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
            setTheme("dark")
            localStorage.setItem("theme", "dark")
        } else {
            setTheme("light")
            localStorage.setItem("theme", "light")
        }
        }
        
        
    })()
    }, [])
  return {
    theme,
    setTheme,
    setThemeWithStorage
  }
}


export default useTheme