function Counter(props) {
    function decrease() {
        if (props.count > props.min) {
            props.onChange(props.count - 1);
        }
    }

    function increase() {
        if (props.count < props.max) {
            props.onChange(props.count + 1);
        }
    }

    function reset() {
        if (props.initialValue > props.max) {
            props.onChange(props.max);
        } else {
            props.onChange(props.initialValue);
        }
    }

    return (
        <div className="counter">
            <h3>{props.title}</h3>
            <p className="counter-value">{props.count}</p>

            <div className="counter-buttons">
                <button onClick={decrease} disabled={props.count <= props.min}>
                    -
                </button>

                <button onClick={reset}>
                    Reset
                </button>

                <button onClick={increase} disabled={props.count >= props.max}>
                    +
                </button>
            </div>
        </div>
    );
}

export default Counter;