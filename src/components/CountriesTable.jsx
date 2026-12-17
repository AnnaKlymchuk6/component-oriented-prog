import { useNavigate } from "react-router";

function CountriesTable(props) {
    const navigate = useNavigate();

    function handleFieldChange(event) {
        props.onSortField(event.target.value);
    }

    function openCountry(code) {
        navigate("/country/" + code);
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
                        </tr>
                    </thead>
                    <tbody>
                        {props.countries.map(function (country) {
                            let capital = "—";
                            let population = "—";

                            if (country.capital.length > 0) {
                                capital = country.capital[0];
                            }

                            if (country.population !== null) {
                                population = country.population.toLocaleString("en-US");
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
