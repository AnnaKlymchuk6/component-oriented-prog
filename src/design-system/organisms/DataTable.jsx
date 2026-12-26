import TableRow from "../molecules/TableRow";
import "./DataTable.css";

function DataTable(props) {
    let columns = [];
    let rows = [];

    if (props.columns) {
        columns = props.columns;
    }

    if (props.rows) {
        rows = props.rows;
    }

    let emptySpan = columns.length;

    if (emptySpan === 0) {
        emptySpan = 1;
    }

    let body = rows.map(function (row) {
        const cells = [];

        columns.forEach(function (column) {
            cells.push({
                key: column.key,
                value: row[column.key],
            });
        });

        function handleClick() {
            if (props.onRowClick) {
                props.onRowClick(row);
            }
        }

        let clickable = false;

        if (props.onRowClick) {
            clickable = true;
        }

        return (
            <TableRow
                key={row.id}
                cells={cells}
                clickable={clickable}
                onClick={handleClick}
            />
        );
    });

    if (rows.length === 0) {
        body = (
            <tr>
                <td className="ds-data-table-empty" colSpan={emptySpan}>
                    {props.emptyText}
                </td>
            </tr>
        );
    }

    return (
        <div className="ds-data-table-wrap">
            <table className="ds-data-table">
                <thead>
                    <tr>
                        {columns.map(function (column) {
                            return (
                                <th key={column.key}>{column.title}</th>
                            );
                        })}
                    </tr>
                </thead>
                <tbody>
                    {body}
                </tbody>
            </table>
        </div>
    );
}

export default DataTable;
