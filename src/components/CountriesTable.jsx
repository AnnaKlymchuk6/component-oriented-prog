import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { selectFavoriteCodes, toggleFavorite } from "../store/favoritesSlice";

function CountriesTable(props) {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const favoriteCodes = useSelector(selectFavoriteCodes);

    function handleFieldChange(event) {
        props.onSortField(event.target.value);
    }

    function openCountry(code) {
        navigate("/country/" + code);
    }

    function handleFavorite(event, code) {
        event.stopPropagation();
        dispatch(toggleFavorite(code));
    }

    return (
        <div>
            <div className="sort-controls">
                <label>
                    Sort by:{" "}
                    <select value={props.sortField} onChange={handleFieldChange}>
                        <option value="name">Name</option>
                        <option value="population">Population</option>
                    </select>
                </label>

                <button onClick={props.onSortDirection}>
                    Direction: {props.sortDirection}
                </button>
            </div>

            <div className="countries-table-wrap">
                <table className="countries-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Capital</th>
                            <th>Region</th>
                            <th>Subregion</th>
                            <th>Population</th>
                            <th>Favorite</th>
                        </tr>
                    </thead>
                    <tbody>
                        {props.countries.map(function (country) {
                            let capital = "—";
                            let population = "—";
                            let favoriteText = "No";
                            let favoriteButton = "Add";

                            if (country.capital.length > 0) {
                                capital = country.capital[0];
                            }

                            if (country.population !== null) {
                                population = country.population.toLocaleString("en-US");
                            }

                            if (favoriteCodes.includes(country.iso2)) {
                                favoriteText = "Yes";
                                favoriteButton = "Remove";
                            }

                            return (
                                <tr
                                    key={country.iso3}
                                    onClick={function () {
                                        openCountry(country.iso2);
                                    }}
                                >
                                    <td>{country.name}</td>
                                    <td>{capital}</td>
                                    <td>{country.region}</td>
                                    <td>{country.subregion}</td>
                                    <td>{population}</td>
                                    <td>
                                        {favoriteText}
                                        {" "}
                                        <button
                                            type="button"
                                            onClick={function (event) {
                                                handleFavorite(event, country.iso2);
                                            }}
                                        >
                                            {favoriteButton}
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default CountriesTable;
