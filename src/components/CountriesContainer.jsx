import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { KpiCard } from "../design-system";
import Counter from "./Counter";
import FilterForm from "./FilterForm";
import CountriesStatus from "./CountriesStatus";
import PopulationChart from "./PopulationChart";
import useDebounce from "../hooks/useDebounce";
import { selectMinPopulation, selectRegion, selectSearch } from "../store/filtersSlice";
import { selectChartType } from "../store/chartSlice";
import {
    selectCountries,
    selectCountriesError,
    selectCountriesStatus,
} from "../store/countriesSlice";

function CountriesContainer() {
    const [visibleCount, setVisibleCount] = useState(0);
    const [sortField, setSortField] = useState("name");
    const [sortDirection, setSortDirection] = useState("asc");

    const search = useSelector(selectSearch);
    const region = useSelector(selectRegion);
    const minPopulation = useSelector(selectMinPopulation);
    const list = useSelector(selectCountries);
    const status = useSelector(selectCountriesStatus);
    const loadError = useSelector(selectCountriesError);
    const chartType = useSelector(selectChartType);

    const debouncedSearch = useDebounce(search, 400);
    const debouncedMinPopulation = useDebounce(minPopulation, 400);

    let loading = false;

    if (status === "idle" || status === "loading") {
        loading = true;
    }

    const error = loadError;

    const countries = list.filter(function (country) {
        return country.unMember === true;
    });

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

    const continentOrder = ["Africa", "Americas", "Asia", "Europe", "Oceania"];
    const continentTotals = {};

    filteredCountries.forEach(function (country) {
        if (country.population === null) {
            return;
        }

        if (continentTotals[country.region] === undefined) {
            continentTotals[country.region] = 0;
        }

        continentTotals[country.region] =
            continentTotals[country.region] + country.population;
    });

    const continentData = [];

    continentOrder.forEach(function (name) {
        if (continentTotals[name] !== undefined) {
            continentData.push({
                continent: name,
                population: continentTotals[name],
            });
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

    let chart = null;

    if (loading === false && error === "") {
        chart = <PopulationChart data={continentData} type={chartType} />;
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

            {chart}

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
                    <FilterForm />
                </div>

                <CountriesStatus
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
