import { useSelector } from "react-redux";
import CountriesTable from "./CountriesTable";
import { selectCountriesError, selectCountriesStatus } from "../store/countriesSlice";

function CountriesStatus(props) {
    const status = useSelector(selectCountriesStatus);
    const error = useSelector(selectCountriesError);

    if (status === "idle" || status === "loading") {
        return <p className="status-message">Loading countries...</p>;
    }

    if (error !== "") {
        return <p className="status-message">{error}</p>;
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
