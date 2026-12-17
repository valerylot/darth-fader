"use client";

import { createContext, useContext, useState } from "react";

// The shape: what a component gets back when it reads this context
interface ThemeValue{
    theme: string;
    toggleTheme: () => void;
}

// The context itself, and the value a component reads when there is no provider
const ThemeContext = createContext<ThemeValue | undefined>(undefined);

// Whatever is written between the provider's tags
interface ThemeProviderProps {
    children: React.ReactNode;
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
    // the state: the one copy of the theme, held here and no where else
    const [theme, setTheme] = useState("light");

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    }

    return (
        // The value: what every component inside the provider reads
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}

// The hook: the one place that reads the context directly, and a clear error when it is called in the wrong place
export const useTheme = () => {
    const value = useContext(ThemeContext);

    if(value === undefined){
        throw new Error("useTheme has to be called inside a ThemeProvider");
    }

    return value;
}

