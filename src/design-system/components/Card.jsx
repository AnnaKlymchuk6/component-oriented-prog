import "./Card.css";

function Card(props) {
    let className = "ds-card";

    if (props.padding === "sm") {
        className = className + " ds-card-sm";
    } else {
        className = className + " ds-card-md";
    }

    return (
        <div className={className}>
            {props.children}
        </div>
    );
}

export default Card;
