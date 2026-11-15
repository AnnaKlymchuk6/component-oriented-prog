import { useEffect, useState } from "react";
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

    const filteredCountries = countriesInRegion(selectedRegion);
    const visibleCountries = filteredCountries.slice(0, visibleCount);

    function handleRegionChange(region) {
        setSelectedRegion(region);

        const nextMax = countriesInRegion(region).length;

        if (visibleCount > nextMax) {
            setVisibleCount(nextMax);
        }
    }

    return (
        <>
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
            />
        </>
    );
}

export default CountriesContainer;
