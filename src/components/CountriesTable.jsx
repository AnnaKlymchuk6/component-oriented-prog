import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { Badge, Button, DataTable, FormField, Select } from "../design-system";
import { selectFavoriteCodes, toggleFavorite } from "../store/favoritesSlice";

const sortOptions = [
    { value: "name", label: "Name" },
    { value: "population", label: "Population" },
];

const columns = [
    { key: "name", title: "Name" },
    { key: "capital", title: "Capital" },
    { key: "region", title: "Region" },
    { key: "subregion", title: "Subregion" },
    { key: "population", title: "Population" },
    { key: "favorite", title: "Favorite" },
];

function CountriesTable(props) {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const favoriteCodes = useSelector(selectFavoriteCodes);

    function handleFieldChange(event) {
        props.onSortField(event.target.value);
    }

    function handleRowClick(row) {
        navigate("/country/" + row.code);
    }

    const rows = props.countries.map(function (country) {
        let capital = "—";
        let population = "—";
        let favoriteText = "No";
        let favoriteButton = "Add";
        let favoriteVariant = "neutral";

        if (country.capital.length > 0) {
            capital = country.capital[0];
        }

        if (country.population !== null) {
            population = country.population.toLocaleString("en-US");
        }

        if (favoriteCodes.includes(country.iso2)) {
            favoriteText = "Yes";
            favoriteButton = "Remove";
            favoriteVariant = "success";
        }

        function handleFavorite(event) {
            event.stopPropagation();
            dispatch(toggleFavorite(country.iso2));
        }

        return {
            id: country.iso3,
            code: country.iso2,
            name: country.name,
            capital: capital,
            region: country.region,
            subregion: country.subregion,
            population: population,
            favorite: (
                <span className="favorite-cell">
                    <Badge variant={favoriteVariant}>{favoriteText}</Badge>
                    <Button size="sm" onClick={handleFavorite}>
                        {favoriteButton}
                    </Button>
                </span>
            ),
        };
    });

    return (
        <div>
            <div className="sort-controls">
                <div className="sort-field">
                    <FormField label="Sort by" htmlFor="sort-field">
                        <Select
                            id="sort-field"
                            size="sm"
                            value={props.sortField}
                            options={sortOptions}
                            onChange={handleFieldChange}
                        />
                    </FormField>
                </div>

                <Button onClick={props.onSortDirection}>
                    Direction: {props.sortDirection}
                </Button>
            </div>

            <DataTable
                columns={columns}
                rows={rows}
                emptyText="No countries"
                onRowClick={handleRowClick}
            />
        </div>
    );
}

export default CountriesTable;
