import { Link, useParams } from "react-router";
import useFetch from "../hooks/useFetch";

function joinValues(items) {
    if (items.length === 0) {
        return "—";
    }

    return items.join(", ");
}

const COUNTRIES_URL = "https://flagdex.net/api/v1/countries.json";

function CountryPage() {
    const params = useParams();
    const countryUrl = "https://flagdex.net/api/v1/country/" + params.code.toLowerCase() + ".json";
    const { data, loading, error } = useFetch(countryUrl);
    const list = useFetch(COUNTRIES_URL);

    let body = <p className="status-message">Loading country...</p>;

    if (loading === false && error !== "") {
        body = <p className="status-message">{error}</p>;
    }

    if (loading === false && error === "" && data !== null) {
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
