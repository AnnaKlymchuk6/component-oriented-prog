import { useEffect, useState } from "react";
import KpiCard from "./KpiCard";
import Counter from "./Counter";
import FilteredList from "./FilteredList";
import CountriesStatus from "./CountriesStatus";

const COUNTRIES_URL = "https://flagdex.net/api/v1/countries.json";

function CountriesContainer() {
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [visibleCount, setVisibleCount] = useState(0);
    const [selectedRegion, setSelectedRegion] = useState("All");
    const [sortField, setSortField] = useState("name");
    const [sortDirection, setSortDirection] = useState("asc");

    useEffect(function () {
        fetch(COUNTRIES_URL)
            .then(function (response) {
                if (response.ok === false) {
                    throw new Error("Request failed");
                }

                return response.json();
            })
            .then(function (data) {
                const members = data.countries.filter(function (country) {
                    return country.unMember === true;
                });

                setCountries(members);
                setVisibleCount(members.length);
                setLoading(false);
            })
            .catch(function () {
                setError("Could not load countries");
                setLoading(false);
            });
    }, []);

    function countriesInRegion(region) {
        return countries.filter(function (country) {
            if (region === "All") {
                return true;
            }

            return country.region === region;
        });
    }

    const regions = [];
    let totalPopulation = 0;

    countries.forEach(function (country) {
        if (regions.includes(country.region) === false) {
            regions.push(country.region);
        }

        if (country.population !== null) {
            totalPopulation = totalPopulation + country.population;
        }
    });

    let countryCountText = String(countries.length);
    let populationText = totalPopulation.toLocaleString("en-US");
    let regionCountText = String(regions.length);

    if (loading) {
        countryCountText = "...";
        populationText = "...";
        regionCountText = "...";
    }

    if (error) {
        countryCountText = "—";
        populationText = "—";
        regionCountText = "—";
    }

    const filteredCountries = countriesInRegion(selectedRegion);

    const sortedCountries = filteredCountries.slice().sort(function (a, b) {
        if (sortField === "name") {
            if (a.name < b.name) {
                if (sortDirection === "asc") {
                    return -1;
                }

                return 1;
            }

            if (a.name > b.name) {
                if (sortDirection === "asc") {
                    return 1;
                }

                return -1;
            }

            return 0;
        }

        let populationA = a.population;
        let populationB = b.population;

        if (populationA === null) {
            populationA = 0;
        }

        if (populationB === null) {
            populationB = 0;
        }

        if (sortDirection === "asc") {
            return populationA - populationB;
        }

        return populationB - populationA;
    });

    const visibleCountries = sortedCountries.slice(0, visibleCount);

    function handleSortField(field) {
        setSortField(field);
    }

    function handleSortDirection() {
        if (sortDirection === "asc") {
            setSortDirection("desc");
        } else {
            setSortDirection("asc");
        }
    }

    function handleRegionChange(region) {
        setSelectedRegion(region);

        const nextMax = countriesInRegion(region).length;

        if (visibleCount > nextMax) {
            setVisibleCount(nextMax);
        }
    }

    return (
        <>
            <div className="kpi-container">
                <KpiCard
                    title="Number of countries"
                    value={countryCountText}
                />
                <KpiCard
                    title="Total population"
                    value={populationText}
                />
                <KpiCard
                    title="Regions"
                    value={regionCountText}
                />
            </div>

            <div className="dashboard">
                <div className="widgets">
                    <Counter
                        title="Countries to show"
                        count={visibleCount}
                        initialValue={filteredCountries.length}
                        min={0}
                        max={filteredCountries.length}
                        step={10}
                        onChange={setVisibleCount}
                    />
                    <FilteredList
                        countries={countries}
                        selectedRegion={selectedRegion}
                        onRegionChange={handleRegionChange}
                    />
                </div>

                <CountriesStatus
                    loading={loading}
                    error={error}
                    countries={visibleCountries}
                    sortField={sortField}
                    sortDirection={sortDirection}
                    onSortField={handleSortField}
                    onSortDirection={handleSortDirection}
                />
            </div>
        </>
    );
}

export default CountriesContainer;
