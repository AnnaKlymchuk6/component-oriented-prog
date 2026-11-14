function CountriesStatus(props) {
    if (props.loading) {
        return <p>Loading countries...</p>;
    }

    if (props.error) {
        return <p>{props.error}</p>;
    }

    if (props.countries.length === 0) {
        return <p>No countries</p>;
    }

    return <p>Loaded {props.countries.length} countries</p>;
}

export default CountriesStatus;
