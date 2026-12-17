import { useParams } from "react-router";

function CountryPage() {
    const params = useParams();

    return (
        <section>
            <h2>Country</h2>
            <p>{params.code}</p>
        </section>
    );
}

export default CountryPage;
