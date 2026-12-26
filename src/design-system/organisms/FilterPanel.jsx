import Button from "../atoms/Button";
import Card from "../atoms/Card";
import "./FilterPanel.css";

function FilterPanel(props) {
    let resetButton = null;

    if (props.onReset) {
        resetButton = (
            <Button onClick={props.onReset}>
                {props.resetLabel}
            </Button>
        );
    }

    return (
        <Card>
            <h2 className="ds-filter-panel-title">{props.title}</h2>
            <div className="ds-filter-panel-fields">
                {props.children}
            </div>
            {resetButton}
        </Card>
    );
}

export default FilterPanel;
