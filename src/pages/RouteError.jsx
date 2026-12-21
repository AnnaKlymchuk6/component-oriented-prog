import { useSelector } from "react-redux";
import { Link } from "react-router";
import { selectIsDark } from "../store/themeSlice";

function RouteError() {
    const isDark = useSelector(selectIsDark);

    return (
        <div className={isDark ? "dark-theme" : "light-theme"}>
            <div className="page">
                <Link className="back-link" to="/">Back</Link>
                <p className="status-message">Something went wrong</p>
            </div>
        </div>
    );
}

export default RouteError;
