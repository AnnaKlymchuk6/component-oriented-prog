import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { Button, Card } from "../design-system";
import { selectIsDark } from "../store/themeSlice";

function RouteError() {
    const isDark = useSelector(selectIsDark);
    const navigate = useNavigate();

    function handleBack() {
        navigate("/");
    }

    return (
        <div className={isDark ? "dark-theme" : "light-theme"}>
            <div className="page">
                <div className="back-row">
                    <Button onClick={handleBack}>Back</Button>
                </div>
                <Card>
                    <p>Something went wrong</p>
                </Card>
            </div>
        </div>
    );
}

export default RouteError;
