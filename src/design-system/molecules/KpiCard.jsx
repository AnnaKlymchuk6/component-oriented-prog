import Card from "../atoms/Card";
import "./KpiCard.css";

function KpiCard(props) {
    return (
        <Card>
            <p className="ds-kpi-title">{props.title}</p>
            <p className="ds-kpi-value">{props.value}</p>
        </Card>
    );
}

export default KpiCard;
