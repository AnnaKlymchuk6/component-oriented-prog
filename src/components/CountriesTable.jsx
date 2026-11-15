function CountriesTable(props) {
    return (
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
                            <tr key={country.iso3}>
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
    );
}

export default CountriesTable;
