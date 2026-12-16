import { Controller } from "react-hook-form";

function FilterForm(props) {
    const regionOptions = ["All"].concat(props.regions);

    function handleSubmit(event) {
        event.preventDefault();
    }

    return (
        <form className="filter-form" onSubmit={handleSubmit}>
            <h2>Filters</h2>

            <label>
                Search by name
                <Controller
                    name="search"
                    control={props.control}
                    render={function (controllerProps) {
                        return (
                            <input
                                value={controllerProps.field.value}
                                onChange={controllerProps.field.onChange}
                            />
                        );
                    }}
                />
            </label>

            <label>
                Region
                <Controller
                    name="region"
                    control={props.control}
                    render={function (controllerProps) {
                        return (
                            <select
                                value={controllerProps.field.value}
                                onChange={controllerProps.field.onChange}
                            >
                                {regionOptions.map(function (region) {
                                    return (
                                        <option key={region} value={region}>
                                            {region}
                                        </option>
                                    );
                                })}
                            </select>
                        );
                    }}
                />
            </label>

            <label>
                Minimum population (millions)
                <Controller
                    name="minPopulation"
                    control={props.control}
                    render={function (controllerProps) {
                        return (
                            <input
                                type="number"
                                min="0"
                                value={controllerProps.field.value}
                                onChange={controllerProps.field.onChange}
                            />
                        );
                    }}
                />
            </label>

            <button type="button" onClick={props.onReset}>
                Reset filters
            </button>
        </form>
    );
}

export default FilterForm;
