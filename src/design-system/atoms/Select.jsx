import "./Select.css";

function Select(props) {
    let className = "ds-select";

    if (props.size === "sm") {
        className = className + " ds-select-sm";
    } else {
        className = className + " ds-select-md";
    }

    let options = [];

    if (props.options) {
        options = props.options;
    }

    return (
        <select
            id={props.id}
            className={className}
            value={props.value}
            disabled={props.disabled}
            onChange={props.onChange}
        >
            {options.map(function (option) {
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
