function FilteredList(props) {
    const regions = ["All"];

    props.countries.forEach(function(country) {
        if (regions.includes(country.region) === false) {
            regions.push(country.region);
        }
    });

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
        </div>
    );
}

export default FilteredList;
