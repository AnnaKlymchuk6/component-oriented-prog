import "./Spinner.css";

function Spinner(props) {
    let className = "ds-spinner";

    if (props.size === "sm") {
        className = className + " ds-spinner-sm";
    } else {
        className = className + " ds-spinner-md";
    }

    return (
        <span className={className} role="status" aria-label="Loading"></span>
    );
}

export default Spinner;
