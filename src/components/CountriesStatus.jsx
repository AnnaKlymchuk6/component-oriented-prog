import { useSelector } from "react-redux";
import { Card, Spinner } from "../design-system";
import CountriesTable from "./CountriesTable";
import { selectCountriesError, selectCountriesStatus } from "../store/countriesSlice";

function CountriesStatus(props) {
    const status = useSelector(selectCountriesStatus);
    const error = useSelector(selectCountriesError);

    if (status === "idle" || status === "loading") {
        return (
            <Card>
                <div className="status-block">
                    <Spinner />
                    <p>Loading countries...</p>
                </div>
            </Card>
        );
    }

    if (error !== "") {
        return (
            <Card>
                <p>{error}</p>
            </Card>
        );
    }

    if (props.countries.length === 0) {
        return (
            <Card>
                <p>No countries</p>
            </Card>
        );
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
