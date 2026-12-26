import { useDispatch, useSelector } from "react-redux";
import { FilterPanel, FormField, Input, Select } from "../design-system";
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

    const regionOptions = [
        { value: "All", label: "All" },
    ];

    regions.forEach(function (regionName) {
        regionOptions.push({
            value: regionName,
            label: regionName,
        });
    });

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
        <FilterPanel
            title="Filters"
            resetLabel="Reset filters"
            onReset={handleReset}
        >
            <FormField label="Search by name" htmlFor="filter-search">
                <Input
                    id="filter-search"
                    value={search}
                    onChange={handleSearch}
                />
            </FormField>

            <FormField label="Region" htmlFor="filter-region">
                <Select
                    id="filter-region"
                    value={region}
                    options={regionOptions}
                    onChange={handleRegion}
                />
            </FormField>

            <FormField label="Minimum population (millions)" htmlFor="filter-population">
                <Input
                    id="filter-population"
                    type="number"
                    min="0"
                    value={minPopulation}
                    onChange={handleMinPopulation}
                />
            </FormField>
        </FilterPanel>
    );
}

export default FilterForm;
