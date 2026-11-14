import { useEffect, useState } from "react";
import CountriesStatus from "./CountriesStatus";

const COUNTRIES_URL = "https://flagdex.net/api/v1/countries.json";

function CountriesContainer() {
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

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

    return (
        <CountriesStatus
            loading={loading}
            error={error}
            countries={countries}
        />
    );
}

export default CountriesContainer;
