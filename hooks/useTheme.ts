import { use, useLayoutEffect, useState } from "react"
import { useTheme as useNextTheme } from "next-themes"


type Theme = "light" | "dark"

/***
 * This is a placeholder for the useTheme hook. 
 * It currently does not return any theme-related values or functions, 
 * but it can be expanded in the future to provide theme management capabilities for the application.
 */
const useTheme = () => {
    const [theme, setTheme]  = useState<Theme>()
    const { theme : nextTheme, setTheme : setNextTheme } = useNextTheme()
    
    const setThemeWithStorage = (newTheme: Theme) => {
        setTheme(newTheme)
        localStorage.setItem("theme", newTheme)
    }

    useLayoutEffect(() => {
        (()=>{
        
        if (localStorage.getItem("theme")) {
            setTheme(localStorage.getItem("theme") as Theme)
            setNextTheme(localStorage.getItem("theme") as Theme)
        } else {
            if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
            setTheme("dark")
            setNextTheme("dark")
            localStorage.setItem("theme", "dark")
        } else {
            setTheme("light")
            setNextTheme("light")

            localStorage.setItem("theme", "light")
        }
        }
        
        
    })()
    }, [])

    useLayoutEffect(() => {
        (()=>{
            if (theme) {
            setNextTheme(theme)
            }
        })()
    }, [setNextTheme, theme])

  return {
    theme,
    nextTheme,
    setTheme,
    setThemeWithStorage
  }
}


export default useTheme