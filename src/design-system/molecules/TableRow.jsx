import "./TableRow.css";

function TableRow(props) {
    let className = "ds-table-row";

    if (props.clickable) {
        className = className + " ds-table-row-clickable";
    }

    return (
        <tr className={className} onClick={props.onClick}>
            {props.cells.map(function (cell) {
                return (
                    <td key={cell.key}>{cell.value}</td>
                );
            })}
        </tr>
    );
}

export default TableRow;
