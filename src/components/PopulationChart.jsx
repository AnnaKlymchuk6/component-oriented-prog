import {
    Bar,
    BarChart,
    CartesianGrid,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import { Card } from "../design-system";
import ChartTypeSwitch from "./ChartTypeSwitch";

function formatPopulation(value) {
    return value.toLocaleString("en-US");
}

function formatMillions(value) {
    return String(Math.round(value / 1000000));
}

function PopulationChart(props) {
    const axisColor = { fill: "currentColor" };

    let chart = (
        <BarChart data={props.data}>
            <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" />
            <XAxis dataKey="continent" tick={axisColor} />
            <YAxis tick={axisColor} tickFormatter={formatMillions} width={70} />
            <Tooltip formatter={formatPopulation} />
            <Bar dataKey="population" name="Population" fill="var(--color-primary)" />
        </BarChart>
    );

    if (props.type === "line") {
        chart = (
            <LineChart data={props.data}>
                <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" />
                <XAxis dataKey="continent" tick={axisColor} />
                <YAxis tick={axisColor} tickFormatter={formatMillions} width={70} />
                <Tooltip formatter={formatPopulation} />
                <Line
                    dataKey="population"
                    name="Population"
                    stroke="var(--color-primary)"
                    strokeWidth={2}
                />
            </LineChart>
        );
    }

    return (
        <div className="chart-block">
            <Card>
                <div className="chart-header">
                    <h2>Population by continent</h2>
                    <ChartTypeSwitch />
                </div>
                <p className="chart-note">Vertical axis is in millions of people</p>

                {props.data.length === 0 ? (
                    <p>No countries</p>
                ) : (
                    <div className="chart-area">
                        <ResponsiveContainer width="100%" height="100%">
                            {chart}
                        </ResponsiveContainer>
                    </div>
                )}
            </Card>
        </div>
    );
}

export default PopulationChart;
