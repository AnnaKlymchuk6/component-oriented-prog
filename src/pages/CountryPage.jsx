import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router";
import { Badge, Button, Card, Spinner } from "../design-system";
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
    const navigate = useNavigate();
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

    function handleBack() {
        navigate("/");
    }

    let unknownCode = false;

    if (listStatus === "ready" && findByCode(countries, params.code) === null) {
        unknownCode = true;
    }

    if (loading) {
        return (
            <>
                <div className="back-row">
                    <Button onClick={handleBack}>Back</Button>
                </div>
                <Card>
                    <div className="status-block">
                        <Spinner />
                        <p>Loading country...</p>
                    </div>
                </Card>
            </>
        );
    }

    if (error !== "") {
        return (
            <>
                <div className="back-row">
                    <Button onClick={handleBack}>Back</Button>
                </div>
                <Card>
                    <p>{error}</p>
                </Card>
            </>
        );
    }

    if (missing || unknownCode || country === null) {
        return (
            <>
                <div className="back-row">
                    <Button onClick={handleBack}>Back</Button>
                </div>
                <Card>
                    <p>Country not found</p>
                </Card>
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

    let favoriteText = "No";
    let favoriteButton = "Add to favorites";
    let favoriteVariant = "neutral";

    if (favoriteCodes.includes(country.iso2)) {
        favoriteText = "Yes";
        favoriteButton = "Remove from favorites";
        favoriteVariant = "success";
    }

    return (
        <>
            <div className="back-row">
                <Button onClick={handleBack}>Back</Button>
            </div>
            <Card>
                <div className="country-details">
                    <h2>{country.name}</h2>
                    <p>Capital: {capital}</p>
                    <p>Languages: {joinValues(country.languages)}</p>
                    <p>Currencies: {joinValues(currencyNames)}</p>
                    <p>Neighbors: {neighbors}</p>
                    <div className="favorite-cell">
                        <span>Favorite:</span>
                        <Badge variant={favoriteVariant}>{favoriteText}</Badge>
                    </div>
                    <Button onClick={handleFavorite}>
                        {favoriteButton}
                    </Button>
                </div>
            </Card>
        </>
    );
}

export default CountryPage;
