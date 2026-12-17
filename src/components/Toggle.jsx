import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Toggle() {
    const theme = useContext(ThemeContext);

    return (
        <button className="theme-toggle" onClick={theme.toggleTheme}>
            {theme.isDark ? "Light mode" : "Dark mode"}
        </button>
    );
}

export default Toggle;
