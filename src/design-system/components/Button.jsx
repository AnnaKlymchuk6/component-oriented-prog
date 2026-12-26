import "./Button.css";

function Button(props) {
    let className = "ds-button";

    if (props.variant === "primary") {
        className = className + " ds-button-primary";
    } else if (props.variant === "danger") {
        className = className + " ds-button-danger";
    } else {
        className = className + " ds-button-secondary";
    }

    if (props.size === "sm") {
        className = className + " ds-button-sm";
    } else {
        className = className + " ds-button-md";
    }

    let buttonType = "button";

    if (props.type) {
        buttonType = props.type;
    }

    return (
        <button
            type={buttonType}
            className={className}
            disabled={props.disabled}
            onClick={props.onClick}
        >
            {props.children}
        </button>
    );
}

export default Button;
