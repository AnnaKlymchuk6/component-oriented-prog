import "./Select.css";

function Select(props) {
    let className = "ds-select";

    if (props.size === "sm") {
        className = className + " ds-select-sm";
    } else {
        className = className + " ds-select-md";
    }

    return (
        <select
            className={className}
            value={props.value}
            disabled={props.disabled}
            onChange={props.onChange}
        >
            {props.options.map(function (option) {
                return (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                );
            })}
        </select>
    );
}

export default Select;
