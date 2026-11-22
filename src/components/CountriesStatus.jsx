import CountriesTable from "./CountriesTable";

function CountriesStatus(props) {
    if (props.loading) {
        return <p className="status-message">Loading countries...</p>;
    }

    if (props.error) {
        return <p className="status-message">{props.error}</p>;
    }

    if (props.countries.length === 0) {
        return <p className="status-message">No countries</p>;
    }

    return (
        <CountriesTable
            countries={props.countries}
            sortField={props.sortField}
            sortDirection={props.sortDirection}
            onSortField={props.onSortField}
            onSortDirection={props.onSortDirection}
        />
    );
}

export default CountriesStatus;
