import { Link } from "react-router";

function NotFoundPage() {
    return (
        <>
            <Link className="back-link" to="/">Back</Link>
            <p className="status-message">Page not found</p>
        </>
    );
}

export default NotFoundPage;
