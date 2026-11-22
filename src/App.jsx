import { useState } from "react";
import "./App.css";
import Toggle from "./components/Toggle";
import CountriesContainer from "./components/CountriesContainer";

function App() {

    const [isDark, setIsDark] = useState(false);

    function themeToggle(){
        setIsDark(!isDark);
    }

    return (
        <div className={isDark ? "dark-theme" : "light-theme"}>
            <div className="page">
                <header className="header">
                    <h1>Countries Dashboard</h1>
                    <Toggle
                        isDark={isDark}
                        onToggle={themeToggle}
                    />
                </header>

                <CountriesContainer />
            </div>
        </div>
    );
}

export default App;
