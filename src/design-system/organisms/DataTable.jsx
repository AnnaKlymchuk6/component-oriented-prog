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

    if (rows.length === 0) {
        return (
            <p className="ds-data-table-empty">{props.emptyText}</p>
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
                    {rows.map(function (row) {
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
                    })}
                </tbody>
            </table>
        </div>
    );
}

export default DataTable;
