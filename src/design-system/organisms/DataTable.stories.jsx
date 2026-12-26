import { useState } from "react";
import DataTable from "./DataTable";

const columns = [
    { key: "name", title: "Name" },
    { key: "capital", title: "Capital" },
    { key: "region", title: "Region" },
];

const rows = [
    { id: "ua", name: "Ukraine", capital: "Kyiv", region: "Europe" },
    { id: "jp", name: "Japan", capital: "Tokyo", region: "Asia" },
    { id: "br", name: "Brazil", capital: "Brasilia", region: "Americas" },
];

export default {
    title: "Organisms/DataTable",
    component: DataTable,
    argTypes: {
        columns: {
            description: "Column list. Each column has key and title.",
            control: false,
        },
        rows: {
            description: "Row list. Each row must have id and a value for every column key.",
            control: false,
        },
        emptyText: {
            description: "Text shown when there are no rows.",
            control: "text",
        },
        onRowClick: {
            description: "Called with the clicked row. Makes rows clickable.",
            control: false,
        },
    },
};

export function Default(args) {
    return (
        <DataTable
            columns={args.columns}
            rows={args.rows}
            emptyText={args.emptyText}
            onRowClick={args.onRowClick}
        />
    );
}

Default.args = {
    columns: columns,
    rows: rows,
    emptyText: "No countries found",
};

export function Empty(args) {
    return (
        <DataTable
            columns={args.columns}
            rows={args.rows}
            emptyText={args.emptyText}
            onRowClick={args.onRowClick}
        />
    );
}

Empty.args = {
    columns: columns,
    rows: [],
    emptyText: "No countries found",
};

export function ClickableRows(args) {
    const [selectedName, setSelectedName] = useState("");

    function handleRowClick(row) {
        setSelectedName(row.name);
    }

    let message = "Click a row";

    if (selectedName) {
        message = "Selected: " + selectedName;
    }

    return (
        <div>
            <DataTable
                columns={args.columns}
                rows={args.rows}
                emptyText={args.emptyText}
                onRowClick={handleRowClick}
            />
            <p>{message}</p>
        </div>
    );
}

ClickableRows.args = {
    columns: columns,
    rows: rows,
    emptyText: "No countries found",
};
