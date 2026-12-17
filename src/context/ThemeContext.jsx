import { createContext, useState } from "react";

const ThemeContext = createContext(null);

function ThemeProvider(props) {
    const [isDark, setIsDark] = useState(false);

    function toggleTheme() {
        setIsDark(!isDark);
    }

    return (
        <ThemeContext.Provider value={{ isDark: isDark, toggleTheme: toggleTheme }}>
            {props.children}
        </ThemeContext.Provider>
    );
}

export { ThemeContext, ThemeProvider };
