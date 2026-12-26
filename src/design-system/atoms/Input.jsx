import "./Input.css";

function Input(props) {
    let className = "ds-input";

    if (props.size === "sm") {
        className = className + " ds-input-sm";
    } else {
        className = className + " ds-input-md";
    }

    if (props.invalid) {
        className = className + " ds-input-invalid";
    }

    let inputType = "text";

    if (props.type) {
        inputType = props.type;
    }

    return (
        <input
            id={props.id}
            className={className}
            type={inputType}
            value={props.value}
            placeholder={props.placeholder}
            disabled={props.disabled}
            min={props.min}
            onChange={props.onChange}
        />
    );
}

export default Input;
