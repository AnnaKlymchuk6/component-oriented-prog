import { Link, useParams } from "react-router";
import useFetch from "../hooks/useFetch";

function joinValues(items) {
    if (items.length === 0) {
        return "—";
    }

    return items.join(", ");
}

function findByCode(countries, code) {
    let found = null;

    countries.forEach(function (country) {
        if (country.iso2.toLowerCase() === code.toLowerCase()) {
            found = country;
        }
    });

    return found;
}

const COUNTRIES_URL = "https://flagdex.net/api/v1/countries.json";

function CountryPage() {
    const params = useParams();
    const countryUrl = "https://flagdex.net/api/v1/country/" + params.code.toLowerCase() + ".json";
    const { data, loading, error } = useFetch(countryUrl);
    const list = useFetch(COUNTRIES_URL);

    let knownCountry = null;

    if (list.data !== null) {
        knownCountry = findByCode(list.data.countries, params.code);
    }

    let missing = false;

    if (list.data !== null && knownCountry === null) {
        missing = true;
    }

    if (loading === false && error !== "") {
        missing = true;
    }

    let body = <p className="status-message">Loading country...</p>;

    if (missing) {
        body = <p className="status-message">Country not found</p>;
    }

    if (missing === false && loading === false && error === "" && data !== null) {
        let capital = "—";

        if (data.capital.length > 0) {
            capital = data.capital[0];
        }

        const currencyNames = [];

        data.currencies.forEach(function (currency) {
            currencyNames.push(currency.name);
        });

        let neighbors = "—";

        if (data.borders.length > 0 && list.data === null) {
            neighbors = "...";
        }

        if (data.borders.length > 0 && list.data !== null) {
            const names = [];

            data.borders.forEach(function (code) {
                list.data.countries.forEach(function (country) {
                    if (country.iso3 === code) {
                        names.push(country.name);
                    }
                });
            });

            neighbors = joinValues(names);
        }

        body = (
            <section className="country-page">
                <h2>{data.name}</h2>
                <p>Capital: {capital}</p>
                <p>Languages: {joinValues(data.languages)}</p>
                <p>Currencies: {joinValues(currencyNames)}</p>
                <p>Neighbors: {neighbors}</p>
            </section>
        );
    }

    return (
        <div>
            <Link className="back-link" to="/">Back</Link>
            {body}
        </div>
    );
}

export default CountryPage;
