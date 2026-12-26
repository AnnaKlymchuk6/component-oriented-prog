import { useNavigate } from "react-router";
import { Button, Card } from "../design-system";

function NotFoundPage() {
    const navigate = useNavigate();

    function handleBack() {
        navigate("/");
    }

    return (
        <>
            <div className="back-row">
                <Button onClick={handleBack}>Back</Button>
            </div>
            <Card>
                <p>Page not found</p>
            </Card>
        </>
    );
}

export default NotFoundPage;
