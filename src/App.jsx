import { useState } from "react";
import { Route, Routes } from "react-router";
import "./App.css";
import Toggle from "./components/Toggle";
import CountriesContainer from "./components/CountriesContainer";
import CountryPage from "./pages/CountryPage";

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

                <Routes>
                    <Route path="/" element={<CountriesContainer />} />
                    <Route path="/country/:code" element={<CountryPage />} />
                </Routes>
            </div>
        </div>
    );
}

export default App;
