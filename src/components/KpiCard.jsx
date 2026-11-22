function KpiCard(props) {
    return (
        <div className="kpi-card">
            <h3>{props.title}</h3>
            <p className="kpi-value">{props.value}</p>
            {props.change ? (
                <p className="kpi-change">{props.change}</p>
            ) : null}
        </div>
    );
}

export default KpiCard;