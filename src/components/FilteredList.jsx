function FilteredList(props) {
    const regions = ["All"];

    props.countries.forEach(function(country) {
        if (regions.includes(country.region) === false) {
            regions.push(country.region);
        }
    });

    const visibleCountries = props.filteredCountries.slice(0, props.limit);

    function handleRegionChange(event) {
        props.onRegionChange(event.target.value);
    }

    return (
        <div className="filtered-list">
            <h2>Countries</h2>

            <label>
                Filter by region:{" "}
                <select
                    value={props.selectedRegion}
                    onChange={handleRegionChange}
                >
                    {regions.map(function(region) {
                        return (
                            <option key={region} value={region}>
                                {region}
                            </option>
                        );
                    })}
                </select>
            </label>

            <div className="country-list">
                {visibleCountries.length === 0 ? (
                    <p>No countries</p>
                ) : (
                    visibleCountries.map(function(country) {
                        return (
                            <p key={country.name}>
                                {country.name}
                            </p>
                        );
                    })
                )}
            </div>
        </div>
    );
}

export default FilteredList;
