import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import KpiCard from "./KpiCard";
import Counter from "./Counter";
import FilterForm from "./FilterForm";
import CountriesStatus from "./CountriesStatus";
import useDebounce from "../hooks/useDebounce";

const COUNTRIES_URL = "https://flagdex.net/api/v1/countries.json";

function CountriesContainer() {
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [visibleCount, setVisibleCount] = useState(0);
    const [sortField, setSortField] = useState("name");
    const [sortDirection, setSortDirection] = useState("asc");

    const { control, watch } = useForm({
        defaultValues: {
            search: "",
            region: "All",
            minPopulation: "",
        },
    });

    const search = watch("search");
    const region = watch("region");
    const minPopulation = watch("minPopulation");

    const debouncedSearch = useDebounce(search, 400);
    const debouncedMinPopulation = useDebounce(minPopulation, 400);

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
                setLoading(false);
            })
            .catch(function () {
                setError("Could not load countries");
                setLoading(false);
            });
    }, []);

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

    const kpiCards = [
        {
            title: "Number of countries",
            value: String(countries.length),
        },
        {
            title: "Total population",
            value: totalPopulation.toLocaleString("en-US"),
        },
        {
            title: "Regions",
            value: String(regions.length),
        },
    ];

    function kpiValue(value) {
        if (loading) {
            return "...";
        }

        if (error) {
            return "—";
        }

        return value;
    }

    const filteredCountries = countries.filter(function (country) {
        const query = debouncedSearch.trim().toLowerCase();

        if (query !== "" && country.name.toLowerCase().includes(query) === false) {
            return false;
        }

        if (region !== "All" && country.region !== region) {
            return false;
        }

        if (debouncedMinPopulation !== "") {
            const min = Number(debouncedMinPopulation) * 1000000;

            if (country.population === null || country.population < min) {
                return false;
            }
        }

        return true;
    });

    useEffect(function () {
        setVisibleCount(filteredCountries.length);
    }, [filteredCountries.length]);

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

    return (
        <>
            <div className="kpi-container">
                {kpiCards.map(function (card) {
                    return (
                        <KpiCard
                            key={card.title}
                            title={card.title}
                            value={kpiValue(card.value)}
                        />
                    );
                })}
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
                    <FilterForm
                        control={control}
                        regions={regions}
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
