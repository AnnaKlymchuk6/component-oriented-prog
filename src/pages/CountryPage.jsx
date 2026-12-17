import { useParams } from "react-router";
import useFetch from "../hooks/useFetch";

function CountryPage() {
    const params = useParams();
    const countryUrl = "https://flagdex.net/api/v1/country/" + params.code.toLowerCase() + ".json";
    const { data, loading, error } = useFetch(countryUrl);

    if (loading) {
        return <p className="status-message">Loading country...</p>;
    }

    if (error !== "" || data === null) {
        return <p className="status-message">{error}</p>;
    }

    return (
        <section>
            <h2>{data.name}</h2>
        </section>
    );
}

export default CountryPage;
