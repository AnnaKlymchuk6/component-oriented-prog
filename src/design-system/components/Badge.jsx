import "./Badge.css";

function Badge(props) {
    let className = "ds-badge";

    if (props.variant === "success") {
        className = className + " ds-badge-success";
    } else if (props.variant === "danger") {
        className = className + " ds-badge-danger";
    } else {
        className = className + " ds-badge-neutral";
    }

    return (
        <span className={className}>
            {props.children}
        </span>
    );
}

export default Badge;
