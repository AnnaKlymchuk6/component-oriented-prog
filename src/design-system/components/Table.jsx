import "./Table.css";

function Table(props) {
    return (
        <div className="ds-table-wrap">
            <table className="ds-table">
                <thead>
                    <tr>
                        {props.columns.map(function (column) {
                            return (
                                <th key={column.key}>{column.title}</th>
                            );
                        })}
                    </tr>
                </thead>
                <tbody>
                    {props.rows.map(function (row) {
                        return (
                            <tr key={row.id}>
                                {props.columns.map(function (column) {
                                    return (
                                        <td key={column.key}>{row[column.key]}</td>
                                    );
                                })}
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}

export default Table;
