function Counter(props) {
    function decrease() {
        if (props.count <= props.min) {
            return;
        }

        let next = props.count - props.step;

        if (next < props.min) {
            next = props.min;
        }

        props.onChange(next);
    }

    function increase() {
        if (props.count >= props.max) {
            return;
        }

        let next = props.count + props.step;

        if (next > props.max) {
            next = props.max;
        }

        props.onChange(next);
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
                    -{props.step}
                </button>

                <button onClick={reset}>
                    Reset
                </button>

                <button onClick={increase} disabled={props.count >= props.max}>
                    +{props.step}
                </button>
            </div>
        </div>
    );
}

export default Counter;