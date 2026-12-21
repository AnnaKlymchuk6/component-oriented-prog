import { useDispatch, useSelector } from "react-redux";
import {
    resetFilters,
    selectMinPopulation,
    selectRegion,
    selectSearch,
    setMinPopulation,
    setRegion,
    setSearch,
} from "../store/filtersSlice";
import { selectCountries } from "../store/countriesSlice";

function FilterForm() {
    const search = useSelector(selectSearch);
    const region = useSelector(selectRegion);
    const minPopulation = useSelector(selectMinPopulation);
    const list = useSelector(selectCountries);
    const dispatch = useDispatch();
    const regions = [];

    list.forEach(function (country) {
        if (country.unMember === true && regions.includes(country.region) === false) {
            regions.push(country.region);
        }
    });

    const regionOptions = ["All"].concat(regions);

    function handleSubmit(event) {
        event.preventDefault();
    }

    function handleSearch(event) {
        dispatch(setSearch(event.target.value));
    }

    function handleRegion(event) {
        dispatch(setRegion(event.target.value));
    }

    function handleMinPopulation(event) {
        dispatch(setMinPopulation(event.target.value));
    }

    function handleReset() {
        dispatch(resetFilters());
    }

    return (
        <form className="filter-form" onSubmit={handleSubmit}>
            <h2>Filters</h2>

            <label>
                Search by name
                <input value={search} onChange={handleSearch} />
            </label>

            <label>
                Region
                <select value={region} onChange={handleRegion}>
                    {regionOptions.map(function (regionName) {
                        return (
                            <option key={regionName} value={regionName}>
                                {regionName}
                            </option>
                        );
                    })}
                </select>
            </label>

            <label>
                Minimum population (millions)
                <input
                    type="number"
                    min="0"
                    value={minPopulation}
                    onChange={handleMinPopulation}
                />
            </label>

            <button type="button" onClick={handleReset}>
                Reset filters
            </button>
        </form>
    );
}

export default FilterForm;
