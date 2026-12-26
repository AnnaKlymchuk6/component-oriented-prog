import { useState } from "react";
import TableRow from "./TableRow";

const sampleCells = [
    { key: "name", value: "Ukraine" },
    { key: "capital", value: "Kyiv" },
    { key: "region", value: "Europe" },
];

export default {
    title: "Molecules/TableRow",
    component: TableRow,
    argTypes: {
        cells: {
            description: "Cells of the row. Each cell has key and value.",
            control: false,
        },
        clickable: {
            description: "Shows the pointer cursor when the row can be clicked.",
            control: "boolean",
        },
        onClick: {
            description: "Called when the row is clicked.",
            control: false,
        },
    },
};

export function Default(args) {
    return (
        <table>
            <tbody>
                <TableRow
                    cells={args.cells}
                    clickable={args.clickable}
                    onClick={args.onClick}
                />
            </tbody>
        </table>
    );
}

Default.args = {
    cells: sampleCells,
    clickable: false,
};

export function Clickable(args) {
    const [message, setMessage] = useState("Click the row");

    function handleClick() {
        setMessage("Row clicked");
    }

    return (
        <div>
            <table>
                <tbody>
                    <TableRow
                        cells={args.cells}
                        clickable={args.clickable}
                        onClick={handleClick}
                    />
                </tbody>
            </table>
            <p>{message}</p>
        </div>
    );
}

Clickable.args = {
    cells: sampleCells,
    clickable: true,
};
