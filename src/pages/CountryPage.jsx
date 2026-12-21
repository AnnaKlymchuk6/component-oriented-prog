import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router";
import {
    loadCountry,
    selectCountries,
    selectCountriesStatus,
    selectCurrentCountry,
    selectCurrentError,
    selectCurrentLoading,
    selectCurrentMissing,
} from "../store/countriesSlice";
import { selectFavoriteCodes, toggleFavorite } from "../store/favoritesSlice";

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

function CountryPage() {
    const params = useParams();
    const dispatch = useDispatch();
    const countries = useSelector(selectCountries);
    const listStatus = useSelector(selectCountriesStatus);
    const country = useSelector(selectCurrentCountry);
    const loading = useSelector(selectCurrentLoading);
    const error = useSelector(selectCurrentError);
    const missing = useSelector(selectCurrentMissing);
    const favoriteCodes = useSelector(selectFavoriteCodes);

    useEffect(function () {
        dispatch(loadCountry(params.code));
    }, [dispatch, params.code]);

    let unknownCode = false;

    if (listStatus === "ready" && findByCode(countries, params.code) === null) {
        unknownCode = true;
    }

    if (loading) {
        return (
            <>
                <Link className="back-link" to="/">Back</Link>
                <p className="status-message">Loading country...</p>
            </>
        );
    }

    if (error !== "") {
        return (
            <>
                <Link className="back-link" to="/">Back</Link>
                <p className="status-message">{error}</p>
            </>
        );
    }

    if (missing || unknownCode || country === null) {
        return (
            <>
                <Link className="back-link" to="/">Back</Link>
                <p className="status-message">Country not found</p>
            </>
        );
    }

    let capital = "—";

    if (country.capital.length > 0) {
        capital = country.capital[0];
    }

    const currencyNames = [];

    country.currencies.forEach(function (currency) {
        currencyNames.push(currency.name);
    });

    let neighbors = "—";

    if (country.borders.length > 0 && listStatus !== "ready" && listStatus !== "error") {
        neighbors = "...";
    }

    if (country.borders.length > 0 && listStatus === "ready") {
        const names = [];

        country.borders.forEach(function (code) {
            countries.forEach(function (item) {
                if (item.iso3 === code) {
                    names.push(item.name);
                }
            });
        });

        neighbors = joinValues(names);
    }

    function handleFavorite() {
        dispatch(toggleFavorite(country.iso2));
    }

    let favoriteText = "no";
    let favoriteButton = "Add to favorites";

    if (favoriteCodes.includes(country.iso2)) {
        favoriteText = "yes";
        favoriteButton = "Remove from favorites";
    }

    return (
        <>
            <Link className="back-link" to="/">Back</Link>
            <section className="country-page">
                <h2>{country.name}</h2>
                <p>Capital: {capital}</p>
                <p>Languages: {joinValues(country.languages)}</p>
                <p>Currencies: {joinValues(currencyNames)}</p>
                <p>Neighbors: {neighbors}</p>
                <p>Favorite: {favoriteText}</p>
                <button type="button" onClick={handleFavorite}>
                    {favoriteButton}
                </button>
            </section>
        </>
    );
}

export default CountryPage;
