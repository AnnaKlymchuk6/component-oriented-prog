import { useDispatch, useSelector } from "react-redux";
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

    let barClass = "";
    let lineClass = "";

    if (chartType === "bar") {
        barClass = "chart-type-active";
    }

    if (chartType === "line") {
        lineClass = "chart-type-active";
    }

    return (
        <div className="chart-type-switch">
            <button type="button" className={barClass} onClick={handleBar}>
                Bar
            </button>
            <button type="button" className={lineClass} onClick={handleLine}>
                Line
            </button>
        </div>
    );
}

export default ChartTypeSwitch;
