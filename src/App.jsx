import { useState } from "react";
import "./App.css";
import KpiCard from "./components/KpiCard";
import Counter from "./components/Counter";
import Toggle from "./components/Toggle";
import FilteredList from "./components/FilteredList";
import CountriesContainer from "./components/CountriesContainer";
import countries from "./data/countries";

function App() {

    const [isDark, setIsDark] = useState(false);
    const [visibleCount, setVisibleCount] = useState(4);
    const [selectedRegion, setSelectedRegion] = useState("All");

    function themeToggle(){
        setIsDark(!isDark);
    }

    function countriesInRegion(region) {
        return countries.filter(function(country) {
            if (region === "All") {
                return true;
            }

            return country.region === region;
        });
    }

    const filteredCountries = countriesInRegion(selectedRegion);

    function handleRegionChange(region) {
        setSelectedRegion(region);

        const nextMax = countriesInRegion(region).length;

        if (visibleCount > nextMax) {
            setVisibleCount(nextMax);
        }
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

                <div className="kpi-container">
                    <KpiCard
                        title="Number of countries"
                        value="195"
                        change="+2"
                    />

                    <KpiCard
                        title="Total population"
                        value="8.2B"
                        change="+1.3%"
                    />

                    <KpiCard
                        title="Continents"
                        value="7"
                        change="0"
                    />
                </div>

                <div className="widgets">
                    <Counter
                        title="Countries to show"
                        count={visibleCount}
                        initialValue={4}
                        min={0}
                        max={filteredCountries.length}
                        onChange={setVisibleCount}
                    />
                    <FilteredList
                        countries={countries}
                        filteredCountries={filteredCountries}
                        selectedRegion={selectedRegion}
                        onRegionChange={handleRegionChange}
                        limit={visibleCount}
                    />
                </div>
            </div>
        </div>
    );
}

export default App;