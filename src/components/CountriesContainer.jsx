import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import KpiCard from "./KpiCard";
import Counter from "./Counter";
import FilterForm from "./FilterForm";
import CountriesStatus from "./CountriesStatus";
import useDebounce from "../hooks/useDebounce";
import useFetch from "../hooks/useFetch";

const COUNTRIES_URL = "https://flagdex.net/api/v1/countries.json";

function CountriesContainer() {
    const [visibleCount, setVisibleCount] = useState(0);
    const [sortField, setSortField] = useState("name");
    const [sortDirection, setSortDirection] = useState("asc");

    const { control, watch, reset } = useForm({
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

    let regionParam = "";

    if (region !== "All") {
        regionParam = region;
    }

    const params = {
        search: debouncedSearch.trim(),
        region: regionParam,
        minPopulation: debouncedMinPopulation,
    };

    const { data, loading, error } = useFetch(COUNTRIES_URL, params);

    let countries = [];

    if (data !== null) {
        countries = data.countries.filter(function (country) {
            return country.unMember === true;
        });
    }

    const regions = [];

    countries.forEach(function (country) {
        if (regions.includes(country.region) === false) {
            regions.push(country.region);
        }
    });

    const filteredCountries = countries.filter(function (country) {
        const query = params.search.toLowerCase();

        if (query !== "" && country.name.toLowerCase().includes(query) === false) {
            return false;
        }

        if (params.region !== "" && country.region !== params.region) {
            return false;
        }

        if (params.minPopulation !== "") {
            const min = Number(params.minPopulation) * 1000000;

            if (country.population === null || country.population < min) {
                return false;
            }
        }

        return true;
    });

    const selectedRegions = [];
    let totalPopulation = 0;

    filteredCountries.forEach(function (country) {
        if (selectedRegions.includes(country.region) === false) {
            selectedRegions.push(country.region);
        }

        if (country.population !== null) {
            totalPopulation = totalPopulation + country.population;
        }
    });

    const kpiCards = [
        {
            title: "Number of countries",
            value: String(filteredCountries.length),
        },
        {
            title: "Total population",
            value: totalPopulation.toLocaleString("en-US"),
        },
        {
            title: "Regions",
            value: String(selectedRegions.length),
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

    function handleResetFilters() {
        reset();
    }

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
                        onReset={handleResetFilters}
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
