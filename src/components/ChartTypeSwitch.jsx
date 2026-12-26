import { useDispatch, useSelector } from "react-redux";
import { Button } from "../design-system";
import { selectChartType, setChartType } from "../store/chartSlice";

function ChartTypeSwitch() {
    const chartType = useSelector(selectChartType);
    const dispatch = useDispatch();

    function handleBar() {
        dispatch(setChartType("bar"));
    }

    function handleLine() {
        dispatch(setChartType("line"));
    }

    let barVariant = "secondary";
    let lineVariant = "secondary";

    if (chartType === "bar") {
        barVariant = "primary";
    }

    if (chartType === "line") {
        lineVariant = "primary";
    }

    return (
        <div className="chart-type-switch">
            <Button variant={barVariant} onClick={handleBar}>
                Bar
            </Button>
            <Button variant={lineVariant} onClick={handleLine}>
                Line
            </Button>
        </div>
    );
}

export default ChartTypeSwitch;
